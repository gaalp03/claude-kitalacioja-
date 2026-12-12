(()=>{var Wd=0,Uh=1,Xd=2;var Ts=1,qd=2,dr=3,rs=0,xi=1,$e=2,Es=0,fr=1,yo=2,Oh=3,Bh=4,$d=5;var As=100,Yd=101,Zd=102,Kd=103,jd=104,Jd=200,Qd=201,tf=202,ef=203,Hh=204,Gh=205,nf=206,sf=207,rf=208,of=209,af=210,lf=211,cf=212,hf=213,uf=214,Ma=0,wa=1,Sa=2,nr=3,Ta=4,Ea=5,Aa=6,Ra=7,Vh=0,df=1,ff=2,Zi=0,Wh=1,Xh=2,qh=3,vo=4,$h=5,Yh=6,Zh=7;var Kh=300,Rs=301,pr=302,rl=303,ol=304,qi=1e3,xn=1001,Ca=1002,oi=1003,pf=1004;var _o=1005;var gi=1006,al=1007;var Li=1008;var Di=1009,jh=1010,Jh=1011,mr=1012,ll=1013,un=1014,wi=1015,ki=1016,cl=1017,hl=1018,Cs=1020,Qh=35902,tu=35899,eu=1021,iu=1022,Pi=1023,Dn=1026,Bn=1027,ul=1028,dl=1029,os=1030,fl=1031;var pl=1033,bo=33776,Mo=33777,wo=33778,So=33779,ml=35840,gl=35841,xl=35842,yl=35843,vl=36196,_l=37492,bl=37496,Ml=37488,wl=37489,To=37490,Sl=37491,Tl=37808,El=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,kl=37817,Nl=37818,Fl=37819,zl=37820,Ul=37821,Ol=36492,Bl=36494,Hl=36495,Gl=36283,Vl=36284,Eo=36285,Wl=36286;var Vr=2300,Pa=2301,_a=2302,Eh=2303,Ah=2400,Rh=2401,Ch=2402;var mf=3200;var Xl=0,gf=1,Hn="",ke="srgb",Wr="srgb-linear",Xr="linear",Ne="srgb";var ba=7680;var xf=519,yf=512,vf=513,_f=514,nu=515,bf=516,Mf=517,su=518,ru=519,wf=35044,Ao=35048;var ou="300 es",Xi=2e3,sr=2001;function Lm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Dm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sf(){let s=qr("canvas");return s.style.display="block",s}var hd={},rr=null;function au(...s){let t="THREE."+s.shift();rr?rr("log",t,...s):console.log(t,...s)}function Tf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qt(...s){s=Tf(s);let t="THREE."+s.shift();if(rr)rr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Zt(...s){s=Tf(s);let t="THREE."+s.shift();if(rr)rr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function vs(...s){let t=s.join(" ");t in hd||(hd[t]=!0,qt(...s))}function Ef(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Af={[Ma]:Ma,[Sa]:Aa,[Ta]:Ta,[nr]:Ea,[wa]:wa,[Aa]:Sa,[Ra]:Ra,[Ea]:nr},yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,Or=Math.PI/180,or=180/Math.PI;function Ps(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_i[s&255]+_i[s>>8&255]+_i[s>>16&255]+_i[s>>24&255]+"-"+_i[t&255]+_i[t>>8&255]+"-"+_i[t>>16&15|64]+_i[t>>24&255]+"-"+_i[e&63|128]+_i[e>>8&255]+"-"+_i[e>>16&255]+_i[e>>24&255]+_i[i&255]+_i[i>>8&255]+_i[i>>16&255]+_i[i>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function lu(s,t){return(s%t+t)%t}function km(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Nm(s,t,e){return s!==t?(e-s)/(t-s):0}function Br(s,t,e){return(1-e)*s+e*t}function Fm(s,t,e,i){return Br(s,t,1-Math.exp(-e*i))}function zm(s,t=1){return t-Math.abs(lu(s,t*2)-t)}function Um(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Om(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Hm(s,t){return s+Math.random()*(t-s)}function Gm(s){return s*(.5-Math.random())}function Vm(s){s!==void 0&&(ud=s);let t=ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(s){return s*Or}function Xm(s){return s*or}function qm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function $m(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function cu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ym(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function hu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(s,t){if(t.constructor===Float32Array)return s;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Cf(s,t){if(t.constructor===Float32Array)return s;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ql={DEG2RAD:Or,RAD2DEG:or,generateUUID:Ps,clamp:le,euclideanModulo:lu,mapLinear:km,inverseLerp:Nm,lerp:Br,damp:Fm,pingpong:zm,smoothstep:Um,smootherstep:Om,randInt:Bm,randFloat:Hm,randFloatSpread:Gm,seededRandom:Vm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:$m,floorPowerOfTwo:cu,setQuaternionFromProperEuler:Ym,normalize:Cf,denormalize:Rf},gu=class gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gu.prototype.isVector2=!0;var rt=gu,ti=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,a=Math.sin(a*y)/_,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var A=xu,nh=new A,dd=new ti,yu=class yu{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],_=n[4],v=n[7],M=n[2],w=n[5],b=n[8];return r[0]=o*x+a*y+l*M,r[3]=o*m+a*_+l*w,r[6]=o*g+a*v+l*b,r[1]=c*x+h*y+u*M,r[4]=c*m+h*_+u*w,r[7]=c*g+h*v+u*b,r[2]=f*x+d*y+p*M,r[5]=f*m+d*_+p*w,r[8]=f*g+d*v+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;var jt=yu,sh=new jt,fd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let s={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(n.r=ir(n.r),n.g=ir(n.g),n.b=ir(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Hn?Xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Wr]:{primaries:t,whitePoint:i,transfer:Xr,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),s}var ve=Zm();function Ln(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Gs,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gs===void 0&&(Gs=qr("canvas")),Gs.width=t.width,Gs.height=t.height;let n=Gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Ln(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ln(e[i]/255)*255):e[i]=Ln(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Km=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(rh(n[o].image)):r.push(rh(n[o]))}else r=rh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function rh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ia.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var jm=0,oh=new A,Ci=class s extends yn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=xn,n=xn,r=gi,o=Li,a=Pi,l=Di,c=s.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Ps(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=Kh;Ci.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,M=(g+1)/2,w=(h+f)/4,b=(u+x)/4,S=(p+m)/4;return _>v&&_>M?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=w/i,r=b/i):v>M?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=w/n,r=S/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=b/r,n=S/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var Le=vu,La=class extends yn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ci({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends La{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$r=class extends Ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sl=class sl{constructor(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jm,t,Qm)}lookAt(t,e,i){let n=this.elements;return zi.subVectors(t,e),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),Zn.crossVectors(i,zi),Zn.lengthSq()===0&&(Math.abs(i.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),Zn.crossVectors(i,zi)),Zn.normalize(),Zo.crossVectors(zi,Zn),n[0]=Zn.x,n[4]=Zo.x,n[8]=zi.x,n[1]=Zn.y,n[5]=Zo.y,n[9]=zi.y,n[2]=Zn.z,n[6]=Zo.z,n[10]=zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],_=i[7],v=i[11],M=i[15],w=n[0],b=n[4],S=n[8],C=n[12],R=n[1],L=n[5],F=n[9],H=n[13],I=n[2],U=n[6],W=n[10],O=n[14],nt=n[3],X=n[7],K=n[11],tt=n[15];return r[0]=o*w+a*R+l*I+c*nt,r[4]=o*b+a*L+l*U+c*X,r[8]=o*S+a*F+l*W+c*K,r[12]=o*C+a*H+l*O+c*tt,r[1]=h*w+u*R+f*I+d*nt,r[5]=h*b+u*L+f*U+d*X,r[9]=h*S+u*F+f*W+d*K,r[13]=h*C+u*H+f*O+d*tt,r[2]=p*w+x*R+m*I+g*nt,r[6]=p*b+x*L+m*U+g*X,r[10]=p*S+x*F+m*W+g*K,r[14]=p*C+x*H+m*O+g*tt,r[3]=y*w+_*R+v*I+M*nt,r[7]=y*b+_*L+v*U+M*X,r[11]=y*S+_*F+v*W+M*K,r[15]=y*C+_*H+v*O+M*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-c*f,_=a*d-c*u,v=a*f-l*u,M=o*d-c*h,w=o*f-l*h,b=o*u-a*h;return e*(x*y-m*_+g*v)-i*(p*y-m*M+g*w)+n*(p*_-x*M+g*b)-r*(p*v-x*w+m*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-i*o,_=e*l-n*o,v=e*c-r*o,M=i*l-n*a,w=i*c-r*a,b=n*c-r*l,S=h*x-u*p,C=h*m-f*p,R=h*g-d*p,L=u*m-f*x,F=u*g-d*x,H=f*g-d*m,I=y*H-_*F+v*L+M*R-w*C+b*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(a*H-l*F+c*L)*U,t[1]=(n*F-i*H-r*L)*U,t[2]=(x*b-m*w+g*M)*U,t[3]=(f*w-u*b-d*M)*U,t[4]=(l*R-o*H-c*C)*U,t[5]=(e*H-n*R+r*C)*U,t[6]=(m*v-p*b-g*_)*U,t[7]=(h*b-f*v+d*_)*U,t[8]=(o*F-a*R+c*S)*U,t[9]=(i*R-e*F-r*S)*U,t[10]=(p*w-x*v+g*y)*U,t[11]=(u*v-h*w-d*y)*U,t[12]=(a*C-o*L-l*S)*U,t[13]=(e*L-i*C+n*S)*U,t[14]=(x*_-p*M-m*y)*U,t[15]=(h*M-u*_+f*y)*U,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,_=l*h,v=l*u,M=i.x,w=i.y,b=i.z;return n[0]=(1-(x+g))*M,n[1]=(d+v)*M,n[2]=(p-_)*M,n[3]=0,n[4]=(d-v)*w,n[5]=(1-(f+g))*w,n[6]=(m+y)*w,n[7]=0,n[8]=(p+_)*b,n[9]=(m-y)*b,n[10]=(1-(f+x))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Vs.set(n[0],n[1],n[2]).length(),a=Vs.set(n[4],n[5],n[6]).length(),l=Vs.set(n[8],n[9],n[10]).length();r<0&&(o=-o),sn.copy(this);let c=1/o,h=1/a,u=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Xi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Xi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===sr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Xi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Xi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===sr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};sl.prototype.isMatrix4=!0;var te=sl,Vs=new A,sn=new te,Jm=new A(0,0,0),Qm=new A(1,1,1),Zn=new A,Zo=new A,zi=new A,md=new te,gd=new ti,Oi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,xd=new A,Ws=new ti,An=new te,Ko=new A,Lr=new A,e0=new A,i0=new ti,yd=new A(1,0,0),vd=new A(0,1,0),_d=new A(0,0,1),bd={type:"added"},n0={type:"removed"},Xs={type:"childadded",child:null},ah={type:"childremoved",child:null},De=class s extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Oi,i=new ti,n=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new te},normalMatrix:{value:new jt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ko.copy(t):Ko.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Lr,Ko,this.up):An.lookAt(Ko,Lr,this.up),this.quaternion.setFromRotationMatrix(An),n&&(An.extractRotation(n.matrixWorld),Ws.setFromRotationMatrix(An),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};De.DEFAULT_UP=new A(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},jo={h:0,s:0,l:0};function lh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Pt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ve.workingColorSpace){if(t=lu(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lh(o,r,t+1/3),this.g=lh(o,r,t),this.b=lh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,n),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ve.workingToColorSpace(bi.copy(this),t),Math.round(le(bi.r*255,0,255))*65536+Math.round(le(bi.g*255,0,255))*256+Math.round(le(bi.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(bi.copy(this),e);let i=bi.r,n=bi.g,r=bi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(bi.copy(this),e),t.r=bi.r,t.g=bi.g,t.b=bi.b,t}getStyle(t=ke){ve.workingToColorSpace(bi.copy(this),t);let e=bi.r,i=bi.g,n=bi.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(jo);let i=Br(Kn.h,jo.h,e),n=Br(Kn.s,jo.s,e),r=Br(Kn.l,jo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new Pt;Pt.NAMES=Pf;var Zr=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_s=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},rn=new A,Rn=new A,ch=new A,Cn=new A,qs=new A,$s=new A,Md=new A,hh=new A,uh=new A,dh=new A,fh=new Le,ph=new Le,mh=new Le,ts=class s{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),rn.subVectors(t,e),n.cross(rn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){rn.subVectors(n,e),Rn.subVectors(i,e),ch.subVectors(t,e);let o=rn.dot(rn),a=rn.dot(Rn),l=rn.dot(ch),c=Rn.dot(Rn),h=Rn.dot(ch),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return fh.setScalar(0),ph.setScalar(0),mh.setScalar(0),fh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,i),mh.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(fh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(t,e,i,n){return rn.subVectors(i,e),Rn.subVectors(t,e),rn.cross(Rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),rn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;qs.subVectors(n,i),$s.subVectors(r,i),hh.subVectors(t,i);let l=qs.dot(hh),c=$s.dot(hh);if(l<=0&&c<=0)return e.copy(i);uh.subVectors(t,n);let h=qs.dot(uh),u=$s.dot(uh);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(qs,o);dh.subVectors(t,r);let d=qs.dot(dh),p=$s.dot(dh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector($s,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Md.subVectors(r,n),a=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(Md,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(qs,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Qo.subVectors(this.max,Dr),Ys.subVectors(t.a,Dr),Zs.subVectors(t.b,Dr),Ks.subVectors(t.c,Dr),jn.subVectors(Zs,Ys),Jn.subVectors(Ks,Zs),ps.subVectors(Ys,Ks);let e=[0,-jn.z,jn.y,0,-Jn.z,Jn.y,0,-ps.z,ps.y,jn.z,0,-jn.x,Jn.z,0,-Jn.x,ps.z,0,-ps.x,-jn.y,jn.x,0,-Jn.y,Jn.x,0,-ps.y,ps.x,0];return!gh(e,Ys,Zs,Ks,Qo)||(e=[1,0,0,0,1,0,0,0,1],!gh(e,Ys,Zs,Ks,Qo))?!1:(ta.crossVectors(jn,Jn),e=[ta.x,ta.y,ta.z],gh(e,Ys,Zs,Ks,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new A,new A,new A,new A,new A,new A,new A,new A],on=new A,Jo=new $i,Ys=new A,Zs=new A,Ks=new A,jn=new A,Jn=new A,ps=new A,Dr=new A,Qo=new A,ta=new A,ms=new A;function gh(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){ms.fromArray(s,r);let a=n.x*Math.abs(ms.x)+n.y*Math.abs(ms.y)+n.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ri=new A,ea=new rt,r0=0,se=class extends yn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wf,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cf(t,this.array)}};var Kr=class extends se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var jr=class extends se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends se{constructor(t,e,i){super(new Float32Array(t),e,i)}},o0=new $i,kr=new A,xh=new A,Bi=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):o0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(kr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(xh)),this.expandByPoint(kr.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},a0=0,Wi=new te,yh=new De,js=new A,Ui=new $i,Nr=new $i,di=new A,Me=class s extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lm(t)?jr:Kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wi.makeRotationFromQuaternion(t),this.applyMatrix4(Wi),this}rotateX(t){return Wi.makeRotationX(t),this.applyMatrix4(Wi),this}rotateY(t){return Wi.makeRotationY(t),this.applyMatrix4(Wi),this}rotateZ(t){return Wi.makeRotationZ(t),this.applyMatrix4(Wi),this}translate(t,e,i){return Wi.makeTranslation(t,e,i),this.applyMatrix4(Wi),this}scale(t,e,i){return Wi.makeScale(t,e,i),this.applyMatrix4(Wi),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(di.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(di),di.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(di)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(di.addVectors(Ui.min,Nr.min),Ui.expandByPoint(di),di.addVectors(Ui.max,Nr.max),Ui.expandByPoint(di)):(Ui.expandByPoint(Nr.min),Ui.expandByPoint(Nr.max))}Ui.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)di.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)di.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(t,c),di.add(js)),n=Math.max(n,i.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new se(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new A,l[C]=new A;let h=new A,u=new A,f=new A,d=new rt,p=new rt,x=new rt,m=new A,g=new A;function y(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),a[C].add(m),a[R].add(m),a[L].add(m),l[C].add(g),l[R].add(g),l[L].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,R=_.length;C<R;++C){let L=_[C],F=L.start,H=L.count;for(let I=F,U=F+H;I<U;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new A,M=new A,w=new A,b=new A;function S(C){w.fromBufferAttribute(n,C),b.copy(w);let R=a[C];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),M.crossVectors(b,R);let F=M.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,F)}for(let C=0,R=i.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new se(f,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vh=new A,l0=new A,c0=new jt,an=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=vh.subVectors(i,e).cross(l0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(vh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||c0.getNormalMatrix(t),n=this.coplanarPoint(vh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},h0=0,kn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=fr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Gh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new an().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var In=new A,_h=new A,ia=new A,na=new A,Jr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){_h.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),na.copy(this.origin).sub(_h);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=na.dot(this.direction),l=-na.dot(ia),c=na.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(_h).addScaledVector(ia,f),d}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let i=In.dot(this.direction),n=In.dot(In)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,_=i.z-o.z,v=Math.abs(l),M=Math.abs(c),w=Math.abs(h),b,S,C,R,L,F,H,I,U,W,O,nt;if(v>=M&&v>=w?(C=l,F=u,U=p,nt=g,l>=0?(b=c,S=h,R=f,L=d,H=x,I=m,W=y,O=_):(b=h,S=c,R=d,L=f,H=m,I=x,W=_,O=y)):M>=w?(C=c,F=f,U=x,nt=y,c>=0?(b=h,S=l,R=d,L=u,H=m,I=p,W=_,O=g):(b=l,S=h,R=u,L=d,H=p,I=m,W=g,O=_)):(C=h,F=d,U=m,nt=_,h>=0?(b=l,S=c,R=u,L=f,H=p,I=x,W=g,O=y):(b=c,S=l,R=f,L=u,H=x,I=p,W=y,O=g)),C===0)return null;let X=b/C,K=S/C,tt=1/C,st=R-X*F,ut=L-K*F,$=H-X*U,ct=I-K*U,Et=W-X*nt,Nt=O-K*nt,dt=Et*ct-Nt*$,Ft=st*Nt-ut*Et,Pe=$*ut-ct*st;if(n){if(dt<0||Ft<0||Pe<0)return null}else if((dt<0||Ft<0||Pe<0)&&(dt>0||Ft>0||Pe>0))return null;let Vt=dt+Ft+Pe;if(Vt===0)return null;let he=tt*(dt*F+Ft*U+Pe*nt);return(Vt>0?he<0:he>0)?null:this.at(he/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wd=new te,gs=new Jr,sa=new Bi,Sd=new A,ra=new A,oa=new A,aa=new A,bh=new A,la=new A,Td=new A,ca=new A,kt=class extends De{constructor(t=new Me,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bh.fromBufferAttribute(u,t),o?la.addScaledVector(bh,h):la.addScaledVector(bh.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(sa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(sa,Sd)===null||gs.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(wd.copy(r).invert(),gs.copy(t.ray).applyMatrix4(wd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,M=_;v<M;v+=3){let w=a.getX(v),b=a.getX(v+1),S=a.getX(v+2);n=ha(this,g,t,i,c,h,u,w,b,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);n=ha(this,o,t,i,c,h,u,y,_,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,M=_;v<M;v+=3){let w=v,b=v+1,S=v+2;n=ha(this,g,t,i,c,h,u,w,b,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,_=m+1,v=m+2;n=ha(this,o,t,i,c,h,u,y,_,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function u0(s,t,e,i,n,r,o,a){let l;if(t.side===xi?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===rs,a),l===null)return null;ca.copy(a),ca.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:s}}function ha(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,ra),s.getVertexPosition(l,oa),s.getVertexPosition(c,aa);let h=u0(s,t,e,i,ra,oa,aa,Td);if(h){let u=new A;ts.getBarycoord(Td,ra,oa,aa,u),n&&(h.uv=ts.getInterpolatedAttribute(n,a,l,c,u,new rt)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new A,materialIndex:0};ts.getNormal(ra,oa,aa,f.normal),h.face=f,h.barycoord=u}return h}var Nn=class extends Ci{constructor(t=null,e=1,i=1,n,r,o,a,l,c=oi,h=oi,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class extends se{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new te,Ed=new te,ua=[],Ad=new $i,d0=new te,Fr=new kt,zr=new Bi,vn=class extends kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,d0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),Ad.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),zr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Js),Ed.multiplyMatrices(i,Js),Fr.matrixWorld=Ed,Fr.raycast(t,ua);for(let o=0,a=ua.length;o<a;o++){let l=ua[o];l.instanceId=r,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(n*this.count),n,this.count,ul,wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new Bi,f0=new rt(.5,.5),da=new A,_n=class{constructor(t=new an,e=new an,i=new an,n=new an,r=new an,o=new an){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],_=r[13],v=r[14],M=r[15];if(n[0].setComponents(c-o,d-h,g-p,M-y).normalize(),n[1].setComponents(c+o,d+h,g+p,M+y).normalize(),n[2].setComponents(c+a,d+u,g+x,M+_).normalize(),n[3].setComponents(c-a,d-u,g-x,M-_).normalize(),i)n[4].setComponents(l,f,m,v).normalize(),n[5].setComponents(c-l,d-f,g-m,M-v).normalize();else if(n[4].setComponents(c-l,d-f,g-m,M-v).normalize(),e===Xi)n[5].setComponents(c+l,d+f,g+m,M+v).normalize();else if(e===sr)n[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=f0.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(da.x=n.normal.x>0?t.max.x:t.min.x,da.y=n.normal.y>0?t.max.y:t.min.y,da.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rd=new te,ka=class s{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new _n),i[n].setFromProjectionMatrix(Rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new _n),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Na=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cd=new te,Ph=new Jr,fa=new Bi,pa=new A,Qr=class extends De{constructor(t=new Me,e=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(n),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;Cd.copy(n).invert(),Ph.copy(t.ray).applyMatrix4(Cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);pa.fromBufferAttribute(u,m),Pd(pa,m,l,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)pa.fromBufferAttribute(u,p),Pd(pa,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pd(s,t,e,i,n,r,o){let a=Ph.distanceSqToPoint(s);if(a<e){let l=new A;Ph.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var to=class extends Ci{constructor(t=[],e=Rs,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mi=class extends Ci{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ln=class extends Ci{constructor(t,e,i=un,n,r,o,a=oi,l=oi,c,h=Dn,u=1){if(h!==Dn&&h!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},eo=class extends ln{constructor(t,e=un,i=Rs,n,r,o=oi,a=oi,l,c=Dn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},io=class extends Ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_e=class s extends Me{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function p(x,m,g,y,_,v,M,w,b,S,C){let R=v/b,L=M/S,F=v/2,H=M/2,I=w/2,U=b+1,W=S+1,O=0,nt=0,X=new A;for(let K=0;K<W;K++){let tt=K*L-H;for(let st=0;st<U;st++){let ut=st*R-F;X[x]=ut*y,X[m]=tt*_,X[g]=I,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(st/b),u.push(1-K/S),O+=1}}for(let K=0;K<S;K++)for(let tt=0;tt<b;tt++){let st=f+tt+U*K,ut=f+tt+U*(K+1),$=f+(tt+1)+U*(K+1),ct=f+(tt+1)+U*K;l.push(st,ut,ct),l.push(ut,$,ct),nt+=6}a.addGroup(d,nt,C),d+=nt,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class s extends Me{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class s extends Me{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=i/2,g=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function y(){let v=new A,M=new A,w=0,b=(e-t)/i;for(let S=0;S<=r;S++){let C=[],R=S/r,L=R*(e-t)+t;for(let F=0;F<=n;F++){let H=F/n,I=H*l+a,U=Math.sin(I),W=Math.cos(I);M.x=L*U,M.y=-R*i+m,M.z=L*W,u.push(M.x,M.y,M.z),v.set(U,b,W).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-R),C.push(p++)}x.push(C)}for(let S=0;S<n;S++)for(let C=0;C<r;C++){let R=x[C][S],L=x[C+1][S],F=x[C+1][S+1],H=x[C][S+1];(t>0||C!==0)&&(h.push(R,L,H),w+=3),(e>0||C!==r-1)&&(h.push(L,F,H),w+=3)}c.addGroup(g,w,0),g+=w}function _(v){let M=p,w=new rt,b=new A,S=0,C=v===!0?t:e,R=v===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let L=p;for(let F=0;F<=n;F++){let I=F/n*l+a,U=Math.cos(I),W=Math.sin(I);b.x=C*W,b.y=m*R,b.z=C*U,u.push(b.x,b.y,b.z),f.push(0,R,0),w.x=U*.5+.5,w.y=W*.5*R+.5,d.push(w.x,w.y),p++}for(let F=0;F<n;F++){let H=M+F,I=L+F;v===!0?h.push(I,I+1,H):h.push(I+1,I,H),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fn=class s extends Ce{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class s extends Me{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new A,v=new A,M=new A;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],v),d(e[w+2],M),l(_,v,M,y)}function l(y,_,v,M){let w=M+1,b=[];for(let S=0;S<=w;S++){b[S]=[];let C=y.clone().lerp(v,S/w),R=_.clone().lerp(v,S/w),L=w-S;for(let F=0;F<=L;F++)F===0&&S===w?b[S][F]=C:b[S][F]=C.clone().lerp(R,F/L)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){let R=Math.floor(C/2);C%2===0?(f(b[S][R+1]),f(b[S+1][R]),f(b[S][R])):(f(b[S][R+1]),f(b[S+1][R+1]),f(b[S+1][R]))}}function c(y){let _=new A;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new A;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,M=g(y)/Math.PI+.5;o.push(v,1-M)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],M=o[y+4],w=Math.max(_,v,M),b=Math.min(_,v,M);w>.9&&b<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new A,_=new A,v=new A,M=new A,w=new rt,b=new rt,S=new rt;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),w.set(o[R+0],o[R+1]),b.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),M.copy(y).add(_).add(v).divideScalar(3);let L=m(M);x(w,R+0,y,L),x(b,R+2,_,L),x(S,R+4,v,L)}}function x(y,_,v,M){M<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new rt:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,n=[],r=[],o=[],a=new A,l=new te;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends Hi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},za=class extends cr{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,n(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var Id=new A,Ld=new A,Mh=new uu,wh=new uu,Sh=new uu,Ua=class extends Hi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Ld.subVectors(n[0],n[1]).add(n[0]),c=Ld);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Id.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Mh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),wh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Sh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),wh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Sh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Mh.calc(l),wh.calc(l),Sh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dd(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function p0(s,t){let e=1-s;return e*e*t}function m0(s,t){return 2*(1-s)*s*t}function g0(s,t){return s*s*t}function Hr(s,t,e,i){return p0(s,t)+m0(s,e)+g0(s,i)}function x0(s,t){let e=1-s;return e*e*e*t}function y0(s,t){let e=1-s;return 3*e*e*s*t}function v0(s,t){return 3*(1-s)*s*s*t}function _0(s,t){return s*s*s*t}function Gr(s,t,e,i,n){return x0(s,t)+y0(s,e)+v0(s,i)+_0(s,n)}var no=class extends Hi{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Gr(t,n.x,r.x,o.x,a.x),Gr(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends Hi{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Gr(t,n.x,r.x,o.x,a.x),Gr(t,n.y,r.y,o.y,a.y),Gr(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends Hi{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Hi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Hi{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Hr(t,n.x,r.x,o.x),Hr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Hi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Hr(t,n.x,r.x,o.x),Hr(t,n.y,r.y,o.y),Hr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Dd(a,l.x,c.x,h.x,u.x),Dd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new rt().fromArray(n))}return this}},Ih=Object.freeze({__proto__:null,ArcCurve:za,CatmullRomCurve3:Ua,CubicBezierCurve:no,CubicBezierCurve3:Oa,EllipseCurve:cr,LineCurve:so,LineCurve3:Ba,QuadraticBezierCurve:ro,QuadraticBezierCurve3:Ha,SplineCurve:oo}),Ga=class extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ih[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ih[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ao=class extends Ga{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new so(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new ro(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new no(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new cr(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yi=class extends ao{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ao().fromJSON(n))}return this}};function b0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=If(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=E0(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let f=e;f<n;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return lo(r,o,e,a,l,c,0),o}function If(s,t,e,i,n){let r;if(n===z0(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=kd(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=kd(o/i|0,s[o],s[o+1],r);return r&&hr(r,r.next)&&(ho(r),r=r.next),r}function Ms(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(hr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lo(s,t,e,i,n,r,o){if(!s)return;!o&&r&&I0(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?w0(s,i,n,r):M0(s)){t.push(l.i,s.i,c.i),ho(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=S0(Ms(s),t),lo(s,t,e,i,n,r,2)):o===2&&T0(s,t,e,i,n,r):lo(Ms(s),t,e,i,n,r,1);break}}}function M0(s){let t=s.prev,e=s,i=s.next;if(Ze(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),f=Math.max(n,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ur(n,a,r,l,o,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function w0(s,t,e,i){let n=s.prev,r=s,o=s.next;if(Ze(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Lh(d,p,t,e,i),y=Lh(x,m,t,e,i),_=s.prevZ,v=s.nextZ;for(;_&&_.z>=g&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==o&&Ur(a,h,l,u,c,f,_.x,_.y)&&Ze(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==n&&v!==o&&Ur(a,h,l,u,c,f,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==o&&Ur(a,h,l,u,c,f,_.x,_.y)&&Ze(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==n&&v!==o&&Ur(a,h,l,u,c,f,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function S0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!hr(i,n)&&Df(i,e,e.next,n)&&co(i,n)&&co(n,i)&&(t.push(i.i,e.i,n.i),ho(e),ho(e.next),e=s=n),e=e.next}while(e!==s);return Ms(e)}function T0(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k0(o,a)){let l=kf(o,a);o=Ms(o,o.next),l=Ms(l,l.next),lo(o,t,e,i,n,r,0),lo(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function E0(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=If(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(D0(c))}n.sort(A0);for(let r=0;r<n.length;r++)e=R0(n[r],e);return e}function A0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function R0(s,t){let e=C0(s,t);if(!e)return t;let i=kf(e,s);return Ms(i,i.next),Ms(e,e.next)}function C0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(hr(s,e))return e;do{if(hr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Lf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);co(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&P0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function P0(s,t){return Ze(s.prev,s,t.prev)<0&&Ze(t.next,s,s.next)<0}function I0(s,t,e,i){let n=s;do n.z===0&&(n.z=Lh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,L0(n)}function L0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function Lh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function D0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Lf(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function Ur(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&Lf(s,t,e,i,n,r,o,a)}function k0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!N0(s,t)&&(co(s,t)&&co(t,s)&&F0(s,t)&&(Ze(s.prev,s,t.prev)||Ze(s,t.prev,t))||hr(s,t)&&Ze(s.prev,s,s.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function hr(s,t){return s.x===t.x&&s.y===t.y}function Df(s,t,e,i){let n=ga(Ze(s,t,e)),r=ga(Ze(s,t,i)),o=ga(Ze(e,i,s)),a=ga(Ze(e,i,t));return!!(n!==r&&o!==a||n===0&&ma(s,e,t)||r===0&&ma(s,i,t)||o===0&&ma(e,s,i)||a===0&&ma(e,t,i))}function ma(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ga(s){return s>0?1:s<0?-1:0}function N0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function co(s,t){return Ze(s.prev,s,s.next)<0?Ze(s,t,s.next)>=0&&Ze(s,s.prev,t)>=0:Ze(s,t,s.prev)<0||Ze(s,s.next,t)<0}function F0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function kf(s,t){let e=Dh(s.i,s.x,s.y),i=Dh(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function kd(s,t,e,i){let n=Dh(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ho(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Dh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z0(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var kh=class{static triangulate(t,e,i=2){return b0(t,e,i)}},ys=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Nd(t),Fd(i,t);let o=t.length;e.forEach(Nd);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Fd(i,e[l]);let a=kh.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Fd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var cn=class s extends Me{constructor(t=new Yi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xt(n,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:U0,_,v=!1,M,w,b,S;if(g){_=g.getSpacedPoints(h),v=!0,f=!1;let it=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,it),w=new A,b=new A,S=new A}f||(m=0,d=0,p=0,x=0);let C=a.extractPoints(c),R=C.shape,L=C.holes;if(!ys.isClockWise(R)){R=R.reverse();for(let it=0,gt=L.length;it<gt;it++){let ft=L[it];ys.isClockWise(ft)&&(L[it]=ft.reverse())}}function H(it){let ft=10000000000000001e-36,Ct=it[0];for(let wt=1;wt<=it.length;wt++){let ne=wt%it.length,Ot=it[ne],me=Ot.x-Ct.x,ge=Ot.y-Ct.y,Re=me*me+ge*ge,N=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Ct.x),Math.abs(Ct.y)),ni=ft*N*N;if(Re<=ni){it.splice(ne,1),wt--;continue}Ct=Ot}}H(R),L.forEach(H);let I=L.length,U=R;for(let it=0;it<I;it++){let gt=L[it];R=R.concat(gt)}function W(it,gt,ft){return gt||Zt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(gt,ft)}let O=R.length;function nt(it,gt,ft){let Ct,wt,ne,Ot=it.x-gt.x,me=it.y-gt.y,ge=ft.x-it.x,Re=ft.y-it.y,N=Ot*Ot+me*me,ni=Ot*Re-me*ge;if(Math.abs(ni)>Number.EPSILON){let de=Math.sqrt(N),Be=Math.sqrt(ge*ge+Re*Re),_t=gt.x-me/de,je=gt.y+Ot/de,Wt=ft.x-Re/Be,Kt=ft.y+ge/Be,P=((Wt-_t)*Re-(Kt-je)*ge)/(Ot*Re-me*ge);Ct=_t+Ot*P-it.x,wt=je+me*P-it.y;let T=Ct*Ct+wt*wt;if(T<=2)return new rt(Ct,wt);ne=Math.sqrt(T/2)}else{let de=!1;Ot>Number.EPSILON?ge>Number.EPSILON&&(de=!0):Ot<-Number.EPSILON?ge<-Number.EPSILON&&(de=!0):Math.sign(me)===Math.sign(Re)&&(de=!0),de?(Ct=-me,wt=Ot,ne=Math.sqrt(N)):(Ct=Ot,wt=me,ne=Math.sqrt(N/2))}return new rt(Ct/ne,wt/ne)}let X=[];for(let it=0,gt=U.length,ft=gt-1,Ct=it+1;it<gt;it++,ft++,Ct++)ft===gt&&(ft=0),Ct===gt&&(Ct=0),X[it]=nt(U[it],U[ft],U[Ct]);let K=[],tt,st=X.concat();for(let it=0,gt=I;it<gt;it++){let ft=L[it];tt=[];for(let Ct=0,wt=ft.length,ne=wt-1,Ot=Ct+1;Ct<wt;Ct++,ne++,Ot++)ne===wt&&(ne=0),Ot===wt&&(Ot=0),tt[Ct]=nt(ft[Ct],ft[ne],ft[Ot]);K.push(tt),st=st.concat(tt)}let ut;if(m===0)ut=ys.triangulateShape(U,L);else{let it=[],gt=[];for(let ft=0;ft<m;ft++){let Ct=ft/m,wt=d*Math.cos(Ct*Math.PI/2),ne=p*Math.sin(Ct*Math.PI/2)+x;for(let Ot=0,me=U.length;Ot<me;Ot++){let ge=W(U[Ot],X[Ot],ne);Ft(ge.x,ge.y,-wt),Ct===0&&it.push(ge)}for(let Ot=0,me=I;Ot<me;Ot++){let ge=L[Ot];tt=K[Ot];let Re=[];for(let N=0,ni=ge.length;N<ni;N++){let de=W(ge[N],tt[N],ne);Ft(de.x,de.y,-wt),Ct===0&&Re.push(de)}Ct===0&&gt.push(Re)}}ut=ys.triangulateShape(it,gt)}let $=ut.length,ct=p+x;for(let it=0;it<O;it++){let gt=f?W(R[it],st[it],ct):R[it];v?(b.copy(M.normals[0]).multiplyScalar(gt.x),w.copy(M.binormals[0]).multiplyScalar(gt.y),S.copy(_[0]).add(b).add(w),Ft(S.x,S.y,S.z)):Ft(gt.x,gt.y,0)}for(let it=1;it<=h;it++)for(let gt=0;gt<O;gt++){let ft=f?W(R[gt],st[gt],ct):R[gt];v?(b.copy(M.normals[it]).multiplyScalar(ft.x),w.copy(M.binormals[it]).multiplyScalar(ft.y),S.copy(_[it]).add(b).add(w),Ft(S.x,S.y,S.z)):Ft(ft.x,ft.y,u/h*it)}for(let it=m-1;it>=0;it--){let gt=it/m,ft=d*Math.cos(gt*Math.PI/2),Ct=p*Math.sin(gt*Math.PI/2)+x;for(let wt=0,ne=U.length;wt<ne;wt++){let Ot=W(U[wt],X[wt],Ct);Ft(Ot.x,Ot.y,u+ft)}for(let wt=0,ne=L.length;wt<ne;wt++){let Ot=L[wt];tt=K[wt];for(let me=0,ge=Ot.length;me<ge;me++){let Re=W(Ot[me],tt[me],Ct);v?Ft(Re.x,Re.y+_[h-1].y,_[h-1].x+ft):Ft(Re.x,Re.y,u+ft)}}}Et(),Nt();function Et(){let it=n.length/3;if(f){let gt=0,ft=O*gt;for(let Ct=0;Ct<$;Ct++){let wt=ut[Ct];Pe(wt[2]+ft,wt[1]+ft,wt[0]+ft)}gt=h+m*2,ft=O*gt;for(let Ct=0;Ct<$;Ct++){let wt=ut[Ct];Pe(wt[0]+ft,wt[1]+ft,wt[2]+ft)}}else{for(let gt=0;gt<$;gt++){let ft=ut[gt];Pe(ft[2],ft[1],ft[0])}for(let gt=0;gt<$;gt++){let ft=ut[gt];Pe(ft[0]+O*h,ft[1]+O*h,ft[2]+O*h)}}i.addGroup(it,n.length/3-it,0)}function Nt(){let it=n.length/3,gt=0;dt(U,gt),gt+=U.length;for(let ft=0,Ct=L.length;ft<Ct;ft++){let wt=L[ft];dt(wt,gt),gt+=wt.length}i.addGroup(it,n.length/3-it,1)}function dt(it,gt){let ft=it.length;for(;--ft>=0;){let Ct=ft,wt=ft-1;wt<0&&(wt=it.length-1);for(let ne=0,Ot=h+m*2;ne<Ot;ne++){let me=O*ne,ge=O*(ne+1),Re=gt+Ct+me,N=gt+wt+me,ni=gt+wt+ge,de=gt+Ct+ge;Vt(Re,N,ni,de)}}}function Ft(it,gt,ft){l.push(it),l.push(gt),l.push(ft)}function Pe(it,gt,ft){he(it),he(gt),he(ft);let Ct=n.length/3,wt=y.generateTopUV(i,n,Ct-3,Ct-2,Ct-1);pe(wt[0]),pe(wt[1]),pe(wt[2])}function Vt(it,gt,ft,Ct){he(it),he(gt),he(Ct),he(gt),he(ft),he(Ct);let wt=n.length/3,ne=y.generateSideWallUV(i,n,wt-6,wt-3,wt-2,wt-1);pe(ne[0]),pe(ne[1]),pe(ne[3]),pe(ne[1]),pe(ne[2]),pe(ne[3])}function he(it){n.push(l[it*3+0]),n.push(l[it*3+1]),n.push(l[it*3+2])}function pe(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return O0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ih[n.type]().fromJSON(n)),new s(i,t.options)}},U0={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(f,1-p),new rt(x,1-g)]:[new rt(a,1-l),new rt(h,1-u),new rt(d,1-p),new rt(m,1-g)]}};function O0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zn=class s extends Fa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Un=class s extends Me{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=le(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new A,f=new rt,d=new A,p=new A,x=new A,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let _=i+y*h*n,v=Math.sin(_),M=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*M,o.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),a.push(f.x,f.y);let b=l[3*w+0]*v,S=l[3*w+1],C=l[3*w+0]*M;c.push(b,S,C)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,M=v,w=v+t.length,b=v+t.length+1,S=v+1;r.push(M,w,S),r.push(b,S,w)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Je=class s extends Me{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let _=0;_<c;_++){let v=_*u-r;p.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,v=y+c*(g+1),M=y+1+c*(g+1),w=y+1+c*g;d.push(_,v,w),d.push(v,M,w)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},hn=class s extends Me{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/n,d=new A,p=new rt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,_=y,v=y+i+1,M=y+i+2,w=y+1;a.push(_,v,w),a.push(v,M,w)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qe=class s extends Me{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,f=new A,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],_=g/i,v=o+_*a,M=t*Math.cos(v),w=Math.sqrt(t*t-M*M),b=0;g===0&&o===0?b=.5/e:g===i&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let C=S/e,R=n+C*r;u.x=-w*Math.cos(R),u.y=M,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+b,1-_),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let _=h[g][y+1],v=h[g][y],M=h[g+1][y],w=h[g+1][y+1];(g!==0||o>0)&&d.push(_,v,w),(g!==i-1||l<Math.PI)&&d.push(v,M,w)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class s extends Me{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new A,d=new A,p=new A;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=n;g++){let y=g/n*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,y=(n+1)*(x-1)+m-1,_=(n+1)*(x-1)+m,v=(n+1)*x+m;l.push(g,y,v),l.push(y,_,v)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Is(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(zd(n))n.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(zd(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Si(s){let t={};for(let e=0;e<s.length;e++){let i=Is(s[e]);for(let n in i)t[n]=i[n]}return t}function zd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function B0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function du(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Nf={clone:Is,merge:Si},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=B0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(n.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new A().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Le().fromArray(n.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new te().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ws=class extends $t{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Wa=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function xa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var is=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends is{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-i;break;case Ch:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*i-e;break;case Ch:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+y*o[c+M]+_*o[l+M]+v*o[u+M];return r}},$a=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ya=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends is{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,y=u[g],_=u[g+1],v=t*f+p*2,M=h[v],w=h[v+1],b=W0(i,e,y,M,n);r[p]=Ff(b,x,_,w,m)}return r}};function Ff(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function V0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function W0(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Ff(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=V0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),xa(t.settings)&&(i.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Pa:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break;case Eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;xa(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;xa(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Dm(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===_a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,xa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ud(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Od(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=Pa;var ns=class extends Gi{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Vr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Gi{constructor(t,e,i,n){super(t,e,i,n)}};Ka.prototype.ValueTypeName="color";var ja=class extends Gi{constructor(t,e,i,n){super(t,e,i,n)}};ja.prototype.ValueTypeName="number";var Ja=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},uo=class extends Gi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Gi{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Vr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Gi{constructor(t,e,i,n){super(t,e,i,n)}};Qa.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new tl,el=class{constructor(t){this.manager=t!==void 0?t:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},po=class extends fo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Th=new te,Bd=new A,Hd=new A,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _n,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bd),Hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ya=new A,va=new ti,gn=new A,mo=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ya,va,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,va,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ya,va,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,va,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qn=new A,Gd=new rt,Vd=new rt,Ri=class extends mo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Gd,Vd),e.subVectors(Vd,Gd)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ss=class extends mo{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nh=class extends il{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xo=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var tr=-90,er=1,ur=class extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ri(tr,er,t,e);n.layers=this.layers,this.add(n);let r=new Ri(tr,er,t,e);r.layers=this.layers,this.add(r);let o=new Ri(tr,er,t,e);o.layers=this.layers,this.add(o);let a=new Ri(tr,er,t,e);a.layers=this.layers,this.add(a);let l=new Ri(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new Ri(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},nl=class extends Ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",X0=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",q0="[^"+fu.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",pu),Y0=/(WCOD+)?/.source.replace("WCOD",q0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),j0=new RegExp("^"+$0+Y0+Z0+K0+"$"),J0=["material","materials","bones","map"],Fh=class{constructor(t,e,i){let n=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(t){let e=j0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);J0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Fh;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yb=new Float32Array(1);var _u=class _u{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};_u.prototype.isMatrix2=!0;var zh=_u;function mu(s,t,e,i){let n=Q0(i);switch(e){case eu:return s*t;case ul:return s*t/n.components*n.byteLength;case dl:return s*t/n.components*n.byteLength;case os:return s*t*2/n.components*n.byteLength;case fl:return s*t*2/n.components*n.byteLength;case iu:return s*t*3/n.components*n.byteLength;case Pi:return s*t*4/n.components*n.byteLength;case pl:return s*t*4/n.components*n.byteLength;case bo:case Mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:case yl:return Math.max(s,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(s,8)*Math.max(t,8)/2;case vl:case _l:case Ml:case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bl:case To:case Sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Bl:case Hl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Gl:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Eo:case Wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q0(s){switch(s){case Di:case jh:return{byteLength:1,components:1};case mr:case Jh:case ki:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case un:case ll:case wi:return{byteLength:4,components:1};case Qh:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rp(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function og(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
}`,rx=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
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
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform float backgroundBlurriness;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,vy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,by=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,ky=`uniform float size;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,Uy=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:ag,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:xg,beginnormal_vertex:yg,bsdfs:vg,iridescence_fragment:_g,bumpmap_pars_fragment:bg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Tg,color_fragment:Eg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:kg,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:zg,envmap_fragment:Ug,envmap_common_pars_fragment:Og,envmap_pars_fragment:Bg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Jg,envmap_vertex:Gg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Yg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Kg,lights_pars_begin:jg,lights_toon_fragment:Qg,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:ix,lights_physical_fragment:nx,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,lightprobes_pars_fragment:lx,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:dx,map_fragment:fx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:yx,morphinstance_vertex:vx,morphcolor_vertex:_x,morphnormal_vertex:bx,morphtarget_pars_vertex:Mx,morphtarget_vertex:wx,normal_fragment_begin:Sx,normal_fragment_maps:Tx,normal_pars_fragment:Ex,normal_pars_vertex:Ax,normal_vertex:Rx,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:kx,packing:Nx,premultiplied_alpha_fragment:Fx,project_vertex:zx,dithering_fragment:Ux,dithering_pars_fragment:Ox,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:qx,skinning_pars_vertex:$x,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:Kx,specularmap_pars_fragment:jx,tonemapping_fragment:Jx,tonemapping_pars_fragment:Qx,transmission_fragment:ty,transmission_pars_fragment:ey,uv_pars_fragment:iy,uv_pars_vertex:ny,uv_vertex:sy,worldpos_vertex:ry,background_vert:oy,background_frag:ay,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:hy,cube_frag:uy,depth_vert:dy,depth_frag:fy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:yy,linedashed_frag:vy,meshbasic_vert:_y,meshbasic_frag:by,meshlambert_vert:My,meshlambert_frag:wy,meshmatcap_vert:Sy,meshmatcap_frag:Ty,meshnormal_vert:Ey,meshnormal_frag:Ay,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:ky,points_frag:Ny,shadow_vert:Fy,shadow_frag:zy,sprite_vert:Uy,sprite_frag:Oy},Tt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Mn={basic:{uniforms:Si([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Si([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Si([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Si([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Si([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Si([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Si([Tt.points,Tt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Si([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Si([Tt.common,Tt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Si([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Si([Tt.sprite,Tt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Si([Tt.common,Tt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Si([Tt.lights,Tt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Mn.physical={uniforms:Si([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var $l={r:0,b:0,g:0},By=new te,op=new jt;op.set(-1,0,0,0,1,0,0,0,1);function Hy(s,t,e,i,n,r){let o=new Pt(0),a=n===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=t.get(_,v)}return _}function p(y){let _=!1,v=d(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,_){let v=d(_);v&&v.isCubeTexture?(c===void 0&&(c=new kt(new _e(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Is(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ne,(h!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new kt(new Je(2,2),new fi({name:"BackgroundMaterial",uniforms:Is(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB($l,du(s)),e.buffers.color.setClear($l.r,$l.g,$l.b,_,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Gy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(L,F,H,I,U){let W=!1,O=u(L,I,H,F);r!==O&&(r=O,c(r.object)),W=d(L,I,H,U),W&&p(L,I,H,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(L,F,H,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,F,H,I){let U=I.wireframe===!0,W=i[F.id];W===void 0&&(W={},i[F.id]=W);let O=L.isInstancedMesh===!0?L.id:0,nt=W[O];nt===void 0&&(nt={},W[O]=nt);let X=nt[H.id];X===void 0&&(X={},nt[H.id]=X);let K=X[U];return K===void 0&&(K=f(l()),X[U]=K),K}function f(L){let F=[],H=[],I=[];for(let U=0;U<e;U++)F[U]=0,H[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:I,object:L,attributes:{},index:null}}function d(L,F,H,I){let U=r.attributes,W=F.attributes,O=0,nt=H.getAttributes();for(let X in nt)if(nt[X].location>=0){let tt=U[X],st=W[X];if(st===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),tt===void 0||tt.attribute!==st||st&&tt.data!==st.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function p(L,F,H,I){let U={},W=F.attributes,O=0,nt=H.getAttributes();for(let X in nt)if(nt[X].location>=0){let tt=W[X];tt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let st={};st.attribute=tt,tt&&tt.data&&(st.data=tt.data),U[X]=st,O++}r.attributes=U,r.attributesNum=O,r.index=I}function x(){let L=r.newAttributes;for(let F=0,H=L.length;F<H;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let H=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;H[L]=1,I[L]===0&&(s.enableVertexAttribArray(L),I[L]=1),U[L]!==F&&(s.vertexAttribDivisor(L,F),U[L]=F)}function y(){let L=r.newAttributes,F=r.enabledAttributes;for(let H=0,I=F.length;H<I;H++)F[H]!==L[H]&&(s.disableVertexAttribArray(H),F[H]=0)}function _(L,F,H,I,U,W,O){O===!0?s.vertexAttribIPointer(L,F,H,U,W):s.vertexAttribPointer(L,F,H,I,U,W)}function v(L,F,H,I){x();let U=I.attributes,W=H.getAttributes(),O=F.defaultAttributeValues;for(let nt in W){let X=W[nt];if(X.location>=0){let K=U[nt];if(K===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let tt=K.normalized,st=K.itemSize,ut=t.get(K);if(ut===void 0)continue;let $=ut.buffer,ct=ut.type,Et=ut.bytesPerElement,Nt=ct===s.INT||ct===s.UNSIGNED_INT||K.gpuType===ll;if(K.isInterleavedBufferAttribute){let dt=K.data,Ft=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Pe=K.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Vt=0;Vt<X.locationSize;Vt++)g(X.location+Vt,dt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Vt=0;Vt<X.locationSize;Vt++)m(X.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Vt=0;Vt<X.locationSize;Vt++)_(X.location+Vt,st/X.locationSize,ct,tt,Ft*Et,(Pe+st/X.locationSize*Vt)*Et,Nt)}else{if(K.isInstancedBufferAttribute){for(let dt=0;dt<X.locationSize;dt++)g(X.location+dt,K.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let dt=0;dt<X.locationSize;dt++)m(X.location+dt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let dt=0;dt<X.locationSize;dt++)_(X.location+dt,st/X.locationSize,ct,tt,st*Et,st/X.locationSize*dt*Et,Nt)}}else if(O!==void 0){let tt=O[nt];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(X.location,tt);break;case 3:s.vertexAttrib3fv(X.location,tt);break;case 4:s.vertexAttrib4fv(X.location,tt);break;default:s.vertexAttrib1fv(X.location,tt)}}}}y()}function M(){C();for(let L in i){let F=i[L];for(let H in F){let I=F[H];for(let U in I){let W=I[U];for(let O in W)h(W[O].object),delete W[O];delete I[U]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let H in F){let I=F[H];for(let U in I){let W=I[U];for(let O in W)h(W[O].object),delete W[O];delete I[U]}}delete i[L.id]}function b(L){for(let F in i){let H=i[F];for(let I in H){let U=H[I];if(U[L.id]===void 0)continue;let W=U[L.id];for(let O in W)h(W[O].object),delete W[O];delete U[L.id]}}}function S(L){for(let F in i){let H=i[F],I=L.isInstancedMesh===!0?L.id:0,U=H[I];if(U!==void 0){for(let W in U){let O=U[W];for(let nt in O)h(O[nt].object),delete O[nt];delete U[W]}delete H[I],Object.keys(H).length===0&&delete i[F]}}}function C(){R(),o=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Vy(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Wy(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(b){return!(b!==Pi&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let S=b===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Di&&b!==wi&&!S&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:M,samples:w}}function Xy(s){let t=this,e=null,i=0,n=!1,r=!1,o=new an,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,_=y*4,v=g.clippingState||null;l.value=v,v=h(p,f,_,d);for(let M=0;M!==_;++M)v[M]=e[M];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Po=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new to(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _e(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:Es});r.uniforms.tEquirect.value=e;let o=new kt(n,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=gi),new ur(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Uf=256,qy=3,$y=20,ap=256,lp=16,Yy=3,Zy=new A,Ky=new Pt,xr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ur(1,10,null),this._boxMesh=new kt(new _e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Zy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ky));let m=new ur(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,cu(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===pr?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),i=Math.log2(t)-qy;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Rs||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jy(),this._integrationMaterial=Jy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lp);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-Yy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ap*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qy());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Of(s,t,e){return new Po(s,{minFilter:Li,generateMipmaps:t,type:ki,colorSpace:Wr,depthBuffer:e})}function Io(s,t,e){return new fi({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:xi,blending:Es,depthTest:!1,depthWrite:!1})}function jy(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`)}function Jy(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lp}},`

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
	`)}function Qy(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$y}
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
	`)}function Bf(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===rl||d===ol)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Po(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===rl||d===ol,x=d===Rs||d===pr;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new xr(s)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new xr(s)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===rl?f.mapping=Rs:d===ol&&(f.mapping=pr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function ev(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&vs("WebGLRenderer: "+i+" extension not supported."),n}}}function iv(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,_=m.count>=65535?jr:Kr,v=new _(Math.ceil(y/3)*6,1),M=v.array;if(x!==null){let b=x.array;g=x.version;for(let S=0,C=0;S<y;S+=3){let R=b[S+0],L=b[S+1],F=b[S+2];M[C++]=R,M[C++]=L,M[C++]=L,M[C++]=F,M[C++]=F,M[C++]=R}}else{g=m.version;for(let b=0,S=0;b<y;b+=3){let C=b+0,R=b+1,L=b+2;M[S++]=C,M[S++]=R,M[S++]=R,M[S++]=L,M[S++]=L,M[S++]=C}}v.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,v)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function nv(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function rv(s,t,e){let i=new WeakMap,n=new Le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*M*4*u),b=new $r(w,v,M,u);b.type=wi,b.needsUpdate=!0;let S=_*4;for(let R=0;R<u;R++){let L=m[R],F=g[R],H=y[R],I=v*M*4*R;for(let U=0;U<L.count;U++){let W=U*S;d===!0&&(n.fromBufferAttribute(L,U),w[I+W+0]=n.x,w[I+W+1]=n.y,w[I+W+2]=n.z,w[I+W+3]=0),p===!0&&(n.fromBufferAttribute(F,U),w[I+W+4]=n.x,w[I+W+5]=n.y,w[I+W+6]=n.z,w[I+W+7]=0),x===!0&&(n.fromBufferAttribute(H,U),w[I+W+8]=n.x,w[I+W+9]=n.y,w[I+W+10]=n.z,w[I+W+11]=H.itemSize===4?n.w:1)}}f={count:u,texture:b,size:new rt(v,M)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ov(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var av={[Wh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function lv(s,t,e,i,n,r){let o=new ei(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new kt(h,u),d=new Ss(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,_=[],v=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let b=0;b<_.length;b++){let S=_[b];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){_=M,v=_.length>0&&_[0].isRenderPass===!0;let w=o.width,b=o.height;_.length>0&&a===null&&(a=new ei(w,b,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new ei(w,b,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&_.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ln(w,b),r===!0&&(c.format=Bn,c.type=Cs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<_.length;C++){let R=_[C];R.setSize&&R.setSize(w,b),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,w){if(m||M.toneMapping===Zi&&_.length===0)return!1;if(y=w,w!==null){let b=w.width,S=w.height;(o.width!==b||o.height!==S)&&this.setSize(b,S)}return v===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Zi,!0},this.hasRenderPass=function(){return v},this.end=function(M,w){M.toneMapping=g,m=!0;let b=o,S=a;for(let C=0;C<_.length;C++){let R=_[C];R.enabled!==!1&&(R.render(M,S,b,w),R.needsSwap!==!1&&(b=S,S=S===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},ve.getTransfer(p)===Ne&&(u.defines.SRGB_TRANSFER="");let C=av[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(y),M.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var cp=new Ci,hp=new ln(1,1),up=new eo(1),dp=new $r,fp=new Da,pp=new to,Gf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function yr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Gf[n];if(r===void 0&&(r=new Float32Array(n),Gf[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ai(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function li(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Kl(s,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function cv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;s.uniform2fv(this.addr,t),li(e,t)}}function uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ai(e,t))return;s.uniform3fv(this.addr,t),li(e,t)}}function dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;s.uniform4fv(this.addr,t),li(e,t)}}function fv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),li(e,t)}else{if(ai(e,i))return;qf.set(i),s.uniformMatrix2fv(this.addr,!1,qf),li(e,i)}}function pv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),li(e,t)}else{if(ai(e,i))return;Xf.set(i),s.uniformMatrix3fv(this.addr,!1,Xf),li(e,i)}}function mv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),li(e,t)}else{if(ai(e,i))return;Wf.set(i),s.uniformMatrix4fv(this.addr,!1,Wf),li(e,i)}}function gv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;s.uniform2iv(this.addr,t),li(e,t)}}function yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;s.uniform3iv(this.addr,t),li(e,t)}}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;s.uniform4iv(this.addr,t),li(e,t)}}function _v(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;s.uniform2uiv(this.addr,t),li(e,t)}}function Mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;s.uniform3uiv(this.addr,t),li(e,t)}}function wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;s.uniform4uiv(this.addr,t),li(e,t)}}function jl(s){return s.version===0&&(s.compareFunction=ru,s.needsUpdate=!0),s}function Sv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=jl(hp):r=cp,e.setTexture2D(t||r,n)}function Tv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||fp,n)}function Ev(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=jl(up):r=pp,e.setTextureCube(t||r,n)}function Av(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||dp,n)}function Rv(s){switch(s){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return vv;case 5125:return _v;case 36294:return bv;case 36295:return Mv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Av}}function Cv(s,t){s.uniform1fv(this.addr,t)}function Pv(s,t){let e=yr(t,this.size,2);s.uniform2fv(this.addr,e)}function Iv(s,t){let e=yr(t,this.size,3);s.uniform3fv(this.addr,e)}function Lv(s,t){let e=yr(t,this.size,4);s.uniform4fv(this.addr,e)}function Dv(s,t){let e=yr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function kv(s,t){let e=yr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Nv(s,t){let e=yr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fv(s,t){s.uniform1iv(this.addr,t)}function zv(s,t){s.uniform2iv(this.addr,t)}function Uv(s,t){s.uniform3iv(this.addr,t)}function Ov(s,t){s.uniform4iv(this.addr,t)}function Bv(s,t){s.uniform1uiv(this.addr,t)}function Hv(s,t){s.uniform2uiv(this.addr,t)}function Gv(s,t){s.uniform3uiv(this.addr,t)}function Vv(s,t){s.uniform4uiv(this.addr,t)}function Wv(s,t,e){let i=this.cache,n=t.length,r=Kl(e,n);ai(i,r)||(s.uniform1iv(this.addr,r),li(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=jl(hp):o=cp;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function Xv(s,t,e){let i=this.cache,n=t.length,r=Kl(e,n);ai(i,r)||(s.uniform1iv(this.addr,r),li(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||fp,r[o])}function qv(s,t,e){let i=this.cache,n=t.length,r=Kl(e,n);ai(i,r)||(s.uniform1iv(this.addr,r),li(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=jl(up):o=pp;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function $v(s,t,e){let i=this.cache,n=t.length,r=Kl(e,n);ai(i,r)||(s.uniform1iv(this.addr,r),li(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||dp,r[o])}function Yv(s){switch(s){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return kv;case 35676:return Nv;case 5124:case 35670:return Fv;case 35667:case 35671:return zv;case 35668:case 35672:return Uv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return Hv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return $v}}var wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rv(e.type)}},Su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yv(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},bu=/(\w+)(\])?(\[|\.)?/g;function $f(s,t){s.seq.push(t),s.map[t.id]=t}function Zv(s,t,e){let i=s.name,n=i.length;for(bu.lastIndex=0;;){let r=bu.exec(i),o=bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){$f(e,c===void 0?new wu(a,s,t):new Su(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Tu(a),$f(e,u)),e=u}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zv(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Yf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Kv=37297,jv=0;function Jv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Zf=new jt;function Qv(s){ve._getMatrix(Zf,ve.workingColorSpace,s);let t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(s)){case Xr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Kf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jv(s.getShaderSource(t),a)}else return r}function t_(s,t){let e=Qv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e_={[Wh]:"Linear",[Xh]:"Reinhard",[qh]:"Cineon",[vo]:"ACESFilmic",[Yh]:"AgX",[Zh]:"Neutral",[$h]:"Custom"};function i_(s,t){let e=e_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new A;function n_(){ve.getLuminanceCoefficients(Yl);let s=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function r_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Co(s){return s!==""}function jf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(s){return s.replace(a_,l_)}function l_(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eu(e)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(s){return s.replace(c_,h_)}function h_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function tp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var u_={[Ts]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function d_(s){return u_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f_={[pr]:"ENVMAP_MODE_REFRACTION"};function p_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":f_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m_={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function g_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":m_[s.combine]||"ENVMAP_BLENDING_NONE"}function x_(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=d_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p_(e),u=g_(e),f=s_(e),d=r_(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Co).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(x=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?ce.tonemapping_pars_fragment:"",e.toneMapping!==Zi?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,t_("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),o=Eu(o),o=jf(o,e),o=Jf(o,e),a=Eu(a),a=jf(a,e),a=Jf(a,e),o=Qf(o),a=Qf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,_=g+m+a,v=Yf(n,n.VERTEX_SHADER,y),M=Yf(n,n.FRAGMENT_SHADER,_);n.attachShader(p,v),n.attachShader(p,M),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(v)||"",H=n.getShaderInfoLog(M)||"",I=L.trim(),U=F.trim(),W=H.trim(),O=!0,nt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,v,M);else{let X=Kf(n,v,"vertex"),K=Kf(n,M,"fragment");Zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+X+`
`+K)}else I!==""?qt("WebGLProgram: Program Info Log:",I):(U===""||W==="")&&(nt=!1);nt&&(R.diagnostics={runnable:O,programLog:I,vertexShader:{log:U,prefix:x},fragmentShader:{log:W,prefix:m}})}n.deleteShader(v),n.deleteShader(M),b=new gr(n,p),S=o_(n,p)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,Kv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=M,this}var y_=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ru(t),e.set(t,i)),i}},Ru=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function v_(s){return s===os||s===To||s===Eo}function __(s,t,e,i,n,r){let o=new Yr,a=new Au,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,C,R,L,F){let H=R.fog,I=L.geometry,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=t.get(b.envMap||U,W),nt=f[b.type],X=i.precision;b.precision!==null&&(X=i.getMaxPrecision(b.precision),X!==b.precision&&qt("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=K!==void 0?K.length:0,st=0;I.morphAttributes.position!==void 0&&(st=1),I.morphAttributes.normal!==void 0&&(st=2),I.morphAttributes.color!==void 0&&(st=3);let ut,$,ct,Et;if(nt){let St=Mn[nt];ut=St.vertexShader,$=St.fragmentShader}else{ut=b.vertexShader,$=b.fragmentShader;let St=a.getVertexShaderStage(b),ze=a.getFragmentShaderStage(b);a.update(b,St,ze),ct=St.id,Et=ze.id}let Nt=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,Pe=L.isBatchedMesh===!0,Vt=!!b.map,he=!!b.matcap,pe=!!O,it=pe&&O.isPMREMTexture===!0,gt=!!b.aoMap,ft=!!b.lightMap,Ct=!!b.bumpMap&&b.wireframe===!1,wt=!!b.normalMap,ne=!!b.displacementMap,Ot=!!b.emissiveMap,me=!!b.metalnessMap,ge=!!b.roughnessMap,Re=b.anisotropy>0,N=b.clearcoat>0,ni=b.diffuseRoughness>0,de=b.dispersion>0,Be=b.retroreflectivity>0,_t=b.iridescence>0,je=b.sheen>0,Wt=b.transmission>0,Kt=Re&&!!b.anisotropyMap,P=N&&!!b.clearcoatMap,T=N&&!!b.clearcoatNormalMap,G=N&&!!b.clearcoatRoughnessMap,at=ni&&!!b.diffuseRoughnessMap,et=_t&&!!b.iridescenceMap,pt=_t&&!!b.iridescenceThicknessMap,bt=je&&!!b.sheenColorMap,j=je&&!!b.sheenRoughnessMap,J=!!b.specularMap,xt=!!b.specularColorMap,D=!!b.specularIntensityMap,Q=Wt&&!!b.transmissionMap,Y=Wt&&!!b.thicknessMap,yt=!!b.gradientMap,ht=!!b.alphaMap,mt=b.alphaTest>0,Bt=!!b.alphaHash,ae=!!b.extensions,lt=Zi;b.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(lt=s.toneMapping);let Gt=it?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,re={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:ut,fragmentShader:$,defines:b.defines,customVertexShaderID:ct,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Vt,matcap:he,envMap:pe,envMapMode:pe&&O.mapping,envMapPMREM:it,envMapMaxLod:it?Gt.length-1:null,envMapSize:it?Gt[0].width:null,aoMap:gt,lightMap:ft,bumpMap:Ct,normalMap:wt,displacementMap:ne,emissiveMap:Ot,normalMapObjectSpace:wt&&b.normalMapType===gf,normalMapTangentSpace:wt&&b.normalMapType===Xl,packedNormalMap:wt&&b.normalMapType===Xl&&v_(b.normalMap.format),metalnessMap:me,roughnessMap:ge,anisotropy:Re,anisotropyMap:Kt,clearcoat:N,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:ni,diffuseRoughnessMap:at,dispersion:de,retroreflection:Be,iridescence:_t,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:je,sheenColorMap:bt,sheenRoughnessMap:j,specularMap:J,specularColorMap:xt,specularIntensityMap:D,transmission:Wt,transmissionMap:Q,thicknessMap:Y,gradientMap:yt,opaque:b.transparent===!1&&b.blending===fr&&b.alphaToCoverage===!1,alphaMap:ht,alphaTest:mt,alphaHash:Bt,combine:b.combine,mapUv:Vt&&d(b.map.channel),aoMapUv:gt&&d(b.aoMap.channel),lightMapUv:ft&&d(b.lightMap.channel),bumpMapUv:Ct&&d(b.bumpMap.channel),normalMapUv:wt&&d(b.normalMap.channel),displacementMapUv:ne&&d(b.displacementMap.channel),emissiveMapUv:Ot&&d(b.emissiveMap.channel),metalnessMapUv:me&&d(b.metalnessMap.channel),roughnessMapUv:ge&&d(b.roughnessMap.channel),anisotropyMapUv:Kt&&d(b.anisotropyMap.channel),clearcoatMapUv:P&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(b.sheenRoughnessMap.channel),specularMapUv:J&&d(b.specularMap.channel),specularColorMapUv:xt&&d(b.specularColorMap.channel),specularIntensityMapUv:D&&d(b.specularIntensityMap.channel),transmissionMapUv:Q&&d(b.transmissionMap.channel),thicknessMapUv:Y&&d(b.thicknessMap.channel),alphaMapUv:ht&&d(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(wt||Re),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Vt||ht),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&wt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:st,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Vt&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===Ne,decodeVideoTextureEmissive:Ot&&b.emissiveMap.isVideoTexture===!0&&ve.getTransfer(b.emissiveMap.colorSpace)===Ne,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===$e,flipSided:b.side===xi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ae&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&b.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(m(S,b),g(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function g(b,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function y(b){let S=f[b.type],C;if(S){let R=Mn[S];C=Nf.clone(R.uniforms)}else C=b.uniforms;return C}function _(b,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new x_(s,S,b,n),c.push(C),h.set(S,C)),C}function v(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){a.remove(b)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:w}}function b_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function M_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ep(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ip(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let _=a(f,d,p,x,m,g);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function c(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||M_),i.length>1&&i.sort(d||ep),n.length>1&&n.sort(d||ep)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function w_(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new ip,s.set(i,[o])):n>=r.length?(o=new ip,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function S_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new Pt};break;case"SpotLight":e={position:new A,direction:new A,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function T_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var E_=0;function A_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function R_(s){let t=new S_,e=T_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let n=new A,r=new te,o=new te;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,_=0,v=0,M=0,w=0,b=0,S=0,C=0,R=0;c.sort(A_);for(let F=0,H=c.length;F<H;F++){let I=c[F],U=I.color,W=I.intensity,O=I.distance,nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===os?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*W,u+=U.g*W,f+=U.b*W;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],W);R++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=nt;let st=K.getViewportCount();for(let ut=0;ut<st;ut++)i.sunShadowMatrix[x+ut]=K.getMatrix(ut),i.sunShadowCascade[x+ut]=K._cascadeData[ut];x+=st,p++}i.sun[d]=X,d++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=I.shadow.matrix,M++}i.directional[m]=X,m++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(U).multiplyScalar(W),X.distance=O,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[y]=X;let K=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,K.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[y]=K.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=nt,b++}y++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(U).multiplyScalar(W),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=X,_++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(W),X.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[v]=X,v++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==_||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==M||L.numPointShadows!==w||L.numSpotShadows!==b||L.numSpotMaps!==S||L.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=_,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=y,L.rectAreaLength=_,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=M,L.numPointShadows=w,L.numSpotShadows=b,L.numSpotMaps=S,L.numLightProbes=R,i.version=E_++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),f++}else if(v.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function np(s){let t=new R_(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function C_(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new np(s),t.set(n,[a])):r>=o.length?(a=new np(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`,L_=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],D_=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],sp=new te,Ro=new A,Mu=new A;function k_(s,t,e){let i=new _n,n=new rt,r=new rt,o=new Le,a=new Wa,l=new Xa,c={},h=e.maxTextureSize,u={[rs]:xi,[xi]:rs,[$e]:$e},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:P_,fragmentShader:I_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(w,b,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===qd&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Es),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=g!==this.type;H&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=w.length;I<U;I++){let W=w[I],O=W.shadow;if(O===void 0){qt("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let nt=O.getFrameExtents();n.multiply(nt),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,O.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===dr){if(W.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ei(n.x,n.y,{format:os,type:ki,minFilter:gi,magFilter:gi,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new ln(n.x,n.y,wi),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=Dn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=oi,O.map.depthTexture.magFilter=oi}else W.isPointLight?(O.map=new Po(n.x),O.map.depthTexture=new eo(n.x,un)):(O.map=new ei(n.x,n.y),O.map.depthTexture=new ln(n.x,n.y,un)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=Dn,this.type===Ts?(O.map.depthTexture.compareFunction=X?su:nu,O.map.depthTexture.minFilter=gi,O.map.depthTexture.magFilter=gi):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=oi,O.map.depthTexture.magFilter=oi);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let K=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,S);let tt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let st=0;st<K;st++){let ut=O.getCamera(st);if(W.isPointLight){let $=O.camera,ct=O.matrix,Et=W.distance||$.far;Et!==$.far&&($.far=Et,$.updateProjectionMatrix()),Ro.setFromMatrixPosition(W.matrixWorld),$.position.copy(Ro),Mu.copy($.position),Mu.add(L_[st]),$.up.copy(D_[st]),$.lookAt(Mu),$.updateMatrixWorld(),ct.makeTranslation(-Ro.x,-Ro.y,-Ro.z),sp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(sp,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,st),s.clear();else{st===0&&(s.setRenderTarget(O.map),s.clear());let $=O.getViewport(st);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}i=O.getFrustum(st),v(b,S,ut,W,tt,this.type)}O.isPointLightShadow!==!0&&this.type===dr&&y(O,S),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,R,L)};function y(w,b){let S=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new ei(n.x,n.y,{format:os,type:ki}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,S,d,x,null)}function _(w,b,S,C){let R=null,L=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=R.uuid,H=b.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let U=I[H];U===void 0&&(U=R.clone(),I[H]=U,b.addEventListener("dispose",M)),R=U}if(R.visible=b.visible,R.wireframe=b.wireframe,C===dr?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:u[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=S}return R}function v(w,b,S,C,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===dr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=t.update(w),U=w.material;if(Array.isArray(U)){let W=I.groups;for(let O=0,nt=W.length;O<nt;O++){let X=W[O],K=U[X.materialIndex];if(K&&K.visible){let tt=_(w,K,C,L);w.onBeforeShadow(s,w,b,S,I,tt,X),s.renderBufferDirect(S,null,I,tt,w,X),w.onAfterShadow(s,w,b,S,I,tt,X)}}}else if(U.visible){let W=_(w,U,C,L);w.onBeforeShadow(s,w,b,S,I,W,null),s.renderBufferDirect(S,null,I,W,w,null),w.onAfterShadow(s,w,b,S,I,W,null)}}let H=w.children;for(let I=0,U=H.length;I<U;I++)v(H[I],b,S,C,R,L)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function N_(s,t){function e(){let D=!1,Q=new Le,Y=null,yt=new Le(0,0,0,0);return{setMask:function(ht){Y!==ht&&!D&&(s.colorMask(ht,ht,ht,ht),Y=ht)},setLocked:function(ht){D=ht},setClear:function(ht,mt,Bt,ae,lt){lt===!0&&(ht*=ae,mt*=ae,Bt*=ae),Q.set(ht,mt,Bt,ae),yt.equals(Q)===!1&&(s.clearColor(ht,mt,Bt,ae),yt.copy(Q))},reset:function(){D=!1,Y=null,yt.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,Y=null,yt=null,ht=null;return{setReversed:function(mt){if(Q!==mt){let Bt=t.get("EXT_clip_control");mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Q=mt;let ae=ht;ht=null,this.setClear(ae)}},getReversed:function(){return Q},setTest:function(mt){mt?dt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(mt){Y!==mt&&!D&&(s.depthMask(mt),Y=mt)},setFunc:function(mt){if(Q&&(mt=Af[mt]),yt!==mt){switch(mt){case Ma:s.depthFunc(s.NEVER);break;case wa:s.depthFunc(s.ALWAYS);break;case Sa:s.depthFunc(s.LESS);break;case nr:s.depthFunc(s.LEQUAL);break;case Ta:s.depthFunc(s.EQUAL);break;case Ea:s.depthFunc(s.GEQUAL);break;case Aa:s.depthFunc(s.GREATER);break;case Ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){ht!==mt&&(ht=mt,Q&&(mt=1-mt),s.clearDepth(mt))},reset:function(){D=!1,Y=null,yt=null,ht=null,Q=!1}}}function n(){let D=!1,Q=null,Y=null,yt=null,ht=null,mt=null,Bt=null,ae=null,lt=null;return{setTest:function(Gt){D||(Gt?dt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(Gt){Q!==Gt&&!D&&(s.stencilMask(Gt),Q=Gt)},setFunc:function(Gt,re,St){(Y!==Gt||yt!==re||ht!==St)&&(s.stencilFunc(Gt,re,St),Y=Gt,yt=re,ht=St)},setOp:function(Gt,re,St){(mt!==Gt||Bt!==re||ae!==St)&&(s.stencilOp(Gt,re,St),mt=Gt,Bt=re,ae=St)},setLocked:function(Gt){D=Gt},setClear:function(Gt){lt!==Gt&&(s.clearStencil(Gt),lt=Gt)},reset:function(){D=!1,Q=null,Y=null,yt=null,ht=null,mt=null,Bt=null,ae=null,lt=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,v=null,M=null,w=null,b=null,S=new Pt(0,0,0),C=0,R=!1,L=null,F=null,H=null,I=null,U=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,nt=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=nt>=2);let K=null,tt={},st=s.getParameter(s.SCISSOR_BOX),ut=s.getParameter(s.VIEWPORT),$=new Le().fromArray(st),ct=new Le().fromArray(ut);function Et(D,Q,Y,yt){let ht=new Uint8Array(4),mt=s.createTexture();s.bindTexture(D,mt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<Y;Bt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(Q+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return mt}let Nt={};Nt[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(s.DEPTH_TEST),o.setFunc(nr),Ct(!1),wt(Uh),dt(s.CULL_FACE),gt(Es);function dt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ft(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Pe(D,Q){return f[D]!==Q?(s.bindFramebuffer(D,Q),f[D]=Q,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Vt(D,Q){let Y=p,yt=!1;if(D){Y=d.get(Q),Y===void 0&&(Y=[],d.set(Q,Y));let ht=D.textures;if(Y.length!==ht.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Bt=ht.length;mt<Bt;mt++)Y[mt]=s.COLOR_ATTACHMENT0+mt;Y.length=ht.length,yt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,yt=!0);yt&&s.drawBuffers(Y)}function he(D){return x!==D?(s.useProgram(D),x=D,!0):!1}let pe={[As]:s.FUNC_ADD,[Yd]:s.FUNC_SUBTRACT,[Zd]:s.FUNC_REVERSE_SUBTRACT};pe[Kd]=s.MIN,pe[jd]=s.MAX;let it={[Jd]:s.ZERO,[Qd]:s.ONE,[tf]:s.SRC_COLOR,[Hh]:s.SRC_ALPHA,[af]:s.SRC_ALPHA_SATURATE,[rf]:s.DST_COLOR,[nf]:s.DST_ALPHA,[ef]:s.ONE_MINUS_SRC_COLOR,[Gh]:s.ONE_MINUS_SRC_ALPHA,[of]:s.ONE_MINUS_DST_COLOR,[sf]:s.ONE_MINUS_DST_ALPHA,[lf]:s.CONSTANT_COLOR,[cf]:s.ONE_MINUS_CONSTANT_COLOR,[hf]:s.CONSTANT_ALPHA,[uf]:s.ONE_MINUS_CONSTANT_ALPHA};function gt(D,Q,Y,yt,ht,mt,Bt,ae,lt,Gt){if(D===Es){m===!0&&(Ft(s.BLEND),m=!1);return}if(m===!1&&(dt(s.BLEND),m=!0),D!==$d){if(D!==g||Gt!==R){if((y!==As||M!==As)&&(s.blendEquation(s.FUNC_ADD),y=As,M=As),Gt)switch(D){case fr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yo:s.blendFunc(s.ONE,s.ONE);break;case Oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Zt("WebGLState: Invalid blending: ",D);break}else switch(D){case fr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Oh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",D);break}_=null,v=null,w=null,b=null,S.set(0,0,0),C=0,g=D,R=Gt}return}ht=ht||Q,mt=mt||Y,Bt=Bt||yt,(Q!==y||ht!==M)&&(s.blendEquationSeparate(pe[Q],pe[ht]),y=Q,M=ht),(Y!==_||yt!==v||mt!==w||Bt!==b)&&(s.blendFuncSeparate(it[Y],it[yt],it[mt],it[Bt]),_=Y,v=yt,w=mt,b=Bt),(ae.equals(S)===!1||lt!==C)&&(s.blendColor(ae.r,ae.g,ae.b,lt),S.copy(ae),C=lt),g=D,R=!1}function ft(D,Q){D.side===$e?Ft(s.CULL_FACE):dt(s.CULL_FACE);let Y=D.side===xi;Q&&(Y=!Y),Ct(Y),D.blending===fr&&D.transparent===!1?gt(Es):gt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let yt=D.stencilWrite;a.setTest(yt),yt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function wt(D){D!==Wd?(dt(s.CULL_FACE),D!==F&&(D===Uh?s.cullFace(s.BACK):D===Xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),F=D}function ne(D){D!==H&&(O&&s.lineWidth(D),H=D)}function Ot(D,Q,Y){D?(dt(s.POLYGON_OFFSET_FILL),(I!==Q||U!==Y)&&(I=Q,U=Y,o.getReversed()&&(Q=-Q,Y=-Y),s.polygonOffset(Q,Y))):Ft(s.POLYGON_OFFSET_FILL)}function me(D){D?dt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function ge(D){D===void 0&&(D=s.TEXTURE0+W-1),K!==D&&(s.activeTexture(D),K=D)}function Re(D,Q,Y){Y===void 0&&(K===null?Y=s.TEXTURE0+W-1:Y=K);let yt=tt[Y];yt===void 0&&(yt={type:void 0,texture:void 0},tt[Y]=yt),(yt.type!==D||yt.texture!==Q)&&(K!==Y&&(s.activeTexture(Y),K=Y),s.bindTexture(D,Q||Nt[D]),yt.type=D,yt.texture=Q)}function N(){let D=tt[K];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ni(){try{s.compressedTexImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Be(){try{s.texSubImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function _t(){try{s.texSubImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function je(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Kt(){try{s.texStorage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function P(){try{s.texStorage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function T(){try{s.texImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function G(){try{s.texImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function at(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function et(D,Q){u[D]!==Q&&(s.pixelStorei(D,Q),u[D]=Q)}function pt(D){$.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function bt(D){ct.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ct.copy(D))}function j(D,Q){let Y=c.get(Q);Y===void 0&&(Y=new WeakMap,c.set(Q,Y));let yt=Y.get(D);yt===void 0&&(yt=s.getUniformBlockIndex(Q,D.name),s.uniformBlockBinding(Q,yt,yt),Y.set(D,yt))}function J(D,Q,Y){let ht=c.get(Q).get(D);l[ht]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,Y),l[ht]=Y)}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,tt={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,v=null,M=null,w=null,b=null,S=new Pt(0,0,0),C=0,R=!1,L=null,F=null,H=null,I=null,U=null,$.set(0,0,s.canvas.width,s.canvas.height),ct.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Ft,bindFramebuffer:Pe,drawBuffers:Vt,useProgram:he,setBlending:gt,setMaterial:ft,setFlipSided:Ct,setCullFace:wt,setLineWidth:ne,setPolygonOffset:Ot,setScissorTest:me,activeTexture:ge,bindTexture:Re,unbindTexture:N,compressedTexImage2D:ni,compressedTexImage3D:de,texImage2D:T,texImage3D:G,pixelStorei:et,getParameter:at,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:Kt,texStorage3D:P,texSubImage2D:Be,texSubImage3D:_t,compressedTexSubImage2D:je,compressedTexSubImage3D:Wt,scissor:pt,viewport:bt,reset:xt}}function F_(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):qr("canvas")}function y(P,T,G){let at=1,et=Kt(P);if((et.width>G||et.height>G)&&(at=G/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pt=Math.floor(at*et.width),bt=Math.floor(at*et.height);f===void 0&&(f=g(pt,bt));let j=T?g(pt,bt):f;return j.width=pt,j.height=bt,j.getContext("2d").drawImage(P,0,0,pt,bt),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+bt+")."),j}else return"data"in P&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function _(P){return P.generateMipmaps}function v(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(P,T,G,at,et,pt=!1){if(P!==null){if(s[P]!==void 0)return s[P];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let bt;at&&(bt=t.get("EXT_texture_norm16"),bt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===s.RED&&(G===s.FLOAT&&(j=s.R32F),G===s.HALF_FLOAT&&(j=s.R16F),G===s.UNSIGNED_BYTE&&(j=s.R8),G===s.UNSIGNED_SHORT&&bt&&(j=bt.R16_EXT),G===s.SHORT&&bt&&(j=bt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.R8UI),G===s.UNSIGNED_SHORT&&(j=s.R16UI),G===s.UNSIGNED_INT&&(j=s.R32UI),G===s.BYTE&&(j=s.R8I),G===s.SHORT&&(j=s.R16I),G===s.INT&&(j=s.R32I)),T===s.RG&&(G===s.FLOAT&&(j=s.RG32F),G===s.HALF_FLOAT&&(j=s.RG16F),G===s.UNSIGNED_BYTE&&(j=s.RG8),G===s.UNSIGNED_SHORT&&bt&&(j=bt.RG16_EXT),G===s.SHORT&&bt&&(j=bt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RG8UI),G===s.UNSIGNED_SHORT&&(j=s.RG16UI),G===s.UNSIGNED_INT&&(j=s.RG32UI),G===s.BYTE&&(j=s.RG8I),G===s.SHORT&&(j=s.RG16I),G===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGB8UI),G===s.UNSIGNED_SHORT&&(j=s.RGB16UI),G===s.UNSIGNED_INT&&(j=s.RGB32UI),G===s.BYTE&&(j=s.RGB8I),G===s.SHORT&&(j=s.RGB16I),G===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),G===s.UNSIGNED_INT&&(j=s.RGBA32UI),G===s.BYTE&&(j=s.RGBA8I),G===s.SHORT&&(j=s.RGBA16I),G===s.INT&&(j=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&bt&&(j=bt.RGB16_EXT),G===s.SHORT&&bt&&(j=bt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),T===s.RGBA){let J=pt?Xr:ve.getTransfer(et);G===s.FLOAT&&(j=s.RGBA32F),G===s.HALF_FLOAT&&(j=s.RGBA16F),G===s.UNSIGNED_BYTE&&(j=J===Ne?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&bt&&(j=bt.RGBA16_EXT),G===s.SHORT&&bt&&(j=bt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function b(P,T){let G;return P?T===null||T===un||T===Cs?G=s.DEPTH24_STENCIL8:T===wi?G=s.DEPTH32F_STENCIL8:T===mr&&(G=s.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===un||T===Cs?G=s.DEPTH_COMPONENT24:T===wi?G=s.DEPTH_COMPONENT32F:T===mr&&(G=s.DEPTH_COMPONENT16),G}function S(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==oi&&P.minFilter!==gi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),x.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(P){H(P.target)}function F(P){I(P.target)}function H(P){P.removeEventListener("dispose",L),R(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",F),R(P),nt(P)}function U(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):H(T))}p.clear(),u.clear()}function W(P){let T=i.get(P);if(T.__webglInit===void 0)return;let G=P.source,at=d.get(G);if(at){let et=at[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&O(P),Object.keys(at).length===0&&d.delete(G)}i.remove(P)}function O(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let G=P.source,at=d.get(G);delete at[T.__cacheKey],o.memory.textures--}function nt(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&H(G),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let pt=0;pt<T.__webglFramebuffer[et].length;pt++)s.deleteFramebuffer(T.__webglFramebuffer[et][pt]);else s.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)s.deleteFramebuffer(T.__webglFramebuffer[et]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let at=P.textures;for(let et=0,pt=at.length;et<pt;et++){let bt=i.get(at[et]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),o.memory.textures--),i.remove(at[et])}i.remove(P)}let X=0;function K(){X=0}function tt(){return X}function st(P){X=P}function ut(){let P=X;return P>=n.maxTextures&&qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,P}function $(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ct(P,T){let G=i.get(P);if(P.isVideoTexture&&je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let at=P.image;if(at===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function Et(P,T){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ft(G,P,T);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function Nt(P,T){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ft(G,P,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function dt(P,T){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Ct(G,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let Ft={[qi]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[Ca]:s.MIRRORED_REPEAT},Pe={[oi]:s.NEAREST,[pf]:s.NEAREST_MIPMAP_NEAREST,[_o]:s.NEAREST_MIPMAP_LINEAR,[gi]:s.LINEAR,[al]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},Vt={[yf]:s.NEVER,[ru]:s.ALWAYS,[vf]:s.LESS,[nu]:s.LEQUAL,[_f]:s.EQUAL,[su]:s.GEQUAL,[bf]:s.GREATER,[Mf]:s.NOTEQUAL};function he(P,T){if(T.type===wi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===gi||T.magFilter===al||T.magFilter===_o||T.magFilter===Li||T.minFilter===gi||T.minFilter===al||T.minFilter===_o||T.minFilter===Li)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Ft[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ft[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ft[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Pe[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Pe[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===oi||T.minFilter!==_o&&T.minFilter!==Li||T.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function pe(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),C(T));let at=T.source,et=d.get(at);et===void 0&&(et={},d.set(at,et));let pt=$(T);if(pt!==P.__cacheKey){et[pt]===void 0&&(et[pt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[pt].usedTimes++;let bt=et[P.__cacheKey];bt!==void 0&&(et[P.__cacheKey].usedTimes--,bt.usedTimes===0&&O(T)),P.__cacheKey=pt,P.__webglTexture=et[pt].texture}return G}function it(P,T,G){return Math.floor(Math.floor(P/G)/T)}function gt(P,T,G,at){let pt=P.updateRanges;if(pt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,at,T.data);else{pt.sort((D,Q)=>D.start-Q.start);let bt=0;for(let D=1;D<pt.length;D++){let Q=pt[bt],Y=pt[D],yt=Q.start+Q.count,ht=it(Y.start,T.width,4),mt=it(Q.start,T.width,4);Y.start<=yt+1&&ht===mt&&it(Y.start+Y.count-1,T.width,4)===ht?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++bt,pt[bt]=Y)}pt.length=bt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let D=0,Q=pt.length;D<Q;D++){let Y=pt[D],yt=Math.floor(Y.start/4),ht=Math.ceil(Y.count/4),mt=yt%T.width,Bt=Math.floor(yt/T.width),ae=ht,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(s.TEXTURE_2D,0,mt,Bt,ae,lt,G,at,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function ft(P,T,G){let at=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=s.TEXTURE_3D);let et=pe(P,T),pt=T.source;e.bindTexture(at,P.__webglTexture,s.TEXTURE0+G);let bt=i.get(pt);if(pt.version!==bt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=ve.getPrimaries(ve.workingColorSpace),Gt=T.colorSpace===Hn?null:ve.getPrimaries(T.colorSpace),re=T.colorSpace===Hn||lt===Gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=y(T.image,!1,n.maxTextureSize);J=Wt(T,J);let xt=r.convert(T.format,T.colorSpace),D=r.convert(T.type),Q=w(T.internalFormat,xt,D,T.normalized,T.colorSpace,T.isVideoTexture);he(at,T);let Y,yt=T.mipmaps,ht=T.isVideoTexture!==!0,mt=bt.__version===void 0||et===!0,Bt=pt.dataReady,ae=S(T,J);if(T.isDepthTexture)Q=b(T.format===Bn,T.type),mt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,Q,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,Q,J.width,J.height,0,xt,D,null));else if(T.isDataTexture)if(yt.length>0){ht&&mt&&e.texStorage2D(s.TEXTURE_2D,ae,Q,yt[0].width,yt[0].height);for(let lt=0,Gt=yt.length;lt<Gt;lt++)Y=yt[lt],ht?Bt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Y.width,Y.height,xt,D,Y.data):e.texImage2D(s.TEXTURE_2D,lt,Q,Y.width,Y.height,0,xt,D,Y.data);T.generateMipmaps=!1}else ht?(mt&&e.texStorage2D(s.TEXTURE_2D,ae,Q,J.width,J.height),Bt&&gt(T,J,xt,D)):e.texImage2D(s.TEXTURE_2D,0,Q,J.width,J.height,0,xt,D,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Q,yt[0].width,yt[0].height,J.depth);for(let lt=0,Gt=yt.length;lt<Gt;lt++)if(Y=yt[lt],T.format!==Pi)if(xt!==null)if(ht){if(Bt)if(T.layerUpdates.size>0){let re=mu(Y.width,Y.height,T.format,T.type);for(let St of T.layerUpdates){let ze=Y.data.subarray(St*re/Y.data.BYTES_PER_ELEMENT,(St+1)*re/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,St,Y.width,Y.height,1,xt,ze)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,Y.width,Y.height,J.depth,xt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,Q,Y.width,Y.height,J.depth,0,Y.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,Y.width,Y.height,J.depth,xt,D,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,Q,Y.width,Y.height,J.depth,0,xt,D,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&mt&&e.texStorage2D(s.TEXTURE_2D,ae,Q,yt[0].width,yt[0].height);for(let lt=0,Gt=yt.length;lt<Gt;lt++)Y=yt[lt],T.format!==Pi?xt!==null?ht?Bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,Y.width,Y.height,xt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,Q,Y.width,Y.height,0,Y.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Bt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Y.width,Y.height,xt,D,Y.data):e.texImage2D(s.TEXTURE_2D,lt,Q,Y.width,Y.height,0,xt,D,Y.data)}else if(T.isDataArrayTexture)if(ht){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Q,J.width,J.height,J.depth),Bt)if(T.layerUpdates.size>0){let lt=mu(J.width,J.height,T.format,T.type);for(let Gt of T.layerUpdates){let re=J.data.subarray(Gt*lt/J.data.BYTES_PER_ELEMENT,(Gt+1)*lt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Gt,J.width,J.height,1,xt,D,re)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,xt,D,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,xt,D,J.data);else if(T.isData3DTexture)ht?(mt&&e.texStorage3D(s.TEXTURE_3D,ae,Q,J.width,J.height,J.depth),Bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,xt,D,J.data)):e.texImage3D(s.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,xt,D,J.data);else if(T.isFramebufferTexture){if(mt)if(ht)e.texStorage2D(s.TEXTURE_2D,ae,Q,J.width,J.height);else{let lt=J.width,Gt=J.height;for(let re=0;re<ae;re++)e.texImage2D(s.TEXTURE_2D,re,Q,lt,Gt,0,xt,D,null),lt>>=1,Gt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let lt=s.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),J.parentNode!==lt){lt.appendChild(J),u.add(T),lt.onpaint=Gt=>{let re=Gt.changedElements;for(let St of u)re.includes(St.image)&&(St.needsUpdate=!0)},lt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let re=s.RGBA,St=s.RGBA,ze=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,re,St,ze,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(yt.length>0){if(ht&&mt){let lt=Kt(yt[0]);e.texStorage2D(s.TEXTURE_2D,ae,Q,lt.width,lt.height)}for(let lt=0,Gt=yt.length;lt<Gt;lt++)Y=yt[lt],ht?Bt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,xt,D,Y):e.texImage2D(s.TEXTURE_2D,lt,Q,xt,D,Y);T.generateMipmaps=!1}else if(ht){if(mt){let lt=Kt(J);e.texStorage2D(s.TEXTURE_2D,ae,Q,lt.width,lt.height)}Bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,D,J)}else e.texImage2D(s.TEXTURE_2D,0,Q,xt,D,J);_(T)&&T.mipmapsAutoUpdate===!0&&v(at),bt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ct(P,T,G){if(T.image.length!==6)return;let at=pe(P,T),et=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let pt=i.get(et);if(et.version!==pt.__version||at===!0){e.activeTexture(s.TEXTURE0+G);let bt=ve.getPrimaries(ve.workingColorSpace),j=T.colorSpace===Hn?null:ve.getPrimaries(T.colorSpace),J=T.colorSpace===Hn||bt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let St=0;St<6;St++)!xt&&!D?Q[St]=y(T.image[St],!0,n.maxCubemapSize):Q[St]=D?T.image[St].image:T.image[St],Q[St]=Wt(T,Q[St]);let Y=Q[0],yt=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),mt=w(T.internalFormat,yt,ht,T.normalized,T.colorSpace),Bt=T.isVideoTexture!==!0,ae=pt.__version===void 0||at===!0,lt=et.dataReady,Gt=S(T,Y);he(s.TEXTURE_CUBE_MAP,T);let re;if(T.isDepthTexture){if(mt=b(T.format===Bn,T.type),ae)if(Bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,Y.width,Y.height,0,yt,ht,null)}else if(xt){Bt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,mt,Y.width,Y.height);for(let St=0;St<6;St++){re=Q[St].mipmaps;for(let ze=0;ze<re.length;ze++){let hi=re[ze];T.format!==Pi?yt!==null?Bt?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze,0,0,hi.width,hi.height,yt,hi.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze,mt,hi.width,hi.height,0,hi.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze,0,0,hi.width,hi.height,yt,ht,hi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze,mt,hi.width,hi.height,0,yt,ht,hi.data)}}}else{if(re=T.mipmaps,Bt&&ae){re.length>0&&Gt++;let St=Kt(Q[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,mt,St.width,St.height)}for(let St=0;St<6;St++)if(D){Bt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Q[St].width,Q[St].height,yt,ht,Q[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,Q[St].width,Q[St].height,0,yt,ht,Q[St].data);for(let ze=0;ze<re.length;ze++){let $n=re[ze].image[St].image;Bt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze+1,0,0,$n.width,$n.height,yt,ht,$n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze+1,mt,$n.width,$n.height,0,yt,ht,$n.data)}}else{Bt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,yt,ht,Q[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,yt,ht,Q[St]);for(let ze=0;ze<re.length;ze++){let hi=re[ze];Bt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze+1,0,0,yt,ht,hi.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze+1,mt,yt,ht,hi.image[St])}}}_(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),pt.__version=et.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function wt(P,T,G,at,et,pt){let bt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),J=w(G.internalFormat,bt,j,G.normalized,G.colorSpace),xt=i.get(T),D=i.get(G);if(D.__renderTarget=T,!xt.__hasExternalTextures){let Q=Math.max(1,T.width>>pt),Y=Math.max(1,T.height>>pt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,J,Q,Y,T.depth,0,bt,j,null):e.texImage2D(et,pt,J,Q,Y,0,bt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,et,D.__webglTexture,0,Be(T)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,et,D.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(P,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let at=T.depthTexture,et=at&&at.isDepthTexture?at.type:null,pt=b(T.stencilBuffer,et),bt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Be(T),pt,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Be(T),pt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,pt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,P)}else{let at=T.textures;for(let et=0;et<at.length;et++){let pt=at[et],bt=r.convert(pt.format,pt.colorSpace),j=r.convert(pt.type),J=w(pt.internalFormat,bt,j,pt.normalized,pt.colorSpace);_t(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Be(T),J,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Be(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(P,T,G){let at=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(T.depthTexture);et.__renderTarget=T;let pt=at?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||pt.width!==T.width||pt.height!==T.height)&&(pt.width=T.width,pt.height=T.height,T.depthTexture.needsUpdate=!0),at?dt(T.depthTexture,0):ct(T.depthTexture,0);let bt=et.__webglTexture,j=Be(T),J=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,xt=T.depthTexture.format===Bn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Dn)_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,J,bt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,xt,J,bt,0);else if(T.depthTexture.format===Bn)_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,J,bt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,xt,J,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(P){let T=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let at=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=at}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let at=0;at<6;at++)Ot(T.__webglFramebuffer[at],P,at);else P.texture.mipmaps.length>0?Ot(T.__webglFramebuffer[0],P,0):Ot(T.__webglFramebuffer,P,0);else if(G){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=s.createRenderbuffer(),ne(T.__webglDepthbuffer[at],P,!1);else{let et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ne(T.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(P,T,G){let at=i.get(P);T!==void 0&&wt(at.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&me(P)}function Re(P){let T=P.texture,G=i.get(P),at=i.get(T);P.addEventListener("dispose",F),C(P);let et=P.textures,pt=P.isWebGLCubeRenderTarget===!0,bt=et.length>1;if(bt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=T.version,o.memory.textures++),pt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[j][J]=s.createFramebuffer()}else G.__webglFramebuffer[j]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)G.__webglFramebuffer[j]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(bt)for(let j=0,J=et.length;j<J;j++){let xt=i.get(et[j]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&_t(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let J=et[j];G.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let xt=r.convert(J.format,J.colorSpace),D=r.convert(J.type),Q=w(J.internalFormat,xt,D,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),Y=Be(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,Q,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,G.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),he(s.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)wt(G.__webglFramebuffer[j][J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else wt(G.__webglFramebuffer[j],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let j=0,J=et.length;j<J;j++){let xt=et[j],D=i.get(xt),Q=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,D.__webglTexture),he(Q,xt),wt(G.__webglFramebuffer,P,xt,s.COLOR_ATTACHMENT0+j,Q,0),_(xt)&&v(Q)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,at.__webglTexture),he(j,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)wt(G.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,j,J);else wt(G.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,j,0);_(T)?v(j):T.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&me(P)}function N(P){let T=P.textures;for(let G=0,at=T.length;G<at;G++){let et=T[G];if(_(et)&&et.mipmapsAutoUpdate===!0){let pt=M(P),bt=i.get(et).__webglTexture;e.bindTexture(pt,bt),v(pt),e.unbindTexture()}}}let ni=[];function de(P){if(P.samples>0){if(_t(P)===!1){let T=P.textures,G=P.width,at=P.height,et=s.COLOR_BUFFER_BIT,pt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=i.get(P),j=T.length>1;if(j)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);let D=i.get(T[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,G,at,0,0,G,at,et,s.NEAREST),l===!0&&(ni.length=0,ni.push(s.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ni.push(pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ni))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);let D=i.get(T[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Be(P){return Math.min(n.maxSamples,P.samples)}function _t(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function je(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Wt(P,T){let G=P.colorSpace,at=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Wr&&G!==Hn&&(ve.getTransfer(G)===Ne?(at!==Pi||et!==Di)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",G)),T}function Kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=st,this.setTexture2D=ct,this.setTexture2DArray=Et,this.setTexture3D=Nt,this.setTextureCube=dt,this.rebindTextures=ge,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=_t,this.dispose=U}function z_(s,t){function e(i,n=Hn){let r,o=ve.getTransfer(n);if(i===Di)return s.UNSIGNED_BYTE;if(i===cl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===hl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Qh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return s.BYTE;if(i===Jh)return s.SHORT;if(i===mr)return s.UNSIGNED_SHORT;if(i===ll)return s.INT;if(i===un)return s.UNSIGNED_INT;if(i===wi)return s.FLOAT;if(i===ki)return s.HALF_FLOAT;if(i===eu)return s.ALPHA;if(i===iu)return s.RGB;if(i===Pi)return s.RGBA;if(i===Dn)return s.DEPTH_COMPONENT;if(i===Bn)return s.DEPTH_STENCIL;if(i===ul)return s.RED;if(i===dl)return s.RED_INTEGER;if(i===os)return s.RG;if(i===fl)return s.RG_INTEGER;if(i===pl)return s.RGBA_INTEGER;if(i===bo||i===Mo||i===wo||i===So)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===_l||i===bl||i===Ml||i===wl||i===To||i===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vl||i===_l)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ml)return r.COMPRESSED_R11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===To)return r.COMPRESSED_RG11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===kl||i===Nl||i===Fl||i===zl||i===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ul)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Bl||i===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ol)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Vl||i===Eo||i===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fi({vertexShader:U_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends yn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Cu,g={},y=e.getContextAttributes(),_=null,v=null,M=[],w=[],b=new rt,S=null,C=null,R=new Ri;R.viewport=new Le;let L=new Ri;L.viewport=new Le;let F=[R,L],H=new nl,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ct=M[$];return ct===void 0&&(ct=new lr,M[$]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function($){let ct=M[$];return ct===void 0&&(ct=new lr,M[$]=ct),ct.getGripSpace()},this.getHand=function($){let ct=M[$];return ct===void 0&&(ct=new lr,M[$]=ct),ct.getHandSpace()};function W($){let ct=w.indexOf($.inputSource);if(ct===-1)return;let Et=M[ct];Et!==void 0&&(Et.update($.inputSource,$.frame,c||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",nt);for(let $=0;$<M.length;$++){let ct=w[$];ct!==null&&(w[$]=null,M[$].disconnect(ct))}I=null,U=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(_),d=null,f=null,u=null,n=null,v=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",O),n.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Nt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?Bn:Dn,Nt=y.stencil?Cs:un);let Ft={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ei(f.textureWidth,f.textureHeight,{format:Pi,type:Di,depthTexture:new ln(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ei(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),ut.setContext(n),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let ct=0;ct<$.removed.length;ct++){let Et=$.removed[ct],Nt=w.indexOf(Et);Nt>=0&&(w[Nt]=null,M[Nt].disconnect(Et))}for(let ct=0;ct<$.added.length;ct++){let Et=$.added[ct],Nt=w.indexOf(Et);if(Nt===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=w.length){w.push(Et),Nt=Ft;break}else if(w[Ft]===null){w[Ft]=Et,Nt=Ft;break}if(Nt===-1)break}let dt=M[Nt];dt&&dt.connect(Et)}}function X($,ct){ct===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ct.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let ct=$.near,Et=$.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),H.near=L.near=R.near=ct,H.far=L.far=R.far=Et,(I!==H.near||U!==H.far)&&(n.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,U=H.far),H.layers.mask=$.layers.mask|6,R.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Nt=$.parent,dt=H.cameras;X(H,Nt);for(let Ft=0;Ft<dt.length;Ft++)X(dt[Ft],Nt);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),K($,H,Nt)};function K($,ct,Et){Et===null?$.matrix.copy(ct.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(ct.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=or*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function($){return g[$]};let tt=null;function st($,ct){if(h=ct.getViewerPose(c||o),p=ct,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Nt=!1;Et.length!==H.cameras.length&&(H.cameras.length=0,Nt=!0);for(let Vt=0;Vt<Et.length;Vt++){let he=Et[Vt],pe=null;if(d!==null)pe=d.getViewport(he);else{let gt=u.getViewSubImage(f,he);pe=gt.viewport,Vt===0&&(t.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(v))}let it=F[Vt];it===void 0&&(it=new Ri,it.layers.enable(Vt),it.viewport=new Le,F[Vt]=it),it.matrix.fromArray(he.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(he.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(pe.x,pe.y,pe.width,pe.height),Vt===0&&(H.matrix.copy(it.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Nt===!0&&H.cameras.push(it)}let dt=n.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Vt=u.getDepthInformation(Et[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,n.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Vt=0;Vt<Et.length;Vt++){let he=Et[Vt].camera;if(he){let pe=g[he];pe||(pe=new io,g[he]=pe);let it=u.getCameraImage(he);pe.sourceTexture=it}}}}for(let Et=0;Et<M.length;Et++){let Nt=w[Et],dt=M[Et];Nt!==null&&dt!==void 0&&dt.update(Nt,ct,c||o)}tt&&tt($,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}let ut=new rp;ut.setAnimationLoop(st),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},B_=new te,mp=new jt;mp.set(-1,0,0,0,1,0,0,0,1);function H_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,du(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,_,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function G_(s,t,e,i){let n={},r={};function o(y,_){let v=_.program;i.uniformBlockBinding(y,v,n[y.id])}function a(y,_){let v=n[y.id];v===void 0&&(p(y),v=l(y),n[y.id]=v,y.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(y,M);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let _=s.createBuffer(),v=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,v,M),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(y){let _=n[y.id],v=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,b=v.length;w<b;w++){let S=v[w];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],w,C,M);else h(S,w,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,v,M){if(f(y,_,v,M)===!0){let w=y.__offset,b=y.value;if(Array.isArray(b)){let S=0;for(let C=0;C<b.length;C++){let R=b[C],L=x(R,!0);u(R,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function u(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function f(y,_,v,M){let w=y.value,b=_+"_"+v;if(Array.isArray(w)){M[b]===void 0&&(M[b]=[]);let S=M[b],C=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(C=!0);return C}return d(w,M,b)}function d(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let M=_[v];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function p(y){let _=y.uniforms,v=0,M=16;for(let b=0,S=_.length;b<S;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,L=C.length;R<L;R++){let F=C[R],H=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(_[b])||Array.isArray(F.value),U=v;for(let O=0,nt=H.length;O<nt;O++){let X=H[O],K=x(X,I),tt=v%M,st=tt%K.boundary,ut=tt+st;v+=st,ut!==0&&M-ut<K.storage&&(v+=M-ut),O===0&&(U=v),v+=K.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((v-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}let w=v%M;return w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function x(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let _=y.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:g}}var V_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function W_(){return bn===null&&(bn=new Nn(V_,16,16,os,ki),bn.name="DFG_LUT",bn.minFilter=gi,bn.magFilter=gi,bn.wrapS=xn,bn.wrapT=xn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Zl=class{constructor(t={}){let{canvas:e=Sf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Di}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,m=new Set([pl,fl,dl]),g=new Set([Di,un,mr,Cs,cl,hl]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,w=null,b=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,H=null,I=null,U=null;this._outputColorSpace=ke;let W=0,O=0,nt=null,X=-1,K=null,tt=new Le,st=new Le,ut=null,$=new Pt(0),ct=0,Et=e.width,Nt=e.height,dt=1,Ft=null,Pe=null,Vt=new Le(0,0,Et,Nt),he=new Le(0,0,Et,Nt),pe=!1,it=new _n,gt=new ka,ft=!1,Ct=!1,wt=new te,ne=new A,Ot=new Le,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Re(){return nt===null?dt:1}let N=i;function ni(E,k){return e.getContext(E,k)}let de,Be,_t,je,Wt,Kt,P,T,G,at,et,pt,bt,j,J,xt,D,Q,Y,yt,ht,mt,Bt;try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let k="webgl2";if(N=ni(k,E),N===null)throw ni(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(E){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+E.message),E}function ae(){de=new ev(N),de.init(),ht=new z_(N,de),Be=new Wy(N,de,t,ht),_t=new N_(N,de),Be.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),H=N.createFramebuffer(),I=N.createFramebuffer(),U=N.createFramebuffer(),je=new sv(N),Wt=new b_,Kt=new F_(N,de,_t,Wt,Be,ht,je),P=new tv(R),T=new og(N),mt=new Gy(N,T),G=new iv(N,T,je,mt),at=new ov(N,G,T,mt,je),Q=new rv(N,Be,Kt),J=new Xy(Wt),et=new __(R,P,de,Be,mt,J),pt=new H_(R,Wt),bt=new w_,j=new C_(de),D=new Hy(R,P,_t,at,p,l),xt=new k_(R,at,Be),Bt=new G_(N,je,Be,_t),Y=new Vy(N,de,je),yt=new nv(N,de,je),je.programs=et.programs,R.capabilities=Be,R.extensions=de,R.properties=Wt,R.renderLists=bt,R.shadowMap=xt,R.state=_t,R.info=je}x!==Di&&(C=new lv(x,e.width,e.height,a,n,r));let lt=new Pu(R,N);this.xr=lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=de.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=de.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(E){E!==void 0&&(dt=E,this.setSize(Et,Nt,!1))},this.getSize=function(E){return E.set(Et,Nt)},this.setSize=function(E,k,q=!0){if(lt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=E,Nt=k,e.width=Math.floor(E*dt),e.height=Math.floor(k*dt),q===!0&&(e.style.width=E+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Et*dt,Nt*dt).floor()},this.setDrawingBufferSize=function(E,k,q){Et=E,Nt=k,dt=q,e.width=Math.floor(E*q),e.height=Math.floor(k*q),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(x===Di){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,k,q,B){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,k,q,B),_t.viewport(tt.copy(Vt).multiplyScalar(Re()).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,k,q,B){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,k,q,B),_t.scissor(st.copy(he).multiplyScalar(Re()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){_t.setScissorTest(pe=E)},this.setOpaqueSort=function(E){Ft=E},this.setTransparentSort=function(E){Pe=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,q=!0){let B=0;if(E){let V=!1;if(nt!==null){let Mt=nt.texture.format;V=m.has(Mt)}if(V){let Mt=nt.texture.type,It=g.has(Mt),vt=D.getClearColor(),At=D.getClearAlpha(),zt=vt.r,ie=vt.g,xe=vt.b;It?(y[0]=zt,y[1]=ie,y[2]=xe,y[3]=At,N.clearBufferuiv(N.COLOR,0,y)):(_[0]=zt,_[1]=ie,_[2]=xe,_[3]=At,N.clearBufferiv(N.COLOR,0,_))}else B|=N.COLOR_BUFFER_BIT}k&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",St,!1),D.dispose(),bt.dispose(),j.dispose(),Kt.dispose(),Wt.dispose(),P.dispose(),at.dispose(),G.dispose(),mt.dispose(),Bt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",td),lt.removeEventListener("sessionend",ed),us.stop()};function Gt(E){E.preventDefault(),au("WebGLRenderer: Context Lost."),L=!0}function re(){au("WebGLRenderer: Context Restored."),L=!1;let E=je.autoReset,k=xt.enabled,q=xt.autoUpdate,B=xt.needsUpdate,V=xt.type;ae(),je.autoReset=E,xt.enabled=k,xt.autoUpdate=q,xt.needsUpdate=B,xt.type=V}function St(E){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){let k=E.target;k.removeEventListener("dispose",ze),hi(k)}function hi(E){$n(E),Wt.remove(E)}function $n(E){let k=Wt.get(E).programs;k!==void 0&&(k.forEach(function(q){et.releaseProgram(q)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,q,B,V,Mt){k===null&&(k=me);let It=V.isMesh&&V.matrixWorld.determinantAffine()<0,vt=Cm(E,k,q,B,V);_t.setMaterial(B,It);let At=q.index,zt=1;if(B.wireframe===!0){if(At=G.getWireframeAttribute(q),At===void 0)return;zt=2}let ie=q.drawRange,xe=q.attributes.position,Lt=ie.start*zt,ye=(ie.start+ie.count)*zt;Mt!==null&&(Lt=Math.max(Lt,Mt.start*zt),ye=Math.min(ye,(Mt.start+Mt.count)*zt)),At!==null?(Lt=Math.max(Lt,0),ye=Math.min(ye,At.count)):xe!=null&&(Lt=Math.max(Lt,0),ye=Math.min(ye,xe.count));let si=ye-Lt;if(si<0||si===1/0)return;mt.setup(V,B,vt,q,At);let Ve,He=Y;if(At!==null&&(Ve=T.get(At),He=yt,He.setIndex(Ve)),V.isMesh)B.wireframe===!0?(_t.setLineWidth(B.wireframeLinewidth*Re()),He.setMode(N.LINES)):He.setMode(N.TRIANGLES);else if(V.isLine){let yi=B.linewidth;yi===void 0&&(yi=1),_t.setLineWidth(yi*Re()),V.isLineSegments?He.setMode(N.LINES):V.isLineLoop?He.setMode(N.LINE_LOOP):He.setMode(N.LINE_STRIP)}else V.isPoints?He.setMode(N.POINTS):V.isSprite&&He.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(de.get("WEBGL_multi_draw"))He.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let yi=V._multiDrawStarts,Dt=V._multiDrawCounts,Ai=V._multiDrawCount,Ie=At?T.get(At).bytesPerElement:1,ds=Wt.get(B).currentProgram.getUniforms();for(let vi=0;vi<Ai;vi++)ds.setValue(N,"_gl_DrawID",vi),He.render(yi[vi]/Ie,Dt[vi])}else if(V.isInstancedMesh)He.renderInstances(Lt,si,V.count);else if(q.isInstancedBufferGeometry){let yi=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,yi);He.renderInstances(Lt,si,Dt)}else He.render(Lt,si)};function Qu(E,k,q,B){F!==null&&E.isNodeMaterial&&F.setObject(B,E),ft===!0&&J.setState(E,q,!1),E.transparent===!0&&E.side===$e&&E.forceSinglePass===!1?(E.side=xi,E.needsUpdate=!0,Ir(E,k,B),E.side=rs,E.needsUpdate=!0,Ir(E,k,B),E.side=$e):Ir(E,k,B)}this.compile=function(E,k,q=null){q===null&&(q=E),F!==null&&F.renderStart(E,k,q),w=j.get(q),w.init(k),S.push(w),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Ct=this.localClippingEnabled,ft=J.init(this.clippingPlanes,Ct),ft===!0&&J.setGlobalState(this.clippingPlanes,k),F!==null&&xt.render(w.state.shadowsArray,q,k);let B=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Mt=V.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){let vt=Mt[It];Qu(vt,q,k,V),B.add(vt)}else Qu(Mt,q,k,V),B.add(Mt)}),w=S.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(E,k,q=null){let B=this.compile(E,k,q);return new Promise(V=>{function Mt(){if(B.forEach(function(It){let At=Wt.get(It).currentProgram;(At===void 0||At.isReady())&&B.delete(It)}),B.size===0){V(E);return}setTimeout(Mt,10)}de.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let eh=null;function Am(E){eh&&eh(E)}function td(){us.stop()}function ed(){us.start()}let us=new rp;us.setAnimationLoop(Am),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(E){eh=E,lt.setAnimationLoop(E),E===null?us.stop():us.start()},lt.addEventListener("sessionstart",td),lt.addEventListener("sessionend",ed),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(E,k);let q=lt.enabled===!0&&lt.isPresenting===!0,B=C!==null&&(nt===null||q)&&C.begin(R,nt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,nt),w=j.get(E,S.length),w.init(k),w.state.textureUnits=Kt.getTextureUnits(),S.push(w),wt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?gt.setFromArrayCamera(k):it.setFromProjectionMatrix(wt,Xi,k.reversedDepth),Ct=this.localClippingEnabled,ft=J.init(this.clippingPlanes,Ct),M=bt.get(E,b.length),M.init(),b.push(M),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let It=R.xr.getDepthSensingMesh();It!==null&&ih(It,k,-1/0,R.sortObjects)}ih(E,k,0,R.sortObjects),M.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(Ft,Pe),ge=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ge&&D.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),ft===!0&&J.beginShadows();let V=w.state.shadowsArray;if(xt.render(V,E,k),ft===!0&&J.endShadows(),(B&&C.hasRenderPass())===!1){let It=M.opaque,vt=M.transmissive;if(w.setupLights(),k.isArrayCamera){let At=k.cameras;if(vt.length>0)for(let zt=0,ie=At.length;zt<ie;zt++){let xe=At[zt];nd(It,vt,E,xe)}ge&&D.render(E);for(let zt=0,ie=At.length;zt<ie;zt++){let xe=At[zt];id(M,E,xe,xe.viewport)}}else vt.length>0&&nd(It,vt,E,k),ge&&D.render(E),id(M,E,k)}nt!==null&&O===0&&(Kt.updateMultisampleRenderTarget(nt),Kt.updateRenderTargetMipmap(nt)),B&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),mt.resetDefaultState(),X=-1,K=null,S.pop(),S.length>0?(w=S[S.length-1],Kt.setTextureUnits(w.state.textureUnits),ft===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,F!==null&&F.renderEnd()};function ih(E,k,q,B){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let It=k.isArrayCamera?gt:it;if(!E.frustumCulled||E.intersectsFrustum(It)){B&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let vt=at.update(E),At=E.material;At.visible&&M.push(E,vt,At,q,Ot.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let It=k.isArrayCamera?gt:it;if(!E.frustumCulled||E.intersectsFrustum(It)){let vt=at.update(E),At=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(At)){let zt=vt.groups;for(let ie=0,xe=zt.length;ie<xe;ie++){let Lt=zt[ie],ye=At[Lt.materialIndex];ye&&ye.visible&&M.push(E,vt,ye,q,Ot.z,Lt,k)}}else At.visible&&M.push(E,vt,At,q,Ot.z,null,k)}}}let Mt=E.children;for(let It=0,vt=Mt.length;It<vt;It++)ih(Mt[It],k,q,B)}function id(E,k,q,B){let{opaque:V,transmissive:Mt,transparent:It}=E;w.setupLightsView(q),ft===!0&&J.setGlobalState(R.clippingPlanes,q),B&&_t.viewport(tt.copy(B)),V.length>0&&$o(V,k,q),Mt.length>0&&$o(Mt,k,q),It.length>0&&$o(It,k,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function nd(E,k,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Lt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new ei(1,1,{generateMipmaps:!0,type:Lt?ki:Di,minFilter:Li,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Mt=w.state.transmissionRenderTarget[B.id],It=B.viewport||tt;Mt.setSize(It.z*R.transmissionResolutionScale,It.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),At=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(Mt),R.getClearColor($),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),ge&&D.render(q);let ie=R.toneMapping;R.toneMapping=Zi;let xe=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ft===!0&&J.setGlobalState(R.clippingPlanes,B),$o(E,q,B),Kt.updateMultisampleRenderTarget(Mt),Kt.updateRenderTargetMipmap(Mt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ye=0,si=k.length;ye<si;ye++){let Ve=k[ye],{object:He,geometry:yi,material:Dt,group:Ai}=Ve;if(Dt.side===$e&&He.layers.test(B.layers)){let Ie=Dt.side;Dt.side=xi,Dt.needsUpdate=!0,sd(He,q,B,yi,Dt,Ai),Dt.side=Ie,Dt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Kt.updateMultisampleRenderTarget(Mt),Kt.updateRenderTargetMipmap(Mt))}R.setRenderTarget(vt,At,zt),R.setClearColor($,ct),xe!==void 0&&(B.viewport=xe),R.toneMapping=ie}function $o(E,k,q){let B=k.isScene===!0?k.overrideMaterial:null;for(let V=0,Mt=E.length;V<Mt;V++){let It=E[V],{object:vt,geometry:At,group:zt}=It,ie=It.material;ie.allowOverride===!0&&B!==null&&(ie=B),vt.layers.test(q.layers)&&sd(vt,k,q,At,ie,zt)}}function sd(E,k,q,B,V,Mt){F!==null&&V.isNodeMaterial&&F.setObject(E,V),E.onBeforeRender(R,k,q,B,V,Mt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(R,k,q,B,E,Mt),V.transparent===!0&&V.side===$e&&V.forceSinglePass===!1?(V.side=xi,V.needsUpdate=!0,R.renderBufferDirect(q,k,B,V,E,Mt),V.side=rs,V.needsUpdate=!0,R.renderBufferDirect(q,k,B,V,E,Mt),V.side=$e):R.renderBufferDirect(q,k,B,V,E,Mt),E.onAfterRender(R,k,q,B,V,Mt)}function rd(E){let k=0;for(let q of E)q.texture!==null&&k++;return k}function Ir(E,k,q){k.isScene!==!0&&(k=me);let B=Wt.get(E),V=w.state.lights,Mt=w.state.shadowsArray,It=V.state.version,vt=et.getParameters(E,V.state,Mt,k,q,w.state.lightProbeGridArray),At=et.getProgramCacheKey(vt),zt=B.programs;B.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,B.fog=k.fog;let ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;B.envMap=P.get(E.envMap||B.environment,ie),B.envMapRotation=B.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",ze),zt=new Map,B.programs=zt,B.programVariants=new Map);let xe=zt.get(At);if(xe!==void 0){if(B.currentProgram===xe&&B.lightsStateVersion===It)return ad(E,vt),xe}else vt.uniforms=et.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,q,vt),E.onBeforeCompile(vt,R),xe=et.acquireProgram(vt,At),zt.set(At,xe),B.uniforms=vt.uniforms;let Lt=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=J.uniform),ad(E,vt),B.needsLights=Im(E),B.lightsStateVersion=It,B.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.lightProbe.value=V.state.probe,Lt.sunLights.value=V.state.sun,Lt.sunLightShadows.value=V.state.sunShadow,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.sunShadowMatrix.value=V.state.sunShadowMatrix,Lt.sunShadowCascade.value=V.state.sunShadowCascade,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=rd(w.state.lightProbeGridArray),B.currentProgram=xe,B.uniformsList=null,xe}function Rm(E,k,q,B,V){let Mt=Wt.get(E),It=Mt.currentProgram.id+","+B+","+V,vt=Mt.programVariants.get(It);return vt===void 0?(vt=Ir(E,k,q),Mt.programVariants.set(It,vt)):(Mt.currentProgram=vt,Mt.uniformsList=null,Mt.outputColorSpace=B,Mt.toneMapping=V),vt}function od(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=gr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function ad(E,k){let q=Wt.get(E);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Cm(E,k,q,B,V){k.isScene!==!0&&(k=me),Kt.resetTextureUnits();let Mt=k.fog,It=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?k.environment:null,vt=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ve.workingColorSpace,At=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,zt=P.get(B.envMap||It,At),ie=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,xe=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Lt=!!q.morphAttributes.position,ye=!!q.morphAttributes.normal,si=!!q.morphAttributes.color,Ve=Zi;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ve=R.toneMapping);let He=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yi=He!==void 0?He.length:0,Dt=Wt.get(B),Ai=w.state.lights;if(ft===!0&&(Ct===!0||E!==K)){let Ye=E===K&&B.id===X;J.setState(B,E,Ye)}let Ie=!1,ds=!1;B.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Ai.state.version||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==zt||B.fog===!0&&Dt.fog!==Mt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==J.numPlanes||Dt.numIntersection!==J.numIntersection)||Dt.vertexAlphas!==ie||Dt.vertexTangents!==xe||Dt.morphTargets!==Lt||Dt.morphNormals!==ye||Dt.morphColors!==si||Dt.morphTargetsCount!==yi||Dt.numLightProbeGrids!==rd(w.state.lightProbeGridArray)?Ie=!0:(Dt.outputColorSpace!==vt||Dt.toneMapping!==Ve)&&(ds=!0):(Ie=!0,Dt.__version=B.version);let vi=Dt.currentProgram;(Ie===!0||ds===!0)&&(vi=ds===!0?Rm(B,k,V,vt,Ve):Ir(B,k,V),F&&B.isNodeMaterial&&F.onUpdateProgram(B,vi,Dt));let Yo=!1,Yn=!1,fs=!1,Ee=vi.getUniforms(),mi=Dt.uniforms;if(_t.useProgram(vi.program)&&(Yo=!0,Yn=!0,fs=!0),B.id!==X&&(X=B.id,Yn=!0),Yo||K!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(N,"projectionMatrix",E.projectionMatrix),Ee.setValue(N,"viewMatrix",E.matrixWorldInverse);let ui=Ee.map.cameraPosition;ui!==void 0&&ui.setValue(N,ne.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&Ee.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ee.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,Yn=!0,fs=!0)}if(Dt.needsLights&&(Ai.state.sunShadowMap.length>0&&Ee.setValue(N,"sunShadowMap",Ai.state.sunShadowMap,Kt),Ai.state.directionalShadowMap.length>0&&Ee.setValue(N,"directionalShadowMap",Ai.state.directionalShadowMap,Kt),Ai.state.spotShadowMap.length>0&&Ee.setValue(N,"spotShadowMap",Ai.state.spotShadowMap,Kt),Ai.state.pointShadowMap.length>0&&Ee.setValue(N,"pointShadowMap",Ai.state.pointShadowMap,Kt)),V.isSkinnedMesh){Ee.setOptional(N,V,"bindMatrix"),Ee.setOptional(N,V,"bindMatrixInverse");let Ye=V.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Ee.setValue(N,"boneTexture",Ye.boneTexture,Kt))}V.isBatchedMesh&&(Ee.setOptional(N,V,"batchingTexture"),Ee.setValue(N,"batchingTexture",V._matricesTexture,Kt),Ee.setOptional(N,V,"batchingIdTexture"),Ee.setValue(N,"batchingIdTexture",V._indirectTexture,Kt),Ee.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Ee.setValue(N,"batchingColorTexture",V._colorsTexture,Kt));let nn=q.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&Q.update(V,q,vi),(Yn||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,Ee.setValue(N,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&k.environment!==null&&(mi.envMapIntensity.value=k.environmentIntensity),mi.dfgLUT!==void 0&&(mi.dfgLUT.value=W_()),Yn){if(Ee.setValue(N,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&Pm(mi,fs),Mt&&B.fog===!0&&pt.refreshFogUniforms(mi,Mt),pt.refreshMaterialUniforms(mi,B,dt,Nt,w.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ye=v,ui=0;for(let En of w.state.lightProbeGridArray)En.texture!==null&&(Ye.textures[ui]=En.texture,Ye.min[ui]=En.boundingBox.min,Ye.max[ui]=En.boundingBox.max,Ye.resolution[ui]=En.resolution,ui++);for(let En in Ye)Ye[En].length=ui;mi.probesSH.value=Ye.textures,mi.probesMin.value=Ye.min,mi.probesMax.value=Ye.max,mi.probesResolution.value=Ye.resolution}gr.upload(N,od(Dt),mi,Kt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(gr.upload(N,od(Dt),mi,Kt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ee.setValue(N,"center",V.center),Ee.setValue(N,"modelViewMatrix",V.modelViewMatrix),Ee.setValue(N,"normalMatrix",V.normalMatrix),Ee.setValue(N,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){let Ye=B.uniformsGroups;for(let ui=0,En=Ye.length;ui<En;ui++){let cd=Ye[ui];Bt.update(cd,vi),Bt.bind(cd,vi)}}return vi}function Pm(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Im(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(E,k,q){let B=Wt.get(E);B.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=k,Wt.get(E.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let q=Wt.get(E);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,q=0){nt=E,W=k,O=q;let B=null,V=!1,Mt=!1;if(E){let vt=Wt.get(E);if(vt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(N.FRAMEBUFFER,vt.__webglFramebuffer),tt.copy(E.viewport),st.copy(E.scissor),ut=E.scissorTest,_t.viewport(tt),_t.scissor(st),_t.setScissorTest(ut),X=-1;return}else if(vt.__webglFramebuffer===void 0)Kt.setupRenderTarget(E);else if(vt.__hasExternalTextures)Kt.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(vt.__boundDepthTexture!==ie){if(ie!==null&&Wt.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Mt=!0);let zt=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?B=zt[k][q]:B=zt[k],V=!0):E.samples>0&&Kt.useMultisampledRTT(E)===!1?B=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[q]:B=zt,tt.copy(E.viewport),st.copy(E.scissor),ut=E.scissorTest}else tt.copy(Vt).multiplyScalar(dt).floor(),st.copy(he).multiplyScalar(dt).floor(),ut=pe;if(q!==0&&(B=H),_t.bindFramebuffer(N.FRAMEBUFFER,B)&&_t.drawBuffers(E,B),_t.viewport(tt),_t.scissor(st),_t.setScissorTest(ut),V){let vt=Wt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,vt.__webglTexture,q)}else if(Mt){let vt=k;for(let At=0;At<E.textures.length;At++){let zt=Wt.get(E.textures[At]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+At,zt.__webglTexture,q,vt)}}else if(E!==null&&q!==0){let vt=Wt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,q)}X=-1};function ld(E){let k=Wt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Be.textureFormatReadable(E.format),k.__typeReadable=Be.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,q,B,V,Mt,It,vt=0){if(!(E&&E.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At){_t.bindFramebuffer(N.FRAMEBUFFER,At);try{let zt=E.textures[vt],ie=zt.format,xe=zt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+vt);let Lt=ld(zt);if(Lt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-B&&q>=0&&q<=E.height-V&&N.readPixels(k,q,B,V,ht.convert(ie),ht.convert(xe),Mt)}finally{let zt=nt!==null?Wt.get(nt).__webglFramebuffer:null;_t.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,k,q,B,V,Mt,It,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At)if(k>=0&&k<=E.width-B&&q>=0&&q<=E.height-V){_t.bindFramebuffer(N.FRAMEBUFFER,At);let zt=E.textures[vt],ie=zt.format,xe=zt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+vt);let Lt=ld(zt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.bufferData(N.PIXEL_PACK_BUFFER,Mt.byteLength,N.STREAM_READ),N.readPixels(k,q,B,V,ht.convert(ie),ht.convert(xe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let si=nt!==null?Wt.get(nt).__webglFramebuffer:null;_t.bindFramebuffer(N.FRAMEBUFFER,si);let Ve=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ef(N,Ve,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ye),N.deleteSync(Ve),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,q=0){let B=Math.pow(2,-q),V=Math.floor(E.image.width*B),Mt=Math.floor(E.image.height*B),It=k!==null?k.x:0,vt=k!==null?k.y:0;Kt.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,It,vt,V,Mt),_t.unbindTexture()},this.copyTextureToTexture=function(E,k,q=null,B=null,V=0,Mt=0){let It,vt,At,zt,ie,xe,Lt,ye,si,Ve=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(q!==null)It=q.max.x-q.min.x,vt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,ie=q.min.y,xe=q.isBox3?q.min.z:0;else{let Ee=Math.pow(2,-V);It=Math.floor(Ve.width*Ee),vt=Math.floor(Ve.height*Ee),E.isDataArrayTexture?At=Ve.depth:E.isData3DTexture?At=Math.floor(Ve.depth*Ee):At=1,zt=0,ie=0,xe=0}B!==null?(Lt=B.x,ye=B.y,si=B.z):(Lt=0,ye=0,si=0);let He=ht.convert(k.format),yi=ht.convert(k.type),Dt;k.isData3DTexture?(Kt.setTexture3D(k,0),Dt=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Kt.setTexture2DArray(k,0),Dt=N.TEXTURE_2D_ARRAY):(Kt.setTexture2D(k,0),Dt=N.TEXTURE_2D),_t.activeTexture(N.TEXTURE0),_t.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),_t.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_t.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Ai=_t.getParameter(N.UNPACK_ROW_LENGTH),Ie=_t.getParameter(N.UNPACK_IMAGE_HEIGHT),ds=_t.getParameter(N.UNPACK_SKIP_PIXELS),vi=_t.getParameter(N.UNPACK_SKIP_ROWS),Yo=_t.getParameter(N.UNPACK_SKIP_IMAGES);_t.pixelStorei(N.UNPACK_ROW_LENGTH,Ve.width),_t.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ve.height),_t.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),_t.pixelStorei(N.UNPACK_SKIP_ROWS,ie),_t.pixelStorei(N.UNPACK_SKIP_IMAGES,xe);let Yn=E.isDataArrayTexture||E.isData3DTexture,fs=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Ee=Wt.get(E),mi=Wt.get(k),nn=Wt.get(Ee.__renderTarget),Ye=Wt.get(mi.__renderTarget);_t.bindFramebuffer(N.READ_FRAMEBUFFER,nn.__webglFramebuffer),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let ui=0;ui<At;ui++)Yn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,V,xe+ui),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.get(k).__webglTexture,Mt,si+ui)),N.blitFramebuffer(zt,ie,zt+It,ie+vt,Lt,ye,Lt+It,ye+vt,N.DEPTH_BUFFER_BIT,N.NEAREST);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Wt.has(E)){let Ee=Wt.get(E),mi=Wt.get(k);_t.bindFramebuffer(N.READ_FRAMEBUFFER,I),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,U);for(let nn=0;nn<At;nn++)Yn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.__webglTexture,V,xe+nn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,V),fs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mi.__webglTexture,Mt,si+nn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mi.__webglTexture,Mt),V!==0?N.blitFramebuffer(zt,ie,zt+It,ie+vt,Lt,ye,Lt+It,ye+vt,N.COLOR_BUFFER_BIT,N.NEAREST):fs?N.copyTexSubImage3D(Dt,Mt,Lt,ye,si+nn,zt,ie,It,vt):N.copyTexSubImage2D(Dt,Mt,Lt,ye,zt,ie,It,vt);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fs?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Dt,Mt,Lt,ye,si,It,vt,At,He,yi,Ve.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,Mt,Lt,ye,si,It,vt,At,He,Ve.data):N.texSubImage3D(Dt,Mt,Lt,ye,si,It,vt,At,He,yi,Ve):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Mt,Lt,ye,It,vt,He,yi,Ve.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Mt,Lt,ye,Ve.width,Ve.height,He,Ve.data):N.texSubImage2D(N.TEXTURE_2D,Mt,Lt,ye,It,vt,He,yi,Ve);_t.pixelStorei(N.UNPACK_ROW_LENGTH,Ai),_t.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ie),_t.pixelStorei(N.UNPACK_SKIP_PIXELS,ds),_t.pixelStorei(N.UNPACK_SKIP_ROWS,vi),_t.pixelStorei(N.UNPACK_SKIP_IMAGES,Yo),Mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&N.generateMipmap(Dt),_t.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&Kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Kt.setTextureCube(E,0):E.isData3DTexture?Kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Kt.setTexture2DArray(E,0):Kt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){W=0,O=0,nt=null,_t.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var X_={KeyW:["move","y",1],KeyS:["move","y",-1],KeyA:["move","x",-1],KeyD:["move","x",1],ArrowUp:["tool","y",1],ArrowDown:["tool","y",-1],ArrowLeft:["tool","x",-1],ArrowRight:["tool","x",1],KeyI:["tool","y",1],KeyK:["tool","y",-1],KeyJ:["tool","x",-1],KeyL:["tool","x",1],KeyQ:["aux","x",-1],KeyE:["aux","x",1]},gp={Space:"action",KeyF:"interact",Enter:"interact",Tab:"mode",KeyG:"mode",KeyC:"camera",KeyV:"camera",KeyH:"horn",ShiftLeft:"run",ShiftRight:"run",KeyP:"pause",Escape:"pause",KeyM:"map",F1:"help",Slash:"help",KeyR:"reset",KeyB:"beacon",Digit1:"v1",Digit2:"v2",Digit3:"v3",Digit4:"v4",Digit5:"v5",KeyO:"shop"},q_=new Set(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F1","Slash"]),Jl=class{constructor(t){this.dom=t,this.keys=new Set,this.axes={move:{x:0,y:0},tool:{x:0,y:0},aux:{x:0,y:0}},this.touchAxes={move:{x:0,y:0},tool:{x:0,y:0},aux:{x:0,y:0}},this.touchButtons=new Set,this.held=new Set,this.pressedSet=new Set,this.mouse={dx:0,dy:0,wheel:0,dragging:!1,lastMove:0},this.lastDevice="keyboard",this.enabled=!0,this.layoutMap=null,this.gamepadPrev={},this.pad={connected:!1,buttons:[],axes:[0,0,0,0]},this._bind(),navigator.keyboard&&navigator.keyboard.getLayoutMap&&navigator.keyboard.getLayoutMap().then(e=>this.layoutMap=e).catch(()=>{})}_bind(){document.addEventListener("click",o=>{let a=o.target&&o.target.closest&&o.target.closest("button");a&&setTimeout(()=>a.blur(),0)},!0),window.addEventListener("keydown",o=>{if(q_.has(o.code)&&o.preventDefault(),(o.code==="Space"||o.code==="Enter")&&document.activeElement&&document.activeElement.tagName==="BUTTON"&&document.activeElement.blur(),!(o.target&&(o.target.tagName==="INPUT"||o.target.tagName==="SELECT"))){if(this.lastDevice="keyboard",!this.keys.has(o.code)){let a=gp[o.code];a&&this.pressedSet.add(a)}this.keys.add(o.code)}}),window.addEventListener("keyup",o=>{this.keys.delete(o.code)}),window.addEventListener("blur",()=>this.keys.clear());let t=this.dom,e=!1,i=0,n=0;t.addEventListener("pointerdown",o=>{if(o.pointerType!=="touch"){e=!0,i=o.clientX,n=o.clientY,this.mouse.dragging=!0,this.lastDevice="keyboard";try{t.setPointerCapture(o.pointerId)}catch{}}}),t.addEventListener("pointermove",o=>{o.pointerType==="touch"||!e||(this.mouse.dx+=o.clientX-i,this.mouse.dy+=o.clientY-n,i=o.clientX,n=o.clientY,this.mouse.lastMove=performance.now())});let r=o=>{o.pointerType!=="touch"&&(e=!1,this.mouse.dragging=!1)};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),window.addEventListener("wheel",o=>{o.target&&o.target.closest&&o.target.closest(".modal, .modal-wrap")||(o.preventDefault(),this.mouse.wheel+=Math.sign(o.deltaY)*Math.min(3,Math.abs(o.deltaY)/60+.5),this.mouse.lastWheel=performance.now())},{passive:!1}),t.addEventListener("contextmenu",o=>o.preventDefault())}setTouchAxis(t,e,i){this.touchAxes[t].x=e,this.touchAxes[t].y=i,this.lastDevice="touch"}touchPress(t){this.pressedSet.add(t),this.touchButtons.add(t),this.lastDevice="touch"}touchRelease(t){this.touchButtons.delete(t)}touchLook(t,e){this.mouse.dx+=t,this.mouse.dy+=e,this.mouse.lastMove=performance.now()}touchZoom(t){this.mouse.wheel+=t}update(){let t=this.axes;for(let e in t)t[e].x=0,t[e].y=0;if(this.held.clear(),!this.enabled){this.pressedSet.clear();return}for(let e of this.keys){let i=X_[e];i&&(t[i[0]][i[1]]+=i[2]);let n=gp[e];n&&this.held.add(n)}for(let e in t)t[e].x=Math.max(-1,Math.min(1,t[e].x+this.touchAxes[e].x)),t[e].y=Math.max(-1,Math.min(1,t[e].y+this.touchAxes[e].y));for(let e of this.touchButtons)this.held.add(e);this._pollGamepad()}_pollGamepad(){let t=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let d of t)if(d&&d.connected){e=d;break}if(this.pad.connected=!!e,!e)return;for(let d=0;d<16;d++)this.pad.buttons[d]=!!(e.buttons[d]&&e.buttons[d].pressed);for(let d=0;d<4;d++)this.pad.axes[d]=Math.abs(e.axes[d]||0)<.15?0:e.axes[d];let i=d=>Math.abs(d)<.15?0:(d-Math.sign(d)*.15)/.85,n=i(e.axes[0]||0),r=i(e.axes[1]||0),o=i(e.axes[2]||0),a=i(e.axes[3]||0),l=this.axes;(n||r||o||a)&&(this.lastDevice="gamepad"),l.move.x=Lo(l.move.x+n),l.move.y=Lo(l.move.y-r),l.tool.x=Lo(l.tool.x+o),l.tool.y=Lo(l.tool.y-a);let c=d=>!!(e.buttons[d]&&e.buttons[d].pressed),h={0:"action",3:"interact",2:"mode",1:"camera",9:"pause",8:"reset",10:"run",11:"horn"};for(let d in h){let p=c(+d);p&&(this.held.add(h[d]),this.gamepadPrev[d]||(this.pressedSet.add(h[d]),this.lastDevice="gamepad")),this.gamepadPrev[d]=p}c(4)&&(l.aux.x-=1),c(5)&&(l.aux.x+=1);let u=e.buttons[7]?e.buttons[7].value:0,f=e.buttons[6]?e.buttons[6].value:0;(u>.05||f>.05)&&(l.move.y=Lo(l.move.y+u-f)),c(12)&&(l.tool.y=1),c(13)&&(l.tool.y=-1),c(14)&&(l.tool.x=-1),c(15)&&(l.tool.x=1)}axis(t){return this.axes[t]}down(t){return this.held.has(t)}pressed(t){return this.pressedSet.has(t)}consume(t){let e=this.pressedSet.has(t);return this.pressedSet.delete(t),e}takeMouse(){let t={dx:this.mouse.dx,dy:this.mouse.dy,wheel:this.mouse.wheel};return this.mouse.dx=0,this.mouse.dy=0,this.mouse.wheel=0,t}endFrame(){this.pressedSet.clear()}keyLabel(t){let e={Space:"Space",Tab:"Tab",ShiftLeft:"Shift",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Escape:"Esc",Enter:"Enter"};return e[t]?e[t]:this.layoutMap&&this.layoutMap.get(t)?this.layoutMap.get(t).toUpperCase():t.startsWith("Key")?t.slice(3):t.startsWith("Digit")?t.slice(5):t}};function Lo(s){return s<-1?-1:s>1?1:s}var Iu=Math.PI*2,Yw=Math.PI/180,Z=(s,t,e)=>s<t?t:s>e?e:s,Ls=(s,t,e)=>s+(t-s)*e,$_=(s,t,e)=>Z((e-s)/(t-s),0,1),Ds=(s,t,e)=>{let i=$_(s,t,e);return i*i*(3-2*i)},be=(s,t,e,i)=>Ls(s,t,1-Math.exp(-e*i));function Ae(s,t,e){return s<t?Math.min(s+e,t):Math.max(s-e,t)}function ks(s){return s=(s+Math.PI)%Iu,s<0&&(s+=Iu),s-Math.PI}function Gn(s,t){return ks(t-s)}function vr(s,t,e,i){return s+Gn(s,t)*(1-Math.exp(-e*i))}function Ue(s){let t=s>>>0;return function(){t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}var Ql=class{constructor(t=1){let e=Ue(t),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1)),o=i[n];i[n]=i[r],i[r]=o}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255];this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let n=0;n<256;n++){let r=e()*Iu;this.gx[n]=Math.cos(r),this.gy[n]=Math.sin(r)}}noise(t,e){let i=Math.floor(t),n=Math.floor(e),r=t-i,o=e-n,a=i&255,l=n&255,c=this.perm,h=this.gx,u=this.gy,f=c[a+c[l]],d=c[a+c[l+1]],p=c[a+1+c[l]],x=c[a+1+c[l+1]],m=h[f]*r+u[f]*o,g=h[p]*(r-1)+u[p]*o,y=h[d]*r+u[d]*(o-1),_=h[x]*(r-1)+u[x]*(o-1),v=r*r*r*(r*(r*6-15)+10),M=o*o*o*(o*(o*6-15)+10),w=m+(g-m)*v,b=y+(_-y)*v;return(w+(b-w)*M)*1.41}fbm(t,e,i=4,n=2,r=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<i;h++)l+=o*this.noise(t*a,e*a),c+=o,o*=r,a*=n;return l/c}tile(t,e,i,n=4){let r=1,o=0,a=0,l=1;for(let c=0;c<n;c++){let h=i*l,u=t*l,f=e*l,d=this.noise(u,f),p=this.noise(u-h,f),x=this.noise(u,f-h),m=this.noise(u-h,f-h),g=u/h,y=f/h,_=d*(1-g)*(1-y)+p*g*(1-y)+x*(1-g)*y+m*g*y;o+=_*r,a+=r,r*=.5,l*=2}return o/a}};function we(s){return"$"+Math.round(s).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}var tc=class{constructor(t,e){this.camera=t,this.terrain=e,this.yaw=0,this.pitch=.42,this.dist=10,this.distTarget=10,this.target=new A,this.smoothTarget=new A,this.mode="orbit",this.lastLook=0,this.cabYaw=0,this.cabPitch=-.08,this.shake=0,this._v=new A,this._q=new ti,this.first=!0,this.minDist=3,this.maxDist=40}snap(){this.first=!0}update(t,e,i,n){if((e.dx||e.dy)&&(this.lastLook=n),this.mode==="orbit"){if(this.yaw-=e.dx*.0055,this.pitch=Z(this.pitch+e.dy*.0055,-.15,1.35),e.wheel&&(this.distTarget=Z(this.distTarget*Math.pow(1.12,e.wheel),this.minDist,this.maxDist)),i.follow&&(Math.abs(i.speed)>1.2||i.followAlways)&&n-this.lastLook>1800){let d=i.heading+Math.PI+(i.speed<-.5?Math.PI:0);this.yaw=vr(this.yaw,d,i.followAlways?1.1:1.6,t)}this.target.copy(i.pos),this.target.y+=i.height||1.6,this.first?(this.smoothTarget.copy(this.target),this.dist=this.distTarget):(this.smoothTarget.x=be(this.smoothTarget.x,this.target.x,10,t),this.smoothTarget.y=be(this.smoothTarget.y,this.target.y,6,t),this.smoothTarget.z=be(this.smoothTarget.z,this.target.z,10,t)),this.dist=be(this.dist,this.distTarget,6,t);let o=Math.cos(this.pitch),a=Math.sin(this.pitch),l=this.dist,c=this._v.set(Math.sin(this.yaw)*o,a,Math.cos(this.yaw)*o),h=this.terrain;for(let d=.25;d<=1;d+=.125){let p=this.smoothTarget.x+c.x*l*d,x=this.smoothTarget.z+c.z*l*d,m=this.smoothTarget.y+c.y*l*d,g=h.heightAt(p,x)+.45;if(m<g){l=Math.max(this.minDist*.6,l*d-.3);break}}let u=this.camera;u.position.set(this.smoothTarget.x+c.x*l,this.smoothTarget.y+c.y*l,this.smoothTarget.z+c.z*l);let f=h.heightAt(u.position.x,u.position.z)+.5;u.position.y<f&&(u.position.y=f),u.up.set(0,1,0),u.lookAt(this.smoothTarget)}else if(this.mode==="cab"&&i.cab){this.cabYaw=Z(this.cabYaw-e.dx*.0055,-2.2,2.2),this.cabPitch=Z(this.cabPitch-e.dy*.0055,-1,.7),n-this.lastLook>2500&&(this.cabYaw=be(this.cabYaw,i.cabYawHint||0,1.2,t),this.cabPitch=be(this.cabPitch,i.cabPitchHint??-.08,1.2,t));let o=this.camera;this.cabLean=be(this.cabLean||0,Z(-(i.accel||0)*.012,-.06,.06),5,t),this.cabBob=be(this.cabBob||0,Z((i.vy||0)*.02,-.04,.04),8,t),o.position.copy(i.cab.pos),this._q.setFromEuler(new Oi(this.cabPitch+this.cabLean*.8,this.cabYaw+Math.PI,0,"YXZ")),o.quaternion.copy(i.cab.quat).multiply(this._q),this._v.set(0,this.cabBob,this.cabLean).applyQuaternion(i.cab.quat),o.position.add(this._v)}else if(this.mode==="hook"&&i.hook){let o=this.camera;o.position.copy(i.hook.from),o.up.set(Math.sin(i.heading),0,Math.cos(i.heading)),o.lookAt(i.hook.at)}if(this.shake>0){this.shake=Math.max(0,this.shake-t*2.5);let o=this.shake*.08;this.camera.position.x+=(Math.random()-.5)*o,this.camera.position.y+=(Math.random()-.5)*o}this.first=!1}setOrbitBehind(t,e=null){this.yaw=ks(t+Math.PI),e&&(this.distTarget=this.dist=e)}};var xp="assets/audio/",wn={dig:["dig_0","dig_1","dig_2","dig_3"],dirtThud:["dirt_drop_0","dirt_drop_1"],rockslide:["rockslide_0","rockslide_1","rockslide_2"],chain:["chain_0","chain_1"],panelDown:["panel_down","panel_down_1"],step_grass:["step_grass_0","step_grass_1","step_grass_2","step_grass_3"],step_concrete:["step_concrete_0","step_concrete_1","step_concrete_2","step_concrete_3"],step_dirt:["step_dirt_0","step_dirt_1","step_dirt_2","step_dirt_3"]},Y_={engineStart:"engine_start",engineStop:"engine_stop",bump:"bump",clunk:"clunk",bucketThud:"bucket_thud",lever:"lever",outrigger:"hydraulic_hit",placed:"placed",perfect:"perfect",stageDone:"stage_done",cash:"cash",cashBig:"cash_big",fanfare:"fanfare",confetti:"confetti",horn:"horn",airBrake:"air_brake",door:"door"},vp=["engine_idle","engine_load","tracks","machine_work","hydraulic","tip_hydraulic","dirt_pour","mixer_drum","concrete_pour","winch"],Z_=[...vp,"engine_start","engine_stop","bump","clunk","bucket_thud","lever","cash","door",...wn.dig,...wn.dirtThud,...wn.step_grass,...wn.step_dirt,...wn.step_concrete],K_=["air_brake","horn","hydraulic_hit","placed","perfect","stage_done","cash_big","fanfare","confetti",...wn.rockslide,...wn.chain,...wn.panelDown,"amb_birds","amb_site"],Lu=["music_construction","music_funshine","music_keep_moving"],ec=class{constructor(){this.ctx=null,this.buffers={},this.pending={},this.settings={master:.85,sfx:1,music:.45},this.sdkMuted=!1,this.adMuted=!1,this.voices=new Map,this._f=new A,this._u=new A,this.lastStep=0,this.musicIndex=Math.floor(Math.random()*Lu.length)}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t({latencyHint:"interactive"});let e=this.ctx;this.master=e.createGain(),this.master.connect(e.destination);let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=3,i.connect(this.master),this.sfx=e.createGain(),this.sfx.connect(i),this.ui=e.createGain(),this.ui.connect(this.master),this.amb=e.createGain(),this.amb.gain.value=.9,this.amb.connect(this.sfx),this.musicBus=e.createGain(),this.musicBus.connect(this.master),this.applyVolumes(),this.loadAll(Z_).then(()=>this.loadAll(K_)).then(()=>this.startAmbience())}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.musicStarted&&this.settings.music>0&&this.startMusic()}get ready(){return!!this.ctx}applyVolumes(){if(!this.ctx)return;let t=this.sdkMuted||this.adMuted,e=this.ctx.currentTime;this.master.gain.setTargetAtTime(t?0:this.settings.master,e,.05),this.sfx.gain.setTargetAtTime(this.settings.sfx,e,.05),this.ui.gain.setTargetAtTime(this.settings.sfx*.8,e,.05),this.musicBus.gain.setTargetAtTime(this.settings.music*.5,e,.2),this.musicEl&&(t||this.settings.music<=0?this.musicEl.pause():this.musicStarted&&this.musicEl.play().catch(()=>{}))}async loadAll(t){await Promise.all(t.map(e=>this.loadBuffer(e)))}loadBuffer(t){if(this.buffers[t])return Promise.resolve(this.buffers[t]);if(this.pending[t])return this.pending[t];let e=vp.includes(t)?".wav":".mp3",i=fetch(xp+t+e).then(n=>n.ok?n.arrayBuffer():Promise.reject(new Error(t))).then(n=>new Promise((r,o)=>this.ctx.decodeAudioData(n,r,o))).then(n=>(this.buffers[t]=n,e===".mp3"&&(n._trim=J_(n),n._lead=j_(n)),n)).catch(()=>null);return this.pending[t]=i,i}resolve(t){if(wn[t]){let e=wn[t];return e[Math.floor(Math.random()*e.length)]}return Y_[t]||t}panner(t){let e=this.ctx.createPanner();return e.panningModel="equalpower",e.distanceModel="inverse",e.refDistance=7,e.rolloffFactor=1.1,e.maxDistance=400,t&&Du(e,t),e}play(t,e={}){if(!this.ctx)return null;if(yp[t])return this.synth(t,e.volume??1);let i=this.resolve(t),n=this.buffers[i];if(!n)return this.pending[i]||this.loadBuffer(i),null;let r=this.ctx,o=r.createBufferSource();o.buffer=n;let a=(e.rate||1)*(e.vary===!1?1:.94+Math.random()*.12);o.playbackRate.value=a;let l=r.createGain(),c=e.volume??1,h=r.currentTime,u=n._lead||0,f=Math.max(.02,(n.duration-u)/a),d=Math.min(.006,f*.2),p=Math.min(.04,f*.3);l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(c,h+d),l.gain.setValueAtTime(c,h+Math.max(d,f-p)),l.gain.linearRampToValueAtTime(0,h+f),o.connect(l);let x=t==="cash"||t==="cashBig"||t==="placed"||t==="perfect"||t==="stageDone"||t==="fanfare"||t==="confetti";if(e.pos&&!x){let m=this.panner(e.pos);l.connect(m),m.connect(this.sfx)}else l.connect(x?this.ui:this.sfx);return o.start(h,u),o.stop(h+f+.01),o}synth(t,e=1){let i=this.ctx,n=yp[t],r=i.currentTime+.005,o=i.createGain();o.gain.value=e*n.vol;let a=i.createBiquadFilter();a.type="lowpass",a.frequency.value=n.lp||5e3,a.Q.value=.4,o.connect(a),a.connect(this.ui);let l=r;for(let c of n.notes){let h=i.createOscillator();h.type=c.type||"sine";let u=r+(c.at||0);h.frequency.setValueAtTime(c.f,u),c.f2&&h.frequency.exponentialRampToValueAtTime(c.f2,u+(c.glide||c.d*.6));let f=i.createGain(),d=c.g??1;f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(d,u+(c.a||.004)),f.gain.exponentialRampToValueAtTime(1e-4,u+c.d),h.connect(f),f.connect(o),h.start(u),h.stop(u+c.d+.02),l=Math.max(l,u+c.d+.03)}return setTimeout(()=>{try{o.disconnect(),a.disconnect()}catch{}},(l-i.currentTime)*1e3+50),null}footstep(t,e,i){let n=performance.now();if(n-this.lastStep<120)return;this.lastStep=n;let r=t==="grass"?"step_grass":t==="concrete"?"step_concrete":"step_dirt";this.play(r,{pos:i,volume:(t==="grass"?.3:.4)*e})}makeLoop(t,e,i=null){let n=this.ctx,r=this.buffers[t];if(!r)return this.loadBuffer(t),null;let o=n.createBufferSource();o.buffer=r,o.loop=!0,r._trim&&(o.loopStart=r._trim[0],o.loopEnd=r._trim[1]);let a=n.createGain();a.gain.value=0,o.connect(a);let l=a,c=null;return i&&(c=this.panner(i),a.connect(c),l=c),l.connect(e||this.sfx),o.start(0,Math.random()*r.duration*.9),{src:o,g:a,pan:c,vol:0}}machineVoice(t){let e=this.voices.get(t);return e||(e={loops:{},beep:null,beepPhase:0,digT:0,wasMoving:!1,wasTip:!1},this.voices.set(t,e)),e}setLoop(t,e,i,n,r,o){let a=t.loops[e];if(i<.002&&(!a||a.vol<.002)){if(a&&!a.stopped&&this.ctx.currentTime-(a.silentSince||0)>1.5){try{a.src.stop()}catch{}a.stopped=!0,delete t.loops[e]}else a&&!a.silentSince&&(a.silentSince=this.ctx.currentTime);a&&a.g.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!a){if(a=this.makeLoop(e,this.sfx,r),!a)return;t.loops[e]=a}a.silentSince=0,a.vol=i;let l=this.ctx.currentTime;a.g.gain.setTargetAtTime(i,l,.06),a.src.playbackRate.setTargetAtTime(n,l,.05),a.pan&&r&&Du(a.pan,r)}updateMachine(t,e,i){if(!this.ctx)return;let n=this.machineVoice(t),r=t.pos,o=e?1.25:1,a=t.rpm||0,l=t.engineOn&&a>200,c=Z((a-750)/1300,0,1.4),h=t.engineLoad||0;this.setLoop(n,"engine_idle",l?(.42-h*.15)*o:0,.88+c*1.15,r,e),this.setLoop(n,"engine_load",l?(.06+h*.38+c*.12)*o:0,.78+c*.75,r,e);let u=t.type;if(u==="excavator"){let p=Math.abs(t.trackL||0)+Math.abs(t.trackR||0);this.setLoop(n,"tracks",l?Z(p*.35,0,.6):0,.8+Z(p*.15,0,.5),r,e);let x=t.hydraulicDemand||0;this.setLoop(n,"hydraulic",l?Z(x*.3,0,.42):0,.85+Z(x*.25,0,.5),r,e),this.setLoop(n,"dirt_pour",Z((t.spillRate||0)*.5,0,.75),.9,r,e),n.digT-=1/60,(t.digRate||0)>.08&&n.digT<=0&&(n.digT=.28+Math.random()*.25,this.play("dig",{pos:t.lastTeeth||r,volume:Z(t.digRate*.6,.25,.9)}))}else if(u==="truck")this.setLoop(n,"tip_hydraulic",t.tipMoving?.35:0,1,r,e),this.setLoop(n,"dirt_pour",Z((t.outRate||0)*.35,0,.8),.85,r,e),(t.outRate||0)>.5&&!n.slid&&(n.slid=!0,this.play("rockslide",{pos:r,volume:.8})),(t.outRate||0)<.05&&(n.slid=!1);else if(u==="mixer")this.setLoop(n,"mixer_drum",l?Z(Math.abs(t.drumSpeed||0)*.25,0,.5):0,.8+Z(Math.abs(t.drumSpeed||0)*.12,0,.4),r,e),this.setLoop(n,"concrete_pour",Z((t.pour||0)*.6,0,.6),1,r,e),this.setLoop(n,"dirt_pour",t.loading?.35:0,.7,r,e);else if(u==="crane"){let p=t.vel||{};this.setLoop(n,"winch",l?Z(Math.abs(p.rope||0)*.25,0,.45):0,.85+Z(Math.abs(p.rope||0)*.1,0,.3),r,e),this.setLoop(n,"hydraulic",l?Z((t.hydraulicDemand||0)*.25,0,.35):0,.8,r,e)}let f=Math.abs(t.speed)>1.5;n.wasMoving&&Math.abs(t.speed)<.05&&t.type!=="excavator"&&this.play("airBrake",{pos:r,volume:.5}),f?n.wasMoving=!0:Math.abs(t.speed)<.05&&(n.wasMoving=!1);let d=t.speed<-.15&&t.type!=="excavator";this.updateBeeper(n,d&&l,r)}updateBeeper(t,e,i){let n=this.ctx;if(e&&!t.beep){let r=n.createOscillator();r.type="square",r.frequency.value=1180;let o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=1180,o.Q.value=2;let a=n.createGain();a.gain.value=0;let l=this.panner(i);r.connect(o),o.connect(a),a.connect(l),l.connect(this.sfx),r.start();let c=n.currentTime+.05;for(let h=0;h<400;h++)a.gain.setValueAtTime(.16,c+h*.85),a.gain.setValueAtTime(0,c+h*.85+.45);t.beep={osc:r,g:a,p:l}}else if(!e&&t.beep){let r=t.beep;r.g.gain.cancelScheduledValues(n.currentTime),r.g.gain.setValueAtTime(0,n.currentTime);try{r.osc.stop(n.currentTime+.05)}catch{}t.beep=null}t.beep&&i&&Du(t.beep.p,i)}startAmbience(){if(this.ambStarted||!this.ctx)return;let t=this.makeLoop("amb_birds",this.amb),e=this.makeLoop("amb_site",this.amb);if(!t&&!e)return;this.ambStarted=!0;let i=this.ctx.currentTime;t&&t.g.gain.setTargetAtTime(.5,i,1.5),e&&e.g.gain.setTargetAtTime(.22,i,2)}startMusic(){if(this.ctx){if(this.musicStarted=!0,!this.musicEl){let t=new Audio;t.preload="auto",t.crossOrigin="anonymous",t.addEventListener("ended",()=>{this.musicIndex=(this.musicIndex+1)%Lu.length,setTimeout(()=>this.playTrack(),12e3)}),this.musicEl=t;try{this.ctx.createMediaElementSource(t).connect(this.musicBus)}catch{t.volume=this.settings.music*.5}}this.playTrack()}}playTrack(){if(!this.musicEl||this.settings.music<=0||this.sdkMuted||this.adMuted)return;let t=Lu[this.musicIndex],e=this.musicEl;this.musicBlobs=this.musicBlobs||{};let i=n=>{e.src=n,e.play().catch(()=>{})};if(this.musicBlobs[t])return i(this.musicBlobs[t]);fetch(xp+t+".mp3").then(n=>n.ok?n.blob():Promise.reject(new Error(t))).then(n=>{let r=URL.createObjectURL(n);this.musicBlobs[t]=r,!this.sdkMuted&&!this.adMuted&&this.settings.music>0&&i(r)}).catch(()=>{})}update(t){if(!this.ctx)return;let e=this.ctx.listener,i=t.position,n=this._f.set(0,0,-1).applyQuaternion(t.quaternion),r=this._u.set(0,1,0).applyQuaternion(t.quaternion);if(e.positionX){let o=this.ctx.currentTime;e.positionX.setTargetAtTime(i.x,o,.02),e.positionY.setTargetAtTime(i.y,o,.02),e.positionZ.setTargetAtTime(i.z,o,.02),e.forwardX.setTargetAtTime(n.x,o,.02),e.forwardY.setTargetAtTime(n.y,o,.02),e.forwardZ.setTargetAtTime(n.z,o,.02),e.upX.setTargetAtTime(r.x,o,.02),e.upY.setTargetAtTime(r.y,o,.02),e.upZ.setTargetAtTime(r.z,o,.02)}else e.setPosition(i.x,i.y,i.z),e.setOrientation(n.x,n.y,n.z,r.x,r.y,r.z)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}),this.musicEl&&this.musicEl.pause()}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.musicEl&&this.musicStarted&&this.settings.music>0&&!this.sdkMuted&&!this.adMuted&&this.musicEl.play().catch(()=>{})}};function Du(s,t){if(s.positionX){let e=s.context.currentTime;s.positionX.setTargetAtTime(t.x,e,.03),s.positionY.setTargetAtTime(t.y+1,e,.03),s.positionZ.setTargetAtTime(t.z,e,.03)}else s.setPosition(t.x,t.y+1,t.z)}function j_(s){let t=s.getChannelData(0),e=Math.min(t.length,Math.floor(s.sampleRate*.15));for(let i=0;i<e;i++)if(Math.abs(t[i])>.004)return Math.max(0,i/s.sampleRate-.002);return 0}var yp={uiClick:{vol:.22,lp:3200,notes:[{f:620,f2:420,glide:.05,d:.09,g:1},{f:1240,f2:840,glide:.04,d:.05,g:.25}]},uiTick:{vol:.1,lp:4e3,notes:[{f:1050,d:.06,g:1}]},uiOpen:{vol:.16,lp:2600,notes:[{f:330,f2:520,glide:.09,d:.2,type:"triangle"},{f:660,f2:1040,glide:.09,d:.14,g:.2}]},uiClose:{vol:.13,lp:2400,notes:[{f:520,f2:330,glide:.09,d:.18,type:"triangle"}]},uiConfirm:{vol:.17,lp:4500,notes:[{f:659.3,d:.35,type:"triangle"},{f:987.8,d:.5,at:.075,type:"triangle"},{f:1975.5,d:.3,at:.075,g:.12}]},uiError:{vol:.12,lp:900,notes:[{f:196,d:.11,type:"square",g:.7},{f:185,d:.13,at:.12,type:"square",g:.7}]}};function J_(s){let t=s.getChannelData(0),e=1e-4,i=0,n=t.length-1;for(;i<t.length&&Math.abs(t[i])<e;)i++;for(;n>i&&Math.abs(t[n])<e;)n--;return[i/s.sampleRate,(n+1)/s.sampleRate]}var ic=class{constructor(){this.sdk=null,this.env="none",this.settingsListeners=[],this.gameplay=!1,this.adRunning=!1,this.systemInfo=null,this.user=null}async init(t=2500){let e=window.CrazyGames&&window.CrazyGames.SDK;if(!e)return this;let i=new Promise(n=>setTimeout(()=>n("timeout"),t));try{let n=await Promise.race([e.init().then(()=>"ok"),i]);if(this.env=e.environment||"uninitialized",n==="timeout"&&this.env!=="crazygames"&&this.env!=="local")return e.init().then(()=>{this.env=e.environment}).catch(()=>{}),this;if(this.env==="crazygames"||this.env==="local"){this.sdk=e;try{this.systemInfo=e.user&&e.user.systemInfo}catch{}try{e.user.getUser().then(r=>{this.user=r||null}).catch(()=>{})}catch{}try{e.game.addSettingsChangeListener(r=>this.settingsListeners.forEach(o=>o(r)))}catch{}}}catch(n){console.warn("CrazyGames SDK init failed",n)}return this}get active(){return!!this.sdk}get muteAudio(){try{return!!(this.sdk&&this.sdk.game.settings&&this.sdk.game.settings.muteAudio)}catch{return!1}}onSettings(t){this.settingsListeners.push(t)}deviceType(){try{return this.systemInfo&&this.systemInfo.device&&this.systemInfo.device.type}catch{return null}}username(){let t=this.user&&this.user.username;return typeof t=="string"&&t.trim()?t.trim().slice(0,24):null}locale(){try{return this.systemInfo&&this.systemInfo.locale}catch{return null}}loadingStart(){this._call(()=>this.sdk.game.loadingStart())}loadingStop(){this._call(()=>this.sdk.game.loadingStop())}gameplayStart(){this._wantGameplay(!0)}gameplayStop(){this._wantGameplay(!1)}_wantGameplay(t){this.gameplayWanted=t,clearTimeout(this._gpT);let e=()=>{this.gameplayWanted!==!!this.gameplay&&(this.gameplay=this.gameplayWanted,this._lastGp=performance.now(),this._call(()=>this.gameplay?this.sdk.game.gameplayStart():this.sdk.game.gameplayStop()))};if(this._lastGp===void 0&&t)return e();let i=Math.max(350,1100-(performance.now()-(this._lastGp||0)));this._gpT=setTimeout(e,i)}happytime(){this._call(()=>this.sdk.game.happytime())}requestAd(t,e={}){return new Promise(i=>{if(!this.sdk){i(!1);return}let n=!1,r=o=>{n||(n=!0,this.adRunning=!1,e.end&&e.end(),i(o))};try{this.sdk.ad.requestAd(t,{adStarted:()=>{this.adRunning=!0,e.start&&e.start()},adFinished:()=>r(!0),adError:()=>r(!1)})}catch{r(!1)}})}async hasAdblock(){if(!this.sdk)return!1;try{return await this.sdk.ad.hasAdblock()}catch{return!1}}getItem(t){if(this.sdk)try{return this.sdk.data.getItem(t)}catch{}try{return window.localStorage.getItem(t)}catch{return null}}setItem(t,e){if(this.sdk)try{this.sdk.data.setItem(t,e);return}catch{}try{window.localStorage.setItem(t,e)}catch{}}removeItem(t){if(this.sdk)try{this.sdk.data.removeItem(t)}catch{}try{window.localStorage.removeItem(t)}catch{}}_call(t){if(this.sdk)try{t()}catch{}}};var ku="hardhat-valley-save-v1",_p="hardhat-valley-settings-v1",nc=class{constructor(t){this.game=t,this.dirty=!1,this.timer=0,this.urgent=!1}load(){try{let t=this.game.sdk.getItem(ku);if(!t)return null;let e=JSON.parse(t);return!e||e.v!==1?null:e}catch(t){return console.warn("save unreadable, starting fresh",t),null}}loadSettings(){try{let t=this.game.sdk.getItem(_p);return t?JSON.parse(t):null}catch{return null}}saveSettings(t){this.game.sdk.setItem(_p,JSON.stringify(t))}mark(t=!1){this.dirty=!0,t&&(this.urgent=!0)}update(t){this.timer+=t,(this.dirty&&this.timer>20||this.urgent)&&this.write()}write(){let t=this.game;if(!t.jobs)return;this.timer=0,this.dirty=!1,this.urgent=!1;let e={v:1,t:Date.now(),jobs:t.jobs.serialize(),upgrades:t.upgrades,paint:t.paint,ownedPaints:t.ownedPaints,machines:Object.fromEntries(t.vehicles.map(i=>[i.type,i.serialize()])),player:t.active?null:{x:+t.player.pos.x.toFixed(2),z:+t.player.pos.z.toFixed(2)},terrain:t.world.terrain.serialize(),tutorial:t.tutorial?t.tutorial.serialize():null,meta:t.meta?t.meta.serialize():null,playTime:Math.round(t.playTime||0)};try{t.sdk.setItem(ku,JSON.stringify(e))}catch(i){console.warn("save failed",i)}}clear(){this.game.sdk.removeItem(ku)}};var Q_=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Nu=`
uniform sampler2D tDepth;
uniform mat4 uInvProj;
vec3 viewPosAt(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  return v.xyz / v.w;
}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,tb=`
${Nu}
uniform mat4 uProj;
uniform vec2 uTexel;     // full-res depth texel
uniform float uRadius;
uniform float uPower;
uniform float uIntensity;
uniform float uFrame;
varying vec2 vUv;
// Scalable ambient obscurance: samples real scene points around the pixel, so flat ground
// never shadows itself and only true creases and contacts darken.
void main() {
  // half-res pass: snap to one full-res texel centre so the +-1 texel neighbours are exact
  // (sampling on texel edges picks neighbours inconsistently and draws stripes)
  vec2 uv0 = (floor(gl_FragCoord.xy) * 2.0 + 0.5) * uTexel;
  float d = texture2D(tDepth, uv0).x;
  if (d >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec3 p = viewPosAt(uv0);
  vec3 pl = viewPosAt(uv0 - vec2(uTexel.x, 0.0)), pr = viewPosAt(uv0 + vec2(uTexel.x, 0.0));
  vec3 pd = viewPosAt(uv0 - vec2(0.0, uTexel.y)), pu = viewPosAt(uv0 + vec2(0.0, uTexel.y));
  vec3 dx = abs(pr.z - p.z) < abs(p.z - pl.z) ? pr - p : p - pl;
  vec3 dy = abs(pu.z - p.z) < abs(p.z - pd.z) ? pu - p : p - pd;
  vec3 n = normalize(cross(dx, dy));
  float dist = -p.z;
  float radius = uRadius * (1.0 + dist * 0.01);
  vec2 rUv = vec2(uProj[0][0], uProj[1][1]) * 0.5 * radius / dist;
  rUv = min(rUv, vec2(0.12));
  float rot = ign(gl_FragCoord.xy + uFrame * 5.0) * 6.2831853;
  float r2 = radius * radius;
  float occ = 0.0;
  for (int i = 0; i < SAMPLES; i++) {
    float t = (float(i) + 0.5) / float(SAMPLES);
    float a = t * 6.2831853 * 3.0 + rot;
    vec2 suv = uv0 + vec2(cos(a), sin(a)) * rUv * t;
    vec3 q = viewPosAt(suv);
    vec3 v = q - p;
    float vv = dot(v, v);
    float vn = dot(v, n);
    float f = max(r2 - vv, 0.0);
    occ += f * f * f * max((vn - 0.015 * dist - 0.02) / (0.02 + vv), 0.0);
  }
  float ao = max(0.0, 1.0 - occ * uIntensity / (float(SAMPLES) * r2 * r2 * r2 / radius));
  ao = pow(ao, uPower);
  ao = mix(ao, 1.0, smoothstep(60.0, 130.0, dist));
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}`,eb=`
${Nu}
uniform sampler2D tAO;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  float z0 = viewPosAt(vUv).z;
  float sum = 0.0, wsum = 0.0;
  for (int i = -3; i <= 3; i++) {
    vec2 uv = vUv + uDir * float(i);
    float z = viewPosAt(uv).z;
    float w = exp(-float(i * i) / 8.0) * exp(-abs(z - z0) * 3.0 / max(1.0, -z0 * 0.05));
    sum += texture2D(tAO, uv).r * w;
    wsum += w;
  }
  float ao = sum / max(wsum, 1e-4);
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}`,ib=`
uniform sampler2D tSrc;
uniform float uThreshold;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-0.5, -0.5)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-0.5, 0.5)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.5, 0.5)).rgb;
  c *= 0.25;
  c = min(c, vec3(24.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + 0.5, 0.0, 1.0);
  soft = soft * soft * 0.5;
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  gl_FragColor = vec4(c * contrib, 1.0);
}`,nb=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
  c += texture2D(tSrc, vUv - uTexel).rgb;
  c += texture2D(tSrc, vUv + uTexel).rgb;
  c += texture2D(tSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb;
  c += texture2D(tSrc, vUv - vec2(uTexel.x, -uTexel.y)).rgb;
  gl_FragColor = vec4(c / 8.0, 1.0);
}`,sb=`
uniform sampler2D tSrc;
uniform sampler2D tAdd;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + vec2(-uTexel.x * 2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(-uTexel.x, uTexel.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(0.0, uTexel.y * 2.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(uTexel.x, uTexel.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(uTexel.x * 2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(0.0, -uTexel.y * 2.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(-uTexel.x, -uTexel.y)).rgb * 2.0;
  gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
}`,rb=`
${Nu}
uniform sampler2D tScene;
uniform sampler2D tAO;
uniform sampler2D tBloom;
uniform mat4 uViewInv;
uniform float uAOAmount;
uniform float uBloom;
uniform float uExposure;
uniform float uSaturation;
uniform float uContrast;
uniform vec3 uShadowTint;
uniform vec3 uHighTint;
uniform float uVignette;
uniform float uGrain;
uniform float uTime;
uniform vec3 uFogColor;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uFogDensity;
uniform float uFogFalloff;
uniform float uFogStart;
uniform vec2 uRes;
varying vec2 vUv;
vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}
vec3 acesFilmic(vec3 c) {
  const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  c = inM * (c / 0.6);
  c = RRTAndODTFit(c);
  return clamp(outM * c, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(pow(c, vec3(0.41666)) * 1.055 - 0.055, c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308))));
}
uniform float uDebug;
void main() {
  if (uDebug > 0.5) { float a = texture2D(tAO, vUv).r; gl_FragColor = vec4(a, a, a, 1.0); return; }
  vec3 col = texture2D(tScene, vUv).rgb;
  float d = texture2D(tDepth, vUv).x;
  if (uAOAmount > 0.0) {
    float ao = texture2D(tAO, vUv).r;
    col *= mix(1.0, ao, uAOAmount);
  }
  if (d < 0.99999) {
    // aerial perspective: thicker near the ground, warmer toward the sun
    vec3 vp = viewPosAt(vUv);
    vec3 wp = (uViewInv * vec4(vp, 1.0)).xyz;
    vec3 camW = (uViewInv * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vec3 dir = normalize(wp - camW);
    float dist = max(0.0, length(wp - camW) - uFogStart);
    float hf = exp(-max(0.0, min(wp.y, camW.y + 40.0)) * uFogFalloff);
    float fog = 1.0 - exp(-dist * uFogDensity * hf);
    float sunAmt = pow(max(dot(dir, uSunDir), 0.0), 6.0);
    vec3 fc = mix(uFogColor, uSunColor, sunAmt * 0.55);
    col = mix(col, fc, clamp(fog, 0.0, 1.0));
  }
  col += texture2D(tBloom, vUv).rgb * uBloom;
  col = acesFilmic(col * uExposure);
  // grade
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, uSaturation);
  col *= mix(uShadowTint, uHighTint, smoothstep(0.05, 0.75, l));
  col = clamp((col - 0.5) * uContrast + 0.5 + (uContrast - 1.0) * 0.02, 0.0, 1.0);
  vec2 q = vUv - 0.5;
  col *= 1.0 - dot(q, q) * uVignette;
  col = toSRGB(clamp(col, 0.0, 1.0));
  col += (ign(vUv * uRes + fract(uTime) * 91.0) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`;function ob(){let s=new Me;return s.setAttribute("position",new Xt([-1,-1,0,3,-1,0,-1,3,0],3)),s.setAttribute("uv",new Xt([0,0,2,0,0,2],2)),s}var sc=class{constructor(t){this.renderer=t,this.enabled=!0,this.aoEnabled=!0,this.msaa=4,this.cam=new Ss(-1,1,1,-1,0,1),this.quad=new kt(ob(),null),this.quad.frustumCulled=!1,this.frame=0,this.time=0,this.w=1,this.h=1,this.settings={ao:.85,bloom:.16,threshold:1.4,exposure:1,saturation:1.05,contrast:1.06,vignette:.42,grain:.018,shadowTint:new Pt(.94,.99,1.06),highTint:new Pt(1.05,1,.93),fogColor:new Pt(.62,.72,.84),sunColor:new Pt(1,.86,.66),fogDensity:.0016,fogFalloff:.01,fogStart:45},this.uDepth={value:null},this.uInvProj={value:new te};let e=(n,r,o={})=>new fi({vertexShader:Q_,fragmentShader:n,uniforms:r,defines:o,depthTest:!1,depthWrite:!1,toneMapped:!1});this.aoMat=e(tb,{tDepth:this.uDepth,uInvProj:this.uInvProj,uProj:{value:new te},uTexel:{value:new rt},uRadius:{value:1.35},uPower:{value:1.2},uIntensity:{value:16},uFrame:{value:0}},{SAMPLES:12}),this.blurMat=e(eb,{tDepth:this.uDepth,uInvProj:this.uInvProj,tAO:{value:null},uDir:{value:new rt}}),this.preMat=e(ib,{tSrc:{value:null},uThreshold:{value:1},uTexel:{value:new rt}}),this.downMat=e(nb,{tSrc:{value:null},uTexel:{value:new rt}}),this.upMat=e(sb,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new rt}});let i=this.settings;this.compMat=e(rb,{tDepth:this.uDepth,uInvProj:this.uInvProj,tScene:{value:null},tAO:{value:null},tBloom:{value:null},uViewInv:{value:new te},uAOAmount:{value:i.ao},uBloom:{value:i.bloom},uExposure:{value:i.exposure},uSaturation:{value:i.saturation},uContrast:{value:i.contrast},uShadowTint:{value:i.shadowTint},uHighTint:{value:i.highTint},uVignette:{value:i.vignette},uGrain:{value:i.grain},uTime:{value:0},uFogColor:{value:i.fogColor},uSunColor:{value:i.sunColor},uSunDir:{value:new A(0,1,0)},uFogDensity:{value:i.fogDensity},uFogFalloff:{value:i.fogFalloff},uFogStart:{value:i.fogStart},uRes:{value:new rt},uDebug:{value:0}}),this.targets=null}setQuality(t){this.enabled=t!=="low",this.aoEnabled=t==="high",this.msaa=t==="high"?4:t==="medium"?2:0,this.targets&&this.alloc(this.w,this.h)}setSize(t,e){this.w=Math.max(2,Math.floor(t)),this.h=Math.max(2,Math.floor(e)),this.enabled&&this.alloc(this.w,this.h)}alloc(t,e){this.dispose();let i=new ei(t,e,{type:ki,samples:this.msaa,depthTexture:new ln(t,e,wi)}),n=Math.max(1,t>>1),r=Math.max(1,e>>1),o={type:ki,depthBuffer:!1},a={scene:i,ao:new ei(n,r,{depthBuffer:!1}),ao2:new ei(n,r,{depthBuffer:!1}),down:[],up:[]};a.pre=new ei(n,r,o);let l=n,c=r;for(let h=0;h<5;h++)l=Math.max(1,l>>1),c=Math.max(1,c>>1),a.down.push(new ei(l,c,o)),a.up.push(new ei(l,c,o));a.upPre=new ei(n,r,o),this.targets=a,this.uDepth.value=i.depthTexture}dispose(){let t=this.targets;if(t){for(let e of["scene","ao","ao2","pre","upPre"])t[e].dispose();for(let e of[...t.down,...t.up])e.dispose();t.scene.depthTexture&&t.scene.depthTexture.dispose(),this.targets=null}}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.cam)}render(t,e,i,n){let r=this.renderer;if(!this.enabled){e.layers.enable(1),e.layers.enable(2),r.setRenderTarget(null),r.render(t,e),e.layers.disable(1),e.layers.disable(2);return}this.targets||this.alloc(this.w,this.h);let o=this.targets;this.frame++,this.time+=i;let a=r.toneMapping;if(r.toneMapping=Zi,r.setRenderTarget(o.scene),r.render(t,e),this.uInvProj.value.copy(e.projectionMatrixInverse),this.aoEnabled){let p=this.aoMat.uniforms;p.uProj.value.copy(e.projectionMatrix),p.uTexel.value.set(1/this.w,1/this.h),p.uFrame.value=this.frame%4,this.pass(this.aoMat,o.ao);let x=this.blurMat.uniforms;x.tAO.value=o.ao.texture,x.uDir.value.set(2/this.w,0),this.pass(this.blurMat,o.ao2),x.tAO.value=o.ao2.texture,x.uDir.value.set(0,2/this.h),this.pass(this.blurMat,o.ao)}e.layers.set(1);let l=r.shadowMap.autoUpdate,c=r.autoClear;r.shadowMap.autoUpdate=!1,r.autoClear=!1,r.setRenderTarget(o.scene),r.render(t,e),this.cockpitOn&&(e.layers.set(2),r.render(t,e)),r.autoClear=c,r.shadowMap.autoUpdate=l,e.layers.set(0);let h=this.settings;this.preMat.uniforms.tSrc.value=o.scene.texture,this.preMat.uniforms.uThreshold.value=h.threshold,this.preMat.uniforms.uTexel.value.set(1/this.w,1/this.h),this.pass(this.preMat,o.pre);let u=o.pre;for(let p of o.down)this.downMat.uniforms.tSrc.value=u.texture,this.downMat.uniforms.uTexel.value.set(.5/u.width,.5/u.height),this.pass(this.downMat,p),u=p;let f=o.down[o.down.length-1];for(let p=o.down.length-2;p>=-1;p--){let x=p>=0?o.down[p]:o.pre,m=p>=0?o.up[p]:o.upPre;this.upMat.uniforms.tSrc.value=f.texture,this.upMat.uniforms.tAdd.value=x.texture,this.upMat.uniforms.uTexel.value.set(.5/f.width,.5/f.height),this.pass(this.upMat,m),f=m}let d=this.compMat.uniforms;d.tScene.value=o.scene.texture,d.tAO.value=o.ao.texture,d.tBloom.value=o.upPre.texture,d.uAOAmount.value=this.aoEnabled?h.ao:0,d.uBloom.value=h.bloom,d.uExposure.value=h.exposure,d.uSaturation.value=h.saturation,d.uContrast.value=h.contrast,d.uVignette.value=h.vignette,d.uGrain.value=h.grain,d.uTime.value=this.time,d.uFogDensity.value=h.fogDensity,d.uFogFalloff.value=h.fogFalloff,d.uFogStart.value=h.fogStart,d.uViewInv.value.copy(e.matrixWorld),n&&d.uSunDir.value.copy(n),d.uRes.value.set(this.w,this.h),d.uDebug.value=this.debugAO?1:0,this.pass(this.compMat,null),r.toneMapping=a}};var ko={value:0},as={leaf:[0,.5,.5,1],needle:[.5,.5,1,1],leaf2:[0,0,.5,.5],bark:[.5,0,1,.5]};function bp(s,t,e,i,n,r,o){s.save(),s.beginPath(),s.rect(t+6,e+6,i-12,i-12),s.clip();let a=t+i/2,l=e+i/2;s.lineCap="round";for(let c=0;c<10;c++){let h=n()*Math.PI*2,u=i*(.22+n()*.2);s.strokeStyle="rgb(72,56,40)",s.lineWidth=3+n()*3,s.beginPath(),s.moveTo(a,l),s.quadraticCurveTo(a+Math.cos(h+.4)*u*.5,l+Math.sin(h+.4)*u*.5,a+Math.cos(h)*u,l+Math.sin(h)*u),s.stroke()}for(let c=0;c<o;c++){let h=c/o,u=n()*Math.PI*2,f=.82+.18*Math.sin(u*3+1.3)*Math.cos(u*5+.4),d=Math.pow(n(),.6)*i*.44*f,p=a+Math.cos(u)*d,x=l+Math.sin(u)*d,m=i*(.034+n()*.03),g=m*(.4+n()*.16),y=u+(n()-.5)*1.8,_=.5+.5*h+(n()-.5)*.22;s.fillStyle=`rgb(${r[0]*_|0},${r[1]*_|0},${r[2]*_|0})`,s.save(),s.translate(p,x),s.rotate(y),s.beginPath(),s.moveTo(-m/2,0),s.quadraticCurveTo(0,-g,m/2,0),s.quadraticCurveTo(0,g,-m/2,0),s.fill(),s.fillStyle="rgba(255,255,210,0.13)",s.beginPath(),s.moveTo(-m/2,0),s.quadraticCurveTo(0,-g,m/2,0),s.closePath(),s.fill(),s.restore()}s.restore()}function ab(s,t,e,i,n){s.save(),s.beginPath(),s.rect(t+4,e+4,i-8,i-8),s.clip(),s.lineCap="round";let r=(a,l,c,h)=>{s.beginPath(),s.moveTo(a,l),s.lineTo(c,h),s.stroke()},o=(a,l,c,h,u)=>{let f=a+Math.cos(c)*h,d=l+Math.sin(c)*h;s.strokeStyle="rgb(66,50,36)",s.lineWidth=u===0?5:2.5,r(a,l,f,d);let p=Math.floor(h/3.4);for(let x=0;x<p;x++){let m=x/p,g=a+(f-a)*m,y=l+(d-l)*m,_=(u===0?15:12)*(1-m*.45)*(.75+n()*.5);for(let v of[-1,1]){let M=c+v*(.85+n()*.35),w=.62+n()*.3+m*.25;s.strokeStyle=`rgb(${36*w|0},${76*w|0},${42*w|0})`,s.lineWidth=2.2,r(g,y,g+Math.cos(M)*_,y+Math.sin(M)*_)}}if(u===0)for(let x=0;x<13;x++){let m=.06+x/13*.86,g=a+(f-a)*m,y=l+(d-l)*m,_=i*.4*Math.pow(1-m,.8)+10;for(let v of[-1,1])o(g,y,c+v*(.62+n()*.25),_*(.8+n()*.35),1)}};o(t+i*.02,e+i/2,(n()-.5)*.05,i*.95,0),s.restore()}function lb(s,t,e,i,n){s.fillStyle="rgb(86,68,52)",s.fillRect(t,e,i,i);for(let r=0;r<900;r++){let o=t+n()*i,a=e+n()*i,l=10+n()*40,c=n();s.strokeStyle=c<.5?`rgba(40,30,22,${.3+n()*.4})`:`rgba(140,120,100,${.15+n()*.25})`,s.lineWidth=1+n()*3,s.beginPath(),s.moveTo(o,a),s.lineTo(o+(n()-.5)*3,a+l),s.stroke()}}var Fu=null;function cb(){if(Fu)return Fu;let s=1024,t=s/2,e=document.createElement("canvas");e.width=e.height=s;let i=e.getContext("2d");i.clearRect(0,0,s,s);let n=Ue(404);bp(i,0,0,t,n,[92,128,52],700),ab(i,t,0,t,n),bp(i,0,t,t,n,[118,146,62],620),lb(i,t,t,t,n);let r=new Mi(e);return r.colorSpace=ke,r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=Li,Fu=r,r}var zu=null;function hb(){if(zu)return zu;let s=new $t({map:cb(),vertexColors:!0,alphaTest:.5,side:$e,roughness:.8,metalness:0});return s.onBeforeCompile=t=>{t.uniforms.uTime=ko,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
attribute float aSway;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{
  vec3 ip = vec3(0.0);
  #ifdef USE_INSTANCING
  ip = instanceMatrix[3].xyz;
  #endif
  float ph = uTime * 1.05 + ip.x * 0.13 + ip.z * 0.09;
  float bend = transformed.y * transformed.y * 0.0014;
  transformed.x += (sin(ph) + 0.35 * sin(uTime * 2.3 + ip.z)) * bend;
  transformed.z += cos(ph * 0.87 + 0.6) * bend * 0.8;
  transformed += vec3(sin(uTime * 5.3 + transformed.y * 2.1 + ip.x), sin(uTime * 4.1 + transformed.x * 2.7), cos(uTime * 4.7 + transformed.z * 2.3)) * aSway * 0.03;
}`),t.fragmentShader=t.fragmentShader.replace("#include <alphatest_fragment>",`{
  // keep the leaves from thinning out in the distance: raise alpha with the mip level
  vec2 ts = vec2(textureSize(map, 0));
  vec2 ddx = dFdx(vMapUv * ts), ddy = dFdy(vMapUv * ts);
  float mip = max(0.0, 0.5 * log2(max(dot(ddx, ddx), dot(ddy, ddy))));
  diffuseColor.a *= 1.0 + mip * 0.38;
}
#include <alphatest_fragment>`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},zu=s,s}var Jt=A,_r=new Jt(0,1,0),Do=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.sway=[],this.idx=[]}vert(t,e,i,n,r,o){return this.pos.push(t.x,t.y,t.z),this.nor.push(e.x,e.y,e.z),this.uv.push(i,n),this.col.push(r,r,r),this.sway.push(o),this.pos.length/3-1}quad(t,e,i,n,r,o,a=1){let[l,c,h,u]=n,f=.004,d=[[-1,-1,l+f,c+f],[1,-1,h-f,c+f],[1,1,h-f,u-f],[-1,1,l+f,u-f]],p=this.pos.length/3,x=new Jt;for(let[m,g,y,_]of d)x.copy(t).addScaledVector(e,m).addScaledVector(i,g),this.vert(x,r(x),y,_,o(x),a);this.idx.push(p,p+1,p+2,p,p+2,p+3)}tube(t,e,i,n,r,o=1){let[a,l,c,h]=as.bark,u=new Jt().subVectors(e,t),f=u.length();u.normalize();let d=new Jt().crossVectors(u,Math.abs(u.y)>.9?new Jt(1,0,0):_r).normalize(),p=new Jt().crossVectors(u,d),x=this.pos.length/3,m=new Jt,g=new Jt;for(let y=0;y<2;y++){let _=y?n:i,v=y?e:t;for(let M=0;M<=r;M++){let w=M/r*Math.PI*2;g.copy(d).multiplyScalar(Math.cos(w)).addScaledVector(p,Math.sin(w)),m.copy(v).addScaledVector(g,_),this.vert(m,g,a+(c-a)*(M/r),l+(h-l)*Math.min(1,y?f/4:0),o*(y?1:.8),0)}}for(let y=0;y<r;y++){let _=x+y,v=x+y+1,M=x+r+1+y,w=M+1;this.idx.push(_,v,w,_,w,M)}}build(){let t=new Me;return t.setAttribute("position",new Xt(this.pos,3)),t.setAttribute("normal",new Xt(this.nor,3)),t.setAttribute("uv",new Xt(this.uv,2)),t.setAttribute("color",new Xt(this.col,3)),t.setAttribute("aSway",new Xt(this.sway,1)),t.setIndex(this.idx),t.computeBoundingSphere(),t}};function br(s,t=new Jt){let e=s()*2-1,i=s()*Math.PI*2,n=Math.sqrt(1-e*e);return t.set(Math.cos(i)*n,e,Math.sin(i)*n)}function Uu(s,{clumps:t=30,cards:e=3,rect:i=as.leaf}={}){let n=Ue(s),r=new Do,o=2.6,a=new Jt(0,o+1.7,0),l=new Jt(2.5,2.05,2.5);r.tube(new Jt(0,-.3,0),new Jt(0,o+1,0),.24,.12,7);for(let m=0;m<4;m++){let g=m/4*Math.PI*2+n(),y=new Jt(0,o*(.65+n()*.25),0);r.tube(y,y.clone().add(new Jt(Math.cos(g)*1.5,1.3+n()*.6,Math.sin(g)*1.5)),.1,.04,5)}let c=m=>new Jt().subVectors(m,a).divide(l).normalize().addScaledVector(_r,.3).normalize(),h=m=>{let g=new Jt().subVectors(m,a).divide(l);return Math.min(1.12,Math.max(.3,.38+.55*Math.min(1.15,g.length())+.14*g.y))},u=new Jt,f=new Jt,d=new Jt,p=new Jt,x=new Jt;for(let m=0;m<t;m++){br(n,u),u.y<-.55&&(u.y=-.55+n()*.3),u.normalize();let g=.45+.55*Math.sqrt(n()),y=new Jt(a.x+u.x*l.x*g,a.y+u.y*l.y*g,a.z+u.z*l.z*g),_=1.25+n()*.8;for(let v=0;v<e;v++)f.copy(u).addScaledVector(br(n,x),.95).normalize(),d.crossVectors(f,br(n,x)).normalize(),p.crossVectors(f,d),r.quad(y,d.clone().multiplyScalar(_/2),p.clone().multiplyScalar(_/2),i,c,h,1)}return r.build()}function Mp(s,{levels:t=11,branches:e=7,crossW:i=.32}={}){let n=Ue(s),r=new Do,o=8.6;r.tube(new Jt(0,-.3,0),new Jt(0,o*.94,0),.26,.04,7);let a=u=>2.5*Math.pow(1-u,.85)+.32;for(let u=0;u<t;u++){let f=u/(t-1),d=.9+f*(o-1.7),p=a(f),x=Math.max(3,Math.round(e-f*3)),m=y=>{let _=Math.hypot(y.x,y.z);return(_>.05?new Jt(y.x/_,0,y.z/_):new Jt(1,0,0)).multiplyScalar(.78).addScaledVector(_r,.6).normalize()},g=y=>Math.min(1.1,.4+.55*Math.min(1,Math.hypot(y.x,y.z)/(p+.1))+.12*f);for(let y=0;y<x;y++){let _=y/x*Math.PI*2+u*.7+n()*.5,v=.16+n()*.22+(1-f)*.12,M=new Jt(Math.cos(_),-v,Math.sin(_)).normalize(),w=new Jt().crossVectors(M,_r).normalize(),b=p*.62+.28,S=p*(.85+n()*.3),C=new Jt(0,d,0).addScaledVector(M,S*.5);r.quad(C,M.clone().multiplyScalar(S*.5),w.clone().multiplyScalar(b*.5),as.needle,m,g,1);let R=w.clone().multiplyScalar(Math.cos(1.2)).addScaledVector(new Jt().crossVectors(M,w),Math.sin(1.2));r.quad(C,M.clone().multiplyScalar(S*.5),R.multiplyScalar(b*i),as.needle,m,g,1)}}let l=new Jt(0,o-.45,0),c=()=>_r.clone(),h=()=>1;return r.quad(l,new Jt(0,.75,0),new Jt(.32,0,0),as.needle,c,h,.5),r.quad(l,new Jt(0,.75,0),new Jt(0,0,.32),as.needle,c,h,.5),r.build()}function ub(s){let t=Ue(s),e=new Do,i=new Jt(0,.55,0),n=new Jt(1.05,.68,1.05),r=f=>new Jt().subVectors(f,i).divide(n).normalize().addScaledVector(_r,.4).normalize(),o=f=>Math.min(1.1,Math.max(.35,.45+.5*new Jt().subVectors(f,i).divide(n).length())),a=new Jt,l=new Jt,c=new Jt,h=new Jt,u=new Jt;for(let f=0;f<10;f++){br(t,a),a.y=Math.abs(a.y)*.8,a.normalize();let d=new Jt(i.x+a.x*n.x*.6,i.y+a.y*n.y*.6,i.z+a.z*n.z*.6),p=.9+t()*.5;for(let x=0;x<2;x++)l.copy(a).addScaledVector(br(t,u),.9).normalize(),c.crossVectors(l,br(t,u)).normalize(),h.crossVectors(l,c),e.quad(d,c.clone().multiplyScalar(p/2),h.clone().multiplyScalar(p/2),as.leaf2,r,o,.6)}return e.build()}var rc=class{constructor(t){this.parent=t,this.items=[],this.geo={conif:Mp(11),decid:Uu(21),decid2:Uu(23,{rect:as.leaf2}),bush:ub(31),conifFar:Mp(12,{levels:7,branches:5,crossW:.5}),decidFar:Uu(22,{clumps:13,cards:2})}}add(t,e,i,n,r=1,o=0){this.items.push({x:t,y:e,z:i,kind:n,scale:r,rot:o})}build(){let t=hb(),e=new Map,i=Ue(99);for(let o of this.items){let a=Math.max(Math.abs(o.x),Math.abs(o.z))>100,l=o.kind==="conif"?"conif":o.kind==="bush"?"bush":o.kind==="blob2"?"decid2":"decid";a&&l!=="bush"&&(l=l==="conif"?"conifFar":"decidFar");let c=a?"h"+Math.floor((Math.atan2(o.z,o.x)+Math.PI)/(Math.PI*2)*10):"v"+(o.x>0?1:0)+(o.z>0?1:0),h=l+":"+c;e.has(h)||e.set(h,{kind:l,list:[]}),e.get(h).list.push(o)}let n=new De,r=new Pt;for(let{kind:o,list:a}of e.values()){let l=new vn(this.geo[o],t,a.length);a.forEach((c,h)=>{n.position.set(c.x,c.y,c.z),n.rotation.set((i()-.5)*.06,c.rot,(i()-.5)*.06),n.scale.set(c.scale,c.scale*(.86+i()*.3),c.scale),n.updateMatrix(),l.setMatrixAt(h,n.matrix);let u=o.startsWith("conif")?.92+i()*.16:.88+i()*.24;r.setRGB(u*(.96+i()*.1),u,u*(.9+i()*.12)),l.setColorAt(h,r)}),l.castShadow=!0,l.receiveShadow=!0,l.computeBoundingSphere(),this.parent.add(l)}}};var Ht={GRASS:0,DIRT:1,GRAVEL:2,BASE:3,SAND:4},Ni=64,oc=class{constructor(t=224,e=.5){this.size=t,this.cell=e,this.half=t/2,this.N=Math.round(t/e)+1;let i=this.N*this.N;this.h=new Float32Array(i),this.h0=new Float32Array(i),this.hard=new Uint8Array(i),this.floor=new Float32Array(i).fill(-1e9),this.mat=new Uint8Array(i),this.mat0=new Uint8Array(i),this.chunks=[],this.cps=Math.ceil((this.N-1)/Ni),this.dirty=new Set,this.cellArea=e*e,this.version=0,this.listeners=[]}gi(t){return(t+this.half)/this.cell}wx(t){return t*this.cell-this.half}idx(t,e){return e*this.N+t}inside(t,e){return t>=0&&e>=0&&t<this.N&&e<this.N}generate(t){let e=this.N,i={h:0,mat:0,hard:0,floor:null};for(let n=0;n<e;n++)for(let r=0;r<e;r++){i.h=0,i.mat=Ht.GRASS,i.hard=0,i.floor=null,t(this.wx(r),this.wx(n),i);let o=n*e+r;this.h[o]=this.h0[o]=i.h,this.mat[o]=this.mat0[o]=i.mat,this.hard[o]=i.hard,this.floor[o]=i.hard?i.floor!==null?i.floor:i.h:-1e9}}heightAt(t,e){let i=this.N,n=(t+this.half)/this.cell,r=(e+this.half)/this.cell;n=Z(n,0,i-1.001),r=Z(r,0,i-1.001);let o=n|0,a=r|0,l=n-o,c=r-a,h=a*i+o,u=this.h,f=u[h],d=u[h+1],p=u[h+i],x=u[h+i+1];return f+(d-f)*l+(p-f)*c+(f-d-p+x)*l*c}normalAt(t,e,i=new A){let n=this.cell,r=this.heightAt(t-n,e),o=this.heightAt(t+n,e),a=this.heightAt(t,e-n),l=this.heightAt(t,e+n);return i.set(r-o,2*n,a-l).normalize(),i}matAt(t,e){let i=Math.round(this.gi(t)),n=Math.round(this.gi(e));return this.inside(i,n)?this.mat[this.idx(i,n)]:Ht.GRASS}hardAt(t,e){let i=Math.round(this.gi(t)),n=Math.round(this.gi(e));return this.inside(i,n)?this.hard[this.idx(i,n)]:1}buildMeshes(t,e){let i=Ni+1,n=[];for(let a=0;a<Ni;a++)for(let l=0;l<Ni;l++){let c=a*i+l,h=c+1,u=c+i,f=u+1;l+a&1?n.push(c,u,h,h,u,f):n.push(c,u,f,c,f,h)}let r=new se(new Uint16Array(n),1),o=[];for(let a=0;a<Ni;a+=2)for(let l=0;l<Ni;l+=2){let c=a*i+l,h=c+2,u=c+i*2,f=u+2;o.push(c,u,f,c,f,h)}this.indexFull=r,this.indexHalf=new se(new Uint16Array(o),1);for(let a=0;a<this.cps;a++)for(let l=0;l<this.cps;l++){let c=new Me,h=new Float32Array(i*i*3),u=new Float32Array(i*i*3),f=new Float32Array(i*i*4);c.setAttribute("position",new se(h,3)),c.setAttribute("normal",new se(u,3)),c.setAttribute("splat",new se(f,4)),c.setIndex(r);let d=new kt(c,t);d.receiveShadow=!0,d.castShadow=!0,d.matrixAutoUpdate=!1,d.userData.ci=l,d.userData.cj=a,e.add(d),this.chunks.push(d),this._fillChunk(d,!0)}}_fillChunk(t,e){let{ci:i,cj:n}=t.userData,r=this.N,o=Ni+1,a=this.cell,l=t.geometry,c=l.attributes.position.array,h=l.attributes.normal.array,u=l.attributes.splat.array,f=this.h,d=this.h0,p=this.mat,x=i*Ni,m=n*Ni,g=1/0,y=-1/0;for(let w=0;w<o;w++){let b=Math.min(m+w,r-1);for(let S=0;S<o;S++){let C=Math.min(x+S,r-1),R=b*r+C,L=w*o+S,F=f[R];F<g&&(g=F),F>y&&(y=F),e&&(c[L*3]=C*a-this.half,c[L*3+2]=b*a-this.half),c[L*3+1]=F;let H=C>0?R-1:R,I=C<r-1?R+1:R,U=b>0?R-r:R,W=b<r-1?R+r:R,O=f[H]-f[I],nt=2*a,X=f[U]-f[W],K=1/Math.hypot(O,nt,X);h[L*3]=O*K,h[L*3+1]=nt*K,h[L*3+2]=X*K;let tt=0,st=0,ut=0;for(let Et=-1;Et<=1;Et++){let Nt=b+Et;if(!(Nt<0||Nt>=r))for(let dt=-1;dt<=1;dt++){let Ft=C+dt;if(Ft<0||Ft>=r)continue;let Pe=p[Nt*r+Ft];Pe===Ht.GRASS?tt++:Pe===Ht.DIRT?st++:Pe===Ht.GRAVEL?ut++:Pe===Ht.SAND?(st+=.4,ut+=.6):(ut+=.55,st+=.45)}}let $=tt+st+ut||1;u[L*4]=tt/$,u[L*4+1]=st/$;let ct=F-d[R];u[L*4+2]=ct>0?Math.min(1,ct):0,u[L*4+3]=ct<0?Math.min(1,-ct):0}}l.attributes.position.needsUpdate=!0,l.attributes.normal.needsUpdate=!0,l.attributes.splat.needsUpdate=!0;let _=x*a-this.half,v=m*a-this.half,M=Ni*a;l.boundingBox||(l.boundingBox=new $i),l.boundingBox.min.set(_,g-.1,v),l.boundingBox.max.set(_+M,y+.1,v+M),l.boundingSphere||(l.boundingSphere=new Bi),l.boundingBox.getBoundingSphere(l.boundingSphere)}updateLod(t,e=75){let i=e*e;for(let n of this.chunks){let r=n.geometry.boundingSphere;if(!r)continue;let o=r.center.x-t.x,a=r.center.z-t.z,c=Math.max(0,Math.hypot(o,a)-r.radius*.7)**2>i?this.indexHalf:this.indexFull;n.geometry.index!==c&&n.geometry.setIndex(c)}}markDirty(t,e,i,n){let r=Math.max(0,Math.floor((t-1)/Ni)),o=Math.min(this.cps-1,Math.floor((i+1)/Ni)),a=Math.max(0,Math.floor((e-1)/Ni)),l=Math.min(this.cps-1,Math.floor((n+1)/Ni));for(let c=a;c<=l;c++)for(let h=r;h<=o;h++)this.dirty.add(c*this.cps+h);this.version++}flush(t=8){if(!this.dirty.size)return;let e=0;for(let i of this.dirty)if(this._fillChunk(this.chunks[i],!1),this.dirty.delete(i),++e>=t)break}carveSpheres(t,e,i={},n=!1){let r=this.N,o=this.cell,a=this.h;i.removed=0,i.want=0,i.hardPen=0;let l=r,c=r,h=-1,u=-1,f=this._best||(this._best=new Map);f.clear();let d=0;for(let m of t){let g=m.r,y=this.gi(m.x),_=this.gi(m.z),v=g/o,M=Math.max(0,Math.floor(y-v)),w=Math.min(r-1,Math.ceil(y+v)),b=Math.max(0,Math.floor(_-v)),S=Math.min(r-1,Math.ceil(_+v));for(let C=b;C<=S;C++)for(let R=M;R<=w;R++){let L=this.wx(R)-m.x,F=this.wx(C)-m.z,H=L*L+F*F;if(H>g*g)continue;let I=m.y-Math.sqrt(g*g-H),U=C*r+R,W=this.floor[U];if(I<W&&(d+=Math.min(a[U],W)-I>0?Math.min(a[U],W)-I:0,I=W),a[U]>I+.002){let O=f.get(U);(O===void 0||I<O)&&f.set(U,I)}}}i.hardPen=d*this.cellArea;let p=0;for(let[m,g]of f)p+=(a[m]-g)*this.cellArea;if(i.want=p,n||p<=1e-6)return i;let x=e>=p?1:Math.max(0,e/p);if(x<=0)return i;for(let[m,g]of f){let y=(a[m]-g)*x;a[m]-=y,i.removed+=y*this.cellArea,this.mat[m]===Ht.GRASS&&(this.mat[m]=Ht.DIRT);let _=m%r,v=m/r|0;_<l&&(l=_),_>h&&(h=_),v<c&&(c=v),v>u&&(u=v)}return this.markDirty(l,c,h,u),this._relaxRect(l-2,c-2,h+2,u+2,2,.42),i}deposit(t,e,i,n=.7,r=Ht.DIRT){let o=this.N,a=this.cell,l=this.h,c=this.gi(t),h=this.gi(e),u=n/a,f=Math.max(0,Math.floor(c-u)),d=Math.min(o-1,Math.ceil(c+u)),p=Math.max(0,Math.floor(h-u)),x=Math.min(o-1,Math.ceil(h+u)),m=0;for(let y=p;y<=x;y++)for(let _=f;_<=d;_++){let v=Math.hypot(this.wx(_)-t,this.wx(y)-e);v<n&&(m+=1-v/n)}if(m<=0){let y=Z(Math.round(c),0,o-1),_=Z(Math.round(h),0,o-1);l[_*o+y]+=i/this.cellArea,this.mat[_*o+y]=r,this.markDirty(y,_,y,_);return}let g=i/this.cellArea/m;for(let y=p;y<=x;y++)for(let _=f;_<=d;_++){let v=Math.hypot(this.wx(_)-t,this.wx(y)-e);if(v>=n)continue;let M=y*o+_;l[M]+=g*(1-v/n),this.mat[M]=r}this.markDirty(f,p,d,x),this._relaxRect(f-3,p-3,d+3,x+3,4,r===Ht.GRAVEL?.36:.4)}_relaxRect(t,e,i,n,r,o){let a=this.N,l=this.h,c=this.floor,h=this.mat;t=Math.max(1,t),e=Math.max(1,e),i=Math.min(a-2,i),n=Math.min(a-2,n);let u=o*Math.SQRT2,f=[1,-1,a,-a,a+1,a-1,-a+1,-a-1],d=i,p=n,x=t,m=e,g=!1;for(let y=0;y<r;y++)for(let _=e;_<=n;_++)for(let v=t;v<=i;v++){let M=_*a+v;if(!(l[M]-c[M]<=.001))for(let b=0;b<8;b++){let S=M+f[b],C=l[M]-l[S],R=b<4?o:u;if(C>R){let L=Math.min((C-R)*(b<4?.2:.1),l[M]-c[M]);if(L<=0)break;l[M]-=L,l[S]+=L,(h[S]===Ht.GRASS||L>.01)&&(h[S]=h[M]===Ht.GRASS?Ht.DIRT:h[M]),g=!0,v<d&&(d=v),v>x&&(x=v),_<p&&(p=_),_>m&&(m=_)}}}return g&&this.markDirty(d-1,p-1,x+1,m+1),g}relaxAround(t,e,i,n=3,r=.42){let o=this.gi(t),a=this.gi(e),l=i/this.cell;return this._relaxRect(Math.floor(o-l),Math.floor(a-l),Math.ceil(o+l),Math.ceil(a+l),n,r)}levelRect(t,e,i,n,r){let o=this.N,a=Z(Math.floor(this.gi(t)),0,o-1),l=Z(Math.ceil(this.gi(i)),0,o-1),c=Z(Math.floor(this.gi(e)),0,o-1),h=Z(Math.ceil(this.gi(n)),0,o-1);for(let u=c;u<=h;u++)for(let f=a;f<=l;f++){let d=u*o+f;r(d,this.wx(f),this.wx(u))}this.markDirty(a,c,l,h)}forRect(t,e,i,n,r){let o=this.N,a=Z(Math.ceil(this.gi(t)),0,o-1),l=Z(Math.floor(this.gi(i)),0,o-1),c=Z(Math.ceil(this.gi(e)),0,o-1),h=Z(Math.floor(this.gi(n)),0,o-1);for(let u=c;u<=h;u++)for(let f=a;f<=l;f++)r(u*o+f,this.wx(f),this.wx(u))}serialize(){let t=this.h.length,e=[],i=0;for(;i<t;){if(Math.abs(this.h[i]-this.h0[i])<.005&&this.mat[i]===this.mat0[i]){i++;continue}let l=i,c=[];for(;i<t&&(Math.abs(this.h[i]-this.h0[i])>=.005||this.mat[i]!==this.mat0[i])&&c.length<4e3;)c.push(Math.round((this.h[i]-this.h0[i])*100),this.mat[i]),i++;e.push(l,c.length/2,...c)}let n=new Int16Array(e.length*2),r=0;for(let l=0;l<e.length;){let c=e[l++],h=e[l++];n[r++]=c&65535,n[r++]=c>>>16&65535,n[r++]=h;for(let u=0;u<h;u++)n[r++]=e[l++],n[r++]=e[l++]}let o=new Uint8Array(n.buffer,0,r*2),a="";for(let l=0;l<o.length;l+=32768)a+=String.fromCharCode.apply(null,o.subarray(l,l+32768));return btoa(a)}deserialize(t){if(t)try{let e=atob(t),i=new Uint8Array(e.length);for(let o=0;o<e.length;o++)i[o]=e.charCodeAt(o);let n=new Int16Array(i.buffer,0,i.length>>1),r=0;for(;r<n.length;){let o=n[r++]&65535|(n[r++]&65535)<<16,a=n[r++];for(let l=0;l<a;l++){let c=o+l,h=n[r++],u=n[r++];c>=0&&c<this.h.length&&(this.h[c]=this.h0[c]+h/100,this.mat[c]=u)}}for(let o of this.chunks)this._fillChunk(o,!1)}catch(e){console.warn("terrain restore failed",e)}}};function wp(s){let t=new $t({color:16777215,roughness:.96,metalness:0});return t.userData.uPit={value:new Le},t.userData.uPitY={value:0},t.userData.uPitOn={value:0},t.userData.uLot={value:new Le},t.userData.uLotOn={value:0},t.onBeforeCompile=e=>{e.uniforms.tGrass={value:s.grass},e.uniforms.tDirt={value:s.dirt},e.uniforms.tGravel={value:s.gravel},e.uniforms.tDetailN={value:s.detailN},e.uniforms.tMacro={value:s.macro},e.uniforms.uPit=t.userData.uPit,e.uniforms.uPitY=t.userData.uPitY,e.uniforms.uPitOn=t.userData.uPitOn,e.uniforms.uLot=t.userData.uLot,e.uniforms.uLotOn=t.userData.uLotOn,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 splat;
varying vec4 vSplat;
varying vec3 vTPos;
varying vec3 vTNor;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSplat = splat;
vTPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vTNor = normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tGrass; uniform sampler2D tDirt; uniform sampler2D tGravel; uniform sampler2D tDetailN; uniform sampler2D tMacro;
uniform vec4 uPit; uniform float uPitY; uniform float uPitOn; uniform vec4 uLot; uniform float uLotOn;
varying vec4 vSplat; varying vec3 vTPos; varying vec3 vTNor;
float tSlope; vec3 tW;`).replace("#include <map_fragment>",`
vec2 tuv = vTPos.xz * 0.34;
vec2 tuv2 = vec2(vTPos.x * 0.061 - vTPos.z * 0.035, vTPos.z * 0.061 + vTPos.x * 0.035);
vec3 cg = mix(texture2D(tGrass, tuv).rgb, texture2D(tGrass, tuv2).rgb, 0.4);
vec3 cd = mix(texture2D(tDirt, tuv * 0.8).rgb, texture2D(tDirt, tuv2 * 1.3).rgb, 0.35);
// large-scale variation: lush and dry meadow patches, darker clumps, so the tiling disappears
vec3 mac = texture2D(tMacro, vTPos.xz * 0.0105).rgb;
vec3 mac2 = texture2D(tMacro, vTPos.xz * 0.047 + 0.31).rgb;
float dryA = smoothstep(0.32, 0.7, mac.r * 0.7 + mac2.g * 0.3);
cg *= mix(vec3(0.76, 0.88, 0.66), vec3(1.22, 1.08, 0.74), dryA);
cg *= 0.8 + 0.34 * mac2.b + 0.12 * mac.g;
cd *= 0.88 + 0.24 * mac2.g;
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
roughnessFactor = mix(0.97, 0.84, tMoved * tW.g);`)},t}var Fi=3,ac=8,lc=8;function Sp(s,t,e,i){let n=Ue(e),r=t*2+1,o=new Float32Array(s*r*2),a=new Float32Array(s*r*2),l=new Float32Array(s*r*4),c=[];for(let u=0;u<s;u++){let f=n()*Fi,d=n()*Fi,p=[n(),n()*Math.PI*2,n(),n()*i],x=u*r;for(let m=0;m<r;m++){let g=x+m,y=m<t*2?m%2?1:-1:0,_=m<t*2?Math.floor(m/2)/t:1;o[g*2]=y,o[g*2+1]=_,a[g*2]=f,a[g*2+1]=d,l.set(p,g*4)}for(let m=0;m<t;m++){let g=x+m*2;m<t-1?c.push(g,g+1,g+3,g,g+3,g+2):c.push(g,g+1,g+2)}}let h=new xo;return h.setAttribute("position",new se(new Float32Array(s*r*3),3)),h.setAttribute("normal",new se(new Float32Array(s*r*3),3)),h.setAttribute("aShape",new se(o,2)),h.setAttribute("aRoot",new se(a,2)),h.setAttribute("aRand",new se(l,4)),h.setIndex(c),h}var cc=class{constructor(t,e){this.world=t,this.terrain=t.terrain;let i=this.terrain;this.N=i.N,this.data=new Float32Array(this.N*this.N*4),this.tex=new Nn(this.data,this.N,this.N,Pi,wi),this.tex.minFilter=this.tex.magFilter=oi,this.tex.generateMipmaps=!1,this.fillRect(0,0,this.N-1,this.N-1),this.tex.needsUpdate=!0,this.dirty=null,this.dirtyTimer=0,this.lastVersion=i.version;let n=i.markDirty.bind(i);i.markDirty=(r,o,a,l)=>{n(r,o,a,l);let c=this.dirty;c?(c[0]=Math.min(c[0],r),c[1]=Math.min(c[1],o),c[2]=Math.max(c[2],a),c[3]=Math.max(c[3],l)):this.dirty=[r,o,a,l]},this.uniforms={tGround:{value:this.tex},tGrass:{value:t.tex.grass},tMacro:{value:t.tex.macro},uGround:{value:new Le(i.half,i.cell,this.N,0)},uCam:{value:new A},uTime:ko,uFade:{value:new rt(26,34)},uFlat:{value:Array.from({length:ac},()=>new Le(0,0,0,0))},uHoles:{value:Array.from({length:lc},()=>new Le(0,0,0,0))}},this.material=this.makeMaterial(),this.lods=[{geo:Sp(340,3,7,1)},{geo:Sp(64,2,8,1.8)}],this.meshes=this.lods.map((r,o)=>{let l=new es(new Float32Array(2700),3);l.setUsage(Ao),r.geo.setAttribute("aTile",l),r.geo.instanceCount=0,r.cap=900;let c=new kt(r.geo,this.material);return c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!1,c.renderOrder=1,c.layers.set(1),e.add(c),c}),this.frustum=new _n,this.projView=new te,this.sphere=new Bi,this.enabled=!0,this.radius=34,this.near=13,this.density=1}setQuality(t){this.enabled=t!=="low",this.radius=t==="high"?34:24,this.near=t==="high"?13:9,this.density=t==="high"?1:.6,this.uniforms.uFade.value.set(this.radius-8,this.radius);for(let e of this.meshes)e.visible=this.enabled}fillRect(t,e,i,n){let r=this.terrain,o=this.N,a=r.h,l=r.h0,c=r.mat,h=this.data;t=Math.max(0,t),e=Math.max(0,e),i=Math.min(o-1,i),n=Math.min(o-1,n);for(let u=e;u<=n;u++)for(let f=t;f<=i;f++){let d=u*o+f,p=0,x=0;for(let M=-1;M<=1;M++){let w=u+M;if(!(w<0||w>=o))for(let b=-1;b<=1;b++){let S=f+b;if(S<0||S>=o)continue;let C=w*o+S;x++,c[C]===Ht.GRASS&&Math.abs(a[C]-l[C])<.03&&p++}}let m=f>0?d-1:d,g=f<o-1?d+1:d,y=u>0?d-o:d,_=u<o-1?d+o:d,v=Math.hypot(a[g]-a[m],a[_]-a[y])/(4*r.cell);h[d*4]=a[d],h[d*4+1]=p/x*(v>.7?0:1-v)}}makeMaterial(){let t=new $t({color:16777215,roughness:.78,metalness:0,side:$e}),e=this.uniforms;return t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aShape; attribute vec2 aRoot; attribute vec4 aRand; attribute vec3 aTile;
uniform sampler2D tGround; uniform sampler2D tGrass; uniform sampler2D tMacro;
uniform vec4 uGround; uniform vec3 uCam; uniform float uTime; uniform vec2 uFade;
uniform vec4 uFlat[${ac}]; uniform vec4 uHoles[${lc}];
varying vec3 vGrassCol;
vec2 groundAt(vec2 xz) {
  vec2 f = (xz + uGround.x) / uGround.y;
  int n = int(uGround.z) - 2;
  ivec2 i = clamp(ivec2(floor(f)), ivec2(0), ivec2(n));
  vec2 t = clamp(f - vec2(i), 0.0, 1.0);
  vec2 a = texelFetch(tGround, i, 0).xy, b = texelFetch(tGround, i + ivec2(1, 0), 0).xy;
  vec2 c = texelFetch(tGround, i + ivec2(0, 1), 0).xy, d = texelFetch(tGround, i + ivec2(1, 1), 0).xy;
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}`).replace("#include <beginnormal_vertex>",`vec2 gRoot = aTile.xy + aRoot;
vec2 gG = groundAt(gRoot);
float gDist = distance(gRoot, uCam.xz);
float gDens = gG.y;
for (int k = 0; k < ${lc}; k++) {
  vec4 H = uHoles[k];
  if (gRoot.x > H.x && gRoot.x < H.z && gRoot.y > H.y && gRoot.y < H.w) gDens = 0.0;
}
vec3 gMac = textureLod(tMacro, gRoot * 0.0105, 0.0).rgb;
vec3 gMac2 = textureLod(tMacro, gRoot * 0.047 + 0.31, 0.0).rgb;
float gDry = smoothstep(0.32, 0.7, gMac.r * 0.7 + gMac2.g * 0.3);
float gAlive = step(aRand.x, gDens * aTile.z * (0.55 + 0.45 * gMac2.b));
float gH = (0.17 + 0.3 * aRand.z) * (1.15 - 0.5 * gDry) * (0.55 + 0.45 * gDens) * gAlive;
gH *= 1.0 - smoothstep(uFade.x, uFade.y, gDist);
for (int k = 0; k < ${ac}; k++) {
  vec4 F = uFlat[k];
  float dd = distance(gRoot, F.xy);
  gH *= mix(1.0, 0.18 + 0.82 * smoothstep(F.z * 0.55, F.z, dd), F.w);
}
float gAng = aRand.y;
vec2 gFace = vec2(cos(gAng), sin(gAng));
vec2 gSide = vec2(-gFace.y, gFace.x);
float gWind = sin(uTime * 1.5 + gRoot.x * 0.31 + gRoot.y * 0.19) * 0.55 + sin(uTime * 2.9 + gRoot.x * 0.83 - gRoot.y * 0.57) * 0.25;
vec2 gLean = gFace * (aRand.w - 0.5) * 0.7 + vec2(0.82, 0.3) * (0.18 + 0.32 * gWind);
float gT = aShape.y;
vec3 objectNormal = normalize(vec3(gFace.x * 0.35, 1.0, gFace.y * 0.35));
// colour: the ground's own grass colour at the root, darker at the base, sunlit tips
vec3 gCol = textureLod(tGrass, gRoot * 0.34, 3.0).rgb;
gCol *= mix(vec3(0.76, 0.88, 0.66), vec3(1.22, 1.08, 0.74), gDry);
gCol *= 0.8 + 0.34 * gMac2.b + 0.12 * gMac.g;
vGrassCol = gCol * mix(0.62, 1.2, gT) * (0.9 + 0.2 * aRand.z) + vec3(0.03, 0.025, 0.0) * gT * gDry;
#ifdef USE_TANGENT
vec3 objectTangent = vec3(1.0, 0.0, 0.0);
#endif`).replace("#include <begin_vertex>",`float gW = (0.018 + 0.014 * aRand.w) * (1.0 - gT * 0.82) * (gH > 0.0 ? 1.0 : 0.0);
vec3 transformed;
transformed.xz = gRoot + gSide * gW * aShape.x + gLean * gH * gT * gT;
transformed.y = gG.x + gH * gT * (1.0 - 0.22 * gT * dot(gLean, gLean)) - 0.02;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGrassCol;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vGrassCol;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},t}setFlatteners(t){let e=this.uniforms.uFlat.value;for(let i=0;i<ac;i++){let n=t[i];n?e[i].set(n.x,n.z,n.r,1):e[i].set(0,0,0,0)}}setHoles(t){let e=this.uniforms.uHoles.value;for(let i=0;i<lc;i++){let n=t[i];n?e[i].set(n.x0,n.z0,n.x1,n.z1):e[i].set(0,0,0,0)}}update(t,e){if(!this.enabled)return;let i=this.terrain;if(this.dirtyTimer-=t,this.dirty&&this.dirtyTimer<=0){let[y,_,v,M]=this.dirty;this.dirty=null,this.dirtyTimer=.15;let w=Math.max(0,_-2),b=Math.min(this.N-1,M+2);this.fillRect(y-2,w,v+2,b);for(let S=w;S<=b;S++)this.tex.addUpdateRange(S*this.N*4,this.N*4);this.tex.needsUpdate=!0}let n=e.position;this.uniforms.uCam.value.copy(n),this.projView.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projView);let r=this.radius,o=i.half-.5,a=Math.floor((n.x-r)/Fi),l=Math.floor((n.x+r)/Fi),c=Math.floor((n.z-r)/Fi),h=Math.floor((n.z+r)/Fi),u=this.lods[0],f=this.lods[1],d=u.geo.attributes.aTile,p=f.geo.attributes.aTile,x=0,m=0;if(n.y-i.heightAt(n.x,n.z)<60)for(let y=c;y<=h;y++)for(let _=a;_<=l;_++){let v=_*Fi,M=y*Fi;if(v<-o||M<-o||v+Fi>o||M+Fi>o)continue;let w=v+Fi/2,b=M+Fi/2,S=Math.hypot(w-n.x,b-n.z);if(!(S>r+Fi)&&(this.sphere.center.set(w,i.heightAt(w,b)+.3,b),this.sphere.radius=Fi*.75+.6,!!this.frustum.intersectsSphere(this.sphere)))if(S<this.near&&x<u.cap){let C=this.density*(S<this.near-4?1:1-(S-(this.near-4))/4*.62);d.array[x*3]=v,d.array[x*3+1]=M,d.array[x*3+2]=C,x++}else m<f.cap&&(p.array[m*3]=v,p.array[m*3+1]=M,p.array[m*3+2]=Math.min(1,this.density*1.25),m++)}u.geo.instanceCount=x,f.geo.instanceCount=m,d.clearUpdateRanges(),d.addUpdateRange(0,Math.max(3,x*3)),d.needsUpdate=!0,p.clearUpdateRanges(),p.addUpdateRange(0,Math.max(3,m*3)),p.needsUpdate=!0,this.meshes[0].visible=x>0,this.meshes[1].visible=m>0}};var Ns=[{id:"valley",x0:-112,z0:0,x1:112,z1:0,w:8,line:!0},{id:"birch",x0:-50,z0:3.5,x1:-50,z1:-86,w:6,line:!1}],Mr=[{id:"depot",x0:-58,z0:3.6,x1:-58,z1:29.5,w:6.5},{id:"plant",x0:58,z0:3.6,x1:58,z1:31.5,w:7},{id:"spoil",x0:66,z0:-3.6,x1:66,z1:-42.5,w:7},{id:"quarry",x0:-74,z0:-3.6,x1:-74,z1:-47.5,w:6.5}],Ge={depot:{x:-58,z:44,w:40,d:30,surface:"gravel",name:"Depot"},plant:{x:58,z:46,w:38,d:30,surface:"concrete",name:"Concrete Plant"},spoil:{x:66,z:-62,w:42,d:40,surface:"dirt",name:"Spoil Yard",pit:{depth:4.5,w:28,d:26}},quarry:{x:-74,z:-64,w:36,d:34,surface:"gravel",name:"Gravel Pit"}},dn=[{id:"A",name:"Maple Bungalow",x:-32,z:-24,lotW:20,lotD:18,yaw:0,design:"bungalow",access:{x:-32,z:-4}},{id:"B",name:"Corner Garage",x:-4,z:-26,lotW:22,lotD:20,yaw:0,design:"garage",access:{x:-4,z:-4}},{id:"C",name:"Birch House",x:26,z:-26,lotW:22,lotD:20,yaw:0,design:"house2",access:{x:26,z:-4}},{id:"D",name:"Sunny Cottage",x:-12,z:28,lotW:20,lotD:18,yaw:Math.PI,design:"cottage",access:{x:-12,z:4}},{id:"E",name:"Valley Workshop",x:20,z:30,lotW:24,lotD:20,yaw:Math.PI,design:"workshop",access:{x:20,z:4}},{id:"F",name:"Hilltop Villa",x:-26,z:-62,lotW:24,lotD:22,yaw:-Math.PI/2,design:"villa",access:{x:-47,z:-62}}],Tp={player:{x:-16.5,z:-12.5,yaw:-Math.PI*.8},excavator:{x:-25.6,z:-24,yaw:-Math.PI/2},truck:{x:-27.3,z:-17.9,yaw:-Math.PI/2},mixer:{x:-48,z:38,yaw:Math.PI},crane:{x:-66,z:40,yaw:Math.PI},loader:{x:-72,z:52,yaw:Math.PI},flatbed:{x:-110,z:2,yaw:Math.PI/2}},fn={x:50,z:44,r:3.4};function Ti(s,t,e,i,n=.5){let r=new Float32Array(s*s),o=Ue(i),a=1,l=0;for(let c=0;c<e;c++){let h=t<<c,u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=o();let f=h/s;for(let d=0;d<s;d++){let p=d*f,x=Math.floor(p),m=p-x;m=m*m*(3-2*m);let g=x%h*h,y=(x+1)%h*h;for(let _=0;_<s;_++){let v=_*f,M=Math.floor(v),w=v-M;w=w*w*(3-2*w);let b=M%h,S=(M+1)%h,C=u[g+b],R=u[g+S],L=u[y+b],F=u[y+S];r[d*s+_]+=a*(C+(R-C)*w+(L-C)*m+(C-R-L+F)*w*m)}}l+=a,a*=n}for(let c=0;c<r.length;c++)r[c]/=l;return r}function Vn(s){let t=document.createElement("canvas");return t.width=t.height=s,t}function Vi(s,{srgb:t=!0,repeat:e=!0,aniso:i=8}={}){let n=new Mi(s);return t&&(n.colorSpace=ke),e&&(n.wrapS=n.wrapT=qi),n.anisotropy=i,n.generateMipmaps=!0,n.minFilter=Li,n.needsUpdate=!0,n}function hc(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]}function ls(s,t,e){let i=s.createImageData(t,t),n=i.data;for(let r=0,o=0;r<t*t;r++,o+=4){let a=e(r%t,r/t|0,r);n[o]=a[0],n[o+1]=a[1],n[o+2]=a[2],n[o+3]=255}s.putImageData(i,0,0)}function uc(s,t,e,i,n){for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=t+r*s,l=e+o*s;a+i<0||l+i<0||a-i>s||l-i>s||n(a,l)}}function Ep(s=512){let t=Vn(s),e=t.getContext("2d"),i=Ti(s,4,4,11),n=Ti(s,16,3,12),r=[56,76,32],o=[102,124,56],a=[152,140,84];ls(e,s,(c,h,u)=>{let f=hc(r,o,i[u]);f=hc(f,a,Math.max(0,n[u]-.55)*1.6);let d=.85+n[u]*.3;return[f[0]*d,f[1]*d,f[2]*d]});let l=Ue(5);e.lineCap="round";for(let c=0;c<s*9;c++){let h=l()*s,u=l()*s,f=3+l()*7,d=-Math.PI/2+(l()-.5)*1.3,p=70+l()*90;e.strokeStyle=`rgba(${p*.55|0},${p|0},${p*.3|0},${.35+l()*.4})`,e.lineWidth=.8+l()*1.1;let x=Math.cos(d)*f,m=Math.sin(d)*f;uc(s,h,u,f,(g,y)=>{e.beginPath(),e.moveTo(g,y),e.lineTo(g+x,y+m),e.stroke()})}for(let c=0;c<90;c++){let h=l()*s,u=l()*s;e.fillStyle=l()<.5?"rgba(240,236,210,0.9)":"rgba(236,206,70,0.9)",uc(s,h,u,3,(f,d)=>{e.beginPath(),e.arc(f,d,1+l()*1.2,0,Math.PI*2),e.fill()})}return Vi(t)}function Ap(s=256){let t=Ti(s,4,4,31),e=Ti(s,8,3,32),i=Ti(s,32,2,33),n=new Uint8Array(s*s*4);for(let o=0;o<s*s;o++)n[o*4]=t[o]*255,n[o*4+1]=e[o]*255,n[o*4+2]=i[o]*255,n[o*4+3]=255;let r=new Nn(n,s,s,Pi);return r.wrapS=r.wrapT=qi,r.magFilter=gi,r.minFilter=Li,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Rp(s=512){let t=Vn(s),e=t.getContext("2d"),i=Ti(s,4,5,21),n=Ti(s,32,2,22),r=[92,66,44],o=[140,104,70],a=[70,50,34];ls(e,s,(h,u,f)=>{let d=hc(r,o,i[f]);d=hc(d,a,Math.max(0,.45-i[f])*1.2);let p=.85+n[f]*.3;return[d[0]*p,d[1]*p,d[2]*p]});let l=new Float32Array(s*s);for(let h=0;h<l.length;h++)l[h]=i[h]*.6+n[h]*.4;let c=Ue(9);for(let h=0;h<s*1.4;h++){let u=c()*s,f=c()*s,d=1.2+c()*c()*5,p=90+c()*80,x=c();e.fillStyle=`rgb(${p*(1.05+x*.15)|0},${p*.95|0},${p*(.8-x*.1)|0})`,uc(s,u,f,d+2,(g,y)=>{e.beginPath(),e.ellipse(g,y,d,d*(.6+c()*.4),c()*3,0,Math.PI*2),e.fill()});let m=Math.ceil(d);for(let g=-m;g<=m;g++)for(let y=-m;y<=m;y++){let _=(y*y+g*g)/(d*d);if(_>1)continue;let v=((Math.round(u)+y)%s+s)%s,M=((Math.round(f)+g)%s+s)%s;l[M*s+v]+=Math.sqrt(1-_)*.6}}return{map:Vi(t),height:l,size:s}}function Cp(s=256){let t=Vn(s),e=t.getContext("2d"),i=Ti(s,8,3,31);ls(e,s,(r,o,a)=>{let l=78+i[a]*34;return[l*1.03,l,l*.94]});let n=Ue(33);for(let r=0;r<s*7;r++){let o=n()*s,a=n()*s,l=1+n()*2.6,c=92+n()*62,h=n()*22;e.fillStyle=`rgb(${c+h|0},${c+h*.6|0},${c|0})`,uc(s,o,a,l+1,(u,f)=>{e.beginPath(),e.ellipse(u,f,l,l*(.55+n()*.45),n()*3,0,Math.PI*2),e.fill()})}return Vi(t)}function Pp(s=256){let t=Vn(s),e=t.getContext("2d"),i=Ti(s,8,4,41),n=Ti(s,2,2,42),r=Ue(43);return ls(e,s,(o,a,l)=>{let c=52+i[l]*22+n[l]*14;return r()<.08&&(c+=30*r()),[c,c,c*1.03]}),Vi(t)}function Bu(s=256,t=168){let e=Vn(s),i=e.getContext("2d"),n=Ti(s,4,5,51),r=Ti(s,16,2,52),o=Ue(53);return ls(i,s,(a,l,c)=>{let h=t-18+n[c]*30+r[c]*10;return o()<.015&&(h-=40),[h,h*.99,h*.96]}),Vi(e)}function Ip(s,t,e=2.5){let i=Vn(t),n=i.getContext("2d"),r=n.createImageData(t,t),o=r.data;for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=s[a*t+(l-1+t)%t],h=s[a*t+(l+1)%t],u=s[(a-1+t)%t*t+l],f=s[(a+1)%t*t+l],d=(c-h)*e,p=(u-f)*e,x=1,m=Math.hypot(d,p,x);d/=m,p/=m,x/=m;let g=(a*t+l)*4;o[g]=(d*.5+.5)*255,o[g+1]=(p*.5+.5)*255,o[g+2]=(x*.5+.5)*255,o[g+3]=255}return n.putImageData(r,0,0),Vi(i,{srgb:!1})}function Lp(){let e=document.createElement("canvas");e.width=64,e.height=256;let i=e.getContext("2d");i.fillStyle="#1c1c1c",i.fillRect(0,0,64,256),i.fillStyle="#0c0c0c";for(let r=0;r<16;r++){let o=r/16*256;i.beginPath(),i.moveTo(0,o),i.lineTo(64*.45,o+6),i.lineTo(64*.45,o+11),i.lineTo(0,o+5),i.fill(),i.beginPath(),i.moveTo(64,o+8),i.lineTo(64*.55,o+14),i.lineTo(64*.55,o+19),i.lineTo(64,o+13),i.fill()}return Vi(e)}function Dp(){let s=document.createElement("canvas");s.width=128,s.height=32;let t=s.getContext("2d");t.fillStyle="#f2b705",t.fillRect(0,0,128,32),t.fillStyle="#1a1a1a";for(let e=-32;e<160;e+=32)t.beginPath(),t.moveTo(e,32),t.lineTo(e+16,32),t.lineTo(e+32,0),t.lineTo(e+16,0),t.fill();return Vi(s)}function wr(s,{w:t=512,h:e=128,color:i="#1b1b1b",font:n="900 86px Arial Black, Arial, sans-serif",stroke:r=null,sub:o=null}={}){let a=document.createElement("canvas");a.width=t,a.height=e;let l=a.getContext("2d");return l.textAlign="center",l.textBaseline="middle",l.font=n,r&&(l.lineWidth=8,l.strokeStyle=r,l.strokeText(s,t/2,o?e*.42:e/2)),l.fillStyle=i,l.fillText(s,t/2,o?e*.42:e/2),o&&(l.font="700 "+Math.round(e*.2)+"px Arial, sans-serif",l.fillText(o,t/2,e*.82)),Vi(a,{repeat:!1})}function dc(s=256,t=[232,224,208]){let e=Vn(s),i=e.getContext("2d"),n=Ti(s,8,4,71),r=Ti(s,32,2,72);return ls(i,s,(o,a,l)=>{let c=.9+n[l]*.12+r[l]*.05;return[t[0]*c,t[1]*c,t[2]*c]}),Vi(e)}function Hu(s=256,t=[150,62,42]){let e=Vn(s),i=e.getContext("2d"),n=Ti(s,8,3,81);return ls(i,s,(r,o,a)=>{let l=Math.floor(o/(s/8)),c=o%(s/8)/(s/8),h=l%2?s/16:0,u=(r+h)%(s/8)/(s/8),f=.75+c*.3+n[a]*.15;return(u<.04||u>.96)&&(f*=.7),c>.93&&(f*=.55),[t[0]*f,t[1]*f,t[2]*f]}),Vi(e)}function kp(s=256){let t=Vn(s),e=t.getContext("2d"),i=Ti(s,2,4,91);return ls(e,s,(n,r,o)=>{let l=.8+(Math.sin(r/s*Math.PI*2*18+i[o]*9)*.5+.5)*.2;return[196*l,156*l,104*l]}),Vi(t)}function Np(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let i=new Mi(s);return i.colorSpace=ke,i}function Fp(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,128,128);return e.addColorStop(0,"#9fc4dc"),e.addColorStop(.5,"#4d6d86"),e.addColorStop(1,"#2a3f52"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(255,255,255,0.18)",t.beginPath(),t.moveTo(10,0),t.lineTo(50,0),t.lineTo(0,60),t.lineTo(0,20),t.fill(),Vi(s,{repeat:!1})}var Sr=null;function Gu(){if(Sr)return Sr;let s=i=>new $t(i),t=Lp(),e=Dp();return Sr={paintYellow:s({color:15774234,roughness:.42,metalness:.15}),paintOrange:s({color:15234588,roughness:.45,metalness:.15}),paintWhite:s({color:15659248,roughness:.4,metalness:.12}),paintRed:s({color:13053994,roughness:.42,metalness:.15}),paintBlue:s({color:3104680,roughness:.42,metalness:.15}),paintGrey:s({color:7172984,roughness:.5,metalness:.25}),paintGreen:s({color:4028995,roughness:.45,metalness:.12}),steelDark:s({color:2829616,roughness:.62,metalness:.55}),steel:s({color:9080982,roughness:.45,metalness:.7}),steelWorn:s({color:6051406,roughness:.75,metalness:.5}),chrome:s({color:14672870,roughness:.15,metalness:1}),rubber:s({color:1776411,roughness:.92,metalness:0}),tire:s({color:2302755,roughness:.9,metalness:0,map:t}),rim:s({color:12106943,roughness:.35,metalness:.85}),rimYellow:s({color:14853402,roughness:.4,metalness:.4}),glass:s({color:3360602,roughness:.04,metalness:0,transparent:!0,opacity:.55,envMapIntensity:2.4}),glassDark:s({color:1845299,roughness:.05,metalness:.1,envMapIntensity:2.8}),seat:s({color:2368548,roughness:.8}),black:s({color:1118481,roughness:.7}),lightLens:s({color:16774877,emissive:16773836,emissiveIntensity:.6,roughness:.2}),tailLens:s({color:11145232,emissive:6684672,emissiveIntensity:.6,roughness:.25}),beacon:s({color:16751104,emissive:16742144,emissiveIntensity:.4,roughness:.3,transparent:!0,opacity:.9}),hazard:s({map:e,roughness:.5,metalness:.1}),dirt:s({color:7031343,roughness:1}),dirtLight:s({color:9069892,roughness:1}),gravel:s({color:9210500,roughness:1}),sand:s({color:13216886,roughness:1}),concreteWet:s({color:9342860,roughness:.35,metalness:0}),concrete:s({color:12170926,roughness:.88,map:Bu(256,176)}),concreteDark:s({color:10131343,roughness:.9,map:Bu(256,150)}),asphalt:s({color:16777215,roughness:.93,map:Pp(256)}),wood:s({color:16777215,roughness:.85,map:kp(256)}),woodDark:s({color:9399109,roughness:.9}),plywood:s({color:13810058,roughness:.85}),plaster:s({color:16777215,roughness:.92,map:dc(256,[236,228,212])}),plasterWarm:s({color:16777215,roughness:.92,map:dc(256,[228,196,160])}),plasterGrey:s({color:16777215,roughness:.92,map:dc(256,[196,200,204])}),roofRed:s({color:16777215,roughness:.8,map:Hu(256,[156,64,44])}),roofGrey:s({color:16777215,roughness:.75,map:Hu(256,[84,88,96])}),roofFlat:s({color:5987939,roughness:.9}),windowGlass:s({color:16777215,roughness:.08,metalness:.3,map:Fp(),envMapIntensity:1.5}),frameWhite:s({color:16053490,roughness:.5}),frameDark:s({color:3093046,roughness:.55,metalness:.3}),door:s({color:7028514,roughness:.6}),leaf:s({color:4156204,roughness:.9}),leafLight:s({color:6130229,roughness:.9}),leafDark:s({color:2903332,roughness:.9}),bark:s({color:5915440,roughness:.95}),fence:s({color:10923443,roughness:.5,metalness:.7,transparent:!0,opacity:.75}),fenceFoot:s({color:4869456,roughness:.8}),cone:s({color:15751700,roughness:.5}),white:s({color:15921906,roughness:.6}),rebar:s({color:6965813,roughness:.7,metalness:.5}),hivis:s({color:16742936,roughness:.65}),hivisYellow:s({color:14217256,roughness:.6}),reflect:s({color:14342874,roughness:.3,metalness:.6}),jeans:s({color:2899804,roughness:.85}),skin:s({color:13146232,roughness:.7}),boot:s({color:3811868,roughness:.8}),helmet:s({color:16171548,roughness:.35,metalness:.05}),ghost:new Oe({color:4244735,transparent:!0,opacity:.28,depthWrite:!1}),ghostOk:new Oe({color:4259706,transparent:!0,opacity:.38,depthWrite:!1}),marker:new Oe({color:16761856,transparent:!0,opacity:.85,depthWrite:!1}),lime:new Oe({color:16052710,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})},Sr.textures={tread:t,hazard:e},Sr}function Ut(){return Sr||Gu()}function No(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Up(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Up(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Up(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new se(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var Fo=new A;function Ki(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;Fo.copy(t),Fo[i]=0,Fo.normalize();let c=.5*o/(o+a),h=1-Fo.angleTo(s)/l;return Math.sign(Fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var cs=class s extends _e{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new A,c=new A,h=new A(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new A,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=Ki(x,c,"z","y",r,i),d[y+1]=1-Ki(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-Ki(x,c,"z","y",r,i),d[y+1]=1-Ki(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-Ki(x,c,"x","z",r,t),d[y+1]=Ki(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[y+0]=1-Ki(x,c,"x","z",r,t),d[y+1]=1-Ki(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[y+0]=1-Ki(x,c,"x","y",r,t),d[y+1]=1-Ki(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=Ki(x,c,"x","y",r,t),d[y+1]=1-Ki(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function oe(s,t,e,i=0,n=0,r=0,o=!0){let a=new kt(s,t);return a.position.set(i,n,r),a.castShadow=o,a.receiveShadow=!0,e&&e.add(a),a}function z(s,t,e,i,n,r=0,o=0,a=0){return oe(new _e(s,t,e),i,n,r,o,a)}function Qe(s,t,e,i,n,r,o=0,a=0,l=0,c=2){return oe(new cs(s,t,e,c,Math.min(i,s/2-.001,t/2-.001,e/2-.001)),n,r,o,a,l)}function Se(s,t,e,i,n,r,o=0,a=0,l=0){return oe(new Ce(s,t,e,i),n,r,o,a,l)}function ci(s,t,e,i,n,r=0,o=0,a=0){let l=new Ce(s,s,t,e);return l.rotateZ(Math.PI/2),oe(l,i,n,r,o,a)}function Sn(s,t,e,i,n,r=0,o=0,a=0,l=s){let c=new Ce(l,s,t,e);return c.rotateX(Math.PI/2),oe(c,i,n,r,o,a)}function fc(s,t,e,i,n=0,r=0,o=0,a=0){let l=new Yi;l.moveTo(s[0][0],s[0][1]);for(let h=1;h<s.length;h++)l.lineTo(s[h][0],s[h][1]);l.closePath();let c=new cn(l,{depth:t-a*2,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:1});return c.translate(0,0,-(t-a*2)/2),c.rotateY(-Math.PI/2),oe(c,e,i,n,r,o)}var ji=class s{constructor(t,e,i=.09,n=.05,r=null){this.group=new ot,this.group.userData.keep=!0,t.add(this.group);let o=new Ce(i,i,1,12);o.translate(0,.5,0),o.rotateX(Math.PI/2),this.barrel=oe(o,r||e.paintYellow,this.group);let a=new Ce(n,n,1,10);a.translate(0,-.5,0),a.rotateX(Math.PI/2),this.rod=oe(a,e.chrome,this.group);let l=new qe(i*1.15,10,8);this.capA=oe(l,e.steelDark,this.group),this.capB=oe(l,e.steelDark,this.group),this._a=new A,this._b=new A,this.minBarrel=.4}set(t,e,i=null){let n=this.group;n.position.copy(t);let r=t.distanceTo(e);this._b.copy(e).sub(t).multiplyScalar(1/Math.max(1e-6,r)),n.quaternion.setFromUnitVectors(s.Z,this._b);let o=i||Math.max(this.minBarrel,r*.58);this.barrel.scale.set(1,1,Math.min(o,r)),this.rod.position.set(0,0,r),this.rod.scale.set(1,1,Math.max(.05,r-o*.85)),this.capA.position.set(0,0,0),this.capB.position.set(0,0,r)}};ji.Z=new A(0,0,1);function ue(s){s.updateMatrixWorld(!0);let t=new te().copy(s.matrixWorld).invert(),e=new Map,i=[];s.traverse(n=>{if(!n.isMesh||n===s||n.userData.keep||n.isInstancedMesh||Array.isArray(n.material)||n.isSkinnedMesh)return;let r=n.parent,o=!1;for(;r&&r!==s;){if(r.userData.keep){o=!0;break}r=r.parent}if(o)return;let a=n.geometry.clone(),l=new te().multiplyMatrices(t,n.matrixWorld);a.applyMatrix4(l);let c=n.material;e.has(c)||e.set(c,{geos:[],shadow:!1});let h=e.get(c);for(let u of Object.keys(a.attributes))u!=="position"&&u!=="normal"&&u!=="uv"&&a.deleteAttribute(u);a.attributes.uv||a.setAttribute("uv",new se(new Float32Array(a.attributes.position.count*2),2)),h.geos.push(a.index?a.toNonIndexed():a),h.shadow=h.shadow||n.castShadow,i.push(n)});for(let n of i)n.parent.remove(n);for(let[n,r]of e){let o=No(r.geos,!1);if(!o)continue;let a=new kt(o,n);a.castShadow=r.shadow,a.receiveShadow=!0,s.add(a);for(let l of r.geos)l.dispose()}return s}function Tn(s){return s.userData.keep=!0,s}function pc(s,t,e,i={}){let n=new ot,r=new Ce(t,t,e,28,1,!1);r.rotateZ(Math.PI/2);let o=oe(r,s.tire,n),a=new On(t*.86,t*.14,8,28);a.rotateY(Math.PI/2),oe(a,s.tire,n,e*.5-t*.06,0,0),oe(a.clone(),s.tire,n,-e*.5+t*.06,0,0);let l=new Ce(t*.6,t*.6,e*.92,18);l.rotateZ(Math.PI/2),oe(l,i.rimMat||s.rim,n);let c=new Ce(t*.2,t*.26,e*1.02,10);c.rotateZ(Math.PI/2),oe(c,i.rimMat||s.rim,n);let h=new Ce(t*.035,t*.035,e*1.06,6);h.rotateZ(Math.PI/2);for(let u=0;u<8;u++){let f=u/8*Math.PI*2;oe(h,i.rimMat||s.rim,n,0,Math.cos(f)*t*.36,Math.sin(f)*t*.36,!1)}return o.userData.tire=!0,ue(n),n}function Op(s,{w:t=512,h:e=256,bg:i="#f2b705",fg:n="#1a1a1a",border:r="#1a1a1a"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");a.fillStyle=i,a.fillRect(0,0,t,e),a.strokeStyle=r,a.lineWidth=12,a.strokeRect(10,10,t-20,e-20),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle";let l=s.length;s.forEach((h,u)=>{let f=u===0;a.font=(f?"900 "+Math.round(e*.26):"700 "+Math.round(e*.14))+"px Arial, Helvetica, sans-serif";let d=l===1?e/2:f?e*.36:e*(.36+u*.5/Math.max(1,l-1))-e*.04;a.fillText(h,t/2,d,t-50)});let c=new Mi(o);return c.colorSpace=ke,c.anisotropy=8,c}function Tr(s,t={}){let e=Ut(),i=new ot,n=t.width||3,r=t.height||1.5,o=t.post||1.4,a=Op(s,t),l=new $t({map:a,roughness:.6}),c=z(n,r,.08,[e.steelDark,e.steelDark,e.steelDark,e.steelDark,l,e.steel],i,0,o+r/2,0);c.castShadow=!0;for(let h of[-n/2+.15,n/2-.15])z(.1,o+r*.9,.1,e.steelDark,i,h,(o+r*.9)/2,-.08);return i}function zo(s,t=!0,e=null){let i=Ut(),n=new ot,r=6.06,o=2.44,a=2.6;Qe(o,a,r,.04,s,n,0,a/2+.12,0);for(let l=-2.7;l<=2.7;l+=.3)z(o+.03,a-.25,.06,s,n,0,a/2+.12,l);for(let l of[-1,1])for(let c of[-1,1])for(let h of[0,1])z(.18,.18,.18,i.steelDark,n,l*(o/2-.05),.2+h*(a-.12),c*(r/2-.05));for(let l of[-1.6,1.4])z(.06,.95,1.3,i.frameWhite,n,o/2+.03,1.7,l),z(.08,.82,1.17,i.windowGlass,n,o/2+.04,1.7,l);z(.06,2,.95,i.frameWhite,n,o/2+.03,1.15,0),z(.08,1.9,.85,i.door,n,o/2+.04,1.12,0);for(let l of[-.9,.9])z(.18,.14,r,i.steelDark,n,l,.07,0);if(e){let l=Op([e],{w:512,h:96,bg:"#ffffff",fg:"#1a1a1a",border:"#f2b705"}),c=new $t({map:l,roughness:.6}),h=oe(new Je(4,.75),c,n,o/2+.07,2.42,0);h.rotation.y=Math.PI/2}if(t)for(let l=0;l<3;l++)z(.9,.08,.3,i.steelWorn,n,o/2+.6+l*.3,.25+l*.22,0);return n}function Bp(){let s=Ut(),t=new ot,e=new $t({color:2977717,roughness:.55});return Qe(1.15,2.2,1.15,.08,e,t,0,1.1,0),Qe(1.25,.12,1.25,.05,s.white,t,0,2.26,0),z(.9,1.9,.04,s.white,t,0,1.05,.59),t}function Hp(){let s=Ut(),t=new ot,e=s.paintGreen;Sn(.9,3.6,20,e,t,0,1.6,0);for(let i of[-1.8,1.8]){let n=new qe(.9,18,10,0,Math.PI*2,0,Math.PI/2);n.rotateX(i>0?Math.PI/2:-Math.PI/2),oe(n,e,t,0,1.6,i)}for(let i of[-1.1,1.1])z(1.5,.7,.2,s.steelDark,t,0,.35,i);return z(.5,.6,.4,s.steelDark,t,.95,1.2,0),t}function Gp(){let s=Ut(),t=new ot;Qe(1.4,1.2,2.4,.08,s.paintYellow,t,0,.9,0),ci(.3,.2,12,s.tire,t,.75,.32,0),ci(.3,.2,12,s.tire,t,-.75,.32,0),Se(.07,.1,7,8,s.steel,t,0,4.9,-.6);let e=z(2,.12,.12,s.steelDark,t,0,8.4,-.6);e.castShadow=!1;for(let i of[-.8,-.27,.27,.8])z(.42,.42,.18,s.steelDark,t,i,8.25,-.5),z(.36,.36,.05,s.lightLens,t,i,8.25,-.4);return t}function Vp(){let s=Ut(),t=new ot;Se(.07,.11,6.5,8,s.paintGrey,t,0,3.25,0);let e=z(.08,.08,1.6,s.paintGrey,t,0,6.45,.75);return e.castShadow=!1,z(.32,.12,.6,s.paintGrey,t,0,6.38,1.5),z(.26,.04,.5,s.lightLens,t,0,6.31,1.5),t}function Wp(s,t,e,i){let n=Ut(),r=new ot;return Se(.02,.17,.7,12,n.cone,r,0,.38,0),Se(.12,.135,.12,12,n.white,r,0,.42,0).castShadow=!1,z(.42,.04,.42,n.cone,r,0,.02,0),r.position.set(t,e,i),s.add(r),r}function Xp(s){let t=Ut(),e=new ot;Se(.29,.29,.88,14,s,e,0,.44,0);for(let i of[.25,.62])Se(.3,.3,.03,14,t.steelDark,e,0,i,0).castShadow=!1;return e}function qp(s=null){let t=Ut(),e=new ot;for(let i of[-.45,0,.45])z(1.2,.1,.1,t.wood,e,0,.05,i);for(let i of[-.5,-.25,0,.25,.5])z(.12,.03,1,t.wood,e,i,.115,0);if(s==="bricks"){let i=new $t({color:10768431,roughness:.85});z(1.1,.75,.95,i,e,0,.51,0);for(let n=.2;n<.9;n+=.15)z(1.12,.012,.97,t.concrete,e,0,n,0).castShadow=!1}else if(s==="bags"){let i=new $t({color:14209208,roughness:.9});for(let n=0;n<4;n++)for(let r of[-.27,.27])Qe(.5,.14,.9,.05,i,e,r,.2+n*.14,0)}else if(s==="blocks")for(let i=0;i<3;i++)for(let n of[-.3,.3])for(let r of[-.25,.25])z(.56,.24,.46,t.concreteDark,e,n,.25+i*.245,r);return e}function $p(){let s=Ut(),t=new ot,e=new $t({color:13133354,roughness:.6});[4,3,2].forEach((n,r)=>{for(let o=0;o<n;o++)Sn(.22,5,14,e,t,(o-(n-1)/2)*.46,.33+r*.4,0)});for(let n of[-1.8,1.8])z(2.2,.1,.12,s.wood,t,0,.05,n);return t}function Yp(s=16727423){let t=Ut(),e=new ot;z(.06,1,.06,t.wood,e,0,.5,0);let i=new $t({color:s,roughness:.6});return z(.07,.12,.07,i,e,0,.92,0).castShadow=!1,e}function Zp(){let s=Ut(),t=new ot;return z(.08,1,.08,s.wood,t,-.6,.5,0),z(.08,1,.08,s.wood,t,.6,.5,0),z(1.4,.15,.04,s.wood,t,0,.85,.05),t}function Kp(s,t=1){let e=new zn(t,1),i=e.attributes.position,n=new A;for(let r=0;r<i.count;r++)n.fromBufferAttribute(i,r),n.multiplyScalar(.75+s()*.45),n.y*=.7,i.setXYZ(r,n.x,n.y,n.z);return e.computeVertexNormals(),e}function jp(){let s=Ut(),t=new ot,e=s.paintWhite,i=s.paintGrey,n=s.paintYellow,r=[];for(let u=0;u<3;u++){let f=6+u*4,d=-6;Se(1.6,1.6,9,20,e,t,f,9.5,d),Se(.25,1.6,2.6,20,e,t,f,3.7,d);let p=new qe(1.6,20,8,0,Math.PI*2,0,Math.PI/2);p.scale(1,.25,1),oe(p,e,t,f,14,d);for(let[m,g]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]])z(.18,5,.18,i,t,f+m,2.5,d+g);Se(1.62,1.62,.5,20,n,t,f,12.4,d).castShadow=!1,r.push({x:f,z:d,r:1.9});let x=ci(.18,6,8,i,t,f-3,4.5,d+2.5);x.rotation.z=.25}for(let[u,f]of[[-3.3,-3],[3.3,-3],[-3.3,3],[3.3,3]])z(.34,6.4,.34,i,t,u,3.2,f);z(7,3.2,6.4,i,t,0,8,0),z(7.2,.25,6.6,n,t,0,6.35,0),z(6.2,2.2,.08,s.windowGlass,t,0,8.4,3.22),z(.25,.02,6,s.hazard,t,-2,.02,0).castShadow=!1,z(.25,.02,6,s.hazard,t,2,.02,0).castShadow=!1;let o=Se(.55,.25,1.6,12,s.steelDark,t,0,5.4,0);o.userData.chute=!0;let a=s.concreteDark;for(let u=0;u<3;u++){let d=-6+u*4.6;z(4.2,2.2,.3,a,t,-10,1.1,d-2.15),z(.3,2.2,4.4,a,t,-10-2.1,1.1,d);let p=new Fn(2.1,1.8,12);oe(p,u===1?new $t({color:13611130,roughness:1}):s.gravel,t,-10-.2,.9,d)}z(.3,2.2,4.4,a,t,-7.9,1.1,-1.4);let l=z(14,.35,1,i,t,-5.5,6,.5);l.rotation.z=.43;let c=zo(s.paintWhite,!0,"PLANT CONTROL");c.position.set(10,0,7),c.rotation.y=Math.PI,t.add(c),Se(1.4,1.4,3,16,s.paintBlue,t,-12,1.5,9);let h=[...r.map(u=>({x:u.x,z:u.z,r:u.r})),{x:-3.3,z:-3,r:.4},{x:3.3,z:-3,r:.4},{x:-3.3,z:3,r:.4},{x:3.3,z:3,r:.4},{box:!0,x:-10,z:.3,hx:2.3,hz:7.2},{box:!0,x:10,z:7,hx:1.3,hz:3.1},{x:-12,z:9,r:1.5}];return{group:t,colliders:h}}function Jp(s,t=0){let e=Ut(),i=new ot,n=8+s()*3,r=7+s()*2,o=2.8+(t===1?2.8:0),a=[e.plaster,e.plasterWarm,e.plasterGrey][Math.floor(s()*3)];z(n+.4,.35,r+.4,e.concrete,i,0,.17,0),z(n,o,r,a,i,0,.35+o/2,0);let l=2.4,c=.45,h=s()<.5?e.roofRed:e.roofGrey,u=Math.hypot(n/2+c,l);for(let x of[-1,1]){let m=z(u,.18,r+c*2,h,i,x*(n/2+c)/2,.35+o+l/2,0);m.rotation.z=-x*Math.atan2(l,n/2+c)}let f=new Yi;f.moveTo(-n/2,0),f.lineTo(n/2,0),f.lineTo(0,l),f.closePath();let d=new cn(f,{depth:r-.02,bevelEnabled:!1});d.translate(0,0,-(r-.02)/2),oe(d,a,i,0,.35+o,0);let p=Math.floor(n/2.6);for(let x=0;x<(t===1?2:1);x++)for(let m=0;m<p;m++){let g=-n/2+(m+.5)*(n/p);if(x===0&&m===Math.floor(p/2)){z(1,2.1,.08,e.door,i,g,.35+1.05,r/2+.03);continue}z(1.3,1.25,.06,e.frameWhite,i,g,.35+1.55+x*2.8,r/2+.02),z(1.15,1.1,.08,e.windowGlass,i,g,.35+1.55+x*2.8,r/2+.03)}for(let x=0;x<2;x++){let m=-r/4+x*(r/2);for(let g of[-1,1])z(.06,1.25,1.3,e.frameWhite,i,g*(n/2+.02),.35+1.55,m),z(.08,1.1,1.15,e.windowGlass,i,g*(n/2+.03),.35+1.55,m)}return z(.6,1.6,.6,e.concreteDark,i,n*.22,.35+o+1.6,-r*.2),ue(i),{group:i,w:n,d:r}}function Fs(s,t,e,i,n,r){let o=Math.max(Math.abs(s-e)-n/2,0),a=Math.max(Math.abs(t-i)-r/2,0);return Math.hypot(o,a)}function Uo(s,t,e){let i=e.x1-e.x0,n=e.z1-e.z0,r=i*i+n*n,o=((s-e.x0)*i+(t-e.z0)*n)/r;return o=Z(o,0,1),{d:Math.hypot(s-(e.x0+i*o),t-(e.z0+n*o)),t:o}}var mc=class{constructor(t){this.scene=t,this.group=new ot,this.group.name="world",t.add(this.group),this.props=new ot,this.group.add(this.props),this.colliders=[],this.noise=new Ql(2024),this.signs={}}lowFreq(t,e){return 1.5*this.noise.fbm(t*.0085+3.1,e*.0085-1.7,3)}hillHeight(t,e){let i=Math.max(Math.abs(t),Math.abs(e));return Ds(95,170,i)*(8+this.noise.fbm(t*.006+20,e*.006-8,4)*16+Math.max(0,i-150)*.08)}plotDrive(t){let e=t.access.x-t.x,i=t.access.z-t.z,n=t.x,r=t.z;return Math.abs(e)>Math.abs(i)?n=t.x+Math.sign(e)*Wn(t).hx:r=t.z+Math.sign(i)*Wn(t).hz,{x0:t.access.x,z0:t.access.z,x1:Math.abs(e)>Math.abs(i)?n:t.access.x,z1:Math.abs(e)>Math.abs(i)?t.access.z:r,w:5}}groundAt(t,e,i){let r=this.lowFreq(t,e)+this.noise.fbm(t*.045+7,e*.045-3,3)*.32+this.hillHeight(t,e);i.mat=Ht.GRASS,this.noise.fbm(t*.07+40,e*.07,2)>.5&&(i.mat=Ht.DIRT);for(let l in Ge){let c=Ge[l],h=Fs(t,e,c.x,c.z,c.w,c.d);if(h>9)continue;let u=this.lowFreq(c.x,c.z);if(r=Ls(r,u,1-Ds(0,9,h)),h<=0&&(c.surface==="gravel"?(i.mat=Ht.GRAVEL,i.hard=1):c.surface==="concrete"?(i.mat=Ht.BASE,i.hard=1):i.mat=Ht.DIRT,c.pit)){let f=Fs(t,e,c.x,c.z,c.pit.w,c.pit.d),d=Math.min(c.pit.w/2-Math.abs(t-c.x),c.pit.d/2-Math.abs(e-c.z));f<=0&&(r-=Math.min(c.pit.depth,d*.75))}}for(let l of dn){let c=Wn(l),h=Fs(t,e,l.x,l.z,c.hx*2+4,c.hz*2+4);if(h>8)continue;let u=this.lowFreq(l.x,l.z);r=Ls(r,u,1-Ds(0,8,h)),Fs(t,e,l.x,l.z,c.hx*2,c.hz*2)<=0&&(i.mat=Ht.GRASS)}let o=Ge.quarry;if(Fs(t,e,o.x,o.z,o.w,o.d)<=0){i.floor=r;for(let l of db){let c=Math.hypot(t-(o.x+l.x),e-(o.z+l.z));c<l.r&&(r+=(l.r-c)*.62,i.mat=l.sand?Ht.SAND:Ht.GRAVEL)}}let a=[...Mr,...dn.map(l=>this.plotDrive(l))];for(let l of a){let{d:c,t:h}=Uo(t,e,l),u=l.w/2;if(c>u+6)continue;let f=this.roadLevelAt(l.x0,l.z0),d=this.lowFreq(l.x1+(l.x1-l.x0)*.01,l.z1+(l.z1-l.z0)*.01),p=Ls(f,d,Ds(0,1,h));r=Ls(r,p,1-Ds(u,u+6,c)),c<=u&&(i.mat=Ht.GRAVEL,i.hard=1,i.floor=null)}for(let l of Ns){let{d:c}=Uo(t,e,l),h=l.w/2;if(c>h+7)continue;let u=this.roadLevelAt(t,e,l);r=Ls(r,u,1-Ds(h+.6,h+7,c)),c<=h+.9&&(i.mat=c<=h?Ht.BASE:Ht.GRAVEL,i.hard=1,i.floor=null)}i.h=r}roadLevelAt(t,e,i=null){if(!i){let n=null,r=1e9;for(let o of Ns){let{d:a}=Uo(t,e,o);a<r&&(r=a,n=o)}i=n}return i.z0===i.z1?this.lowFreq(t,i.z0):this.lowFreq(i.x0,e)}build(t){let e=Ut();this.terrain=new oc(224,.5),this.terrain.generate((o,a,l)=>this.groundAt(o,a,l));let i=Rp(512),n={grass:Ep(512),dirt:i.map,gravel:Cp(256),detailN:Ip(i.height,i.size,3),macro:Ap(256)};this.tex=n;let r=t.capabilities.getMaxAnisotropy();for(let o in n)n[o].anisotropy=Math.min(8,r);this.terrainMaterial=wp(n),this.terrain.buildMeshes(this.terrainMaterial,this.group),this.buildOuter(n),this.buildRoads(),this.buildDepot(),this.buildPlant(),this.buildSpoilYard(),this.buildQuarry(),this.buildPlotDecor(),this.buildNeighbourhood(),this.buildTrees(),this.buildBoundary(),ue(this.props)}buildOuter(t){let r=new Je(960,960,120,120);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=this.terrain.half;for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getZ(h),d;Math.abs(u)<=a+.01&&Math.abs(f)<=a+.01?d=Math.abs(Math.abs(u)-a)<.01||Math.abs(Math.abs(f)-a)<.01?this.terrain.heightAt(Z(u,-a,a),Z(f,-a,a)):this.terrain.heightAt(u,f)-3:d=this.lowFreq(u,f)+this.hillHeight(u,f)+this.noise.fbm(u*.045+7,f*.045-3,3)*.32,o.setY(h,d)}r.computeVertexNormals();let l=new Float32Array(o.count*4);for(let h=0;h<o.count;h++){let u=r.attributes.normal.getY(h);l[h*4]=u>.9?1:.6,l[h*4+1]=u>.9?0:.4}r.setAttribute("splat",new se(l,4));let c=new kt(r,this.terrainMaterial);c.receiveShadow=!0,this.group.add(c),this.outer=c}buildRoads(){let t=Ut(),e=this.terrain,i=(()=>{let a=document.createElement("canvas");a.width=32,a.height=256;let l=a.getContext("2d");l.clearRect(0,0,32,256),l.fillStyle="rgba(240,240,230,0.95)",l.fillRect(10,0,12,150);let c=new Mi(a);return c.wrapS=c.wrapT=qi,c.colorSpace=ke,c})(),n=new $t({map:i,transparent:!0,roughness:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),r=new $t({color:15263968,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2});for(let a of Ns){let l=Math.hypot(a.x1-a.x0,a.z1-a.z0),c=Math.ceil(l/2),h=(a.x1-a.x0)/l,u=(a.z1-a.z0)/l,f=-u,d=h,p=4,x=[],m=[],g=[];for(let M=0;M<=c;M++){let w=M/c*l;for(let b=0;b<=p;b++){let S=(b/p-.5)*a.w,C=a.x0+h*w+f*S,R=a.z0+u*w+d*S;x.push(C,e.heightAt(C,R)+.035,R),m.push(S/4,w/4)}}for(let M=0;M<c;M++)for(let w=0;w<p;w++){let b=M*(p+1)+w,S=b+1,C=b+p+1,R=C+1;g.push(b,S,C,S,R,C)}let y=new Me;y.setAttribute("position",new Xt(x,3)),y.setAttribute("uv",new Xt(m,2)),y.setIndex(g),y.computeVertexNormals();let _=new kt(y,t.asphalt);_.receiveShadow=!0,this.group.add(_);let v=(M,w,b,S)=>{let C=[],R=[],L=[];for(let I=0;I<=c;I++){let U=I/c*l;for(let W of[-.5,.5]){let O=M+W*w,nt=a.x0+h*U+f*O,X=a.z0+u*U+d*O;C.push(nt,e.heightAt(nt,X)+.05,X),R.push(W+.5,U/S)}}for(let I=0;I<c;I++){let U=I*2;L.push(U,U+1,U+2,U+1,U+3,U+2)}let F=new Me;F.setAttribute("position",new Xt(C,3)),F.setAttribute("uv",new Xt(R,2)),F.setIndex(L),F.computeVertexNormals();let H=new kt(F,b);H.receiveShadow=!0,this.group.add(H)};a.line&&v(0,.16,n,6),v(-a.w/2+.3,.14,r,1),v(a.w/2-.3,.14,r,1)}let o=[...Mr.map(a=>({x:a.x0,side:Math.sign(a.z1-a.z0)})),...dn.map(a=>({x:a.access.x,side:Math.sign(a.access.z)})),{x:-50,side:-1}];for(let a=-96;a<=96;a+=24)for(let l of[-1,1]){let c=a+(l>0?12:0);if(o.some(f=>f.side===l&&Math.abs(f.x-c)<10))continue;let h=Vp(),u=l*5.6;h.position.set(c,e.heightAt(c,u),u),h.rotation.y=l>0?Math.PI:0,this.props.add(h),this.colliders.push({x:c,z:u,r:.25})}}place(t,e,i,n=0,r=null){if(t.position.set(e,this.terrain.heightAt(e,i),i),t.rotation.y=n,this.props.add(t),r)for(let o of r)this.colliders.push(o);return t}addBoxCollider(t,e,i,n,r=0,o=3){this.colliders.push({box:!0,x:t,z:e,hx:i,hz:n,yaw:r,top:o})}buildDepot(){let t=Ut(),e=Ge.depot,i=zo(t.paintWhite,!0,"SITE OFFICE");this.place(i,e.x-14,e.z+4,-Math.PI/2+Math.PI);let n=zo(t.paintBlue,!1,null);n.position.set(e.x-14,this.terrain.heightAt(e.x-14,e.z+4)+2.75,e.z+4),n.rotation.y=Math.PI/2,this.props.add(n),this.addBoxCollider(e.x-14,e.z+4,3.2,1.4,0,5.4),this.officePos={x:e.x-14,z:e.z+1.3};let r=zo(t.paintGrey,!0,"STORE");this.place(r,e.x+15,e.z+10,Math.PI/2+Math.PI),this.addBoxCollider(e.x+15,e.z+10,3.2,1.4,0);let o=new ot;for(let d of[-5,5])for(let p of[-3,3])z(.25,5,.25,t.paintGrey,o,d,2.5,p);z(11,.3,7,t.steelDark,o,0,5.1,0),z(11.4,.12,7.4,t.roofFlat,o,0,5.3,0),ue(o),this.place(o,e.x+8,e.z-7,0);for(let d of[-5,5])for(let p of[-3,3])this.colliders.push({x:e.x+8+d,z:e.z-7+p,r:.3});let a=Hp();this.place(a,e.x+16,e.z-5,0),this.addBoxCollider(e.x+16,e.z-5,1,2.6);for(let d=0;d<2;d++){let p=Bp();this.place(p,e.x-17.5,e.z-10+d*1.3,Math.PI/2),this.colliders.push({x:e.x-17.5,z:e.z-10+d*1.3,r:.7})}let l=Gp();this.place(l,e.x-3,e.z+12,.6),this.colliders.push({x:e.x-3,z:e.z+12,r:1.2});let c=$p();this.place(c,e.x+2,e.z+11,Math.PI/2),this.addBoxCollider(e.x+2,e.z+11,2.6,1.1,0);let h=Ue(4);for(let d=0;d<4;d++){let p=qp(["bricks","bags","blocks","bricks"][d]);this.place(p,e.x+9+d%2*1.5,e.z+11-Math.floor(d/2)*1.4,h()*.2)}this.addBoxCollider(e.x+9.75,e.z+10.3,1.5,1.4,0);for(let d=0;d<5;d++){let p=Xp(d%2?t.paintBlue:t.paintRed);this.place(p,e.x+18+d%3*.65,e.z+3+Math.floor(d/3)*.65,0)}this.colliders.push({x:e.x+18.6,z:e.z+3.3,r:1.1});let u=Ut().lime;for(let d=0;d<6;d++){let p=e.x-10+d*6,x=new Je(.15,8);x.rotateX(-Math.PI/2);let m=new kt(x,u);m.position.set(p,this.terrain.heightAt(p,e.z-4)+.04,e.z-4),this.props.add(m)}let f=Tr(["DEPOT","Hardhat Valley Works"],{width:3.4,height:1.6});this.place(f,-64,7.5,0),this.colliders.push({x:-64,z:7.5,r:.3})}buildPlant(){let t=Ge.plant,e=this.terrain,i=Ut(),n=new kt(new Je(t.w-.5,t.d-.5,1,1),i.concrete);n.geometry.rotateX(-Math.PI/2),n.material=i.concrete.clone(),n.material.map=i.concrete.map.clone(),n.material.map.repeat.set(t.w/4,t.d/4),n.material.map.needsUpdate=!0,n.position.set(t.x,e.heightAt(t.x,t.z)+.03,t.z),n.receiveShadow=!0,this.group.add(n);let{group:r,colliders:o}=jp(),a=fn.x,l=fn.z;r.position.set(a,e.heightAt(a,l),l),this.props.add(r);for(let u of o)this.colliders.push({...u,x:u.x+a,z:u.z+l});this.plantChute=r.children.find(u=>u.userData.chute);let c=Tr(["CONCRETE","Load under the chute"],{width:3.4,height:1.6,bg:"#e8e8e8"});this.place(c,64,7.5,0),this.colliders.push({x:64,z:7.5,r:.3});let h=new kt(new hn(fn.r-.2,fn.r,40),i.lime);h.rotation.x=-Math.PI/2,h.position.set(a,e.heightAt(a,l)+.06,l),this.group.add(h)}buildSpoilYard(){let t=Ge.spoil,e=Tr(["SPOIL YARD","Tip loads into the pit"],{width:3.4,height:1.6});this.place(e,71,-6.5,0),this.colliders.push({x:71,z:-6.5,r:.3});let i=Ue(8),n=Ut(),r=new $t({color:9077882,roughness:.95});for(let o=0;o<9;o++){let a=o/9*Math.PI*2,l=t.x+Math.cos(a)*(t.w/2-2),c=t.z+Math.sin(a)*(t.d/2-2);if(Math.abs(l-66)<6&&c>t.z)continue;let h=.8+i()*.7,u=oe(Kp(i,h),r,null);this.place(u,l,c,i()*6),this.colliders.push({x:l,z:c,r:h*.9})}for(let o=0;o<6;o++)Wp(this.props,63+o%2*6,this.terrain.heightAt(63,-40+o),-40-Math.floor(o/2)*1.5)}buildQuarry(){let t=Ge.quarry,e=Ut(),i=Tr(["GRAVEL PIT","Gravel & sand"],{width:3.4,height:1.6});this.place(i,-80,-6.5,0),this.colliders.push({x:-80,z:-6.5,r:.3});let n=new ot;z(3,2.2,6,e.paintGreen,n,0,1.9,0),z(3.2,.3,6.4,e.steelDark,n,0,.8,0);let r=z(1,.3,9,e.steelDark,n,0,2.8,6.5);r.rotation.x=-.35,ue(n),this.place(n,t.x-12,t.z-9,.3),this.addBoxCollider(t.x-12,t.z-9,1.6,3.2,.3)}buildPlotDecor(){this.plotDecor={};for(let t of dn){let e=new ot,i=Wn(t),n=this.terrain;for(let[c,h]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let u=Yp(),f=t.x+c*i.hx,d=t.z+h*i.hz;u.position.set(f,n.heightAt(f,d),d),e.add(u)}let r=this.plotDrive(t),o=r.x1+(Math.abs(r.x1-r.x0)>.1?0:-5),a=r.z1+(Math.abs(r.x1-r.x0)>.1?-5:0),l=Tr(["PLOT "+t.id,t.name],{width:2.6,height:1.3,bg:"#ffffff"});l.position.set(o,n.heightAt(o,a),a),l.rotation.y=Math.atan2(t.access.x-t.x,t.access.z-t.z),e.add(l),this.props.add(e),this.plotDecor[t.id]={group:e,sign:l}}}buildNeighbourhood(){let t=Ue(99),e=[{x:-92,z:22,yaw:Math.PI},{x:-92,z:-22,yaw:0},{x:90,z:22,yaw:Math.PI},{x:92,z:-24,yaw:0},{x:-58,z:80,yaw:Math.PI},{x:-22,z:74,yaw:Math.PI},{x:14,z:76,yaw:Math.PI},{x:58,z:82,yaw:Math.PI},{x:10,z:-80,yaw:0},{x:40,z:-82,yaw:0}];for(let i of e){let n=Jp(t,t()<.35?1:0);this.place(n.group,i.x,i.z,i.yaw),this.addBoxCollider(i.x,i.z,n.w/2+.3,n.d/2+.3,i.yaw,6)}}buildTrees(){let t=new rc(this.group),e=Ue(31),i=this.terrain,n=(o,a,l=0)=>{for(let c of Ns)if(Uo(o,a,c).d<c.w/2+3+l)return!0;for(let c of[...Mr,...dn.map(h=>this.plotDrive(h))])if(Uo(o,a,c).d<c.w/2+3+l)return!0;for(let c in Ge){let h=Ge[c];if(Fs(o,a,h.x,h.z,h.w,h.d)<3+l)return!0}for(let c of dn){let h=Wn(c);if(Fs(o,a,c.x,c.z,h.hx*2,h.hz*2)<4+l)return!0}for(let c of this.colliders)if(Math.hypot(c.x-o,c.z-a)<(c.r||Math.max(c.hx,c.hz))+2.5)return!0;return!1},r=0;for(let o=0;o<2400&&r<120;o++){let a=(e()*2-1)*94,l=(e()*2-1)*94;if(n(a,l)||this.noise.fbm(a*.03+11,l*.03-5,2)+Math.max(Math.abs(a),Math.abs(l))/200<.3&&e()>.15)continue;let h=e()<.45?"conif":e()<.5?"blob":"blob2",u=.75+e()*.6;if(t.add(a,i.heightAt(a,l)-.1,l,h,u,e()*6),this.colliders.push({x:a,z:l,r:.45*u,tree:!0}),e()<.5){let f=a+(e()-.5)*4,d=l+(e()-.5)*4;n(f,d,-1)||t.add(f,i.heightAt(f,d),d,"bush",.6+e()*.8,e()*6)}r++}for(let o=0;o<1100;o++){let a=e()*Math.PI*2,l=104+e()*150,c=Math.cos(a)*l,h=Math.sin(a)*l;if(Math.max(Math.abs(c),Math.abs(h))<103||Math.abs(h)<9&&Math.abs(c)>100)continue;let f=Math.abs(c)<=112&&Math.abs(h)<=112?i.heightAt(c,h):this.lowFreq(c,h)+this.hillHeight(c,h),d=e()<.6?"conif":e()<.5?"blob":"blob2";t.add(c,f-.2,h,d,.9+e()*.9,e()*6)}t.build()}buildBoundary(){this.bound=97}collide(t,e,i){let n=!1;for(let o of this.colliders)if(o.box){let a=t.x-o.x,l=t.z-o.z,c=Math.cos(o.yaw||0),h=Math.sin(o.yaw||0),u=a*c-l*h,f=a*h+l*c,d=Z(u,-o.hx,o.hx),p=Z(f,-o.hz,o.hz),x=u-d,m=f-p,g=Math.hypot(x,m);if(g<e){if(g<1e-5){let y=o.hx-Math.abs(u),_=o.hz-Math.abs(f);y<_?(x=Math.sign(u)||1,m=0,g=0):(x=0,m=Math.sign(f)||1,g=0);let v=(y<_?y:_)+e,M=x*c+m*h,w=-x*h+m*c;t.x+=M*v,t.z+=w*v}else{let y=e-g,_=x/g,v=m/g,M=_*c+v*h,w=-_*h+v*c;t.x+=M*y,t.z+=w*y,i&&(i.nx=M,i.nz=w)}n=!0}}else{let a=t.x-o.x,l=t.z-o.z,c=e+o.r,h=a*a+l*l;if(h<c*c){let u=Math.sqrt(h)||1e-4,f=c-u;t.x+=a/u*f,t.z+=l/u*f,i&&(i.nx=a/u,i.nz=l/u),n=!0}}let r=this.bound;return t.x<-r&&(t.x=-r,n=!0),t.x>r&&(t.x=r,n=!0),t.z<-r&&(t.z=-r,n=!0),t.z>r&&(t.z=r,n=!0),n}},db=[{x:6,z:2,r:6,sand:!1},{x:8,z:-9,r:5,sand:!0},{x:-6,z:8,r:5.5,sand:!1}];function Wn(s){if(s._lh)return s._lh;let t=Math.abs(Math.sin(s.yaw))>.7;return s._lh=t?{hx:s.lotD/2,hz:s.lotW/2}:{hx:s.lotW/2,hz:s.lotD/2},s._lh}var gc=new Map,tm=new WeakSet,Wu=null;function fb(s,t){return s===t.tire||s===t.rubber?.6:s===t.chrome||s===t.rim?.75:s===t.seat||s===t.black?.4:1}function im(s){return s&&s.isMeshStandardMaterial&&!s.transparent&&!(s.emissiveIntensity>0&&s.emissive&&s.emissive.getHex()!==0)}function pb(s,t){s.onBeforeCompile=e=>{e.uniforms.tGrimeNoise={value:Wu},e.uniforms.uGrimeK={value:t},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aGrime;
varying float vGrime;
varying vec3 vGPos;
varying vec3 vGNor;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGrime = aGrime;
vGPos = position;
vGNor = normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tGrimeNoise; uniform float uGrimeK;
varying float vGrime; varying vec3 vGPos; varying vec3 vGNor;
float gMudAmt; float gDust;
vec4 gTri(vec3 p, vec3 n) {
  vec3 w = pow(abs(n), vec3(4.0));
  w /= (w.x + w.y + w.z + 1e-4);
  return texture2D(tGrimeNoise, p.yz) * w.x + texture2D(tGrimeNoise, p.xz) * w.y + texture2D(tGrimeNoise, p.xy) * w.z;
}`).replace("#include <map_fragment>",`#include <map_fragment>
{
  vec3 gn = normalize(vGNor);
  vec4 nA = gTri(vGPos * 0.16, gn);
  vec4 nB = gTri(vGPos * 0.71 + 0.37, gn);
  float g = vGrime * 1.4 - 0.32 + (nA.g - 0.5) * 0.9 + (nB.b - 0.5) * 0.5;
  gMudAmt = smoothstep(0.3, 0.62, g) * uGrimeK;
  vec3 mudCol = mix(vec3(0.2, 0.15, 0.1), vec3(0.43, 0.35, 0.26), nB.r);
  diffuseColor.rgb = mix(diffuseColor.rgb, mudCol, gMudAmt * 0.9);
  // dust settles on anything facing up, and a faint film all over
  gDust = (smoothstep(0.45, 0.95, gn.y) * 0.22 + 0.06) * smoothstep(0.3, 0.75, nB.g) * uGrimeK;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.56, 0.5, 0.42), gDust);
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.97, max(gMudAmt, gDust * 1.5));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1.0 - gMudAmt;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= 1.0 - max(gMudAmt, gDust * 2.5);
#endif`)},s.customProgramCacheKey=()=>"grime"+(s.isMeshPhysicalMaterial?"P":"S")}function em(s){if(!im(s))return s;let t=gc.get(s);if(t)return t;let e=Ut();return/^paint|^rimYellow$/.test(Object.keys(e).find(n=>e[n]===s)||"")?t=new ws({color:s.color.clone(),roughness:Math.min(s.roughness,.5),metalness:s.metalness,map:s.map,clearcoat:.55,clearcoatRoughness:.18}):t=s.clone(),pb(t,fb(s,e)),gc.set(s,t),t}function nm(s,t=null){let e=gc.get(s);if(!e)return;e.color.copy(s.color),e.userData.base||(e.userData.base={metalness:e.metalness,roughness:e.roughness});let i=t||e.userData.base;e.metalness=i.metalness,e.roughness=i.roughness}function mb(s,t,e){let i=Math.min(1,Math.max(0,(e-s)/(t-s)));return i*i*(3-2*i)}function sm(s,t,{lo:e=.25,hi:i=1.9}={}){Wu=Wu||t,s.updateMatrixWorld(!0);let n=new te().copy(s.matrixWorld).invert(),r=new te,o=new A;s.traverse(a=>{if(!a.isMesh||!(Array.isArray(a.material)?a.material:[a.material]).some(im))return;a.material=Array.isArray(a.material)?a.material.map(em):em(a.material),tm.has(a.geometry)&&(a.geometry=a.geometry.clone());let c=a.geometry;tm.add(c);let h=c.attributes.position,u=new Float32Array(h.count);r.multiplyMatrices(n,a.matrixWorld);for(let f=0;f<h.count;f++){if(a.isInstancedMesh){u[f]=1;continue}o.fromBufferAttribute(h,f).applyMatrix4(r),u[f]=.1+.9*(1-mb(e,i,o.y))}c.setAttribute("aGrime",new se(u,1))})}function rm(s){let t=Ut();for(let e of[t.glassDark,t.glass]){let i=gc.get(e)||e;for(let n of new Set([i,e])){n.userData.cabBase||(n.userData.cabBase={transparent:n.transparent,opacity:n.opacity,depthWrite:n.depthWrite});let r=n.userData.cabBase;n.transparent=s?!0:r.transparent,n.opacity=s?.14:r.opacity,n.depthWrite=s?!1:r.depthWrite,n.needsUpdate=!0}}}var Xn=.9;function om(s,t,e){let i=document.createElement("canvas");i.width=i.height=256;let n=i.getContext("2d"),r=n.createRadialGradient(128,128,20,128,128,128);r.addColorStop(0,"#1d2228"),r.addColorStop(1,"#0b0d10"),n.fillStyle=r,n.beginPath(),n.arc(128,128,126,0,Math.PI*2),n.fill(),n.strokeStyle="#8c96a1",n.lineWidth=6,n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.stroke();for(let a=0;a<=12;a++){let l=Math.PI*(.75+a/12*1.5),c=a%2===0;n.strokeStyle=e&&a>=10?"#ff4a3a":"#e8edf2",n.lineWidth=c?5:3,n.beginPath(),n.moveTo(128+Math.cos(l)*(c?92:100),128+Math.sin(l)*(c?92:100)),n.lineTo(128+Math.cos(l)*112,128+Math.sin(l)*112),n.stroke(),c&&(n.fillStyle="#cfd6dd",n.font="bold 22px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.round(a/12*t)),128+Math.cos(l)*72,128+Math.sin(l)*72))}n.fillStyle="#ffc21a",n.font="bold 20px Arial",n.textAlign="center",n.fillText(s,128,178);let o=new Mi(i);return o.colorSpace=ke,o}var xc=class{constructor(t){this.camera=t,this.root=new ot,this.root.visible=!1,t.add(this.root);let e=(p,x,m)=>{let g=new kt(p,x);return g.renderOrder=m,g.frustumCulled=!1,g.layers.set(2),g},i={depthTest:!1,depthWrite:!1,transparent:!0},n=new $t({color:4735546,emissive:1709586,roughness:.72,metalness:.05,...i}),r=new $t({color:2302757,emissive:723724,roughness:.42,metalness:.05,...i}),o=new $t({color:4999750,emissive:1710102,roughness:.5,metalness:.1,...i}),a=new $t({color:2369581,emissive:790032,roughness:.8,...i}),l=new Oe({color:660512,transparent:!0,opacity:.32,depthTest:!1,depthWrite:!1});this.mats=[n,o,a,r],this.dash=e(new cs(3.2,.5,.6,3,.08),n,60),this.root.add(this.dash),this.hood=new ot,this.root.add(this.hood),this.hood.add(e(new cs(.62,.2,.22,3,.06),o,61));let c=new bs(.085,32);this.speedDial=e(c,new Oe({map:om("km/h",60,!1),...i,toneMapped:!0}),62),this.rpmDial=e(c,new Oe({map:om("x100 rpm",24,!0),...i}),62),this.speedDial.position.set(-.11,0,.112),this.rpmDial.position.set(.11,0,.112),this.hood.add(this.speedDial,this.rpmDial);let h=new _e(.006,.07,.002);h.translate(0,.03,0);let u=new Oe({color:new Pt(1.6,.35,.15),...i,toneMapped:!1});this.speedNeedle=e(h,u,63),this.rpmNeedle=e(h,u,63),this.speedNeedle.position.set(-.11,0,.115),this.rpmNeedle.position.set(.11,0,.115),this.hood.add(this.speedNeedle,this.rpmNeedle),this.wheel=new ot;let f=e(new On(.175,.019,12,48),r,64),d=e(new Ce(.045,.05,.035,20),o,64);d.rotation.x=Math.PI/2,this.wheel.add(f,d);for(let p of[0,2*Math.PI/3,4*Math.PI/3]){let x=e(new _e(.026,.15,.01),a,64);x.position.set(Math.sin(p)*.088,-Math.cos(p)*.088,0),x.rotation.z=p,this.wheel.add(x)}this.root.add(this.wheel),this.sticks=new ot,this.stickPivots=[];for(let p of[-1,1]){let x=e(new cs(.22,.1,.3,2,.03),n,61);x.position.set(p*.42,0,0);let m=new ot;m.position.set(p*.42,.05,0);let g=e(new Ce(.012,.014,.16,8),a,62);g.position.y=.08;let y=e(new qe(.032,12,10),a,63);y.position.y=.17,y.scale.set(1,1.4,1),m.add(g,y),this.sticks.add(x,m),this.stickPivots.push(m)}this.root.add(this.sticks),this.pillarL=e(new _e(.09,2.2,.06),a,60),this.pillarR=e(new _e(.09,2.2,.06),a,60),this.roof=e(new _e(4,.09,.1),a,60),this.visor=e(new _e(.7,.12,.02),l,59),this.root.add(this.pillarL,this.pillarR,this.roof,this.visor),this.aspect=0,this.lean=new rt}layout(){let t=this.camera,e=Xn*Math.tan(ql.degToRad(t.fov/2)),i=e*t.aspect;this.aspect=t.aspect,this.dash.position.set(0,-e-.25+e*.42,-Xn),this.dash.rotation.x=.32,this.hood.position.set(-i*.18,-e+e*.5,-Xn+.12),this.hood.rotation.x=-.25,this.wheel.position.set(-i*.18,-e*.79,-Xn+.34),this.wheel.rotation.x=-.62,this.sticks.position.set(0,-e*.86,-Xn+.3),this.sticks.children.forEach(n=>{n.position.x&&(n.position.x=Math.sign(n.position.x)*i*.62)}),this.pillarL.position.set(-i*.97,0,-Xn),this.pillarR.position.set(i*.97,0,-Xn),this.pillarL.rotation.z=-.14,this.pillarR.rotation.z=.14,this.roof.position.set(0,e-.02,-Xn),this.visor.position.set(-i*.18,e-.16,-Xn+.05)}show(t,e,i){if(this.root.visible=t,!t)return;let n=e==="excavator"||e==="crane"&&i==="work";this.wheel.visible=!n,this.dash.visible=!n,this.hood.visible=!n,this.visor.visible=!n,this.sticks.visible=n,this.layout()}update(t,e,i){if(!this.root.visible||!e)return;this.camera.aspect!==this.aspect&&this.layout();let n=Math.abs(e.speed||0)*3.6,r=o=>-(Math.PI*(.75+1.5*Math.min(1,Math.max(0,o)))+Math.PI/2);if(this.speedNeedle.rotation.z=r(n/60),this.rpmNeedle.rotation.z=r((e.rpm||0)/2400),this.wheel.visible&&(this.wheel.rotation.z=(e.steer||0)*6),this.sticks.visible&&i){let o=[i.axis("move"),i.axis("tool")];this.stickPivots.forEach((a,l)=>{let c=o[l];a.rotation.x+=(-c.y*.35-a.rotation.x)*Math.min(1,t*12),a.rotation.z+=(-c.x*.35-a.rotation.z)*Math.min(1,t*12)})}}};var gb=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,xb=`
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
  vec3 sdir = normalize(uSunDir);
  float sd = max(dot(d, sdir), 0.0);
  // sky gradient with a bright, slightly warm haze band at the horizon
  vec3 col = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.45));
  col = mix(col, uHorizon * 1.08 + vec3(0.03, 0.025, 0.01), exp(-max(h, 0.0) * 14.0) * 0.6);
  col = mix(col, uGround, smoothstep(0.0, -0.1, h));
  // sun disc, glare and a wide forward-scattering glow
  col += uSun * (pow(sd, 2200.0) * 40.0 + pow(sd, 90.0) * 0.5 + pow(sd, 8.0) * 0.16 + pow(sd, 2.0) * 0.05);
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.12) * 1.25 + vec2(uTime * 0.005, uTime * 0.002);
    float c = fbm(uv);
    float cov = smoothstep(0.58 - uClouds * 0.25, 0.86, c);
    // cheap self-shadowing: denser toward the sun -> darker underside
    float c2 = fbm(uv + normalize(sdir.xz + 1e-4) * 0.09);
    float lit = clamp(0.62 + (c - c2) * 4.0, 0.0, 1.0);
    vec3 dark = mix(uHorizon, vec3(0.5, 0.55, 0.64), 0.55);
    vec3 bright = vec3(1.0, 0.985, 0.96) + uSun * pow(sd, 6.0) * 0.45;
    vec3 cc = mix(dark, bright, lit);
    cc += uSun * pow(sd, 16.0) * (1.0 - cov) * 0.6; // silver lining
    float fade = smoothstep(0.0, 0.14, h);
    col = mix(col, cc, cov * fade * 0.94);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,yc=class{constructor(t,e){this.scene=t,this.sunDir=new A(-.7,.52,-.16).normalize(),this.colors={top:new Pt(2778292),horizon:new Pt(12834534),ground:new Pt(8225136),sun:new Pt(16771276)},this.uniforms={uSunDir:{value:this.sunDir},uTop:{value:this.colors.top},uHorizon:{value:this.colors.horizon},uGround:{value:this.colors.ground},uSun:{value:this.colors.sun},uTime:{value:0},uClouds:{value:.55}};let i=new fi({uniforms:this.uniforms,vertexShader:gb,fragmentShader:xb,side:xi,depthWrite:!1,fog:!1});this.dome=new kt(new qe(1e3,32,16),i),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,t.add(this.dome),this.hemi=new po(11849712,7036741,.72),this.hemi.layers.enable(1),this.hemi.layers.enable(2),t.add(this.hemi),this.sun=new go(16770760,3.1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let n=this.sun.shadow.camera;n.left=-42,n.right=42,n.top=42,n.bottom=-42,n.near=1,n.far=260,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=2.2,this.sun.layers.enable(1),this.sun.layers.enable(2),t.add(this.sun),t.add(this.sun.target),this.fog=new Zr(this.colors.horizon.clone(),140,640),t.fog=this.fog;let r=new _s,o=new kt(new qe(100,32,16),i.clone());o.material.uniforms=this.uniforms,r.add(o);let a=new kt(new bs(90,24),new Oe({color:7301717}));a.rotation.x=-Math.PI/2,a.position.y=-6,r.add(a);let l=new xr(e);this.envMap=l.fromScene(r,.04).texture,l.dispose(),t.environment=this.envMap,"environmentIntensity"in t&&(t.environmentIntensity=.6)}setQuality(t){let e=t==="low"?1024:t==="medium"?2048:4096;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null));let i=t==="low"?34:t==="medium"?42:52,n=this.sun.shadow.camera;n.left=-i,n.right=i,n.top=i,n.bottom=-i,n.updateProjectionMatrix()}update(t,e,i){this.uniforms.uTime.value+=t,this.dome.position.copy(i.position);let n=120,r=this.sun.shadow.camera,o=(r.right-r.left)/this.sun.shadow.mapSize.x,a=Math.round(e.x/o)*o,l=Math.round(e.z/o)*o;this.sun.target.position.set(a,e.y,l),this.sun.position.set(a+this.sunDir.x*n,e.y+this.sunDir.y*n,l+this.sunDir.z*n)}};var am=[14858390,13012838,9395518,15780521,11038540],lm=[5913894,3877404,9071170,2761760,10130832,7031342],Xu=null,qu=new Map;function yb(){return Xu||(Xu=new $t({vertexColors:!0,roughness:.78,metalness:0})),Xu}function vb(s){return qu.has(s)||qu.set(s,new ws({color:s,roughness:.32,clearcoat:.6,clearcoatRoughness:.2})),qu.get(s)}var vc=new Pt;function Ke(s,t,e=!1){let i=s.index?s.toNonIndexed():s,n=i.attributes.position,r=new Float32Array(n.count*3);for(let o=0;o<n.count;o++){let a=t;if(typeof t=="function")if(e){let l=o-o%3;a=t((n.getX(l)+n.getX(l+1)+n.getX(l+2))/3,(n.getY(l)+n.getY(l+1)+n.getY(l+2))/3,(n.getZ(l)+n.getZ(l+1)+n.getZ(l+2))/3)}else a=t(n.getX(o),n.getY(o),n.getZ(o));vc.setHex(a),r[o*3]=vc.r,r[o*3+1]=vc.g,r[o*3+2]=vc.b}i.setAttribute("color",new se(r,3));for(let o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&o!=="color"&&i.deleteAttribute(o);return i}function ii(s,t,e,i,n=1,r=1,o=1,a=0){return a&&s.rotateX(a),s.scale(n,r,o),s.translate(t,e,i),s}function _c(s,t,e,i=8){let n=[];for(let o=0;o<=7;o++){let a=o/7,l=t+(e-t)*a,c=Math.sin(Math.min(1,Math.min(a,1-a)*6)*Math.PI/2);n.push(new rt(Math.max(.001,l*(.55+.45*c)),-a*s))}return n.unshift(new rt(.001,.01)),n.push(new rt(.001,-s-.01)),n.reverse(),new Un(n,i)}function zs(s,t,e,i){let n=new kt(No(t,!1),e);return n.name=i,n.castShadow=!0,n.receiveShadow=!0,s.add(n),n}function bc(s,t){return s&&s.color?s.color.getHex(ke):t}function Oo(s,t={}){let e=Ut(),i=yb(),n=t.skin??am[Math.floor(Math.random()*am.length)],r=t.shirtColor??3428463,o=t.trousersColor??4936290,a=t.vestColor??bc(t.vest,bc(e.hivis,16742936)),l=14278112,c=3027512,h=4928548,u=1447446,f=t.hatColor??bc(t.hat,bc(e.helmet,16171548)),d=new ot;s.add(d);let p=[[.001,.86],[.155,.87],[.175,.93],[.17,1],[.152,1.08],[.16,1.18],[.185,1.3],[.205,1.39],[.19,1.45],[.125,1.5],[.05,1.52],[.001,1.525]],x=new Un(p.map(([st,ut])=>new rt(st,ut)),14);x.scale(1,1,.62);let m=[[.17,1],[.162,1.08],[.17,1.12],[.172,1.128],[.174,1.16],[.176,1.168],[.19,1.27],[.198,1.31],[.2,1.318],[.2,1.35],[.199,1.358],[.19,1.43],[.14,1.475]],g=new Un(m.map(([st,ut])=>new rt(st,ut)),14);g.scale(1.035,1,.66);let y=ii(new Ce(.052,.058,.12,10),0,1.53,0);zs(d,[Ke(x,(st,ut)=>ut<.97?o:r,!0),Ke(g,(st,ut)=>ut>1.125&&ut<1.17||ut>1.315&&ut<1.36?l:a,!0),Ke(y,n),Ke(ii(new Ce(.168,.168,.035,14),0,.965,0,1,1,.64),1908514)],i,"torso");let _=new ot;_.position.set(0,1.66,0),d.add(_);let v=ii(new qe(.112,16,12),0,0,.005,1,1.13,1.05),M=ii(new qe(.085,12,8),0,-.06,.03,1,.8,1),w=ii(new Fn(.018,.045,6),0,-.01,.12,1,1,1,Math.PI/2),b=[-1,1].map(st=>ii(new qe(.026,8,6),st*.11,0,0,.45,1,.8)),S=[-1,1].map(st=>ii(new qe(.0135,8,6),st*.04,.018,.103)),C=[-1,1].map(st=>ii(new _e(.04,.008,.01),st*.041,.045,.104)),R=ii(new qe(.116,14,8,0,Math.PI*2,Math.PI*.35,Math.PI*.4),0,.005,-.004,1,1.12,1.06);zs(_,[Ke(v,n),Ke(M,n),Ke(w,n),...b.map(st=>Ke(st,n)),...S.map(st=>Ke(st,1709072)),...C.map(st=>Ke(st,3811868)),Ke(R,t.hair??lm[Math.floor(Math.random()*lm.length)])],i,"head");let L=ii(new qe(.135,18,9,0,Math.PI*2,0,Math.PI/2),0,.045,0,1,.9,1.12),F=ii(new Ce(.15,.155,.012,20),0,.048,.025,1,1,1.22),H=ii(new _e(.11,.012,.08),0,.05,.17),I=ii(new _e(.03,.02,.27),0,.165,0),U=new kt(No([L,F,H,I].map(st=>st.index?st.toNonIndexed():st).map(st=>{for(let ut of Object.keys(st.attributes))ut!=="position"&&ut!=="normal"&&st.deleteAttribute(ut);return st}),!1),vb(f));U.castShadow=!0,_.add(U);let W=st=>{let ut=new ot;ut.position.set(st*.215,1.43,0);let $=_c(.29,.064,.05);zs(ut,[Ke($,r),Ke(ii(new qe(.058,10,8),st*-.012,-.01,0),r)],i,"upperArm");let ct=new ot;ct.position.set(0,-.29,0),ct.rotation.x=-.25,ut.add(ct);let Et=_c(.25,.05,.04),Nt=ii(new _e(.085,.11,.05),0,-.305,.005),dt=ii(new _e(.028,.055,.028),st*-.04,-.275,.028),Ft=ii(new Ce(.05,.05,.045,10),0,-.235,0);return zs(ct,[Ke(Et,(Pe,Vt)=>Vt>-.14?r:n,!0),Ke(Ft,c),Ke(Nt,c),Ke(dt,c)],i,"foreArm"),d.add(ut),{a:ut,elbow:ct}},O=W(1),nt=W(-1),X=st=>{let ut=new ot;ut.position.set(st*.092,.9,0),zs(ut,[Ke(_c(.44,.1,.072),o)],i,"thigh");let $=new ot;$.position.set(0,-.43,0),ut.add($);let ct=_c(.4,.072,.058),Et=ii(new _e(.13,.12,.29),0,-.415,.04),Nt=ii(new qe(.066,10,6,0,Math.PI*2,0,Math.PI/2),0,-.475,.16,.98,.95,.85),dt=ii(new _e(.14,.028,.31),0,-.48,.045),Ft=ii(new _e(.03,.12,.09),st*.062,-0,0);return zs($,[Ke(ct,o),Ke(Et,h),Ke(Nt,h),Ke(dt,u)],i,"shin"),zs(ut,[Ke(Ft,3224892)],i,"pocket"),d.add(ut),{l:ut,knee:$}},K=X(1),tt=X(-1);return{body:d,legL:K.l,legR:tt.l,kneeL:K.knee,kneeR:tt.knee,armL:O.a,armR:nt.a,elbowL:O.elbow,elbowR:nt.elbow,head:_}}function Mc(s,t,e,i={}){let n=Math.sin(t)*e*.55;s.legL.rotation.x=n,s.legR.rotation.x=-n,s.kneeL.rotation.x=Math.max(0,Math.sin(t-1.1))*e*1.05+e*.06,s.kneeR.rotation.x=Math.max(0,Math.sin(t+Math.PI-1.1))*e*1.05+e*.06,i.keepArms||(s.armL.rotation.set(-n*.85,0,.11),s.armR.rotation.set(n*.85,0,-.11),s.elbowL.rotation.x=-.25-Math.max(0,-n)*.6,s.elbowR.rotation.x=-.25-Math.max(0,n)*.6)}var wc=class{constructor(t){this.game=t,this.group=new ot,this.pos=new A,this.vel=new A,this.heading=0,this.speed=0,this.walkPhase=0,this.onGround=!0,this.radius=.38,this.active=!0,this.stepTimer=0,this._build(),t.scene.add(this.group)}_build(){Object.assign(this,Oo(this.group))}setPosition(t,e,i=0){let n=this.game.world.terrain;this.pos.set(t,n.heightAt(t,e),e),this.heading=i,this.vel.set(0,0,0),this._apply()}setVisible(t){this.group.visible=t,this.active=t}update(t,e,i){if(!this.active)return;let n=this.game.world.terrain,r=e.axis("move"),o=e.down("run"),a=Math.min(1,Math.hypot(r.x,r.y)),l=-Math.sin(i),c=-Math.cos(i),h=-c,u=l,f=l*r.y+h*r.x,d=c*r.y+u*r.x,p=Math.hypot(f,d),x=o?6.4:3.3;p>.01&&(f/=p,d/=p,this.heading=vr(this.heading,Math.atan2(f,d),12,t));let m=a*x;this.speed=be(this.speed,m,a>.01?8:12,t);let g=p>.01?f:Math.sin(this.heading),y=p>.01?d:Math.cos(this.heading);this.pos.x+=g*this.speed*t,this.pos.z+=y*this.speed*t;let _=n.heightAt(this.pos.x,this.pos.z);this.onGround&&e.consume("action")&&(this.vel.y=4.2,this.onGround=!1),this.onGround?_<this.pos.y-.35?(this.onGround=!1,this.vel.y=0):this.pos.y=_:(this.vel.y-=13*t,this.pos.y+=this.vel.y*t,this.pos.y<=_&&(this.pos.y=_,this.vel.y=0,this.onGround=!0,this.game.audio?.footstep(this.surface(),1.2,this.pos))),this.game.world.collide(this.pos,this.radius),this.game.collideWithVehicles(this.pos,this.radius,null);let v=this.speed;this.walkPhase+=t*(v>.2?2.2+v*1.35:0);let M=Z(v/3.3,0,1.3);Mc(this,this.walkPhase,M),this.idleT=(this.idleT||0)+t,this.body.position.y=Math.abs(Math.cos(this.walkPhase))*.04*Z(v/3,0,1.2)+(v<.2?Math.sin(this.idleT*2.1)*.006:0),this.body.rotation.x=Z((v-3.3)/3,0,1)*.12,this.onGround||(this.kneeL.rotation.x=this.kneeR.rotation.x=.7,this.legL.rotation.x=this.legR.rotation.x=-.35),v>.6&&this.onGround&&(this.stepTimer-=t*(v/(o?2.6:1.6)),this.stepTimer<=0&&(this.stepTimer=.62,this.game.audio?.footstep(this.surface(),o?1:.7,this.pos))),this._apply()}surface(){let e=this.game.world.terrain.matAt(this.pos.x,this.pos.z);return this.game.onConcrete&&this.game.onConcrete(this.pos.x,this.pos.z)?"concrete":e===0?"grass":e===1?"dirt":e===3?"concrete":"gravel"}_apply(){this.group.position.copy(this.pos),this.group.rotation.y=this.heading}};var Sc=1400,Er=500,$u=4,Ii=Ue(17),cm={[Ht.DIRT]:[6177065,7294513,5059873],[Ht.GRAVEL]:[9276293,7302504,11117980],[Ht.SAND]:[13216886,12098147,14204296],[Ht.GRASS]:[6177065,5204778,7294513],[Ht.BASE]:[9276293,7302504,11117980],concrete:[10132118,9211016,11053218]},Tc=class{constructor(t){this.game=t,this.packets=[],this.receivers=new Set;let e=new zn(.11,0),i=new $t({roughness:1,vertexColors:!1});this.chunks=new vn(e,i,Sc),this.chunks.instanceMatrix.setUsage(Ao),this.chunks.count=0,this.chunks.castShadow=!0,this.chunks.frustumCulled=!1;let n=new Pt;for(let a=0;a<Sc;a++)this.chunks.setColorAt(a,n.setHex(7294513));t.scene.add(this.chunks),this._m=new te,this._q=new ti,this._s=new A,this._p=new A,this._e=new Oi,this._c=new Pt;let r=new Me;this.dPos=new Float32Array(Er*3),this.dSize=new Float32Array(Er),this.dAlpha=new Float32Array(Er),this.dCol=new Float32Array(Er*3),r.setAttribute("position",new se(this.dPos,3)),r.setAttribute("size",new se(this.dSize,1)),r.setAttribute("alpha",new se(this.dAlpha,1)),r.setAttribute("dcolor",new se(this.dCol,3));let o=new fi({uniforms:{tex:{value:Np()},scale:{value:600}},vertexShader:`uniform float scale; attribute float size; attribute float alpha; attribute vec3 dcolor; varying float vA; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * scale / max(0.5, -mv.z); vA = alpha; vC = dcolor; }`,fragmentShader:`uniform sampler2D tex; varying float vA; varying vec3 vC;
        void main(){ vec4 t = texture2D(tex, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA); if (gl_FragColor.a < 0.01) discard; }`,transparent:!0,depthWrite:!1});this.dust=new Qr(r,o),this.dust.frustumCulled=!1,this.dust.renderOrder=5,t.scene.add(this.dust),this.dustList=[]}setScale(t){this.dust.material.uniforms.scale.value=t*.8}emit(t,e,i,n,r,o,a,l,c=null){if(this.packets.length>Sc/$u-2){this._land({x:t,y:e,z:i,vol:a,mat:l},!0);return}let h=[];for(let u=0;u<$u;u++)h.push((Ii()-.5)*.35,(Ii()-.5)*.25,(Ii()-.5)*.35,.6+Ii()*.9,Ii()*6);this.packets.push({x:t,y:e,z:i,vx:n,vy:r,vz:o,vol:a,mat:l,age:0,off:h,source:c,col:Ii()*3})}puff(t,e,i,n=3,r=1.4,o=[.55,.47,.38],a=.45,l=.6){for(let c=0;c<n;c++)this.dustList.length>=Er&&this.dustList.shift(),this.dustList.push({x:t+(Ii()-.5)*.6,y:e+Ii()*.3,z:i+(Ii()-.5)*.6,vx:(Ii()-.5)*.9,vy:l*(.5+Ii()),vz:(Ii()-.5)*.9,size:r*(.7+Ii()*.6),grow:r*.9,a,life:0,max:1.6+Ii()*1.4,col:o})}_land(t,e=!1){for(let n of this.receivers)if(n.catchPacket&&n.catchPacket(t))return;if(t.mat==="concrete"){e||this.puff(t.x,t.y,t.z,1,.8,[.6,.6,.58],.25,.2),this.game.onConcreteWasted?.(t.vol);return}let i=this.game.world.terrain;i.deposit(t.x,t.z,t.vol,.62,t.mat),this.game.onDeposit?.(t.x,t.z,t.vol,t.mat),!e&&Ii()<.35&&this.puff(t.x,i.heightAt(t.x,t.z),t.z,1,1.3,t.mat===Ht.SAND?[.72,.64,.5]:[.52,.45,.37],.32,.4)}update(t){let e=this.game.world.terrain,i=this.packets;for(let d=i.length-1;d>=0;d--){let p=i[d];p.age+=t,p.vy-=9.81*t,p.x+=p.vx*t,p.y+=p.vy*t,p.z+=p.vz*t;let x=!1;for(let m of this.receivers)if(m!==p.source&&m.catchPacket&&m.catchPacket(p)){x=!0;break}if(!x){let m=e.heightAt(p.x,p.z);(p.y<=m+.05||p.age>6)&&(p.y=m,this._land(p),x=!0)}x&&(i[d]=i[i.length-1],i.pop())}let n=0,r=this._m,o=this._q,a=this._s,l=this._p,c=this._e,h=this._c;for(let d of i){let p=cm[d.mat]||cm[Ht.DIRT];for(let x=0;x<$u&&n<Sc;x++){let m=x*5;l.set(d.x+d.off[m],d.y+d.off[m+1],d.z+d.off[m+2]),c.set(d.age*4+d.off[m+4],d.off[m+4],d.age*3),o.setFromEuler(c);let g=d.off[m+3]*Z(d.vol*9,.5,1.4);a.set(g,g,g),r.compose(l,o,a),this.chunks.setMatrixAt(n,r),h.setHex(p[(x+Math.floor(d.col))%p.length]),this.chunks.setColorAt(n,h),n++}}this.chunks.count=n,this.chunks.instanceMatrix.needsUpdate=!0,this.chunks.instanceColor&&(this.chunks.instanceColor.needsUpdate=!0);let u=this.dustList;for(let d=u.length-1;d>=0;d--){let p=u[d];if(p.life+=t,p.life>p.max){u.splice(d,1);continue}p.x+=p.vx*t,p.y+=p.vy*t,p.z+=p.vz*t,p.vy*=1-t*.8,p.vx*=1-t*.6,p.vz*=1-t*.6,p.size+=p.grow*t}for(let d=0;d<Er;d++){let p=u[d];if(p){this.dPos[d*3]=p.x,this.dPos[d*3+1]=p.y,this.dPos[d*3+2]=p.z,this.dSize[d]=p.size;let x=p.life/p.max;this.dAlpha[d]=p.a*Math.min(1,p.life*6)*(1-x)*(1-x),this.dCol[d*3]=p.col[0],this.dCol[d*3+1]=p.col[1],this.dCol[d*3+2]=p.col[2]}else this.dAlpha[d]=0,this.dSize[d]=0}let f=this.dust.geometry.attributes;f.position.needsUpdate=f.size.needsUpdate=f.alpha.needsUpdate=f.dcolor.needsUpdate=!0}inFlight(){let t=0;for(let e of this.packets)t+=e.vol;return t}},Ec=class{constructor(t,e,i,n){this.nx=t,this.nz=e,this.cell=i,this.h=new Float32Array(t*e),this.mat=Ht.DIRT,this.dirty=!0;let r=new Je(t*i,e*i,t+1,e+1);r.rotateX(-Math.PI/2),this.geo=r,this.mesh=new kt(r,n),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.visible=!1,this.material=n}volume(){let t=0;for(let e=0;e<this.h.length;e++)t+=this.h[e];return t*this.cell*this.cell}clear(){this.h.fill(0),this.dirty=!0}addAt(t,e,i,n=2){let r=this.nx,o=this.nz,a=this.cell,l=Z(Math.floor(t/a+r/2),0,r-1),c=Z(Math.floor(e/a+o/2),0,o-1),h=i/(a*a),u=[1,2,1,2,4,2,1,2,1],f=0;for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=l+p,m=c+d;x>=0&&m>=0&&x<r&&m<o&&(f+=u[(d+1)*3+p+1])}for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=l+p,m=c+d;x>=0&&m>=0&&x<r&&m<o&&(this.h[m*r+x]+=h*u[(d+1)*3+p+1]/f)}this.relax(3,.45*a*2),this.dirty=!0}relax(t,e){let i=this.nx,n=this.nz,r=this.h;for(let o=0;o<t;o++)for(let a=0;a<n;a++)for(let l=0;l<i;l++){let c=a*i+l,h=[l>0?c-1:-1,l<i-1?c+1:-1,a>0?c-i:-1,a<n-1?c+i:-1];for(let u of h){if(u<0)continue;let f=r[c]-r[u];if(f>e){let d=(f-e)*.22;r[c]-=d,r[u]+=d}}}}tip(t,e,i){i.length=0;let n=this.nx,r=this.nz,o=this.h,a=this.cell,l=Z((e-.2)/.45,0,1)*2.2*t;if(l<=0)return i;for(let c=0;c<n;c++){let h=c,u=Math.min(o[h],o[h]*l*2.2+8e-4*(l>0?1:0));u>1e-5&&(o[h]-=u,i.push({x:(c+.5-n/2)*a,vol:u*a*a}))}for(let c=1;c<r;c++)for(let h=0;h<n;h++){let u=c*n+h,f=o[u]*l;o[u]-=f,o[u-n]+=f}return this.relax(1,.12),this.dirty=!0,i}syncMesh(t=0){if(!this.dirty)return;this.dirty=!1;let e=this.nx,i=this.nz,n=this.h,r=this.geo.attributes.position,o=e+2,a=i+2,l=!1;for(let c=0;c<a;c++)for(let h=0;h<o;h++){let u=Z(h-1,0,e-1),f=Z(c-1,0,i-1),d=n[f*e+u];(h===0||c===0||h===o-1||c===a-1)&&(d*=.85),d>.01&&(l=!0),r.setY(c*o+h,t+Math.max(-.02,d-.02))}r.needsUpdate=!0,this.geo.computeVertexNormals(),this.mesh.visible=l}};function hs(s,t,e){let r=[],o=e.y||0,a=e.tag||"wall",l=e.frontSplit||2,c=e.backSplit||2,h=(f,d,p,x,m,g,y)=>{let _=p/d;for(let v=0;v<d;v++){let M=x+(v+.5)*_;r.push({kind:a,side:f,len:_,h:2.7,t:.24,openings:y(v,_),pos:[M,o,m],yaw:g,weight:+(_*.9).toFixed(1)})}};h("front",l,s,-s/2,t/2-.24/2,0,e.front),h("back",c,s,-s/2,-t/2+.24/2,Math.PI,e.back);let u=t-2*.24;for(let f of[-1,1])r.push({kind:a,side:f<0?"right":"left",len:u,h:2.7,t:.24,openings:e.side(f),pos:[f*(s/2-.24/2),o,0],yaw:f*Math.PI/2,weight:+(u*.9).toFixed(1)});for(let f of r)f.side==="back"&&(f.pos[0]=-f.pos[0]);return r}var Te=(s,t=1.4,e=1.3,i=.9)=>[s,t,e,i,"window"],Ar=(s,t=1,e=2.15)=>[s,t,e,0,"door"],Yu=(s,t=3,e=2.3)=>[s,t,e,0,"garage"];function Ac(s,t,e,i,n,r){return[{kind:"roof",side:"front",roof:"gable",W:s,D:t,rise:i,ov:n,pos:[0,e,t/4],yaw:0,weight:+(s*.5).toFixed(1),style:r},{kind:"roof",side:"back",roof:"gable",W:s,D:t,rise:i,ov:n,pos:[0,e,-t/4],yaw:Math.PI,weight:+(s*.5).toFixed(1),style:r}]}function hm(s,t,e,i,n){let r=[],o=s/i;for(let a=0;a<i;a++)r.push({kind:"roof",roof:"flat",side:"flat"+a,len:o,W:o,D:t+.4,pos:[-s/2+(a+.5)*o,e,0],yaw:0,weight:+(o*1.6).toFixed(1),style:n,last:a===i-1,first:a===0});return r}function um(s,t,e,i){let n=[],r=s/i;for(let o=0;o<i;o++)n.push({kind:"floor",roof:"flat",side:"floor"+o,len:r,W:r,D:t,pos:[-s/2+(o+.5)*r,e,0],yaw:0,weight:+(r*1.8).toFixed(1),style:"floor"});return n}var dm={bungalow:{title:"Bungalow",W:6.5,D:5.5,pitDepth:.25,digTarget:.8,concrete:6,spoilFactor:.45,wallMat:"plaster",roofMat:"roofRed",pay:9e3,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:hs(s,t,{frontSplit:1,backSplit:1,front:()=>[Ar(s*.3),Te(s*.72,1.3)],back:()=>[Te(s*.5)],side:()=>[Te(2.5,1.3)]})},{id:"roof",title:"Set the roof",elements:Ac(s,t,2.7,1.7,.45,"roofRed")}]}},garage:{title:"Garage",W:10,D:8,pitDepth:.25,digTarget:.85,concrete:8,spoilFactor:.4,wallMat:"plasterGrey",roofMat:"roofFlat",pay:10500,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:hs(s,t,{front:(i,n)=>i===0?[Yu(n*.5)]:[Yu(n*.5)],back:(i,n)=>[Te(n*.5,1.2,.8,1.4)],side:i=>i<0?[Ar(2),Te(5,1.2,.8,1.4)]:[Te(3.8,1.2,.8,1.4)]})},{id:"roof",title:"Set the roof slabs",elements:hm(s,t,2.7,2,"flat")}]}},house2:{title:"Two-storey house",W:9,D:8,pitDepth:.35,digTarget:.85,concrete:11,spoilFactor:.45,wallMat:"plasterWarm",roofMat:"roofGrey",pay:15e3,phases(){let s=this.W,t=this.D,e=hs(s,t,{frontSplit:1,backSplit:1,front:(n,r)=>[Te(r*.2),Ar(r*.5),Te(r*.8)],back:(n,r)=>[Te(r*.3,1.8),Te(r*.72)],side:()=>[Te(3.75,1.2)]}),i=hs(s,t,{frontSplit:1,backSplit:1,y:2.7+.22,tag:"wall2",front:(n,r)=>[Te(r*.2),Te(r*.5,1),Te(r*.8)],back:(n,r)=>[Te(r*.3),Te(r*.72)],side:()=>[Te(3.75,1)]});return[{id:"walls",title:"Set the ground-floor walls",elements:e},{id:"floor",title:"Set the floor slabs",elements:um(s,t,2.7,2)},{id:"walls2",title:"Set the upper walls",elements:i},{id:"roof",title:"Set the roof",elements:Ac(s,t,2*2.7+.22,2.3,.45,"roofGrey")}]}},cottage:{title:"Cottage",W:8,D:7,pitDepth:.4,digTarget:.85,concrete:10,wallMat:"plasterWarm",roofMat:"roofRed",pay:9500,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:hs(s,t,{front:(i,n)=>i===1?[Ar(n*.4)]:[Te(n*.5,1.6)],back:(i,n)=>[Te(n*.5)],side:()=>[Te(3.25,1.2)]})},{id:"roof",title:"Set the roof",elements:Ac(s,t,2.7,2.4,.4,"roofRed")}]}},workshop:{title:"Workshop",W:13,D:9,pitDepth:.4,concrete:16,spoilFactor:.45,wallMat:"plasterGrey",roofMat:"roofFlat",pay:16e3,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:hs(s,t,{front:(i,n)=>i===0?[Yu(n*.5,3.6,2.4)]:[Ar(n*.25),Te(n*.65,2.4)],back:(i,n)=>[Te(n*.3,2,.8,1.5),Te(n*.72,2,.8,1.5)],side:()=>[Te(2.5,1.6,.8,1.5),Te(6,1.6,.8,1.5)]})},{id:"roof",title:"Set the roof slabs",elements:hm(s,t,2.7,3,"flat")}]}},villa:{title:"Villa",W:11,D:9,pitDepth:.4,concrete:18,wallMat:"plaster",roofMat:"roofGrey",pay:22e3,phases(){let s=this.W,t=this.D,e=hs(s,t,{front:(n,r)=>n===0?[Te(r*.35,1.8),Ar(r*.8)]:[Te(r*.5,2.4)],back:(n,r)=>[Te(r*.5,2)],side:()=>[Te(2.4,1.2),Te(6,1.2)]}),i=hs(s,t,{y:2.7+.22,tag:"wall2",front:(n,r)=>[Te(r*.3,1.2),Te(r*.72,1.2)],back:(n,r)=>[Te(r*.5,1.6)],side:()=>[Te(4.25,1.4)]});return[{id:"walls",title:"Set the ground-floor walls",elements:e},{id:"floor",title:"Set the floor slabs",elements:um(s,t,2.7,2)},{id:"walls2",title:"Set the upper walls",elements:i},{id:"roof",title:"Set the roof",elements:Ac(s,t,2*2.7+.22,2.6,.5,"roofGrey")}]}}};function fm(s){let t=Ut();return t[s]||t.plaster}function _b(s,t){let e=Ut(),i=new ot,{len:n,h:r,t:o}=s,a=fm(t),l=(s.openings||[]).map(([u,f,d,p,x])=>({x0:u-f/2-n/2,x1:u+f/2-n/2,b:p,top:p+d,type:x,w:f,oh:d})).sort((u,f)=>u.x0-f.x0),c=-n/2,h=(u,f,d,p)=>{f-u<.01||p-d<.01||z(f-u,p-d,o,a,i,(u+f)/2,(d+p)/2,0)};for(let u of l)h(c,u.x0,0,r),h(u.x0,u.x1,0,u.b),h(u.x0,u.x1,u.top,r),c=u.x1;h(c,n/2,0,r),z(n+.01,.28,.03,e.concreteDark,i,0,.14,o/2+.012).castShadow=!1;for(let u of l){let f=(u.x0+u.x1)/2,d=(u.b+u.top)/2;if(u.type==="window"){let p=o/2-.05,x=.07;z(u.w,x,.1,e.frameWhite,i,f,u.b+x/2,p),z(u.w,x,.1,e.frameWhite,i,f,u.top-x/2,p),z(x,u.oh,.1,e.frameWhite,i,u.x0+x/2,d,p),z(x,u.oh,.1,e.frameWhite,i,u.x1-x/2,d,p),u.w>1.3&&z(x*.8,u.oh,.08,e.frameWhite,i,f,d,p),z(u.w-.1,u.oh-.1,.03,e.windowGlass,i,f,d,p-.01).castShadow=!1,z(u.w+.12,.05,.16,e.concrete,i,f,u.b-.03,o/2+.03)}else if(u.type==="door")z(u.w,u.oh,.06,e.door,i,f,u.oh/2,o/2-.08),z(.06,u.oh,.12,e.frameWhite,i,u.x0,u.oh/2,o/2-.06),z(.06,u.oh,.12,e.frameWhite,i,u.x1,u.oh/2,o/2-.06),z(.12,.03,.05,e.steel,i,u.x1-.18,1,o/2-.02),z(.3,.35,.05,e.windowGlass,i,f,u.oh-.45,o/2-.045);else if(u.type==="garage"){let p=new $t({color:14211804,roughness:.5,metalness:.3});z(u.w,u.oh,.05,p,i,f,u.oh/2,o/2-.08);for(let x=1;x<5;x++)z(u.w,.03,.06,e.paintGrey,i,f,u.oh*x/5,o/2-.05).castShadow=!1}}for(let u of[-.25,.25])z(.08,.14,.08,e.steelDark,i,u*n,r+.07,0);return ue(i),{group:i,lift:new A(0,r+.15,0),feet:[[-n/2+.15,0],[n/2-.15,0],[0,0]],half:[n/2,o/2],top:r,rigging:[[-.25*n,r+.14,0],[.25*n,r+.14,0]]}}function bb(s,t){let e=Ut(),i=new ot,{W:n,D:r,rise:o,ov:a}=s,l=e[s.style]||e.roofRed,c=fm(t),h=r/2,u=Math.atan2(o,h),f=Math.hypot(h+a,a*o/h+o),d=z(n+.7,.18,f,l,i,0,0,0),p=-r/4,x=o+.1,m=r/4+a,g=-(a*o)/h+.1;d.position.set(0,(x+g)/2,(p+m)/2),d.rotation.x=u;let y=z(n+.6,.04,f-.1,e.woodDark,i,0,0,0);y.position.copy(d.position).add(new A(0,-.11/Math.cos(u),0)),y.rotation.x=u;let _=new Yi;_.moveTo(-r/4,0),_.lineTo(r/4,0),_.lineTo(-r/4,o),_.closePath();let v=new cn(_,{depth:.24,bevelEnabled:!1});v.rotateY(-Math.PI/2);for(let w of[-1,1]){let b=oe(v,c,i,w*(n/2-.24/2)+.24/2,0,0);b.position.x=w>0?n/2:-n/2+.24}if(s.side==="front"){let w=z(n+.75,.16,.32,e.roofGrey,i,0,o+.2,-r/4);w.rotation.x=Math.PI/4}let M=new kt(new Ce(.07,.07,n+.7,8,1,!0,0,Math.PI),e.paintGrey);M.rotation.z=Math.PI/2,M.rotation.x=Math.PI,M.position.set(0,g-.05,m+.06),i.add(M);for(let w of[-.3,.3])z(.08,.12,.08,e.steelDark,i,w*n,(x+g)/2+.16,(p+m)/2);return ue(i),{group:i,lift:new A(0,(x+g)/2+.3,(p+m)/2),feet:[[-n/2+.2,-r/4+.2],[n/2-.2,-r/4+.2],[-n/2+.2,r/4-.2],[n/2-.2,r/4-.2]],half:[n/2,r/4],top:o,rigging:[[-.3*n,(x+g)/2+.2,(p+m)/2],[.3*n,(x+g)/2+.2,(p+m)/2]]}}function Mb(s){let t=Ut(),e=new ot,i=s.kind==="floor",n=i?.22:.26,r=s.W,o=s.D;if(z(r-.02,n,o,i?t.concrete:t.concreteDark,e,0,n/2,0),!i){z(r-.02,.04,o,t.roofFlat,e,0,n+.02,0).castShadow=!1;for(let c of[-1,1])z(r,.3,.16,t.concreteDark,e,0,n+.15,c*(o/2-.08));s.first&&z(.16,.3,o,t.concreteDark,e,r/2-.08,n+.15,0),s.last&&z(.16,.3,o,t.concreteDark,e,-r/2+.08,n+.15,0)}for(let[c,h]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])z(.08,.12,.08,t.steelDark,e,c*r,n+.06,h*o);ue(e);let a=r/2-.3,l=o/2-.3;return{group:e,lift:new A(0,n+.15,0),feet:[[-a,-l],[a,-l],[-a,l],[a,l]],half:[r/2,o/2],top:n,rigging:[[-.3*r,n+.12,-.3*o],[.3*r,n+.12,-.3*o],[-.3*r,n+.12,.3*o],[.3*r,n+.12,.3*o]]}}function pm(s,t){return s.kind==="wall"||s.kind==="wall2"?_b(s,t.wallMat):s.roof==="gable"?bb(s,t.wallMat):Mb(s)}var Cc=class{constructor(t,e,i){this.game=t,this.def=e,this.index=i,this.id=e.id,this.design=dm[e.design],this.state="locked",this.phaseIndex=-1,this.phases=this.design.phases();let n=t.world.terrain;this.lotLevel=n.h0[n.idx(Math.round(n.gi(e.x)),Math.round(n.gi(e.z)))],this.pitDepth=this.design.pitDepth,this.slabTop=this.lotLevel+.15,this.yaw=e.yaw,this.cos=Math.cos(e.yaw),this.sin=Math.sin(e.yaw);let r=Math.abs(this.sin)>.7,o=this.design.W,a=this.design.D;this.pit={hx:(r?a:o)/2,hz:(r?o:a)/2},this.lot=Wn(e),this.pitVolume=o*a*this.pitDepth,this.spoilTarget=Math.round(this.pitVolume*(this.design.spoilFactor||.5)),this.digTarget=this.design.digTarget||.9,this.spoil=0,this.dug=0,this.poured=0,this.pourTarget=this.design.concrete,this.wasted=0,this.group=new ot,t.scene.add(this.group),this.elements=[],this.placedSupports=[],this.cureTimer=0,this.finishTimer=0,this._tmp=new A}toWorld(t,e){return{x:this.def.x+t*this.cos+e*this.sin,z:this.def.z-t*this.sin+e*this.cos}}toLocal(t,e){let i=t-this.def.x,n=e-this.def.z;return{x:i*this.cos-n*this.sin,z:i*this.sin+n*this.cos}}inPit(t,e,i=0){return Math.abs(t-this.def.x)<=this.pit.hx+i&&Math.abs(e-this.def.z)<=this.pit.hz+i}inLot(t,e,i=0){return Math.abs(t-this.def.x)<=this.lot.hx+i&&Math.abs(e-this.def.z)<=this.lot.hz+i}measurePit(){let t=this.game.world.terrain,e=0,i=0,n=this.pitDepth;return t.forRect(this.def.x-this.pit.hx,this.def.z-this.pit.hz,this.def.x+this.pit.hx,this.def.z+this.pit.hz,r=>{e+=Z((t.h0[r]-t.h[r])/n,0,1),i++}),this.dug=Math.max(i?e/i:0,Math.min(1,(this.dugVol||0)/this.pitVolume)),this.dug}setOverlay(t){let e=this.game.world.terrainMaterial.userData;t?(e.uPit.value.set(this.def.x-this.pit.hx,this.def.z-this.pit.hz,this.def.x+this.pit.hx,this.def.z+this.pit.hz),e.uPitY.value=this.lotLevel-this.pitDepth,e.uPitOn.value=1):e.uPitOn.value=0}startDig(){this.state="dig",this.setOverlay(!0),this.buildStringLines()}buildStringLines(){let t=Ut(),e=this.game.world.terrain,i=new ot,n=1.6,r=this.pit.hx,o=this.pit.hz,a=this.def.x,l=this.def.z,c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[d,p]of c)for(let x of["x","z"]){let m=Zp(),g=a+d*(r+(x==="x"?0:n)),y=l+p*(o+(x==="z"?0:n));m.position.set(g,e.h0[e.idx(Math.round(e.gi(g)),Math.round(e.gi(y)))],y),m.rotation.y=x==="x"?0:Math.PI/2,i.add(m)}let h=new Oe({color:16732064}),u=this.lotLevel+.86,f=(d,p,x,m)=>{let g=Math.hypot(x-d,m-p),y=new kt(new _e(.018,.018,g),h);y.position.set((d+x)/2,u,(p+m)/2),y.rotation.y=Math.atan2(x-d,m-p),i.add(y)};f(a-r-n,l-o,a+r+n,l-o),f(a-r-n,l+o,a+r+n,l+o),f(a-r,l-o-n,a-r,l+o+n),f(a+r,l-o-n,a+r,l+o+n),ue(i),this.group.add(i),this.strings=i}startPour(){this.state="pour",this.setOverlay(!1),this.strings&&(this.group.remove(this.strings),this.strings=null);let t=this.game.world.terrain,e=this.lotLevel-this.pitDepth,i=this.def.x-this.pit.hx,n=this.def.x+this.pit.hx,r=this.def.z-this.pit.hz,o=this.def.z+this.pit.hz;t.levelRect(i-.01,r-.01,n+.01,o+.01,y=>{t.h[y]=e,t.mat[y]=Ht.GRAVEL});let a=this.lot.hx+2,l=this.lot.hz+2;t.levelRect(this.def.x-a,this.def.z-l,this.def.x+a,this.def.z+l,(y,_,v)=>{this.inPit(_,v,.3)||t.h[y]>t.h0[y]+.04&&(t.h[y]=t.h0[y],t.mat[y]=t.mat0[y])}),this.floorY=e;let c=Ut(),h=new ot,u=this.pit.hx,f=this.pit.hz,d=this.slabTop-e+.12,p=(y,_,v,M)=>z(y,d,_,c.plywood,h,v,e+d/2,M);p(u*2+.1,.05,this.def.x,this.def.z-f-.025),p(u*2+.1,.05,this.def.x,this.def.z+f+.025),p(.05,f*2,this.def.x-u-.025,this.def.z),p(.05,f*2,this.def.x+u+.025,this.def.z);for(let y=-u;y<=u+.01;y+=1.5)for(let _ of[-1,1])z(.06,d+.2,.06,c.wood,h,this.def.x+y,e+(d+.2)/2,this.def.z+_*(f+.09));let x=new ot,m=e+(this.slabTop-e)*.55;for(let y=-u+.25;y<u;y+=.4)z(.025,.025,f*2-.2,c.rebar,x,this.def.x+y,m,this.def.z).castShadow=!1;for(let y=-f+.25;y<f;y+=.4)z(u*2-.2,.025,.025,c.rebar,x,this.def.x,m+.03,this.def.z+y).castShadow=!1;ue(x),h.add(x),ue(h),this.group.add(h),this.formwork=h;let g=new _e(u*2-.02,1,f*2-.02);g.translate(0,.5,0),this.concrete=oe(g,c.concreteWet,this.group,this.def.x,e,this.def.z),this.concrete.scale.y=.001,this.concrete.visible=!1,this.game.dirt.receivers.add(this)}catchPacket(t){if(this.state!=="pour"||t.mat!=="concrete"||!this.inPit(t.x,t.z,-.05))return!1;let e=this.concreteSurface();return t.y>e+.2?!1:(this.poured+=t.vol,this.game.onPoured?.(this,t.vol),Math.random()<.3&&this.game.dirt.puff(t.x,e,t.z,1,.9,[.62,.62,.6],.25,.2),!0)}concreteSurface(){let t=Z(this.poured/this.pourTarget,0,1);return this.floorY+(this.slabTop-this.floorY)*t}updatePour(t){let e=Z(this.poured/this.pourTarget,0,1);this.concrete&&(this.concrete.visible=e>.002,this.concrete.scale.y=Math.max(.001,(this.slabTop-this.floorY)*e))}startCure(){this.state="cure",this.cureTimer=0,this.game.dirt.receivers.delete(this)}finishSlab(){let t=Ut();this.formwork&&(this.group.remove(this.formwork),this.formwork=null),this.concrete&&(this.concrete.material=t.concrete);let e=this.game.world.terrain,i=this.def.x-this.pit.hx,n=this.def.x+this.pit.hx,r=this.def.z-this.pit.hz,o=this.def.z+this.pit.hz;e.levelRect(i+.01,r+.01,n-.01,o-.01,a=>{e.h[a]=this.slabTop-.02,e.floor[a]=this.slabTop-.02,e.hard[a]=1,e.mat[a]=Ht.BASE}),e.levelRect(i-1.5,r-1.5,n+1.5,o+1.5,(a,l,c)=>{this.inPit(l,c,-.02)||e.h[a]<e.h0[a]-.05&&(e.h[a]=e.h0[a])}),this.slabSupport={x:this.def.x,z:this.def.z,hx:this.pit.hx,hz:this.pit.hz,yaw:0,top:this.slabTop}}startElements(t){this.phaseIndex=t;let e=this.phases[t];this.state=e.id;let i=this.design.W,n=e.elements.length,r=Ue(this.index*31+t),o=Ut();this.laydown&&this.group.remove(this.laydown);let a=new ot;this.group.add(a),this.laydown=a;let l=-(i/2+1),c=-(this.def.lotW/2-.4),h=e.elements.filter(x=>x.kind==="wall"||x.kind==="wall2").length,u=Math.min(.85,(l-c-.5)/Math.max(1,h-1)),f=0,d=0;e.elements.forEach((x,m)=>{let g=pm(x,this.design),y={e:x,built:g,state:"laydown",obj:g.group,yaw:0,pos:new A,placedPos:null},_=this.toWorld(x.pos[0],x.pos[2]);y.slot={x:_.x,z:_.z,y:this.slabTop+x.pos[1],yaw:this.yaw+x.yaw};let v=x.kind==="roof"||x.kind==="floor",M;if(v&&x.roof==="gable"){let C=d%2?1:-1;M=this.toWorld(C*((l+c)/-2+.3),0),y.stack=0,d++}else v?(M=this.toWorld((l+c)/2-.3,d%2*.25-.12),y.stack=d++):(M=this.toWorld(l-.35-f*u,0),f++);let b=this.game.world.terrain.heightAt(M.x,M.z);if(y.pos.set(M.x,b+.16+(v?y.stack*.45+.3:0),M.z),y.yaw=this.yaw+Math.PI/2+(r()-.5)*.02,y.obj.position.copy(y.pos),y.obj.rotation.y=y.yaw,this.group.add(y.obj),!v||y.stack===0)for(let C of[-1,1]){let R=v?.45:.15,L=z(v?2.4:.6,R,.16,o.wood,a,0,0,0),F=v?(x.W||3)*.3:(x.len||3)*.3;L.position.set(y.pos.x+Math.cos(y.yaw)*C*F,b+R/2,y.pos.z-Math.sin(y.yaw)*C*F),L.rotation.y=y.yaw}let S=y.obj.clone(!0);S.traverse(C=>{C.isMesh&&(C.material=o.ghost,C.castShadow=!1,C.receiveShadow=!1)}),S.position.set(y.slot.x,y.slot.y,y.slot.z),S.rotation.y=y.slot.yaw,S.visible=!1,this.group.add(S),y.ghost=S,this.elements.push(y),this.addCollider(y)});let p=this.toWorld((l+c)/2,0);this.laydownCentre=p,this.game.dirt.puff(p.x,this.lotLevel+.3,p.z,8,2.5,[.6,.55,.48],.4,.5)}activeElements(){let t=this.phases[this.phaseIndex];return t?this.elements.filter(e=>t.elements.includes(e.e)):[]}remaining(){return this.activeElements().filter(t=>t.state!=="placed").length}supportAt(t,e,i=null){let r=this.game.world.terrain.heightAt(t,e);for(let o of this.placedSupports){if(o.el===i)continue;let a=t-o.x,l=e-o.z,c=Math.cos(o.yaw),h=Math.sin(o.yaw),u=a*c-l*h,f=a*h+l*c;Math.abs(u)<=o.hx&&Math.abs(f)<=o.hz&&o.top>r&&(r=o.top)}return r}checkSlot(t){let e=t.slot,i=Math.hypot(t.pos.x-e.x,t.pos.z-e.z),n=Math.abs(Gn(t.yaw,e.yaw));(t.e.kind==="floor"||t.e.roof==="flat")&&(n=Math.min(n,Math.abs(Math.PI-n)));let r=Math.abs(t.pos.y-e.y);return{dist:i,dyaw:n,dy:r,ok:i<.7&&n<.22&&r<.45,perfect:i<.22&&n<.07}}addCollider(t){if(t.e.kind!=="wall"&&t.e.kind!=="wall2")return;this.removeCollider(t);let e=t.built;t.collider={box:!0,x:t.pos.x,z:t.pos.z,hx:e.half[0],hz:e.half[1]+.04,yaw:t.yaw,top:t.pos.y+e.top},this.game.world.colliders.push(t.collider)}removeCollider(t){if(!t.collider)return;let e=this.game.world.colliders,i=e.indexOf(t.collider);i>=0&&e.splice(i,1),t.collider=null}place(t,e){t.state="placed",t.pos.set(t.slot.x,t.slot.y,t.slot.z),t.yaw=t.slot.yaw,t.obj.position.copy(t.pos),t.obj.rotation.y=t.yaw,t.ghost.visible=!1,t.perfect=e;let i=t.built;this.placedSupports.push({el:t,x:t.slot.x,z:t.slot.z,hx:i.half[0],hz:i.half[1],yaw:t.slot.yaw,top:t.slot.y+i.top}),this.addCollider(t)}startFinish(){this.state="finish",this.finishTimer=0,this.finishSteps=0,this.laydown&&(this.group.remove(this.laydown),this.laydown=null)}updateFinish(t){this.finishTimer+=t;let e=this.game.world.terrain;return this.finishSteps===0&&this.finishTimer>.5&&(this.finishSteps=1,e.levelRect(this.def.x-this.lot.hx,this.def.z-this.lot.hz,this.def.x+this.lot.hx,this.def.z+this.lot.hz,(i,n,r)=>{this.inPit(n,r,.02)||(e.h[i]=e.h0[i],e.mat[i]=Ht.GRASS)}),this.addGarden(),this.game.dirt.puff(this.def.x,this.slabTop+1,this.def.z,14,3.5,[.85,.85,.8],.35,.8)),this.finishTimer>2.2}addGarden(){let t=Ut(),e=new ot,i=Ue(this.index*7+3),n=this.game.world.terrain,r=this.design.D;for(let l=r/2+.4;l<this.def.lotD/2+.3;l+=.62){let c=this.toWorld(0,l),h=z(1.1,.06,.55,t.concrete,e,c.x,n.heightAt(c.x,c.z)+.03,c.z);h.rotation.y=this.yaw}let o=t.leafDark;for(let l=0;l<14;l++){let c=i()<.5?-1:1,h=(i()-.5)*(this.design.D+4),u=c*(this.design.W/2+1.5+i()*2),f=this.toWorld(u,h),d=.5+i()*.5,p=oe(new zn(d,1),i()<.5?t.leaf:o,e,f.x,n.heightAt(f.x,f.z)+d*.6,f.z);p.scale.y=.8}let a=this.toWorld(1.2,this.design.D/2+4.5);z(.08,1,.08,t.steelDark,e,a.x,n.heightAt(a.x,a.z)+.5,a.z),z(.25,.22,.4,t.paintRed,e,a.x,n.heightAt(a.x,a.z)+1.05,a.z).rotation.y=this.yaw,ue(e),this.group.add(e),this.garden=e}serialize(){return{st:this.state,ph:this.state==="delivery"?this.pendingPhase:this.phaseIndex,sp:+this.spoil.toFixed(2),dv:+(this.dugVol||0).toFixed(2),po:+this.poured.toFixed(2),el:this.elements.map(t=>t.state==="placed"?1:0),pf:this.elements.map(t=>t.perfect?1:0)}}};var Bo={spoilPerM3:45,pitDone:1500,slabDone:1800,element:300,perfect:200},Pc=class{constructor(t){this.game=t,this.plots=dn.map((e,i)=>new Cc(t,e,i)),this.current=0,this.money=0,this.earned=0,this.stats={dug:0,hauled:0,poured:0,lifted:0,perfect:0,built:0},this.cycle=0,this.notifiedWaste=!1,this._measureT=0}get plot(){return this.plots[this.current]||null}start(){let t=this.plot;t&&t.state==="locked"&&t.startDig()}plotNear(t,e){for(let i of this.plots)if(i.inLot(t,e,6))return i;return null}inSpoilYard(t,e,i=0){let n=Ge.spoil;return Math.abs(t-n.x)<n.w/2+i&&Math.abs(e-n.z)<n.d/2+i}onDeposit(t,e,i){if(this.inSpoilYard(t,e,4)){let n=this.plot;n&&n.state==="dig"&&(n.spoil+=i),this.stats.hauled+=i,this._spoilPay=(this._spoilPay||0)+i*Bo.spoilPerM3,this._spoilVol=(this._spoilVol||0)+i,this._spoilT=.6,this._spoilPos={x:t,y:this.game.world.terrain.heightAt(t,e),z:e}}}onDug(t,e){this.stats.dug+=t;let i=this.plot;i&&i.state==="dig"&&e&&i.inPit(e.x,e.z,.6)&&(i.dugVol=(i.dugVol||0)+t)}onPoured(t,e){this.stats.poured+=e}onConcreteWasted(t){!this.notifiedWaste&&t>0&&(this.notifiedWaste=!0,this.game.hint("Concrete is landing outside the formwork - aim the chute with Q / E."))}pickupCandidate(t){let e=null,i=3;for(let n of this.plots)for(let r of n.elements){if(r.state!=="laydown"&&r.state!=="free"||n.phases[n.phaseIndex]&&!n.phases[n.phaseIndex].elements.includes(r.e))continue;let o=Math.cos(r.yaw),a=Math.sin(r.yaw),l=r.built.lift,c=r.pos.x+l.x*o+l.z*a,h=r.pos.y+l.y,u=r.pos.z-l.x*a+l.z*o,f=Math.hypot(t.x-c,t.z-u),d=t.y-h;if(d<-.6||d>3.2||f>1.6)continue;let p=Math.hypot(f,d*.6);p<i&&(i=p,e=r,r.plot=n)}return e}onHook(t){let e=t.plot;if(e&&e.removeCollider(t),e)for(let i of e.elements)i!==t&&i.ghost&&i.state!=="placed"&&(i.ghost.visible=!1);t.ghost&&(t.ghost.visible=!0),this.game.audio?.play("uiTick",{volume:.5})}onRelease(t){let e=t.plot;if(!e){t.state="free";return}let i=e.checkSlot(t);if(i.ok){e.place(t,i.perfect),this.stats.lifted++;let n=Bo.element;i.perfect&&(n+=Bo.perfect,this.stats.perfect++),this.pay(n,i.perfect?"Perfect fit!":"Element set",t.pos),this.game.audio?.play(i.perfect?"perfect":"placed",{volume:.8}),this.game.audio?.play("panelDown",{pos:t.pos,volume:.9}),this.game.rig.shake=.3}else t.state="free",e.addCollider(t),t.ghost&&(t.ghost.visible=!1),i.dist<2.5&&this.game.hint(i.dyaw>.22?"Not quite - turn the load with Q / E to match the blue outline.":"Not quite - line it up with the blue outline.")}payMultiplier(){return 1+.25*(this.cycle||0)}pay(t,e,i=null){t=Math.round(t*this.payMultiplier()),this.money+=t,this.earned+=t,this.game.hud?.toast("+"+we(t),e,"money"),i&&this.game.hud?.floatMoney(t,i),t>=250&&this.game.hud?.coinBurst(t),this.game.audio?.play("cash",{volume:.6}),this.game.save?.mark()}update(t){let e=this.plot;if(this._spoilT>0&&(this._spoilT-=t,this._spoilT<=0&&this._spoilPay>0&&(this.pay(this._spoilPay,(this._spoilVol||0).toFixed(1)+" m\xB3 of spoil delivered",this._spoilPos),this._spoilPay=0,this._spoilVol=0)),!!e)switch(e.state){case"dig":{this._measureT-=t,this._measureT<=0&&(this._measureT=.25,e.measurePit()),e.dug>=e.digTarget&&e.spoil>=e.spoilTarget-.05&&(this.stats.pits=(this.stats.pits||0)+1,this.pay(Bo.pitDone,"Foundation pit finished"),e.startPour(),this.game.hud?.banner("Pit done!","The crew levelled the floor, cleared the heaps and set up the formwork. Bring concrete from the plant."),this.game.audio?.play("stageDone",{volume:.8}),this.game.save?.mark(!0));break}case"pour":e.updatePour(t),e.poured>=e.pourTarget&&(e.startCure(),this.game.audio?.play("stageDone",{volume:.8}));break;case"cure":e.cureTimer+=t,e.updatePour(t),e.cureTimer>2.5&&(e.finishSlab(),this.pay(Bo.slabDone,"Slab poured"),this.requestDelivery(e,0),this.game.save?.mark(!0));break;case"delivery":break;case"finish":e.updateFinish(t)&&this.completePlot(e);break;case"done":case"locked":break;default:e.remaining()===0&&(e.phaseIndex+1<e.phases.length?(this.requestDelivery(e,e.phaseIndex+1),this.game.audio?.play("stageDone",{volume:.8})):(e.startFinish(),this.game.audio?.play("stageDone",{volume:.8})),this.game.save?.mark(!0))}}requestDelivery(t,e){t.state="delivery",t.pendingPhase=e;let i=t.phases[e].title.toLowerCase().replace("set the ","");this.game.hud?.banner("Delivery on its way","The supplier is bringing the "+i+".",3.5);let n=()=>{t.startElements(e),this.game.hud?.banner("Delivery!","The "+i+" have arrived. Set them with the crane."),this.game.save?.mark(!0)};this.game.delivery?this.game.delivery.dispatch(t,n):n()}completePlot(t){t.state="done",this.stats.built++;let e=t.design.pay;this.pay(e,t.def.name+" handed over"),this.game.meta?.onHouseBuilt(Math.round(e*this.payMultiplier())),this.game.onPlotComplete?.(t,e),this.current++,this.current>=this.plots.length?this.current=this.plots.length:this.plot.startDig(),this.game.save?.mark(!0)}objectives(){let t=this.plot;if(!t)return{title:"Valley complete!",sub:"Every plot is built. Thanks for the hard work!",items:[]};let e=[],i="Plot "+t.id+" \xB7 "+t.def.name,n="";switch(t.state){case"dig":n="Dig the foundation pit and haul the spoil away",e.push({text:"Dig the pit (orange area)",progress:Z(t.dug/t.digTarget,0,1),label:Math.round(Z(t.dug/t.digTarget,0,1)*100)+"%"}),e.push({text:"Haul spoil to the Spoil Yard",progress:Z(t.spoil/t.spoilTarget,0,1),label:t.spoil.toFixed(1)+" / "+t.spoilTarget+" m\xB3"});break;case"pour":n="Load concrete at the plant and pour the slab",e.push({text:"Pour the slab",progress:Z(t.poured/t.pourTarget,0,1),label:t.poured.toFixed(1)+" / "+t.pourTarget+" m\xB3"});break;case"delivery":n="The prefab elements are on their way\u2026",e.push({text:"Delivery truck",progress:this.game.delivery?this.game.delivery.progress():1,label:""});break;case"cure":n="The slab is curing\u2026",e.push({text:"Curing",progress:Z(t.cureTimer/2.5,0,1),label:""});break;case"finish":n="The finishing crew is at work\u2026",e.push({text:"Finishing",progress:Z(t.finishTimer/2.2,0,1),label:""});break;default:{let r=t.phases[t.phaseIndex];if(r){n=r.title+" with the crane";let o=t.activeElements(),a=o.filter(l=>l.state==="placed").length;e.push({text:r.title,progress:a/o.length,label:a+" / "+o.length})}}}return{title:i,sub:n,items:e}}waypoint(){let t=this.plot,e=this.game;if(!t)return null;let i=e.active;if(t.state==="dig")return i&&i.type==="truck"&&i.heap.volume()>Math.max(1,Math.min(4,t.spoilTarget-t.spoil-.3))?{x:Ge.spoil.x,z:Ge.spoil.z,label:"Spoil Yard"}:{x:t.def.x,z:t.def.z,label:"Pit"};if(t.state==="pour")return i&&i.type==="mixer"&&i.load<.5?{x:50,z:44,label:"Concrete Plant"}:{x:t.def.x,z:t.def.z,label:"Formwork"};if(t.state==="cure"||t.state==="finish")return null;if(t.state==="delivery"){let r=this.game.delivery;return r&&r.root.visible?{x:r.pos.x,z:r.pos.z,label:"Delivery"}:null}if(!i||i.type!=="crane")return{x:t.def.x,z:t.def.z,label:t.def.name};if(i.load)return{x:i.load.slot.x,z:i.load.slot.z,y:i.load.slot.y,label:"Target"};let n=t.activeElements().find(r=>r.state!=="placed");return n?{x:n.pos.x,z:n.pos.z,y:n.pos.y+n.built.lift.y,label:"Next element"}:null}serialize(){return{cur:this.current,money:this.money,earned:this.earned,stats:this.stats,cycle:this.cycle,plots:this.plots.map(t=>t.serialize())}}restore(t){t&&(this.money=t.money||0,this.earned=t.earned||0,this.stats=Object.assign(this.stats,t.stats||{}),this.current=t.cur||0,this.cycle=t.cycle||0,(t.plots||[]).forEach((e,i)=>{let n=this.plots[i];if(!n||!e)return;n.spoil=e.sp||0,n.dugVol=e.dv||0,n.poured=e.po||0;let r=e.st;r==="done"?this.fastForward(n,e,!0):r==="dig"?n.startDig():r==="pour"||r==="cure"?(n.startPour(),n.updatePour(0)):r&&r!=="locked"&&this.fastForward(n,e,!1)}))}fastForward(t,e,i){let n=t.spoil;t.startPour(),t.poured=t.pourTarget,t.updatePour(0),t.finishSlab(),t.spoil=n;let r=i?t.phases.length:Math.max(0,e.ph),o=e.el||[],a=0;for(let l=0;l<=Math.min(r,t.phases.length-1);l++){t.startElements(l);for(let c of t.activeElements())(i||l<r||o[a])&&t.place(c,!!(e.pf&&e.pf[a])),a++;if(l===r&&!i)break}i&&(t.startFinish(),t.finishTimer=.6,t.updateFinish(0),t.state="done")}};var fe=(s,t="0 0 24 24")=>`<svg viewBox="${t}" aria-hidden="true">${s}</svg>`,ee='fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"',Yt={up:fe('<path d="M12 6l6.5 9h-13z" fill="currentColor"/>'),down:fe('<path d="M12 18l6.5-9h-13z" fill="currentColor"/>'),left:fe('<path d="M6 12l9-6.5v13z" fill="currentColor"/>'),right:fe('<path d="M18 12l-9-6.5v13z" fill="currentColor"/>'),mouse:fe(`<rect x="5" y="2.5" width="14" height="19" rx="7" ${ee}/><path d="M12 2.5v7" ${ee}/><path class="m-l" d="M6.2 9.2V9a5.8 5.8 0 0 1 4.9-5.7v5.9z" fill="currentColor"/>`),wheel:fe(`<rect x="5" y="2.5" width="14" height="19" rx="7" ${ee}/><rect class="m-w" x="10.6" y="5.5" width="2.8" height="5" rx="1.4" fill="currentColor"/>`),enter:fe(`<path d="M10 4h8a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-8" ${ee}/><path d="M3 12h10M9.5 8.5L13 12l-3.5 3.5" ${ee}/>`),exit:fe(`<path d="M14 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h8" ${ee}/><path d="M10 12h11M17.5 8.5L21 12l-3.5 3.5" ${ee}/>`),camera:fe(`<path d="M4 7.5h3l1.8-2.5h6.4L17 7.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1z" ${ee}/><circle cx="12" cy="13" r="3.4" ${ee}/>`),hook:fe(`<path d="M12 2.5V10" ${ee}/><path d="M12 10a4.6 4.6 0 1 1-4.6 4.6" ${ee}/><path d="M7.4 14.6l-1.9-1.4" ${ee}/><rect x="9" y="2" width="6" height="3" rx="1" fill="currentColor"/>`),brake:fe(`<circle cx="12" cy="12" r="6.5" ${ee}/><path d="M5 6.5a9 9 0 0 0 0 11M19 6.5a9 9 0 0 1 0 11" ${ee}/><path d="M12 8.6v4.2" ${ee}/><circle cx="12" cy="15.6" r="1.2" fill="currentColor"/>`),jump:fe(`<path d="M6 14l6-6 6 6M6 20l6-6 6 6" ${ee}/>`),dig:fe(`<path d="M3 20h18" ${ee}/><path d="M5 9l6-5 5 3-2 2.5-3.5-2L8 11z" fill="currentColor"/><path d="M14 9.5l4 7.5-6 .5z" fill="currentColor"/>`),drive:fe(`<circle cx="12" cy="12" r="8.5" ${ee}/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M3.8 10.5c3 .9 5.6.9 8.2.9s5.2 0 8.2-.9M12 14.2v6" ${ee}/>`),setup:fe(`<path d="M7 10h10v5H7z" fill="currentColor"/><path d="M7 13L3 18M17 13l4 5M2 19h4M18 19h4" ${ee}/><path d="M12 10V4l7 2" ${ee}/>`),stow:fe(`<path d="M4 16h16M6 16l2-5h8l2 5" ${ee}/><path d="M12 11V5M9 8l3-3 3 3" ${ee}/>`),rotL:fe(`<path d="M19 12a7 7 0 1 1-2.05-4.95" ${ee}/><path d="M19.5 3.5v4.5H15" ${ee}/>`,"0 0 24 24").replace("<svg",'<svg style="transform:scaleX(-1)"'),rotR:fe(`<path d="M19 12a7 7 0 1 1-2.05-4.95" ${ee}/><path d="M19.5 3.5v4.5H15" ${ee}/>`),horn:fe(`<path d="M4 10v4h3l6 4V6L7 10z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" ${ee}/>`),pour:fe('<path d="M5 5h9l-3 5H8z" fill="currentColor"/><path d="M11 10c1 3 4 4.5 4 7.5a3 3 0 0 1-6 0c0-2 1.5-3.5 2-7.5z" fill="currentColor" opacity=".75"/>'),tip:fe(`<path d="M3 17h18" ${ee}/><path d="M5 15l11-7 2.5 4-11 5z" fill="currentColor"/><circle cx="7" cy="18.5" r="1.6" fill="currentColor"/><circle cx="17" cy="18.5" r="1.6" fill="currentColor"/>`),sound:fe(`<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" ${ee}/>`),mute:fe(`<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" ${ee}/>`),wrench:fe(`<path d="M14.5 4.5a4.5 4.5 0 0 0-4.2 6.1L4 16.9 7.1 20l6.3-6.3a4.5 4.5 0 0 0 6.1-4.2l-2.8 2.1-2.6-.6-.6-2.6z" ${ee}/>`),help:fe(`<circle cx="12" cy="12" r="9" ${ee}/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.8-2.4 2.1-2.4 3.7" ${ee}/><circle cx="12" cy="17" r="1.2" fill="currentColor"/>`),pause:fe('<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/>'),check:fe(`<path d="M5 12.5l4.5 4.5L19 7.5" ${ee} stroke-width="3"/>`),close:fe(`<path d="M6 6l12 12M18 6L6 18" ${ee}/>`),run:fe(`<circle cx="14.5" cy="4.5" r="2" fill="currentColor"/><path d="M8 21l3-6 3 2.5V21M10.5 10.5l2.5-2 3 3 3 .5M5 12l4-3.5 2.5 2" ${ee}/>`),look:fe(`<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" ${ee}/><circle cx="12" cy="12" r="3" fill="currentColor"/>`),truck:fe('<path d="M2 7h12v9H2zM14 10h4l3 3.5V16h-7z" fill="currentColor"/><circle cx="6" cy="17.5" r="2" fill="currentColor"/><circle cx="17" cy="17.5" r="2" fill="currentColor"/>'),target:fe(`<circle cx="12" cy="12" r="8" ${ee}/><circle cx="12" cy="12" r="3" fill="currentColor"/>`),star:fe('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor"/>'),calendar:fe(`<rect x="3.5" y="5" width="17" height="15.5" rx="2" ${ee}/><path d="M3.5 10h17M8 3v4M16 3v4" ${ee}/><path d="M8.2 14.6l2.2 2.2 4.4-4.4" ${ee}/>`),house:fe('<path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="currentColor"/>'),gift:fe(`<rect x="3.5" y="9" width="17" height="11.5" rx="1.5" ${ee}/><path d="M2.5 9h19M12 9v11.5M12 9c-1.5-4-6-4.5-6-1.5S10.5 9 12 9zm0 0c1.5-4 6-4.5 6-1.5S13.5 9 12 9z" ${ee}/>`),coin:fe('<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M12 6.5v11M14.8 8.8c-.6-.9-1.6-1.3-2.8-1.3-1.6 0-2.8.8-2.8 2.1 0 3 5.7 1.6 5.7 4.6 0 1.3-1.2 2.2-2.9 2.2-1.3 0-2.4-.5-3-1.5" fill="none" stroke="#5a3e00" stroke-width="1.8" stroke-linecap="round"/>'),school:fe(`<path d="M2 9l10-5 10 5-10 5z" fill="currentColor"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M21 9v6" ${ee}/>`)},Zu={ArrowUp:Yt.up,ArrowDown:Yt.down,ArrowLeft:Yt.left,ArrowRight:Yt.right},wb={ArrowUp:["KeyI"],ArrowDown:["KeyK"],ArrowLeft:["KeyJ"],ArrowRight:["KeyL"],ShiftLeft:["ShiftRight"],KeyF:["Enter"],Tab:["KeyG"],KeyC:["KeyV"]};function pn(s,t,e={}){let i=e.label||(Zu[t]?"":s.keyLabel(t)),n=[t,...wb[t]||[]],r=Zu[t]||i;return`<span class="kc${!Zu[t]&&i.length>1?i.length>3?" xwide":" wide":""}${e.cls?" "+e.cls:""}" data-codes="${n.join(" ")}">${r}</span>`}function Ei(s){return`<span class="kcl"><span class="kr">${pn(s,"KeyW")}</span><span class="kr">${pn(s,"KeyA")}${pn(s,"KeyS")}${pn(s,"KeyD")}</span></span>`}function Us(s){return`<span class="kcl"><span class="kr">${pn(s,"ArrowUp")}</span><span class="kr">${pn(s,"ArrowLeft")}${pn(s,"ArrowDown")}${pn(s,"ArrowRight")}</span></span>`}function Qt(s,...t){return t.map(e=>pn(s,e)).join("")}var Sb={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,Back:8,Start:9,L3:10,R3:11};function Rt(s){return s==="LS"||s==="RS"?`<span class="pst" data-stick="${s[0]}"><i></i><em>${s}</em></span>`:s==="DPAD"?'<span class="pdp" data-dpad="1"><i class="u" data-pad="12"></i><i class="d" data-pad="13"></i><i class="l" data-pad="14"></i><i class="r" data-pad="15"></i></span>':`<span class="pb ${/^[ABXY]$/.test(s)?"face":"shoulder"} pb-${s}" data-pad="${Sb[s]}">${s}</span>`}function Ic(s="drag"){return`<span class="ms" data-mouse="${s}">${s==="wheel"?Yt.wheel:Yt.mouse}</span>`}var Rr=class{constructor(){this.caps=[],this.pads=[],this.sticks=[],this.mice=[]}scan(t){this.caps=[...t.querySelectorAll("[data-codes]")].map(e=>({el:e,codes:e.dataset.codes.split(" "),on:!1})),this.pads=[...t.querySelectorAll("[data-pad]")].map(e=>({el:e,i:+e.dataset.pad,on:!1})),this.sticks=[...t.querySelectorAll("[data-stick]")].map(e=>({el:e,dot:e.querySelector("i"),side:e.dataset.stick,x:0,y:0})),this.mice=[...t.querySelectorAll("[data-mouse]")].map(e=>({el:e,kind:e.dataset.mouse,on:!1}))}refresh(t){for(let i of this.caps){let n=!1;for(let r of i.codes)if(t.keys.has(r)){n=!0;break}n!==i.on&&(i.on=n,i.el.classList.toggle("down",n))}let e=t.pad;for(let i of this.pads){let n=!!(e&&e.buttons[i.i]);n!==i.on&&(i.on=n,i.el.classList.toggle("down",n))}for(let i of this.sticks){let n=e?i.side==="L"?[e.axes[0],e.axes[1]]:[e.axes[2],e.axes[3]]:[0,0],r=Math.round((n[0]||0)*6),o=Math.round((n[1]||0)*6);(r!==i.x||o!==i.y)&&(i.x=r,i.y=o,i.dot.style.transform=`translate(${r}px, ${o}px)`,i.el.classList.toggle("down",!!(r||o)))}for(let i of this.mice){let n=i.kind==="drag"?t.mouse.dragging:performance.now()-(t.mouse.lastWheel||0)<250;n!==i.on&&(i.on=n,i.el.classList.toggle("down",n))}}};var mm=["On foot","Digging","Hauling","Concrete","Crane"],pi=(s,t)=>`<span class="tg-stick"><i class="d-${s}"></i><em>${t}</em></span>`,qn=(s,t)=>`<span class="tg-btn"><i>${Yt[s]}</i><em>${t}</em></span>`,Xe='<i class="tg-plus">+</i>',Ku=class{constructor(t){let e=(a,l,c)=>new Pt(a,l,c);this.group=new ot;let i=new Oe({color:e(2.4,1.6,.15),depthTest:!1,depthWrite:!1,transparent:!0,opacity:.95,toneMapped:!1}),n=new kt(new Fn(.5,.9,20),i);n.rotation.x=Math.PI,n.position.y=.45;let r=new kt(new Ce(.17,.17,.8,12),i);r.position.y=1.3,this.arrow=new ot,this.arrow.add(n,r),this.arrow.renderOrder=20,n.renderOrder=r.renderOrder=20;let o=new Oe({color:e(2.2,1.5,.1),transparent:!0,opacity:.85,depthWrite:!1,side:$e,toneMapped:!1});this.ring=new kt(new hn(1.15,1.45,48),o),this.ring.rotation.x=-Math.PI/2,this.group.add(this.arrow,this.ring),this.group.visible=!1,t.add(this.group),this.t=0}show(t,e,i){if(!t){this.group.visible=!1;return}this.t+=i,this.group.visible=!0;let n=e.heightAt(t.x,t.z);this.ring.visible=t.ring!==!1,this.ring.position.set(t.x,(t.ringY??n)+.06,t.z);let r=(t.r||1.3)/1.3*(1+.08*Math.sin(this.t*4));this.ring.scale.setScalar(r),this.ring.material.opacity=.55+.3*Math.sin(this.t*4);let o=(t.y??n+2.2)+.35*Math.abs(Math.sin(this.t*3));this.arrow.position.set(t.x,o,t.z),this.arrow.rotation.y+=i*1.6}},Lc=class{constructor(t){this.game=t,this.done=new Set,this.off=!1,this.finished=!1,this.cur=null,this.el=null,this.timer=0,this.okTimer=0,this.sync=new Rr,this.marker=new Ku(t.scene),this.mem={},this.yawAcc=0,this.lastYaw=null,this.stepTime=0,this.steps=this.buildSteps(),this.fresh=!0}buildSteps(){let t=this.game,e=t.input,i=()=>t.excavator,n=()=>t.truck,r=()=>t.mixer,o=()=>t.crane,a=()=>t.jobs.plot,l=()=>a()?a().state:"none",c=()=>!["dig","pour","cure","finish","done","locked","delivery","none"].includes(l()),h=_=>{let v=["dig","pour","cure","delivery"],M=v.indexOf(l());return M===-1?!0:M>v.indexOf(_)},u=(_,v)=>Math.hypot(_.x-v.x,_.z-v.z),f=(_,v=4.4)=>({x:_.pos.x,z:_.pos.z,y:t.world.terrain.heightAt(_.pos.x,_.pos.z)+v,r:2.6}),d=()=>{let _=a();return{x:_.def.x,z:_.def.z,r:2.4}},p=()=>{let _=n(),v=_.toWorld(0,-1.2);return{x:v.x,z:v.z,y:_.y+3.6,ring:!1}},x=()=>i().dropPoint(this._v||(this._v=new A)),m=Ge.spoil,g=(_,v)=>M=>M==="touch"?`Get back into the ${_} \u2014 tap its button at the bottom.`:M==="pad"?`Get back into the ${_}.`:`Get back into the ${_} (<b>${v}</b>).`,y=(_,v,M,w)=>_==="kb"?`<b>${v}</b>`:_==="pad"?`<b>${M}</b>`:`<b>${w}</b>`;return[{id:"look",ph:0,title:"Look around",kb:()=>Ic("drag"),pad:()=>Rt("RS"),touch:()=>pi("any","swipe"),text:{kb:"Hold the <b>left mouse button</b> and drag to turn the camera. The wheel zooms.",pad:"Use the <b>right stick</b> to look around.",touch:"Swipe on an empty part of the screen to look around."},progress:()=>Math.min(1,this.yawAcc/1.2),done:()=>this.yawAcc>1.2||this.stepTime>14||!!t.active},{id:"walk",ph:0,title:"Walk to the excavator",kb:()=>Ei(e),pad:()=>Rt("LS"),touch:()=>pi("up","left stick"),text:{kb:"<b>W A S D</b> to walk, hold <b>Shift</b> to run. Follow the yellow arrow.",pad:"Walk with the <b>left stick</b>. Follow the yellow arrow.",touch:"Walk with the <b>left stick</b>. Follow the yellow arrow."},target:()=>f(i()),done:()=>!!t.active||u(t.player.pos,i().pos)<6.5},{id:"getin",ph:0,title:"Climb in",wants:"interact",kb:()=>Qt(e,"KeyF"),pad:()=>Rt("Y"),touch:()=>qn("enter","Get in"),text:{kb:"Press <b>F</b> next to the machine to climb into the cab.",pad:"Press <b>Y</b> next to the machine to climb in.",touch:"Tap <b>GET IN</b>."},target:()=>f(i()),pre:()=>!t.active&&u(t.player.pos,i().pos)<9||t.active===i(),alt:_=>t.active&&t.active!==i()?_==="touch"?"You are in another machine \u2014 tap the <b>Excavator</b> button.":_==="pad"?"Get out with <b>Y</b> and walk to the excavator.":"You are in another machine \u2014 press <b>1</b> for the excavator.":"Walk back to the excavator first.",done:()=>t.active===i()||this.done.has("digmode")},{id:"digmode",ph:1,title:"Switch to dig mode",wants:"mode",kb:()=>Qt(e,"Tab"),pad:()=>Rt("X"),touch:()=>qn("dig","Dig"),text:{kb:"Press <b>Tab</b>. In dig mode the keys work the arm instead of the tracks.",pad:"Press <b>X</b>. In dig mode the sticks work the arm.",touch:"Tap <b>DIG</b>. The sticks now work the arm."},pre:()=>t.active===i(),alt:g("excavator","1"),done:()=>i().mode==="dig"},{id:"lower",ph:1,title:"Lower the bucket",kb:()=>Qt(e,"KeyS")+Xe+Qt(e,"ArrowUp"),pad:()=>Rt("LS")+Xe+Rt("RS"),touch:()=>pi("down","left")+Xe+pi("up","right"),text:{kb:"Hold <b>S</b> to lower the arm and <b>\u2191</b> to reach out, until the bucket bites into the <b>orange</b> area.",pad:"Left stick <b>down</b> lowers the arm, right stick <b>up</b> reaches out. Dig into the <b>orange</b> area.",touch:"Left stick <b>down</b> lowers the arm, right stick <b>up</b> reaches out. Dig into the <b>orange</b> area."},target:d,pre:()=>t.active===i()&&i().mode==="dig",alt:_=>t.active!==i()?g("excavator","1")(_):`Switch to dig mode with ${y(_,"Tab","X","DIG")}.`,done:()=>t.active===i()&&i().mode==="dig"&&i()._before&&i()._before.want>.02||i().fill>.05||n().load()>.3},{id:"scoop",ph:1,title:"Scoop it up",kb:()=>Qt(e,"ArrowDown")+Xe+Qt(e,"ArrowLeft"),pad:()=>Rt("RS"),touch:()=>pi("left","right stick"),text:{kb:"Pull the bucket toward you with <b>\u2193</b> and curl it with <b>\u2190</b> to fill it.",pad:"Right stick <b>down</b> pulls in, <b>left</b> curls the bucket to fill it.",touch:"Right stick <b>down</b> pulls in, <b>left</b> curls the bucket to fill it."},target:d,progress:()=>i().fill/i().capacity,pre:()=>t.active===i(),alt:g("excavator","1"),done:()=>i().fill>=i().capacity*.55||n().load()>.3},{id:"swing",ph:1,title:"Swing over the truck",kb:()=>Qt(e,"KeyW")+Xe+Qt(e,"ArrowUp")+Xe+Qt(e,"KeyA","KeyD"),pad:()=>Rt("LS")+Xe+Rt("RS"),touch:()=>pi("up","left")+Xe+pi("up","right"),text:{kb:"Lift with <b>W</b>, reach out with <b>\u2191</b> and swing with <b>A</b> / <b>D</b> until the bucket is over the truck body.",pad:"Left stick <b>up</b> lifts, right stick <b>up</b> reaches out, left stick <b>sideways</b> swings. Get the bucket over the truck body.",touch:"Left stick <b>up</b> lifts, right stick <b>up</b> reaches out, left stick <b>sideways</b> swings. Get the bucket over the truck body."},target:p,pre:()=>t.active===i()&&(i().fill>.12||n().load()>.3),alt:_=>t.active!==i()?g("excavator","1")(_):"The bucket is empty \u2014 scoop another load in the <b>orange</b> area.",done:()=>{if(n().load()>.3)return!0;let _=x(),v=n().toWorld(0,-1.2);return Math.hypot(_.x-v.x,_.z-v.z)<1.8&&_.y>n().y+2.4}},{id:"dump",ph:1,title:"Dump it in the truck",kb:()=>Qt(e,"ArrowRight"),pad:()=>Rt("RS"),touch:()=>pi("right","right stick"),text:{kb:"Open the bucket with <b>\u2192</b> to drop the dirt into the body.",pad:"Right stick <b>right</b> opens the bucket.",touch:"Right stick <b>right</b> opens the bucket."},target:p,start:()=>({load:n().load()}),pre:()=>t.active===i()&&(i().fill>.05||n().load()>.3),alt:_=>t.active!==i()?g("excavator","1")(_):"The bucket is empty \u2014 scoop another load in the <b>orange</b> area.",done:_=>n().load()>Math.max(.3,(_.load||0)+.25)},{id:"fill",ph:1,title:"Fill the truck",kb:()=>`<span class="tg-ic">${Yt.truck}</span>`,pad:()=>`<span class="tg-ic">${Yt.truck}</span>`,touch:()=>`<span class="tg-ic">${Yt.truck}</span>`,text:{kb:"Dig, swing, dump \u2014 again, until the bar is full. One trip does the job.",pad:"Dig, swing, dump \u2014 again, until the bar is full. One trip does the job.",touch:"Dig, swing, dump \u2014 again, until the bar is full. One trip does the job."},progress:()=>n().load()/Math.max(1,Math.min(n().capacity*.9,a()?a().spoilTarget-a().spoil:5)),done:()=>n().load()>=Math.max(1,Math.min(n().capacity*.9,a()?a().spoilTarget-a().spoil:5))||t.active===n()||l()!=="dig"},{id:"totruck",ph:2,title:"Take the truck",kb:()=>Qt(e,"Digit2"),pad:()=>Rt("Y"),touch:()=>qn("truck","Truck"),text:{kb:"Press <b>2</b> to jump straight into the dump truck.",pad:"Press <b>Y</b> to get out, walk to the truck and press <b>Y</b> again.",touch:"Tap the <b>Dump Truck</b> button at the bottom."},target:()=>f(n(),4.6),done:()=>t.active===n()||l()!=="dig"},{id:"haul",ph:2,title:"Drive to the Spoil Yard",kb:()=>Ei(e),pad:()=>Rt("RT")+Rt("LS"),touch:()=>pi("up","left stick"),text:{kb:"<b>W</b> gas, <b>S</b> brake / reverse, <b>A D</b> steer. Follow the arrow.",pad:"<b>RT</b> gas, <b>LT</b> brake, left stick steers. Follow the arrow.",touch:"Left stick: <b>up</b> to drive, sideways to steer. Follow the arrow."},target:()=>({x:m.x-8,z:m.z+16,r:4}),start:()=>({d0:Math.max(30,Math.hypot(n().pos.x-m.x,n().pos.z-m.z))}),progress:_=>1-Math.hypot(n().pos.x-m.x,n().pos.z-m.z)/_.d0,pre:()=>t.active===n(),alt:g("dump truck","2"),done:()=>Math.hypot(n().pos.x-m.x,n().pos.z-m.z)<24||a()&&a().spoil>.5||l()!=="dig"},{id:"tip",ph:2,title:"Tip the load",kb:()=>Qt(e,"ArrowUp"),pad:()=>Rt("RS"),touch:()=>pi("up","right stick"),text:{kb:"Back up to the edge of the pit, stop, and hold <b>\u2191</b> to raise the body. <b>\u2193</b> lowers it.",pad:"Back up to the pit edge and push the <b>right stick up</b> to tip.",touch:"Back up to the pit edge and push the <b>right stick up</b> to tip."},target:()=>({x:m.x,z:m.z+9,r:5}),start:()=>({s0:a()?a().spoil:0}),pre:()=>t.active===n()&&n().load()>.2,alt:_=>t.active!==n()?g("dump truck","2")(_):"The truck is empty \u2014 head back and load it up again.",done:_=>!a()||a().spoil>(_.s0||0)+.5||l()!=="dig"},{id:"finishdig",ph:2,title:"Finish the pit",kb:()=>Qt(e,"Digit1")+Qt(e,"Digit2"),pad:()=>Rt("Y"),touch:()=>qn("dig","Machines"),text:{kb:"Dig out the whole orange area and haul the spoil. <b>1</b> and <b>2</b> swap machines in a blink.",pad:"Dig out the whole orange area and haul the spoil away.",touch:"Dig out the whole orange area and haul the spoil. The buttons at the bottom swap machines."},progress:()=>{let _=a();return _?Math.min(1,Math.min(1,_.dug/_.digTarget)*.5+Math.min(1,_.spoil/_.spoilTarget)*.5):1},done:()=>l()!=="dig"},{id:"mixer",ph:3,title:"Concrete time!",kb:()=>Qt(e,"Digit3"),pad:()=>Rt("Y"),touch:()=>qn("pour","Mixer"),text:{kb:"The formwork is set. Press <b>3</b> to take the concrete mixer.",pad:"The formwork is set. Walk to the concrete mixer and get in.",touch:"The formwork is set. Tap the <b>Mixer</b> button."},target:()=>f(r(),4.6),pre:()=>l()==="pour"||h("pour"),alt:"Finish the pit first.",done:()=>t.active===r()||h("pour")},{id:"plant",ph:3,title:"Load at the plant",kb:()=>Ei(e),pad:()=>Rt("LS"),touch:()=>pi("up","left stick"),text:{kb:"Drive <b>under the chute</b> at the Concrete Plant and stop. The drum fills itself.",pad:"Drive <b>under the chute</b> at the Concrete Plant and stop.",touch:"Drive <b>under the chute</b> at the Concrete Plant and stop."},target:()=>({x:fn.x,z:fn.z,r:3.2}),progress:()=>r().load/r().capacity,pre:()=>t.active===r(),alt:g("mixer","3"),done:()=>r().load>=r().capacity*.95||a()&&a().poured>.3||h("pour")},{id:"pour",ph:3,title:"Pour the slab",kb:()=>Qt(e,"ArrowUp")+Xe+Qt(e,"KeyQ","KeyE"),pad:()=>Rt("RS")+Xe+Rt("LB")+Rt("RB"),touch:()=>pi("up","pour")+Xe+pi("right","chute"),text:{kb:"Back up to the formwork. Hold <b>\u2191</b> to pour, aim the chute with <b>Q</b> / <b>E</b> \u2014 the blue ring shows where it lands.",pad:"Back up to the formwork. Right stick <b>up</b> pours, <b>LB</b> / <b>RB</b> aim the chute.",touch:"Back up to the formwork. Right stick <b>up</b> pours, <b>sideways</b> aims the chute."},target:d,progress:()=>{let _=a();return _?_.poured/_.pourTarget:1},pre:()=>r().load>.15||h("pour"),alt:"Out of concrete \u2014 back to the plant for another load.",done:()=>h("pour")},{id:"wait",ph:3,title:"Nice pour!",info:!0,kb:()=>`<span class="tg-ic">${Yt.star}</span>`,pad:()=>`<span class="tg-ic">${Yt.star}</span>`,touch:()=>`<span class="tg-ic">${Yt.star}</span>`,text:{kb:"The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile (<b>4</b>).",pad:"The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile.",touch:"The slab cures and a truck brings the wall panels. Get the <b>crane</b> ready meanwhile."},done:()=>c()||t.active===o()},{id:"crane",ph:4,title:"Take the crane",kb:()=>Qt(e,"Digit4"),pad:()=>Rt("Y"),touch:()=>qn("hook","Crane"),text:{kb:"Press <b>4</b> to take the mobile crane.",pad:"Walk to the mobile crane and get in.",touch:"Tap the <b>Crane</b> button."},target:()=>f(o(),5),done:()=>t.active===o()||this.done.has("setup")},{id:"park",ph:4,title:"Park by the house",kb:()=>Ei(e),pad:()=>Rt("LS"),touch:()=>pi("up","left stick"),text:{kb:"Drive next to the slab \u2014 close enough to reach both the panels and the walls.",pad:"Drive next to the slab \u2014 close enough to reach both the panels and the walls.",touch:"Drive next to the slab \u2014 close enough to reach both the panels and the walls."},target:()=>{let _=a();return _?{x:_.def.x,z:_.def.z,r:5}:null},pre:()=>t.active===o(),alt:g("crane","4"),done:()=>o().mode==="work"||a()&&u(o().pos,a().def)<15&&Math.abs(o().speed)<.6},{id:"setup",ph:4,title:"Set up the crane",wants:"mode",kb:()=>Qt(e,"Tab"),pad:()=>Rt("X"),touch:()=>qn("setup","Set up"),text:{kb:"Press <b>Tab</b> to put the outriggers down. No driving while they are out.",pad:"Press <b>X</b> to put the outriggers down.",touch:"Tap <b>SET UP</b> to put the outriggers down."},pre:()=>t.active===o(),alt:g("crane","4"),done:()=>o().mode==="work"&&o().outrig>.98},{id:"hook",ph:4,title:"Hook a wall panel",wants:"action",kb:()=>Ei(e)+Xe+Qt(e,"ArrowDown")+Xe+Qt(e,"Space"),pad:()=>Rt("LS")+Xe+Rt("RS")+Xe+Rt("A"),touch:()=>pi("any","hook")+Xe+pi("down","hoist")+Xe+qn("hook","Hook"),text:{kb:"Move the hook over a panel with <b>W A S D</b>, lower it with <b>\u2193</b> onto the lugs, then press <b>Space</b>.",pad:"Left stick moves the hook, right stick <b>down</b> lowers it. Press <b>A</b> over the lugs.",touch:"Left stick moves the hook, right stick <b>down</b> lowers it. Tap <b>HOOK</b> over the lugs."},target:()=>{let _=t.jobs.waypoint();return _?{x:_.x,z:_.z,y:(_.y??0)+2.2,ring:!1}:null},pre:()=>c()&&t.active===o()&&o().mode==="work",alt:_=>c()?t.active!==o()?g("crane","4")(_):`Put the outriggers down with ${y(_,"Tab","X","SET UP")}.`:"Hang on \u2014 the delivery truck is bringing the panels.",done:()=>!!o().load||t.jobs.stats.lifted>(this.mem.lifted0??1e9)},{id:"place",ph:4,title:"Set it in place",wants:"action",kb:()=>Qt(e,"ArrowUp")+Xe+Ei(e)+Xe+Qt(e,"KeyQ","KeyE")+Xe+Qt(e,"Space"),pad:()=>Rt("RS")+Xe+Rt("LS")+Xe+Rt("LB")+Rt("RB")+Xe+Rt("A"),touch:()=>pi("up","lift")+Xe+pi("any","move")+Xe+qn("hook","Release"),text:{kb:"Lift with <b>\u2191</b>, carry it to the <b>blue outline</b>, turn it with <b>Q E</b>, lower until it turns <b>green</b> and press <b>Space</b>.",pad:"Lift, carry it to the <b>blue outline</b>, turn it with <b>LB RB</b>, lower until it turns <b>green</b>, press <b>A</b>.",touch:"Lift, carry it to the <b>blue outline</b>, turn it with <b>\u27F2 \u27F3</b>, lower until it turns <b>green</b>, tap <b>RELEASE</b>."},target:()=>{let _=t.jobs.waypoint();return _&&o().load?{x:_.x,z:_.z,y:(_.y??0)+3,ring:!1}:null},start:()=>({n:t.jobs.stats.lifted}),pre:()=>!!o().load||t.jobs.stats.lifted>(this.mem.n??1e9),alt:"Hook another panel first.",done:_=>t.jobs.stats.lifted>(_.n??1e9)}]}ensureEl(){if(this.el)return;let t=document.createElement("div");t.className="tut",t.innerHTML=`
      <div class="tut-top"><span class="tut-tag">${Yt.school}<b>Training</b></span><span class="tut-ph"></span><span class="tut-n"></span><button class="tut-skip" title="Skip the training">Skip</button></div>
      <div class="tut-seg">${mm.map(()=>"<i><b></b></i>").join("")}</div>
      <div class="tut-body"><div class="tut-g"></div><div class="tut-tx"><div class="tut-ti"></div><div class="tut-te"></div></div></div>
      <div class="tut-pr"><i></i></div>
      <div class="tut-ok">${Yt.check}</div>`,document.getElementById("ui").appendChild(t);let e=t.querySelector(".tut-skip");e.addEventListener("pointerdown",i=>{if(i.stopPropagation(),!e.classList.contains("sure")){e.classList.add("sure"),e.textContent="Skip training?",clearTimeout(this._skipT),this._skipT=setTimeout(()=>{e.classList.remove("sure"),e.textContent="Skip"},3e3);return}this.off=!0,this.hide(),this.game.audio?.play("uiClose"),this.game.save?.mark()}),this.el=t,this.q=i=>t.querySelector(i)}hide(){this.el&&this.el.classList.remove("show"),document.body.classList.remove("tut-on"),this.marker.group.visible=!1,this.cur=null}wants(t){return!this.off&&!!this.cur&&this.cur.wants===t&&this.okTimer<=0}restart(){this.fresh=!1,this.done.clear(),this.off=!1,this.finished=!1,this.okTimer=0,this.el&&this.el.classList.remove("final","ok"),this.cur=null,this.yawAcc=0,this.timer=0}onEnter(){}device(){let t=this.game;return t.touch?"touch":t.input.lastDevice==="gamepad"?"pad":"kb"}render(t){let e=this.device();this.dev=e;let i=!t.pre||t.pre();this.preOk=i,this.q(".tut-ph").textContent=mm[t.ph];let n=this.steps.indexOf(t);this.q(".tut-n").textContent=`${n+1} / ${this.steps.length}`,this.q(".tut-ti").textContent=t.title;let r=typeof t.alt=="function"?t.alt(e):t.alt;this.altShown=i?"":r,this.q(".tut-te").innerHTML=i?t.text[e]||t.text.kb:`<span class="tut-alt">${r}</span>`,this.q(".tut-g").innerHTML=(t[e]||t.kb)(),this.sync.scan(this.q(".tut-g")),this.el.classList.toggle("noprog",!t.progress),this.el.classList.toggle("info",!!t.info),this.el.classList.toggle("blocked",!i),this.el.querySelectorAll(".tut-seg i").forEach((a,l)=>{let c=this.steps.filter(u=>u.ph===l),h=c.filter(u=>this.done.has(u.id)).length;a.classList.toggle("cur",l===t.ph),a.querySelector("b").style.width=Math.round(h/c.length*100)+"%"})}update(t){let e=this.game;if(!e.hud)return;let i=e.rig.yaw;if(this.lastYaw!==null&&(this.yawAcc+=Math.abs(ks(i-this.lastYaw))),this.lastYaw=i,this.off||this.finished){this.okTimer>0?(this.okTimer-=t,this.okTimer<=0&&this.hide()):this.el&&this.el.classList.contains("show")&&this.hide(),this.marker.group.visible=!1;return}if(this.stepTime+=t,this.okTimer>0){if(this.okTimer-=t,this.marker.show(null),this.okTimer>0)return;this.el.classList.remove("ok")}if(this.timer-=t,this.timer<=0&&(this.timer=.15,this.tick()),this.cur){this.sync.refresh(e.input);let n=this.preOk&&this.cur.target?this.cur.target():null;this.marker.show(e.menus?.open?null:n,e.world.terrain,t)}}past(t){let e=this.game.jobs.plot,i=e?e.state:"none";return i==="none"||i==="done"||i==="finish"?!0:t.ph<=2?i!=="dig"&&i!=="locked":t.ph===3?!["dig","locked","pour","cure","delivery"].includes(i):!1}tick(){let t=this.game;if(!this.cur&&this.done.size===0&&(t.playTime||0)<3.5)return;let e=null;for(let n of this.steps){if(this.done.has(n.id))continue;let r=n===this.cur?this.mem:{};if(this.past(n)){this.done.add(n.id),n===this.cur&&(this.cur=null);continue}if(n.done(r)){this.done.add(n.id),n===this.cur&&this.complete(n);continue}e||(e=n)}if(this.okTimer>0)return;if(!e){this.finish();return}if(this.ensureEl(),e!==this.cur)this.cur=e,this.stepTime=0,this.mem=e.start?e.start():{},e.id==="hook"&&(this.mem.lifted0=t.jobs.stats.lifted),e.id==="look"&&(this.yawAcc=0),this.render(e),this.el.classList.remove("show","final"),this.el.offsetWidth,this.el.classList.add("show"),document.body.classList.add("tut-on"),e.id!=="look"&&t.audio?.play("uiTick",{volume:.6});else{let n=!e.pre||e.pre(),r=!n&&typeof e.alt=="function"?e.alt(this.device()):"";(n!==this.preOk||this.device()!==this.dev||r!==this.altShown)&&this.render(e)}let i=e.progress?Math.max(0,Math.min(1,e.progress(this.mem))):0;this.q(".tut-pr i").style.width=Math.round(i*100)+"%"}complete(t){this.ensureEl(),this.el.classList.add("ok"),this.q(".tut-pr i").style.width="100%",this.okTimer=.85;let e=!this.steps.some(o=>o.ph===t.ph&&!this.done.has(o.id));this.game.audio?.play(e?"stageDone":"uiConfirm",{volume:e?.8:.7});let i=this.el.querySelectorAll(".tut-seg i"),n=this.steps.filter(o=>o.ph===t.ph),r=n.filter(o=>this.done.has(o.id)).length;i[t.ph]&&(i[t.ph].querySelector("b").style.width=Math.round(r/n.length*100)+"%"),this.cur=null}finish(){if(this.finished)return;this.finished=!0;let t=this.game;this.ensureEl(),this.q(".tut-ph").textContent="Complete",this.q(".tut-n").textContent="",this.q(".tut-ti").textContent="Training complete!",this.q(".tut-te").innerHTML="You can dig, haul, pour and lift. The valley is yours \u2014 <b>+$500</b> training bonus.",this.q(".tut-g").innerHTML=`<span class="tg-ic big">${Yt.star}</span>`,this.el.classList.remove("ok","blocked","info"),this.el.classList.add("show","final","noprog");for(let e of this.el.querySelectorAll(".tut-seg b"))e.style.width="100%";this.okTimer=6,this.fresh?(t.jobs.money+=500,t.hud?.toast("+$500","Training bonus","money")):this.q(".tut-te").innerHTML="You can dig, haul, pour and lift. The valley is yours!",t.audio?.play("fanfare",{volume:.7}),t.save?.mark(!0)}serialize(){return{d:[...this.done],off:this.off,fin:this.finished}}restore(t){t&&(this.done=new Set(t.d||[]),this.off=!!t.off,this.finished=!!t.fin,this.fresh=this.done.size===0,!this.finished&&!this.off&&this.game.jobs?.plots?.some(e=>e.state==="done")&&(this.off=!0))}};var Tb=s=>Object.values(s.upgrades||{}).reduce((t,e)=>t+(e||0),0),Dc=[{id:"scoop",icon:"dig",title:"First scoop",desc:"Dig your first cubic metre",reward:200,check:s=>[s.jobs.stats.dug,1]},{id:"fullload",icon:"truck",title:"Full load",desc:"Fill the dump truck to the brim",reward:300,check:s=>[s.truck.load()>=s.truck.capacity*.95?1:0,1]},{id:"tip",icon:"tip",title:"Tipping point",desc:"Haul 5 m\xB3 of spoil to the yard",reward:300,check:s=>[s.jobs.stats.hauled,5]},{id:"pit",icon:"dig",title:"Hole in one",desc:"Finish a foundation pit",reward:500,check:s=>[Math.max(s.jobs.stats.pits||0,s.jobs.stats.built||0),1]},{id:"pour",icon:"pour",title:"Liquid stone",desc:"Pour 5 m\xB3 of concrete",reward:400,check:s=>[s.jobs.stats.poured,5]},{id:"lift",icon:"hook",title:"Up she goes",desc:"Set your first element with the crane",reward:400,check:s=>[s.jobs.stats.lifted,1]},{id:"house",icon:"house",title:"Keys handed over",desc:"Finish your first house",reward:1e3,check:s=>[s.jobs.stats.built,1]},{id:"paint",icon:"wrench",title:"Fresh coat",desc:"Give the fleet a new paint job",reward:500,check:s=>[(s.ownedPaints||[]).length>1||s.paint&&s.paint!=="yellow"?1:0,1]},{id:"perfect5",icon:"target",title:"Laser eye",desc:"Set 5 elements perfectly",reward:800,check:s=>[s.jobs.stats.perfect,5]},{id:"upg3",icon:"wrench",title:"Kitted out",desc:"Buy 3 upgrades",reward:1e3,check:s=>[Tb(s),3]},{id:"streak3",icon:"calendar",title:"Regular",desc:"Play 3 days in a row",reward:1e3,check:s=>[s.meta.daily.streak,3]},{id:"houses3",icon:"house",title:"Street builder",desc:"Finish 3 houses",reward:2e3,check:s=>[s.jobs.stats.built,3]},{id:"dug100",icon:"dig",title:"Mole",desc:"Dig 100 m\xB3",reward:1500,check:s=>[s.jobs.stats.dug,100]},{id:"haul100",icon:"truck",title:"Haulage king",desc:"Haul 100 m\xB3 of spoil",reward:1500,check:s=>[s.jobs.stats.hauled,100]},{id:"pour50",icon:"pour",title:"Concrete jungle",desc:"Pour 50 m\xB3 of concrete",reward:1500,check:s=>[s.jobs.stats.poured,50]},{id:"valley",icon:"star",title:"Valley maker",desc:"Build all six plots in a valley",reward:5e3,check:s=>[s.jobs.plots.filter(t=>t.state==="done").length+(s.jobs.cycle||0)*6,6]},{id:"streak7",icon:"gift",title:"Dedicated",desc:"Play 7 days in a row",reward:3e3,check:s=>[s.meta.daily.streak,7]},{id:"perfect25",icon:"target",title:"Precision crane",desc:"Set 25 elements perfectly",reward:3e3,check:s=>[s.jobs.stats.perfect,25]},{id:"valley2",icon:"school",title:"Moving on",desc:"Start a second valley",reward:2e3,check:s=>[s.jobs.cycle||0,1]},{id:"tycoon",icon:"coin",title:"Tycoon",desc:"Earn $500,000 in total",reward:1e4,check:s=>[s.jobs.earned,5e5]}];var kc=[500,1e3,1500,2500,3500,5e3,8e3],gm="gold",Eb=.02,Ab=10,xm=240,ym=[[1,"Apprentice"],[2,"Labourer"],[4,"Operator"],[6,"Foreman"],[9,"Site Manager"],[12,"Contractor"],[16,"Developer"],[21,"Tycoon"]];function Rb(s=new Date){return s.getFullYear()+"-"+String(s.getMonth()+1).padStart(2,"0")+"-"+String(s.getDate()).padStart(2,"0")}function Cb(s,t){let e=s.split("-").map(Number),i=t.split("-").map(Number);return Math.round((new Date(i[0],i[1]-1,i[2])-new Date(e[0],e[1]-1,e[2]))/864e5)}function Pb(s){let t=2166136261;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),16777619);return t>>>0}var vm=[[{id:"haul",stat:"hauled",unit:"m\xB3",targets:[6,10,14],reward:2e3,text:s=>`Haul ${s} m\xB3 of spoil`},{id:"dig",stat:"dug",unit:"m\xB3",targets:[10,15,20],reward:2e3,text:s=>`Dig ${s} m\xB3 of ground`}],[{id:"pour",stat:"poured",unit:"m\xB3",targets:[6,10,14],reward:2500,text:s=>`Pour ${s} m\xB3 of concrete`},{id:"lift",stat:"lifted",unit:"",targets:[6,10,14],reward:2500,text:s=>`Set ${s} elements with the crane`},{id:"perfect",stat:"perfect",unit:"",targets:[3,5,8],reward:3e3,text:s=>`Get ${s} perfect fits`}],[{id:"earn",stat:"earned",unit:"$",targets:[8e3,15e3,25e3],reward:2500,text:s=>`Earn ${we(s)}`},{id:"build",stat:"built",unit:"",targets:[1],reward:4e3,text:()=>"Hand over a house"}]],Ib=vm.flat(),Lb=3e3;function Db(s){let t=1;for(;4e3*Math.pow(t,1.6)<=s;)t++;let e=4e3*Math.pow(t-1,1.6),i=4e3*Math.pow(t,1.6),n=ym[0][1];for(let[r,o]of ym)t>=r&&(n=o);return{level:t,name:n,progress:(s-e)/(i-e),next:i}}var Nc=class{constructor(t){this.game=t,this.daily={last:null,streak:0,claimed:!0},this.rent={bank:0,last:Date.now(),paid:0},this.portfolio=0,this.houses=0,this.jobs=null,this.rankShown=1,this.sessions=0,this.ach=[],this.today=null,this.away={rent:0,hours:0},this.payoutT=xm,this.tick=0,this.fresh=!0}get mult(){return this.game.jobs?this.game.jobs.payMultiplier():1}checkDay(){let t=Rb();if(t===this.today)return!1;this.today=t;let e=this.daily.last;if(e!==t){let i=e?Cb(e,t):null;this.daily.streak=i===1?this.daily.streak+1:1,this.daily.claimed=!1,this.daily.last=t}return(!this.jobs||this.jobs.day!==t)&&this.makeJobs(t),!0}streakReward(t=this.daily.streak){return Math.round(kc[Math.min(kc.length,Math.max(1,t))-1]*this.mult)}canClaimDaily(){return!this.daily.claimed}claimDaily(t=1){if(this.daily.claimed)return 0;let e=this.streakReward()*t;return this.daily.claimed=!0,this.give(e,`Day ${this.daily.streak} streak bonus`),this.daily.streak>=7&&this.unlockStreakPaint(),this.game.save?.mark(!0),e}unlockStreakPaint(){let t=this.game;t.ownedPaints=t.ownedPaints||["yellow"],t.ownedPaints.includes(gm)||(t.ownedPaints.push(gm),t.hud?.toast("Gold paint unlocked!","Your 7-day streak prize \u2014 find it in Upgrades","money"))}statNow(t){let e=this.game.jobs;return e?t==="earned"?e.earned:e.stats[t]||0:0}makeJobs(t){let e=Ue(Pb("hv"+t)),i=vm.map(n=>{let r=n[Math.floor(e()*n.length)],o=r.targets[Math.floor(e()*r.targets.length)];return{id:r.id,target:o,base:this.statNow(r.stat),done:!1}});this.jobs={day:t,list:i,all:!1}}jobInfo(t){let e=Ib.find(n=>n.id===t.id);if(!e)return null;let i=Math.max(0,this.statNow(e.stat)-t.base);return{text:e.text(t.target),have:Math.min(i,t.target),target:t.target,unit:e.unit,progress:Math.min(1,i/t.target),reward:Math.round(e.reward*this.mult),done:t.done}}allBonus(){return Math.round(Lb*this.mult)}checkJobs(){if(!this.jobs)return;let t=!1;for(let e of this.jobs.list){if(e.done)continue;let i=this.jobInfo(e);i&&!e.half&&i.progress>=.5&&i.progress<1&&i.target>1&&(e.half=!0,this.game.hud?.toast("Daily job halfway!",i.text+" \xB7 +"+we(i.reward),"")),i&&i.progress>=1&&(e.done=!0,t=!0,this.give(i.reward,"Daily job done: "+i.text),this.game.audio?.play("stageDone",{volume:.7}))}!this.jobs.all&&this.jobs.list.every(e=>e.done)&&(this.jobs.all=!0,t=!0,setTimeout(()=>{this.give(this.allBonus(),"All three daily jobs done!"),this.game.audio?.play("cashBig",{volume:.8})},900)),t&&(this.game.hud?.refreshMeta?.(),this.game.save?.mark(!0))}msToMidnight(){let t=new Date;return new Date(t.getFullYear(),t.getMonth(),t.getDate()+1)-t}rentPerHour(){return Math.round(this.portfolio*Eb)}rentCap(){return this.rentPerHour()*Ab}accrueRent(){let t=Date.now(),e=Math.max(0,(t-this.rent.last)/36e5);this.rent.last=t,this.rent.bank=Math.min(this.rentCap(),this.rent.bank+this.rentPerHour()*e)}collectRent(t=1,e="Rent from your houses"){this.accrueRent();let i=Math.floor(this.rent.bank)*t;return this.rent.bank-=Math.floor(this.rent.bank),i>0&&(this.rent.paid+=i,this.give(i,e)),i}onHouseBuilt(t){this.accrueRent(),this.portfolio+=t,this.houses++,this.game.save?.mark(!0)}give(t,e){let i=this.game.jobs;!i||t<=0||(i.money+=t,this.game.hud?.toast("+"+we(t),e,"money"),this.game.hud?.coinBurst?.(t),this.game.audio?.play("cash",{volume:.6}),this.game.save?.mark())}rank(){return Db(this.game.jobs?this.game.jobs.earned:0)}checkRank(){let t=this.rank();if(t.level>this.rankShown){let e=this.rankShown;this.rankShown=t.level;let i=0;for(let n=e+1;n<=t.level;n++)i+=n*500;i=Math.round(i*this.mult),this.game.hud?.banner("Level "+t.level+"!","You are now a "+t.name+". Bonus: "+we(i),3.5),this.game.audio?.play("fanfare",{volume:.6}),setTimeout(()=>this.give(i,"Level "+t.level+" bonus"),600),this.game.hud?.refreshMeta?.(),this.game.save?.mark(!0)}}achievementList(){return Dc.map(t=>{let e=0,i=1;try{[e,i]=t.check(this.game)}catch{}let n=this.ach.includes(t.id);return{...t,got:n,progress:n?1:Math.max(0,Math.min(1,e/i)),reward:Math.round(t.reward*this.mult)}})}checkAchievementsAll(){for(let t=0;t<Dc.length;t++)this.checkAchievements(!0)}checkAchievements(t=!1){if(this.game.jobs)for(let e of Dc){if(this.ach.includes(e.id))continue;let i=!1;try{let[r,o]=e.check(this.game);i=r>=o}catch{i=!1}if(!i||(this.ach.push(e.id),t))continue;let n=Math.round(e.reward*this.mult);this.game.hud?.medal?.(e,n),this.game.audio?.play("perfect",{volume:.7}),setTimeout(()=>this.give(n,"Medal: "+e.title),500),this.game.save?.mark(!0);break}}start(t){this.sessions++,this.fresh=t;let e=Math.max(0,(Date.now()-this.rent.last)/36e5);if(this.accrueRent(),this.away={rent:Math.floor(this.rent.bank),hours:e},this.checkDay(),this.rankShown=Math.max(this.rankShown,this.rank().level),!t&&this.ach.length===0&&this.game.jobs&&this.game.jobs.stats.built>0&&this.checkAchievementsAll(),!this.portfolio&&this.game.jobs)for(let i of this.game.jobs.plots)i.state==="done"&&(this.portfolio+=i.design.pay,this.houses++)}wantsWelcome(){return this.fresh?!1:this.canClaimDaily()||this.away.hours>1.5&&this.rent.bank>=100}update(t){this.tick-=t,!(this.tick>0)&&(this.tick=1,this.accrueRent(),this.checkDay()&&this.game.hud?.toast("A new day!","Fresh daily jobs and your streak bonus are waiting","money"),this.checkJobs(),this.checkRank(),this.checkAchievements(),this.payoutT-=1,this.payoutT<=0&&(this.payoutT=xm,this.rent.bank>=1&&!this.game.menus?.open&&this.collectRent(1,`Rent from ${this.houses} house${this.houses===1?"":"s"}`)))}serialize(){return{d:this.daily,r:{b:Math.floor(this.rent.bank),l:this.rent.last,p:this.rent.paid},pf:this.portfolio,h:this.houses,j:this.jobs,rk:this.rankShown,s:this.sessions,a:this.ach}}restore(t){t&&(t.d&&(this.daily=Object.assign(this.daily,t.d)),t.r&&(this.rent={bank:t.r.b||0,last:t.r.l||Date.now(),paid:t.r.p||0}),this.portfolio=t.pf||0,this.houses=t.h||0,this.jobs=t.j||null,this.rankShown=t.rk||1,this.sessions=t.s||0,this.ach=Array.isArray(t.a)?t.a:[])}};var kb=`
varying float vH;
void main() {
  vH = uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Nb=`
uniform vec3 uColor;
uniform float uAlpha;
uniform float uTime;
varying float vH;
void main() {
  float a = pow(1.0 - vH, 1.6) * (0.75 + 0.25 * sin(uTime * 3.0 - vH * 18.0));
  gl_FragColor = vec4(uColor * a, a * uAlpha);
}`,Fc=class{constructor(t){this.game=t,this.t=0;let e=new Yi;e.moveTo(0,1.25),e.lineTo(1,.05),e.lineTo(.42,.05),e.lineTo(.42,-1),e.lineTo(-.42,-1),e.lineTo(-.42,.05),e.lineTo(-1,.05),e.closePath();let i=new cn(e,{depth:.22,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:1});i.translate(0,0,-.11),i.rotateX(-Math.PI/2),i.rotateY(Math.PI);let n=new Oe({color:new Pt(1.15,.78,.06),depthTest:!1,depthWrite:!1,transparent:!0,opacity:.96,toneMapped:!1}),r=new Oe({color:1182980,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.7,toneMapped:!1});this.arrow=new ot;let o=new ot;o.rotation.x=-.8,this.arrow.add(o),this.tilt=o;let a=new kt(i,r);a.scale.set(1.14,1,1.14),a.position.y=-.06;let l=new kt(i,n);a.renderOrder=30,l.renderOrder=31,o.add(a,l),this.arrow.visible=!1,t.scene.add(this.arrow),this.beamU={uColor:{value:new Pt(2.2,1.6,.35)},uAlpha:{value:0},uTime:{value:0}};let c=new Ce(1.1,1.1,60,24,1,!0);c.translate(0,30,0),this.beam=new kt(c,new fi({uniforms:this.beamU,vertexShader:kb,fragmentShader:Nb,transparent:!0,depthWrite:!1,blending:yo,side:$e,toneMapped:!1})),this.beam.frustumCulled=!1,this.beam.renderOrder=5,this.beam.visible=!1,t.scene.add(this.beam),this.alpha=0,this.beamAlpha=0}target(){let t=this.game,e=t.tutorial;if(e&&!e.off&&!e.finished&&e.cur&&e.cur.target&&e.preOk!==!1){let i=e.cur.target();if(i)return i}return t.jobs?t.jobs.waypoint():null}update(t){let e=this.game;this.t+=t,this.beamU.uTime.value=this.t;let i=e.menus?.open?null:this.target(),n=e.active,r=n?n.pos:e.player.pos,o=0,a=0,l=0;i&&(a=i.x-r.x,l=i.z-r.z,o=Math.hypot(a,l));let c=i&&o>14?1:0;if(this.alpha+=(c-this.alpha)*Math.min(1,t*5),this.arrow.visible=this.alpha>.02,this.arrow.visible){let u=n?n.type==="crane"?6.2:n.type==="excavator"?6:5.6:2.9,f=n?n.y:r.y;this.arrow.position.set(r.x,f+u+Math.sin(this.t*3)*.18,r.z);let d=Math.atan2(a,l),p=this.arrow.rotation.y,x=d-p;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;this.arrow.rotation.y=p+x*Math.min(1,t*8);let m=(n?1.25:.7)*(.94+.06*Math.sin(this.t*6));this.arrow.scale.setScalar(m*Math.max(.2,this.alpha));for(let g of this.tilt.children)g.material.opacity=(g.renderOrder===31?.96:.7)*this.alpha}let h=i?Math.min(1,Math.max(0,(o-8)/10)):0;if(this.beamAlpha+=(h-this.beamAlpha)*Math.min(1,t*3),this.beam.visible=this.beamAlpha>.02,this.beam.visible&&i){let u=e.world.terrain.heightAt(i.x,i.z);this.beam.position.set(i.x,u-.5,i.z),this.beamU.uAlpha.value=.55*this.beamAlpha;let f=Math.min(3.2,Math.max(1,o/40));this.beam.scale.set(f,1,f)}}};function Fb(s){try{let t=s.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");return String(e&&t.getParameter(e.UNMASKED_RENDERER_WEBGL)||t.getParameter(t.RENDERER)||"")}catch{return""}}function _m(s,{mobile:t=!1}={}){let e=Fb(s).toLowerCase(),i=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||8,r=s.capabilities?.maxTextureSize||4096;return/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/.test(e)?"low":t?(/apple gpu|apple a1[5-9]|apple m\d/.test(e)||/adreno \(tm\) (7[3-9]\d|8\d\d)|mali-g7[1-9]|mali-g[89]\d|immortalis/.test(e))&&n>=4?"medium":"low":n<=2||i<=2||r<8192?"low":/nvidia|geforce|quadro|rtx|gtx|radeon rx|radeon pro|radeon \(tm\) rx|apple m\d|apple gpu/.test(e)?"high":/intel.*(iris|arc|xe)|radeon/.test(e)?i>=8&&n>=8?"high":"medium":/intel|uhd|hd graphics|mali|adreno|powervr|videocore|mesa/.test(e)||i<=4||n<=4?"medium":"high"}var zb=9.81,Os=new A,bm={x:0,z:0},Ji=class{constructor(t,e){this.game=t,this.type=e.type,this.name=e.name,this.root=new ot,this.root.rotation.order="YXZ",this.body=new ot,this.root.add(this.body),t.scene.add(this.root),this.pos=new A,this.heading=0,this.pitch=0,this.roll=0,this.y=0,this.vy=0,this.vPitch=0,this.vRoll=0,this.speed=0,this.accel=0,this.steer=0,this.yawRate=0,this.engineOn=!1,this.rpm=0,this.engineLoad=0,this.gear=1,this.handbrake=!0,this.occupied=!1,this.colliders=e.colliders||[{x:0,z:0,r:1.5}],this.contacts=e.contacts||[{x:1,z:2},{x:-1,z:2},{x:1,z:-2},{x:-1,z:-2}],this.drive=Object.assign({maxSpeed:12,reverseSpeed:4,accel:2.6,brake:7,wheelbase:4,maxSteer:.6,steerRate:1.8,climb:.7,mass:14},e.drive||{}),this.seat=e.seat||new A(.4,2.4,1.5),this.door=e.door||new A(1.4,0,1.4),this.camHeight=e.camHeight||2.4,this.camDist=e.camDist||11,this.idleTimer=0,this.horn=0,this.beacon=!1,this.bumpCooldown=0,this.distance=0,this.lastSurface="grass",this._out={nx:0,nz:0},this.wheels=[],this.boundR=e.boundR||5}toWorld(t,e,i=bm){let n=Math.cos(this.heading),r=Math.sin(this.heading);return i.x=this.pos.x+t*n+e*r,i.z=this.pos.z-t*r+e*n,i}toLocal(t,e,i=bm){let n=Math.cos(this.heading),r=Math.sin(this.heading),o=t-this.pos.x,a=e-this.pos.z;return i.x=o*n-a*r,i.z=o*r+a*n,i}forward(){return{x:Math.sin(this.heading),z:Math.cos(this.heading)}}place(t,e,i){this.pos.set(t,0,e),this.heading=i,this.speed=0,this._settle(1,!0),this.applyTransform()}_settle(t,e=!1){let i=this.game.world.terrain,n=0,r=0,o=0,a=this.contacts.length,l=this._hs||(this._hs=new Float32Array(a));for(let w=0;w<a;w++){let b=this.contacts[w],S=this.toWorld(b.x,b.z),C=i.heightAt(S.x,S.z);this.extraGround&&(C=Math.max(C,this.extraGround(S.x,S.z,C))),l[w]=C,n+=b.x,r+=b.z,o+=C}let c=n/a,h=r/a,u=o/a,f=0,d=0,p=0,x=0;for(let w=0;w<a;w++){let b=this.contacts[w],S=b.x-c,C=b.z-h,R=l[w]-u;f+=S*S,d+=C*C,p+=S*R,x+=C*R}let m=f>1e-6?p/f:0,g=d>1e-6?x/d:0,y=u-m*c-g*h,_=0;for(let w=0;w<a;w++){let b=this.contacts[w],S=y+m*b.x+g*b.z;_=Math.max(_,l[w]-S)}y+=_*.75;let v=Math.atan(g)+Z(this.accel*.006,-.03,.03),M=Math.atan(m)+Z(-this.yawRate*this.speed*.004,-.04,.04);if(e)this.y=y,this.pitch=v,this.roll=M,this.vy=this.vPitch=this.vRoll=0;else{let w=this.springK||140,b=this.springC||17;this.vy+=((y-this.y)*w-this.vy*b)*t,this.y+=this.vy*t,this.y<y-.08&&(this.y=y-.08,this.vy=Math.max(0,this.vy)),this.y>y+.6&&(this.y=y+.6);let S=(this.springK||140)*.8,C=(this.springC||17)*.9;this.vPitch+=((v-this.pitch)*S-this.vPitch*C)*t,this.pitch+=this.vPitch*t,this.vRoll+=((M-this.roll)*S-this.vRoll*C)*t,this.roll+=this.vRoll*t}this.groundSlope=g,this.groundY=y,this._contactHeights=l}applyTransform(){this.root.position.set(this.pos.x,this.y,this.pos.z),this.root.rotation.set(-this.pitch,this.heading,this.roll,"YXZ"),this.pos.y=this.y}surfaceAt(){let e=this.game.world.terrain.matAt(this.pos.x,this.pos.z);return e===3?"road":e===2?"gravel":e===1?"dirt":e===4?"sand":"grass"}driveWheeled(t,e,i,n){let r=this.drive,o=this.surfaceAt();this.lastSurface=o;let a=o==="road"?.012:o==="gravel"?.03:o==="dirt"||o==="sand"?.06:.045,l=this.speed,c=0,h=Math.abs(this.speed)>.3;if(e>.02?this.speed<-.3?c=r.brake*e:c=r.accel*e*Z(1.15-this.speed/r.maxSpeed,0,1):e<-.02&&(this.speed>.3?c=-r.brake*-e:c=-r.accel*.8*-e*Z(1.1+this.speed/r.reverseSpeed,0,1)),Math.abs(e)>.02&&Math.abs(this.speed)<3){let M=Math.max(0,(this.groundSlope||0)*Math.sign(e));c+=e*Math.min(3.4,1+M*5)*(1-Math.abs(this.speed)/3)}n&&(c=-Math.sign(this.speed)*r.brake*1.3);let u=-zb*Math.sin(Math.atan(this.groundSlope||0))*.55;(Math.abs(e)>.02||h)&&(c+=u),this.speed+=c*t,this.speed-=this.speed*(a+Math.abs(this.speed)*.002)*t*3,Math.abs(e)<.02&&!n&&(this.speed=Ae(this.speed,0,(.6+a*8)*t)),Math.abs(e)<.02&&Math.abs(this.speed)<.35&&(this.speed=0),n&&Math.abs(this.speed)<.4&&(this.speed=0),this.speed=Z(this.speed,-r.reverseSpeed,r.maxSpeed);let f=(this.groundSlope||0)*Math.sign(this.speed);f>r.climb&&(this.speed*=Math.max(0,1-(f-r.climb)*12*t)),this.accel=(this.speed-l)/Math.max(t,1e-4);let d=r.maxSteer*(1-Z(Math.abs(this.speed)/r.maxSpeed,0,1)*.55);this.steer=Ae(this.steer,-i*d,r.steerRate*t),this.yawRate=this.speed*Math.tan(this.steer)/r.wheelbase,this._integrate(t);let p=r.gears||[0,2.8,5.2,8,11.5,15,19],x=Math.abs(this.speed),m=1;for(;m<p.length-1&&x>p[m];)m++;this.gear=this.speed<-.1?-1:m;let g=p[m-1],y=p[m],_=Z((x-g)/(y-g),0,1),v=Math.max(750+Math.abs(e)*500*(x<.5?1:.3),900+_*1250);this.rpm=be(this.rpm||750,this.engineOn?v:0,6,t),this.engineLoad=be(this.engineLoad,Z(Math.abs(e)*(.55+Math.max(0,f)*2)+(c>0?.2:0),0,1),5,t)}driveTracked(t,e,i,n,r){let o=e*n,a=this.speed,l=(this.groundSlope||0)*Math.sign(o||this.speed),c=o;l>(this.drive.climb||.7)&&(c*=.2),this.speed=Ae(this.speed,c,(Math.abs(c)>Math.abs(this.speed)?1.6:3.5)*t),this.accel=(this.speed-a)/Math.max(t,1e-4),this.yawRate=Ae(this.yawRate,-i*r*(e<-.1?-1:1),2.2*t),this.trackL=this.speed-this.yawRate*1.15,this.trackR=this.speed+this.yawRate*1.15,this.lastSurface=this.surfaceAt(),this._integrate(t);let h=Math.max(Math.abs(e),Math.abs(i));this.rpm=be(this.rpm||750,this.engineOn?900+h*900+(this.hydraulicDemand||0)*700:0,5,t),this.engineLoad=be(this.engineLoad,Z(h*.6+(this.hydraulicDemand||0)*.6,0,1),5,t)}_integrate(t){let e=this.pos.x,i=this.pos.z,n=this.heading;this.heading=ks(this.heading+this.yawRate*t);let r=this.forward();if(this.pos.x+=r.x*this.speed*t,this.pos.z+=r.z*this.speed*t,this.distance+=this.speed*t,this.resolveCollisions()){let a=Math.abs(this.speed);a>2.2&&this.bumpCooldown<=0&&(this.game.audio?.play("bump",{pos:this.pos,volume:Z(a/8,.3,1)}),this.game.rig.shake=Math.min(1,a/6),this.bumpCooldown=.6);let l=this.pos.x-e,c=this.pos.z-i,h=l*r.x+c*r.z;if(Math.abs(this.speed)*t>1e-5){let u=Z(h/(this.speed*t),-.5,1);this.speed*=Math.max(0,u)*.6}Math.abs(this.yawRate)>.01&&Math.abs(h)<1e-4&&(this.heading=n+(this.heading-n)*.5)}this.bumpCooldown>0&&(this.bumpCooldown-=t)}resolveCollisions(){let t=!1,e=this.game.world;for(let i=0;i<2;i++)for(let n of this.colliders){let r=this.toWorld(n.x,n.z);Os.set(r.x,0,r.z);let o=Os.x,a=Os.z,l=e.collide(Os,n.r,this._out);l=this.game.collideWithVehicles(Os,n.r,this)||l,l&&(this.pos.x+=Os.x-o,this.pos.z+=Os.z-a,t=!0)}return t}collideCircle(t,e){let i=t.x-this.pos.x,n=t.z-this.pos.z;if(i*i+n*n>(this.boundR+e)*(this.boundR+e))return!1;let r=!1;for(let o of this.colliders){let a=this.toWorld(o.x,o.z),l=t.x-a.x,c=t.z-a.z,h=e+o.r,u=l*l+c*c;if(u<h*h){let f=Math.sqrt(u)||1e-4;t.x+=l/f*(h-f),t.z+=c/f*(h-f),r=!0}}return r}updateWheels(t){let e=this.game.world.terrain;for(let i of this.wheels){i.spin=(i.spin||0)+this.speed*t/i.r*(i.side||1),i.obj.rotation.x=i.spin,i.steer&&(i.pivot.rotation.y=this.steer*i.steer);let n=this.toWorld(i.x,i.z),r=e.heightAt(n.x,n.z),o=this.y+Math.tan(this.pitch)*i.z+Math.tan(this.roll)*i.x,a=Z(r-o,-.16,.16);i.pivot.position.y=i.y+be(i.pivot.position.y-i.y,a,18,t)}}startEngine(){this.engineOn||(this.engineOn=!0,this.rpm=400,this.game.audio?.play("engineStart",{pos:this.pos,volume:.9}))}stopEngine(){this.engineOn=!1}enter(){this.occupied=!0,this.handbrake=!1,this.startEngine(),this.idleTimer=0}exit(){this.occupied=!1,this.handbrake=!0,Math.abs(this.speed)<3&&(this.speed=0),this.idleTimer=0}doorWorld(){let t=this.toWorld(this.door.x,this.door.z);return{x:t.x,z:t.z}}cabWorld(){this.root.updateMatrixWorld(!0);let t=this.seatObject?this.seatObject.getWorldPosition(new A):this.root.localToWorld(this.seat.clone()),e=this.seatObject?this.seatObject.getWorldQuaternion(new ti):this.root.getWorldQuaternion(new ti);return{pos:t,quat:e}}focus(){return{pos:this.pos,heading:this.heading,speed:this.speed,height:this.camHeight,follow:!0,cab:this.cabWorld(),accel:this.accel||0,vy:this.vy||0}}effects(t){let e=this.game.dirt;if(!e)return;if(this.engineOn&&this.exhaust){this._smokeT=(this._smokeT||0)-t;let n=this.engineLoad||0;if(this._smokeT<=0){this._smokeT=.32-n*.22+Math.random()*.1;let r=this.exhaustWorld(),o=.32-n*.12;e.puff(r.x,r.y,r.z,1,.35+n*.5,[o,o,o*1.02],.18+n*.3,1.4)}}let i=Math.abs(this.speed);if(i>4&&(this.lastSurface==="dirt"||this.lastSurface==="gravel"||this.lastSurface==="sand")&&(this._dustT=(this._dustT||0)-t*i*.25,this._dustT<=0)){this._dustT=1;let n=this.toWorld((Math.random()-.5)*2,-2.5,{});e.puff(n.x,this.pos.y+.2,n.z,1,1.6,[.62,.55,.45],.22,.3)}}exhaustWorld(){let t=this.exhaust,e=this._exv||(this._exv=new A);return e.copy(t.pos),(t.parent||this.root).updateMatrixWorld(!1),e.applyMatrix4((t.parent||this.root).matrixWorld)}baseUpdate(t){this.effects(t),this.occupied||(this.engineOn&&(this.idleTimer+=t,this.idleTimer>25&&this.stopEngine()),this.rpm=be(this.rpm,this.engineOn?750:0,3,t),this.engineLoad=be(this.engineLoad,0,3,t))}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm}}serialize(){return{x:+this.pos.x.toFixed(2),z:+this.pos.z.toFixed(2),h:+this.heading.toFixed(3)}}restore(t){t&&this.place(t.x,t.z,t.h)}};var Qi={wheelR:.53,axles:[2.75,-1.3,-2.7],trackX:1.02};function ju(){return[{x:0,z:3.3,r:1.25},{x:0,z:1.3,r:1.25},{x:0,z:-.8,r:1.25},{x:0,z:-2.8,r:1.25}]}function Ho(){let s=[];for(let t of Qi.axles)for(let e of[Qi.trackX,-Qi.trackX])s.push({x:e,z:t});return s}function Go(s,t,e={}){let i=Ut(),n=s.body,r=new ot;n.add(r);for(let h of[.48,-.48])z(.22,.3,7.6,i.steelDark,r,h,.98,-.3);for(let h of[-3.6,-2,-.4,1.2,2.6])z(.96,.12,.14,i.steelDark,r,0,.98,h);for(let h of[1.02,-1.02])z(.66,.06,2.75,i.steelDark,r,h,1.36,-2),z(.66,.4,.06,i.black,r,h,1.17,-3.4);Sn(.3,1.2,14,i.steel,r,.85,.95,.6),z(.5,.45,.7,i.black,r,-.85,.95,.6),Sn(.15,.9,10,i.steelDark,r,-.75,.86,-.6),z(2.3,.12,.12,i.steelDark,r,0,.62,-3.95);for(let h of[.95,-.95])z(.3,.12,.05,i.tailLens,r,h,.85,-4),z(.05,.3,.05,i.steelDark,r,h*.6,.75,-3.95);let o=new ot;o.position.set(0,0,3.2),n.add(o),Qe(2.45,1.5,1.9,.14,t,o,0,1.92,0),Qe(2.45,.62,1.9,.1,t,o,0,2.95,-.05);let a=z(2.2,.95,.05,i.glassDark,o,0,2.86,.94);a.rotation.x=-.08;for(let h of[1,-1])z(.05,.75,1,i.glassDark,o,h*1.23,2.86,.25),z(.04,.95,.04,i.black,o,h*1.23,2,-.05),z(.05,.06,.25,i.steel,o,h*1.25,2.25,.5),z(.05,.05,.5,i.black,o,h*1.35,2.9,.8).rotation.y=h*.4,z(.06,.55,.28,i.black,o,h*1.55,2.75,.85),z(.5,.05,.3,i.steel,o,h*1.05,.72,.3),z(.5,.05,.3,i.steel,o,h*1.05,1.05,.3);z(1.5,.7,.06,i.black,o,0,1.75,.97);for(let h=0;h<6;h++)z(1.4,.03,.03,i.steel,o,0,1.47+h*.11,1).castShadow=!1;Qe(2.5,.38,.32,.06,i.steelDark,o,0,.95,.9);for(let h of[1,-1])z(.42,.18,.06,i.lightLens,o,h*.85,1.02,1.06),z(.18,.1,.06,i.beacon,o,h*1.12,1.02,1.06);z(2.3,.06,.32,t,o,0,3.32,1).rotation.x=-.15,s.beaconMesh=Tn(Se(.1,.12,.18,12,i.beacon,o,.6,3.37,-.3)),s.beaconMesh2=Tn(Se(.1,.12,.18,12,i.beacon,o,-.6,3.37,-.3)),Se(.08,.08,1.7,10,i.steel,n,-1.05,2.7,2.15),s.exhaust={pos:new A(-1.05,3.6,2.15),parent:null},Se(.16,.16,.9,12,i.black,n,1.05,2.9,2.15);let l=new $t({map:wr(e.brand||"HARDHAT",{color:e.brandColor||"#1b1b1b",font:"900 70px Arial Black, Arial, sans-serif"}),transparent:!0,roughness:.5});for(let h of[1,-1]){let u=new kt(new Je(1.1,.28),l);u.position.set(h*1.235,1.8,3.35),u.rotation.y=h*Math.PI/2,n.add(u)}ue(r),z(.5,.12,.5,i.seat,o,.55,1.95,-.25);let c=Se(.2,.2,.04,16,i.black,o,.55,2.35,.45);c.rotation.x=-1,s.seatObject=new De,s.seatObject.position.set(.55,3,.05),o.add(s.seatObject);for(let h=0;h<Qi.axles.length;h++){let u=Qi.axles[h];for(let f of[1,-1]){let d=new ot;d.position.set(f*Qi.trackX,Qi.wheelR,u),d.userData.keep=!0,n.add(d);let p=h===0?.42:.68,x=pc(i,Qi.wheelR,p,{rimMat:e.rimMat});d.add(x),s.wheels.push({obj:x,pivot:d,r:Qi.wheelR,x:f*Qi.trackX,z:u,y:Qi.wheelR,steer:h===0?1:0})}z(1.9,.14,.14,i.steelDark,n,0,Qi.wheelR,u)}}var zc=class extends Ji{constructor(t){super(t,{type:"truck",name:"Dump Truck",colliders:ju(),contacts:Ho(),drive:{maxSpeed:15,reverseSpeed:4.5,accel:2.4,brake:7,wheelbase:4.75,maxSteer:.6,steerRate:1.6},door:new A(2,0,3.3),camHeight:2.8,camDist:13,boundR:5}),this.springK=120,this.springC=14,this.tip=0,this.tipVel=0,this.capacity=10,this.flowOut=[],this.outRate=0,this.build(),t.dirt.receivers.add(this)}build(){let t=Ut();Go(this,t.paintOrange,{brand:"HARDHAT",rimMat:t.rim});let e=new ot;e.position.set(0,1.32,-3.78),e.userData.keep=!0,this.body.add(e),this.bed=e;let i=t.paintYellow,n=5.35,r=2.38,o=1.2;this.bedDim={L:n,W:r,H:o,floor:.12},z(r,.12,n,t.steelDark,e,0,.06,n/2);for(let h of[1,-1]){z(.08,o,n,i,e,h*(r/2-.04),o/2+.1,n/2),z(.14,.12,n,i,e,h*(r/2+.02),o+.12,n/2);for(let u=1;u<6;u++)z(.06,o-.2,.08,i,e,h*(r/2+.03),o/2+.1,u*(n/6))}z(r,o+.25,.1,i,e,0,(o+.25)/2+.1,n-.05),z(r,.08,.7,i,e,0,o+.38,n+.3);for(let h of[.48,-.48])z(.16,.16,n,t.steelDark,e,h,-.08,n/2);let a=new ot;a.position.set(0,o+.1,0),e.add(a),z(r-.04,o,.08,i,a,0,-o/2,-.05);for(let h of[-.7,0,.7])z(.08,o-.1,.06,i,a,h,-o/2,-.11);this.gate=a;let l=9,c=21;this.heap=new Ec(l,c,(r-.16)/l,t.dirt),this.heap.mesh.scale.z=(n-.15)/(c*this.heap.cell),this.heap.mesh.position.set(0,.13,n/2),e.add(this.heap.mesh),this.ram=new ji(this.body,t,.12,.08,t.steelDark),this.gate.userData.keep=!0,this.heap.mesh.userData.keep=!0,ue(this.bed),ue(this.body),this._ramA=new A(0,.95,.75),this._ramB=new A,this._inv=new te,this._lp=new A}catchPacket(t){if(t.mat==="concrete")return!1;let e=this._lp.set(t.x,t.y,t.z);if(Math.abs(t.x-this.pos.x)>7||Math.abs(t.z-this.pos.z)>7)return!1;this._inv.copy(this.bed.matrixWorld).invert(),e.applyMatrix4(this._inv);let{L:i,W:n,floor:r}=this.bedDim;if(Math.abs(e.x)>n/2+.4||e.z<-.15||e.z>i+.1)return!1;e.x=Z(e.x,-n/2+.08,n/2-.08),e.z=Z(e.z,.08,i-.1);let o=(e.z-i/2)/this.heap.mesh.scale.z,a=r+this.heapHeight(e.x,o);return e.y>a+.12||e.y<r-.6||this.heap.volume()>this.capacity*1.18?!1:(this.heap.addAt(e.x,o,t.vol),t.mat!==Ht.DIRT&&t.mat!==Ht.GRASS?this.heap.mat=t.mat:this.heap.volume()<.3&&(this.heap.mat=Ht.DIRT),this.game.audio?.play("dirtThud",{pos:this.pos,volume:Z(t.vol*12,.2,.7)}),!0)}heapHeight(t,e){let i=this.heap,n=Z(Math.floor(t/i.cell+i.nx/2),0,i.nx-1),r=Z(Math.floor(e/i.cell+i.nz/2),0,i.nz-1);return i.h[r*i.nx+n]}load(){return this.heap.volume()}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0;if(e){let d=e.axis("move"),p=e.axis("tool"),x=e.axis("aux");i=d.y,n=d.x,r=e.down("action"),o=p.y||x.x}let a=this.heap.volume(),l=this.engineBoost||1;this.drive.accel=2.5*l/(1+a/14),this.drive.maxSpeed=this.tip>.06?2.2:15*(.85+.15*l),this.driveWheeled(t,i,n,r||!this.occupied&&!0),this.tipVel=Ae(this.tipVel,o*(o>0?.24:.36),1.5*t);let c=this.tip;this.tip=Z(this.tip+this.tipVel*t,0,.9),(this.tip===0||this.tip===.9)&&(this.tipVel=0),this.tipMoving=Math.abs(this.tip-c)>1e-5,this.bed.rotation.x=-this.tip,this.gate.rotation.x=Math.min(this.tip*1.15,1.1),this._settle(t),this.applyTransform(),this.updateWheels(t),this.root.updateMatrixWorld(!0),this.bed.updateMatrix(),this._ramB.set(0,-.05,3.9).applyMatrix4(this.bed.matrix),this.ram.set(this._ramA,this._ramB,.9),this.heap.tip(t,this.tip,this.flowOut);let h=0;if(this.flowOut.length){let d=this.bed.matrixWorld,p=Math.sin(this.heading)*this.speed,x=Math.cos(this.heading)*this.speed;this._acc=this._acc||new Float32Array(3);for(let m of this.flowOut){let g=Z(Math.floor(m.x/this.bedDim.W*3+1.5),0,2);this._acc[g]+=m.vol,h+=m.vol}for(let m=0;m<3;m++)if(this._acc[m]>.035){let g=(m-1)*.7,y=this._lp.set(g,.35,-.25).applyMatrix4(d),_=this._lp2||(this._lp2=new A);_.set(0,0,-1).transformDirection(d),this.game.dirt.emit(y.x,y.y,y.z,p+_.x*1.1,-.2,x+_.z*1.1,this._acc[m],this.heap.mat,this),this._acc[m]=0}}this.outRate=be(this.outRate,h/t,6,t),this.heap.syncMesh(0);let u=Ut();this.heap.mesh.material=this.heap.mat===Ht.GRAVEL?u.gravel:this.heap.mat===Ht.SAND?u.sand:u.dirt;let f=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9)):.1;this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=f)}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm,load:this.heap.volume(),capacity:this.capacity,tip:this.tip,mat:this.heap.mat}}serialize(){return{...super.serialize(),heap:Array.from(this.heap.h,t=>Math.round(t*100)),hm:this.heap.mat,tip:+this.tip.toFixed(3)}}restore(t){if(super.restore(t),!!t){if(t.heap&&t.heap.length===this.heap.h.length)for(let e=0;e<t.heap.length;e++)this.heap.h[e]=t.heap[e]/100;this.heap.mat=t.hm??Ht.DIRT,this.heap.dirty=!0,this.tip=t.tip||0}}};var Uc=class extends Ji{constructor(t){super(t,{type:"delivery",name:"Delivery",colliders:[],contacts:Ho(),boundR:0});let e=Ut();Go(this,e.paintGreen,{brand:"VALLEY PREFAB",brandColor:"#ffffff",rimMat:e.rim});let i=this.body;z(2.45,.16,6.4,e.wood,i,0,1.42,-1);for(let n of[1,-1])for(let r=-4;r<=2;r+=1.5)z(.08,.9,.08,e.steelDark,i,n*1.18,1.95,r);this.cargo=z(2.2,1.4,5.6,new $t({color:3894927,roughness:.8}),i,0,2.2,-1.1),this.cargo.userData.keep=!0,ue(i),this.springK=120,this.springC=14,this.root.visible=!1,this.state="idle",this.path=[],this.target=0}dispatch(t,e){let n=t.def.access.x,r=t.def.access.z<0?-1:1;this.plot=t,this.onArrive=e,Math.abs(t.def.access.z)>6?(this.path=[{x:-104,z:1.9},{x:-54,z:1.9},{x:-51.6,z:-6},{x:-51.6,z:t.def.access.z},{x:-51.6,z:t.def.access.z-10},{x:-51.6,z:-86}],this.stopIndex=3):(this.path=[{x:-104,z:1.9},{x:n-6,z:1.9},{x:n+2,z:1.9},{x:112,z:1.9}],this.stopIndex=2),this.place(this.path[0].x,this.path[0].z,Math.PI/2),this.root.visible=!0,this.cargo.visible=!0,this.engineOn=!0,this.rpm=900,this.target=1,this.state="driving",this.waitT=0,this.side=r}progress(){if(this.state!=="driving"||!this.path.length)return 1;let t=this.path[this.stopIndex],e=Math.hypot(t.x-this.path[0].x,t.z-this.path[0].z)+1;return Z(1-Math.hypot(t.x-this.pos.x,t.z-this.pos.z)/e,0,1)}update(t){if(this.state==="idle")return;this.baseUpdate(t),this.occupied=!0;let e=0,i=0;if(this.state==="driving"||this.state==="leaving"){let n=this.path[this.target],r=n.x-this.pos.x,o=n.z-this.pos.z,a=Math.hypot(r,o),l=Math.atan2(r,o),c=Gn(this.heading,l);i=Z(-c*2.2,-1,1);let h=this.state==="driving"&&this.target===this.stopIndex,u=h?Z(a*.7,0,13):Math.abs(c)>.4?5:13;if(e=this.speed<u?.8:this.speed>u+1?-.6:0,a<(h?1.2:4)&&(h?(this.state="unloading",this.speed=0,this.waitT=0):this.target++,this.target>=this.path.length)){this.state="idle",this.root.visible=!1,this.engineOn=!1;return}}else this.state==="unloading"&&(this.waitT+=t,e=0,this.waitT>1.2&&this.cargo.visible&&(this.cargo.visible=!1,this.game.audio?.play("panelDown",{pos:this.pos,volume:.8}),this.onArrive&&this.onArrive()),this.waitT>3&&(this.state="leaving",this.target=this.stopIndex+1));this.driveWheeled(t,e,i,this.state==="unloading"),this._settle(t),this.applyTransform(),this.updateWheels(t)}collideCircle(){return!1}resolveCollisions(){return!1}};var Vo=class{constructor(t,e,i){if(this.game=t,this.kind=e,this.group=new ot,Object.assign(this,Oo(this.group,i)),this.pos=new A,this.home=new A,this.heading=0,this.homeHeading=0,this.speed=0,this.phase=Math.random()*10,this.walk=0,this.state="idle",e==="shovel"||e==="rake"){let n=Ut(),r=new ot;Se(.02,.02,1.4,6,n.wood,r,0,-.1,0),e==="shovel"?z(.24,.3,.03,n.steelWorn,r,0,-.85,.02):z(.4,.05,.06,n.steelWorn,r,0,-.8,.04),r.position.set(0,-.55,.05),r.rotation.x=.25,ue(r),this.armR.add(r)}t.scene.add(this.group),this.group.visible=!1}setHome(t,e,i){this.home.set(t,0,e),this.homeHeading=i,this.group.visible||(this.pos.set(t,this.ground(t,e),e),this.heading=i),this.group.visible=!0}ground(t,e){return this.game.groundAt(t,e)}update(t,e){if(!this.group.visible)return;let i=this.game,n=0,r=0,o=1e9;for(let m of[...i.vehicles,i.delivery]){if(!m||!m.pos||m.root&&!m.root.visible)continue;let g=this.pos.x-m.pos.x,y=this.pos.z-m.pos.z,_=Math.hypot(g,y)||.01,v=_-(m.boundR||4)*.55;if(o=Math.min(o,v),v<3.5){let M=(3.5-v)/3.5;n+=g/_*M,r+=y/_*M}}let a=this.home.x,l=this.home.z;if(o<3.5){let m=Math.hypot(n,r)||1;if(a=this.pos.x+n/m*4,l=this.pos.z+r/m*4,this.state="dodge",this.dodgeT=(this.dodgeT||0)+t,this.dodgeT>3&&this.crew){let g=this.crew.freeSpot(this.pos.x,this.pos.z);g&&(this.pos.set(g.x,this.ground(g.x,g.z),g.z),this.home.set(g.x,0,g.z)),this.dodgeT=0}}else if(this.kind==="banksman"&&e&&e.load&&e.mode==="work"){let m=e.load.slot,g=m.x-e.pos.x,y=m.z-e.pos.z,_=Math.hypot(g,y)||1;a=m.x+y/_*4.5,l=m.z-g/_*4.5,this.state="signal"}else this.state="idle";this.state!=="dodge"&&(this.dodgeT=0);let c=a-this.pos.x,h=l-this.pos.z,u=Math.hypot(c,h),f=u>.4?Math.min(this.state==="dodge"?3.2:1.6,u*1.5):0;this.speed=be(this.speed,f,6,t),u>.05&&(this.pos.x+=c/u*this.speed*t,this.pos.z+=h/u*this.speed*t),i.world.collide(this.pos,.35),this.pos.y=this.ground(this.pos.x,this.pos.z);let d=this.homeHeading;this.speed>.2?d=Math.atan2(c,h):this.state==="signal"&&e?d=Math.atan2(e.hook.x-this.pos.x,e.hook.z-this.pos.z):this.kind!=="banksman"&&i.active&&Math.hypot(i.active.pos.x-this.pos.x,i.active.pos.z-this.pos.z)<25&&(d=Math.atan2(i.active.pos.x-this.pos.x,i.active.pos.z-this.pos.z)),this.heading=vr(this.heading,d,4,t),this.phase+=t,this.walk+=t*this.speed*3.2;let p=Z(this.speed/1.6,0,1),x=Math.sin(this.walk)*p*.6;if(Mc(this,this.walk,p,{keepArms:!0}),this.state==="signal"&&this.speed<.3)this.armL.rotation.set(0,0,-2.6+Math.sin(this.phase*2)*.15),this.armR.rotation.set(-1.2+Math.sin(this.phase*3)*.5,0,0);else if(this.speed<.3&&(this.kind==="shovel"||this.kind==="rake")){let m=Math.sin(this.phase*1.7);this.armR.rotation.set(-.5+m*.35,0,0),this.armL.rotation.set(-.7+m*.3,0,-.2),this.body.rotation.x=.15+m*.08}else this.armL.rotation.set(-x*.8,0,.11),this.armR.rotation.set(x*.8,0,-.11),this.elbowL.rotation.x=-.25,this.elbowR.rotation.x=-.25,this.body.rotation.x=0;this.head.rotation.y=Math.sin(this.phase*.4)*.4,this.group.position.copy(this.pos),this.group.rotation.y=this.heading}},Oc=class{constructor(t){this.game=t;let e=Ut(),i=new $t({color:14217256,roughness:.6}),n=new $t({color:16053492,roughness:.35});this.workers=[new Vo(t,"shovel",{}),new Vo(t,"rake",{vest:i}),new Vo(t,"banksman",{vest:i,hat:n})],this.plot=null,this.state="",this.checkT=0;for(let r of this.workers)r.crew=this}clear(t,e){let i=this.game;for(let r of[...i.vehicles,i.delivery])if(!(!r||!r.pos||r.root&&!r.root.visible)&&Math.hypot(t-r.pos.x,e-r.pos.z)-(r.boundR||4)*.55<4.5)return!1;let n=this.plot;return!(n&&(n.state==="dig"||n.state==="pour")&&n.inPit(t,e,.8)||i.world.collide({x:t,z:e},.6))}freeSpot(t,e){let i=this.plot,n=i?i.def.x:t,r=i?i.def.z:e,o=i?i.lot.hx+1:6,a=i?i.lot.hz+1:6,l=null,c=1/0;for(let h=0;h<28;h++){let u=h/28*Math.PI*2,f=Math.min(o/Math.abs(Math.cos(u)||1e-6),a/Math.abs(Math.sin(u)||1e-6))*.85,d=n+Math.cos(u)*f,p=r+Math.sin(u)*f;if(!this.clear(d,p)||this.workers.some(m=>m.home&&Math.hypot(m.home.x-d,m.home.z-p)<2.5&&m.home.x!==t))continue;let x=Math.hypot(d-t,p-e);x<c&&(c=x,l={x:d,z:p})}return l}update(t){let e=this.game,i=e.jobs.plot;if((i!==this.plot||i&&i.state!==this.state)&&(this.plot=i,this.state=i?i.state:"",this.place(i)),this.checkT-=t,this.checkT<=0&&this.plot){this.checkT=1.5;for(let n of this.workers){if(!n.group.visible||this.clear(n.home.x,n.home.z))continue;let r=this.freeSpot(n.home.x,n.home.z);r&&n.home.set(r.x,0,r.z)}}for(let n of this.workers)n.update(t,e.crane)}place(t){if(!t||t.state==="done"||t.state==="locked"){for(let o of this.workers)o.group.visible=!1;return}let e=t.design.W,i=t.design.D,n={dig:[[e/2+1.6,-i/2-1.2],[-e/2-1.4,-i/2+1],[e/2+2.5,i/2+2]],pour:[[e/2+1.2,0],[-e/2-1.2,-i/4],[e/2+2.5,i/2+2.5]],other:[[e/2+2.2,-i/2-1.5],[-e/2-1,-i/2-1.6],[e/2+1.8,i/2+1.8]]},r=n[t.state]||n.other;this.plot=t,this.workers.forEach((o,a)=>{let[l,c]=r[a],h=t.toWorld(l,c);this.clear(h.x,h.z)||(h=this.freeSpot(h.x,h.z)||h);let u=t.toWorld(0,0);o.setHome(h.x,h.z,Math.atan2(u.x-h.x,u.z-h.z))})}};var tn=5.2,mn=2.7,Bc=1.3,Cr=new A(-.2,.62,.95),Ub=1,en={boom:[-.7,1.05],stick:[.42,2.62],bucket:[-.95,2.7]},Hc=[];for(let s of[-.36,0,.36])for(let[t,e,i]of[[.42,.28,.3],[.82,.3,.3],[1.14,.12,.26]])Hc.push({p:new A(s,e,t),r:i});var Gc=class extends Ji{constructor(t){super(t,{type:"excavator",name:"Excavator",colliders:[{x:.85,z:1.35,r:.95},{x:-.85,z:1.35,r:.95},{x:.85,z:-1.35,r:.95},{x:-.85,z:-1.35,r:.95}],contacts:(()=>{let e=[];for(let i of[1.15,-1.15])for(let n of[-1.7,-.85,0,.85,1.7])e.push({x:i,z:n});return e})(),drive:{climb:.9},door:new A(2.2,0,.6),camHeight:3,camDist:13,boundR:3.5}),this.springK=220,this.springC=30,this.swing=0,this.boomElev=.4,this.stickAng=2.2,this.bucketAng=2.2,this.vel={swing:0,boom:0,stick:0,bucket:0,r:0,y:0,phi:0},this.mode="drive",this.controlScheme="simple",this.fill=0,this.fillMat=Ht.DIRT,this.capacity=1.2,this.prevWant=0,this.prevHard=0,this.resist=0,this.spillAcc=0,this.digRate=0,this.spillRate=0,this.trackOffL=0,this.trackOffR=0,this.hydraulicDemand=0,this.lastTeeth=new A,this.mouth=new A,this.target={r:0,y:0,phi:0},this._spheres=Hc.map(e=>({x:0,y:0,z:0,r:e.r})),this._v=new A,this._carve={removed:0},this.build(),this.applyArm()}build(){let t=Ut(),e=t.paintYellow,i=this.body,n=new ot;i.add(n);for(let _ of[1,-1]){let v=_*1.15;z(.42,.42,3.1,t.steelDark,n,v,.44,0),z(.2,.3,2.6,t.steelDark,n,v-_*.25,.5,0),ci(.37,.46,18,t.steelDark,n,v,.445,-1.72),ci(.37,.46,18,t.steelDark,n,v,.445,1.72);for(let M=0;M<5;M++)ci(.11,.4,10,t.steel,n,v,.19,-1.15+M*.575);for(let M of[-.6,.6])ci(.09,.3,8,t.steel,n,v,.72,M);ci(.18,.5,8,t.steelWorn,n,v,.445,-1.72)}z(1.5,.45,2.1,t.steelDark,n,0,.62,0),Se(.95,.95,.14,24,t.steelDark,n,0,.92,0),z(2.6,.55,.12,e,n,0,.35,2.38),z(2.5,.08,.14,t.steelWorn,n,0,.08,2.4);for(let _ of[1,-1]){let v=z(.12,.12,.7,e,n,_*.7,.42,2.05);v.rotation.x=.15}ue(n);let r=new _e(.6,.06,.19),o=new _e(.6,.05,.035);o.translate(0,-.05,0);let a=Ob(r,o);this.trackLen=2*3.44+2*Math.PI*.395,this.shoeCount=Math.round(this.trackLen/.205),this.shoes=[];for(let _ of[1,-1]){let v=new vn(a,t.steelWorn,this.shoeCount);v.castShadow=!0,v.receiveShadow=!0,v.position.x=_*1.15,v.frustumCulled=!1,i.add(v),this.shoes.push(v)}this._layTracks();let l=new ot;l.position.y=Ub,l.userData.keep=!0,i.add(l),this.house=l;let c=new ot;l.add(c),z(2.5,.24,3.75,t.steelDark,c,0,.12,-.35),Qe(2.5,.95,.85,.2,e,c,0,.7,-2.02);let h=new kt(new Je(2.3,.32),t.hazard);h.position.set(0,.62,-2.455),h.rotation.y=Math.PI,c.add(h),Qe(1.45,.78,1.95,.12,e,c,-.5,.62,-.9);for(let _=0;_<5;_++)z(.9,.02,.06,t.black,c,-.5,1.02,-1.5+_*.22).castShadow=!1;Qe(.95,.68,1.15,.1,e,c,-.74,.56,.82),Se(.07,.07,.6,10,t.black,c,-.95,1.3,-.55),Se(.09,.09,.08,10,t.steel,c,-.95,1.6,-.55),this.exhaust={pos:new A(-.95,1.7,-.55),parent:l};let u=new $t({map:wr("HV 220",{color:"#1b1b1b"}),transparent:!0,roughness:.5});for(let _ of[1,-1]){let v=new kt(new Je(1.2,.3),u);v.position.set(_*1.26,.82,-1.25),v.rotation.y=_*Math.PI/2,c.add(v)}let f=new ot;f.position.set(.72,.24,.55),c.add(f),z(.98,1.62,1.48,t.glassDark,f,0,.83,0);let d=[[.47,.72],[-.47,.72],[.47,-.72],[-.47,-.72]];for(let[_,v]of d)z(.07,1.64,.07,e,f,_,.83,v);Qe(1.04,.12,1.56,.04,e,f,0,1.68,-.02),z(1,.36,1.5,e,f,0,.18,0),z(.07,.07,1.46,e,f,.47,1,0),z(.02,.05,.2,t.steel,f,.5,.95,.2),z(.3,.05,.25,t.steel,c,1.32,.05,.6),z(.5,.12,.5,t.seat,f,0,.5,-.2),z(.5,.6,.12,t.seat,f,0,.82,-.45);for(let _ of[-1.7,-.2])Se(.025,.025,.45,6,t.steel,c,-.4,1.25,_);let p=Sn(.025,1.5,6,t.steel,c,-.4,1.47,-.95);p.castShadow=!1,this.beaconMesh=Se(.09,.11,.16,12,t.beacon,f,-.3,1.82,-.5),Tn(this.beaconMesh),this.seatObject=new De,this.seatObject.position.set(.72,1.56,.58),l.add(this.seatObject),z(.7,.5,.6,t.steelDark,c,Cr.x,Cr.y-.15,Cr.z-.1),ue(c);let x=new ot;x.position.copy(Cr),l.add(x),this.boom=x,fc([[-.35,-.25],[.4,-.4],[2.35,.42],[5.25,-.2],[5.42,.12],[5.2,.42],[2.6,1.22],[.25,.45],[-.4,.18]],.56,e,x,0,0,0,.03),ci(.17,.7,14,t.steelDark,x,0,0,0),ci(.15,.62,14,t.steelDark,x,0,0,tn),z(.58,.04,.6,t.black,x,0,.92,2.55).rotation.x=-.32;let m=new ot;m.position.set(0,0,tn),x.add(m),this.stick=m,fc([[-.85,.32],[-.62,.6],[.3,.3],[2.75,.16],[2.8,-.12],[.05,-.3],[-.82,-.02]],.42,e,m,0,0,0,.02),ci(.13,.5,12,t.steelDark,m,0,0,mn);let g=new ot;g.position.set(0,0,mn),m.add(g),this.bucket=g,this.buildBucket(g,t),this.rams={boomL:new ji(l,t,.1,.055),boomR:new ji(l,t,.1,.055),stick:new ji(x,t,.1,.055),bucket:new ji(m,t,.085,.045)};let y=new qe(1,14,10);this.fillMesh=oe(y,t.dirt,g,0,.36,.7),this.fillMesh.visible=!1,this.fillMesh.userData.keep=!0,m.userData.keep=!0,g.userData.keep=!0,ue(g),ue(m),ue(x)}buildBucket(t,e){let i=[[0,0],[-.06,.3],[.12,.6],[.52,.78],[.94,.64],[1.2,.34],[1.3,.08],[Bc+.02,-.02]],n=1.16,r=[],o=[];for(let c=0;c<i.length;c++){let[h,u]=i[c];r.push(-n/2,u,h,n/2,u,h)}for(let c=0;c<i.length-1;c++){let h=c*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let a=new Me;a.setAttribute("position",new Xt(r,3)),a.setIndex(o),a.computeVertexNormals();let l=e.paintYellow.clone();l.side=$e,oe(a,l,t);for(let c of[-1,1])fc(i,.04,e.paintYellow,t,c*(n/2+.02),0,0);z(n+.06,.05,.16,e.steelWorn,t,0,.02,Bc-.06);for(let c=0;c<5;c++)z(.09,.07,.26,e.steelWorn,t,-.46+c*.23,0,Bc+.1).scale.set(1,1,1);for(let c of[-1,1])z(.05,.4,.4,e.steelDark,t,c*.2,.15,.02);ci(.1,.5,10,e.steelDark,t,0,0,0)}_layTracks(){let t=new De,e=this.trackLen,i=.395,n=.445,r=1.72;for(let o=0;o<2;o++){let a=this.shoes[o],l=o===0?this.trackOffL:this.trackOffR;for(let c=0;c<this.shoeCount;c++){let h=((c/this.shoeCount*e+l)%e+e)%e,u,f,d;if(h<2*r)f=r-h,u=n-i,d=0;else if((h-=2*r)<Math.PI*i){let p=h/i;f=-r-Math.sin(p)*i,u=n-Math.cos(p)*i,d=-p}else if((h-=Math.PI*i)<2*r)f=-r+h,u=n+i,d=Math.PI;else{h-=2*r;let p=h/i;f=r+Math.sin(p)*i,u=n+Math.cos(p)*i,d=Math.PI-p}t.position.set(0,u,f),t.rotation.set(d,0,0),t.updateMatrix(),a.setMatrixAt(c,t.matrix)}a.instanceMatrix.needsUpdate=!0}}applyArm(){this.house.rotation.y=this.swing,this.boom.rotation.x=-this.boomElev,this.stick.rotation.x=this.stickAng,this.bucket.rotation.x=this.bucketAng}_updateRams(){let t=this.rams,e=this._v;this.boom.updateMatrix(),this.stick.updateMatrix(),this.bucket.updateMatrix();for(let[r,o]of[[t.boomL,.3],[t.boomR,-.3]]){let a=new A(Cr.x+o,.35,Cr.z+.6);e.set(o,-.34,2.05).applyMatrix4(this.boom.matrix),r.set(a,e.clone(),1.5)}let i=new A(0,1.08,2.4);e.set(0,.55,-.72).applyMatrix4(this.stick.matrix),t.stick.set(i,e.clone(),1.6);let n=new A(0,.42,.05);e.set(0,.62,.05).applyMatrix4(this.bucket.matrix),t.bucket.set(n,e.clone(),1.1)}fk(t=this.boomElev,e=this.stickAng,i=this.bucketAng){let n=t-e,r=n-i,o=tn*Math.cos(t),a=tn*Math.sin(t),l=o+mn*Math.cos(n),c=a+mn*Math.sin(n);return{r:l,y:c,phi:r,sig:n}}ik(t,e,i){let n=Math.hypot(t,e);n=Z(n,Math.abs(tn-mn)+.6,tn+mn-.05);let r=Math.atan2(e,t),o=Math.acos(Z((tn*tn+n*n-mn*mn)/(2*tn*n),-1,1)),a=Math.acos(Z((tn*tn+mn*mn-n*n)/(2*tn*mn),-1,1)),l=r+o,c=Math.PI-a,h=l-c-i;return{b:l,s:c,k:h}}enter(){super.enter();let t=this.fk();this.target.r=t.r,this.target.y=t.y,this.target.phi=t.phi}setMode(t){this.mode=t;let e=this.fk();this.target.r=e.r,this.target.y=e.y,this.target.phi=e.phi,this.game.audio?.play("lever",{volume:.6})}update(t,e){this.baseUpdate(t);let i=0,n=0,r={swing:this.swing,b:this.boomElev,s:this.stickAng,k:this.bucketAng},a=this.game.world.terrain.carveSpheres(this._shell(),0,this._before||(this._before={}),!0);r.want=a.want,r.hard=a.hardPen;let l={up:0,reach:0,curl:0,swing:0};if(e){e.consume("mode")&&this.setMode(this.mode==="drive"?"dig":"drive");let d=e.axis("move"),p=e.axis("tool");this.mode==="drive"?(i=d.y,n=d.x,l={up:p.y,reach:0,curl:p.x,swing:0}):l={up:d.y,reach:p.y,curl:p.x,swing:-d.x}}this.driveTracked(t,i,n,1.7,.55),this.trackOffL+=(this.trackL||0)*t,this.trackOffR+=(this.trackR||0)*t,Math.abs(this.trackL||0)+Math.abs(this.trackR||0)>.01&&this._layTracks();let c=(1-this.resist*.6)*(this.speedBoost||1),h=5*t,u=this.vel;u.swing=Ae(u.swing,l.swing*.62,1.4*t),this.swing+=u.swing*t;let f=Math.abs(u.swing)*1.2;if(this.controlScheme==="simple"&&this.mode==="dig"){u.y=Ae(u.y,l.up*1.7*c,h*1.6),u.r=Ae(u.r,l.reach*1.9*c,h*1.6),u.phi=Ae(u.phi,l.curl*1.9*c,h*2.5);let d=this.target;d.y+=u.y*t,d.r+=u.r*t,d.phi=Z(d.phi+u.phi*t,-3.95,.35);let p=this.ik(d.r,d.y,d.phi);this.boomElev=Ae(this.boomElev,Z(p.b,en.boom[0],en.boom[1]),.9*t),this.stickAng=Ae(this.stickAng,Z(p.s,en.stick[0],en.stick[1]),1.5*t);let m=this.fk(this.boomElev,this.stickAng,0).sig-d.phi;this.bucketAng=Ae(this.bucketAng,Z(m,en.bucket[0],en.bucket[1]),2.4*t);let g=this.fk();d.r=be(d.r,g.r,4,t),d.y=be(d.y,g.y,4,t),d.phi=be(d.phi,g.phi,4,t),f+=Math.abs(u.y)+Math.abs(u.r)+Math.abs(u.phi)*.5}else u.boom=Ae(u.boom,l.up*.55*c,h*.7),u.stick=Ae(u.stick,-l.reach*.8*c,h*.9),u.bucket=Ae(u.bucket,-l.curl*1.3*c,h*1.4),this.boomElev=Z(this.boomElev+u.boom*t,en.boom[0],en.boom[1]),this.stickAng=Z(this.stickAng+u.stick*t,en.stick[0],en.stick[1]),this.bucketAng=Z(this.bucketAng+u.bucket*t,en.bucket[0],en.bucket[1]),f+=Math.abs(u.boom)*2+Math.abs(u.stick)*1.5+Math.abs(u.bucket);this.hydraulicDemand=be(this.hydraulicDemand,Z(f,0,1.5),8,t),this._settle(t),this.applyTransform(),this.applyArm(),this.root.updateMatrixWorld(!0),this._dig(t,r),this._updateRams(),this._updateFill(t),this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9)):.1)}_shell(){let t=this.bucket.matrixWorld;for(let e=0;e<Hc.length;e++){this._v.copy(Hc[e].p).applyMatrix4(t);let i=this._spheres[e];i.x=this._v.x,i.y=this._v.y,i.z=this._v.z}return this._spheres}_dig(t,e){let i=this.game.world.terrain,n=i.carveSpheres(this._shell(),0,this._measure||(this._measure={}),!0),r=n.hardPen,o=this.bucket.getWorldQuaternion(this._q||(this._q=new ti));this.mouth.set(0,-1,0).applyQuaternion(o);let a=this.mouth.y,l=()=>{this.swing=e.swing,this.boomElev=e.b,this.stickAng=e.s,this.bucketAng=e.k,this.vel.boom=this.vel.stick=this.vel.bucket=this.vel.r=this.vel.y=this.vel.phi=0,this.vel.swing*=.3,this.applyArm(),this.root.updateMatrixWorld(!0);let M=this.fk();this.target.r=M.r,this.target.y=M.y,this.target.phi=M.phi};if(r>e.hard+.004){l(),(!this._clunkT||this.game.time-this._clunkT>.5)&&(this._clunkT=this.game.time,this.game.audio?.play("clunk",{pos:this._teeth(),volume:.7}),this.game.rig.shake=Math.max(this.game.rig.shake,.25)),this.digRate=be(this.digRate,0,8,t);return}let c=0,h=Math.max(0,this.capacity-this.fill),u=this._spheres,f=0,d=0,p=0;for(let M of u)f+=M.x,d+=M.y,p+=M.z;f/=u.length,d/=u.length,p/=u.length;let x=this.lastCentroid||(this.lastCentroid=new A(f,d,p)),m=f-x.x,g=d-x.y,y=p-x.z,_=Math.hypot(m,g,y);if(x.set(f,d,p),_>1e-4&&(m*this.mouth.x+g*this.mouth.y+y*this.mouth.z)/_<-.4&&n.want>e.want+6e-4&&(this.resist=Math.min(1,this.resist+.15)),n.want>4e-4){if(a>-.25&&h<.002&&n.want>e.want+4e-4){if(c=i.carveSpheres(this._shell(),.05,this._carve).removed,c>0){let w=this._teeth(),b=w.x-this.lastTeeth.x,S=w.z-this.lastTeeth.z,C=Math.hypot(b,S);C<.01&&(b=w.x-this.pos.x,S=w.z-this.pos.z,C=Math.hypot(b,S)||1),i.deposit(w.x+b/C*1.1,w.z+S/C*1.1,c,.8,i.matAt(w.x,w.z)||Ht.DIRT)}this.resist=Math.min(.85,this.resist+.12),c=0}else if(a>-.25){if(c=i.carveSpheres(this._shell(),h,this._carve).removed,c>0){let w=this._teeth(),b=i.matAt(w.x,w.z);this.fillMat=b===Ht.GRASS||b===Ht.BASE?Ht.DIRT:b,this.fill+=c,this.game.onDug?.(c,w)}}else if(c=i.carveSpheres(this._shell(),.06,this._carve).removed,c>0){let w=this._teeth(),b=w.x-this.lastTeeth.x,S=w.z-this.lastTeeth.z,C=Math.hypot(b,S)||1;i.deposit(w.x+b/C*.9,w.z+S/C*.9,c,.8,i.matAt(w.x,w.z)||Ht.DIRT)}}if(this.digRate=be(this.digRate,c/t,8,t),this.resist=be(this.resist,Z(c/t/1.2,0,.8),6,t),this.fill>5e-4&&a<.12&&n.want<.01){let M=(.12-a)*2.6,w=Math.min(this.fill,M*t);if(this.fill-=w,this.spillAcc+=w,this.spillRate=be(this.spillRate,w/t,10,t),this.spillAcc>.022||this.fill<=5e-4){let b=this.dropPoint(this._v),S=this._teeth(),C=(S.x-this.lastTeeth.x)/t*.15,R=(S.z-this.lastTeeth.z)/t*.15;this.game.dirt.emit(b.x+this.mouth.x*.1,b.y+this.mouth.y*.1,b.z+this.mouth.z*.1,C+this.mouth.x*.35,-.3,R+this.mouth.z*.35,this.spillAcc,this.fillMat,this),this.spillAcc=0}this.fill<=5e-4&&(this.fill=0)}else this.spillRate=be(this.spillRate,0,10,t);this.lastTeeth.copy(this._teeth())}dropPoint(t=new A){return t.set(0,.35,.42).applyMatrix4(this.bucket.matrixWorld)}_teeth(){return(this._tv||(this._tv=new A)).set(0,0,Bc+.15).applyMatrix4(this.bucket.matrixWorld)}_updateFill(){let t=this.fill/this.capacity;if(t<.02){this.fillMesh.visible=!1;return}this.fillMesh.visible=!0;let e=Math.cbrt(t);this.fillMesh.scale.set(.5*e+.05,.3*e+.04,.5*e+.05),this.fillMesh.position.set(0,.42-.12*e,.68);let i=Ut();this.fillMesh.material=this.fillMat===Ht.GRAVEL?i.gravel:this.fillMat===Ht.SAND?i.sand:i.dirt}focus(){let t=super.focus();if(t.cabYawHint=this.swing,t.cabPitchHint=this.mode==="dig"?-.25:-.08,this.mode==="dig"){let e=this._teeth();t.pos=(this._fp||(this._fp=new A)).set((this.pos.x*2+e.x)/3,this.pos.y,(this.pos.z*2+e.z)/3),t.heading=this.heading+this.swing,t.follow=!0,t.followAlways=!0}return t}hud(){return{speed:Math.abs(this.speed)*3.6,mode:this.mode,fill:this.fill,capacity:this.capacity,fillMat:this.fillMat,rpm:this.rpm}}serialize(){return{...super.serialize(),sw:+this.swing.toFixed(3),b:+this.boomElev.toFixed(3),s:+this.stickAng.toFixed(3),k:+this.bucketAng.toFixed(3),f:+this.fill.toFixed(3),fm:this.fillMat}}restore(t){super.restore(t),t&&(this.swing=t.sw??this.swing,this.boomElev=t.b??this.boomElev,this.stickAng=t.s??this.stickAng,this.bucketAng=t.k??this.bucketAng,this.fill=t.f||0,this.fillMat=t.fm??Ht.DIRT,this.applyArm())}};function Ob(s,t){let e=s.toNonIndexed(),i=t.toNonIndexed(),n=new Float32Array(e.attributes.position.count*3+i.attributes.position.count*3);n.set(e.attributes.position.array,0),n.set(i.attributes.position.array,e.attributes.position.array.length);let r=new Float32Array(n.length);r.set(e.attributes.normal.array,0),r.set(i.attributes.normal.array,e.attributes.normal.array.length);let o=new Me;return o.setAttribute("position",new se(n,3)),o.setAttribute("normal",new se(r,3)),o}function Bb(){let s=document.createElement("canvas");s.width=256,s.height=256;let t=s.getContext("2d");t.fillStyle="#e9ecee",t.fillRect(0,0,256,256),t.fillStyle="#2f5fa8";for(let i=-2;i<4;i++)t.beginPath(),t.moveTo(i*128,0),t.lineTo(i*128+60,0),t.lineTo(i*128+60+256,256),t.lineTo(i*128+256,256),t.fill();let e=new Mi(s);return e.colorSpace=ke,e.wrapS=e.wrapT=qi,e}var Vc=class extends Ji{constructor(t){super(t,{type:"mixer",name:"Concrete Mixer",colliders:ju(),contacts:Ho(),drive:{maxSpeed:14,reverseSpeed:4.5,accel:2.3,brake:7,wheelbase:4.75,maxSteer:.6,steerRate:1.6},door:new A(2,0,3.3),camHeight:3,camDist:13,boundR:5}),this.springK=120,this.springC=14,this.capacity=8,this.load=0,this.drumAngle=0,this.drumSpeed=.5,this.chuteYaw=0,this.chuteVel=0,this.pour=0,this.pourAcc=0,this.loading=!1,this.bayTimer=0,this.build()}build(){let t=Ut();Go(this,t.paintWhite,{brand:"VALLEY MIX",brandColor:"#2f5fa8",rimMat:t.rim});let e=this.body,i=new ot;i.position.set(0,2.55,-.7),i.rotation.x=.2,e.add(i);let n=[],r=[[.05,-2.45],[.45,-2.4],[.95,-1.9],[1.18,-.9],[1.2,.2],[1.05,1.3],[.7,2.1],[.5,2.45],[.45,2.5]];for(let[x,m]of r)n.push(new rt(x,m));let o=new Un(n,28);o.rotateX(-Math.PI/2);let a=new $t({map:Bb(),roughness:.4,metalness:.2});a.map.repeat.set(2,1),this.drum=oe(o,a,i),Tn(this.drum),z(.3,1.2,.3,t.steelDark,e,.9,1.7,1.5),z(.3,1.2,.3,t.steelDark,e,-.9,1.7,1.5),z(2,.2,.3,t.steelDark,e,0,2.3,1.5),z(.25,1.6,.25,t.steelDark,e,.75,1.9,-3.1),z(.25,1.6,.25,t.steelDark,e,-.75,1.9,-3.1),z(1.8,.2,.3,t.steelDark,e,0,2.7,-3.1),Sn(.45,.9,16,t.paintBlue,e,0,2.2,2);let l=new Ce(.6,.22,.75,14,1,!0),c=t.steelDark.clone();c.side=$e,oe(l,c,e,0,3.55,-3.55);for(let x=0;x<7;x++)z(.5,.04,.04,t.steel,e,-.95,1.1+x*.32,-3.9);z(.04,2.2,.04,t.steel,e,-.7,2.1,-3.9),z(.04,2.2,.04,t.steel,e,-1.2,2.1,-3.9);let h=new ot;h.position.set(0,2.85,-3.95),h.userData.keep=!0,e.add(h),this.chutePivot=h;let u=new ot;u.rotation.x=-.42,h.add(u),this.chute=u;let f=new Ce(.26,.26,2.6,12,1,!0,-Math.PI/2,Math.PI);f.rotateX(Math.PI/2),f.translate(0,0,-1.3);let d=t.steelWorn.clone();d.side=$e,oe(f,d,u,0,0,0),z(.06,.06,2.6,t.paintBlue,u,.27,0,-1.3),z(.06,.06,2.6,t.paintBlue,u,-.27,0,-1.3),this.chuteEnd=new De,this.chuteEnd.position.set(0,-.05,-2.6),u.add(this.chuteEnd);let p=new kt(new hn(.35,.5,24),new Oe({color:10217471,transparent:!0,opacity:.8,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.visible=!1,this.game.scene.add(p),this.aimRing=p,this._v=new A,this._v2=new A,ue(u),ue(e)}hopperWorld(){return this.toWorld(0,-3.55,{})}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0,a=0;if(e){let f=e.axis("move"),d=e.axis("tool"),p=e.axis("aux");i=f.y,n=f.x,r=e.down("action"),o=d.y>.2?d.y:0,a=-(p.x||d.x)}let l=this.engineBoost||1;this.drive.accel=2.4*l/(1+this.load/12),this.drive.maxSpeed=14*(.85+.15*l),this.driveWheeled(t,i,n,r||!this.occupied),this.chuteVel=Ae(this.chuteVel,a*.9,3*t),this.chuteYaw=Z(this.chuteYaw+this.chuteVel*t,-1.45,1.45),this.chutePivot.rotation.y=this.chuteYaw;let c=this.hopperWorld(),h=Math.hypot(c.x-fn.x,c.z-fn.z)<3.2;if(h&&Math.abs(this.speed)<.3&&this.load<this.capacity-.01?this.bayTimer+=t:this.bayTimer=0,this.loading=this.bayTimer>.6,this.loading&&(this.load=Math.min(this.capacity,this.load+1.5*t),this.game.onMixerLoading?.(this,t)),this.inBay=h,this.pour=be(this.pour,this.load>0&&o>0?o:0,5,t),this.pour>.02&&this.load>0){let f=Math.min(this.load,this.pour*.95*t);if(this.load-=f,this.pourAcc+=f,this.pourAcc>.03){this.root.updateMatrixWorld(!0);let d=this.chuteEnd.getWorldPosition(this._v),p=this._v2.set(0,-.35,-1).transformDirection(this.chuteEnd.matrixWorld),x=Math.sin(this.heading)*this.speed,m=Math.cos(this.heading)*this.speed;this.game.dirt.emit(d.x,d.y,d.z,x+p.x*1.6,p.y*1.6,m+p.z*1.6,this.pourAcc,"concrete",this),this.pourAcc=0}}let u=this.pour>.05?-2.6:this.engineOn?this.load>0?.9:.45:0;if(this.drumSpeed=be(this.drumSpeed,u,2,t),this.drumAngle+=this.drumSpeed*t,this.drum.rotation.z=this.drumAngle,this._settle(t),this.applyTransform(),this.updateWheels(t),this.occupied&&this.load>0){this.root.updateMatrixWorld(!0);let f=this.chuteEnd.getWorldPosition(this._v),d=this._v2.set(0,-.35,-1).transformDirection(this.chuteEnd.matrixWorld),p=this.predictLanding(f,d);this.aimRing.visible=!0,this.aimRing.position.set(p.x,p.y+.05,p.z)}else this.aimRing.visible=!1;this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9+1)):.1)}predictLanding(t,e){let i=t.x,n=t.y,r=t.z,o=e.x*1.6+Math.sin(this.heading)*this.speed,a=e.y*1.6,l=e.z*1.6+Math.cos(this.heading)*this.speed,c=1/30;for(let h=0;h<90;h++){a-=9.81*c,i+=o*c,n+=a*c,r+=l*c;let u=this.game.groundAt?this.game.groundAt(i,r):this.game.world.terrain.heightAt(i,r);if(n<=u)return{x:i,y:u,z:r}}return{x:i,y:n,z:r}}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm,load:this.load,capacity:this.capacity,pour:this.pour,loading:this.loading,inBay:this.inBay}}serialize(){return{...super.serialize(),l:+this.load.toFixed(2)}}restore(t){super.restore(t),t&&(this.load=t.l||0)}};var Wo=[3.55,1.95,-3.05],Wc=1.08,Xc=.66,Xo=new A(0,1.95,-1.4),qc=new A(-.25,1.35,-1.9),Bs=9.6,Hs=3,Hb=5.8,Gb=[[.92,1.02],[.8,.88],[.68,.74],[.56,.6]],$c=class extends Ji{constructor(t){super(t,{type:"crane",name:"Mobile Crane",colliders:[{x:0,z:4,r:1.35},{x:0,z:1.4,r:1.35},{x:0,z:-1.2,r:1.35},{x:0,z:-3.9,r:1.35}],contacts:(()=>{let e=[];for(let i of Wo)for(let n of[Wc,-Wc])e.push({x:n,z:i});return e})(),drive:{maxSpeed:12,reverseSpeed:4,accel:1.9,brake:6.5,wheelbase:6.2,maxSteer:.55,steerRate:1.4},door:new A(2,0,4),camHeight:4,camDist:18,boundR:5.5}),this.springK=110,this.springC=14,this.mode="drive",this.outrig=0,this.outrigTarget=0,this.slew=0,this.luff=0,this.ext=0,this.ropeLen=3.2,this.vel={slew:0,luff:0,ext:0,rope:0,rot:0},this.hook=new A,this.hookVel=new A,this.load=null,this.loadYaw=0,this.loadYawVel=0,this.rigging=1.6,this.resting=!1,this.capacityTable={k:165,p:1.2,max:16},this.utilization=0,this.overload=!1,this.winchBoost=1,this.boomBoost=0,this.controlScheme="simple",this._t=new A,this._a=new A,this._b=new A,this.build(),this.hookInit=!1}build(){let t=Ut(),e=t.paintYellow,i=t.steelDark,n=this.body,r=new ot;n.add(r),Qe(2.55,.95,10.4,.1,e,r,0,1.38,-.05),z(2.3,.4,10,i,r,0,.95,-.05);for(let M of Wo)for(let w of[1,-1])z(.75,.08,1.7,i,r,w*1.12,1.47,M);let o=new ot;o.position.set(.6,1.85,4.25),r.add(o),z(1.15,1.45,1.9,t.glassDark,o,0,.72,0),Qe(1.2,.12,1.98,.04,e,o,0,1.47,0);for(let[M,w]of[[.55,.92],[-.55,.92],[.55,-.92],[-.55,-.92]])z(.07,1.45,.07,e,o,M,.72,w);z(1.2,.4,1.96,e,o,0,.2,0),z(2.6,.45,.3,i,r,0,1,5.25);for(let M of[1,-1])z(.35,.16,.05,t.lightLens,r,M*.95,1.15,5.41);z(2,.12,.08,t.hazard,r,0,1.55,5.21).castShadow=!1,z(2.4,.12,.08,t.hazard,r,0,1.2,-5.26).castShadow=!1;for(let M of[1,-1])z(.3,.12,.05,t.tailLens,r,M*1,1,-5.27);Se(.08,.08,1.1,10,t.steel,r,-.95,2.4,3),this.exhaust={pos:new A(-.95,3,3),parent:null},z(.25,.9,.25,i,r,-.25,2.25,3.9),z(.9,.12,.35,i,r,-.25,2.7,3.9),this.outriggers=[];for(let M of[2.75,-4.4]){z(2.56,.46,.62,i,r,0,1,M);for(let w of[1,-1]){let b=new ot;b.position.set(0,1,M+w*.13),r.add(b),z(2.4,.3,.24,e,b,w*.05,0,0);let S=new ot;S.position.set(w*1.18,0,0),b.add(S),Se(.13,.13,.8,12,e,S,0,.15,0);let C=Se(.09,.09,1,10,t.chrome,S,0,-.4,0),R=Se(.38,.42,.1,16,i,S,0,-.95,0);Tn(b),this.outriggers.push({beam:b,jack:S,rod:C,pad:R,s:w,z:M})}}for(let M=0;M<Wo.length;M++)for(let w of[1,-1]){let b=new ot;b.position.set(w*Wc,Xc,Wo[M]),b.userData.keep=!0,n.add(b);let S=pc(t,Xc,.55,{rimMat:t.rimYellow});b.add(S),this.wheels.push({obj:S,pivot:b,r:Xc,x:w*Wc,z:Wo[M],y:Xc,steer:M===0?1:M===1?.55:0})}let a=new $t({map:wr("HV LIFT 60",{color:"#1b1b1b"}),transparent:!0,roughness:.5});for(let M of[1,-1]){let w=new kt(new Je(2.4,.6),a);w.position.set(M*1.285,1.4,.8),w.rotation.y=M*Math.PI/2,r.add(w)}ue(r),this.seatObject=new De,this.seatObject.position.set(.6,2.9,4.05),n.add(this.seatObject);let l=new ot;l.position.copy(Xo),l.userData.keep=!0,n.add(l),this.house=l;let c=new ot;l.add(c),Se(1.15,1.15,.25,24,i,c,0,.1,0),Qe(2.35,.9,4,.08,e,c,-.15,.7,-.6),Qe(2.45,1.15,1.25,.12,e,c,0,.75,-3);let h=new kt(new Je(2.2,.3),t.hazard);h.position.set(0,.7,-3.63),h.rotation.y=Math.PI,c.add(h),ci(.42,1.2,16,i,c,-.25,1.45,-2.55);let u=new ot;u.position.set(.95,.25,.65),c.add(u),z(.92,1.55,1.7,t.glassDark,u,0,.78,0),Qe(.98,.1,1.76,.03,e,u,0,1.58,0);for(let[M,w]of[[.43,.82],[-.43,.82],[.43,-.82],[-.43,-.82]])z(.06,1.55,.06,e,u,M,.78,w);z(.96,.35,1.74,e,u,0,.17,0),this.beaconMesh=Tn(Se(.09,.11,.16,12,t.beacon,u,0,1.72,-.5)),z(.7,.9,.8,i,c,qc.x,qc.y-.45,qc.z),ue(c),this.opSeat=new De,this.opSeat.position.set(.95,1.6,.75),l.add(this.opSeat);let f=new ot;f.position.copy(qc),l.add(f),this.boom=f,this.sections=[];for(let M=0;M<=Hs;M++){let w=new ot;f.add(w);let[b,S]=Gb[M],C=Bs+(M?.2:0);if(Qe(b,S,C,.08,e,w,0,0,C/2-(M?.6:.4)),M===0){ci(.2,1,12,i,w,0,-.1,-.2);let R=new kt(new Je(2.6,.5),a);R.position.set(b/2+.005,0,3.5),R.rotation.y=Math.PI/2,w.add(R)}this.sections.push(w)}let d=new ot;this.sections[Hs].add(d),d.position.set(0,0,Bs-.4),z(.5,.65,.7,i,d,0,0,.2),ci(.34,.36,18,t.steel,d,0,.05,.55),this.head=d,this.tipObj=new De,this.tipObj.position.set(0,-.2,.75),d.add(this.tipObj),this.luffRam=new ji(l,t,.17,.12);for(let M=1;M<=Hs;M++)this.sections[M].userData.keep=!0;for(let M=Hs;M>=0;M--)ue(this.sections[M]);let p=new ot;this.game.scene.add(p),this.hookBlock=p,z(.5,.7,.32,e,p,0,-.1,0),ci(.24,.36,16,t.steel,p,0,.1,0);let x=new On(.17,.05,8,16,Math.PI*1.5),m=oe(x,t.steelDark,p,0,-.7,0);m.rotation.y=Math.PI/2,Se(.05,.05,.3,8,t.steelDark,p,0,-.42,0);let g=new $t({color:2763306,roughness:.6,metalness:.6}),y=new _e(.035,.035,1);y.translate(0,0,.5),this.ropes=[oe(y,g,this.game.scene),oe(y,g,this.game.scene)];for(let M of this.ropes)M.castShadow=!1;let _=new _e(.025,.025,1);_.translate(0,0,.5),this.slings=[];for(let M=0;M<4;M++){let w=oe(_,new $t({color:14201372,roughness:.7}),this.game.scene);w.visible=!1,w.castShadow=!1,this.slings.push(w)}let v=new kt(new hn(.3,.42,24),new Oe({color:16766282,transparent:!0,opacity:.85,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.visible=!1,this.game.scene.add(v),this.hookMarker=v,ue(p),ue(n)}boomLen(){return Bs+this.ext}applyBoom(){this.house.rotation.y=this.slew,this.boom.rotation.x=-this.luff;let t=this.ext/Hs;for(let e=1;e<=Hs;e++)this.sections[e].position.z=t*e}tipWorld(t=this._t){return this.tipObj.getWorldPosition(t)}radius(){let t=this.toWorld(Xo.x,Xo.z);return Math.hypot(this.hook.x-t.x,this.hook.z-t.z)}capacityAt(t){let e=this.capacityTable;return Z(e.k/Math.pow(Math.max(t,2.5),e.p),.5,e.max)}setMode(t){if(!(t==="work"&&Math.abs(this.speed)>.3)){if(t==="drive"&&this.load){this.game.hint?.("Set the load down before stowing the outriggers.");return}this.mode=t,this.tgt=null,this.simpleReady=!1,this.outrigTarget=t==="work"?1:0,this.game.audio?.play("outrigger",{pos:this.pos,volume:.8}),t==="drive"&&this.game.active===this&&this.game.rig.mode==="hook"&&(this.game.rig.mode="orbit")}}enter(){super.enter(),this.hookInit||this.resetHook()}resetHook(){this.root.updateMatrixWorld(!0);let t=this.tipWorld();this.hook.set(t.x,t.y-this.ropeLen,t.z),this.hookVel.set(0,0,0),this.hookInit=!0}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0,a=0,l=0,c=0,h=0,u=null;if(e){e.consume("mode")&&this.setMode(this.mode==="drive"?"work":"drive");let M=e.axis("move"),w=e.axis("tool"),b=e.axis("aux");this.mode==="drive"?(i=M.y,n=M.x,r=e.down("action")):(this.controlScheme==="simple"?u={x:M.x,y:M.y}:(o=-M.x,a=M.y,l=w.x),c=-w.y,h=-b.x,e.consume("action")&&this.toggleHook())}let f=this.outrig>.98;(this.mode==="work"||this.outrig>0)&&(r=!0),this.driveWheeled(t,this.mode==="drive"&&this.outrig<.02?i:0,n,r||!this.occupied),this.outrig=Ae(this.outrig,this.outrigTarget,t/3.2);for(let M of this.outriggers){let w=Z(this.outrig*1.6,0,1),b=Z(this.outrig*1.6-.6,0,1);M.beam.position.x=M.s*w*2.05,M.jack.position.y=0,M.rod.position.y=-.4-b*.45,M.pad.position.y=-.95-b*.45}this.jackLift=Z(this.outrig*1.6-.6,0,1)*.12;let d=this.vel,p=this.radius(),x=this.load?this.load.e.weight:0,m=this.capacityAt(p);this.capacity=m,this.utilization=x/m,this.overload=this.utilization>=1,this.overload&&(a<0&&(a=0),l>0&&(l=0),c<0&&(c=0));let g=f?1:0,y=Hs*Hb+this.boomBoost;if(d.rope=Ae(d.rope,c*2.6*this.winchBoost*g,5*t),this.controlScheme==="simple"&&this.mode==="work"?f?this.simpleControl(t,u,y):this.tgt=null:(this.tgt=null,d.slew=Ae(d.slew,o*.26*this.winchBoost*g,.35*t),d.luff=Ae(d.luff,a*.13*g,.4*t),d.ext=Ae(d.ext,l*1.25*g,3*t),this.slew+=d.slew*t,this.luff=Z(this.luff+d.luff*t,0,1.38),(this.luff===0||this.luff===1.38)&&(d.luff=0),this.ext=Z(this.ext+d.ext*t,0,y),(this.ext===0||this.ext===y)&&(d.ext=0)),!f&&this.outrig<.5&&(this.slew=Ae(this.slew,Math.round(this.slew/(Math.PI*2))*Math.PI*2,.4*t),this.luff=Ae(this.luff,0,.2*t),this.ext=Ae(this.ext,0,2*t),this.ropeLen=Ae(this.ropeLen,2,2*t)),this.hydraulicDemand=Math.abs(d.slew)*2+Math.abs(d.luff)*4+Math.abs(d.ext)*.5+Math.abs(d.rope)*.3,this.applyBoom(),this._settle(t),this.outrig>.6){let M=Z((this.outrig-.6)/.4,0,1);this.pitch*=1-M,this.roll*=1-M,this.y+=this.jackLift}this.applyTransform(),this.updateWheels(t),this.root.updateMatrixWorld(!0),this.boom.updateMatrix(),this._a.set(-.25,.55,.9),this._b.set(0,-.5,3.6).applyMatrix4(this.boom.matrix),this.luffRam.set(this._a,this._b.clone(),1.9),this.ropeLen=Z(this.ropeLen+d.rope*t,1.2,40),this.updateHook(t,h);let v=this.tipWorld().distanceTo(this.hook)+.4;this.ropeLen>v&&(this.ropeLen=Math.max(1.2,v),d.rope>0&&(d.rope=0)),this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*8)):.1)}simpleControl(t,e,i){let n=this.toWorld(Xo.x,Xo.z,{});if(!this.tgt){let st=this.tipWorld();this.tgt={x:st.x,z:st.z}}let r=this.tgt,o=this._cd||(this._cd=new A);this.game.camera.getWorldDirection(o);let a=o.x,l=o.z,c=Math.hypot(a,l)||1;a/=c,l/=c;let h=-l,u=a,f=3.2*this.winchBoost;e&&(e.x||e.y)&&(r.x+=(a*e.y+h*e.x)*f*t,r.z+=(l*e.y+u*e.x)*f*t);let d=Bs+.35,p=Bs+.35+i,x=r.x-n.x,m=r.z-n.z,g=Math.hypot(x,m)||.001,y=this.radius(),_=(p-1.9)*.97;this.overload&&(_=Math.min(_,y));let v=Z(g,3.5,_);v!==g&&(x*=v/g,m*=v/g,g=v,r.x=n.x+x,r.z=n.z+m);let M=g+1.9,w=Z(Math.hypot(M,10.5),d,p),b=Z(Math.acos(Z(M/w,0,1)),0,1.38),S=Math.cos(this.heading),C=Math.sin(this.heading),R=x*S-m*C,L=x*C+m*S,F=Math.atan2(R,L),H=this.vel,I=this.slew,U=this.luff,W=this.ext,O=.3*this.winchBoost*t;this.slew+=Z(Gn(this.slew,F),-O,O);let nt=(Bs+this.ext)*Math.sin(this.luff);this.luff=Ae(this.luff,b,.16*t),this.ext=Ae(this.ext,Z(w-d,0,i),1.6*t);let X=(Bs+this.ext)*Math.sin(this.luff);this.simpleReady?this.ropeLen=Z(this.ropeLen+(X-nt),1.2,40):Math.abs(this.luff-b)<.03&&Math.abs(this.ext-Z(w-d,0,i))<.15&&(this.simpleReady=!0),H.slew=(this.slew-I)/t,H.luff=(this.luff-U)/t,H.ext=(this.ext-W)/t;let K=this.tipWorld(),tt=Math.hypot(r.x-K.x,r.z-K.z);tt>3&&(r.x=K.x+(r.x-K.x)*3/tt,r.z=K.z+(r.z-K.z)*3/tt)}updateHook(t,e){this.hookInit||this.resetHook();let i=this.tipWorld(),n=this.hook,r=this.hookVel,o=9.81;r.y-=o*t;let a=this.load?.35:.5;r.multiplyScalar(1-a*t);let l=this._lastTip||(this._lastTip=i.clone()),c=(i.x-l.x)/Math.max(t,1e-4),h=(i.z-l.z)/Math.max(t,1e-4);l.copy(i);let u=(this.controlScheme==="simple"?2.6:.5)*(this.load?.85:1);r.x-=(r.x-c)*Math.min(1,u*t),r.z-=(r.z-h)*Math.min(1,u*t),n.addScaledVector(r,t);let f=n.x-i.x,d=n.y-i.y,p=n.z-i.z,x=Math.hypot(f,d,p);if(x>this.ropeLen){let v=f/x,M=d/x,w=p/x;n.set(i.x+v*this.ropeLen,i.y+M*this.ropeLen,i.z+w*this.ropeLen);let b=r.x*v+r.y*M+r.z*w;b>0&&r.set(r.x-b*v,r.y-b*M,r.z-b*w)}this.resting=!1;let m=this.game.jobs?.plotNear(n.x,n.z),g=(v,M,w)=>m?m.supportAt(v,M,w):this.game.world.terrain.heightAt(v,M);if(this.load){let v=this.load;this.loadYawVel=Ae(this.loadYawVel,e*.55,1.5*t),v.yaw+=this.loadYawVel*t;let M=v.slot,w=Math.hypot(n.x-M.x,n.z-M.z),b=n.y-this.rigging-v.built.lift.y<M.y+2.2;if(w<3&&b&&Math.abs(e)<.01){let U=Gn(v.yaw,M.yaw);if(v.e.kind==="floor"||v.e.roof==="flat"){let W=Gn(v.yaw,M.yaw+Math.PI);Math.abs(W)<Math.abs(U)&&(U=W)}v.yaw+=Z(U,-.5*t,.5*t)*(w<1.5?1.5:.8),w<1.4&&(r.x+=((M.x-n.x)*.9-r.x*.6)*t,r.z+=((M.z-n.z)*.9-r.z*.6)*t)}let S=v.built.lift,C=Math.cos(v.yaw),R=Math.sin(v.yaw),L=S.x*C+S.z*R,F=-S.x*R+S.z*C;v.pos.set(n.x-L,n.y-this.rigging-S.y,n.z-F);let H=-1/0;for(let[U,W]of v.built.feet){let O=v.pos.x+U*C+W*R,nt=v.pos.z-U*R+W*C,X=g(O,nt,v);H=Math.max(H,X-v.pos.y)}H>-.01&&(v.pos.y+=Math.max(0,H),n.y+=Math.max(0,H),r.y<0&&(r.y=0),r.x*=1-Math.min(1,7*t),r.z*=1-Math.min(1,7*t),this.resting=!0,!this._wasResting&&this._lastVy<-.8&&this.game.audio?.play("panelDown",{pos:n,volume:.7})),this._lastVy=r.y,this._wasResting=this.resting,v.obj.position.copy(v.pos),v.obj.rotation.y=v.yaw;let I=m&&v.plot===m?m.checkSlot(v):null;if(this.slotCheck=I,v.ghost){v.ghost.visible=!0;let U=I&&I.ok;v.ghost.traverse(W=>{W.isMesh&&(W.material=U?Ut().ghostOk:Ut().ghost)})}}else{let v=g(n.x,n.z,null)+.75;n.y<v&&(n.y=v,r.y<0&&(r.y=0),r.x*=1-Math.min(1,6*t),r.z*=1-Math.min(1,6*t),this.resting=!0),this.slotCheck=null}let y=this.hookBlock;y.position.set(n.x,n.y+.45,n.z),y.rotation.y=this.load?this.load.yaw:this.heading+this.slew;for(let v=0;v<2;v++){let M=this.ropes[v],w=(v-.5)*.18,b=i.x+Math.cos(this.heading+this.slew)*w,S=i.z-Math.sin(this.heading+this.slew)*w,C=n.x+Math.cos(this.heading+this.slew)*w,R=n.y+.55,L=n.z-Math.sin(this.heading+this.slew)*w;M.position.set(b,i.y,S);let F=Math.hypot(C-b,R-i.y,L-S);M.scale.set(1,1,Math.max(.01,F)),M.lookAt(C,R,L)}if(this.load){let v=this.load,M=v.built.rigging,w=Math.cos(v.yaw),b=Math.sin(v.yaw);for(let S=0;S<4;S++){let C=this.slings[S];if(S>=M.length){C.visible=!1;continue}let[R,L,F]=M[S],H=v.pos.x+R*w+F*b,I=v.pos.y+L,U=v.pos.z-R*b+F*w;C.visible=!0,C.position.set(n.x,n.y-.7,n.z),C.scale.set(1,1,Math.max(.01,Math.hypot(H-n.x,I-n.y+.7,U-n.z))),C.lookAt(H,I,U)}}else for(let v of this.slings)v.visible=!1;let _=this.occupied&&this.mode==="work";if(this.hookMarker.visible=_,_){let v=g(n.x,n.z,this.load);this.hookMarker.position.set(n.x,v+.06,n.z)}}toggleHook(){let t=this.game.jobs;if(this.load){if(!this.resting){this.game.hint?.("Lower the load until it rests, then release it."),this.game.audio?.play("uiError",{volume:.5});return}let n=this.load;this.load=null,n.hooked=!1,t?.onRelease(n,this),this.game.audio?.play("chain",{pos:this.hook,volume:.7});return}let e=t?.pickupCandidate(this.hook);if(!e){this.game.hint?.("Bring the hook right above a lifting point (the steel lugs) to hook on."),this.game.audio?.play("uiError",{volume:.5});return}this.load=e,e.state="hooked",e.hooked=!0;let i=e.built.lift;this.rigging=Z(this.hook.y-(e.pos.y+i.y),.9,2.4),this.loadYawVel=0,this.game.audio?.play("chain",{pos:this.hook,volume:.8}),t?.onHook(e,this)}focus(){let t=super.focus();this.mode==="work"&&(t.pos=(this._fp||(this._fp=new A)).set((this.pos.x+this.hook.x)/2,Math.min(this.hook.y,this.pos.y+6),(this.pos.z+this.hook.z)/2),t.follow=!1,t.height=1,this.root.updateMatrixWorld(!0),t.cab={pos:this.opSeat.getWorldPosition(new A),quat:this.house.getWorldQuaternion(new ti)},t.cabYawHint=0,t.cabPitchHint=.25);let e=this.tipWorld(new A);return t.hook={from:new A(e.x,e.y-.6,e.z),at:new A(this.hook.x,this.hook.y-2,this.hook.z)},t.heading=this.heading+this.slew,t}hud(){return{speed:Math.abs(this.speed)*3.6,mode:this.mode,outrig:this.outrig,radius:this.radius(),boom:this.boomLen(),luff:this.luff,hookH:this.hook.y-this.game.world.terrain.heightAt(this.hook.x,this.hook.z),load:this.load?this.load.e.weight:0,capacity:this.capacity||this.capacityAt(this.radius()),util:this.utilization,overload:this.overload,resting:this.resting,slot:this.slotCheck,rpm:this.rpm}}serialize(){return{...super.serialize(),sl:+this.slew.toFixed(3),lf:+this.luff.toFixed(3),ex:+this.ext.toFixed(2),rl:+this.ropeLen.toFixed(2),m:this.mode}}restore(t){super.restore(t),t&&(this.slew=t.sl||0,this.luff=t.lf||0,this.ext=t.ex||0,this.ropeLen=t.rl||3.2,t.m==="work"&&(this.mode="work",this.outrig=this.outrigTarget=1),this.applyBoom(),this.root.updateMatrixWorld(!0),this.resetHook())}};var Vb={excavator:"Excavator",truck:"Dump Truck",mixer:"Mixer",crane:"Crane"};function Wb(s){let t=s.input,e=s.active,i=(r,o,a,l="")=>({kb:r,gp:o,t:a,s:l}),n={title:"On foot",icon:Yt.run,mode:"",rows:[],extra:[]};if(!e)return n.rows.push(i(Ei(t),Rt("LS"),"Walk"),i(Ic("drag"),Rt("RS"),"Look around")),n.extra.push(i(Qt(t,"ShiftLeft"),Rt("L3"),"Run"),i(Qt(t,"Space"),Rt("A"),"Jump"),i(Qt(t,"KeyF"),Rt("Y"),"Get in"),i(Qt(t,"Digit1")+'<i class="kdash">\u2013</i>'+Qt(t,"Digit4"),"","Call a machine")),n;if(n.title=Vb[e.type]||e.name,n.icon="",e.type==="excavator")if(e.mode==="drive")n.mode="drive",n.rows.push(i(Ei(t),Rt("LS"),"Drive","W S tracks \xB7 A D turn"),i(Us(t),Rt("RS"),"Arm","\u2191 \u2193 boom \xB7 \u2190 \u2192 bucket")),n.extra.push(i(Qt(t,"Tab"),Rt("X"),"<b>Dig mode</b>"));else{n.mode="dig";let r=e.controlScheme==="pro";n.rows.push(i(Ei(t),Rt("LS"),r?"Boom \xB7 Swing":"Arm \xB7 Swing","W S raise / lower \xB7 A D swing"),i(Us(t),Rt("RS"),r?"Stick \xB7 Bucket":"Reach \xB7 Bucket","\u2191 \u2193 reach \xB7 \u2190 scoop \xB7 \u2192 dump")),n.extra.push(i(Qt(t,"Tab"),Rt("X"),"Drive mode"))}else e.type==="truck"?(n.rows.push(i(Ei(t),Rt("LS"),"Drive"),i(Us(t),Rt("RS"),"Tipper body","\u2191 raise \xB7 \u2193 lower")),n.extra.push(i(Qt(t,"Space"),Rt("A"),"Brake"),i(Qt(t,"KeyH"),Rt("R3"),"Horn"))):e.type==="mixer"?(n.rows.push(i(Ei(t),Rt("LS"),"Drive","stop under the plant chute to load"),i(Us(t),Rt("RS"),"Pour","hold \u2191"),i(Qt(t,"KeyQ","KeyE"),Rt("LB")+Rt("RB"),"Swing chute")),n.extra.push(i(Qt(t,"Space"),Rt("A"),"Brake"))):e.type==="crane"&&(e.mode==="drive"?(n.mode="drive",n.rows.push(i(Ei(t),Rt("LS"),"Drive")),n.extra.push(i(Qt(t,"Space"),Rt("A"),"Brake"),i(Qt(t,"Tab"),Rt("X"),"<b>Set up</b>"))):(n.mode="work",e.controlScheme==="simple"?n.rows.push(i(Ei(t),Rt("LS"),"Move the hook"),i(Us(t),Rt("RS"),"Hoist","\u2191 up \xB7 \u2193 down"),i(Qt(t,"KeyQ","KeyE"),Rt("LB")+Rt("RB"),"Turn the load")):n.rows.push(i(Ei(t),Rt("LS"),"Boom \xB7 Slew","W S boom \xB7 A D slew"),i(Us(t),Rt("RS"),"Hoist \xB7 Telescope","\u2191 \u2193 hoist \xB7 \u2190 \u2192 telescope"),i(Qt(t,"KeyQ","KeyE"),Rt("LB")+Rt("RB"),"Turn the load")),n.extra.push(i(Qt(t,"Space"),Rt("A"),"<b>Hook</b>"),i(Qt(t,"Tab"),Rt("X"),"Stow"))));return n.extra.push(i(Qt(t,"KeyF"),Rt("Y"),"Get out"),i(Qt(t,"KeyC"),Rt("B"),"Camera"),i(Qt(t,"KeyR"),Rt("Back"),"Unstick")),n}var Yc=class{constructor(t,e){this.game=t,this.el=e,this.sync=new Rr,this.key=""}update(){let t=this.game;if(t.touch||!t.settings.hints){this.key&&(this.el.innerHTML="",this.el.classList.remove("show"),this.key="");return}let e=t.input.lastDevice==="gamepad",i=t.active,n=[i?i.type:"foot",i?i.mode:"",i?i.controlScheme:"",e?"gp":"kb",t.input.layoutMap?1:0].join("|");if(n!==this.key){this.key=n;let r=Wb(t),o=(a,l)=>{let c=e?a.gp:a.kb;return c?`<div class="${l?"cx":"cr"}"><div class="cg">${c}</div><div class="ct"><b>${a.t}</b>${a.s&&!l?`<span>${a.s}</span>`:""}</div></div>`:""};this.el.innerHTML=`
        <div class="ch"><span class="ch-t">${r.icon?`<i class="ch-ic">${r.icon}</i>`:""}${r.title}</span>${r.mode?`<span class="ch-m ${r.mode}">${r.mode==="dig"?"Dig":r.mode==="work"?"Crane":"Drive"}</span>`:""}</div>
        <div class="crs">${r.rows.map(a=>o(a)).join("")}</div>
        <div class="cxs">${r.extra.map(a=>o(a,!0)).join("")}</div>`,this.sync.scan(this.el),this.el.classList.remove("show"),this.el.offsetWidth,this.el.classList.add("show")}this.sync.refresh(t.input)}};var Mm="M16.7 85 A50 50 0 1 1 103.3 85",wm="M24.5 80.5 A41 41 0 1 1 95.5 80.5",Sm={excavator:'<svg viewBox="0 0 64 40"><path d="M6 30h30v6H6z M10 24h22v6H10z M16 14h10v10H16z M26 18l14-12 14 6-4 4-10-3-10 9z M50 12l6 14-8 2-4-10z" fill="currentColor"/></svg>',truck:'<svg viewBox="0 0 64 40"><path d="M4 12h32l6 10v10H4z M42 16h10l8 8v8H42z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="26" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',mixer:'<svg viewBox="0 0 64 40"><ellipse cx="24" cy="18" rx="18" ry="11" fill="currentColor"/><path d="M42 14h10l8 8v10H42z M4 28h40v4H4z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',crane:'<svg viewBox="0 0 64 40"><path d="M4 26h52v6H4z M20 20h14v6H20z M24 22L58 4l2 3-34 18z M56 6v22" stroke="currentColor" stroke-width="2" fill="currentColor"/><circle cx="12" cy="34" r="4" fill="currentColor"/><circle cx="46" cy="34" r="4" fill="currentColor"/></svg>'},Zc={excavator:"Excavator",truck:"Dump Truck",mixer:"Mixer",crane:"Crane"},Kc=class{constructor(t){this.game=t;let e=document.getElementById("ui");this.root=e,e.innerHTML=`
      <div class="hud-tl">
        <div class="tl-row"><div class="money"><span class="coin">$</span><span id="money">0</span></div><button class="rank" id="rank" title="Your builder rank and daily rewards"><svg viewBox="0 0 40 40"><circle class="rk-bg" cx="20" cy="20" r="16"/><circle class="rk-fg" cx="20" cy="20" r="16" pathLength="100"/></svg><b id="rank-n">1</b><span id="rank-t">Apprentice</span></button></div>
        <div class="rent-line" id="rent-line"></div>
        <div class="contract" id="contract">
          <div class="c-title" id="c-title"></div>
          <div class="c-sub" id="c-sub"></div>
          <div class="c-items" id="c-items"></div>
          <div class="c-pay" id="c-pay"></div>
        </div>
      </div>
      <div class="hud-tr">
        <canvas id="minimap" width="180" height="180"></canvas>
        <div class="tr-buttons">
          <button class="ibtn" id="btn-daily" title="Daily rewards and jobs">${Yt.calendar}<i class="badge-dot"></i></button>
          <button class="ibtn" id="btn-mute" title="Sound on / off">${Yt.sound}</button>
          <button class="ibtn" id="btn-shop" title="Upgrades (O)">${Yt.wrench}</button>
          <button class="ibtn" id="btn-help" title="Controls (F1)">${Yt.help}</button>
          <button class="ibtn" id="btn-pause" title="Pause (P)">${Yt.pause}</button>
        </div>
      </div>
      <div class="hud-bl ctl" id="keys"></div>
      <div class="hud-br" id="machine"></div>
      <div class="prompt" id="prompt"></div>
      <div class="hint" id="hint"></div>
      <div class="toasts" id="toasts"></div>
      <div class="banner" id="banner"><div class="b-title"></div><div class="b-text"></div></div>
      <div class="waypoint" id="waypoint"><div class="wp-arrow"></div><div class="wp-label"></div></div>
      <div class="fleet" id="fleet"></div>
      <div class="fade" id="fade"></div>
      <div class="lmi" id="lmi"></div>
    `,this.el=r=>e.querySelector("#"+r),this.moneyEl=this.el("money"),this.titleEl=this.el("c-title"),this.subEl=this.el("c-sub"),this.itemsEl=this.el("c-items"),this.payEl=this.el("c-pay"),this.el("prompt").addEventListener("pointerdown",r=>{r.target.closest&&r.target.closest("#rescue")&&(r.stopPropagation(),t.recoverVehicle())}),this.keysEl=this.el("keys"),this.machineEl=this.el("machine"),this.promptEl=this.el("prompt"),this.hintEl=this.el("hint"),this.toastsEl=this.el("toasts"),this.bannerEl=this.el("banner"),this.wpEl=this.el("waypoint"),this.fleetEl=this.el("fleet"),this.fadeEl=this.el("fade"),this.map=this.el("minimap"),this.mapCtx=this.map.getContext("2d"),this.lastKeys="",this.lastItems="",this.lastMachine="",this.hintTimer=0,this.bannerTimer=0,this.shownMoney=0,this._v=new A,this.controls=new Yc(t,this.keysEl),this.buildFleet(),this.el("btn-pause").onclick=()=>t.menus?.openPause(),this.el("btn-daily").onclick=()=>t.menus?.openDaily(),this.el("rank").onclick=()=>t.menus?.openDaily(),this.rankEl={n:this.el("rank-n"),t:this.el("rank-t"),fg:e.querySelector(".rk-fg"),box:this.el("rank")},this.rentEl=this.el("rent-line"),this.dailyBtn=this.el("btn-daily"),this.el("btn-help").onclick=()=>t.menus?.openHelp(),this.el("btn-shop").onclick=()=>t.menus?.openShop();let i=this.el("btn-mute"),n=()=>{i.innerHTML=t.settings.master>0?Yt.sound:Yt.mute};i.onclick=()=>{t.settings.master>0?(this._lastMaster=t.settings.master,t.setSetting("master",0)):t.setSetting("master",this._lastMaster||.85),n()},n();for(let r of e.querySelectorAll("button"))r.addEventListener("pointerdown",o=>o.stopPropagation());this.drawMapBase()}buildFleet(){let t=this.game;this.fleetEl.innerHTML="",t.vehicles.forEach((e,i)=>{let n=document.createElement("button");n.className="fleet-btn",n.innerHTML=`<span class="fk">${i+1}</span>${Sm[e.type]||""}<span class="fn">${Zc[e.type]||e.name}</span>`,n.onclick=()=>t.callMachine(e),n.addEventListener("pointerdown",r=>r.stopPropagation()),this.fleetEl.appendChild(n),e._fleetBtn=n})}refreshMeta(){let t=this.game,e=t.meta;if(!e||!this.rankEl)return;let i=e.rank();this.rankEl.n.textContent!==String(i.level)&&(this.rankEl.n.textContent=i.level,this.rankEl.box.classList.remove("up"),this.rankEl.box.offsetWidth,this.rankEl.box.classList.add("up")),this.rankEl.t.textContent!==i.name&&(this.rankEl.t.textContent=i.name);let n=Math.round(Math.max(0,Math.min(1,i.progress))*100);this._rankPct!==n&&(this._rankPct=n,this.rankEl.fg.style.strokeDasharray=n+" 100");let r=e.rentPerHour(),o=r>0?`${Yt.house}<span>Rent <b>+${we(r)}</b>/h \xB7 ${e.houses} house${e.houses===1?"":"s"}</span>`:"";o!==this._rent&&(this._rent=o,this.rentEl.innerHTML=o);let a=e.canClaimDaily();this.dailyBtn.classList.toggle("has",a)}coinBurst(t=0){let e=Math.min(10,3+Math.floor(Math.log10(Math.max(10,t))*1.5)),i=this.moneyEl.getBoundingClientRect(),n=i.left+6,r=i.top+i.height/2,o=window.innerWidth,a=window.innerHeight;for(let l=0;l<e;l++){let c=document.createElement("div");c.className="fly-coin",c.innerHTML=Yt.coin;let h=o/2+(Math.random()-.5)*160,u=a*.42+(Math.random()-.5)*90;c.style.left=h+"px",c.style.top=u+"px",this.root.appendChild(c);let f=l*55;c.animate([{transform:"translate(-50%,-50%) scale(.4)",opacity:0},{transform:`translate(calc(-50% + ${(Math.random()-.5)*60}px), calc(-50% - 40px)) scale(1.1)`,opacity:1,offset:.25},{transform:`translate(calc(-50% + ${n-h}px), calc(-50% + ${r-u}px)) scale(.55)`,opacity:.9}],{duration:820,delay:f,easing:"cubic-bezier(.5,0,.75,.2)",fill:"forwards"}).onfinish=()=>{c.remove(),this.bumpMoney()}}}floatMoney(t,e){let i=document.createElement("div");i.className="float-money"+(t>=1e3?" big":""),i.textContent="+"+we(t),this.root.appendChild(i),(this.floaters||(this.floaters=[])).push({el:i,x:e.x,y:e.y,z:e.z,t:0})}updateFloaters(t){let e=this.floaters;if(!e||!e.length)return;let i=this.game.camera,n=window.innerWidth,r=window.innerHeight;for(let o=e.length-1;o>=0;o--){let a=e[o];a.t+=t;let l=this._v.set(a.x,a.y+1.6+a.t*1.3,a.z).project(i);if(!(l.z<1&&a.t<1.6)){a.el.remove(),e.splice(o,1);continue}let h=a.t<.15?.6+a.t/.15*.5:1.1-Math.min(.1,a.t-.15);a.el.style.transform=`translate(${(l.x*.5+.5)*n}px, ${(-l.y*.5+.5)*r}px) translate(-50%, -50%) scale(${h.toFixed(3)})`,a.el.style.opacity=String(Math.max(0,Math.min(1,(1.6-a.t)/.4)))}}medal(t,e){let i=document.createElement("div");i.className="medal-pop",i.innerHTML=`<div class="mp-ic">${Yt[t.icon]||Yt.star}</div><div class="mp-tx"><span>Medal unlocked</span><b>${t.title}</b><em>${t.desc}</em></div><div class="mp-r">+${we(e)}</div>`,this.root.appendChild(i),requestAnimationFrame(()=>i.classList.add("in")),setTimeout(()=>i.classList.remove("in"),3600),setTimeout(()=>i.remove(),4200)}bumpMoney(){let t=this.moneyEl.parentElement;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}toast(t,e="",i=""){let n=document.createElement("div");for(n.className="toast "+i,n.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,this.toastsEl.appendChild(n),setTimeout(()=>n.classList.add("out"),2300),setTimeout(()=>n.remove(),2900);this.toastsEl.children.length>4;)this.toastsEl.firstChild.remove()}banner(t,e,i=4.5){this.bannerEl.querySelector(".b-title").textContent=t,this.bannerEl.querySelector(".b-text").textContent=e,this.bannerEl.classList.add("show"),this.bannerTimer=i}hint(t,e=4){this.hintEl.textContent=t,this.hintEl.classList.add("show"),this.hintTimer=e}fade(t){this.fadeEl.classList.toggle("on",t)}update(t){let e=this.game,i=e.jobs.money;this.shownMoney+=(i-this.shownMoney)*Math.min(1,t*6),Math.abs(i-this.shownMoney)<1&&(this.shownMoney=i),this.moneyEl.textContent=we(this.shownMoney).slice(1);let n=e.jobs.objectives(),r=JSON.stringify(n);if(r!==this.lastItems){this.lastItems=r,this.titleEl.textContent=n.title,this.subEl.textContent=n.sub,this.itemsEl.innerHTML=n.items.map(a=>`<div class="c-item ${a.progress>=1?"done":""}"><div class="c-row"><span>${a.text}</span><span class="c-val">${a.label}</span></div><div class="bar"><i style="width:${Math.round(a.progress*100)}%"></i></div></div>`).join("");let o=e.jobs.plot;if(o&&o.design){let a=Math.round(o.design.pay*e.jobs.payMultiplier());this.payEl.innerHTML=`${Yt.house}<span>Handover <b>${we(a)}</b> \xB7 then <b>+${we(Math.round(a*.02))}/h</b> rent</span>`}else this.payEl.innerHTML=""}this.hintTimer>0&&(this.hintTimer-=t,this.hintTimer<=0&&this.hintEl.classList.remove("show")),this.bannerTimer>0&&(this.bannerTimer-=t,this.bannerTimer<=0&&this.bannerEl.classList.remove("show")),this._metaT=(this._metaT||0)-t,this._metaT<=0&&(this._metaT=.5,this.refreshMeta()),this.updateFloaters(t),this.updatePrompt(),this.updateKeys(),this.updateMachine(),this.updateWaypoint(),this.updateFleet(),this.drawMap()}updatePrompt(){let t=this.game,e="",i=n=>pn(t.input,n);if(t.active&&t.stuck){e=`<button class="rescue" id="rescue">${t.touch?"":i("KeyR")}<span>Stuck? <b>Free the machine</b></span></button>`,e!==this._prompt&&(this._prompt=e,this.promptEl.innerHTML=e,this.promptEl.classList.add("show","has-btn"));return}if(this.promptEl.classList.remove("has-btn"),t.active){let n=t.active;if(n.type==="mixer"){let r=n.hud();r.loading?e="Loading concrete\u2026 "+Math.round(r.load/n.capacity*100)+"%":r.inBay&&r.load>=n.capacity-.01&&(e="Drum full - drive to the formwork")}if(n.type==="crane"&&n.mode==="work"&&n.outrig<.98&&(e="Setting up outriggers\u2026"),n.type==="crane"&&n.mode==="work"&&n.outrig>=.98&&!n.load&&t.jobs.pickupCandidate(n.hook)&&(e=(t.touch?"Tap HOOK":i("Space"))+" Hook on"),n.type==="crane"&&n.load){let r=n.hud();r.slot&&r.slot.ok&&r.resting?e=(t.touch?"Tap HOOK":i("Space"))+" Release - it fits!":r.resting&&(e=(t.touch?"Tap HOOK":i("Space"))+" Release here")}}else{let n=t.nearestVehicle();n&&(e=(t.touch?"":i("KeyF")+" ")+"Get in the "+(Zc[n.type]||n.name))}e!==this._prompt&&(this._prompt=e,this.promptEl.innerHTML=e,this.promptEl.classList.toggle("show",!!e))}updateKeys(){this.controls.update()}updateMachine(){let t=this.game,e=t.active,i=this.machineEl;if(!e){this.mKey&&(i.innerHTML="",i.classList.remove("show"),this.mKey="");return}let n=e.hud(),r=e.type==="crane"&&n.mode==="work",o=e.type+"|"+(n.mode||"");if(o!==this.mKey){this.mKey=o,this.mVals={};let d=n.mode?`<span class="ch-m ${n.mode}">${n.mode==="dig"?"Dig":n.mode==="work"?"Crane":"Drive"}</span>`:"",p=(g,y,_="")=>`<div class="st ${_}" id="st-${g}"><div class="st-r"><span>${y}</span><b></b></div><div class="bar"><i></i></div></div>`,x="";e.type==="excavator"&&(x=p("a","Bucket")),e.type==="truck"&&(x=p("a","Load")+p("b","Body","thin")),e.type==="mixer"&&(x=p("a","Concrete","grey")),e.type==="crane"&&!r&&(x='<div class="st-note">Outriggers stowed</div>'),r&&(x='<div class="cgrid"><div><span>Radius</span><b id="cr-r"></b></div><div><span>Boom</span><b id="cr-b"></b></div><div><span>Hook</span><b id="cr-h"></b></div><div><span>Load</span><b id="cr-l"></b></div></div>'),i.innerHTML=`
        <div class="mh"><span class="mh-ic">${Sm[e.type]||""}</span><span class="mh-n">${Zc[e.type]||e.name}</span>${d}</div>
        <div class="mb">
          <div class="dial${r?" lmi":""}">
            <svg viewBox="0 0 120 100"><path class="d-bg" d="${Mm}"/>${r?"":`<path class="d-bg2" d="${wm}"/><path class="d-rpm" d="${wm}" pathLength="100"/>`}<path class="d-val" d="${Mm}" pathLength="100"/></svg>
            <div class="d-num"><b>0</b><span>${r?"load moment":"km/h"}</span></div>
            ${r?"":'<div class="d-gear">N</div>'}
          </div>
          <div class="mstats">${x}</div>
        </div>
        <div class="mnote"></div>`;let m=g=>i.querySelector(g);this.mEl={num:m(".d-num b"),val:m(".d-val"),rpm:m(".d-rpm"),gear:m(".d-gear"),dial:m(".dial"),note:m(".mnote"),a:m("#st-a"),b:m("#st-b"),cr:r?{r:m("#cr-r"),b:m("#cr-b"),h:m("#cr-h"),l:m("#cr-l")}:null},i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}let a=this.mEl,l=this.mVals,c=(d,p,x)=>{p&&l[d]!==x&&(l[d]=x,p.textContent=x)},h=(d,p,x)=>{let m=Math.round(Z(x,0,1)*1e3)/10;p&&l[d]!==m&&(l[d]=m,p.style.strokeDasharray=`${m} 100`,p.style.opacity=m>.4?1:0)},u=(d,p,x,m,g,y=1)=>{if(!p)return;c(d+"t",p.querySelector("b"),`${x.toFixed(y)} / ${m.toFixed(y)}${g}`);let _=Math.round(Z(x/m,0,1)*100);l[d+"w"]!==_&&(l[d+"w"]=_,p.querySelector("i").style.width=_+"%"),p.classList.toggle("full",x>=m-.01)},f="";if(r){let d=Z(n.util,0,1.25);c("num",a.num,Math.round(d*100)+"%"),h("val",a.val,d/1.25);let p=n.overload?"over":d>.85?"warn":"";l.cls!==p&&(l.cls=p,a.dial.classList.remove("warn","over"),p&&a.dial.classList.add(p)),c("r",a.cr.r,n.radius.toFixed(1)+" m"),c("b",a.cr.b,n.boom.toFixed(1)+" m"),c("h",a.cr.h,n.hookH.toFixed(1)+" m"),c("l",a.cr.l,n.load.toFixed(1)+" / "+n.capacity.toFixed(1)+" t"),n.overload&&(f='<span class="warn">Overload \u2014 raise the boom or pull it in</span>')}else{let d=(e.drive?.maxSpeed||10)*3.6;c("num",a.num,String(Math.round(n.speed))),h("val",a.val,n.speed/d),h("rpm",a.rpm,(n.rpm||0)/2400),n.gear===void 0?a.gear&&(a.gear.style.display="none"):c("gear",a.gear,n.gear<0?"R":n.speed<.5?"N":"D")}if(e.type==="excavator"&&u("a",a.a,n.fill,n.capacity," m\xB3"),e.type==="truck"&&(u("a",a.a,n.load,n.capacity," m\xB3"),a.b)){c("bt",a.b.querySelector("b"),Math.round(n.tip*57)+"\xB0");let d=Math.round(Z(n.tip/.9,0,1)*100);l.bw!==d&&(l.bw=d,a.b.querySelector("i").style.width=d+"%")}e.type==="mixer"&&(u("a",a.a,n.load,n.capacity," m\xB3"),n.loading?f='<span class="info">Loading concrete\u2026</span>':n.pour>.05&&(f='<span class="info">Pouring\u2026</span>')),f!==l.note&&(l.note=f,a.note.innerHTML=f)}currentWaypoint(){let t=this.game,e=t.guide?t.guide.target():null;if(!e)return t.jobs.waypoint();if(e.label)return e;let i="Go here";for(let r of t.vehicles)Math.hypot(r.pos.x-e.x,r.pos.z-e.z)<4.5&&(i=Zc[r.type]||i);let n=t.jobs.plot;return i==="Go here"&&n&&Math.hypot(n.def.x-e.x,n.def.z-e.z)<8&&(i="Pit"),i==="Go here"&&t.jobs.inSpoilYard(e.x,e.z,4)&&(i="Spoil Yard"),i==="Go here"&&Math.hypot(e.x-50,e.z-44)<14&&(i="Concrete Plant"),{...e,y:void 0,label:i}}updateWaypoint(){let t=this.game,e=this.currentWaypoint();if(!e||t.menus?.open){this.wpEl.style.display="none";return}let i=t.world.terrain,n=e.y!==void 0?e.y+1.2:i.heightAt(e.x,e.z)+3.5,r=this._v.set(e.x,n,e.z),o=t.camera,a=t.active?t.active.pos:t.player.pos,l=Math.hypot(e.x-a.x,e.z-a.z);r.project(o);let c=window.innerWidth,h=window.innerHeight,u=(r.x*.5+.5)*c,f=(-r.y*.5+.5)*h,d=r.z>1;d&&(u=c-u,f=h-f);let p=46,x=h*.7,m=d||u<p||u>c-p||f<p+60||f>x;if(l<7&&!m&&e.label!=="Target"&&e.label!=="Next element"){this.wpEl.style.display="none";return}if(u=Z(u,p,c-p),f=Z(f,p+60,x),u>c-330&&f<250&&(f=250),u<330&&f<260&&(f=260),this.wpEl.style.display="block",this.wpEl.style.transform=`translate(${u}px, ${f}px)`,this.wpEl.classList.toggle("edge",m),m){let y=Math.atan2(f-h/2,u-c/2);this.wpEl.querySelector(".wp-arrow").style.transform=`rotate(${y+Math.PI/2}rad)`}else this.wpEl.querySelector(".wp-arrow").style.transform="";let g=e.label+(l>8?" \xB7 "+Math.round(l)+" m":"");g!==this._wpLabel&&(this._wpLabel=g,this.wpEl.querySelector(".wp-label").textContent=g)}updateFleet(){for(let t of this.game.vehicles)t._fleetBtn&&t._fleetBtn.classList.toggle("active",t===this.game.active)}drawMapBase(){let t=document.createElement("canvas");t.width=t.height=360;let e=t.getContext("2d"),i=360/224,n=o=>(o+112)*i;e.fillStyle="#3d5a2e",e.fillRect(0,0,360,360),e.fillStyle="#2d4523",e.fillRect(0,0,360,10*i),e.fillRect(0,350-10*i,360,30);let r={depot:"#7d7a72",plant:"#a7a7a2",spoil:"#6b4a2f",quarry:"#8a8579"};for(let o in Ge){let a=Ge[o];e.fillStyle=r[o],e.fillRect(n(a.x-a.w/2),n(a.z-a.d/2),a.w*i,a.d*i)}e.strokeStyle="#2b2d30",e.lineCap="butt";for(let o of Ns)e.lineWidth=o.w*i,e.beginPath(),e.moveTo(n(o.x0),n(o.z0)),e.lineTo(n(o.x1),n(o.z1)),e.stroke();e.strokeStyle="#8f8a80";for(let o of Mr)e.lineWidth=o.w*i,e.beginPath(),e.moveTo(n(o.x0),n(o.z0)),e.lineTo(n(o.x1),n(o.z1)),e.stroke();e.fillStyle="rgba(255,255,255,0.85)",e.font="bold 15px Arial",e.textAlign="center",e.fillText("DEPOT",n(Ge.depot.x),n(Ge.depot.z)+5),e.fillText("PLANT",n(Ge.plant.x),n(Ge.plant.z)+5),e.fillText("SPOIL",n(Ge.spoil.x),n(Ge.spoil.z)+5),e.fillText("GRAVEL",n(Ge.quarry.x),n(Ge.quarry.z)+5),this.mapBase=t}drawMap(){let t=this.game,e=this.mapCtx,i=180,n=70,r=t.active?t.active.pos:t.player.pos,o=i/2/n;e.save(),e.clearRect(0,0,i,i),e.beginPath(),e.arc(i/2,i/2,i/2-2,0,Math.PI*2),e.clip();let a=360/224,l=(r.x+112)*a,c=(r.z+112)*a,h=n*2*a;e.drawImage(this.mapBase,l-h/2,c-h/2,h,h,0,0,i,i);let u=(p,x)=>[i/2+(p-r.x)*o,i/2+(x-r.z)*o];for(let p of t.jobs.plots){let[x,m]=u(p.def.x,p.def.z),g=p===t.jobs.plot;e.fillStyle=p.state==="done"?"#c9b9a0":g?"rgba(242,183,5,0.55)":"rgba(255,255,255,0.18)",e.fillRect(x-p.lot.hx*o,m-p.lot.hz*o,p.lot.hx*2*o,p.lot.hz*2*o),p.state==="done"&&(e.fillStyle="#a0522d",e.fillRect(x-p.pit.hx*o,m-p.pit.hz*o,p.pit.hx*2*o,p.pit.hz*2*o))}for(let p of t.vehicles){let[x,m]=u(p.pos.x,p.pos.z);e.save(),e.translate(x,m),e.rotate(-p.heading),e.fillStyle=p===t.active?"#ffd23f":"#f0a020",e.strokeStyle="#222",e.lineWidth=1,e.fillRect(-3,-5,6,10),e.strokeRect(-3,-5,6,10),e.restore()}let f=this.currentWaypoint();if(f){let[p,x]=u(f.x,f.z),m=p-i/2,g=x-i/2,y=Math.hypot(m,g);y>i/2-10&&(p=i/2+m/y*(i/2-10),x=i/2+g/y*(i/2-10)),e.fillStyle="#4fc3ff",e.strokeStyle="#fff",e.lineWidth=2,e.beginPath(),e.arc(p,x,5,0,Math.PI*2),e.fill(),e.stroke()}e.translate(i/2,i/2);let d=t.rig.yaw;e.rotate(-d),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-7),e.lineTo(5,6),e.lineTo(0,3),e.lineTo(-5,6),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(255,255,255,0.5)",e.lineWidth=2,e.beginPath(),e.arc(i/2,i/2,i/2-2,0,Math.PI*2),e.stroke(),e.fillStyle="#fff",e.font="bold 12px Arial",e.textAlign="center",e.fillText("N",i/2,14)}};var Ju=[{id:"bucket",title:"Bigger bucket",desc:"+0.4 m\xB3 per scoop",prices:[5e3,9e3]},{id:"hydraulics",title:"Hydraulic pump",desc:"Excavator arm moves 25% faster",prices:[4e3,8e3]},{id:"body",title:"Truck body extension",desc:"+3 m\xB3 per load",prices:[6e3,1e4]},{id:"engine",title:"Turbo engines",desc:"Trucks and mixer: +20% power and top speed",prices:[4e3,8e3]},{id:"drum",title:"Large mixer drum",desc:"+2 m\xB3 of concrete per trip",prices:[5e3,9e3]},{id:"winch",title:"Crane winch & slew motors",desc:"Hoist and slew 35% faster",prices:[4e3,7e3]},{id:"boom",title:"Extra boom section",desc:"+6 m of reach",prices:[9e3]}],qo=[{id:"yellow",title:"Hardhat Yellow",color:15774234,price:0},{id:"orange",title:"Safety Orange",color:15234588,price:3e3},{id:"white",title:"Arctic White",color:15330542,price:3e3},{id:"green",title:"Forest Green",color:4028995,price:4e3},{id:"blue",title:"Royal Blue",color:3104680,price:4e3},{id:"black",title:"Night Black",color:2763824,price:6e3},{id:"gold",title:"Streak Gold",color:14264619,price:null,streak:7,metal:!0}],jc=class{constructor(t){this.game=t;let e=document.createElement("div");e.className="modal-wrap",e.innerHTML='<div class="modal" id="modal"></div>',document.body.appendChild(e),this.wrap=e,this.box=e.querySelector("#modal"),this.open=null,e.addEventListener("pointerdown",i=>i.stopPropagation()),e.addEventListener("click",i=>{i.target===e&&this.open!=="result"&&this.close()})}show(t,e){let i=this.game;this.open||(i.setPaused(!0),i.audio?.play("uiOpen")),this.open=t,this.box.innerHTML=e,this.wrap.classList.add("show")}close(){this.open&&(this.open=null,this.wrap.classList.remove("show"),this.game.audio?.play("uiClose"),this.game.setPaused(!1))}bind(t,e){let i=this.box.querySelector(t);i&&(i.onclick=n=>{this.game.audio?.play("uiClick"),e(n)})}openPause(){if(this.open==="pause")return this.close();this.show("pause",`<h2>Paused</h2><p>${this.game.jobs.objectives().title}</p>
      <div class="mbtns">
        <button class="mbtn primary" id="m-resume">Resume</button>
        <button class="mbtn" id="m-shop">Upgrades</button>
        <div class="row2"><button class="mbtn" id="m-help">Controls</button><button class="mbtn" id="m-train">Replay training</button></div>
        <div class="row2"><button class="mbtn" id="m-daily">Daily</button><button class="mbtn" id="m-medals">Medals</button></div>
        <button class="mbtn" id="m-settings">Settings</button>
        ${this.game.active?'<button class="mbtn" id="m-free">Machine stuck? Free it</button>':""}
        ${this.game.jobs.plot?"":'<button class="mbtn" id="m-valley">Start a new valley (+25% pay)</button>'}
      </div>`),this.bind("#m-valley",()=>this.game.newValley()),this.bind("#m-free",()=>{this.close(),this.game.recoverVehicle()}),this.bind("#m-resume",()=>this.close()),this.bind("#m-shop",()=>this.openShop()),this.bind("#m-help",()=>this.openHelp()),this.bind("#m-train",()=>{this.game.tutorial.restart(),this.close()}),this.bind("#m-daily",()=>this.openDaily()),this.bind("#m-medals",()=>this.openMedals()),this.bind("#m-settings",()=>this.openSettings())}openSettings(){let t=this.game,e=t.settings,i=(n,r)=>`<span class="seg" data-key="${n}">${r.map(([o,a])=>`<button data-v="${o}" class="${String(e[n])===String(o)?"on":""}">${a}</button>`).join("")}</span>`;this.show("settings",`<h2>Settings</h2>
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
        <h3>On foot</h3>${i(e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Walk")}${i(e("KeyF"),"Get in / out")}${i("1 \u2013 4","Call a machine")}${i("Drag / wheel","Camera")}${i(e("KeyR"),"Free a stuck machine")}${i(e("KeyC"),"Chase / cab / hook camera")}
        <h3>Excavator</h3>${i(e("Tab"),"Drive / Dig mode")}${i(e("KeyW")+e("KeyS"),"Arm up / down")}${i(e("KeyA")+e("KeyD"),"Swing")}${i(e("ArrowUp")+e("ArrowDown"),"Reach out / in")}${i(e("ArrowLeft"),"Scoop")}${i(e("ArrowRight"),"Dump")}
        <h3>Trucks</h3>${i(e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Drive")}${i(e("Space"),"Brake")}${i(e("ArrowUp")+e("ArrowDown"),"Tip body")}${i(e("ArrowUp"),"Pour (mixer)")}${i(e("KeyQ")+e("KeyE"),"Swing chute")}${i(e("KeyH"),"Horn")}
        <h3>Crane</h3>${i(e("Tab"),"Outriggers")}${i(e("KeyA")+e("KeyD"),"Slew")}${i(e("KeyW")+e("KeyS"),"Boom up / down")}${i(e("ArrowLeft")+e("ArrowRight"),"Telescope")}${i(e("ArrowUp")+e("ArrowDown"),"Hoist")}${i(e("KeyQ")+e("KeyE"),"Turn load")}${i(e("Space"),"Hook / release")}${i(e("KeyC"),"Hook camera")}
      </div>
      <p class="small">Gamepad: left stick drives, right stick works the tool, A = action, Y = get in/out, X = mode, B = camera.</p>
      <div class="mbtns row2"><button class="mbtn primary" id="m-back">Got it</button><button class="mbtn" id="m-train2">Replay training</button></div>`),this.bind("#m-back",()=>this.close()),this.bind("#m-train2",()=>{this.game.tutorial.restart(),this.close()})}openShop(){let t=this.game,e=t.upgrades,i=Ju.map(r=>{let o=e[r.id]||0,a=o>=r.prices.length,l=a?0:r.prices[o],c=!a&&t.jobs.money>=l;return`<div class="shop-item"><div><div class="si-t">${r.title}</div><div class="si-d">${r.desc}</div><div class="si-lv">Level ${o} / ${r.prices.length}</div></div>
        <button class="mbtn ${c?"primary":""}" data-up="${r.id}" ${c?"":"disabled"}>${a?"Maxed":we(l)}</button></div>`}).join(""),n=qo.map(r=>{let o=(t.ownedPaints||[]).includes(r.id)||r.price===0,a=t.paint===r.id,l=o||r.price!==null&&t.jobs.money>=r.price,c="#"+r.color.toString(16).padStart(6,"0"),h=a?"In use":o?"Paint":r.streak?`${r.streak}-day streak`:we(r.price);return`<div class="shop-item"><div style="display:flex;gap:10px;align-items:center"><span class="swatch${r.metal?" metal":""}" style="background:${c}"></span><div><div class="si-t">${r.title}</div>${r.streak&&!o?'<div class="si-d">Log in 7 days in a row to unlock</div>':""}</div></div>
        <button class="mbtn ${a?"":l?"primary":""}" data-paint="${r.id}" ${a||!l?"disabled":""}>${h}</button></div>`}).join("");this.show("shop",`<h2>Upgrades</h2><div class="money-line">Cash: ${we(t.jobs.money)}</div>${i}<h2 style="font-size:26px;margin-top:16px">Fleet paint</h2>${n}
      <div class="mbtns"><button class="mbtn" id="m-back">Close</button></div>`);for(let r of this.box.querySelectorAll("[data-up]"))r.onclick=()=>{t.buyUpgrade(r.dataset.up)&&this.openShop()};for(let r of this.box.querySelectorAll("[data-paint]"))r.onclick=()=>{t.buyPaint(r.dataset.paint)&&this.openShop()};this.bind("#m-back",()=>this.close())}resultMeta(){let t=this.game.meta;if(!t)return"";let e=t.rentPerHour();return`<div class="res-meta">
      <div>${Yt.house}<span>Your houses now pay <b>${we(e)}/h</b> in rent \u2014 even while you are away.</span></div>
      <div id="res-daily">${this.resultDaily()}</div>
    </div>`}resultDaily(){let t=this.game.meta;return t.daily.claimed?`${Yt.calendar}<span>Come back tomorrow: <b>day ${t.daily.streak+1}</b> bonus <b>${we(t.streakReward(t.daily.streak+1))}</b> + the rent that piled up.</span>`:`${Yt.calendar}<span>Your <b>day ${t.daily.streak}</b> streak bonus is ready.</span><button class="mini-claim" id="res-claim">Claim ${we(t.streakReward())}</button>`}openDaily(t=!1){let e=this.game,i=e.meta;if(!i)return;i.accrueRent();let n=Math.min(i.daily.streak,7),r=kc.map((g,y)=>{let _=y+1,v=_<n||_===n&&i.daily.claimed;return`<div class="sk ${v?"got":_===n?"now":"next"}${_===7?" seven":""}"><span>Day ${_}</span>${_===7?`<i class="sk-gift">${Yt.gift}</i>`:""}<b>${we(Math.round(g*i.mult))}</b>${v?`<i class="sk-ok">${Yt.check}</i>`:""}</div>`}).join(""),o=(i.jobs?i.jobs.list:[]).map(g=>{let y=i.jobInfo(g);if(!y)return"";let _=y.unit==="$"?we(y.have):(Number.isInteger(y.have)?y.have:y.have.toFixed(1))+(y.unit&&y.unit!=="$"?" "+y.unit:""),v=y.unit==="$"?we(y.target):y.target+(y.unit?" "+y.unit:"");return`<div class="dj-row ${y.done?"done":""}"><div class="dj-t"><span>${y.text}</span><b>${y.done?Yt.check:"+"+we(y.reward)}</b></div><div class="bar"><i style="width:${Math.round(y.progress*100)}%"></i></div><div class="dj-n">${y.done?"Done":_+" / "+v}</div></div>`}).join(""),a=i.msToMidnight(),l=Math.floor(a/36e5),c=Math.floor(a/6e4)%60,h=i.rank(),u=i.canClaimDaily()?i.streakReward():0,f=t?Math.floor(i.rent.bank):0,d=u+f,p=i.rentPerHour(),x=d>0?`<div class="mbtns d-cta">
        <button class="mbtn primary" id="d-claim">Collect ${we(d)}</button>
        ${e.sdk.active?`<button class="mbtn ad" id="d-double">Collect ${we(d*2)} \u2014 watch an ad</button>`:""}
      </div>`:"";this.show("daily",`<h2>${t?"Welcome back!":"Daily"}</h2>
      ${t&&f>0?`<div class="wb-rent">${Yt.house}<div>Your ${i.houses} house${i.houses===1?"":"s"} earned <b>${we(f)}</b> in rent while you were away.</div></div>`:""}
      <div class="sk-row">${r}</div>
      <div class="sk-note">${i.daily.claimed?`Come back tomorrow for <b>${we(i.streakReward(i.daily.streak+1))}</b>.`:`Your <b>day ${i.daily.streak}</b> bonus is ready!`} Day 7 unlocks the <b>gold paint</b>. Miss a day and the streak starts over.</div>
      ${x}
      <h3 class="dj-h"><span>Daily jobs</span><span class="dj-time">new jobs in ${l}h ${c}m</span></h3>
      <div class="dj">${o}</div>
      <div class="dj-all ${i.jobs&&i.jobs.all?"done":""}">All three done: <b>+${we(i.allBonus())}</b></div>
      <div class="rk-line"><div class="rk-big"><b>${h.level}</b></div><div class="rk-info"><div class="rk-name"><b>${h.name}</b><span>level ${h.level}</span></div><div class="bar"><i style="width:${Math.round(Math.max(0,Math.min(1,h.progress))*100)}%"></i></div><div class="small">${we(Math.max(0,h.next-e.jobs.earned))} more earnings to level ${h.level+1}</div></div></div>
      <button class="medal-link" id="d-medals">${Yt.star}<span>Medals <b>${i.ach.length} / ${i.achievementList().length}</b></span><i>\u203A</i></button>
      <div class="rent-info">${Yt.house}<span>${p>0?`Your houses pay <b>${we(p)}/h</b> in rent, even while you are away (up to 10 hours).`:"Every house you hand over pays rent from then on \u2014 even while you are away."}</span></div>
      <div class="mbtns"><button class="mbtn" id="d-close">${d>0?"Later":"Back to work"}</button></div>`);let m=g=>{i.claimDaily(g),t&&i.collectRent(g,"Rent while you were away"),e.audio?.play("cashBig",{volume:.7}),this.close(),e.hud?.refreshMeta()};this.bind("#d-claim",()=>m(1)),this.bind("#d-medals",()=>this.openMedals()),this.bind("#d-close",()=>this.close()),this.bind("#d-double",async()=>{let g=this.box.querySelector("#d-double");g.disabled=!0,g.textContent="Loading ad\u2026",await e.showRewardedAd()?m(2):g.textContent="No ad available right now"})}openMedals(){let t=this.game,e=t.meta,i=e.achievementList(),n=i.map(r=>`<div class="md ${r.got?"got":""}"><div class="md-ic">${Yt[r.icon]||Yt.star}</div><div class="md-tx"><b>${r.title}</b><span>${r.desc}</span>${r.got?"":`<div class="bar"><i style="width:${Math.round(r.progress*100)}%"></i></div>`}</div><div class="md-r">${r.got?Yt.check:"+"+we(r.reward)}</div></div>`).join("");this.show("medals",`<h2>Medals</h2><p>${e.ach.length} of ${i.length} unlocked. Each one pays once.</p><div class="md-list">${n}</div>
      <div class="mbtns"><button class="mbtn" id="m-back">Back</button></div>`),this.bind("#m-back",()=>this.openDaily())}openResult(t,e){let i=this.game,n=t.elements.length,r=t.elements.filter(c=>c.perfect).length,o=1+(r>=n*.5?1:0)+(r>=n*.85?1:0),a=i.sdk.active&&!this.adUsedFor?.has(t.id);this.show("result",`<h2>${t.def.name} is finished!</h2>
      <div class="stars">${"\u2605".repeat(o)}${"\u2606".repeat(3-o)}</div>
      <div class="result-big">+${we(e)}</div>
      <p style="text-align:center">${r} of ${n} elements set perfectly. The new owners are moving in!</p>
      <div class="mbtns">
        ${a?'<button class="mbtn ad" id="m-double">Double the payout (watch an ad)</button>':""}
        <button class="mbtn primary" id="m-next">${i.jobs.plot?"Next plot: "+i.jobs.plot.def.name:"Keep exploring"}</button>
        ${i.jobs.plot?"":'<button class="mbtn" id="m-valley">Start a new valley (+25% pay)</button>'}
      </div>
      ${this.resultMeta()}
      <p class="small" style="text-align:center">Total earned: ${we(i.jobs.earned)} \xB7 Houses built: ${i.jobs.stats.built}</p>`),this.bind("#m-next",async()=>{this.close(),this.watchedReward||await i.showMidgameAd(),this.watchedReward=!1,i.focusNextPlot()}),this.bind("#m-valley",()=>this.game.newValley()),this.bind("#res-claim",()=>{i.meta.claimDaily(1),i.audio?.play("cashBig",{volume:.7});let c=this.box.querySelector("#res-daily");c&&(c.innerHTML=this.resultDaily()),i.hud?.refreshMeta()}),this.bind("#m-double",async()=>{let c=this.box.querySelector("#m-double");c.disabled=!0,c.textContent="Loading ad\u2026";let h=await i.showRewardedAd();this.adUsedFor=this.adUsedFor||new Set,h?(this.adUsedFor.add(t.id),this.watchedReward=!0,i.jobs.pay(e,"Bonus from the happy owners"),i.audio?.play("cashBig"),c.textContent="Payout doubled!"):c.textContent="No ad available right now"})}};var Tm='<div class="ring"><i class="chev u"></i><i class="chev d"></i><i class="chev l"></i><i class="chev r"></i></div>',Jc=class{constructor(t){this.game=t;let e=t.input,i=document.createElement("div");i.className="touch",i.innerHTML=`
      <div class="stick left" data-axis="move">${Tm}<div class="nub"></div><div class="lbl" id="t-lbl-l"></div></div>
      <div class="stick right" data-axis="tool">${Tm}<div class="nub"></div><div class="lbl" id="t-lbl-r"></div></div>
      <button class="tbtn big" data-btn="interact" style="right:192px;bottom:16px"></button>
      <button class="tbtn" data-btn="mode" style="right:28px;bottom:188px"></button>
      <button class="tbtn" data-btn="action" style="right:100px;bottom:188px"></button>
      <button class="tbtn" data-btn="camera" style="left:192px;bottom:16px"></button>
      <button class="tbtn" data-aux="-1" style="left:190px;bottom:92px"><i>${Yt.rotL}</i><span>Turn</span></button>
      <button class="tbtn" data-aux="1" style="left:258px;bottom:92px"><i>${Yt.rotR}</i><span>Turn</span></button>
    `,document.body.appendChild(i),this.root=i,this.btn={};for(let l of i.querySelectorAll("[data-btn]"))this.btn[l.dataset.btn]=l;this.aux=[...i.querySelectorAll("[data-aux]")];for(let l of i.querySelectorAll(".stick")){let c=l.querySelector(".nub"),h=l.dataset.axis,u=null,f=0,d=0,p=60,x=g=>{let y=g.clientX-f,_=g.clientY-d,v=Math.hypot(y,_);v>p&&(y*=p/v,_*=p/v),c.style.transform=`translate(${y}px, ${_}px)`,l.classList.toggle("on",v>8);let M=y/p,w=-_/p;e.setTouchAxis(h,Math.abs(M)<.12?0:M,Math.abs(w)<.12?0:w)};l.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),u=g.pointerId;let y=l.getBoundingClientRect();f=y.left+y.width/2,d=y.top+y.height/2,l.setPointerCapture(u),x(g),t.audio?.unlock()}),l.addEventListener("pointermove",g=>{g.pointerId===u&&x(g)});let m=g=>{g.pointerId===u&&(u=null,c.style.transform="",l.classList.remove("on"),e.setTouchAxis(h,0,0))};l.addEventListener("pointerup",m),l.addEventListener("pointercancel",m)}for(let l of i.querySelectorAll("[data-btn]")){let c=l.dataset.btn;l.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),e.touchPress(c),l.classList.add("on"),t.audio?.unlock()});let h=()=>{e.touchRelease(c),l.classList.remove("on")};l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h),l.addEventListener("pointerleave",h)}for(let l of this.aux){let c=+l.dataset.aux;l.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),e.setTouchAxis("aux",c,0),l.classList.add("on")});let h=()=>{e.setTouchAxis("aux",0,0),l.classList.remove("on")};l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h),l.addEventListener("pointerleave",h)}let n=new Map,r=0,o=t.renderer.domElement;o.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&(n.set(l.pointerId,{x:l.clientX,y:l.clientY}),t.audio?.unlock())}),o.addEventListener("pointermove",l=>{if(l.pointerType!=="touch"||!n.has(l.pointerId))return;let c=n.get(l.pointerId);if(n.size===1&&e.touchLook((l.clientX-c.x)*1.3,(l.clientY-c.y)*1.3),c.x=l.clientX,c.y=l.clientY,n.size===2){let[h,u]=[...n.values()],f=Math.hypot(h.x-u.x,h.y-u.y);r&&e.touchZoom((r-f)*.02),r=f}});let a=l=>{n.delete(l.pointerId),n.size<2&&(r=0)};o.addEventListener("pointerup",a),o.addEventListener("pointercancel",a)}show(t){this.root.classList.toggle("show",t),document.body.classList.toggle("is-touch",t)}update(){let t=this.game,e=t.active,i=(u,f,d,p=!0,x=!1)=>{if(!u)return;let m=f+d;u._t!==m&&(u.innerHTML=`<i>${Yt[f]}</i><span>${d}</span>`,u._t=m),u.style.display=p?"flex":"none",u.classList.toggle("hot",x)},n=!e&&t.nearestVehicle();i(this.btn.interact,e?"exit":"enter",e?"Get out":"Get in",!!e||!!n,!!n),e&&e.type==="excavator"?i(this.btn.mode,e.mode==="dig"?"drive":"dig",e.mode==="dig"?"Drive":"Dig",!0,e.mode!=="dig"&&t.tutorial?.wants?.("mode")):e&&e.type==="crane"?i(this.btn.mode,e.mode==="work"?"stow":"setup",e.mode==="work"?"Stow":"Set up",!0,e.mode!=="work"&&t.tutorial?.wants?.("mode")):i(this.btn.mode,"dig","Mode",!1),e&&e.type==="crane"&&e.mode==="work"?i(this.btn.action,"hook",e.load?"Release":"Hook",!0,t.tutorial?.wants?.("action")):e?i(this.btn.action,"brake","Brake"):i(this.btn.action,"jump","Jump"),i(this.btn.camera,"camera","Camera",!!e);let r=!!e&&e.type==="crane"&&e.mode==="work";for(let u of this.aux)u.style.display=r?"flex":"none";let o=this.root.querySelector("#t-lbl-l"),a=this.root.querySelector("#t-lbl-r"),l="Walk",c="";e&&e.type==="excavator"?(l=e.mode==="dig"?"Arm \xB7 Swing":"Drive",c=e.mode==="dig"?"Reach \xB7 Bucket":"Boom \xB7 Bucket"):e&&e.type==="crane"&&e.mode==="work"&&e.controlScheme==="simple"?(l="Move hook",c="Hoist"):e&&e.type==="truck"?(l="Drive",c="Tip body"):e&&e.type==="mixer"?(l="Drive",c="Pour"):e&&e.type==="crane"&&(l=e.mode==="work"?"Slew \xB7 Boom":"Drive",c=e.mode==="work"?"Tele \xB7 Hoist":""),o.textContent!==l&&(o.textContent=l),a.textContent!==c&&(a.textContent=c);let h=this.root.querySelector(".stick.right");h.style.display=c?"block":"none"}};var Xb={master:.85,sfx:1,music:.45,quality:"high",scheme:"simple",hints:!0,follow:!0};function Pr(s,t){let e=document.getElementById("boot-fill");e&&(e.style.width=Math.round(s*100)+"%");let i=document.getElementById("boot-msg");i&&t&&(i.textContent=t)}var Qc=()=>new Promise(s=>requestAnimationFrame(()=>s()));function qb(){let s=document.getElementById("boot-msg"),t=document.querySelector(".boot-bar");t&&(t.style.display="none"),s&&(s.style.maxWidth="420px",s.style.textAlign="center",s.style.lineHeight="1.5",s.textContent="Hardhat Valley needs 3D graphics (WebGL), which this browser has switched off. Turn on hardware acceleration in your browser settings, or try another browser."),window.__noWebGL=!0}var th=class{constructor(t){this.container=t,this.vehicles=[],this.active=null,this.time=0,this.playTime=0,this.paused=!1,this.debug=/[?&]dev=1/.test(location.search),this.settings={...Xb},this.upgrades={},this.paint="yellow",this.ownedPaints=["yellow"],this.fps=60,this.fpsAcc=0,this.fpsN=0,this.lowFpsTime=0}async boot(){this.sdk=new ic,Pr(.05,"Connecting\u2026"),await this.sdk.init(2500),this.sdk.loadingStart(),this.save=new nc(this);let t=this.save.loadSettings();t&&Object.assign(this.settings,t);let e=this.sdk.deviceType();this.touch=e?e!=="desktop":window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(hover: hover)").matches,/[?&]touch=1/.test(location.search)&&(this.touch=!0),Pr(.12,"Pouring the foundations\u2026"),await Qc();let i;try{i=new Zl({antialias:!this.touch,powerPreference:"high-performance",stencil:!1})}catch(l){throw qb(),l}i.outputColorSpace=ke,i.toneMapping=vo,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=Ts,this.container.appendChild(i.domElement),this.renderer=i,!t&&!this.debug&&(this.settings.quality=_m(i,{mobile:this.touch}));let n=/[?&]q=(low|medium|high)/.exec(location.search);n&&(this.settings.quality=n[1]),this.scene=new _s,this.camera=new Ri(58,window.innerWidth/window.innerHeight,.22,1800),this.input=new Jl(i.domElement),this.scene.add(this.camera),this.cockpit=new xc(this.camera),this.audio=new ec,this.audio.settings.master=this.settings.master,this.audio.settings.sfx=this.settings.sfx,this.audio.settings.music=this.settings.music,this.audio.sdkMuted=this.sdk.muteAudio,this.sdk.onSettings(l=>{this.audio.sdkMuted=!!(l&&l.muteAudio),this.audio.applyVolumes()}),Gu(),this.sky=new yc(this.scene,i),this.post=new sc(i),this.post.settings.fogColor.copy(this.sky.colors.horizon).multiplyScalar(1.05),Pr(.25,"Shaping the valley\u2026"),await Qc(),this.world=new mc(this.scene),this.world.build(i),Pr(.6,"Parking the machines\u2026"),await Qc(),this.dirt=new Tc(this),this.rig=new tc(this.camera,this.world.terrain),this.player=new wc(this),this.excavator=new Gc(this),this.truck=new zc(this),this.mixer=new Vc(this),this.crane=new $c(this),this.vehicles.push(this.excavator,this.truck,this.mixer,this.crane),this.delivery=new Uc(this);for(let l of[...this.vehicles,this.delivery])sm(l.root,this.world.tex.macro,l.type==="crane"?{lo:.4,hi:2.2}:{});let r=Tp;this.excavator.place(r.excavator.x,r.excavator.z,r.excavator.yaw),this.truck.place(r.truck.x,r.truck.z,r.truck.yaw),this.mixer.place(r.mixer.x,r.mixer.z,r.mixer.yaw),this.crane.place(r.crane.x,r.crane.z,r.crane.yaw),this.player.setPosition(r.player.x,r.player.z,r.player.yaw),this.rig.setOrbitBehind(r.player.yaw,7.5),Pr(.8,"Reading the plans\u2026"),await Qc(),this.jobs=new Pc(this),this.tutorial=new Lc(this),this.meta=new Nc(this),this.guide=new Fc(this),this.crew=new Oc(this);let o=this.save.load();o&&this.restore(o),(!o||this.jobs.plots.every(l=>l.state==="locked"))&&this.jobs.start(),this.meta.start(!o),this.applyUpgrades(),this.applyPaint(this.paint),this.grass=new cc(this.world,this.scene),this.grass.setHoles(dn.map(l=>{let c=Wn(l);return{x0:l.x-c.hx-.5,z0:l.z-c.hz-.5,x1:l.x+c.hx+.5,z1:l.z+c.hz+.5}})),this.hud=new Kc(this),this.menus=new jc(this),this.touchUi=new Jc(this),this.touchUi.show(this.touch),this.applyQuality(this.settings.quality),this.excavator.controlScheme=this.settings.scheme==="pro"?"pro":"simple",this.crane.controlScheme=this.settings.scheme==="pro"?"pro":"simple",this.bindGlobalEvents(),this.onResize(),Pr(1,"Ready!");try{this.renderer.compileAsync&&(this.camera.layers.enable(1),await Promise.race([this.renderer.compileAsync(this.scene,this.camera),new Promise(l=>setTimeout(l,6e3))]),this.camera.layers.disable(1))}catch{}this.renderer.render(this.scene,this.camera),this.last=performance.now(),this.renderer.setAnimationLoop(l=>this.frame(l)),this.ready=!0;let a=document.getElementById("boot");a&&a.classList.add("hide"),this.sdk.loadingStop(),this.sdk.gameplayStart(),o?this.jobs.cycle&&this.jobs.plots.every(l=>l.state!=="done")&&this.jobs.current===0?this.hud.banner("A new valley","Contracts pay "+Math.round(this.jobs.payMultiplier()*100)+"% now. Your machines and upgrades came along.",5):this.hud.banner("Welcome back"+(this.sdk.username()?", "+this.sdk.username():""),this.jobs.objectives().title,3.5):this.hud.banner("Hardhat Valley","Your first job: the "+this.jobs.plot.def.name+". Hop in the excavator!",5),this.meta.wantsWelcome()&&setTimeout(()=>{this.menus.open||this.menus.openDaily(!0)},1200)}bindGlobalEvents(){window.addEventListener("resize",()=>this.onResize());let t=()=>this.audio.unlock();window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),document.addEventListener("touchend",t),document.addEventListener("visibilitychange",()=>{document.hidden?(this.audio.suspend(),this.save.write(),!this.menus.open&&!this.sdk.adRunning&&this.menus.openPause()):this.sdk.adRunning||this.audio.resume()}),window.addEventListener("pagehide",()=>this.save.write())}pixelRatio(t=this.settings.quality){let e=window.devicePixelRatio||1,i=t==="low"?1:t==="medium"?1.5:2,n=t==="low"?13e5:t==="medium"?22e5:37e5,r=Math.max(1,window.innerWidth*window.innerHeight);return Math.max(.6,Math.min(e,i,Math.sqrt(n/r)))}onResize(){let t=window.innerWidth,e=window.innerHeight,i=this.pixelRatio();Math.abs(this.renderer.getPixelRatio()-i)>.01&&this.renderer.setPixelRatio(i),this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix();let n=this.renderer.getPixelRatio();this.dirt.setScale(e*n),this.post&&this.post.setSize(t*n,e*n)}setSetting(t,e){this.settings[t]=e,(t==="master"||t==="sfx"||t==="music")&&(this.audio.settings[t]=e,this.audio.applyVolumes(),t==="music"&&e>0&&!this.audio.musicStarted&&this.audio.startMusic()),t==="quality"&&this.applyQuality(e),t==="scheme"&&(this.excavator.controlScheme=e==="pro"?"pro":"simple",this.crane.controlScheme=e==="pro"?"pro":"simple"),this.save.saveSettings(this.settings)}applyQuality(t){this.renderer.setPixelRatio(this.pixelRatio(t)),this.sky.setQuality(t),this.post.setQuality(t),this.scene.fog=this.post.enabled?null:this.sky.fog,this.world?.setQuality?.(t),this.grass?.setQuality(t),this.camera.far=t==="low"?700:1800,this.camera.updateProjectionMatrix(),this.onResize()}buyUpgrade(t){let e=Ju.find(r=>r.id===t),i=this.upgrades[t]||0;if(!e||i>=e.prices.length)return!1;let n=e.prices[i];return this.jobs.money<n?!1:(this.jobs.money-=n,this.upgrades[t]=i+1,this.applyUpgrades(),this.audio.play("cashBig"),this.hud.toast(e.title,"Upgrade installed"),this.save.mark(!0),!0)}buyPaint(t){let e=qo.find(i=>i.id===t);if(!e)return!1;if(!this.ownedPaints.includes(t)){if(e.price===null||this.jobs.money<e.price)return!1;this.jobs.money-=e.price,this.ownedPaints.push(t),this.audio.play("cashBig")}return this.applyPaint(t),this.save.mark(!0),!0}applyPaint(t){let e=qo.find(i=>i.id===t)||qo[0];this.paint=e.id,Ut().paintYellow.color.setHex(e.color),nm(Ut().paintYellow,e.metal?{metalness:.8,roughness:.28}:null)}applyUpgrades(){let t=this.upgrades;this.excavator.capacity=1.2+.4*(t.bucket||0),this.excavator.speedBoost=1+.25*(t.hydraulics||0),this.truck.capacity=10+3*(t.body||0),this.truck.engineBoost=1+.2*(t.engine||0),this.mixer.engineBoost=1+.2*(t.engine||0),this.mixer.capacity=8+2*(t.drum||0),this.crane.winchBoost=1+.35*(t.winch||0),this.crane.boomBoost=6*(t.boom||0)}collideWithVehicles(t,e,i){let n=!1;for(let r of this.vehicles)r===i||!r.collideCircle||r.collideCircle(t,e)&&(n=!0);return n}nearestVehicle(t=4.5){let e=null,i=t;for(let n of this.vehicles){let r=n.doorWorld(),o=Math.hypot(r.x-this.player.pos.x,r.z-this.player.pos.z),a=Math.hypot(n.pos.x-this.player.pos.x,n.pos.z-this.player.pos.z)-n.boundR*.6,l=Math.min(o,a);l<i&&(i=l,e=n)}return e}enterVehicle(t){this.active=t,t.enter(),this.player.setVisible(!1),this.rig.mode="orbit",this.rig.setOrbitBehind(t.heading,t.camDist),this.rig.snap(),this.audio.play("door",{pos:t.pos,volume:.6}),this.tutorial?.onEnter(t)}exitVehicle(t=!1){let e=this.active;if(!e)return;if(!t&&Math.abs(e.speed)>3){this.hint("Slow down to get out.");return}e.exit(),this.active=null;let i=e.doorWorld(),n=[[i.x,i.z]],r=e.toLocal(i.x,i.z),o=r.x,a=r.z;for(let[c,h]of[[-o,a],[0,-(Math.abs(a)+3.5)],[0,Math.abs(a)+3.5]]){let u=e.toWorld(c,h);n.push([u.x,u.z])}let l=new A(n[0][0],0,n[0][1]);for(let[c,h]of n){l.set(c,0,h);for(let f=0;f<4;f++)this.world.collide(l,.4),this.collideWithVehicles(l,.4,null);let u={x:l.x,z:l.z};if(!this.world.collide(u,.38)&&!this.collideWithVehicles({x:l.x,z:l.z},.38,null))break}this.player.setPosition(l.x,l.z,e.heading+Math.PI/2),this.player.setVisible(!0),this.rig.mode="orbit",this.rig.distTarget=7.5,this.audio.play("door",{pos:e.pos,volume:.6})}callMachine(t){this.active===t||this.switching||(this.switching=!0,this.hud.fade(!0),setTimeout(()=>{this.active&&this.exitVehicle(!0);let e=t.doorWorld();this.player.setPosition(e.x,e.z,t.heading),this.enterVehicle(t),this.rig.snap(),this.hud.fade(!1),this.switching=!1},280))}groundAt(t,e){let i=this.jobs?.plotNear(t,e);return i?i.supportAt(t,e):this.world.terrain.heightAt(t,e)}onConcrete(t,e){let i=this.jobs?.plotNear(t,e);return!!(i&&i.slabSupport&&i.inPit(t,e))}onDeposit(t,e,i,n){this.jobs.onDeposit(t,e,i,n)}onDug(t,e){this.jobs.onDug(t,e)}onPoured(t,e){this.jobs.onPoured(t,e)}onConcreteWasted(t){this.jobs.onConcreteWasted(t)}onMixerLoading(t,e){if(Math.random()<e*8){let i=t.hopperWorld();this.dirt.puff(i.x,t.pos.y+3.8,i.z,1,.9,[.7,.7,.68],.35,-.5)}}hint(t){this.hud?.hint(t)}onPlotComplete(t,e){this.sdk.happytime(),this.audio.play("fanfare"),setTimeout(()=>this.audio.play("confetti"),250),this.confetti(t),this.hud.banner("Handed over!",t.def.name+" is finished.",3),setTimeout(()=>{this.active&&Math.abs(this.active.speed)>1&&(this.active.speed=0),this.menus.openResult(t,e)},2200)}confetti(t){let e=[[1,.8,.1],[.3,.8,1],[1,.4,.4],[.5,1,.5]];for(let i=0;i<40;i++){let n=e[i%e.length];this.dirt.puff(t.def.x+(Math.random()-.5)*8,t.slabTop+4+Math.random()*3,t.def.z+(Math.random()-.5)*8,1,.5,n,.9,-.4)}}focusNextPlot(){let t=this.jobs.plot;if(!t){this.hud.banner("Valley complete!","Every plot is built. Keep exploring - more contracts are coming soon.",6);return}this.hud.banner("New contract",t.def.name+" - plot "+t.id+". Dig the pit!",5)}async showMidgameAd(){this.sdk.active&&await this.sdk.requestAd("midgame",{start:()=>{this.audio.adMuted=!0,this.audio.applyVolumes(),this.setPaused(!0,!0)},end:()=>{this.audio.adMuted=!1,this.audio.applyVolumes(),this.setPaused(!1,!0)}})}async showRewardedAd(){return this.sdk.active?this.sdk.requestAd("rewarded",{start:()=>{this.audio.adMuted=!0,this.audio.applyVolumes()},end:()=>{this.audio.adMuted=!1,this.audio.applyVolumes()}}):!1}setPaused(t,e=!1){e&&(this.adPaused=t),this.paused=t||!!this.adPaused||!!(this.menus&&this.menus.open),this.paused?this.sdk.gameplayStop():this.sdk.gameplayStart()}newValley(){let t=this.jobs,e={v:1,t:Date.now(),jobs:{cur:0,money:t.money,earned:t.earned,stats:t.stats,cycle:(t.cycle||0)+1,plots:[]},upgrades:this.upgrades,paint:this.paint,ownedPaints:this.ownedPaints,machines:null,player:null,terrain:"",tutorial:{d:this.tutorial.serialize().d,off:!0},meta:this.meta.serialize(),playTime:Math.round(this.playTime||0)};this.sdk.setItem("hardhat-valley-save-v1",JSON.stringify(e)),this.save.write=()=>{},location.reload()}resetProgress(){this.save.clear(),this.save.write=()=>{},location.reload()}restore(t){try{this.upgrades=t.upgrades||{},this.paint=t.paint||"yellow",this.ownedPaints=t.ownedPaints||["yellow",this.paint],this.playTime=t.playTime||0,this.world.terrain.deserialize(t.terrain),this.jobs.restore(t.jobs);for(let e of this.vehicles)t.machines&&t.machines[e.type]&&e.restore(t.machines[e.type]);t.player&&this.player.setPosition(t.player.x,t.player.z,0),t.tutorial&&this.tutorial.restore(t.tutorial),t.meta&&this.meta.restore(t.meta)}catch(e){console.warn("restore failed",e)}}frame(t){let e=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.debugFixedDt&&(e=this.debugFixedDt),this.trackFps(e),this.input.update(),this.paused?this.input.pressed("pause")&&this.menus.open&&this.menus.open!=="result"&&this.menus.close():this.handleGlobalInput();let i=Math.max(1,Math.ceil(e/(1/60)-.01)),n=e/i;if(!this.paused&&e>0){for(let a=0;a<i;a++)this.step(n);this.playTime+=e,this.jobs.update(e),this.tutorial.update(e),this.meta.update(e),this.watchStuck(e),this.save.update(e)}let r=this.input.takeMouse();if(!this.active&&!this.paused){let a=this.input.axis("tool");r.dx+=a.x*260*e,r.dy-=a.y*160*e}let o=this.focusInfo();if(this.debugCam||this.rig.update(e,this.paused?{dx:0,dy:0,wheel:0}:r,o,t),this.updateCabView(e),this.sky.update(e,this.debugFocus||o.pos,this.camera),ko.value+=e,this.guide?.update(e),this.grass&&(this.grass.setFlatteners(this.grassFlatteners()),this.grass.update(e,this.camera)),this.world.terrain.flush(10),(this._lodT=(this._lodT||0)+1)%10===0&&this.world.terrain.updateLod(this.camera.position,this.settings.quality==="low"?40:this.settings.quality==="medium"?55:72),this.audio.update(this.camera),this.renderDt=e,this.audio.ready){for(let a of this.vehicles)this.audio.updateMachine(a,a===this.active,this.rig.mode!=="orbit");this.audio.updateMachine(this.delivery,!1,!1)}this.hud.update(e),this.touch&&this.touchUi.update(),this.post.render(this.scene,this.camera,e,this.sky.sunDir),this.input.endFrame()}grassFlatteners(){let t=this._flat||(this._flat=[]);t.length=0;let e=(r,o,a)=>t.push({x:r,z:o,r:a}),i={truck:[2.3,1.8],mixer:[2.3,1.8],crane:[2.9,1.9],delivery:[2.6,1.8]};for(let r of[...this.vehicles,this.delivery]){if(!r||!r.pos)continue;let o=i[r.type];if(!o){e(r.pos.x,r.pos.z,2.5);continue}let a=r.forward();e(r.pos.x+a.x*o[0],r.pos.z+a.z*o[0],o[1]),e(r.pos.x-a.x*o[0],r.pos.z-a.z*o[0],o[1])}this.active||e(this.player.pos.x,this.player.pos.z,.6);for(let r of this.crew?.workers||[])r.group.visible&&e(r.pos.x,r.pos.z,.5);let n=this.camera.position;return t.sort((r,o)=>(r.x-n.x)**2+(r.z-n.z)**2-((o.x-n.x)**2+(o.z-n.z)**2)),t}trackFps(t){t<=0||(this.fpsAcc+=t,this.fpsN++,this.fpsAcc>1&&(this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=0,this.fpsN=0,this.fps<32&&!this.paused?this.lowFpsTime++:this.lowFpsTime=Math.max(0,this.lowFpsTime-1),this.lowFpsTime>6&&this.settings.quality!=="low"&&(this.autoDropped||0)<2&&!this.debug&&(this.autoDropped=(this.autoDropped||0)+1,this.lowFpsTime=0,this.setSetting("quality",this.settings.quality==="high"?"medium":"low"),this.hud?.toast("Graphics set to "+this.settings.quality,"to keep things smooth \xB7 change it in Settings"))))}handleGlobalInput(){let t=this.input;if(t.pressed("pause")){this.menus.openPause();return}if(t.pressed("help")){this.menus.openHelp();return}if(t.pressed("shop")){this.menus.openShop();return}if(t.pressed("interact"))if(this.active)this.exitVehicle();else{let e=this.nearestVehicle();e&&this.enterVehicle(e)}for(let e=0;e<this.vehicles.length;e++)t.pressed("v"+(e+1))&&this.callMachine(this.vehicles[e]);if(t.pressed("camera")&&this.active){let e=this.active,i=e.type==="crane"&&e.mode==="work"?["orbit","cab","hook"]:["orbit","cab"],n=i.indexOf(this.rig.mode);this.rig.mode=i[(n+1)%i.length],this.rig.snap();let r={orbit:"Chase camera",cab:"Cab view",hook:"Hook camera"};this.hud.toast(r[this.rig.mode],this.touch?"tap CAMERA to switch":"press C to switch")}t.pressed("horn")&&this.active&&this.audio.play("horn",{pos:this.active.pos,volume:.9,vary:!1}),t.pressed("reset")&&this.active&&this.recoverVehicle(this.active)}updateCabView(t){let e=this.active,i=!!e&&this.rig.mode==="cab"&&!this.debugCam,n=i?e.type+":"+(e.mode||""):"";n!==this._cabKey&&(this._cabKey=n,rm(i),this.camera.fov=i?66:58,this.camera.near=i?.45:.22,this.camera.updateProjectionMatrix(),this.cockpit.show(i,e&&e.type,e&&e.mode),this.post.cockpitOn=i),i&&this.cockpit.update(t,e,this.input)}watchStuck(t){let e=this.active;if(!e||this.paused){this.stuckT=0,this.stuck=!1;return}let i=this.input.axis("move"),n=!(e.type==="crane"&&e.mode!=="drive")&&!(e.type==="excavator"&&e.mode==="dig"),r=this._stuckPos||(this._stuckPos={x:e.pos.x,z:e.pos.z}),o=Math.hypot(e.pos.x-r.x,e.pos.z-r.z);n&&Math.abs(i.y)>.5&&Math.abs(e.speed)<.4&&o<.6?this.stuckT=(this.stuckT||0)+t:(this.stuckT=Math.max(0,(this.stuckT||0)-t*2),o>2&&(r.x=e.pos.x,r.z=e.pos.z)),Math.abs(e.speed)>1.2&&(r.x=e.pos.x,r.z=e.pos.z),this.stuck=this.stuckT>2.2}findSafeSpot(t){let e=this.world.terrain,i=91,n=Math.cos(t.heading),r=Math.sin(t.heading),o={x:0,z:0},a=this.jobs.plots.filter(l=>l.state==="dig"||l.state==="pour");for(let l=2;l<=30;l+=2){let c=Math.ceil(l*1.4);for(let h=0;h<c;h++){let u=h/c*Math.PI*2+l,f=t.pos.x+Math.cos(u)*l,d=t.pos.z+Math.sin(u)*l;if(Math.abs(f)>i||Math.abs(d)>i||a.some(g=>g.inPit(f,d,2.5)))continue;let p=1/0,x=-1/0;for(let g of t.contacts){let y=e.heightAt(f+g.x*n+g.z*r,d-g.x*r+g.z*n);p=Math.min(p,y),x=Math.max(x,y)}if(x-p>.45)continue;let m=!1;for(let g of t.colliders){o.x=f+g.x*n+g.z*r,o.z=d-g.x*r+g.z*n;let y={x:o.x,z:o.z};if(this.world.collide(y,(g.r||1.2)+.3,{})||this.collideWithVehicles({x:o.x,z:o.z},(g.r||1.2)+.5,t)){m=!0;break}}if(!m)return{x:f,z:d,heading:t.heading}}}return null}recoverVehicle(t=this.active){if(!t||this.switching)return!1;if(t.type==="crane"&&(t.mode!=="drive"||t.load))return this.hint("Stow the crane first (Tab), then you can free it."),!1;let e=this.findSafeSpot(t);return e?(this.switching=!0,this.hud.fade(!0),setTimeout(()=>{t.place(e.x,e.z,e.heading),t.speed=0,t.vy=t.vPitch=t.vRoll=0,this.stuckT=0,this.stuck=!1,this._stuckPos={x:t.pos.x,z:t.pos.z},this.rig.snap(),this.hud.fade(!1),this.switching=!1,this.audio.play("clunk",{pos:t.pos,volume:.5})},260),!0):(this.hint("No free spot nearby \u2014 try reversing out."),!1)}step(t){this.time+=t,this.active||this.player.update(t,this.input,this.rig.yaw);for(let e of this.vehicles)e.update(t,e===this.active?this.input:null);this.delivery.update(t),this.crew.update(t),this.dirt.update(t)}focusInfo(){if(this.active){let t=this.active.focus();return this.settings.follow||(t.follow=!1),t}return{pos:this.player.pos,heading:this.player.heading,speed:this.player.speed,height:1.5,follow:!1}}debugStep(t,e=1/60){let i=Math.round(t/e);for(let n=0;n<i;n++)this.input.update(),this.handleGlobalInput(),this.step(e),this.jobs.update(e),this.input.endFrame();this.world.terrain.flush(1e3)}debugView(t,e,i,n,r,o){this.debugCam=!0,this.debugFocus=new A(n,r,o),this.camera.position.set(t,e,i),this.camera.lookAt(n,r,o)}};var $b=document.getElementById("game"),Em=new th($b);window.__game=Em;Em.boot().catch(s=>{if(console.error(s),window.__noWebGL)return;let t=document.getElementById("boot-error");t&&(t.style.display="block",t.textContent="Something went wrong while starting the game: "+(s&&s.message?s.message:s))});})();

(()=>{var ld=0,ah=1,cd=2;var as=1,hd=2,Vs=3,Gn=0,oi=1,Ze=2,ls=0,Ws=1,lh=2,ch=3,hh=4,ud=5;var cs=100,dd=101,fd=102,pd=103,md=104,gd=200,xd=201,yd=202,vd=203,uh=204,dh=205,_d=206,Md=207,bd=208,Sd=209,wd=210,Ed=211,Td=212,Ad=213,Rd=214,ea=0,ia=1,na=2,Ns=3,sa=4,ra=5,oa=6,aa=7,fh=0,Cd=1,Pd=2,zi=0,ph=1,mh=2,gh=3,Kr=4,xh=5,yh=6,vh=7;var _h=300,hs=301,Xs=302,ka=303,Ba=304,Ui=1e3,tn=1001,la=1002,qe=1003,Id=1004;var Jr=1005;var ni=1006,Ha=1007;var Mi=1008;var bi=1009,Mh=1010,bh=1011,qs=1012,Ga=1013,Ki=1014,di=1015,Si=1016,Va=1017,Wa=1018,us=1020,Sh=35902,wh=35899,Eh=1021,Th=1022,yi=1023,vn=1026,En=1027,Xa=1028,qa=1029,Vn=1030,Ya=1031;var $a=1033,jr=33776,Qr=33777,to=33778,eo=33779,Za=35840,Ka=35841,Ja=35842,ja=35843,Qa=36196,tl=37492,el=37496,il=37488,nl=37489,io=37490,sl=37491,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,xl=37820,yl=37821,vl=36492,_l=36494,Ml=36495,bl=36283,Sl=36284,no=36285,wl=36286;var yr=2300,ca=2301,Qo=2302,Zc=2303,Kc=2400,Jc=2401,jc=2402;var Dd=3200;var El=0,Ld=1,Tn="",De="srgb",vr="srgb-linear",_r="linear",Te="srgb";var ta=7680;var Nd=519,Ud=512,Fd=513,zd=514,Ah=515,Od=516,kd=517,Rh=518,Ch=519,Bd=35044,so=35048;var Ph="300 es",Ni=2e3,Us=2001;function Up(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hd(){let s=Mr("canvas");return s.style.display="block",s}var Cu={},Fs=null;function Ih(...s){let t="THREE."+s.shift();Fs?Fs("log",t,...s):console.log(t,...s)}function Gd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=Gd(s);let t="THREE."+s.shift();if(Fs)Fs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Yt(...s){s=Gd(s);let t="THREE."+s.shift();if(Fs)Fs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function is(...s){let t=s.join(" ");t in Cu||(Cu[t]=!0,Wt(...s))}function Vd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Wd={[ea]:ea,[na]:oa,[sa]:sa,[Ns]:ra,[ia]:ia,[oa]:na,[aa]:aa,[ra]:Ns},en=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,ha=180/Math.PI;function Ys(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[s&255]+ci[s>>8&255]+ci[s>>16&255]+ci[s>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function oe(s,t,e){return Math.max(t,Math.min(e,s))}function zp(s,t){return(s%t+t)%t}function Ec(s,t,e){return(1-e)*s+e*t}function Xd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(s,t){if(t.constructor===Float32Array)return s;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function kp(s,t){if(t.constructor===Float32Array)return s;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Oh=class Oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oh.prototype.isVector2=!0;var st=Oh,He=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var C=kh,Tc=new C,Pu=new He,Bh=class Bh{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],M=n[4],v=n[7],b=n[2],S=n[5],_=n[8];return r[0]=o*x+a*y+l*b,r[3]=o*m+a*M+l*S,r[6]=o*g+a*v+l*_,r[1]=c*x+h*y+u*b,r[4]=c*m+h*M+u*S,r[7]=c*g+h*v+u*_,r[2]=f*x+d*y+p*b,r[5]=f*m+d*M+p*S,r[8]=f*g+d*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bh.prototype.isMatrix3=!0;var Zt=Bh,Ac=new Zt,Iu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let s={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(n.r=yn(n.r),n.g=yn(n.g),n.b=yn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(n.r=Ls(n.r),n.g=Ls(n.g),n.b=Ls(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Tn?_r:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[vr]:{primaries:t,whitePoint:i,transfer:_r,toXYZ:Iu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:Iu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),s}var pe=Bp();function yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var vs,ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vs===void 0&&(vs=Mr("canvas")),vs.width=t.width,vs.height=t.height;let n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=yn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yn(e[i]/255)*255):e[i]=yn(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hp=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Rc(n[o].image)):r.push(Rc(n[o]))}else r=Rc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ua.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Gp=0,Cc=new C,xi=class s extends en{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=tn,n=tn,r=ni,o=Mi,a=yi,l=bi,c=s.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ys(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case tn:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case tn:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=_h;xi.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,b=(g+1)/2,S=(h+f)/4,_=(u+x)/4,w=(p+m)/4;return M>v&&M>b?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=S/i,r=_/i):v>b?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=S/n,r=w/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=_/r,n=w/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var Se=Hh,da=class extends en{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new xi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends da{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},br=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oa=class Oa{constructor(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,Wp)}lookAt(t,e,i){let n=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Dn.crossVectors(i,Ti),Dn.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Dn.crossVectors(i,Ti)),Dn.normalize(),Ro.crossVectors(Ti,Dn),n[0]=Dn.x,n[4]=Ro.x,n[8]=Ti.x,n[1]=Dn.y,n[5]=Ro.y,n[9]=Ti.y,n[2]=Dn.z,n[6]=Ro.z,n[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],v=i[11],b=i[15],S=n[0],_=n[4],w=n[8],R=n[12],A=n[1],D=n[5],U=n[9],k=n[13],I=n[2],O=n[6],W=n[10],B=n[14],nt=n[3],X=n[7],Q=n[11],it=n[15];return r[0]=o*S+a*A+l*I+c*nt,r[4]=o*_+a*D+l*O+c*X,r[8]=o*w+a*U+l*W+c*Q,r[12]=o*R+a*k+l*B+c*it,r[1]=h*S+u*A+f*I+d*nt,r[5]=h*_+u*D+f*O+d*X,r[9]=h*w+u*U+f*W+d*Q,r[13]=h*R+u*k+f*B+d*it,r[2]=p*S+x*A+m*I+g*nt,r[6]=p*_+x*D+m*O+g*X,r[10]=p*w+x*U+m*W+g*Q,r[14]=p*R+x*k+m*B+g*it,r[3]=y*S+M*A+v*I+b*nt,r[7]=y*_+M*D+v*O+b*X,r[11]=y*w+M*U+v*W+b*Q,r[15]=y*R+M*k+v*B+b*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-c*f,M=a*d-c*u,v=a*f-l*u,b=o*d-c*h,S=o*f-l*h,_=o*u-a*h;return e*(x*y-m*M+g*v)-i*(p*y-m*b+g*S)+n*(p*M-x*b+g*_)-r*(p*v-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-i*o,M=e*l-n*o,v=e*c-r*o,b=i*l-n*a,S=i*c-r*a,_=n*c-r*l,w=h*x-u*p,R=h*m-f*p,A=h*g-d*p,D=u*m-f*x,U=u*g-d*x,k=f*g-d*m,I=y*k-M*U+v*D+b*A-S*R+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return t[0]=(a*k-l*U+c*D)*O,t[1]=(n*U-i*k-r*D)*O,t[2]=(x*_-m*S+g*b)*O,t[3]=(f*S-u*_-d*b)*O,t[4]=(l*A-o*k-c*R)*O,t[5]=(e*k-n*A+r*R)*O,t[6]=(m*v-p*_-g*M)*O,t[7]=(h*_-f*v+d*M)*O,t[8]=(o*U-a*A+c*w)*O,t[9]=(i*A-e*U-r*w)*O,t[10]=(p*S-x*v+g*y)*O,t[11]=(u*v-h*S-d*y)*O,t[12]=(a*R-o*D-l*w)*O,t[13]=(e*D-i*R+n*w)*O,t[14]=(x*M-p*b-m*y)*O,t[15]=(h*b-u*M+f*y)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,M=l*h,v=l*u,b=i.x,S=i.y,_=i.z;return n[0]=(1-(x+g))*b,n[1]=(d+v)*b,n[2]=(p-M)*b,n[3]=0,n[4]=(d-v)*S,n[5]=(1-(f+g))*S,n[6]=(m+y)*S,n[7]=0,n[8]=(p+M)*_,n[9]=(m-y)*_,n[10]=(1-(f+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=_s.set(n[0],n[1],n[2]).length(),a=_s.set(n[4],n[5],n[6]).length(),l=_s.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Xi.copy(this);let c=1/o,h=1/a,u=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Ni)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Us)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Ni)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Us)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Oa.prototype.isMatrix4=!0;var jt=Oa,_s=new C,Xi=new jt,Vp=new C(0,0,0),Wp=new C(1,1,1),Dn=new C,Ro=new C,Ti=new C,Lu=new jt,Nu=new He,Ri=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,Uu=new C,Ms=new He,fn=new jt,Co=new C,cr=new C,qp=new C,Yp=new He,Fu=new C(1,0,0),zu=new C(0,1,0),Ou=new C(0,0,1),ku={type:"added"},$p={type:"removed"},bs={type:"childadded",child:null},Pc={type:"childremoved",child:null},we=class s extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Ri,i=new He,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Zt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Uu.copy(t).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Co.copy(t):Co.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(cr,Co,this.up):fn.lookAt(Co,cr,this.up),this.quaternion.setFromRotationMatrix(fn),n&&(fn.extractRotation(n.matrixWorld),Ms.setFromRotationMatrix(fn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),bs.child=t,this.dispatchEvent(bs),bs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new C(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var lt=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Ic(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=pe.workingColorSpace){if(t=zp(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ic(o,r,t+1/3),this.g=Ic(o,r,t),this.b=Ic(o,r,t-1/3)}return pe.colorSpaceToWorking(this,n),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=qd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return pe.workingToColorSpace(hi.copy(this),t),Math.round(oe(hi.r*255,0,255))*65536+Math.round(oe(hi.g*255,0,255))*256+Math.round(oe(hi.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(hi.copy(this),e);let i=hi.r,n=hi.g,r=hi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=De){pe.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,n=hi.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Po);let i=Ec(Ln.h,Po.h,e),n=Ec(Ln.s,Po.s,e),r=Ec(Ln.l,Po.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Ot;Ot.NAMES=qd;var wr=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new C,pn=new C,Dc=new C,mn=new C,Ss=new C,ws=new C,Bu=new C,Lc=new C,Nc=new C,Uc=new C,Fc=new Se,zc=new Se,Oc=new Se,zn=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),qi.subVectors(t,e),n.cross(qi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){qi.subVectors(n,e),pn.subVectors(i,e),Dc.subVectors(t,e);let o=qi.dot(qi),a=qi.dot(pn),l=qi.dot(Dc),c=pn.dot(pn),h=pn.dot(Dc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mn.x),l.addScaledVector(o,mn.y),l.addScaledVector(a,mn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Fc.setScalar(0),zc.setScalar(0),Oc.setScalar(0),Fc.fromBufferAttribute(t,e),zc.fromBufferAttribute(t,i),Oc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(Oc,r.z),o}static isFrontFacing(t,e,i,n){return qi.subVectors(i,e),pn.subVectors(t,e),qi.cross(pn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),qi.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Ss.subVectors(n,i),ws.subVectors(r,i),Lc.subVectors(t,i);let l=Ss.dot(Lc),c=ws.dot(Lc);if(l<=0&&c<=0)return e.copy(i);Nc.subVectors(t,n);let h=Ss.dot(Nc),u=ws.dot(Nc);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ss,o);Uc.subVectors(t,r);let d=Ss.dot(Uc),p=ws.dot(Uc);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ws,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Bu.subVectors(r,n),a=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(Bu,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(Ss,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yi):Yi.fromBufferAttribute(r,o),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Io.copy(i.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),Do.subVectors(this.max,hr),Es.subVectors(t.a,hr),Ts.subVectors(t.b,hr),As.subVectors(t.c,hr),Nn.subVectors(Ts,Es),Un.subVectors(As,Ts),Jn.subVectors(Es,As);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-Jn.z,Jn.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,Jn.z,0,-Jn.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-Jn.y,Jn.x,0];return!kc(e,Es,Ts,As,Do)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,Es,Ts,As,Do))?!1:(Lo.crossVectors(Nn,Un),e=[Lo.x,Lo.y,Lo.z],kc(e,Es,Ts,As,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gn=[new C,new C,new C,new C,new C,new C,new C,new C],Yi=new C,Io=new Fi,Es=new C,Ts=new C,As=new C,Nn=new C,Un=new C,Jn=new C,hr=new C,Do=new C,Lo=new C,jn=new C;function kc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){jn.fromArray(s,r);let a=n.x*Math.abs(jn.x)+n.y*Math.abs(jn.y)+n.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=i.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new C,No=new st,Kp=0,ne=class extends en{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bd,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kp(t,this.array)}};var Er=class extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Tr=class extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jp=new Fi,ur=new C,Bc=new C,Ci=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ur,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Bc)),this.expandByPoint(ur.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jp=0,Li=new jt,Hc=new we,Rs=new C,Ai=new Fi,dr=new Fi,ei=new C,me=class s extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Up(t)?Tr:Er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(ei.addVectors(Ai.min,dr.min),Ai.expandByPoint(ei),ei.addVectors(Ai.max,dr.max),Ai.expandByPoint(ei)):(Ai.expandByPoint(dr.min),Ai.expandByPoint(dr.max))}Ai.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ei.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ei));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ei.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),ei.add(Rs)),n=Math.max(n,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new C,l[R]=new C;let h=new C,u=new C,f=new C,d=new st,p=new st,x=new st,m=new C,g=new C;function y(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,D),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),a[R].add(m),a[A].add(m),a[D].add(m),l[R].add(g),l[A].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let D=M[R],U=D.start,k=D.count;for(let I=U,O=U+k;I<O;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new C,b=new C,S=new C,_=new C;function w(R){S.fromBufferAttribute(n,R),_.copy(S);let A=a[R];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),b.crossVectors(_,A);let U=b.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,U)}for(let R=0,A=i.count;R<A;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new ne(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new C,Qp=new C,tm=new Zt,$i=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Gc.subVectors(i,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Gc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tm.getNormalMatrix(t),n=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},em=0,_n=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Ws,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xn=new C,Vc=new C,Uo=new C,Fo=new C,Ar=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Vc.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Fo.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Uo),a=Fo.dot(this.direction),l=-Fo.dot(Uo),c=Fo.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Vc).addScaledVector(Uo,f),d}intersectSphere(t,e){if(t.radius<0)return null;xn.subVectors(t.center,this.origin);let i=xn.dot(this.direction),n=xn.dot(xn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,M=i.z-o.z,v=Math.abs(l),b=Math.abs(c),S=Math.abs(h),_,w,R,A,D,U,k,I,O,W,B,nt;if(v>=b&&v>=S?(R=l,U=u,O=p,nt=g,l>=0?(_=c,w=h,A=f,D=d,k=x,I=m,W=y,B=M):(_=h,w=c,A=d,D=f,k=m,I=x,W=M,B=y)):b>=S?(R=c,U=f,O=x,nt=y,c>=0?(_=h,w=l,A=d,D=u,k=m,I=p,W=M,B=g):(_=l,w=h,A=u,D=d,k=p,I=m,W=g,B=M)):(R=h,U=d,O=m,nt=M,h>=0?(_=l,w=c,A=u,D=f,k=p,I=x,W=g,B=y):(_=c,w=l,A=f,D=u,k=x,I=p,W=y,B=g)),R===0)return null;let X=_/R,Q=w/R,it=1/R,Et=A-X*U,Nt=D-Q*U,$=k-X*O,mt=I-Q*O,Tt=W-X*nt,Ut=B-Q*nt,_t=Tt*mt-Ut*$,Ft=Et*Ut-Nt*Tt,Ee=$*Nt-mt*Et;if(n){if(_t<0||Ft<0||Ee<0)return null}else if((_t<0||Ft<0||Ee<0)&&(_t>0||Ft>0||Ee>0))return null;let Vt=_t+Ft+Ee;if(Vt===0)return null;let re=it*(_t*U+Ft*O+Ee*nt);return(Vt>0?re<0:re>0)?null:this.at(re/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends _n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new jt,Qn=new Ar,zo=new Ci,Gu=new C,Oo=new C,ko=new C,Bo=new C,Wc=new C,Ho=new C,Vu=new C,Go=new C,Xt=class extends we{constructor(t=new me,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Wc.fromBufferAttribute(u,t),o?Ho.addScaledVector(Wc,h):Ho.addScaledVector(Wc.sub(e),h))}e.add(Ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(zo.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(zo,Gu)===null||Qn.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,b=M;v<b;v+=3){let S=a.getX(v),_=a.getX(v+1),w=a.getX(v+2);n=Vo(this,g,t,i,c,h,u,S,_,w),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);n=Vo(this,o,t,i,c,h,u,y,M,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,b=M;v<b;v+=3){let S=v,_=v+1,w=v+2;n=Vo(this,g,t,i,c,h,u,S,_,w),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,v=m+2;n=Vo(this,o,t,i,c,h,u,y,M,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function im(s,t,e,i,n,r,o,a){let l;if(t.side===oi?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Gn,a),l===null)return null;Go.copy(a),Go.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:s}}function Vo(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Oo),s.getVertexPosition(l,ko),s.getVertexPosition(c,Bo);let h=im(s,t,e,i,Oo,ko,Bo,Vu);if(h){let u=new C;zn.getBarycoord(Vu,Oo,ko,Bo,u),n&&(h.uv=zn.getInterpolatedAttribute(n,a,l,c,u,new st)),r&&(h.uv1=zn.getInterpolatedAttribute(r,a,l,c,u,new st)),o&&(h.normal=zn.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new C,materialIndex:0};zn.getNormal(Oo,ko,Bo,f.normal),h.face=f,h.barycoord=u}return h}var Mn=class extends xi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=qe,h=qe,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends ne{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new jt,Wu=new jt,Wo=[],Xu=new Fi,nm=new jt,fr=new Xt,pr=new Ci,nn=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),Xu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),pr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(i),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Cs),Wu.multiplyMatrices(i,Cs),fr.matrixWorld=Wu,fr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=r,l.object=this,e.push(l)}Wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mn(new Float32Array(n*this.count),n,this.count,Xa,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new Ci,sm=new st(.5,.5),Xo=new C,sn=class{constructor(t=new $i,e=new $i,i=new $i,n=new $i,r=new $i,o=new $i){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],v=r[14],b=r[15];if(n[0].setComponents(c-o,d-h,g-p,b-y).normalize(),n[1].setComponents(c+o,d+h,g+p,b+y).normalize(),n[2].setComponents(c+a,d+u,g+x,b+M).normalize(),n[3].setComponents(c-a,d-u,g-x,b-M).normalize(),i)n[4].setComponents(l,f,m,v).normalize(),n[5].setComponents(c-l,d-f,g-m,b-v).normalize();else if(n[4].setComponents(c-l,d-f,g-m,b-v).normalize(),e===Ni)n[5].setComponents(c+l,d+f,g+m,b+v).normalize();else if(e===Us)n[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=sm.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Xo.x=n.normal.x>0?t.max.x:t.min.x,Xo.y=n.normal.y>0?t.max.y:t.min.y,Xo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new jt,pa=class s{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new sn),i[n].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new sn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ma=class extends _n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yu=new jt,Qc=new Ar,qo=new Ci,Yo=new C,Rr=class extends we{constructor(t=new me,e=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(n),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Yu.copy(n).invert(),Qc.copy(t.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Yo.fromBufferAttribute(u,m),$u(Yo,m,l,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Yo.fromBufferAttribute(u,p),$u(Yo,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $u(s,t,e,i,n,r,o){let a=Qc.distanceSqToPoint(s);if(a<e){let l=new C;Qc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cr=class extends xi{constructor(t=[],e=hs,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends xi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends xi{constructor(t,e,i=Ki,n,r,o,a=qe,l=qe,c,h=vn,u=1){if(h!==vn&&h!==En)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pr=class extends Zi{constructor(t,e=Ki,i=hs,n,r,o=qe,a=qe,l,c=vn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ir=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class s extends me{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function p(x,m,g,y,M,v,b,S,_,w,R){let A=v/_,D=b/w,U=v/2,k=b/2,I=S/2,O=_+1,W=w+1,B=0,nt=0,X=new C;for(let Q=0;Q<W;Q++){let it=Q*D-k;for(let Et=0;Et<O;Et++){let Nt=Et*A-U;X[x]=Nt*y,X[m]=it*M,X[g]=I,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(Et/_),u.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let it=0;it<_;it++){let Et=f+it+O*Q,Nt=f+it+O*(Q+1),$=f+(it+1)+O*(Q+1),mt=f+(it+1)+O*Q;l.push(Et,Nt,mt),l.push(Nt,$,mt),nt+=6}a.addGroup(d,nt,R),d+=nt,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ks=class s extends me{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+r,x=n+1,m=new C,g=new C;for(let y=0;y<=p;y++){let M=0,v=0,b=0,S=0;if(y<=i){let R=y/i,A=R*Math.PI/2;v=-h-t*Math.cos(A),b=t*Math.sin(A),S=-t*Math.cos(A),M=R*u}else if(y<=i+r){let R=(y-i)/r;v=-h+R*e,b=t,S=0,M=u+R*f}else{let R=(y-i-r)/i,A=R*Math.PI/2;v=h+t*Math.sin(A),b=t*Math.cos(A),S=t*Math.sin(A),M=u+f+R*u}let _=Math.max(0,Math.min(1,M/d)),w=0;y===0?w=.5/n:y===p&&(w=-.5/n);for(let R=0;R<=n;R++){let A=R/n,D=A*Math.PI*2,U=Math.sin(D),k=Math.cos(D);g.x=-b*k,g.y=v,g.z=b*U,a.push(g.x,g.y,g.z),m.set(-b*k,S,b*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+w,_)}if(y>0){let R=(y-1)*x;for(let A=0;A<n;A++){let D=R+A,U=R+A+1,k=y*x+A,I=y*x+A+1;o.push(D,U,k),o.push(U,I,k)}}}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Dr=class s extends me{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$e=class s extends me{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=i/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function y(){let v=new C,b=new C,S=0,_=(e-t)/i;for(let w=0;w<=r;w++){let R=[],A=w/r,D=A*(e-t)+t;for(let U=0;U<=n;U++){let k=U/n,I=k*l+a,O=Math.sin(I),W=Math.cos(I);b.x=D*O,b.y=-A*i+m,b.z=D*W,u.push(b.x,b.y,b.z),v.set(O,_,W).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-A),R.push(p++)}x.push(R)}for(let w=0;w<n;w++)for(let R=0;R<r;R++){let A=x[R][w],D=x[R+1][w],U=x[R+1][w+1],k=x[R][w+1];(t>0||R!==0)&&(h.push(A,D,k),S+=3),(e>0||R!==r-1)&&(h.push(D,U,k),S+=3)}c.addGroup(g,S,0),g+=S}function M(v){let b=p,S=new st,_=new C,w=0,R=v===!0?t:e,A=v===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let D=p;for(let U=0;U<=n;U++){let I=U/n*l+a,O=Math.cos(I),W=Math.sin(I);_.x=R*W,_.y=m*A,_.z=R*O,u.push(_.x,_.y,_.z),f.push(0,A,0),S.x=O*.5+.5,S.y=W*.5*A+.5,d.push(S.x,S.y),p++}for(let U=0;U<n;U++){let k=b+U,I=D+U;v===!0?h.push(I,I+1,k):h.push(I+1,I,k),w+=3}c.addGroup(g,w,v===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lr=class s extends $e{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class s extends me{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new C,v=new C,b=new C;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],v),d(e[S+2],b),l(M,v,b,y)}function l(y,M,v,b){let S=b+1,_=[];for(let w=0;w<=S;w++){_[w]=[];let R=y.clone().lerp(v,w/S),A=M.clone().lerp(v,w/S),D=S-w;for(let U=0;U<=D;U++)U===0&&w===S?_[w][U]=R:_[w][U]=R.clone().lerp(A,U/D)}for(let w=0;w<S;w++)for(let R=0;R<2*(S-w)-1;R++){let A=Math.floor(R/2);R%2===0?(f(_[w][A+1]),f(_[w+1][A]),f(_[w][A])):(f(_[w][A+1]),f(_[w+1][A+1]),f(_[w+1][A]))}}function c(y){let M=new C;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new C;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;o.push(v,1-b)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],b=o[y+4],S=Math.max(M,v,b),_=Math.min(M,v,b);S>.9&&_<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let y=new C,M=new C,v=new C,b=new C,S=new st,_=new st,w=new st;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),S.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),b.copy(y).add(M).add(v).divideScalar(3);let D=m(b);x(S,A+0,y,D),x(_,A+2,M,D),x(w,A+4,v,D)}}function x(y,M,v,b){b<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new st:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,n=[],r=[],o=[],a=new C,l=new jt;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(oe(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Bs=class extends Pi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xa=class extends Bs{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,n(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var Zu=new C,Ku=new C,Xc=new Lh,qc=new Lh,Yc=new Lh,ya=class extends Pi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Ku.subVectors(n[0],n[1]).add(n[0]),c=Ku);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Zu.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Zu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Xc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),qc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Yc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),qc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Xc.calc(l),qc.calc(l),Yc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ju(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function rm(s,t){let e=1-s;return e*e*t}function om(s,t){return 2*(1-s)*s*t}function am(s,t){return s*s*t}function gr(s,t,e,i){return rm(s,t)+om(s,e)+am(s,i)}function lm(s,t){let e=1-s;return e*e*e*t}function cm(s,t){let e=1-s;return 3*e*e*s*t}function hm(s,t){return 3*(1-s)*s*s*t}function um(s,t){return s*s*s*t}function xr(s,t,e,i,n){return lm(s,t)+cm(s,e)+hm(s,i)+um(s,n)}var Nr=class extends Pi{constructor(t=new st,e=new st,i=new st,n=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new st){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(t,n.x,r.x,o.x,a.x),xr(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends Pi{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(t,n.x,r.x,o.x,a.x),xr(t,n.y,r.y,o.y,a.y),xr(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ur=class extends Pi{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Pi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends Pi{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(gr(t,n.x,r.x,o.x),gr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Pi{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(gr(t,n.x,r.x,o.x),gr(t,n.y,r.y,o.y),gr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Ju(a,l.x,c.x,h.x,u.x),Ju(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new st().fromArray(n))}return this}},th=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:ya,CubicBezierCurve:Nr,CubicBezierCurve3:va,EllipseCurve:Bs,LineCurve:Ur,LineCurve3:_a,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:Ma,SplineCurve:zr}),ba=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new th[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Or=class extends ba{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ur(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Fr(this.currentPoint.clone(),new st(t,e),new st(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new Nr(this.currentPoint.clone(),new st(t,e),new st(i,n),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new zr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new Bs(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rn=class extends Or{constructor(t){super(t),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Or().fromJSON(n))}return this}};function dm(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Yd(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=xm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let f=e;f<n;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return kr(r,o,e,a,l,c,0),o}function Yd(s,t,e,i,n){let r;if(n===Rm(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=ju(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ju(o/i|0,s[o],s[o+1],r);return r&&Hs(r,r.next)&&(Hr(r),r=r.next),r}function ss(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Hs(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function kr(s,t,e,i,n,r,o){if(!s)return;!o&&r&&bm(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?pm(s,i,n,r):fm(s)){t.push(l.i,s.i,c.i),Hr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=mm(ss(s),t),kr(s,t,e,i,n,r,2)):o===2&&gm(s,t,e,i,n,r):kr(ss(s),t,e,i,n,r,1);break}}}function fm(s){let t=s.prev,e=s,i=s.next;if(Oe(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),f=Math.max(n,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&mr(n,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pm(s,t,e,i){let n=s.prev,r=s,o=s.next;if(Oe(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=eh(d,p,t,e,i),y=eh(x,m,t,e,i),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&mr(a,h,l,u,c,f,M.x,M.y)&&Oe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==n&&v!==o&&mr(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&mr(a,h,l,u,c,f,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==n&&v!==o&&mr(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function mm(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Hs(i,n)&&Zd(i,e,e.next,n)&&Br(i,n)&&Br(n,i)&&(t.push(i.i,e.i,n.i),Hr(e),Hr(e.next),e=s=n),e=e.next}while(e!==s);return ss(e)}function gm(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Em(o,a)){let l=Kd(o,a);o=ss(o,o.next),l=ss(l,l.next),kr(o,t,e,i,n,r,0),kr(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function xm(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=Yd(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(wm(c))}n.sort(ym);for(let r=0;r<n.length;r++)e=vm(n[r],e);return e}function ym(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function vm(s,t){let e=_m(s,t);if(!e)return t;let i=Kd(e,s);return ss(i,i.next),ss(e,e.next)}function _m(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Hs(s,e))return e;do{if(Hs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&$d(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Br(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Mm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Mm(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function bm(s,t,e,i){let n=s;do n.z===0&&(n.z=eh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Sm(n)}function Sm(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function eh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function wm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function $d(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function mr(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&$d(s,t,e,i,n,r,o,a)}function Em(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Tm(s,t)&&(Br(s,t)&&Br(t,s)&&Am(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||Hs(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Hs(s,t){return s.x===t.x&&s.y===t.y}function Zd(s,t,e,i){let n=Zo(Oe(s,t,e)),r=Zo(Oe(s,t,i)),o=Zo(Oe(e,i,s)),a=Zo(Oe(e,i,t));return!!(n!==r&&o!==a||n===0&&$o(s,e,t)||r===0&&$o(s,i,t)||o===0&&$o(e,s,i)||a===0&&$o(e,t,i))}function $o(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Zo(s){return s>0?1:s<0?-1:0}function Tm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Zd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Br(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function Am(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Kd(s,t){let e=ih(s.i,s.x,s.y),i=ih(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ju(s,t,e,i){let n=ih(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ih(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rm(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var nh=class{static triangulate(t,e,i=2){return dm(t,e,i)}},es=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Qu(t),td(i,t);let o=t.length;e.forEach(Qu);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,td(i,e[l]);let a=nh.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function td(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var bn=class s extends me{constructor(t=new rn([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Bt(n,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Cm,M,v=!1,b,S,_,w;if(g){M=g.getSpacedPoints(h),v=!0,f=!1;let et=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,et),S=new C,_=new C,w=new C}f||(m=0,d=0,p=0,x=0);let R=a.extractPoints(c),A=R.shape,D=R.holes;if(!es.isClockWise(A)){A=A.reverse();for(let et=0,dt=D.length;et<dt;et++){let ct=D[et];es.isClockWise(ct)&&(D[et]=ct.reverse())}}function k(et){let ct=10000000000000001e-36,At=et[0];for(let Mt=1;Mt<=et.length;Mt++){let te=Mt%et.length,Lt=et[te],he=Lt.x-At.x,ue=Lt.y-At.y,Me=he*he+ue*ue,F=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(At.x),Math.abs(At.y)),Ve=ct*F*F;if(Me<=Ve){et.splice(te,1),Mt--;continue}At=Lt}}k(A),D.forEach(k);let I=D.length,O=A;for(let et=0;et<I;et++){let dt=D[et];A=A.concat(dt)}function W(et,dt,ct){return dt||Yt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ct)}let B=A.length;function nt(et,dt,ct){let At,Mt,te,Lt=et.x-dt.x,he=et.y-dt.y,ue=ct.x-et.x,Me=ct.y-et.y,F=Lt*Lt+he*he,Ve=Lt*Me-he*ue;if(Math.abs(Ve)>Number.EPSILON){let le=Math.sqrt(F),Re=Math.sqrt(ue*ue+Me*Me),xt=dt.x-he/le,ke=dt.y+Lt/le,Gt=ct.x-Me/Re,$t=ct.y+ue/Re,P=((Gt-xt)*Me-($t-ke)*ue)/(Lt*Me-he*ue);At=xt+Lt*P-et.x,Mt=ke+he*P-et.y;let E=At*At+Mt*Mt;if(E<=2)return new st(At,Mt);te=Math.sqrt(E/2)}else{let le=!1;Lt>Number.EPSILON?ue>Number.EPSILON&&(le=!0):Lt<-Number.EPSILON?ue<-Number.EPSILON&&(le=!0):Math.sign(he)===Math.sign(Me)&&(le=!0),le?(At=-he,Mt=Lt,te=Math.sqrt(F)):(At=Lt,Mt=he,te=Math.sqrt(F/2))}return new st(At/te,Mt/te)}let X=[];for(let et=0,dt=O.length,ct=dt-1,At=et+1;et<dt;et++,ct++,At++)ct===dt&&(ct=0),At===dt&&(At=0),X[et]=nt(O[et],O[ct],O[At]);let Q=[],it,Et=X.concat();for(let et=0,dt=I;et<dt;et++){let ct=D[et];it=[];for(let At=0,Mt=ct.length,te=Mt-1,Lt=At+1;At<Mt;At++,te++,Lt++)te===Mt&&(te=0),Lt===Mt&&(Lt=0),it[At]=nt(ct[At],ct[te],ct[Lt]);Q.push(it),Et=Et.concat(it)}let Nt;if(m===0)Nt=es.triangulateShape(O,D);else{let et=[],dt=[];for(let ct=0;ct<m;ct++){let At=ct/m,Mt=d*Math.cos(At*Math.PI/2),te=p*Math.sin(At*Math.PI/2)+x;for(let Lt=0,he=O.length;Lt<he;Lt++){let ue=W(O[Lt],X[Lt],te);Ft(ue.x,ue.y,-Mt),At===0&&et.push(ue)}for(let Lt=0,he=I;Lt<he;Lt++){let ue=D[Lt];it=Q[Lt];let Me=[];for(let F=0,Ve=ue.length;F<Ve;F++){let le=W(ue[F],it[F],te);Ft(le.x,le.y,-Mt),At===0&&Me.push(le)}At===0&&dt.push(Me)}}Nt=es.triangulateShape(et,dt)}let $=Nt.length,mt=p+x;for(let et=0;et<B;et++){let dt=f?W(A[et],Et[et],mt):A[et];v?(_.copy(b.normals[0]).multiplyScalar(dt.x),S.copy(b.binormals[0]).multiplyScalar(dt.y),w.copy(M[0]).add(_).add(S),Ft(w.x,w.y,w.z)):Ft(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<B;dt++){let ct=f?W(A[dt],Et[dt],mt):A[dt];v?(_.copy(b.normals[et]).multiplyScalar(ct.x),S.copy(b.binormals[et]).multiplyScalar(ct.y),w.copy(M[et]).add(_).add(S),Ft(w.x,w.y,w.z)):Ft(ct.x,ct.y,u/h*et)}for(let et=m-1;et>=0;et--){let dt=et/m,ct=d*Math.cos(dt*Math.PI/2),At=p*Math.sin(dt*Math.PI/2)+x;for(let Mt=0,te=O.length;Mt<te;Mt++){let Lt=W(O[Mt],X[Mt],At);Ft(Lt.x,Lt.y,u+ct)}for(let Mt=0,te=D.length;Mt<te;Mt++){let Lt=D[Mt];it=Q[Mt];for(let he=0,ue=Lt.length;he<ue;he++){let Me=W(Lt[he],it[he],At);v?Ft(Me.x,Me.y+M[h-1].y,M[h-1].x+ct):Ft(Me.x,Me.y,u+ct)}}}Tt(),Ut();function Tt(){let et=n.length/3;if(f){let dt=0,ct=B*dt;for(let At=0;At<$;At++){let Mt=Nt[At];Ee(Mt[2]+ct,Mt[1]+ct,Mt[0]+ct)}dt=h+m*2,ct=B*dt;for(let At=0;At<$;At++){let Mt=Nt[At];Ee(Mt[0]+ct,Mt[1]+ct,Mt[2]+ct)}}else{for(let dt=0;dt<$;dt++){let ct=Nt[dt];Ee(ct[2],ct[1],ct[0])}for(let dt=0;dt<$;dt++){let ct=Nt[dt];Ee(ct[0]+B*h,ct[1]+B*h,ct[2]+B*h)}}i.addGroup(et,n.length/3-et,0)}function Ut(){let et=n.length/3,dt=0;_t(O,dt),dt+=O.length;for(let ct=0,At=D.length;ct<At;ct++){let Mt=D[ct];_t(Mt,dt),dt+=Mt.length}i.addGroup(et,n.length/3-et,1)}function _t(et,dt){let ct=et.length;for(;--ct>=0;){let At=ct,Mt=ct-1;Mt<0&&(Mt=et.length-1);for(let te=0,Lt=h+m*2;te<Lt;te++){let he=B*te,ue=B*(te+1),Me=dt+At+he,F=dt+Mt+he,Ve=dt+Mt+ue,le=dt+At+ue;Vt(Me,F,Ve,le)}}}function Ft(et,dt,ct){l.push(et),l.push(dt),l.push(ct)}function Ee(et,dt,ct){re(et),re(dt),re(ct);let At=n.length/3,Mt=y.generateTopUV(i,n,At-3,At-2,At-1);ce(Mt[0]),ce(Mt[1]),ce(Mt[2])}function Vt(et,dt,ct,At){re(et),re(dt),re(At),re(dt),re(ct),re(At);let Mt=n.length/3,te=y.generateSideWallUV(i,n,Mt-6,Mt-3,Mt-2,Mt-1);ce(te[0]),ce(te[1]),ce(te[3]),ce(te[1]),ce(te[2]),ce(te[3])}function re(et){n.push(l[et*3+0]),n.push(l[et*3+1]),n.push(l[et*3+2])}function ce(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Pm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new th[n.type]().fromJSON(n)),new s(i,t.options)}},Cm={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new st(r,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-u),new st(f,1-p),new st(x,1-g)]:[new st(a,1-l),new st(h,1-u),new st(d,1-p),new st(m,1-g)]}};function Pm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Sn=class s extends ga{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Gr=class s extends me{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=oe(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,f=new st,d=new C,p=new C,x=new C,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let M=i+y*h*n,v=Math.sin(M),b=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),f.x=y/e,f.y=S/(t.length-1),a.push(f.x,f.y);let _=l[3*S+0]*v,w=l[3*S+1],R=l[3*S+0]*b;c.push(_,w,R)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,b=v,S=v+t.length,_=v+t.length+1,w=v+1;r.push(b,S,w),r.push(_,w,S)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Be=class s extends me{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,v=y+c*(g+1),b=y+1+c*(g+1),S=y+1+c*g;d.push(M,v,S),d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},wn=class s extends me{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/n,d=new C,p=new st;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,M=y,v=y+i+1,b=y+i+2,S=y+1;a.push(M,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ri=class s extends me{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,f=new C,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,v=o+M*a,b=t*Math.cos(v),S=Math.sqrt(t*t-b*b),_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let R=w/e,A=n+R*r;u.x=-S*Math.cos(A),u.y=b,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+_,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=h[g][y+1],v=h[g][y],b=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&d.push(M,v,S),(g!==i-1||l<Math.PI)&&d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rs=class s extends me{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new C,d=new C,p=new C;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=n;g++){let y=g/n*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,y=(n+1)*(x-1)+m-1,M=(n+1)*(x-1)+m,v=(n+1)*x+m;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ds(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(ed(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ed(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function fi(s){let t={};for(let e=0;e<s.length;e++){let i=ds(s[e]);for(let n in i)t[n]=i[n]}return t}function ed(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Im(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Jd={clone:ds,merge:fi},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends _n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(n.value);break;case"v2":this.uniforms[i].value=new st().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sa=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends _n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vr=class extends Kt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var wa=class extends _n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends _n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ko(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var kn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends kn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,a=2*e-i;break;case jc:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:o=t,l=2*i-e;break;case jc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+y*o[c+b]+M*o[l+b]+v*o[u+b];return r}},Aa=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ra=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ca=class extends kn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,y=u[g],M=u[g+1],v=t*f+p*2,b=h[v],S=h[v+1],_=Um(i,e,y,b,n);r[p]=jd(_,x,M,S,m)}return r}};function jd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Nm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Um(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=jd(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=Nm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ko(t.settings)&&(i.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ko(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ko(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Fp(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ko(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function id(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function nd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=ca;var Bn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=yr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Pa.prototype.ValueTypeName="color";var Ia=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Ia.prototype.ValueTypeName="number";var Da=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wr=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=yr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};La.prototype.ValueTypeName="vector";var Na=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qd=new Na,Ua=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qr=class extends Xr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$c=new jt,sd=new C,rd=new C,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sn,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new C,jo=new He,Qi=new C,Yr=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,jo,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Jo,jo,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fn=new C,od=new st,ad=new st,gi=class extends Yr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,od,ad),e.subVectors(ad,od)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var os=class extends Yr{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sh=class extends Fa{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Is=-90,Ds=1,Gs=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new gi(Is,Ds,t,e);n.layers=this.layers,this.add(n);let r=new gi(Is,Ds,t,e);r.layers=this.layers,this.add(r);let o=new gi(Is,Ds,t,e);o.layers=this.layers,this.add(o);let a=new gi(Is,Ds,t,e);a.layers=this.layers,this.add(a);let l=new gi(Is,Ds,t,e);l.layers=this.layers,this.add(l);let c=new gi(Is,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},za=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",Fm=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",zm="[^"+Uh.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Fh),km=/(WCOD+)?/.source.replace("WCOD",zm),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Gm=new RegExp("^"+Om+km+Bm+Hm+"$"),Vm=["material","materials","bones","map"],rh=class{constructor(t,e,i){let n=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(t){let e=Gm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=rh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var Gh=class Gh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Gh.prototype.isMatrix2=!0;var oh=Gh;function zh(s,t,e,i){let n=Wm(i);switch(e){case Eh:return s*t;case Xa:return s*t/n.components*n.byteLength;case qa:return s*t/n.components*n.byteLength;case Vn:return s*t*2/n.components*n.byteLength;case Ya:return s*t*2/n.components*n.byteLength;case Th:return s*t*3/n.components*n.byteLength;case yi:return s*t*4/n.components*n.byteLength;case $a:return s*t*4/n.components*n.byteLength;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ka:case ja:return Math.max(s,16)*Math.max(t,8)/4;case Za:case Ja:return Math.max(s,8)*Math.max(t,8)/2;case Qa:case tl:case il:case nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case el:case io:case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case vl:case _l:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bl:case Sl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case no:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wm(s){switch(s){case bi:case Mh:return{byteLength:1,components:1};case qs:case bh:case Si:return{byteLength:2,components:1};case Va:case Wa:return{byteLength:2,components:4};case Ki:case Ga:case di:return{byteLength:4,components:1};case Sh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bf(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function jm(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,J0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Tx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Qm,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:i0,alphatest_fragment:n0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:d0,bumpmap_pars_fragment:f0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:v0,color_pars_vertex:_0,color_vertex:M0,common:b0,defaultnormal_vertex:S0,displacementmap_pars_vertex:w0,displacementmap_vertex:E0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:P0,envmap_common_pars_fragment:I0,envmap_pars_fragment:D0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:W0,envmap_vertex:N0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:z0,fog_pars_fragment:O0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:B0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:$0,lights_physical_fragment:Z0,lights_physical_pars_fragment:K0,lights_fragment_begin:J0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:fg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:yg,normal_pars_vertex:vg,normal_vertex:_g,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Eg,opaque_fragment:Tg,packing:Ag,premultiplied_alpha_fragment:Rg,project_vertex:Cg,dithering_fragment:Pg,dithering_pars_fragment:Ig,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:zg,skinbase_vertex:Og,skinning_pars_vertex:kg,skinning_vertex:Bg,skinnormal_vertex:Hg,specularmap_fragment:Gg,specularmap_pars_fragment:Vg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:Kg,worldpos_vertex:Jg,background_vert:jg,background_frag:Qg,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:ix,cube_frag:nx,depth_vert:sx,depth_frag:rx,distance_vert:ox,distance_frag:ax,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:dx,meshbasic_frag:fx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:yx,meshnormal_frag:vx,meshphong_vert:_x,meshphong_frag:Mx,meshphysical_vert:bx,meshphysical_frag:Sx,meshtoon_vert:wx,meshtoon_frag:Ex,points_vert:Tx,points_frag:Ax,shadow_vert:Rx,shadow_frag:Cx,sprite_vert:Px,sprite_frag:Ix},St={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},an={basic:{uniforms:fi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:fi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:fi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:fi([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:fi([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Ot(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:fi([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:fi([St.points,St.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:fi([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:fi([St.common,St.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:fi([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:fi([St.sprite,St.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:fi([St.common,St.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:fi([St.lights,St.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};an.physical={uniforms:fi([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Tl={r:0,b:0,g:0},Dx=new jt,Sf=new Zt;Sf.set(-1,0,0,0,1,0,0,0,1);function Lx(s,t,e,i,n,r){let o=new Ot(0),a=n===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(y){let M=!1,v=d(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let v=d(M);v&&v.isCubeTexture?(c===void 0&&(c=new Xt(new Ye(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ds(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Te,(h!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Xt(new Be(2,2),new ui({name:"BackgroundMaterial",uniforms:ds(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pe.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Tl,Nh(s)),e.buffers.color.setClear(Tl.r,Tl.g,Tl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Nx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(D,U,k,I,O){let W=!1,B=u(D,I,k,U);r!==B&&(r=B,c(r.object)),W=d(D,I,k,O),W&&p(D,I,k,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(D,U,k,I),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,U,k,I){let O=I.wireframe===!0,W=i[U.id];W===void 0&&(W={},i[U.id]=W);let B=D.isInstancedMesh===!0?D.id:0,nt=W[B];nt===void 0&&(nt={},W[B]=nt);let X=nt[k.id];X===void 0&&(X={},nt[k.id]=X);let Q=X[O];return Q===void 0&&(Q=f(l()),X[O]=Q),Q}function f(D){let U=[],k=[],I=[];for(let O=0;O<e;O++)U[O]=0,k[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:I,object:D,attributes:{},index:null}}function d(D,U,k,I){let O=r.attributes,W=U.attributes,B=0,nt=k.getAttributes();for(let X in nt)if(nt[X].location>=0){let it=O[X],Et=W[X];if(Et===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Et=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Et=D.instanceColor)),it===void 0||it.attribute!==Et||Et&&it.data!==Et.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function p(D,U,k,I){let O={},W=U.attributes,B=0,nt=k.getAttributes();for(let X in nt)if(nt[X].location>=0){let it=W[X];it===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let Et={};Et.attribute=it,it&&it.data&&(Et.data=it.data),O[X]=Et,B++}r.attributes=O,r.attributesNum=B,r.index=I}function x(){let D=r.newAttributes;for(let U=0,k=D.length;U<k;U++)D[U]=0}function m(D){g(D,0)}function g(D,U){let k=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;k[D]=1,I[D]===0&&(s.enableVertexAttribArray(D),I[D]=1),O[D]!==U&&(s.vertexAttribDivisor(D,U),O[D]=U)}function y(){let D=r.newAttributes,U=r.enabledAttributes;for(let k=0,I=U.length;k<I;k++)U[k]!==D[k]&&(s.disableVertexAttribArray(k),U[k]=0)}function M(D,U,k,I,O,W,B){B===!0?s.vertexAttribIPointer(D,U,k,O,W):s.vertexAttribPointer(D,U,k,I,O,W)}function v(D,U,k,I){x();let O=I.attributes,W=k.getAttributes(),B=U.defaultAttributeValues;for(let nt in W){let X=W[nt];if(X.location>=0){let Q=O[nt];if(Q===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let it=Q.normalized,Et=Q.itemSize,Nt=t.get(Q);if(Nt===void 0)continue;let $=Nt.buffer,mt=Nt.type,Tt=Nt.bytesPerElement,Ut=mt===s.INT||mt===s.UNSIGNED_INT||Q.gpuType===Ga;if(Q.isInterleavedBufferAttribute){let _t=Q.data,Ft=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ee=Q.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Vt=0;Vt<X.locationSize;Vt++)g(X.location+Vt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Vt=0;Vt<X.locationSize;Vt++)m(X.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Vt=0;Vt<X.locationSize;Vt++)M(X.location+Vt,Et/X.locationSize,mt,it,Ft*Tt,(Ee+Et/X.locationSize*Vt)*Tt,Ut)}else{if(Q.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)g(X.location+_t,Q.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _t=0;_t<X.locationSize;_t++)m(X.location+_t);s.bindBuffer(s.ARRAY_BUFFER,$);for(let _t=0;_t<X.locationSize;_t++)M(X.location+_t,Et/X.locationSize,mt,it,Et*Tt,Et/X.locationSize*_t*Tt,Ut)}}else if(B!==void 0){let it=B[nt];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(X.location,it);break;case 3:s.vertexAttrib3fv(X.location,it);break;case 4:s.vertexAttrib4fv(X.location,it);break;default:s.vertexAttrib1fv(X.location,it)}}}}y()}function b(){R();for(let D in i){let U=i[D];for(let k in U){let I=U[k];for(let O in I){let W=I[O];for(let B in W)h(W[B].object),delete W[B];delete I[O]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let k in U){let I=U[k];for(let O in I){let W=I[O];for(let B in W)h(W[B].object),delete W[B];delete I[O]}}delete i[D.id]}function _(D){for(let U in i){let k=i[U];for(let I in k){let O=k[I];if(O[D.id]===void 0)continue;let W=O[D.id];for(let B in W)h(W[B].object),delete W[B];delete O[D.id]}}}function w(D){for(let U in i){let k=i[U],I=D.isInstancedMesh===!0?D.id:0,O=k[I];if(O!==void 0){for(let W in O){let B=O[W];for(let nt in B)h(B[nt].object),delete B[nt];delete O[W]}delete k[I],Object.keys(k).length===0&&delete i[U]}}}function R(){A(),o=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Ux(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(_){return!(_!==yi&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==bi&&_!==di&&!w&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:S}}function zx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new $i,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,M=y*4,v=g.clippingState||null;l.value=v,v=h(p,f,M,d);for(let b=0;b!==M;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ao=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Cr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ye(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:ls});r.uniforms.tEquirect.value=e;let o=new Xt(n,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=ni),new Gs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},tf=256,Ox=3,kx=20,wf=256,Ef=16,Bx=3,Hx=new C,Gx=new Ot,Zs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Xt(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Hx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Gx));let m=new Gs(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tf,Xd(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Xs?this._setSize(t.image.length===0?tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ef(t,!1,!1),i=Math.log2(t)-Ox;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ef(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===hs||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vx(),this._integrationMaterial=Wx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ef);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-Bx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(wf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function ef(s,t,e){return new ao(s,{minFilter:Mi,generateMipmaps:t,type:Si,colorSpace:vr,depthBuffer:e})}function lo(s,t,e){return new ui({name:s,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:oi,blending:ls,depthTest:!1,depthWrite:!1})}function Vx(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function Wx(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`)}function Xx(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kx}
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
	`)}function nf(){return lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sf(){return lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ka||d===Ba)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new ao(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ka||d===Ba,x=d===hs||d===Xs;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Zs(s)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Zs(s)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===ka?f.mapping=hs:d===Ba&&(f.mapping=Xs),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Yx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&is("WebGLRenderer: "+i+" extension not supported."),n}}}function $x(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Tr:Er,v=new M(Math.ceil(y/3)*6,1),b=v.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,R=0;w<y;w+=3){let A=_[w+0],D=_[w+1],U=_[w+2];b[R++]=A,b[R++]=D,b[R++]=D,b[R++]=U,b[R++]=U,b[R++]=A}}else{g=m.version;for(let _=0,w=0;_<y;_+=3){let R=_+0,A=_+1,D=_+2;b[w++]=R,b[w++]=A,b[w++]=A,b[w++]=D,b[w++]=D,b[w++]=R}}v.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,v)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Zx(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Jx(s,t,e){let i=new WeakMap,n=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let R=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*u),_=new br(S,v,b,u);_.type=di,_.needsUpdate=!0;let w=M*4;for(let A=0;A<u;A++){let D=m[A],U=g[A],k=y[A],I=v*b*4*A;for(let O=0;O<D.count;O++){let W=O*w;d===!0&&(n.fromBufferAttribute(D,O),S[I+W+0]=n.x,S[I+W+1]=n.y,S[I+W+2]=n.z,S[I+W+3]=0),p===!0&&(n.fromBufferAttribute(U,O),S[I+W+4]=n.x,S[I+W+5]=n.y,S[I+W+6]=n.z,S[I+W+7]=0),x===!0&&(n.fromBufferAttribute(k,O),S[I+W+8]=n.x,S[I+W+9]=n.y,S[I+W+10]=n.z,S[I+W+11]=k.itemSize===4?n.w:1)}}f={count:u,texture:_,size:new st(v,b)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function jx(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Qx={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[Kr]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function ty(s,t,e,i,n,r){let o=new Ge(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new me;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xt(h,u),d=new os(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],v=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let _=0;_<M.length;_++){let w=M[_];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,_=o.height;M.length>0&&a===null&&(a=new Ge(S,_,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new Ge(S,_,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&M.some(R=>R.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Zi(S,_),r===!0&&(c.format=En,c.type=us)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let R=0;R<M.length;R++){let A=M[R];A.setSize&&A.setSize(S,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,S){if(m||b.toneMapping===zi&&M.length===0)return!1;if(y=S,S!==null){let _=S.width,w=S.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=zi,!0},this.hasRenderPass=function(){return v},this.end=function(b,S){b.toneMapping=g,m=!0;let _=o,w=a;for(let R=0;R<M.length;R++){let A=M[R];A.enabled!==!1&&(A.render(b,w,_,S),A.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},pe.getTransfer(p)===Te&&(u.defines.SRGB_TRANSFER="");let R=Qx[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Tf=new xi,Af=new Zi(1,1),Rf=new Pr(1),Cf=new br,Pf=new fa,If=new Cr,rf=[],of=[],af=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function Ks(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=rf[n];if(r===void 0&&(r=new Float32Array(n),rf[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Je(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Cl(s,t){let e=of[t];e===void 0&&(e=new Int32Array(t),of[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ey(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function iy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),Je(e,t)}}function ny(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),Je(e,t)}}function sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),Je(e,t)}}function ry(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;cf.set(i),s.uniformMatrix2fv(this.addr,!1,cf),Je(e,i)}}function oy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;lf.set(i),s.uniformMatrix3fv(this.addr,!1,lf),Je(e,i)}}function ay(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;af.set(i),s.uniformMatrix4fv(this.addr,!1,af),Je(e,i)}}function ly(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),Je(e,t)}}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),Je(e,t)}}function uy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),Je(e,t)}}function dy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),Je(e,t)}}function py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),Je(e,t)}}function my(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),Je(e,t)}}function Pl(s){return s.version===0&&(s.compareFunction=Ch,s.needsUpdate=!0),s}function gy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Pl(Af):r=Tf,e.setTexture2D(t||r,n)}function xy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Pf,n)}function yy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Pl(Rf):r=If,e.setTextureCube(t||r,n)}function vy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Cf,n)}function _y(s){switch(s){case 5126:return ey;case 35664:return iy;case 35665:return ny;case 35666:return sy;case 35674:return ry;case 35675:return oy;case 35676:return ay;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return vy}}function My(s,t){s.uniform1fv(this.addr,t)}function by(s,t){let e=Ks(t,this.size,2);s.uniform2fv(this.addr,e)}function Sy(s,t){let e=Ks(t,this.size,3);s.uniform3fv(this.addr,e)}function wy(s,t){let e=Ks(t,this.size,4);s.uniform4fv(this.addr,e)}function Ey(s,t){let e=Ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ty(s,t){let e=Ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ay(s,t){let e=Ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ry(s,t){s.uniform1iv(this.addr,t)}function Cy(s,t){s.uniform2iv(this.addr,t)}function Py(s,t){s.uniform3iv(this.addr,t)}function Iy(s,t){s.uniform4iv(this.addr,t)}function Dy(s,t){s.uniform1uiv(this.addr,t)}function Ly(s,t){s.uniform2uiv(this.addr,t)}function Ny(s,t){s.uniform3uiv(this.addr,t)}function Uy(s,t){s.uniform4uiv(this.addr,t)}function Fy(s,t,e){let i=this.cache,n=t.length,r=Cl(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Pl(Af):o=Tf;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function zy(s,t,e){let i=this.cache,n=t.length,r=Cl(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Pf,r[o])}function Oy(s,t,e){let i=this.cache,n=t.length,r=Cl(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Pl(Rf):o=If;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function ky(s,t,e){let i=this.cache,n=t.length,r=Cl(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Cf,r[o])}function By(s){switch(s){case 5126:return My;case 35664:return by;case 35665:return Sy;case 35666:return wy;case 35674:return Ey;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Dy;case 36294:return Ly;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return ky}}var Xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=By(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function hf(s,t){s.seq.push(t),s.map[t.id]=t}function Hy(s,t,e){let i=s.name,n=i.length;for(Vh.lastIndex=0;;){let r=Vh.exec(i),o=Vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){hf(e,c===void 0?new Xh(a,s,t):new qh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Yh(a),hf(e,u)),e=u}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Hy(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function uf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Gy=37297,Vy=0;function Wy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var df=new Zt;function Xy(s){pe._getMatrix(df,pe.workingColorSpace,s);let t=`mat3( ${df.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case _r:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ff(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wy(s.getShaderSource(t),a)}else return r}function qy(s,t){let e=Xy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yy={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[Kr]:"ACESFilmic",[yh]:"AgX",[vh]:"Neutral",[xh]:"Custom"};function $y(s,t){let e=Yy[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new C;function Zy(){pe.getLuminanceCoefficients(Al);let s=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Jy(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function oo(s){return s!==""}function pf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(s){return s.replace(Qy,tv)}function tv(s,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(s){return s.replace(ev,iv)}function iv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function xf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var nv={[as]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function sv(s){return nv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[Xs]:"ENVMAP_MODE_REFRACTION"};function ov(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var av={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function lv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":av[s.combine]||"ENVMAP_BLENDING_NONE"}function cv(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ov(e),u=lv(e),f=Ky(e),d=Jy(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(x=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?se.tonemapping_pars_fragment:"",e.toneMapping!==zi?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),Zy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=$h(o),o=pf(o,e),o=mf(o,e),a=$h(a),a=pf(a,e),a=mf(a,e),o=gf(o),a=gf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,M=g+m+a,v=uf(n,n.VERTEX_SHADER,y),b=uf(n,n.FRAGMENT_SHADER,M);n.attachShader(p,v),n.attachShader(p,b),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",U=n.getShaderInfoLog(v)||"",k=n.getShaderInfoLog(b)||"",I=D.trim(),O=U.trim(),W=k.trim(),B=!0,nt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,v,b);else{let X=ff(n,v,"vertex"),Q=ff(n,b,"fragment");Yt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+X+`
`+Q)}else I!==""?Wt("WebGLProgram: Program Info Log:",I):(O===""||W==="")&&(nt=!1);nt&&(A.diagnostics={runnable:B,programLog:I,vertexShader:{log:O,prefix:x},fragmentShader:{log:W,prefix:m}})}n.deleteShader(v),n.deleteShader(b),_=new $s(n,p),w=jy(n,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,Gy)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var hv=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kh(t),e.set(t,i)),i}},Kh=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function uv(s){return s===Vn||s===io||s===no}function dv(s,t,e,i,n,r){let o=new Sr,a=new Zh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,R,A,D,U){let k=A.fog,I=D.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||O,W),nt=f[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Wt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=Q!==void 0?Q.length:0,Et=0;I.morphAttributes.position!==void 0&&(Et=1),I.morphAttributes.normal!==void 0&&(Et=2),I.morphAttributes.color!==void 0&&(Et=3);let Nt,$,mt,Tt;if(nt){let bt=an[nt];Nt=bt.vertexShader,$=bt.fragmentShader}else{Nt=_.vertexShader,$=_.fragmentShader;let bt=a.getVertexShaderStage(_),Ae=a.getFragmentShaderStage(_);a.update(_,bt,Ae),mt=bt.id,Tt=Ae.id}let Ut=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,Ee=D.isBatchedMesh===!0,Vt=!!_.map,re=!!_.matcap,ce=!!B,et=ce&&B.isPMREMTexture===!0,dt=!!_.aoMap,ct=!!_.lightMap,At=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,te=!!_.displacementMap,Lt=!!_.emissiveMap,he=!!_.metalnessMap,ue=!!_.roughnessMap,Me=_.anisotropy>0,F=_.clearcoat>0,Ve=_.diffuseRoughness>0,le=_.dispersion>0,Re=_.retroreflectivity>0,xt=_.iridescence>0,ke=_.sheen>0,Gt=_.transmission>0,$t=Me&&!!_.anisotropyMap,P=F&&!!_.clearcoatMap,E=F&&!!_.clearcoatNormalMap,G=F&&!!_.clearcoatRoughnessMap,rt=Ve&&!!_.diffuseRoughnessMap,tt=xt&&!!_.iridescenceMap,ht=xt&&!!_.iridescenceThicknessMap,yt=ke&&!!_.sheenColorMap,Z=ke&&!!_.sheenRoughnessMap,K=!!_.specularMap,ft=!!_.specularColorMap,L=!!_.specularIntensityMap,j=Gt&&!!_.transmissionMap,Y=Gt&&!!_.thicknessMap,pt=!!_.gradientMap,at=!!_.alphaMap,ut=_.alphaTest>0,zt=!!_.alphaHash,ie=!!_.extensions,ot=zi;_.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ot=s.toneMapping);let Ht=et?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ee={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:$,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,outputColorSpace:Ut===null?s.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:re,envMap:ce,envMapMode:ce&&B.mapping,envMapPMREM:et,envMapMaxLod:et?Ht.length-1:null,envMapSize:et?Ht[0].width:null,aoMap:dt,lightMap:ct,bumpMap:At,normalMap:Mt,displacementMap:te,emissiveMap:Lt,normalMapObjectSpace:Mt&&_.normalMapType===Ld,normalMapTangentSpace:Mt&&_.normalMapType===El,packedNormalMap:Mt&&_.normalMapType===El&&uv(_.normalMap.format),metalnessMap:he,roughnessMap:ue,anisotropy:Me,anisotropyMap:$t,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Ve,diffuseRoughnessMap:rt,dispersion:le,retroreflection:Re,iridescence:xt,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:ke,sheenColorMap:yt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ft,specularIntensityMap:L,transmission:Gt,transmissionMap:j,thicknessMap:Y,gradientMap:pt,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:ut,alphaHash:zt,combine:_.combine,mapUv:Vt&&d(_.map.channel),aoMapUv:dt&&d(_.aoMap.channel),lightMapUv:ct&&d(_.lightMap.channel),bumpMapUv:At&&d(_.bumpMap.channel),normalMapUv:Mt&&d(_.normalMap.channel),displacementMapUv:te&&d(_.displacementMap.channel),emissiveMapUv:Lt&&d(_.emissiveMap.channel),metalnessMapUv:he&&d(_.metalnessMap.channel),roughnessMapUv:ue&&d(_.roughnessMap.channel),anisotropyMapUv:$t&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:ft&&d(_.specularColorMap.channel),specularIntensityMapUv:L&&d(_.specularIntensityMap.channel),transmissionMapUv:j&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:at&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||Me),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Vt||at),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Et,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:Lt&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===oi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)w.push(R),w.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let w=f[_.type],R;if(w){let A=an[w];R=Jd.clone(A.uniforms)}else R=_.uniforms;return R}function M(_,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new cv(s,w,_,n),c.push(R),h.set(w,R)),R}function v(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:S}}function fv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function pv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function yf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function vf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(f,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||pv),i.length>1&&i.sort(d||yf),n.length>1&&n.sort(d||yf)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function mv(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new vf,s.set(i,[o])):n>=r.length?(o=new vf,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function gv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Ot};break;case"SpotLight":e={position:new C,direction:new C,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function xv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var yv=0;function vv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _v(s){let t=new gv,e=xv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,r=new jt,o=new jt;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,M=0,v=0,b=0,S=0,_=0,w=0,R=0,A=0;c.sort(vv);for(let U=0,k=c.length;U<k;U++){let I=c[U],O=I.color,W=I.intensity,B=I.distance,nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Vn?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*W,u+=O.g*W,f+=O.b*W;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],W);A++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,it=e.get(I);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[p]=it,i.sunShadowMap[p]=nt;let Et=Q.getViewportCount();for(let Nt=0;Nt<Et;Nt++)i.sunShadowMatrix[x+Nt]=Q.getMatrix(Nt),i.sunShadowCascade[x+Nt]=Q._cascadeData[Nt];x+=Et,p++}i.sun[d]=X,d++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,it=e.get(I);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=I.shadow.matrix,b++}i.directional[m]=X,m++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(O).multiplyScalar(W),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[y]=X;let Q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[y]=Q.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.spotShadow[y]=it,i.spotShadowMap[y]=nt,_++}y++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(O).multiplyScalar(W),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=X,M++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Q=I.shadow,it=e.get(I);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,it.shadowCameraNear=Q.camera.near,it.shadowCameraFar=Q.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(W),X.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[v]=X,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==M||D.hemiLength!==v||D.numSunShadows!==p||D.numDirectionalShadows!==b||D.numPointShadows!==S||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=y,D.rectAreaLength=M,D.hemiLength=v,D.numSunShadows=p,D.numDirectionalShadows=b,D.numPointShadows=S,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=A,i.version=yv++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),f++}else if(v.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function _f(s){let t=new _v(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Mv(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new _f(s),t.set(n,[a])):r>=o.length?(a=new _f(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`,wv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Ev=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Mf=new jt,ro=new C,Wh=new C;function Tv(s,t,e){let i=new sn,n=new st,r=new st,o=new Se,a=new wa,l=new Ea,c={},h=e.maxTextureSize,u={[Gn]:oi,[oi]:Gn,[Ze]:Ze},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:bv,fragmentShader:Sv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let g=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===hd&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ls),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=g!==this.type;k&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){let W=S[I],B=W.shadow;if(B===void 0){Wt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let nt=B.getFrameExtents();n.multiply(nt),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,B.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||k===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Vs){if(W.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ge(n.x,n.y,{format:Vn,type:Si,minFilter:ni,magFilter:ni,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Zi(n.x,n.y,di),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=vn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qe,B.map.depthTexture.magFilter=qe}else W.isPointLight?(B.map=new ao(n.x),B.map.depthTexture=new Pr(n.x,Ki)):(B.map=new Ge(n.x,n.y),B.map.depthTexture=new Zi(n.x,n.y,Ki)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=vn,this.type===as?(B.map.depthTexture.compareFunction=X?Rh:Ah,B.map.depthTexture.minFilter=ni,B.map.depthTexture.magFilter=ni):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qe,B.map.depthTexture.magFilter=qe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,w);let it=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Et=0;Et<Q;Et++){let Nt=B.getCamera(Et);if(W.isPointLight){let $=B.camera,mt=B.matrix,Tt=W.distance||$.far;Tt!==$.far&&($.far=Tt,$.updateProjectionMatrix()),ro.setFromMatrixPosition(W.matrixWorld),$.position.copy(ro),Wh.copy($.position),Wh.add(wv[Et]),$.up.copy(Ev[Et]),$.lookAt(Wh),$.updateMatrixWorld(),mt.makeTranslation(-ro.x,-ro.y,-ro.z),Mf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Mf,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,Et),s.clear();else{Et===0&&(s.setRenderTarget(B.map),s.clear());let $=B.getViewport(Et);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(o)}i=B.getFrustum(Et),v(_,w,Nt,W,it,this.type)}B.isPointLightShadow!==!0&&this.type===Vs&&y(B,w),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,D)};function y(S,_){let w=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ge(n.x,n.y,{format:Vn,type:Si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,w,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,w,d,x,null)}function M(S,_,w,R){let A=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=A.uuid,k=_.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let O=I[k];O===void 0&&(O=A.clone(),I[k]=O,_.addEventListener("dispose",b)),A=O}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Vs?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=w}return A}function v(S,_,w,R,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Vs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=t.update(S),O=S.material;if(Array.isArray(O)){let W=I.groups;for(let B=0,nt=W.length;B<nt;B++){let X=W[B],Q=O[X.materialIndex];if(Q&&Q.visible){let it=M(S,Q,R,D);S.onBeforeShadow(s,S,_,w,I,it,X),s.renderBufferDirect(w,null,I,it,S,X),S.onAfterShadow(s,S,_,w,I,it,X)}}}else if(O.visible){let W=M(S,O,R,D);S.onBeforeShadow(s,S,_,w,I,W,null),s.renderBufferDirect(w,null,I,W,S,null),S.onAfterShadow(s,S,_,w,I,W,null)}}let k=S.children;for(let I=0,O=k.length;I<O;I++)v(k[I],_,w,R,A,D)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let R=c[w],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Av(s,t){function e(){let L=!1,j=new Se,Y=null,pt=new Se(0,0,0,0);return{setMask:function(at){Y!==at&&!L&&(s.colorMask(at,at,at,at),Y=at)},setLocked:function(at){L=at},setClear:function(at,ut,zt,ie,ot){ot===!0&&(at*=ie,ut*=ie,zt*=ie),j.set(at,ut,zt,ie),pt.equals(j)===!1&&(s.clearColor(at,ut,zt,ie),pt.copy(j))},reset:function(){L=!1,Y=null,pt.set(-1,0,0,0)}}}function i(){let L=!1,j=!1,Y=null,pt=null,at=null;return{setReversed:function(ut){if(j!==ut){let zt=t.get("EXT_clip_control");ut?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),j=ut;let ie=at;at=null,this.setClear(ie)}},getReversed:function(){return j},setTest:function(ut){ut?_t(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!L&&(s.depthMask(ut),Y=ut)},setFunc:function(ut){if(j&&(ut=Wd[ut]),pt!==ut){switch(ut){case ea:s.depthFunc(s.NEVER);break;case ia:s.depthFunc(s.ALWAYS);break;case na:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case sa:s.depthFunc(s.EQUAL);break;case ra:s.depthFunc(s.GEQUAL);break;case oa:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ut}},setLocked:function(ut){L=ut},setClear:function(ut){at!==ut&&(at=ut,j&&(ut=1-ut),s.clearDepth(ut))},reset:function(){L=!1,Y=null,pt=null,at=null,j=!1}}}function n(){let L=!1,j=null,Y=null,pt=null,at=null,ut=null,zt=null,ie=null,ot=null;return{setTest:function(Ht){L||(Ht?_t(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(Ht){j!==Ht&&!L&&(s.stencilMask(Ht),j=Ht)},setFunc:function(Ht,ee,bt){(Y!==Ht||pt!==ee||at!==bt)&&(s.stencilFunc(Ht,ee,bt),Y=Ht,pt=ee,at=bt)},setOp:function(Ht,ee,bt){(ut!==Ht||zt!==ee||ie!==bt)&&(s.stencilOp(Ht,ee,bt),ut=Ht,zt=ee,ie=bt)},setLocked:function(Ht){L=Ht},setClear:function(Ht){ot!==Ht&&(s.clearStencil(Ht),ot=Ht)},reset:function(){L=!1,j=null,Y=null,pt=null,at=null,ut=null,zt=null,ie=null,ot=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,v=null,b=null,S=null,_=null,w=new Ot(0,0,0),R=0,A=!1,D=null,U=null,k=null,I=null,O=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,nt=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=nt>=2);let Q=null,it={},Et=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),$=new Se().fromArray(Et),mt=new Se().fromArray(Nt);function Tt(L,j,Y,pt){let at=new Uint8Array(4),ut=s.createTexture();s.bindTexture(L,ut),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<Y;zt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(j+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ut}let Ut={};Ut[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ut[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ut[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(s.DEPTH_TEST),o.setFunc(Ns),At(!1),Mt(ah),_t(s.CULL_FACE),dt(ls);function _t(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ft(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Ee(L,j){return f[L]!==j?(s.bindFramebuffer(L,j),f[L]=j,L===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=j),L===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Vt(L,j){let Y=p,pt=!1;if(L){Y=d.get(j),Y===void 0&&(Y=[],d.set(j,Y));let at=L.textures;if(Y.length!==at.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,zt=at.length;ut<zt;ut++)Y[ut]=s.COLOR_ATTACHMENT0+ut;Y.length=at.length,pt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,pt=!0);pt&&s.drawBuffers(Y)}function re(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let ce={[cs]:s.FUNC_ADD,[dd]:s.FUNC_SUBTRACT,[fd]:s.FUNC_REVERSE_SUBTRACT};ce[pd]=s.MIN,ce[md]=s.MAX;let et={[gd]:s.ZERO,[xd]:s.ONE,[yd]:s.SRC_COLOR,[uh]:s.SRC_ALPHA,[wd]:s.SRC_ALPHA_SATURATE,[bd]:s.DST_COLOR,[_d]:s.DST_ALPHA,[vd]:s.ONE_MINUS_SRC_COLOR,[dh]:s.ONE_MINUS_SRC_ALPHA,[Sd]:s.ONE_MINUS_DST_COLOR,[Md]:s.ONE_MINUS_DST_ALPHA,[Ed]:s.CONSTANT_COLOR,[Td]:s.ONE_MINUS_CONSTANT_COLOR,[Ad]:s.CONSTANT_ALPHA,[Rd]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(L,j,Y,pt,at,ut,zt,ie,ot,Ht){if(L===ls){m===!0&&(Ft(s.BLEND),m=!1);return}if(m===!1&&(_t(s.BLEND),m=!0),L!==ud){if(L!==g||Ht!==A){if((y!==cs||b!==cs)&&(s.blendEquation(s.FUNC_ADD),y=cs,b=cs),Ht)switch(L){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lh:s.blendFunc(s.ONE,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Yt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ch:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",L);break}M=null,v=null,S=null,_=null,w.set(0,0,0),R=0,g=L,A=Ht}return}at=at||j,ut=ut||Y,zt=zt||pt,(j!==y||at!==b)&&(s.blendEquationSeparate(ce[j],ce[at]),y=j,b=at),(Y!==M||pt!==v||ut!==S||zt!==_)&&(s.blendFuncSeparate(et[Y],et[pt],et[ut],et[zt]),M=Y,v=pt,S=ut,_=zt),(ie.equals(w)===!1||ot!==R)&&(s.blendColor(ie.r,ie.g,ie.b,ot),w.copy(ie),R=ot),g=L,A=!1}function ct(L,j){L.side===Ze?Ft(s.CULL_FACE):_t(s.CULL_FACE);let Y=L.side===oi;j&&(Y=!Y),At(Y),L.blending===Ws&&L.transparent===!1?dt(ls):dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let pt=L.stencilWrite;a.setTest(pt),pt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Lt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function At(L){D!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),D=L)}function Mt(L){L!==ld?(_t(s.CULL_FACE),L!==U&&(L===ah?s.cullFace(s.BACK):L===cd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),U=L}function te(L){L!==k&&(B&&s.lineWidth(L),k=L)}function Lt(L,j,Y){L?(_t(s.POLYGON_OFFSET_FILL),(I!==j||O!==Y)&&(I=j,O=Y,o.getReversed()&&(j=-j,Y=-Y),s.polygonOffset(j,Y))):Ft(s.POLYGON_OFFSET_FILL)}function he(L){L?_t(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function ue(L){L===void 0&&(L=s.TEXTURE0+W-1),Q!==L&&(s.activeTexture(L),Q=L)}function Me(L,j,Y){Y===void 0&&(Q===null?Y=s.TEXTURE0+W-1:Y=Q);let pt=it[Y];pt===void 0&&(pt={type:void 0,texture:void 0},it[Y]=pt),(pt.type!==L||pt.texture!==j)&&(Q!==Y&&(s.activeTexture(Y),Q=Y),s.bindTexture(L,j||Ut[L]),pt.type=L,pt.texture=j)}function F(){let L=it[Q];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ve(){try{s.compressedTexImage2D(...arguments)}catch(L){Yt("WebGLState:",L)}}function le(){try{s.compressedTexImage3D(...arguments)}catch(L){Yt("WebGLState:",L)}}function Re(){try{s.texSubImage2D(...arguments)}catch(L){Yt("WebGLState:",L)}}function xt(){try{s.texSubImage3D(...arguments)}catch(L){Yt("WebGLState:",L)}}function ke(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Yt("WebGLState:",L)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Yt("WebGLState:",L)}}function $t(){try{s.texStorage2D(...arguments)}catch(L){Yt("WebGLState:",L)}}function P(){try{s.texStorage3D(...arguments)}catch(L){Yt("WebGLState:",L)}}function E(){try{s.texImage2D(...arguments)}catch(L){Yt("WebGLState:",L)}}function G(){try{s.texImage3D(...arguments)}catch(L){Yt("WebGLState:",L)}}function rt(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function tt(L,j){u[L]!==j&&(s.pixelStorei(L,j),u[L]=j)}function ht(L){$.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function yt(L){mt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),mt.copy(L))}function Z(L,j){let Y=c.get(j);Y===void 0&&(Y=new WeakMap,c.set(j,Y));let pt=Y.get(L);pt===void 0&&(pt=s.getUniformBlockIndex(j,L.name),s.uniformBlockBinding(j,pt,pt),Y.set(L,pt))}function K(L,j,Y){let at=c.get(j).get(L);l[at]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,at,Y),l[at]=Y)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,it={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,v=null,b=null,S=null,_=null,w=new Ot(0,0,0),R=0,A=!1,D=null,U=null,k=null,I=null,O=null,$.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Ft,bindFramebuffer:Ee,drawBuffers:Vt,useProgram:re,setBlending:dt,setMaterial:ct,setFlipSided:At,setCullFace:Mt,setLineWidth:te,setPolygonOffset:Lt,setScissorTest:he,activeTexture:ue,bindTexture:Me,unbindTexture:F,compressedTexImage2D:Ve,compressedTexImage3D:le,texImage2D:E,texImage3D:G,pixelStorei:tt,getParameter:rt,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:$t,texStorage3D:P,texSubImage2D:Re,texSubImage3D:xt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Gt,scissor:ht,viewport:yt,reset:ft}}function Rv(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Mr("canvas")}function y(P,E,G){let rt=1,tt=$t(P);if((tt.width>G||tt.height>G)&&(rt=G/Math.max(tt.width,tt.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ht=Math.floor(rt*tt.width),yt=Math.floor(rt*tt.height);f===void 0&&(f=g(ht,yt));let Z=E?g(ht,yt):f;return Z.width=ht,Z.height=yt,Z.getContext("2d").drawImage(P,0,0,ht,yt),Wt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+yt+")."),Z}else return"data"in P&&Wt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function M(P){return P.generateMipmaps}function v(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,E,G,rt,tt,ht=!1){if(P!==null){if(s[P]!==void 0)return s[P];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let yt;rt&&(yt=t.get("EXT_texture_norm16"),yt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8),G===s.UNSIGNED_SHORT&&yt&&(Z=yt.R16_EXT),G===s.SHORT&&yt&&(Z=yt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),E===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8),G===s.UNSIGNED_SHORT&&yt&&(Z=yt.RG16_EXT),G===s.SHORT&&yt&&(Z=yt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_SHORT&&yt&&(Z=yt.RGB16_EXT),G===s.SHORT&&yt&&(Z=yt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),E===s.RGBA){let K=ht?_r:pe.getTransfer(tt);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=K===Te?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&yt&&(Z=yt.RGBA16_EXT),G===s.SHORT&&yt&&(Z=yt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(P,E){let G;return P?E===null||E===Ki||E===us?G=s.DEPTH24_STENCIL8:E===di?G=s.DEPTH32F_STENCIL8:E===qs&&(G=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ki||E===us?G=s.DEPTH_COMPONENT24:E===di?G=s.DEPTH_COMPONENT32F:E===qs&&(G=s.DEPTH_COMPONENT16),G}function w(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==ni?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function A(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function D(P){k(P.target)}function U(P){I(P.target)}function k(P){P.removeEventListener("dispose",D),A(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",U),A(P),nt(P)}function O(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):k(E))}p.clear(),u.clear()}function W(P){let E=i.get(P);if(E.__webglInit===void 0)return;let G=P.source,rt=d.get(G);if(rt){let tt=rt[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(P),Object.keys(rt).length===0&&d.delete(G)}i.remove(P)}function B(P){let E=i.get(P);s.deleteTexture(E.__webglTexture);let G=P.source,rt=d.get(G);delete rt[E.__cacheKey],o.memory.textures--}function nt(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&k(G),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let ht=0;ht<E.__webglFramebuffer[tt].length;ht++)s.deleteFramebuffer(E.__webglFramebuffer[tt][ht]);else s.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)s.deleteFramebuffer(E.__webglFramebuffer[tt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=P.textures;for(let tt=0,ht=rt.length;tt<ht;tt++){let yt=i.get(rt[tt]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(rt[tt])}i.remove(P)}let X=0;function Q(){X=0}function it(){return X}function Et(P){X=P}function Nt(){let P=X;return P>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,P}function $(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function mt(P,E){let G=i.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let rt=P.image;if(rt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function Tt(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ct(G,P,E);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function Ut(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ct(G,P,E);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function _t(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){At(G,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}let Ft={[Ui]:s.REPEAT,[tn]:s.CLAMP_TO_EDGE,[la]:s.MIRRORED_REPEAT},Ee={[qe]:s.NEAREST,[Id]:s.NEAREST_MIPMAP_NEAREST,[Jr]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[Ha]:s.LINEAR_MIPMAP_NEAREST,[Mi]:s.LINEAR_MIPMAP_LINEAR},Vt={[Ud]:s.NEVER,[Ch]:s.ALWAYS,[Fd]:s.LESS,[Ah]:s.LEQUAL,[zd]:s.EQUAL,[Rh]:s.GEQUAL,[Od]:s.GREATER,[kd]:s.NOTEQUAL};function re(P,E){if(E.type===di&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ni||E.magFilter===Ha||E.magFilter===Jr||E.magFilter===Mi||E.minFilter===ni||E.minFilter===Ha||E.minFilter===Jr||E.minFilter===Mi)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Ft[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ft[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ft[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Ee[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Ee[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==Jr&&E.minFilter!==Mi||E.type===di&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ce(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",D),R(E));let rt=E.source,tt=d.get(rt);tt===void 0&&(tt={},d.set(rt,tt));let ht=$(E);if(ht!==P.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[ht].usedTimes++;let yt=tt[P.__cacheKey];yt!==void 0&&(tt[P.__cacheKey].usedTimes--,yt.usedTimes===0&&B(E)),P.__cacheKey=ht,P.__webglTexture=tt[ht].texture}return G}function et(P,E,G){return Math.floor(Math.floor(P/G)/E)}function dt(P,E,G,rt){let ht=P.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,rt,E.data);else{ht.sort((L,j)=>L.start-j.start);let yt=0;for(let L=1;L<ht.length;L++){let j=ht[yt],Y=ht[L],pt=j.start+j.count,at=et(Y.start,E.width,4),ut=et(j.start,E.width,4);Y.start<=pt+1&&at===ut&&et(Y.start+Y.count-1,E.width,4)===at?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++yt,ht[yt]=Y)}ht.length=yt+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let L=0,j=ht.length;L<j;L++){let Y=ht[L],pt=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),ut=pt%E.width,zt=Math.floor(pt/E.width),ie=at,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(s.TEXTURE_2D,0,ut,zt,ie,ot,G,rt,E.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function ct(P,E,G){let rt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=s.TEXTURE_3D);let tt=ce(P,E),ht=E.source;e.bindTexture(rt,P.__webglTexture,s.TEXTURE0+G);let yt=i.get(ht);if(ht.version!==yt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=pe.getPrimaries(pe.workingColorSpace),Ht=E.colorSpace===Tn?null:pe.getPrimaries(E.colorSpace),ee=E.colorSpace===Tn||ot===Ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let K=y(E.image,!1,n.maxTextureSize);K=Gt(E,K);let ft=r.convert(E.format,E.colorSpace),L=r.convert(E.type),j=S(E.internalFormat,ft,L,E.normalized,E.colorSpace,E.isVideoTexture);re(rt,E);let Y,pt=E.mipmaps,at=E.isVideoTexture!==!0,ut=yt.__version===void 0||tt===!0,zt=ht.dataReady,ie=w(E,K);if(E.isDepthTexture)j=_(E.format===En,E.type),ut&&(at?e.texStorage2D(s.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,j,K.width,K.height,0,ft,L,null));else if(E.isDataTexture)if(pt.length>0){at&&ut&&e.texStorage2D(s.TEXTURE_2D,ie,j,pt[0].width,pt[0].height);for(let ot=0,Ht=pt.length;ot<Ht;ot++)Y=pt[ot],at?zt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,Y.width,Y.height,ft,L,Y.data):e.texImage2D(s.TEXTURE_2D,ot,j,Y.width,Y.height,0,ft,L,Y.data);E.generateMipmaps=!1}else at?(ut&&e.texStorage2D(s.TEXTURE_2D,ie,j,K.width,K.height),zt&&dt(E,K,ft,L)):e.texImage2D(s.TEXTURE_2D,0,j,K.width,K.height,0,ft,L,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){at&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,j,pt[0].width,pt[0].height,K.depth);for(let ot=0,Ht=pt.length;ot<Ht;ot++)if(Y=pt[ot],E.format!==yi)if(ft!==null)if(at){if(zt)if(E.layerUpdates.size>0){let ee=zh(Y.width,Y.height,E.format,E.type);for(let bt of E.layerUpdates){let Ae=Y.data.subarray(bt*ee/Y.data.BYTES_PER_ELEMENT,(bt+1)*ee/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,bt,Y.width,Y.height,1,ft,Ae)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,K.depth,ft,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,j,Y.width,Y.height,K.depth,0,Y.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,K.depth,ft,L,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,j,Y.width,Y.height,K.depth,0,ft,L,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{at&&ut&&e.texStorage2D(s.TEXTURE_2D,ie,j,pt[0].width,pt[0].height);for(let ot=0,Ht=pt.length;ot<Ht;ot++)Y=pt[ot],E.format!==yi?ft!==null?at?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,Y.width,Y.height,ft,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,j,Y.width,Y.height,0,Y.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?zt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,Y.width,Y.height,ft,L,Y.data):e.texImage2D(s.TEXTURE_2D,ot,j,Y.width,Y.height,0,ft,L,Y.data)}else if(E.isDataArrayTexture)if(at){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,j,K.width,K.height,K.depth),zt)if(E.layerUpdates.size>0){let ot=zh(K.width,K.height,E.format,E.type);for(let Ht of E.layerUpdates){let ee=K.data.subarray(Ht*ot/K.data.BYTES_PER_ELEMENT,(Ht+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ht,K.width,K.height,1,ft,L,ee)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,L,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ft,L,K.data);else if(E.isData3DTexture)at?(ut&&e.texStorage3D(s.TEXTURE_3D,ie,j,K.width,K.height,K.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,L,K.data)):e.texImage3D(s.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ft,L,K.data);else if(E.isFramebufferTexture){if(ut)if(at)e.texStorage2D(s.TEXTURE_2D,ie,j,K.width,K.height);else{let ot=K.width,Ht=K.height;for(let ee=0;ee<ie;ee++)e.texImage2D(s.TEXTURE_2D,ee,j,ot,Ht,0,ft,L,null),ot>>=1,Ht>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let ot=s.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),K.parentNode!==ot){ot.appendChild(K),u.add(E),ot.onpaint=Ht=>{let ee=Ht.changedElements;for(let bt of u)ee.includes(bt.image)&&(bt.needsUpdate=!0)},ot.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{let ee=s.RGBA,bt=s.RGBA,Ae=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ee,bt,Ae,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(at&&ut){let ot=$t(pt[0]);e.texStorage2D(s.TEXTURE_2D,ie,j,ot.width,ot.height)}for(let ot=0,Ht=pt.length;ot<Ht;ot++)Y=pt[ot],at?zt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,ft,L,Y):e.texImage2D(s.TEXTURE_2D,ot,j,ft,L,Y);E.generateMipmaps=!1}else if(at){if(ut){let ot=$t(K);e.texStorage2D(s.TEXTURE_2D,ie,j,ot.width,ot.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,L,K)}else e.texImage2D(s.TEXTURE_2D,0,j,ft,L,K);M(E)&&E.mipmapsAutoUpdate===!0&&v(rt),yt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function At(P,E,G){if(E.image.length!==6)return;let rt=ce(P,E),tt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let ht=i.get(tt);if(tt.version!==ht.__version||rt===!0){e.activeTexture(s.TEXTURE0+G);let yt=pe.getPrimaries(pe.workingColorSpace),Z=E.colorSpace===Tn?null:pe.getPrimaries(E.colorSpace),K=E.colorSpace===Tn||yt===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,j=[];for(let bt=0;bt<6;bt++)!ft&&!L?j[bt]=y(E.image[bt],!0,n.maxCubemapSize):j[bt]=L?E.image[bt].image:E.image[bt],j[bt]=Gt(E,j[bt]);let Y=j[0],pt=r.convert(E.format,E.colorSpace),at=r.convert(E.type),ut=S(E.internalFormat,pt,at,E.normalized,E.colorSpace),zt=E.isVideoTexture!==!0,ie=ht.__version===void 0||rt===!0,ot=tt.dataReady,Ht=w(E,Y);re(s.TEXTURE_CUBE_MAP,E);let ee;if(E.isDepthTexture){if(ut=_(E.format===En,E.type),ie)if(zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,Y.width,Y.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,Y.width,Y.height,0,pt,at,null)}else if(ft){zt&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,ut,Y.width,Y.height);for(let bt=0;bt<6;bt++){ee=j[bt].mipmaps;for(let Ae=0;Ae<ee.length;Ae++){let Qe=ee[Ae];E.format!==yi?pt!==null?zt?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ae,0,0,Qe.width,Qe.height,pt,Qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ae,ut,Qe.width,Qe.height,0,Qe.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ae,0,0,Qe.width,Qe.height,pt,at,Qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ae,ut,Qe.width,Qe.height,0,pt,at,Qe.data)}}}else{if(ee=E.mipmaps,zt&&ie){ee.length>0&&Ht++;let bt=$t(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,ut,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(L){zt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,j[bt].width,j[bt].height,pt,at,j[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,j[bt].width,j[bt].height,0,pt,at,j[bt].data);for(let Ae=0;Ae<ee.length;Ae++){let Pn=ee[Ae].image[bt].image;zt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ae+1,0,0,Pn.width,Pn.height,pt,at,Pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ae+1,ut,Pn.width,Pn.height,0,pt,at,Pn.data)}}else{zt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,pt,at,j[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,pt,at,j[bt]);for(let Ae=0;Ae<ee.length;Ae++){let Qe=ee[Ae];zt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ae+1,0,0,pt,at,Qe.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ae+1,ut,pt,at,Qe.image[bt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ht.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Mt(P,E,G,rt,tt,ht){let yt=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),K=S(G.internalFormat,yt,Z,G.normalized,G.colorSpace),ft=i.get(E),L=i.get(G);if(L.__renderTarget=E,!ft.__hasExternalTextures){let j=Math.max(1,E.width>>ht),Y=Math.max(1,E.height>>ht);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,K,j,Y,E.depth,0,yt,Z,null):e.texImage2D(tt,ht,K,j,Y,0,yt,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,tt,L.__webglTexture,0,Re(E)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,tt,L.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(P,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let rt=E.depthTexture,tt=rt&&rt.isDepthTexture?rt.type:null,ht=_(E.stencilBuffer,tt),yt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re(E),ht,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re(E),ht,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ht,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,P)}else{let rt=E.textures;for(let tt=0;tt<rt.length;tt++){let ht=rt[tt],yt=r.convert(ht.format,ht.colorSpace),Z=r.convert(ht.type),K=S(ht.internalFormat,yt,Z,ht.normalized,ht.colorSpace);xt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re(E),K,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re(E),K,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,K,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(P,E,G){let rt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let ht=rt?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||ht.width!==E.width||ht.height!==E.height)&&(ht.width=E.width,ht.height=E.height,E.depthTexture.needsUpdate=!0),rt?_t(E.depthTexture,0):mt(E.depthTexture,0);let yt=tt.__webglTexture,Z=Re(E),K=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ft=E.depthTexture.format===En?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===vn)xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,yt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,yt,0);else if(E.depthTexture.format===En)xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,yt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(P){let E=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",tt)};rt.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=rt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let rt=0;rt<6;rt++)Lt(E.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?Lt(E.__webglFramebuffer[0],P,0):Lt(E.__webglFramebuffer,P,0);else if(G){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=s.createRenderbuffer(),te(E.__webglDepthbuffer[rt],P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ht)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),te(E.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(P,E,G){let rt=i.get(P);E!==void 0&&Mt(rt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&he(P)}function Me(P){let E=P.texture,G=i.get(P),rt=i.get(E);P.addEventListener("dispose",U),R(P);let tt=P.textures,ht=P.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=E.version,o.memory.textures++),ht){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[Z][K]=s.createFramebuffer()}else G.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)G.__webglFramebuffer[Z]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(yt)for(let Z=0,K=tt.length;Z<K;Z++){let ft=i.get(tt[Z]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&xt(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){let K=tt[Z];G.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let ft=r.convert(K.format,K.colorSpace),L=r.convert(K.type),j=S(K.internalFormat,ft,L,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),Y=Re(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,j,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),te(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),re(s.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Mt(G.__webglFramebuffer[Z][K],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else Mt(G.__webglFramebuffer[Z],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(E)?v(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Z=0,K=tt.length;Z<K;Z++){let ft=tt[Z],L=i.get(ft),j=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,L.__webglTexture),re(j,ft),Mt(G.__webglFramebuffer,P,ft,s.COLOR_ATTACHMENT0+Z,j,0),M(ft)&&v(j)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,rt.__webglTexture),re(Z,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Mt(G.__webglFramebuffer[K],P,E,s.COLOR_ATTACHMENT0,Z,K);else Mt(G.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,Z,0);M(E)?v(Z):E.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&he(P)}function F(P){let E=P.textures;for(let G=0,rt=E.length;G<rt;G++){let tt=E[G];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let ht=b(P),yt=i.get(tt).__webglTexture;e.bindTexture(ht,yt),v(ht),e.unbindTexture()}}}let Ve=[];function le(P){if(P.samples>0){if(xt(P)===!1){let E=P.textures,G=P.width,rt=P.height,tt=s.COLOR_BUFFER_BIT,ht=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(P),Z=E.length>1;if(Z)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let L=i.get(E[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,G,rt,0,0,G,rt,tt,s.NEAREST),l===!0&&(Ve.length=0,Ve.push(s.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ve.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let L=i.get(E[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,L,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Re(P){return Math.min(n.maxSamples,P.samples)}function xt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ke(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Gt(P,E){let G=P.colorSpace,rt=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==vr&&G!==Tn&&(pe.getTransfer(G)===Te?(rt!==yi||tt!==bi)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",G)),E}function $t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=Q,this.getTextureUnits=it,this.setTextureUnits=Et,this.setTexture2D=mt,this.setTexture2DArray=Tt,this.setTexture3D=Ut,this.setTextureCube=_t,this.rebindTextures=ue,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=xt,this.dispose=O}function Cv(s,t){function e(i,n=Tn){let r,o=pe.getTransfer(n);if(i===bi)return s.UNSIGNED_BYTE;if(i===Va)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Wa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Sh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===wh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mh)return s.BYTE;if(i===bh)return s.SHORT;if(i===qs)return s.UNSIGNED_SHORT;if(i===Ga)return s.INT;if(i===Ki)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===Si)return s.HALF_FLOAT;if(i===Eh)return s.ALPHA;if(i===Th)return s.RGB;if(i===yi)return s.RGBA;if(i===vn)return s.DEPTH_COMPONENT;if(i===En)return s.DEPTH_STENCIL;if(i===Xa)return s.RED;if(i===qa)return s.RED_INTEGER;if(i===Vn)return s.RG;if(i===Ya)return s.RG_INTEGER;if(i===$a)return s.RGBA_INTEGER;if(i===jr||i===Qr||i===to||i===eo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Za||i===Ka||i===Ja||i===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qa||i===tl||i===el||i===il||i===nl||i===io||i===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qa||i===tl)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===il)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===io)return r.COMPRESSED_RG11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vl||i===_l||i===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vl)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Sl||i===no||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ui({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends en{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Jh,g={},y=e.getContextAttributes(),M=null,v=null,b=[],S=[],_=new st,w=null,R=null,A=new gi;A.viewport=new Se;let D=new gi;D.viewport=new Se;let U=[A,D],k=new za,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let mt=b[$];return mt===void 0&&(mt=new Os,b[$]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function($){let mt=b[$];return mt===void 0&&(mt=new Os,b[$]=mt),mt.getGripSpace()},this.getHand=function($){let mt=b[$];return mt===void 0&&(mt=new Os,b[$]=mt),mt.getHandSpace()};function W($){let mt=S.indexOf($.inputSource);if(mt===-1)return;let Tt=b[mt];Tt!==void 0&&(Tt.update($.inputSource,$.frame,c||o),Tt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",nt);for(let $=0;$<b.length;$++){let mt=S[$];mt!==null&&(S[$]=null,b[$].disconnect(mt))}I=null,O=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(M),d=null,f=null,u=null,n=null,v=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",B),n.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ut=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=y.stencil?En:vn,Ut=y.stencil?us:Ki);let Ft={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ge(f.textureWidth,f.textureHeight,{format:yi,type:bi,depthTexture:new Zi(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Tt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ge(d.framebufferWidth,d.framebufferHeight,{format:yi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Nt.setContext(n),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let mt=0;mt<$.removed.length;mt++){let Tt=$.removed[mt],Ut=S.indexOf(Tt);Ut>=0&&(S[Ut]=null,b[Ut].disconnect(Tt))}for(let mt=0;mt<$.added.length;mt++){let Tt=$.added[mt],Ut=S.indexOf(Tt);if(Ut===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=S.length){S.push(Tt),Ut=Ft;break}else if(S[Ft]===null){S[Ft]=Tt,Ut=Ft;break}if(Ut===-1)break}let _t=b[Ut];_t&&_t.connect(Tt)}}function X($,mt){mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let mt=$.near,Tt=$.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),k.near=D.near=A.near=mt,k.far=D.far=A.far=Tt,(I!==k.near||O!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,O=k.far),k.layers.mask=$.layers.mask|6,A.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let Ut=$.parent,_t=k.cameras;X(k,Ut);for(let Ft=0;Ft<_t.length;Ft++)X(_t[Ft],Ut);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),Q($,k,Ut)};function Q($,mt,Tt){Tt===null?$.matrix.copy(mt.matrixWorld):($.matrix.copy(Tt.matrixWorld),$.matrix.invert(),$.matrix.multiply(mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(mt.projectionMatrix),$.projectionMatrixInverse.copy(mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ha*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function($){return g[$]};let it=null;function Et($,mt){if(h=mt.getViewerPose(c||o),p=mt,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ut=!1;Tt.length!==k.cameras.length&&(k.cameras.length=0,Ut=!0);for(let Vt=0;Vt<Tt.length;Vt++){let re=Tt[Vt],ce=null;if(d!==null)ce=d.getViewport(re);else{let dt=u.getViewSubImage(f,re);ce=dt.viewport,Vt===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let et=U[Vt];et===void 0&&(et=new gi,et.layers.enable(Vt),et.viewport=new Se,U[Vt]=et),et.matrix.fromArray(re.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(re.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ce.x,ce.y,ce.width,ce.height),Vt===0&&(k.matrix.copy(et.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ut===!0&&k.cameras.push(et)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Vt=u.getDepthInformation(Tt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,n.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Vt=0;Vt<Tt.length;Vt++){let re=Tt[Vt].camera;if(re){let ce=g[re];ce||(ce=new Ir,g[re]=ce);let et=u.getCameraImage(re);ce.sourceTexture=et}}}}for(let Tt=0;Tt<b.length;Tt++){let Ut=S[Tt],_t=b[Tt];Ut!==null&&_t!==void 0&&_t.update(Ut,mt,c||o)}it&&it($,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Nt=new bf;Nt.setAnimationLoop(Et),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},Dv=new jt,Df=new Zt;Df.set(-1,0,0,0,1,0,0,0,1);function Lv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Nh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===oi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===oi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Df),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===oi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Nv(s,t,e,i){let n={},r={};function o(y,M){let v=M.program;i.uniformBlockBinding(y,v,n[y.id])}function a(y,M){let v=n[y.id];v===void 0&&(p(y),v=l(y),n[y.id]=v,y.addEventListener("dispose",m));let b=M.program;i.updateUBOMapping(y,b);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=s.createBuffer(),v=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=n[y.id],v=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,_=v.length;S<_;S++){let w=v[S];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],S,R,b);else h(w,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,v,b){if(f(y,M,v,b)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let R=0;R<_.length;R++){let A=_[R],D=x(A,!0);u(A,y.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function f(y,M,v,b){let S=y.value,_=M+"_"+v;if(Array.isArray(S)){b[_]===void 0&&(b[_]=[]);let w=b[_],R=!1;for(let A=0;A<S.length;A++)d(S[A],w,A)===!0&&(R=!0);return R}return d(S,b,_)}function d(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let b=M[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,b=16;for(let _=0,w=M.length;_<w;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,D=R.length;A<D;A++){let U=R[A],k=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(M[_])||Array.isArray(U.value),O=v;for(let B=0,nt=k.length;B<nt;B++){let X=k[B],Q=x(X,I),it=v%b,Et=it%Q.boundary,Nt=it+Et;v+=Et,Nt!==0&&b-Nt<Q.storage&&(v+=b-Nt),B===0&&(O=v),v+=Q.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((v-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let S=v%b;return S>0&&(v+=b-S),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:g}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),on=null;function Fv(){return on===null&&(on=new Mn(Uv,16,16,Vn,Si),on.name="DFG_LUT",on.minFilter=ni,on.magFilter=ni,on.wrapS=tn,on.wrapT=tn,on.generateMipmaps=!1,on.needsUpdate=!0),on}var Rl=class{constructor(t={}){let{canvas:e=Hd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,m=new Set([$a,Ya,qa]),g=new Set([bi,Ki,qs,us,Va,Wa]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,S=null,_=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,k=null,I=null,O=null;this._outputColorSpace=De;let W=0,B=0,nt=null,X=-1,Q=null,it=new Se,Et=new Se,Nt=null,$=new Ot(0),mt=0,Tt=e.width,Ut=e.height,_t=1,Ft=null,Ee=null,Vt=new Se(0,0,Tt,Ut),re=new Se(0,0,Tt,Ut),ce=!1,et=new sn,dt=new pa,ct=!1,At=!1,Mt=new jt,te=new C,Lt=new Se,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function Me(){return nt===null?_t:1}let F=i;function Ve(T,N){return e.getContext(T,N)}let le,Re,xt,ke,Gt,$t,P,E,G,rt,tt,ht,yt,Z,K,ft,L,j,Y,pt,at,ut,zt;try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let N="webgl2";if(F=Ve(N,T),F===null)throw Ve(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Yt("WebGLRenderer: "+T.message),T}function ie(){le=new Yx(F),le.init(),at=new Cv(F,le),Re=new Fx(F,le,t,at),xt=new Av(F,le),Re.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),k=F.createFramebuffer(),I=F.createFramebuffer(),O=F.createFramebuffer(),ke=new Kx(F),Gt=new fv,$t=new Rv(F,le,xt,Gt,Re,at,ke),P=new qx(A),E=new jm(F),ut=new Nx(F,E),G=new $x(F,E,ke,ut),rt=new jx(F,G,E,ut,ke),j=new Jx(F,Re,$t),K=new zx(Gt),tt=new dv(A,P,le,Re,ut,K),ht=new Lv(A,Gt),yt=new mv,Z=new Mv(le),L=new Lx(A,P,xt,rt,p,l),ft=new Tv(A,rt,Re),zt=new Nv(F,ke,Re,xt),Y=new Ux(F,le,ke),pt=new Zx(F,le,ke),ke.programs=tt.programs,A.capabilities=Re,A.extensions=le,A.properties=Gt,A.renderLists=yt,A.shadowMap=ft,A.state=xt,A.info=ke}x!==bi&&(R=new ty(x,e.width,e.height,a,n,r));let ot=new jh(A,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(T){T!==void 0&&(_t=T,this.setSize(Tt,Ut,!1))},this.getSize=function(T){return T.set(Tt,Ut)},this.setSize=function(T,N,q=!0){if(ot.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=T,Ut=N,e.width=Math.floor(T*_t),e.height=Math.floor(N*_t),q===!0&&(e.style.width=T+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Tt*_t,Ut*_t).floor()},this.setDrawingBufferSize=function(T,N,q){Tt=T,Ut=N,_t=q,e.width=Math.floor(T*q),e.height=Math.floor(N*q),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===bi){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,N,q,H){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,N,q,H),xt.viewport(it.copy(Vt).multiplyScalar(Me()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,N,q,H){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,N,q,H),xt.scissor(Et.copy(re).multiplyScalar(Me()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){xt.setScissorTest(ce=T)},this.setOpaqueSort=function(T){Ft=T},this.setTransparentSort=function(T){Ee=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,q=!0){let H=0;if(T){let V=!1;if(nt!==null){let vt=nt.texture.format;V=m.has(vt)}if(V){let vt=nt.texture.type,Rt=g.has(vt),gt=L.getClearColor(),wt=L.getClearAlpha(),It=gt.r,Qt=gt.g,de=gt.b;Rt?(y[0]=It,y[1]=Qt,y[2]=de,y[3]=wt,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=It,M[1]=Qt,M[2]=de,M[3]=wt,F.clearBufferiv(F.COLOR,0,M))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),L.dispose(),yt.dispose(),Z.dispose(),$t.dispose(),Gt.dispose(),P.dispose(),rt.dispose(),G.dispose(),ut.dispose(),zt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",vu),ot.removeEventListener("sessionend",_u),$n.stop()};function Ht(T){T.preventDefault(),Ih("WebGLRenderer: Context Lost."),D=!0}function ee(){Ih("WebGLRenderer: Context Restored."),D=!1;let T=ke.autoReset,N=ft.enabled,q=ft.autoUpdate,H=ft.needsUpdate,V=ft.type;ie(),ke.autoReset=T,ft.enabled=N,ft.autoUpdate=q,ft.needsUpdate=H,ft.type=V}function bt(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ae(T){let N=T.target;N.removeEventListener("dispose",Ae),Qe(N)}function Qe(T){Pn(T),Gt.remove(T)}function Pn(T){let N=Gt.get(T).programs;N!==void 0&&(N.forEach(function(q){tt.releaseProgram(q)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,q,H,V,vt){N===null&&(N=he);let Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=Dp(T,N,q,H,V);xt.setMaterial(H,Rt);let wt=q.index,It=1;if(H.wireframe===!0){if(wt=G.getWireframeAttribute(q),wt===void 0)return;It=2}let Qt=q.drawRange,de=q.attributes.position,Ct=Qt.start*It,fe=(Qt.start+Qt.count)*It;vt!==null&&(Ct=Math.max(Ct,vt.start*It),fe=Math.min(fe,(vt.start+vt.count)*It)),wt!==null?(Ct=Math.max(Ct,0),fe=Math.min(fe,wt.count)):de!=null&&(Ct=Math.max(Ct,0),fe=Math.min(fe,de.count));let We=fe-Ct;if(We<0||We===1/0)return;ut.setup(V,H,gt,q,wt);let Ie,Ce=Y;if(wt!==null&&(Ie=E.get(wt),Ce=pt,Ce.setIndex(Ie)),V.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*Me()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if(V.isLine){let ai=H.linewidth;ai===void 0&&(ai=1),xt.setLineWidth(ai*Me()),V.isLineSegments?Ce.setMode(F.LINES):V.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else V.isPoints?Ce.setMode(F.POINTS):V.isSprite&&Ce.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ai=V._multiDrawStarts,Pt=V._multiDrawCounts,mi=V._multiDrawCount,be=wt?E.get(wt).bytesPerElement:1,Zn=Gt.get(H).currentProgram.getUniforms();for(let li=0;li<mi;li++)Zn.setValue(F,"_gl_DrawID",li),Ce.render(ai[li]/be,Pt[li])}else if(V.isInstancedMesh)Ce.renderInstances(Ct,We,V.count);else if(q.isInstancedBufferGeometry){let ai=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,ai);Ce.renderInstances(Ct,We,Pt)}else Ce.render(Ct,We)};function yu(T,N,q,H){U!==null&&T.isNodeMaterial&&U.setObject(H,T),ct===!0&&K.setState(T,q,!1),T.transparent===!0&&T.side===Ze&&T.forceSinglePass===!1?(T.side=oi,T.needsUpdate=!0,lr(T,N,H),T.side=Gn,T.needsUpdate=!0,lr(T,N,H),T.side=Ze):lr(T,N,H)}this.compile=function(T,N,q=null){q===null&&(q=T),U!==null&&U.renderStart(T,N,q),S=Z.get(q),S.init(N),w.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),At=this.localClippingEnabled,ct=K.init(this.clippingPlanes,At),ct===!0&&K.setGlobalState(this.clippingPlanes,N),U!==null&&ft.render(S.state.shadowsArray,q,N);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let vt=V.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let gt=vt[Rt];yu(gt,q,N,V),H.add(gt)}else yu(vt,q,N,V),H.add(vt)}),S=w.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(T,N,q=null){let H=this.compile(T,N,q);return new Promise(V=>{function vt(){if(H.forEach(function(Rt){let wt=Gt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Rt)}),H.size===0){V(T);return}setTimeout(vt,10)}le.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let bc=null;function Pp(T){bc&&bc(T)}function vu(){$n.stop()}function _u(){$n.start()}let $n=new bf;$n.setAnimationLoop(Pp),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(T){bc=T,ot.setAnimationLoop(T),T===null?$n.stop():$n.start()},ot.addEventListener("sessionstart",vu),ot.addEventListener("sessionend",_u),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(T,N);let q=ot.enabled===!0&&ot.isPresenting===!0,H=R!==null&&(nt===null||q)&&R.begin(A,nt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,nt),S=Z.get(T,w.length),S.init(N),S.state.textureUnits=$t.getTextureUnits(),w.push(S),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):et.setFromProjectionMatrix(Mt,Ni,N.reversedDepth),At=this.localClippingEnabled,ct=K.init(this.clippingPlanes,At),b=yt.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&Sc(Rt,N,-1/0,A.sortObjects)}Sc(T,N,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(Ft,Ee),ue=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ue&&L.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&K.beginShadows();let V=S.state.shadowsArray;if(ft.render(V,T,N),ct===!0&&K.endShadows(),(H&&R.hasRenderPass())===!1){let Rt=b.opaque,gt=b.transmissive;if(S.setupLights(),N.isArrayCamera){let wt=N.cameras;if(gt.length>0)for(let It=0,Qt=wt.length;It<Qt;It++){let de=wt[It];bu(Rt,gt,T,de)}ue&&L.render(T);for(let It=0,Qt=wt.length;It<Qt;It++){let de=wt[It];Mu(b,T,de,de.viewport)}}else gt.length>0&&bu(Rt,gt,T,N),ue&&L.render(T),Mu(b,T,N)}nt!==null&&B===0&&($t.updateMultisampleRenderTarget(nt),$t.updateRenderTargetMipmap(nt)),H&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),ut.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],$t.setTextureUnits(S.state.textureUnits),ct===!0&&K.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,U!==null&&U.renderEnd()};function Sc(T,N,q,H){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Rt=N.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(Rt)){H&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let gt=rt.update(T),wt=T.material;wt.visible&&b.push(T,gt,wt,q,Lt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Rt=N.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(Rt)){let gt=rt.update(T),wt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Lt.copy(gt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(wt)){let It=gt.groups;for(let Qt=0,de=It.length;Qt<de;Qt++){let Ct=It[Qt],fe=wt[Ct.materialIndex];fe&&fe.visible&&b.push(T,gt,fe,q,Lt.z,Ct,N)}}else wt.visible&&b.push(T,gt,wt,q,Lt.z,null,N)}}}let vt=T.children;for(let Rt=0,gt=vt.length;Rt<gt;Rt++)Sc(vt[Rt],N,q,H)}function Mu(T,N,q,H){let{opaque:V,transmissive:vt,transparent:Rt}=T;S.setupLightsView(q),ct===!0&&K.setGlobalState(A.clippingPlanes,q),H&&xt.viewport(it.copy(H)),V.length>0&&To(V,N,q),vt.length>0&&To(vt,N,q),Rt.length>0&&To(Rt,N,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function bu(T,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ct=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Ge(1,1,{generateMipmaps:!0,type:Ct?Si:bi,minFilter:Mi,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let vt=S.state.transmissionRenderTarget[H.id],Rt=H.viewport||it;vt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),wt=A.getActiveCubeFace(),It=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor($),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),ue&&L.render(q);let Qt=A.toneMapping;A.toneMapping=zi;let de=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),ct===!0&&K.setGlobalState(A.clippingPlanes,H),To(T,q,H),$t.updateMultisampleRenderTarget(vt),$t.updateRenderTargetMipmap(vt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let fe=0,We=N.length;fe<We;fe++){let Ie=N[fe],{object:Ce,geometry:ai,material:Pt,group:mi}=Ie;if(Pt.side===Ze&&Ce.layers.test(H.layers)){let be=Pt.side;Pt.side=oi,Pt.needsUpdate=!0,Su(Ce,q,H,ai,Pt,mi),Pt.side=be,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&($t.updateMultisampleRenderTarget(vt),$t.updateRenderTargetMipmap(vt))}A.setRenderTarget(gt,wt,It),A.setClearColor($,mt),de!==void 0&&(H.viewport=de),A.toneMapping=Qt}function To(T,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,vt=T.length;V<vt;V++){let Rt=T[V],{object:gt,geometry:wt,group:It}=Rt,Qt=Rt.material;Qt.allowOverride===!0&&H!==null&&(Qt=H),gt.layers.test(q.layers)&&Su(gt,N,q,wt,Qt,It)}}function Su(T,N,q,H,V,vt){U!==null&&V.isNodeMaterial&&U.setObject(T,V),T.onBeforeRender(A,N,q,H,V,vt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,N,q,H,T,vt),V.transparent===!0&&V.side===Ze&&V.forceSinglePass===!1?(V.side=oi,V.needsUpdate=!0,A.renderBufferDirect(q,N,H,V,T,vt),V.side=Gn,V.needsUpdate=!0,A.renderBufferDirect(q,N,H,V,T,vt),V.side=Ze):A.renderBufferDirect(q,N,H,V,T,vt),T.onAfterRender(A,N,q,H,V,vt)}function wu(T){let N=0;for(let q of T)q.texture!==null&&N++;return N}function lr(T,N,q){N.isScene!==!0&&(N=he);let H=Gt.get(T),V=S.state.lights,vt=S.state.shadowsArray,Rt=V.state.version,gt=tt.getParameters(T,V.state,vt,N,q,S.state.lightProbeGridArray),wt=tt.getProgramCacheKey(gt),It=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=P.get(T.envMap||H.environment,Qt),H.envMapRotation=H.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",Ae),It=new Map,H.programs=It,H.programVariants=new Map);let de=It.get(wt);if(de!==void 0){if(H.currentProgram===de&&H.lightsStateVersion===Rt)return Tu(T,gt),de}else gt.uniforms=tt.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,q,gt),T.onBeforeCompile(gt,A),de=tt.acquireProgram(gt,wt),It.set(wt,de),H.uniforms=gt.uniforms;let Ct=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=K.uniform),Tu(T,gt),H.needsLights=Np(T),H.lightsStateVersion=Rt,H.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=wu(S.state.lightProbeGridArray),H.currentProgram=de,H.uniformsList=null,de}function Ip(T,N,q,H,V){let vt=Gt.get(T),Rt=vt.currentProgram.id+","+H+","+V,gt=vt.programVariants.get(Rt);return gt===void 0?(gt=lr(T,N,q),vt.programVariants.set(Rt,gt)):(vt.currentProgram=gt,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=V),gt}function Eu(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=$s.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Tu(T,N){let q=Gt.get(T);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Dp(T,N,q,H,V){N.isScene!==!0&&(N=he),$t.resetTextureUnits();let vt=N.fog,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,gt=nt===null?A.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:pe.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=P.get(H.envMap||Rt,wt),Qt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,de=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!q.morphAttributes.position,fe=!!q.morphAttributes.normal,We=!!q.morphAttributes.color,Ie=zi;H.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ie=A.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ai=Ce!==void 0?Ce.length:0,Pt=Gt.get(H),mi=S.state.lights;if(ct===!0&&(At===!0||T!==Q)){let ze=T===Q&&H.id===X;K.setState(H,T,ze)}let be=!1,Zn=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==mi.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==It||H.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==Qt||Pt.vertexTangents!==de||Pt.morphTargets!==Ct||Pt.morphNormals!==fe||Pt.morphColors!==We||Pt.morphTargetsCount!==ai||Pt.numLightProbeGrids!==wu(S.state.lightProbeGridArray)?be=!0:(Pt.outputColorSpace!==gt||Pt.toneMapping!==Ie)&&(Zn=!0):(be=!0,Pt.__version=H.version);let li=Pt.currentProgram;(be===!0||Zn===!0)&&(li=Zn===!0?Ip(H,N,V,gt,Ie):lr(H,N,V),U&&H.isNodeMaterial&&U.onUpdateProgram(H,li,Pt));let Ao=!1,In=!1,Kn=!1,ve=li.getUniforms(),ii=Pt.uniforms;if(xt.useProgram(li.program)&&(Ao=!0,In=!0,Kn=!0),H.id!==X&&(X=H.id,In=!0),Ao||Q!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(F,"projectionMatrix",T.projectionMatrix),ve.setValue(F,"viewMatrix",T.matrixWorldInverse);let ti=ve.map.cameraPosition;ti!==void 0&&ti.setValue(F,te.setFromMatrixPosition(T.matrixWorld)),Re.logarithmicDepthBuffer&&ve.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,In=!0,Kn=!0)}if(Pt.needsLights&&(mi.state.sunShadowMap.length>0&&ve.setValue(F,"sunShadowMap",mi.state.sunShadowMap,$t),mi.state.directionalShadowMap.length>0&&ve.setValue(F,"directionalShadowMap",mi.state.directionalShadowMap,$t),mi.state.spotShadowMap.length>0&&ve.setValue(F,"spotShadowMap",mi.state.spotShadowMap,$t),mi.state.pointShadowMap.length>0&&ve.setValue(F,"pointShadowMap",mi.state.pointShadowMap,$t)),V.isSkinnedMesh){ve.setOptional(F,V,"bindMatrix"),ve.setOptional(F,V,"bindMatrixInverse");let ze=V.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ve.setValue(F,"boneTexture",ze.boneTexture,$t))}V.isBatchedMesh&&(ve.setOptional(F,V,"batchingTexture"),ve.setValue(F,"batchingTexture",V._matricesTexture,$t),ve.setOptional(F,V,"batchingIdTexture"),ve.setValue(F,"batchingIdTexture",V._indirectTexture,$t),ve.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ve.setValue(F,"batchingColorTexture",V._colorsTexture,$t));let Wi=q.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&j.update(V,q,li),(In||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,ve.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(ii.envMapIntensity.value=N.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=Fv()),In){if(ve.setValue(F,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&Lp(ii,Kn),vt&&H.fog===!0&&ht.refreshFogUniforms(ii,vt),ht.refreshMaterialUniforms(ii,H,_t,Ut,S.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let ze=v,ti=0;for(let dn of S.state.lightProbeGridArray)dn.texture!==null&&(ze.textures[ti]=dn.texture,ze.min[ti]=dn.boundingBox.min,ze.max[ti]=dn.boundingBox.max,ze.resolution[ti]=dn.resolution,ti++);for(let dn in ze)ze[dn].length=ti;ii.probesSH.value=ze.textures,ii.probesMin.value=ze.min,ii.probesMax.value=ze.max,ii.probesResolution.value=ze.resolution}$s.upload(F,Eu(Pt),ii,$t)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($s.upload(F,Eu(Pt),ii,$t),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(F,"center",V.center),ve.setValue(F,"modelViewMatrix",V.modelViewMatrix),ve.setValue(F,"normalMatrix",V.normalMatrix),ve.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let ze=H.uniformsGroups;for(let ti=0,dn=ze.length;ti<dn;ti++){let Ru=ze[ti];zt.update(Ru,li),zt.bind(Ru,li)}}return li}function Lp(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Np(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(T,N,q){let H=Gt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=N,Gt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let q=Gt.get(T);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,q=0){nt=T,W=N,B=q;let H=null,V=!1,vt=!1;if(T){let gt=Gt.get(T);if(gt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,gt.__webglFramebuffer),it.copy(T.viewport),Et.copy(T.scissor),Nt=T.scissorTest,xt.viewport(it),xt.scissor(Et),xt.setScissorTest(Nt),X=-1;return}else if(gt.__webglFramebuffer===void 0)$t.setupRenderTarget(T);else if(gt.__hasExternalTextures)$t.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(gt.__boundDepthTexture!==Qt){if(Qt!==null&&Gt.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);let It=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[N])?H=It[N][q]:H=It[N],V=!0):T.samples>0&&$t.useMultisampledRTT(T)===!1?H=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[q]:H=It,it.copy(T.viewport),Et.copy(T.scissor),Nt=T.scissorTest}else it.copy(Vt).multiplyScalar(_t).floor(),Et.copy(re).multiplyScalar(_t).floor(),Nt=ce;if(q!==0&&(H=k),xt.bindFramebuffer(F.FRAMEBUFFER,H)&&xt.drawBuffers(T,H),xt.viewport(it),xt.scissor(Et),xt.setScissorTest(Nt),V){let gt=Gt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,q)}else if(vt){let gt=N;for(let wt=0;wt<T.textures.length;wt++){let It=Gt.get(T.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,It.__webglTexture,q,gt)}}else if(T!==null&&q!==0){let gt=Gt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,q)}X=-1};function Au(T){let N=Gt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Re.textureFormatReadable(T.format),N.__typeReadable=Re.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,q,H,V,vt,Rt,gt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){xt.bindFramebuffer(F.FRAMEBUFFER,wt);try{let It=T.textures[gt],Qt=It.format,de=It.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let Ct=Au(It);if(Ct.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-H&&q>=0&&q<=T.height-V&&F.readPixels(N,q,H,V,at.convert(Qt),at.convert(de),vt)}finally{let It=nt!==null?Gt.get(nt).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,N,q,H,V,vt,Rt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(N>=0&&N<=T.width-H&&q>=0&&q<=T.height-V){xt.bindFramebuffer(F.FRAMEBUFFER,wt);let It=T.textures[gt],Qt=It.format,de=It.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let Ct=Au(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,fe),F.bufferData(F.PIXEL_PACK_BUFFER,vt.byteLength,F.STREAM_READ),F.readPixels(N,q,H,V,at.convert(Qt),at.convert(de),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let We=nt!==null?Gt.get(nt).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,We);let Ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Vd(F,Ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,fe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,vt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(fe),F.deleteSync(Ie),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,q=0){let H=Math.pow(2,-q),V=Math.floor(T.image.width*H),vt=Math.floor(T.image.height*H),Rt=N!==null?N.x:0,gt=N!==null?N.y:0;$t.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Rt,gt,V,vt),xt.unbindTexture()},this.copyTextureToTexture=function(T,N,q=null,H=null,V=0,vt=0){let Rt,gt,wt,It,Qt,de,Ct,fe,We,Ie=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(q!==null)Rt=q.max.x-q.min.x,gt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,Qt=q.min.y,de=q.isBox3?q.min.z:0;else{let ve=Math.pow(2,-V);Rt=Math.floor(Ie.width*ve),gt=Math.floor(Ie.height*ve),T.isDataArrayTexture?wt=Ie.depth:T.isData3DTexture?wt=Math.floor(Ie.depth*ve):wt=1,It=0,Qt=0,de=0}H!==null?(Ct=H.x,fe=H.y,We=H.z):(Ct=0,fe=0,We=0);let Ce=at.convert(N.format),ai=at.convert(N.type),Pt;N.isData3DTexture?($t.setTexture3D(N,0),Pt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),Pt=F.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),Pt=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let mi=xt.getParameter(F.UNPACK_ROW_LENGTH),be=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),Zn=xt.getParameter(F.UNPACK_SKIP_PIXELS),li=xt.getParameter(F.UNPACK_SKIP_ROWS),Ao=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,Ie.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),xt.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,de);let In=T.isDataArrayTexture||T.isData3DTexture,Kn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ve=Gt.get(T),ii=Gt.get(N),Wi=Gt.get(ve.__renderTarget),ze=Gt.get(ii.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Wi.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ti=0;ti<wt;ti++)In&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,V,de+ti),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(N).__webglTexture,vt,We+ti)),F.blitFramebuffer(It,Qt,It+Rt,Qt+gt,Ct,fe,Ct+Rt,fe+gt,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Gt.has(T)){let ve=Gt.get(T),ii=Gt.get(N);xt.bindFramebuffer(F.READ_FRAMEBUFFER,I),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let Wi=0;Wi<wt;Wi++)In?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.__webglTexture,V,de+Wi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,V),Kn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ii.__webglTexture,vt,We+Wi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ii.__webglTexture,vt),V!==0?F.blitFramebuffer(It,Qt,It+Rt,Qt+gt,Ct,fe,Ct+Rt,fe+gt,F.COLOR_BUFFER_BIT,F.NEAREST):Kn?F.copyTexSubImage3D(Pt,vt,Ct,fe,We+Wi,It,Qt,Rt,gt):F.copyTexSubImage2D(Pt,vt,Ct,fe,It,Qt,Rt,gt);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Kn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Pt,vt,Ct,fe,We,Rt,gt,wt,Ce,ai,Ie.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Pt,vt,Ct,fe,We,Rt,gt,wt,Ce,Ie.data):F.texSubImage3D(Pt,vt,Ct,fe,We,Rt,gt,wt,Ce,ai,Ie):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,vt,Ct,fe,Rt,gt,Ce,ai,Ie.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,vt,Ct,fe,Ie.width,Ie.height,Ce,Ie.data):F.texSubImage2D(F.TEXTURE_2D,vt,Ct,fe,Rt,gt,Ce,ai,Ie);xt.pixelStorei(F.UNPACK_ROW_LENGTH,mi),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Zn),xt.pixelStorei(F.UNPACK_SKIP_ROWS,li),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ao),vt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Pt),xt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&$t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$t.setTextureCube(T,0):T.isData3DTexture?$t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$t.setTexture2DArray(T,0):$t.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){W=0,B=0,nt=null,xt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var zv={KeyW:["move","y",1],KeyS:["move","y",-1],KeyA:["move","x",-1],KeyD:["move","x",1],ArrowUp:["tool","y",1],ArrowDown:["tool","y",-1],ArrowLeft:["tool","x",-1],ArrowRight:["tool","x",1],KeyI:["tool","y",1],KeyK:["tool","y",-1],KeyJ:["tool","x",-1],KeyL:["tool","x",1],KeyQ:["aux","x",-1],KeyE:["aux","x",1]},Lf={Space:"action",KeyF:"interact",Enter:"interact",Tab:"mode",KeyG:"mode",KeyC:"camera",KeyV:"camera",KeyH:"horn",ShiftLeft:"run",ShiftRight:"run",KeyP:"pause",Escape:"pause",KeyM:"map",F1:"help",Slash:"help",KeyR:"reset",KeyB:"beacon",Digit1:"v1",Digit2:"v2",Digit3:"v3",Digit4:"v4",Digit5:"v5",KeyO:"shop"},Ov=new Set(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F1","Slash"]),Il=class{constructor(t){this.dom=t,this.keys=new Set,this.axes={move:{x:0,y:0},tool:{x:0,y:0},aux:{x:0,y:0}},this.touchAxes={move:{x:0,y:0},tool:{x:0,y:0},aux:{x:0,y:0}},this.touchButtons=new Set,this.held=new Set,this.pressedSet=new Set,this.mouse={dx:0,dy:0,wheel:0,dragging:!1,lastMove:0},this.lastDevice="keyboard",this.enabled=!0,this.layoutMap=null,this.gamepadPrev={},this._bind(),navigator.keyboard&&navigator.keyboard.getLayoutMap&&navigator.keyboard.getLayoutMap().then(e=>this.layoutMap=e).catch(()=>{})}_bind(){window.addEventListener("keydown",o=>{if(Ov.has(o.code)&&o.preventDefault(),!(o.target&&(o.target.tagName==="INPUT"||o.target.tagName==="SELECT"))){if(this.lastDevice="keyboard",!this.keys.has(o.code)){let a=Lf[o.code];a&&this.pressedSet.add(a)}this.keys.add(o.code)}}),window.addEventListener("keyup",o=>{this.keys.delete(o.code)}),window.addEventListener("blur",()=>this.keys.clear());let t=this.dom,e=!1,i=0,n=0;t.addEventListener("pointerdown",o=>{if(o.pointerType!=="touch"){e=!0,i=o.clientX,n=o.clientY,this.mouse.dragging=!0,this.lastDevice="keyboard";try{t.setPointerCapture(o.pointerId)}catch{}}}),t.addEventListener("pointermove",o=>{o.pointerType==="touch"||!e||(this.mouse.dx+=o.clientX-i,this.mouse.dy+=o.clientY-n,i=o.clientX,n=o.clientY,this.mouse.lastMove=performance.now())});let r=o=>{o.pointerType!=="touch"&&(e=!1,this.mouse.dragging=!1)};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),window.addEventListener("wheel",o=>{o.preventDefault(),this.mouse.wheel+=Math.sign(o.deltaY)*Math.min(3,Math.abs(o.deltaY)/60+.5)},{passive:!1}),t.addEventListener("contextmenu",o=>o.preventDefault())}setTouchAxis(t,e,i){this.touchAxes[t].x=e,this.touchAxes[t].y=i,this.lastDevice="touch"}touchPress(t){this.pressedSet.add(t),this.touchButtons.add(t),this.lastDevice="touch"}touchRelease(t){this.touchButtons.delete(t)}touchLook(t,e){this.mouse.dx+=t,this.mouse.dy+=e,this.mouse.lastMove=performance.now()}touchZoom(t){this.mouse.wheel+=t}update(){let t=this.axes;for(let e in t)t[e].x=0,t[e].y=0;if(this.held.clear(),!this.enabled){this.pressedSet.clear();return}for(let e of this.keys){let i=zv[e];i&&(t[i[0]][i[1]]+=i[2]);let n=Lf[e];n&&this.held.add(n)}for(let e in t)t[e].x=Math.max(-1,Math.min(1,t[e].x+this.touchAxes[e].x)),t[e].y=Math.max(-1,Math.min(1,t[e].y+this.touchAxes[e].y));for(let e of this.touchButtons)this.held.add(e);this._pollGamepad()}_pollGamepad(){let t=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let d of t)if(d&&d.connected){e=d;break}if(!e)return;let i=d=>Math.abs(d)<.15?0:(d-Math.sign(d)*.15)/.85,n=i(e.axes[0]||0),r=i(e.axes[1]||0),o=i(e.axes[2]||0),a=i(e.axes[3]||0),l=this.axes;(n||r||o||a)&&(this.lastDevice="gamepad"),l.move.x=co(l.move.x+n),l.move.y=co(l.move.y-r),l.tool.x=co(l.tool.x+o),l.tool.y=co(l.tool.y-a);let c=d=>!!(e.buttons[d]&&e.buttons[d].pressed),h={0:"action",3:"interact",2:"mode",1:"camera",9:"pause",8:"map",10:"run",11:"horn"};for(let d in h){let p=c(+d);p&&(this.held.add(h[d]),this.gamepadPrev[d]||(this.pressedSet.add(h[d]),this.lastDevice="gamepad")),this.gamepadPrev[d]=p}c(4)&&(l.aux.x-=1),c(5)&&(l.aux.x+=1);let u=e.buttons[7]?e.buttons[7].value:0,f=e.buttons[6]?e.buttons[6].value:0;(u>.05||f>.05)&&(l.move.y=co(l.move.y+u-f)),c(12)&&(l.tool.y=1),c(13)&&(l.tool.y=-1),c(14)&&(l.tool.x=-1),c(15)&&(l.tool.x=1)}axis(t){return this.axes[t]}down(t){return this.held.has(t)}pressed(t){return this.pressedSet.has(t)}consume(t){let e=this.pressedSet.has(t);return this.pressedSet.delete(t),e}takeMouse(){let t={dx:this.mouse.dx,dy:this.mouse.dy,wheel:this.mouse.wheel};return this.mouse.dx=0,this.mouse.dy=0,this.mouse.wheel=0,t}endFrame(){this.pressedSet.clear()}keyLabel(t){let e={Space:"Space",Tab:"Tab",ShiftLeft:"Shift",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Escape:"Esc",Enter:"Enter"};return e[t]?e[t]:this.layoutMap&&this.layoutMap.get(t)?this.layoutMap.get(t).toUpperCase():t.startsWith("Key")?t.slice(3):t.startsWith("Digit")?t.slice(5):t}};function co(s){return s<-1?-1:s>1?1:s}var Qh=Math.PI*2,b1=Math.PI/180,J=(s,t,e)=>s<t?t:s>e?e:s,fs=(s,t,e)=>s+(t-s)*e,kv=(s,t,e)=>J((e-s)/(t-s),0,1),ps=(s,t,e)=>{let i=kv(s,t,e);return i*i*(3-2*i)},ye=(s,t,e,i)=>fs(s,t,1-Math.exp(-e*i));function _e(s,t,e){return s<t?Math.min(s+e,t):Math.max(s-e,t)}function ho(s){return s=(s+Math.PI)%Qh,s<0&&(s+=Qh),s-Math.PI}function An(s,t){return ho(t-s)}function Js(s,t,e,i){return s+An(s,t)*(1-Math.exp(-e*i))}function Pe(s){let t=s>>>0;return function(){t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}var Dl=class{constructor(t=1){let e=Pe(t),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1)),o=i[n];i[n]=i[r],i[r]=o}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255];this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let n=0;n<256;n++){let r=e()*Qh;this.gx[n]=Math.cos(r),this.gy[n]=Math.sin(r)}}noise(t,e){let i=Math.floor(t),n=Math.floor(e),r=t-i,o=e-n,a=i&255,l=n&255,c=this.perm,h=this.gx,u=this.gy,f=c[a+c[l]],d=c[a+c[l+1]],p=c[a+1+c[l]],x=c[a+1+c[l+1]],m=h[f]*r+u[f]*o,g=h[p]*(r-1)+u[p]*o,y=h[d]*r+u[d]*(o-1),M=h[x]*(r-1)+u[x]*(o-1),v=r*r*r*(r*(r*6-15)+10),b=o*o*o*(o*(o*6-15)+10),S=m+(g-m)*v,_=y+(M-y)*v;return(S+(_-S)*b)*1.41}fbm(t,e,i=4,n=2,r=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<i;h++)l+=o*this.noise(t*a,e*a),c+=o,o*=r,a*=n;return l/c}tile(t,e,i,n=4){let r=1,o=0,a=0,l=1;for(let c=0;c<n;c++){let h=i*l,u=t*l,f=e*l,d=this.noise(u,f),p=this.noise(u-h,f),x=this.noise(u,f-h),m=this.noise(u-h,f-h),g=u/h,y=f/h,M=d*(1-g)*(1-y)+p*g*(1-y)+x*(1-g)*y+m*g*y;o+=M*r,a+=r,r*=.5,l*=2}return o/a}};function ln(s){return"$"+Math.round(s).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}var Ll=class{constructor(t,e){this.camera=t,this.terrain=e,this.yaw=0,this.pitch=.42,this.dist=10,this.distTarget=10,this.target=new C,this.smoothTarget=new C,this.mode="orbit",this.lastLook=0,this.cabYaw=0,this.cabPitch=-.08,this.shake=0,this._v=new C,this._q=new He,this.first=!0,this.minDist=3,this.maxDist=40}snap(){this.first=!0}update(t,e,i,n){if((e.dx||e.dy)&&(this.lastLook=n),this.mode==="orbit"){if(this.yaw-=e.dx*.0055,this.pitch=J(this.pitch+e.dy*.0055,-.15,1.35),e.wheel&&(this.distTarget=J(this.distTarget*Math.pow(1.12,e.wheel),this.minDist,this.maxDist)),i.follow&&(Math.abs(i.speed)>1.2||i.followAlways)&&n-this.lastLook>1800){let d=i.heading+Math.PI+(i.speed<-.5?Math.PI:0);this.yaw=Js(this.yaw,d,i.followAlways?1.1:1.6,t)}this.target.copy(i.pos),this.target.y+=i.height||1.6,this.first?(this.smoothTarget.copy(this.target),this.dist=this.distTarget):(this.smoothTarget.x=ye(this.smoothTarget.x,this.target.x,10,t),this.smoothTarget.y=ye(this.smoothTarget.y,this.target.y,6,t),this.smoothTarget.z=ye(this.smoothTarget.z,this.target.z,10,t)),this.dist=ye(this.dist,this.distTarget,6,t);let o=Math.cos(this.pitch),a=Math.sin(this.pitch),l=this.dist,c=this._v.set(Math.sin(this.yaw)*o,a,Math.cos(this.yaw)*o),h=this.terrain;for(let d=.25;d<=1;d+=.125){let p=this.smoothTarget.x+c.x*l*d,x=this.smoothTarget.z+c.z*l*d,m=this.smoothTarget.y+c.y*l*d,g=h.heightAt(p,x)+.45;if(m<g){l=Math.max(this.minDist*.6,l*d-.3);break}}let u=this.camera;u.position.set(this.smoothTarget.x+c.x*l,this.smoothTarget.y+c.y*l,this.smoothTarget.z+c.z*l);let f=h.heightAt(u.position.x,u.position.z)+.5;u.position.y<f&&(u.position.y=f),u.up.set(0,1,0),u.lookAt(this.smoothTarget)}else if(this.mode==="cab"&&i.cab){this.cabYaw=J(this.cabYaw-e.dx*.0055,-2.2,2.2),this.cabPitch=J(this.cabPitch-e.dy*.0055,-1,.7),n-this.lastLook>2500&&(this.cabYaw=ye(this.cabYaw,i.cabYawHint||0,1.2,t),this.cabPitch=ye(this.cabPitch,i.cabPitchHint??-.08,1.2,t));let o=this.camera;o.position.copy(i.cab.pos),this._q.setFromEuler(new Ri(this.cabPitch,this.cabYaw+Math.PI,0,"YXZ")),o.quaternion.copy(i.cab.quat).multiply(this._q)}else if(this.mode==="hook"&&i.hook){let o=this.camera;o.position.copy(i.hook.from),o.up.set(Math.sin(i.heading),0,Math.cos(i.heading)),o.lookAt(i.hook.at)}if(this.shake>0){this.shake=Math.max(0,this.shake-t*2.5);let o=this.shake*.08;this.camera.position.x+=(Math.random()-.5)*o,this.camera.position.y+=(Math.random()-.5)*o}this.first=!1}setOrbitBehind(t,e=null){this.yaw=ho(t+Math.PI),e&&(this.distTarget=this.dist=e)}};var Nf="assets/audio/",cn={dig:["dig_0","dig_1","dig_2","dig_3"],dirtThud:["dirt_drop_0","dirt_drop_1"],rockslide:["rockslide_0","rockslide_1","rockslide_2"],chain:["chain_0","chain_1"],panelDown:["panel_down","panel_down_1"],step_grass:["step_grass_0","step_grass_1","step_grass_2","step_grass_3"],step_concrete:["step_concrete_0","step_concrete_1","step_concrete_2","step_concrete_3"],step_dirt:["step_dirt_0","step_dirt_1","step_dirt_2","step_dirt_3"]},Bv={engineStart:"engine_start",engineStop:"engine_stop",bump:"bump",clunk:"clunk",bucketThud:"bucket_thud",lever:"lever",outrigger:"hydraulic_hit",placed:"placed",perfect:"perfect",stageDone:"stage_done",cash:"cash",cashBig:"cash_big",fanfare:"fanfare",confetti:"confetti",uiClick:"ui_click",uiOpen:"ui_open",uiClose:"ui_close",uiError:"ui_error",uiTick:"ui_tick",uiConfirm:"ui_confirm",horn:"horn",airBrake:"air_brake",door:"door"},Uf=["engine_idle","engine_load","tracks","machine_work","hydraulic","tip_hydraulic","dirt_pour","mixer_drum","concrete_pour","winch"],Hv=[...Uf,"engine_start","engine_stop","bump","clunk","bucket_thud","lever","ui_click","ui_open","ui_close","ui_error","ui_tick","ui_confirm","cash","door",...cn.dig,...cn.dirtThud,...cn.step_grass,...cn.step_dirt,...cn.step_concrete],Gv=["air_brake","horn","hydraulic_hit","placed","perfect","stage_done","cash_big","fanfare","confetti",...cn.rockslide,...cn.chain,...cn.panelDown,"amb_birds","amb_site"],tu=["music_construction","music_funshine","music_keep_moving"],Nl=class{constructor(){this.ctx=null,this.buffers={},this.pending={},this.settings={master:.85,sfx:1,music:.45},this.sdkMuted=!1,this.adMuted=!1,this.voices=new Map,this._f=new C,this._u=new C,this.lastStep=0,this.musicIndex=Math.floor(Math.random()*tu.length)}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t({latencyHint:"interactive"});let e=this.ctx;this.master=e.createGain(),this.master.connect(e.destination);let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=3,i.connect(this.master),this.sfx=e.createGain(),this.sfx.connect(i),this.ui=e.createGain(),this.ui.connect(this.master),this.amb=e.createGain(),this.amb.gain.value=.9,this.amb.connect(this.sfx),this.musicBus=e.createGain(),this.musicBus.connect(this.master),this.applyVolumes(),this.loadAll(Hv).then(()=>this.loadAll(Gv)).then(()=>this.startAmbience())}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.musicStarted&&this.settings.music>0&&this.startMusic()}get ready(){return!!this.ctx}applyVolumes(){if(!this.ctx)return;let t=this.sdkMuted||this.adMuted,e=this.ctx.currentTime;this.master.gain.setTargetAtTime(t?0:this.settings.master,e,.05),this.sfx.gain.setTargetAtTime(this.settings.sfx,e,.05),this.ui.gain.setTargetAtTime(this.settings.sfx*.8,e,.05),this.musicBus.gain.setTargetAtTime(this.settings.music*.5,e,.2),this.musicEl&&(t||this.settings.music<=0?this.musicEl.pause():this.musicStarted&&this.musicEl.play().catch(()=>{}))}async loadAll(t){await Promise.all(t.map(e=>this.loadBuffer(e)))}loadBuffer(t){if(this.buffers[t])return Promise.resolve(this.buffers[t]);if(this.pending[t])return this.pending[t];let e=Uf.includes(t)?".wav":".mp3",i=fetch(Nf+t+e).then(n=>n.ok?n.arrayBuffer():Promise.reject(new Error(t))).then(n=>new Promise((r,o)=>this.ctx.decodeAudioData(n,r,o))).then(n=>(this.buffers[t]=n,e===".mp3"&&(n._trim=Vv(n)),n)).catch(()=>null);return this.pending[t]=i,i}resolve(t){if(cn[t]){let e=cn[t];return e[Math.floor(Math.random()*e.length)]}return Bv[t]||t}panner(t){let e=this.ctx.createPanner();return e.panningModel="equalpower",e.distanceModel="inverse",e.refDistance=7,e.rolloffFactor=1.1,e.maxDistance=400,t&&eu(e,t),e}play(t,e={}){if(!this.ctx)return null;let i=this.resolve(t),n=this.buffers[i];if(!n)return this.pending[i]||this.loadBuffer(i),null;let r=this.ctx,o=r.createBufferSource();o.buffer=n,o.playbackRate.value=(e.rate||1)*(e.vary===!1?1:.94+Math.random()*.12);let a=r.createGain();a.gain.value=e.volume??1,o.connect(a);let l=t.startsWith("ui")||t==="cash"||t==="cashBig"||t==="placed"||t==="perfect"||t==="stageDone"||t==="fanfare"||t==="confetti";if(e.pos&&!l){let c=this.panner(e.pos);a.connect(c),c.connect(this.sfx)}else a.connect(l?this.ui:this.sfx);return o.start(),o}footstep(t,e,i){let n=performance.now();if(n-this.lastStep<120)return;this.lastStep=n;let r=t==="grass"?"step_grass":t==="concrete"?"step_concrete":"step_dirt";this.play(r,{pos:i,volume:.55*e})}makeLoop(t,e,i=null){let n=this.ctx,r=this.buffers[t];if(!r)return this.loadBuffer(t),null;let o=n.createBufferSource();o.buffer=r,o.loop=!0,r._trim&&(o.loopStart=r._trim[0],o.loopEnd=r._trim[1]);let a=n.createGain();a.gain.value=0,o.connect(a);let l=a,c=null;return i&&(c=this.panner(i),a.connect(c),l=c),l.connect(e||this.sfx),o.start(0,Math.random()*r.duration*.9),{src:o,g:a,pan:c,vol:0}}machineVoice(t){let e=this.voices.get(t);return e||(e={loops:{},beep:null,beepPhase:0,digT:0,wasMoving:!1,wasTip:!1},this.voices.set(t,e)),e}setLoop(t,e,i,n,r,o){let a=t.loops[e];if(i<.002&&(!a||a.vol<.002)){if(a&&!a.stopped&&this.ctx.currentTime-(a.silentSince||0)>1.5){try{a.src.stop()}catch{}a.stopped=!0,delete t.loops[e]}else a&&!a.silentSince&&(a.silentSince=this.ctx.currentTime);a&&a.g.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!a){if(a=this.makeLoop(e,this.sfx,r),!a)return;t.loops[e]=a}a.silentSince=0,a.vol=i;let l=this.ctx.currentTime;a.g.gain.setTargetAtTime(i,l,.06),a.src.playbackRate.setTargetAtTime(n,l,.05),a.pan&&r&&eu(a.pan,r)}updateMachine(t,e,i){if(!this.ctx)return;let n=this.machineVoice(t),r=t.pos,o=e?1.25:1,a=t.rpm||0,l=t.engineOn&&a>200,c=J((a-750)/1300,0,1.4),h=t.engineLoad||0;this.setLoop(n,"engine_idle",l?(.42-h*.15)*o:0,.88+c*1.15,r,e),this.setLoop(n,"engine_load",l?(.06+h*.38+c*.12)*o:0,.78+c*.75,r,e);let u=t.type;if(u==="excavator"){let p=Math.abs(t.trackL||0)+Math.abs(t.trackR||0);this.setLoop(n,"tracks",l?J(p*.35,0,.6):0,.8+J(p*.15,0,.5),r,e);let x=t.hydraulicDemand||0;this.setLoop(n,"hydraulic",l?J(x*.3,0,.42):0,.85+J(x*.25,0,.5),r,e),this.setLoop(n,"dirt_pour",J((t.spillRate||0)*.5,0,.75),.9,r,e),n.digT-=1/60,(t.digRate||0)>.08&&n.digT<=0&&(n.digT=.28+Math.random()*.25,this.play("dig",{pos:t.lastTeeth||r,volume:J(t.digRate*.6,.25,.9)}))}else if(u==="truck")this.setLoop(n,"tip_hydraulic",t.tipMoving?.35:0,1,r,e),this.setLoop(n,"dirt_pour",J((t.outRate||0)*.35,0,.8),.85,r,e),(t.outRate||0)>.5&&!n.slid&&(n.slid=!0,this.play("rockslide",{pos:r,volume:.8})),(t.outRate||0)<.05&&(n.slid=!1);else if(u==="mixer")this.setLoop(n,"mixer_drum",l?J(Math.abs(t.drumSpeed||0)*.25,0,.5):0,.8+J(Math.abs(t.drumSpeed||0)*.12,0,.4),r,e),this.setLoop(n,"concrete_pour",J((t.pour||0)*.6,0,.6),1,r,e),this.setLoop(n,"dirt_pour",t.loading?.35:0,.7,r,e);else if(u==="crane"){let p=t.vel||{};this.setLoop(n,"winch",l?J(Math.abs(p.rope||0)*.25,0,.45):0,.85+J(Math.abs(p.rope||0)*.1,0,.3),r,e),this.setLoop(n,"hydraulic",l?J((t.hydraulicDemand||0)*.25,0,.35):0,.8,r,e)}let f=Math.abs(t.speed)>1.5;n.wasMoving&&Math.abs(t.speed)<.05&&t.type!=="excavator"&&this.play("airBrake",{pos:r,volume:.5}),f?n.wasMoving=!0:Math.abs(t.speed)<.05&&(n.wasMoving=!1);let d=t.speed<-.15&&t.type!=="excavator";this.updateBeeper(n,d&&l,r)}updateBeeper(t,e,i){let n=this.ctx;if(e&&!t.beep){let r=n.createOscillator();r.type="square",r.frequency.value=1180;let o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=1180,o.Q.value=2;let a=n.createGain();a.gain.value=0;let l=this.panner(i);r.connect(o),o.connect(a),a.connect(l),l.connect(this.sfx),r.start();let c=n.currentTime+.05;for(let h=0;h<400;h++)a.gain.setValueAtTime(.16,c+h*.85),a.gain.setValueAtTime(0,c+h*.85+.45);t.beep={osc:r,g:a,p:l}}else if(!e&&t.beep){let r=t.beep;r.g.gain.cancelScheduledValues(n.currentTime),r.g.gain.setValueAtTime(0,n.currentTime);try{r.osc.stop(n.currentTime+.05)}catch{}t.beep=null}t.beep&&i&&eu(t.beep.p,i)}startAmbience(){if(this.ambStarted||!this.ctx)return;let t=this.makeLoop("amb_birds",this.amb),e=this.makeLoop("amb_site",this.amb);if(!t&&!e)return;this.ambStarted=!0;let i=this.ctx.currentTime;t&&t.g.gain.setTargetAtTime(.5,i,1.5),e&&e.g.gain.setTargetAtTime(.22,i,2)}startMusic(){if(this.ctx){if(this.musicStarted=!0,!this.musicEl){let t=new Audio;t.preload="auto",t.crossOrigin="anonymous",t.addEventListener("ended",()=>{this.musicIndex=(this.musicIndex+1)%tu.length,setTimeout(()=>this.playTrack(),12e3)}),this.musicEl=t;try{this.ctx.createMediaElementSource(t).connect(this.musicBus)}catch{t.volume=this.settings.music*.5}}this.playTrack()}}playTrack(){if(!this.musicEl||this.settings.music<=0||this.sdkMuted||this.adMuted)return;let t=tu[this.musicIndex],e=this.musicEl;this.musicBlobs=this.musicBlobs||{};let i=n=>{e.src=n,e.play().catch(()=>{})};if(this.musicBlobs[t])return i(this.musicBlobs[t]);fetch(Nf+t+".mp3").then(n=>n.ok?n.blob():Promise.reject(new Error(t))).then(n=>{let r=URL.createObjectURL(n);this.musicBlobs[t]=r,!this.sdkMuted&&!this.adMuted&&this.settings.music>0&&i(r)}).catch(()=>{})}update(t){if(!this.ctx)return;let e=this.ctx.listener,i=t.position,n=this._f.set(0,0,-1).applyQuaternion(t.quaternion),r=this._u.set(0,1,0).applyQuaternion(t.quaternion);if(e.positionX){let o=this.ctx.currentTime;e.positionX.setTargetAtTime(i.x,o,.02),e.positionY.setTargetAtTime(i.y,o,.02),e.positionZ.setTargetAtTime(i.z,o,.02),e.forwardX.setTargetAtTime(n.x,o,.02),e.forwardY.setTargetAtTime(n.y,o,.02),e.forwardZ.setTargetAtTime(n.z,o,.02),e.upX.setTargetAtTime(r.x,o,.02),e.upY.setTargetAtTime(r.y,o,.02),e.upZ.setTargetAtTime(r.z,o,.02)}else e.setPosition(i.x,i.y,i.z),e.setOrientation(n.x,n.y,n.z,r.x,r.y,r.z)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}),this.musicEl&&this.musicEl.pause()}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.musicEl&&this.musicStarted&&this.settings.music>0&&!this.sdkMuted&&!this.adMuted&&this.musicEl.play().catch(()=>{})}};function eu(s,t){if(s.positionX){let e=s.context.currentTime;s.positionX.setTargetAtTime(t.x,e,.03),s.positionY.setTargetAtTime(t.y+1,e,.03),s.positionZ.setTargetAtTime(t.z,e,.03)}else s.setPosition(t.x,t.y+1,t.z)}function Vv(s){let t=s.getChannelData(0),e=1e-4,i=0,n=t.length-1;for(;i<t.length&&Math.abs(t[i])<e;)i++;for(;n>i&&Math.abs(t[n])<e;)n--;return[i/s.sampleRate,(n+1)/s.sampleRate]}var Ul=class{constructor(){this.sdk=null,this.env="none",this.settingsListeners=[],this.gameplay=!1,this.adRunning=!1,this.systemInfo=null,this.user=null}async init(t=2500){let e=window.CrazyGames&&window.CrazyGames.SDK;if(!e)return this;let i=new Promise(n=>setTimeout(()=>n("timeout"),t));try{let n=await Promise.race([e.init().then(()=>"ok"),i]);if(this.env=e.environment||"uninitialized",n==="timeout"&&this.env!=="crazygames"&&this.env!=="local")return e.init().then(()=>{this.env=e.environment}).catch(()=>{}),this;if(this.env==="crazygames"||this.env==="local"){this.sdk=e;try{this.systemInfo=e.user&&e.user.systemInfo}catch{}try{e.game.addSettingsChangeListener(r=>this.settingsListeners.forEach(o=>o(r)))}catch{}}}catch(n){console.warn("CrazyGames SDK init failed",n)}return this}get active(){return!!this.sdk}get muteAudio(){try{return!!(this.sdk&&this.sdk.game.settings&&this.sdk.game.settings.muteAudio)}catch{return!1}}onSettings(t){this.settingsListeners.push(t)}deviceType(){try{return this.systemInfo&&this.systemInfo.device&&this.systemInfo.device.type}catch{return null}}locale(){try{return this.systemInfo&&this.systemInfo.locale}catch{return null}}loadingStart(){this._call(()=>this.sdk.game.loadingStart())}loadingStop(){this._call(()=>this.sdk.game.loadingStop())}gameplayStart(){this.gameplay||(this.gameplay=!0,this._call(()=>this.sdk.game.gameplayStart()))}gameplayStop(){this.gameplay&&(this.gameplay=!1,this._call(()=>this.sdk.game.gameplayStop()))}happytime(){this._call(()=>this.sdk.game.happytime())}requestAd(t,e={}){return new Promise(i=>{if(!this.sdk){i(!1);return}let n=!1,r=o=>{n||(n=!0,this.adRunning=!1,e.end&&e.end(),i(o))};try{this.sdk.ad.requestAd(t,{adStarted:()=>{this.adRunning=!0,e.start&&e.start()},adFinished:()=>r(!0),adError:()=>r(!1)})}catch{r(!1)}})}async hasAdblock(){if(!this.sdk)return!1;try{return await this.sdk.ad.hasAdblock()}catch{return!1}}getItem(t){if(this.sdk)try{return this.sdk.data.getItem(t)}catch{}try{return window.localStorage.getItem(t)}catch{return null}}setItem(t,e){if(this.sdk)try{this.sdk.data.setItem(t,e);return}catch{}try{window.localStorage.setItem(t,e)}catch{}}removeItem(t){if(this.sdk)try{this.sdk.data.removeItem(t)}catch{}try{window.localStorage.removeItem(t)}catch{}}_call(t){if(this.sdk)try{t()}catch{}}};var iu="hardhat-valley-save-v1",Ff="hardhat-valley-settings-v1",Fl=class{constructor(t){this.game=t,this.dirty=!1,this.timer=0,this.urgent=!1}load(){try{let t=this.game.sdk.getItem(iu);if(!t)return null;let e=JSON.parse(t);return!e||e.v!==1?null:e}catch(t){return console.warn("save unreadable, starting fresh",t),null}}loadSettings(){try{let t=this.game.sdk.getItem(Ff);return t?JSON.parse(t):null}catch{return null}}saveSettings(t){this.game.sdk.setItem(Ff,JSON.stringify(t))}mark(t=!1){this.dirty=!0,t&&(this.urgent=!0)}update(t){this.timer+=t,(this.dirty&&this.timer>20||this.urgent)&&this.write()}write(){let t=this.game;if(!t.jobs)return;this.timer=0,this.dirty=!1,this.urgent=!1;let e={v:1,t:Date.now(),jobs:t.jobs.serialize(),upgrades:t.upgrades,paint:t.paint,ownedPaints:t.ownedPaints,machines:Object.fromEntries(t.vehicles.map(i=>[i.type,i.serialize()])),player:t.active?null:{x:+t.player.pos.x.toFixed(2),z:+t.player.pos.z.toFixed(2)},terrain:t.world.terrain.serialize(),tutorial:t.tutorial?t.tutorial.serialize():null,playTime:Math.round(t.playTime||0)};try{t.sdk.setItem(iu,JSON.stringify(e))}catch(i){console.warn("save failed",i)}}clear(){this.game.sdk.removeItem(iu)}};var Wv=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,nu=`
uniform sampler2D tDepth;
uniform mat4 uInvProj;
vec3 viewPosAt(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  return v.xyz / v.w;
}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,Xv=`
${nu}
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
}`,qv=`
${nu}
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
}`,Yv=`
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
}`,$v=`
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
}`,Zv=`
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
}`,Kv=`
${nu}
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
}`;function Jv(){let s=new me;return s.setAttribute("position",new Bt([-1,-1,0,3,-1,0,-1,3,0],3)),s.setAttribute("uv",new Bt([0,0,2,0,0,2],2)),s}var zl=class{constructor(t){this.renderer=t,this.enabled=!0,this.aoEnabled=!0,this.msaa=4,this.cam=new os(-1,1,1,-1,0,1),this.quad=new Xt(Jv(),null),this.quad.frustumCulled=!1,this.frame=0,this.time=0,this.w=1,this.h=1,this.settings={ao:.85,bloom:.16,threshold:1.4,exposure:1,saturation:1.12,contrast:1.06,vignette:.42,grain:.018,shadowTint:new Ot(.94,.99,1.06),highTint:new Ot(1.05,1,.93),fogColor:new Ot(.62,.72,.84),sunColor:new Ot(1,.86,.66),fogDensity:.0016,fogFalloff:.01,fogStart:45};let e=[],i=14;for(let o=0;o<i;o++){let a=(o+.5)/i,l=o*2.399963,c=Math.sqrt(a),h=new C(Math.cos(l)*c,Math.sin(l)*c,Math.sqrt(1-a)*.7+.35).normalize();h.multiplyScalar(.15+.85*Math.pow((o+1)/i,1.6)),e.push(h)}this.uDepth={value:null},this.uInvProj={value:new jt};let n=(o,a,l={})=>new ui({vertexShader:Wv,fragmentShader:o,uniforms:a,defines:l,depthTest:!1,depthWrite:!1,toneMapped:!1});this.aoMat=n(Xv,{tDepth:this.uDepth,uInvProj:this.uInvProj,uProj:{value:new jt},uTexel:{value:new st},uRadius:{value:1.35},uPower:{value:1.2},uIntensity:{value:16},uFrame:{value:0}},{SAMPLES:12}),this.blurMat=n(qv,{tDepth:this.uDepth,uInvProj:this.uInvProj,tAO:{value:null},uDir:{value:new st}}),this.preMat=n(Yv,{tSrc:{value:null},uThreshold:{value:1},uTexel:{value:new st}}),this.downMat=n($v,{tSrc:{value:null},uTexel:{value:new st}}),this.upMat=n(Zv,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new st}});let r=this.settings;this.compMat=n(Kv,{tDepth:this.uDepth,uInvProj:this.uInvProj,tScene:{value:null},tAO:{value:null},tBloom:{value:null},uViewInv:{value:new jt},uAOAmount:{value:r.ao},uBloom:{value:r.bloom},uExposure:{value:r.exposure},uSaturation:{value:r.saturation},uContrast:{value:r.contrast},uShadowTint:{value:r.shadowTint},uHighTint:{value:r.highTint},uVignette:{value:r.vignette},uGrain:{value:r.grain},uTime:{value:0},uFogColor:{value:r.fogColor},uSunColor:{value:r.sunColor},uSunDir:{value:new C(0,1,0)},uFogDensity:{value:r.fogDensity},uFogFalloff:{value:r.fogFalloff},uFogStart:{value:r.fogStart},uRes:{value:new st},uDebug:{value:0}}),this.targets=null}setQuality(t){this.enabled=t!=="low",this.aoEnabled=t==="high",this.msaa=t==="high"?4:t==="medium"?2:0,this.targets&&this.alloc(this.w,this.h)}setSize(t,e){this.w=Math.max(2,Math.floor(t)),this.h=Math.max(2,Math.floor(e)),this.enabled&&this.alloc(this.w,this.h)}alloc(t,e){this.dispose();let i=new Ge(t,e,{type:Si,samples:this.msaa,depthTexture:new Zi(t,e,di)}),n=Math.max(1,t>>1),r=Math.max(1,e>>1),o={type:Si,depthBuffer:!1},a={scene:i,ao:new Ge(n,r,{depthBuffer:!1}),ao2:new Ge(n,r,{depthBuffer:!1}),down:[],up:[]};a.pre=new Ge(n,r,o);let l=n,c=r;for(let h=0;h<5;h++)l=Math.max(1,l>>1),c=Math.max(1,c>>1),a.down.push(new Ge(l,c,o)),a.up.push(new Ge(l,c,o));a.upPre=new Ge(n,r,o),this.targets=a,this.uDepth.value=i.depthTexture}dispose(){let t=this.targets;if(t){for(let e of["scene","ao","ao2","pre","upPre"])t[e].dispose();for(let e of[...t.down,...t.up])e.dispose();t.scene.depthTexture&&t.scene.depthTexture.dispose(),this.targets=null}}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.cam)}render(t,e,i,n){let r=this.renderer;if(!this.enabled){e.layers.enable(1),r.setRenderTarget(null),r.render(t,e),e.layers.disable(1);return}this.targets||this.alloc(this.w,this.h);let o=this.targets;this.frame++,this.time+=i;let a=r.toneMapping;if(r.toneMapping=zi,r.setRenderTarget(o.scene),r.render(t,e),this.uInvProj.value.copy(e.projectionMatrixInverse),this.aoEnabled){let p=this.aoMat.uniforms;p.uProj.value.copy(e.projectionMatrix),p.uTexel.value.set(1/this.w,1/this.h),p.uFrame.value=this.frame%4,this.pass(this.aoMat,o.ao);let x=this.blurMat.uniforms;x.tAO.value=o.ao.texture,x.uDir.value.set(2/this.w,0),this.pass(this.blurMat,o.ao2),x.tAO.value=o.ao2.texture,x.uDir.value.set(0,2/this.h),this.pass(this.blurMat,o.ao)}e.layers.set(1);let l=r.shadowMap.autoUpdate,c=r.autoClear;r.shadowMap.autoUpdate=!1,r.autoClear=!1,r.setRenderTarget(o.scene),r.render(t,e),r.autoClear=c,r.shadowMap.autoUpdate=l,e.layers.set(0);let h=this.settings;this.preMat.uniforms.tSrc.value=o.scene.texture,this.preMat.uniforms.uThreshold.value=h.threshold,this.preMat.uniforms.uTexel.value.set(1/this.w,1/this.h),this.pass(this.preMat,o.pre);let u=o.pre;for(let p of o.down)this.downMat.uniforms.tSrc.value=u.texture,this.downMat.uniforms.uTexel.value.set(.5/u.width,.5/u.height),this.pass(this.downMat,p),u=p;let f=o.down[o.down.length-1];for(let p=o.down.length-2;p>=-1;p--){let x=p>=0?o.down[p]:o.pre,m=p>=0?o.up[p]:o.upPre;this.upMat.uniforms.tSrc.value=f.texture,this.upMat.uniforms.tAdd.value=x.texture,this.upMat.uniforms.uTexel.value.set(.5/f.width,.5/f.height),this.pass(this.upMat,m),f=m}let d=this.compMat.uniforms;d.tScene.value=o.scene.texture,d.tAO.value=o.ao.texture,d.tBloom.value=o.upPre.texture,d.uAOAmount.value=this.aoEnabled?h.ao:0,d.uBloom.value=h.bloom,d.uExposure.value=h.exposure,d.uSaturation.value=h.saturation,d.uContrast.value=h.contrast,d.uVignette.value=h.vignette,d.uGrain.value=h.grain,d.uTime.value=this.time,d.uFogDensity.value=h.fogDensity,d.uFogFalloff.value=h.fogFalloff,d.uFogStart.value=h.fogStart,d.uViewInv.value.copy(e.matrixWorld),n&&d.uSunDir.value.copy(n),d.uRes.value.set(this.w,this.h),d.uDebug.value=this.debugAO?1:0,this.pass(this.compMat,null),r.toneMapping=a}};var fo={value:0},Wn={leaf:[0,.5,.5,1],needle:[.5,.5,1,1],leaf2:[0,0,.5,.5],bark:[.5,0,1,.5]};function zf(s,t,e,i,n,r,o){s.save(),s.beginPath(),s.rect(t+6,e+6,i-12,i-12),s.clip();let a=t+i/2,l=e+i/2;s.lineCap="round";for(let c=0;c<10;c++){let h=n()*Math.PI*2,u=i*(.22+n()*.2);s.strokeStyle="rgb(72,56,40)",s.lineWidth=3+n()*3,s.beginPath(),s.moveTo(a,l),s.quadraticCurveTo(a+Math.cos(h+.4)*u*.5,l+Math.sin(h+.4)*u*.5,a+Math.cos(h)*u,l+Math.sin(h)*u),s.stroke()}for(let c=0;c<o;c++){let h=c/o,u=n()*Math.PI*2,f=.82+.18*Math.sin(u*3+1.3)*Math.cos(u*5+.4),d=Math.pow(n(),.6)*i*.44*f,p=a+Math.cos(u)*d,x=l+Math.sin(u)*d,m=i*(.034+n()*.03),g=m*(.4+n()*.16),y=u+(n()-.5)*1.8,M=.5+.5*h+(n()-.5)*.22;s.fillStyle=`rgb(${r[0]*M|0},${r[1]*M|0},${r[2]*M|0})`,s.save(),s.translate(p,x),s.rotate(y),s.beginPath(),s.moveTo(-m/2,0),s.quadraticCurveTo(0,-g,m/2,0),s.quadraticCurveTo(0,g,-m/2,0),s.fill(),s.fillStyle="rgba(255,255,210,0.13)",s.beginPath(),s.moveTo(-m/2,0),s.quadraticCurveTo(0,-g,m/2,0),s.closePath(),s.fill(),s.restore()}s.restore()}function jv(s,t,e,i,n){s.save(),s.beginPath(),s.rect(t+4,e+4,i-8,i-8),s.clip(),s.lineCap="round";let r=(a,l,c,h)=>{s.beginPath(),s.moveTo(a,l),s.lineTo(c,h),s.stroke()},o=(a,l,c,h,u)=>{let f=a+Math.cos(c)*h,d=l+Math.sin(c)*h;s.strokeStyle="rgb(66,50,36)",s.lineWidth=u===0?5:2.5,r(a,l,f,d);let p=Math.floor(h/3.4);for(let x=0;x<p;x++){let m=x/p,g=a+(f-a)*m,y=l+(d-l)*m,M=(u===0?15:12)*(1-m*.45)*(.75+n()*.5);for(let v of[-1,1]){let b=c+v*(.85+n()*.35),S=.62+n()*.3+m*.25;s.strokeStyle=`rgb(${36*S|0},${76*S|0},${42*S|0})`,s.lineWidth=2.2,r(g,y,g+Math.cos(b)*M,y+Math.sin(b)*M)}}if(u===0)for(let x=0;x<13;x++){let m=.06+x/13*.86,g=a+(f-a)*m,y=l+(d-l)*m,M=i*.4*Math.pow(1-m,.8)+10;for(let v of[-1,1])o(g,y,c+v*(.62+n()*.25),M*(.8+n()*.35),1)}};o(t+i*.02,e+i/2,(n()-.5)*.05,i*.95,0),s.restore()}function Qv(s,t,e,i,n){s.fillStyle="rgb(86,68,52)",s.fillRect(t,e,i,i);for(let r=0;r<900;r++){let o=t+n()*i,a=e+n()*i,l=10+n()*40,c=n();s.strokeStyle=c<.5?`rgba(40,30,22,${.3+n()*.4})`:`rgba(140,120,100,${.15+n()*.25})`,s.lineWidth=1+n()*3,s.beginPath(),s.moveTo(o,a),s.lineTo(o+(n()-.5)*3,a+l),s.stroke()}}var su=null;function t_(){if(su)return su;let s=1024,t=s/2,e=document.createElement("canvas");e.width=e.height=s;let i=e.getContext("2d");i.clearRect(0,0,s,s);let n=Pe(404);zf(i,0,0,t,n,[92,128,52],700),jv(i,t,0,t,n),zf(i,0,t,t,n,[118,146,62],620),Qv(i,t,t,t,n);let r=new _i(e);return r.colorSpace=De,r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=Mi,su=r,r}var ru=null;function e_(){if(ru)return ru;let s=new Kt({map:t_(),vertexColors:!0,alphaTest:.5,side:Ze,roughness:.8,metalness:0});return s.onBeforeCompile=t=>{t.uniforms.uTime=fo,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
normal = normalize(vNormal);`)},ru=s,s}var Jt=C,js=new Jt(0,1,0),uo=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.sway=[],this.idx=[]}vert(t,e,i,n,r,o){return this.pos.push(t.x,t.y,t.z),this.nor.push(e.x,e.y,e.z),this.uv.push(i,n),this.col.push(r,r,r),this.sway.push(o),this.pos.length/3-1}quad(t,e,i,n,r,o,a=1){let[l,c,h,u]=n,f=.004,d=[[-1,-1,l+f,c+f],[1,-1,h-f,c+f],[1,1,h-f,u-f],[-1,1,l+f,u-f]],p=this.pos.length/3,x=new Jt;for(let[m,g,y,M]of d)x.copy(t).addScaledVector(e,m).addScaledVector(i,g),this.vert(x,r(x),y,M,o(x),a);this.idx.push(p,p+1,p+2,p,p+2,p+3)}tube(t,e,i,n,r,o=1){let[a,l,c,h]=Wn.bark,u=new Jt().subVectors(e,t),f=u.length();u.normalize();let d=new Jt().crossVectors(u,Math.abs(u.y)>.9?new Jt(1,0,0):js).normalize(),p=new Jt().crossVectors(u,d),x=this.pos.length/3,m=new Jt,g=new Jt;for(let y=0;y<2;y++){let M=y?n:i,v=y?e:t;for(let b=0;b<=r;b++){let S=b/r*Math.PI*2;g.copy(d).multiplyScalar(Math.cos(S)).addScaledVector(p,Math.sin(S)),m.copy(v).addScaledVector(g,M),this.vert(m,g,a+(c-a)*(b/r),l+(h-l)*Math.min(1,y?f/4:0),o*(y?1:.8),0)}}for(let y=0;y<r;y++){let M=x+y,v=x+y+1,b=x+r+1+y,S=b+1;this.idx.push(M,v,S,M,S,b)}}build(){let t=new me;return t.setAttribute("position",new Bt(this.pos,3)),t.setAttribute("normal",new Bt(this.nor,3)),t.setAttribute("uv",new Bt(this.uv,2)),t.setAttribute("color",new Bt(this.col,3)),t.setAttribute("aSway",new Bt(this.sway,1)),t.setIndex(this.idx),t.computeBoundingSphere(),t}};function Qs(s,t=new Jt){let e=s()*2-1,i=s()*Math.PI*2,n=Math.sqrt(1-e*e);return t.set(Math.cos(i)*n,e,Math.sin(i)*n)}function ou(s,{clumps:t=30,cards:e=3,rect:i=Wn.leaf}={}){let n=Pe(s),r=new uo,o=2.6,a=new Jt(0,o+1.7,0),l=new Jt(2.5,2.05,2.5);r.tube(new Jt(0,-.3,0),new Jt(0,o+1,0),.24,.12,7);for(let m=0;m<4;m++){let g=m/4*Math.PI*2+n(),y=new Jt(0,o*(.65+n()*.25),0);r.tube(y,y.clone().add(new Jt(Math.cos(g)*1.5,1.3+n()*.6,Math.sin(g)*1.5)),.1,.04,5)}let c=m=>new Jt().subVectors(m,a).divide(l).normalize().addScaledVector(js,.3).normalize(),h=m=>{let g=new Jt().subVectors(m,a).divide(l);return Math.min(1.12,Math.max(.3,.38+.55*Math.min(1.15,g.length())+.14*g.y))},u=new Jt,f=new Jt,d=new Jt,p=new Jt,x=new Jt;for(let m=0;m<t;m++){Qs(n,u),u.y<-.55&&(u.y=-.55+n()*.3),u.normalize();let g=.45+.55*Math.sqrt(n()),y=new Jt(a.x+u.x*l.x*g,a.y+u.y*l.y*g,a.z+u.z*l.z*g),M=1.25+n()*.8;for(let v=0;v<e;v++)f.copy(u).addScaledVector(Qs(n,x),.95).normalize(),d.crossVectors(f,Qs(n,x)).normalize(),p.crossVectors(f,d),r.quad(y,d.clone().multiplyScalar(M/2),p.clone().multiplyScalar(M/2),i,c,h,1)}return r.build()}function Of(s,{levels:t=11,branches:e=7,crossW:i=.32}={}){let n=Pe(s),r=new uo,o=8.6;r.tube(new Jt(0,-.3,0),new Jt(0,o*.94,0),.26,.04,7);let a=u=>2.5*Math.pow(1-u,.85)+.32;for(let u=0;u<t;u++){let f=u/(t-1),d=.9+f*(o-1.7),p=a(f),x=Math.max(3,Math.round(e-f*3)),m=y=>{let M=Math.hypot(y.x,y.z);return(M>.05?new Jt(y.x/M,0,y.z/M):new Jt(1,0,0)).multiplyScalar(.78).addScaledVector(js,.6).normalize()},g=y=>Math.min(1.1,.4+.55*Math.min(1,Math.hypot(y.x,y.z)/(p+.1))+.12*f);for(let y=0;y<x;y++){let M=y/x*Math.PI*2+u*.7+n()*.5,v=.16+n()*.22+(1-f)*.12,b=new Jt(Math.cos(M),-v,Math.sin(M)).normalize(),S=new Jt().crossVectors(b,js).normalize(),_=p*.62+.28,w=p*(.85+n()*.3),R=new Jt(0,d,0).addScaledVector(b,w*.5);r.quad(R,b.clone().multiplyScalar(w*.5),S.clone().multiplyScalar(_*.5),Wn.needle,m,g,1);let A=S.clone().multiplyScalar(Math.cos(1.2)).addScaledVector(new Jt().crossVectors(b,S),Math.sin(1.2));r.quad(R,b.clone().multiplyScalar(w*.5),A.multiplyScalar(_*i),Wn.needle,m,g,1)}}let l=new Jt(0,o-.45,0),c=()=>js.clone(),h=()=>1;return r.quad(l,new Jt(0,.75,0),new Jt(.32,0,0),Wn.needle,c,h,.5),r.quad(l,new Jt(0,.75,0),new Jt(0,0,.32),Wn.needle,c,h,.5),r.build()}function i_(s){let t=Pe(s),e=new uo,i=new Jt(0,.55,0),n=new Jt(1.05,.68,1.05),r=f=>new Jt().subVectors(f,i).divide(n).normalize().addScaledVector(js,.4).normalize(),o=f=>Math.min(1.1,Math.max(.35,.45+.5*new Jt().subVectors(f,i).divide(n).length())),a=new Jt,l=new Jt,c=new Jt,h=new Jt,u=new Jt;for(let f=0;f<10;f++){Qs(t,a),a.y=Math.abs(a.y)*.8,a.normalize();let d=new Jt(i.x+a.x*n.x*.6,i.y+a.y*n.y*.6,i.z+a.z*n.z*.6),p=.9+t()*.5;for(let x=0;x<2;x++)l.copy(a).addScaledVector(Qs(t,u),.9).normalize(),c.crossVectors(l,Qs(t,u)).normalize(),h.crossVectors(l,c),e.quad(d,c.clone().multiplyScalar(p/2),h.clone().multiplyScalar(p/2),Wn.leaf2,r,o,.6)}return e.build()}var Ol=class{constructor(t){this.parent=t,this.items=[],this.geo={conif:Of(11),decid:ou(21),decid2:ou(23,{rect:Wn.leaf2}),bush:i_(31),conifFar:Of(12,{levels:7,branches:5,crossW:.5}),decidFar:ou(22,{clumps:13,cards:2})}}add(t,e,i,n,r=1,o=0){this.items.push({x:t,y:e,z:i,kind:n,scale:r,rot:o})}build(){let t=e_(),e=new Map,i=Pe(99);for(let o of this.items){let a=Math.max(Math.abs(o.x),Math.abs(o.z))>100,l=o.kind==="conif"?"conif":o.kind==="bush"?"bush":o.kind==="blob2"?"decid2":"decid";a&&l!=="bush"&&(l=l==="conif"?"conifFar":"decidFar");let c=a?"h"+Math.floor((Math.atan2(o.z,o.x)+Math.PI)/(Math.PI*2)*10):"v"+(o.x>0?1:0)+(o.z>0?1:0),h=l+":"+c;e.has(h)||e.set(h,{kind:l,list:[]}),e.get(h).list.push(o)}let n=new we,r=new Ot;for(let{kind:o,list:a}of e.values()){let l=new nn(this.geo[o],t,a.length);a.forEach((c,h)=>{n.position.set(c.x,c.y,c.z),n.rotation.set((i()-.5)*.06,c.rot,(i()-.5)*.06),n.scale.set(c.scale,c.scale*(.86+i()*.3),c.scale),n.updateMatrix(),l.setMatrixAt(h,n.matrix);let u=o.startsWith("conif")?.92+i()*.16:.88+i()*.24;r.setRGB(u*(.96+i()*.1),u,u*(.9+i()*.12)),l.setColorAt(h,r)}),l.castShadow=!0,l.receiveShadow=!0,l.computeBoundingSphere(),this.parent.add(l)}}};var kt={GRASS:0,DIRT:1,GRAVEL:2,BASE:3,SAND:4},wi=64,kl=class{constructor(t=224,e=.5){this.size=t,this.cell=e,this.half=t/2,this.N=Math.round(t/e)+1;let i=this.N*this.N;this.h=new Float32Array(i),this.h0=new Float32Array(i),this.hard=new Uint8Array(i),this.floor=new Float32Array(i).fill(-1e9),this.mat=new Uint8Array(i),this.mat0=new Uint8Array(i),this.chunks=[],this.cps=Math.ceil((this.N-1)/wi),this.dirty=new Set,this.cellArea=e*e,this.version=0,this.listeners=[]}gi(t){return(t+this.half)/this.cell}wx(t){return t*this.cell-this.half}idx(t,e){return e*this.N+t}inside(t,e){return t>=0&&e>=0&&t<this.N&&e<this.N}generate(t){let e=this.N,i={h:0,mat:0,hard:0,floor:null};for(let n=0;n<e;n++)for(let r=0;r<e;r++){i.h=0,i.mat=kt.GRASS,i.hard=0,i.floor=null,t(this.wx(r),this.wx(n),i);let o=n*e+r;this.h[o]=this.h0[o]=i.h,this.mat[o]=this.mat0[o]=i.mat,this.hard[o]=i.hard,this.floor[o]=i.hard?i.floor!==null?i.floor:i.h:-1e9}}heightAt(t,e){let i=this.N,n=(t+this.half)/this.cell,r=(e+this.half)/this.cell;n=J(n,0,i-1.001),r=J(r,0,i-1.001);let o=n|0,a=r|0,l=n-o,c=r-a,h=a*i+o,u=this.h,f=u[h],d=u[h+1],p=u[h+i],x=u[h+i+1];return f+(d-f)*l+(p-f)*c+(f-d-p+x)*l*c}normalAt(t,e,i=new C){let n=this.cell,r=this.heightAt(t-n,e),o=this.heightAt(t+n,e),a=this.heightAt(t,e-n),l=this.heightAt(t,e+n);return i.set(r-o,2*n,a-l).normalize(),i}matAt(t,e){let i=Math.round(this.gi(t)),n=Math.round(this.gi(e));return this.inside(i,n)?this.mat[this.idx(i,n)]:kt.GRASS}hardAt(t,e){let i=Math.round(this.gi(t)),n=Math.round(this.gi(e));return this.inside(i,n)?this.hard[this.idx(i,n)]:1}buildMeshes(t,e){let i=wi+1,n=[];for(let a=0;a<wi;a++)for(let l=0;l<wi;l++){let c=a*i+l,h=c+1,u=c+i,f=u+1;l+a&1?n.push(c,u,h,h,u,f):n.push(c,u,f,c,f,h)}let r=new ne(new Uint16Array(n),1),o=[];for(let a=0;a<wi;a+=2)for(let l=0;l<wi;l+=2){let c=a*i+l,h=c+2,u=c+i*2,f=u+2;o.push(c,u,f,c,f,h)}this.indexFull=r,this.indexHalf=new ne(new Uint16Array(o),1);for(let a=0;a<this.cps;a++)for(let l=0;l<this.cps;l++){let c=new me,h=new Float32Array(i*i*3),u=new Float32Array(i*i*3),f=new Float32Array(i*i*4);c.setAttribute("position",new ne(h,3)),c.setAttribute("normal",new ne(u,3)),c.setAttribute("splat",new ne(f,4)),c.setIndex(r);let d=new Xt(c,t);d.receiveShadow=!0,d.castShadow=!0,d.matrixAutoUpdate=!1,d.userData.ci=l,d.userData.cj=a,e.add(d),this.chunks.push(d),this._fillChunk(d,!0)}}_fillChunk(t,e){let{ci:i,cj:n}=t.userData,r=this.N,o=wi+1,a=this.cell,l=t.geometry,c=l.attributes.position.array,h=l.attributes.normal.array,u=l.attributes.splat.array,f=this.h,d=this.h0,p=this.mat,x=i*wi,m=n*wi,g=1/0,y=-1/0;for(let S=0;S<o;S++){let _=Math.min(m+S,r-1);for(let w=0;w<o;w++){let R=Math.min(x+w,r-1),A=_*r+R,D=S*o+w,U=f[A];U<g&&(g=U),U>y&&(y=U),e&&(c[D*3]=R*a-this.half,c[D*3+2]=_*a-this.half),c[D*3+1]=U;let k=R>0?A-1:A,I=R<r-1?A+1:A,O=_>0?A-r:A,W=_<r-1?A+r:A,B=f[k]-f[I],nt=2*a,X=f[O]-f[W],Q=1/Math.hypot(B,nt,X);h[D*3]=B*Q,h[D*3+1]=nt*Q,h[D*3+2]=X*Q;let it=0,Et=0,Nt=0;for(let Tt=-1;Tt<=1;Tt++){let Ut=_+Tt;if(!(Ut<0||Ut>=r))for(let _t=-1;_t<=1;_t++){let Ft=R+_t;if(Ft<0||Ft>=r)continue;let Ee=p[Ut*r+Ft];Ee===kt.GRASS?it++:Ee===kt.DIRT?Et++:Ee===kt.GRAVEL?Nt++:Ee===kt.SAND?(Et+=.4,Nt+=.6):(Nt+=.55,Et+=.45)}}let $=it+Et+Nt||1;u[D*4]=it/$,u[D*4+1]=Et/$;let mt=U-d[A];u[D*4+2]=mt>0?Math.min(1,mt):0,u[D*4+3]=mt<0?Math.min(1,-mt):0}}l.attributes.position.needsUpdate=!0,l.attributes.normal.needsUpdate=!0,l.attributes.splat.needsUpdate=!0;let M=x*a-this.half,v=m*a-this.half,b=wi*a;l.boundingBox||(l.boundingBox=new Fi),l.boundingBox.min.set(M,g-.1,v),l.boundingBox.max.set(M+b,y+.1,v+b),l.boundingSphere||(l.boundingSphere=new Ci),l.boundingBox.getBoundingSphere(l.boundingSphere)}updateLod(t,e=75){let i=e*e;for(let n of this.chunks){let r=n.geometry.boundingSphere;if(!r)continue;let o=r.center.x-t.x,a=r.center.z-t.z,c=Math.max(0,Math.hypot(o,a)-r.radius*.7)**2>i?this.indexHalf:this.indexFull;n.geometry.index!==c&&n.geometry.setIndex(c)}}markDirty(t,e,i,n){let r=Math.max(0,Math.floor((t-1)/wi)),o=Math.min(this.cps-1,Math.floor((i+1)/wi)),a=Math.max(0,Math.floor((e-1)/wi)),l=Math.min(this.cps-1,Math.floor((n+1)/wi));for(let c=a;c<=l;c++)for(let h=r;h<=o;h++)this.dirty.add(c*this.cps+h);this.version++}flush(t=8){if(!this.dirty.size)return;let e=0;for(let i of this.dirty)if(this._fillChunk(this.chunks[i],!1),this.dirty.delete(i),++e>=t)break}carveSpheres(t,e,i={},n=!1){let r=this.N,o=this.cell,a=this.h;i.removed=0,i.want=0,i.hardPen=0;let l=r,c=r,h=-1,u=-1,f=this._best||(this._best=new Map);f.clear();let d=0;for(let m of t){let g=m.r,y=this.gi(m.x),M=this.gi(m.z),v=g/o,b=Math.max(0,Math.floor(y-v)),S=Math.min(r-1,Math.ceil(y+v)),_=Math.max(0,Math.floor(M-v)),w=Math.min(r-1,Math.ceil(M+v));for(let R=_;R<=w;R++)for(let A=b;A<=S;A++){let D=this.wx(A)-m.x,U=this.wx(R)-m.z,k=D*D+U*U;if(k>g*g)continue;let I=m.y-Math.sqrt(g*g-k),O=R*r+A,W=this.floor[O];if(I<W&&(d+=Math.min(a[O],W)-I>0?Math.min(a[O],W)-I:0,I=W),a[O]>I+.002){let B=f.get(O);(B===void 0||I<B)&&f.set(O,I)}}}i.hardPen=d*this.cellArea;let p=0;for(let[m,g]of f)p+=(a[m]-g)*this.cellArea;if(i.want=p,n||p<=1e-6)return i;let x=e>=p?1:Math.max(0,e/p);if(x<=0)return i;for(let[m,g]of f){let y=(a[m]-g)*x;a[m]-=y,i.removed+=y*this.cellArea,this.mat[m]===kt.GRASS&&(this.mat[m]=kt.DIRT);let M=m%r,v=m/r|0;M<l&&(l=M),M>h&&(h=M),v<c&&(c=v),v>u&&(u=v)}return this.markDirty(l,c,h,u),this._relaxRect(l-2,c-2,h+2,u+2,2,.42),i}deposit(t,e,i,n=.7,r=kt.DIRT){let o=this.N,a=this.cell,l=this.h,c=this.gi(t),h=this.gi(e),u=n/a,f=Math.max(0,Math.floor(c-u)),d=Math.min(o-1,Math.ceil(c+u)),p=Math.max(0,Math.floor(h-u)),x=Math.min(o-1,Math.ceil(h+u)),m=0;for(let y=p;y<=x;y++)for(let M=f;M<=d;M++){let v=Math.hypot(this.wx(M)-t,this.wx(y)-e);v<n&&(m+=1-v/n)}if(m<=0){let y=J(Math.round(c),0,o-1),M=J(Math.round(h),0,o-1);l[M*o+y]+=i/this.cellArea,this.mat[M*o+y]=r,this.markDirty(y,M,y,M);return}let g=i/this.cellArea/m;for(let y=p;y<=x;y++)for(let M=f;M<=d;M++){let v=Math.hypot(this.wx(M)-t,this.wx(y)-e);if(v>=n)continue;let b=y*o+M;l[b]+=g*(1-v/n),this.mat[b]=r}this.markDirty(f,p,d,x),this._relaxRect(f-3,p-3,d+3,x+3,4,r===kt.GRAVEL?.36:.4)}_relaxRect(t,e,i,n,r,o){let a=this.N,l=this.h,c=this.floor,h=this.mat;t=Math.max(1,t),e=Math.max(1,e),i=Math.min(a-2,i),n=Math.min(a-2,n);let u=o*Math.SQRT2,f=[1,-1,a,-a,a+1,a-1,-a+1,-a-1],d=i,p=n,x=t,m=e,g=!1;for(let y=0;y<r;y++)for(let M=e;M<=n;M++)for(let v=t;v<=i;v++){let b=M*a+v;if(!(l[b]-c[b]<=.001))for(let _=0;_<8;_++){let w=b+f[_],R=l[b]-l[w],A=_<4?o:u;if(R>A){let D=Math.min((R-A)*(_<4?.2:.1),l[b]-c[b]);if(D<=0)break;l[b]-=D,l[w]+=D,(h[w]===kt.GRASS||D>.01)&&(h[w]=h[b]===kt.GRASS?kt.DIRT:h[b]),g=!0,v<d&&(d=v),v>x&&(x=v),M<p&&(p=M),M>m&&(m=M)}}}return g&&this.markDirty(d-1,p-1,x+1,m+1),g}relaxAround(t,e,i,n=3,r=.42){let o=this.gi(t),a=this.gi(e),l=i/this.cell;return this._relaxRect(Math.floor(o-l),Math.floor(a-l),Math.ceil(o+l),Math.ceil(a+l),n,r)}levelRect(t,e,i,n,r){let o=this.N,a=J(Math.floor(this.gi(t)),0,o-1),l=J(Math.ceil(this.gi(i)),0,o-1),c=J(Math.floor(this.gi(e)),0,o-1),h=J(Math.ceil(this.gi(n)),0,o-1);for(let u=c;u<=h;u++)for(let f=a;f<=l;f++){let d=u*o+f;r(d,this.wx(f),this.wx(u))}this.markDirty(a,c,l,h)}forRect(t,e,i,n,r){let o=this.N,a=J(Math.ceil(this.gi(t)),0,o-1),l=J(Math.floor(this.gi(i)),0,o-1),c=J(Math.ceil(this.gi(e)),0,o-1),h=J(Math.floor(this.gi(n)),0,o-1);for(let u=c;u<=h;u++)for(let f=a;f<=l;f++)r(u*o+f,this.wx(f),this.wx(u))}serialize(){let t=this.h.length,e=[],i=0;for(;i<t;){if(Math.abs(this.h[i]-this.h0[i])<.005&&this.mat[i]===this.mat0[i]){i++;continue}let l=i,c=[];for(;i<t&&(Math.abs(this.h[i]-this.h0[i])>=.005||this.mat[i]!==this.mat0[i])&&c.length<4e3;)c.push(Math.round((this.h[i]-this.h0[i])*100),this.mat[i]),i++;e.push(l,c.length/2,...c)}let n=new Int16Array(e.length*2),r=0;for(let l=0;l<e.length;){let c=e[l++],h=e[l++];n[r++]=c&65535,n[r++]=c>>>16&65535,n[r++]=h;for(let u=0;u<h;u++)n[r++]=e[l++],n[r++]=e[l++]}let o=new Uint8Array(n.buffer,0,r*2),a="";for(let l=0;l<o.length;l+=32768)a+=String.fromCharCode.apply(null,o.subarray(l,l+32768));return btoa(a)}deserialize(t){if(t)try{let e=atob(t),i=new Uint8Array(e.length);for(let o=0;o<e.length;o++)i[o]=e.charCodeAt(o);let n=new Int16Array(i.buffer,0,i.length>>1),r=0;for(;r<n.length;){let o=n[r++]&65535|(n[r++]&65535)<<16,a=n[r++];for(let l=0;l<a;l++){let c=o+l,h=n[r++],u=n[r++];c>=0&&c<this.h.length&&(this.h[c]=this.h0[c]+h/100,this.mat[c]=u)}}for(let o of this.chunks)this._fillChunk(o,!1)}catch(e){console.warn("terrain restore failed",e)}}};function kf(s){let t=new Kt({color:16777215,roughness:.96,metalness:0});return t.userData.uPit={value:new Se},t.userData.uPitY={value:0},t.userData.uPitOn={value:0},t.userData.uLot={value:new Se},t.userData.uLotOn={value:0},t.onBeforeCompile=e=>{e.uniforms.tGrass={value:s.grass},e.uniforms.tDirt={value:s.dirt},e.uniforms.tGravel={value:s.gravel},e.uniforms.tDetailN={value:s.detailN},e.uniforms.tMacro={value:s.macro},e.uniforms.uPit=t.userData.uPit,e.uniforms.uPitY=t.userData.uPitY,e.uniforms.uPitOn=t.userData.uPitOn,e.uniforms.uLot=t.userData.uLot,e.uniforms.uLotOn=t.userData.uLotOn,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
float dryA = smoothstep(0.38, 0.72, mac.r * 0.7 + mac2.g * 0.3);
cg *= mix(vec3(0.74, 0.9, 0.66), vec3(1.2, 1.06, 0.7), dryA);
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
roughnessFactor = mix(0.97, 0.84, tMoved * tW.g);`)},t}var Ei=3,Bl=8,Hl=8;function Bf(s,t,e,i){let n=Pe(e),r=t*2+1,o=new Float32Array(s*r*2),a=new Float32Array(s*r*2),l=new Float32Array(s*r*4),c=[];for(let u=0;u<s;u++){let f=n()*Ei,d=n()*Ei,p=[n(),n()*Math.PI*2,n(),n()*i],x=u*r;for(let m=0;m<r;m++){let g=x+m,y=m<t*2?m%2?1:-1:0,M=m<t*2?Math.floor(m/2)/t:1;o[g*2]=y,o[g*2+1]=M,a[g*2]=f,a[g*2+1]=d,l.set(p,g*4)}for(let m=0;m<t;m++){let g=x+m*2;m<t-1?c.push(g,g+1,g+3,g,g+3,g+2):c.push(g,g+1,g+2)}}let h=new Zr;return h.setAttribute("position",new ne(new Float32Array(s*r*3),3)),h.setAttribute("normal",new ne(new Float32Array(s*r*3),3)),h.setAttribute("aShape",new ne(o,2)),h.setAttribute("aRoot",new ne(a,2)),h.setAttribute("aRand",new ne(l,4)),h.setIndex(c),h}var Gl=class{constructor(t,e){this.world=t,this.terrain=t.terrain;let i=this.terrain;this.N=i.N,this.data=new Float32Array(this.N*this.N*4),this.tex=new Mn(this.data,this.N,this.N,yi,di),this.tex.minFilter=this.tex.magFilter=qe,this.tex.generateMipmaps=!1,this.fillRect(0,0,this.N-1,this.N-1),this.tex.needsUpdate=!0,this.dirty=null,this.dirtyTimer=0,this.lastVersion=i.version;let n=i.markDirty.bind(i);i.markDirty=(r,o,a,l)=>{n(r,o,a,l);let c=this.dirty;c?(c[0]=Math.min(c[0],r),c[1]=Math.min(c[1],o),c[2]=Math.max(c[2],a),c[3]=Math.max(c[3],l)):this.dirty=[r,o,a,l]},this.uniforms={tGround:{value:this.tex},tGrass:{value:t.tex.grass},tMacro:{value:t.tex.macro},uGround:{value:new Se(i.half,i.cell,this.N,0)},uCam:{value:new C},uTime:fo,uFade:{value:new st(26,34)},uFlat:{value:Array.from({length:Bl},()=>new Se(0,0,0,0))},uHoles:{value:Array.from({length:Hl},()=>new Se(0,0,0,0))}},this.material=this.makeMaterial(),this.lods=[{geo:Bf(340,3,7,1),max:0},{geo:Bf(64,2,8,1.8),max:0}],this.meshes=this.lods.map((r,o)=>{let l=new On(new Float32Array(2700),3);l.setUsage(so),r.geo.setAttribute("aTile",l),r.geo.instanceCount=0,r.cap=900;let c=new Xt(r.geo,this.material);return c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!1,c.renderOrder=1,c.layers.set(1),e.add(c),c}),this.frustum=new sn,this.projView=new jt,this.sphere=new Ci,this.enabled=!0,this.radius=34,this.near=13,this.density=1}setQuality(t){this.enabled=t!=="low",this.radius=t==="high"?34:24,this.near=t==="high"?13:9,this.density=t==="high"?1:.6,this.uniforms.uFade.value.set(this.radius-8,this.radius);for(let e of this.meshes)e.visible=this.enabled}fillRect(t,e,i,n){let r=this.terrain,o=this.N,a=r.h,l=r.h0,c=r.mat,h=this.data;t=Math.max(0,t),e=Math.max(0,e),i=Math.min(o-1,i),n=Math.min(o-1,n);for(let u=e;u<=n;u++)for(let f=t;f<=i;f++){let d=u*o+f,p=0,x=0;for(let b=-1;b<=1;b++){let S=u+b;if(!(S<0||S>=o))for(let _=-1;_<=1;_++){let w=f+_;if(w<0||w>=o)continue;let R=S*o+w;x++,c[R]===kt.GRASS&&Math.abs(a[R]-l[R])<.03&&p++}}let m=f>0?d-1:d,g=f<o-1?d+1:d,y=u>0?d-o:d,M=u<o-1?d+o:d,v=Math.hypot(a[g]-a[m],a[M]-a[y])/(4*r.cell);h[d*4]=a[d],h[d*4+1]=p/x*(v>.7?0:1-v)}}makeMaterial(){let t=new Kt({color:16777215,roughness:.78,metalness:0,side:Ze}),e=this.uniforms;return t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aShape; attribute vec2 aRoot; attribute vec4 aRand; attribute vec3 aTile;
uniform sampler2D tGround; uniform sampler2D tGrass; uniform sampler2D tMacro;
uniform vec4 uGround; uniform vec3 uCam; uniform float uTime; uniform vec2 uFade;
uniform vec4 uFlat[${Bl}]; uniform vec4 uHoles[${Hl}];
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
for (int k = 0; k < ${Hl}; k++) {
  vec4 H = uHoles[k];
  if (gRoot.x > H.x && gRoot.x < H.z && gRoot.y > H.y && gRoot.y < H.w) gDens = 0.0;
}
vec3 gMac = textureLod(tMacro, gRoot * 0.0105, 0.0).rgb;
vec3 gMac2 = textureLod(tMacro, gRoot * 0.047 + 0.31, 0.0).rgb;
float gDry = smoothstep(0.38, 0.72, gMac.r * 0.7 + gMac2.g * 0.3);
float gAlive = step(aRand.x, gDens * aTile.z * (0.55 + 0.45 * gMac2.b));
float gH = (0.17 + 0.3 * aRand.z) * (1.15 - 0.5 * gDry) * (0.55 + 0.45 * gDens) * gAlive;
gH *= 1.0 - smoothstep(uFade.x, uFade.y, gDist);
for (int k = 0; k < ${Bl}; k++) {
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
gCol *= mix(vec3(0.74, 0.9, 0.66), vec3(1.2, 1.06, 0.7), gDry);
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
normal = normalize(vNormal);`)},t}setFlatteners(t){let e=this.uniforms.uFlat.value;for(let i=0;i<Bl;i++){let n=t[i];n?e[i].set(n.x,n.z,n.r,1):e[i].set(0,0,0,0)}}setHoles(t){let e=this.uniforms.uHoles.value;for(let i=0;i<Hl;i++){let n=t[i];n?e[i].set(n.x0,n.z0,n.x1,n.z1):e[i].set(0,0,0,0)}}update(t,e){if(!this.enabled)return;let i=this.terrain;if(this.dirtyTimer-=t,this.dirty&&this.dirtyTimer<=0){let[y,M,v,b]=this.dirty;this.dirty=null,this.dirtyTimer=.15;let S=Math.max(0,M-2),_=Math.min(this.N-1,b+2);this.fillRect(y-2,S,v+2,_);for(let w=S;w<=_;w++)this.tex.addUpdateRange(w*this.N*4,this.N*4);this.tex.needsUpdate=!0}let n=e.position;this.uniforms.uCam.value.copy(n),this.projView.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projView);let r=this.radius,o=i.half-.5,a=Math.floor((n.x-r)/Ei),l=Math.floor((n.x+r)/Ei),c=Math.floor((n.z-r)/Ei),h=Math.floor((n.z+r)/Ei),u=this.lods[0],f=this.lods[1],d=u.geo.attributes.aTile,p=f.geo.attributes.aTile,x=0,m=0;if(n.y-i.heightAt(n.x,n.z)<60)for(let y=c;y<=h;y++)for(let M=a;M<=l;M++){let v=M*Ei,b=y*Ei;if(v<-o||b<-o||v+Ei>o||b+Ei>o)continue;let S=v+Ei/2,_=b+Ei/2,w=Math.hypot(S-n.x,_-n.z);if(!(w>r+Ei)&&(this.sphere.center.set(S,i.heightAt(S,_)+.3,_),this.sphere.radius=Ei*.75+.6,!!this.frustum.intersectsSphere(this.sphere)))if(w<this.near&&x<u.cap){let R=this.density*(w<this.near-4?1:1-(w-(this.near-4))/4*.62);d.array[x*3]=v,d.array[x*3+1]=b,d.array[x*3+2]=R,x++}else m<f.cap&&(p.array[m*3]=v,p.array[m*3+1]=b,p.array[m*3+2]=Math.min(1,this.density*1.25),m++)}u.geo.instanceCount=x,f.geo.instanceCount=m,d.clearUpdateRanges(),d.addUpdateRange(0,Math.max(3,x*3)),d.needsUpdate=!0,p.clearUpdateRanges(),p.addUpdateRange(0,Math.max(3,m*3)),p.needsUpdate=!0,this.meshes[0].visible=x>0,this.meshes[1].visible=m>0}};var ms=[{id:"valley",x0:-112,z0:0,x1:112,z1:0,w:8,line:!0},{id:"birch",x0:-50,z0:3.5,x1:-50,z1:-86,w:6,line:!1}],tr=[{id:"depot",x0:-58,z0:3.6,x1:-58,z1:29.5,w:6.5},{id:"plant",x0:58,z0:3.6,x1:58,z1:31.5,w:7},{id:"spoil",x0:66,z0:-3.6,x1:66,z1:-42.5,w:7},{id:"quarry",x0:-74,z0:-3.6,x1:-74,z1:-47.5,w:6.5}],Ue={depot:{x:-58,z:44,w:40,d:30,surface:"gravel",name:"Depot"},plant:{x:58,z:46,w:38,d:30,surface:"concrete",name:"Concrete Plant"},spoil:{x:66,z:-62,w:42,d:40,surface:"dirt",name:"Spoil Yard",pit:{depth:4.5,w:28,d:26}},quarry:{x:-74,z:-64,w:36,d:34,surface:"gravel",name:"Gravel Pit"}},Ji=[{id:"A",name:"Maple Bungalow",x:-32,z:-24,lotW:20,lotD:18,yaw:0,design:"bungalow",access:{x:-32,z:-4}},{id:"B",name:"Corner Garage",x:-4,z:-26,lotW:22,lotD:20,yaw:0,design:"garage",access:{x:-4,z:-4}},{id:"C",name:"Birch House",x:26,z:-26,lotW:22,lotD:20,yaw:0,design:"house2",access:{x:26,z:-4}},{id:"D",name:"Sunny Cottage",x:-12,z:28,lotW:20,lotD:18,yaw:Math.PI,design:"cottage",access:{x:-12,z:4}},{id:"E",name:"Valley Workshop",x:20,z:30,lotW:24,lotD:20,yaw:Math.PI,design:"workshop",access:{x:20,z:4}},{id:"F",name:"Hilltop Villa",x:-26,z:-62,lotW:24,lotD:22,yaw:-Math.PI/2,design:"villa",access:{x:-47,z:-62}}],Hf={player:{x:-31,z:-9.5,yaw:Math.PI*.8},excavator:{x:-23.6,z:-22.5,yaw:-Math.PI/2},truck:{x:-22,z:-15.6,yaw:-Math.PI/2},mixer:{x:-48,z:38,yaw:Math.PI},crane:{x:-66,z:40,yaw:Math.PI},loader:{x:-72,z:52,yaw:Math.PI},flatbed:{x:-110,z:2,yaw:Math.PI/2}},Xn={x:50,z:44,r:3.4};function pi(s,t,e,i,n=.5){let r=new Float32Array(s*s),o=Pe(i),a=1,l=0;for(let c=0;c<e;c++){let h=t<<c,u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=o();let f=h/s;for(let d=0;d<s;d++){let p=d*f,x=Math.floor(p),m=p-x;m=m*m*(3-2*m);let g=x%h*h,y=(x+1)%h*h;for(let M=0;M<s;M++){let v=M*f,b=Math.floor(v),S=v-b;S=S*S*(3-2*S);let _=b%h,w=(b+1)%h,R=u[g+_],A=u[g+w],D=u[y+_],U=u[y+w];r[d*s+M]+=a*(R+(A-R)*S+(D-R)*m+(R-A-D+U)*S*m)}}l+=a,a*=n}for(let c=0;c<r.length;c++)r[c]/=l;return r}function Rn(s){let t=document.createElement("canvas");return t.width=t.height=s,t}function Di(s,{srgb:t=!0,repeat:e=!0,aniso:i=8}={}){let n=new _i(s);return t&&(n.colorSpace=De),e&&(n.wrapS=n.wrapT=Ui),n.anisotropy=i,n.generateMipmaps=!0,n.minFilter=Mi,n.needsUpdate=!0,n}function Vl(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]}function qn(s,t,e){let i=s.createImageData(t,t),n=i.data;for(let r=0,o=0;r<t*t;r++,o+=4){let a=e(r%t,r/t|0,r);n[o]=a[0],n[o+1]=a[1],n[o+2]=a[2],n[o+3]=255}s.putImageData(i,0,0)}function Wl(s,t,e,i,n){for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=t+r*s,l=e+o*s;a+i<0||l+i<0||a-i>s||l-i>s||n(a,l)}}function Gf(s=512){let t=Rn(s),e=t.getContext("2d"),i=pi(s,4,4,11),n=pi(s,16,3,12),r=[54,82,30],o=[104,132,52],a=[138,132,70];qn(e,s,(c,h,u)=>{let f=Vl(r,o,i[u]);f=Vl(f,a,Math.max(0,n[u]-.55)*1.6);let d=.85+n[u]*.3;return[f[0]*d,f[1]*d,f[2]*d]});let l=Pe(5);e.lineCap="round";for(let c=0;c<s*9;c++){let h=l()*s,u=l()*s,f=3+l()*7,d=-Math.PI/2+(l()-.5)*1.3,p=70+l()*90;e.strokeStyle=`rgba(${p*.55|0},${p|0},${p*.3|0},${.35+l()*.4})`,e.lineWidth=.8+l()*1.1;let x=Math.cos(d)*f,m=Math.sin(d)*f;Wl(s,h,u,f,(g,y)=>{e.beginPath(),e.moveTo(g,y),e.lineTo(g+x,y+m),e.stroke()})}for(let c=0;c<90;c++){let h=l()*s,u=l()*s;e.fillStyle=l()<.5?"rgba(240,236,210,0.9)":"rgba(236,206,70,0.9)",Wl(s,h,u,3,(f,d)=>{e.beginPath(),e.arc(f,d,1+l()*1.2,0,Math.PI*2),e.fill()})}return Di(t)}function Vf(s=256){let t=pi(s,4,4,31),e=pi(s,8,3,32),i=pi(s,32,2,33),n=new Uint8Array(s*s*4);for(let o=0;o<s*s;o++)n[o*4]=t[o]*255,n[o*4+1]=e[o]*255,n[o*4+2]=i[o]*255,n[o*4+3]=255;let r=new Mn(n,s,s,yi);return r.wrapS=r.wrapT=Ui,r.magFilter=ni,r.minFilter=Mi,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Wf(s=512){let t=Rn(s),e=t.getContext("2d"),i=pi(s,4,5,21),n=pi(s,32,2,22),r=[92,66,44],o=[140,104,70],a=[70,50,34];qn(e,s,(h,u,f)=>{let d=Vl(r,o,i[f]);d=Vl(d,a,Math.max(0,.45-i[f])*1.2);let p=.85+n[f]*.3;return[d[0]*p,d[1]*p,d[2]*p]});let l=new Float32Array(s*s);for(let h=0;h<l.length;h++)l[h]=i[h]*.6+n[h]*.4;let c=Pe(9);for(let h=0;h<s*1.4;h++){let u=c()*s,f=c()*s,d=1.2+c()*c()*5,p=90+c()*80,x=c();e.fillStyle=`rgb(${p*(1.05+x*.15)|0},${p*.95|0},${p*(.8-x*.1)|0})`,Wl(s,u,f,d+2,(g,y)=>{e.beginPath(),e.ellipse(g,y,d,d*(.6+c()*.4),c()*3,0,Math.PI*2),e.fill()});let m=Math.ceil(d);for(let g=-m;g<=m;g++)for(let y=-m;y<=m;y++){let M=(y*y+g*g)/(d*d);if(M>1)continue;let v=((Math.round(u)+y)%s+s)%s,b=((Math.round(f)+g)%s+s)%s;l[b*s+v]+=Math.sqrt(1-M)*.6}}return{map:Di(t),height:l,size:s}}function Xf(s=256){let t=Rn(s),e=t.getContext("2d"),i=pi(s,8,3,31);qn(e,s,(r,o,a)=>{let l=78+i[a]*34;return[l*1.03,l,l*.94]});let n=Pe(33);for(let r=0;r<s*7;r++){let o=n()*s,a=n()*s,l=1+n()*2.6,c=92+n()*62,h=n()*22;e.fillStyle=`rgb(${c+h|0},${c+h*.6|0},${c|0})`,Wl(s,o,a,l+1,(u,f)=>{e.beginPath(),e.ellipse(u,f,l,l*(.55+n()*.45),n()*3,0,Math.PI*2),e.fill()})}return Di(t)}function qf(s=256){let t=Rn(s),e=t.getContext("2d"),i=pi(s,8,4,41),n=pi(s,2,2,42),r=Pe(43);return qn(e,s,(o,a,l)=>{let c=52+i[l]*22+n[l]*14;return r()<.08&&(c+=30*r()),[c,c,c*1.03]}),Di(t)}function lu(s=256,t=168){let e=Rn(s),i=e.getContext("2d"),n=pi(s,4,5,51),r=pi(s,16,2,52),o=Pe(53);return qn(i,s,(a,l,c)=>{let h=t-18+n[c]*30+r[c]*10;return o()<.015&&(h-=40),[h,h*.99,h*.96]}),Di(e)}function Yf(s,t,e=2.5){let i=Rn(t),n=i.getContext("2d"),r=n.createImageData(t,t),o=r.data;for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=s[a*t+(l-1+t)%t],h=s[a*t+(l+1)%t],u=s[(a-1+t)%t*t+l],f=s[(a+1)%t*t+l],d=(c-h)*e,p=(u-f)*e,x=1,m=Math.hypot(d,p,x);d/=m,p/=m,x/=m;let g=(a*t+l)*4;o[g]=(d*.5+.5)*255,o[g+1]=(p*.5+.5)*255,o[g+2]=(x*.5+.5)*255,o[g+3]=255}return n.putImageData(r,0,0),Di(i,{srgb:!1})}function $f(){let e=document.createElement("canvas");e.width=64,e.height=256;let i=e.getContext("2d");i.fillStyle="#1c1c1c",i.fillRect(0,0,64,256),i.fillStyle="#0c0c0c";for(let r=0;r<16;r++){let o=r/16*256;i.beginPath(),i.moveTo(0,o),i.lineTo(64*.45,o+6),i.lineTo(64*.45,o+11),i.lineTo(0,o+5),i.fill(),i.beginPath(),i.moveTo(64,o+8),i.lineTo(64*.55,o+14),i.lineTo(64*.55,o+19),i.lineTo(64,o+13),i.fill()}return Di(e)}function Zf(){let s=document.createElement("canvas");s.width=128,s.height=32;let t=s.getContext("2d");t.fillStyle="#f2b705",t.fillRect(0,0,128,32),t.fillStyle="#1a1a1a";for(let e=-32;e<160;e+=32)t.beginPath(),t.moveTo(e,32),t.lineTo(e+16,32),t.lineTo(e+32,0),t.lineTo(e+16,0),t.fill();return Di(s)}function er(s,{w:t=512,h:e=128,color:i="#1b1b1b",font:n="900 86px Arial Black, Arial, sans-serif",stroke:r=null,sub:o=null}={}){let a=document.createElement("canvas");a.width=t,a.height=e;let l=a.getContext("2d");return l.textAlign="center",l.textBaseline="middle",l.font=n,r&&(l.lineWidth=8,l.strokeStyle=r,l.strokeText(s,t/2,o?e*.42:e/2)),l.fillStyle=i,l.fillText(s,t/2,o?e*.42:e/2),o&&(l.font="700 "+Math.round(e*.2)+"px Arial, sans-serif",l.fillText(o,t/2,e*.82)),Di(a,{repeat:!1})}function Xl(s=256,t=[232,224,208]){let e=Rn(s),i=e.getContext("2d"),n=pi(s,8,4,71),r=pi(s,32,2,72);return qn(i,s,(o,a,l)=>{let c=.9+n[l]*.12+r[l]*.05;return[t[0]*c,t[1]*c,t[2]*c]}),Di(e)}function cu(s=256,t=[150,62,42]){let e=Rn(s),i=e.getContext("2d"),n=pi(s,8,3,81);return qn(i,s,(r,o,a)=>{let l=Math.floor(o/(s/8)),c=o%(s/8)/(s/8),h=l%2?s/16:0,u=(r+h)%(s/8)/(s/8),f=.75+c*.3+n[a]*.15;return(u<.04||u>.96)&&(f*=.7),c>.93&&(f*=.55),[t[0]*f,t[1]*f,t[2]*f]}),Di(e)}function Kf(s=256){let t=Rn(s),e=t.getContext("2d"),i=pi(s,2,4,91);return qn(e,s,(n,r,o)=>{let l=.8+(Math.sin(r/s*Math.PI*2*18+i[o]*9)*.5+.5)*.2;return[196*l,156*l,104*l]}),Di(t)}function Jf(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let i=new _i(s);return i.colorSpace=De,i}function jf(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,128,128);return e.addColorStop(0,"#9fc4dc"),e.addColorStop(.5,"#4d6d86"),e.addColorStop(1,"#2a3f52"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(255,255,255,0.18)",t.beginPath(),t.moveTo(10,0),t.lineTo(50,0),t.lineTo(0,60),t.lineTo(0,20),t.fill(),Di(s,{repeat:!1})}var ir=null;function hu(){if(ir)return ir;let s=i=>new Kt(i),t=$f(),e=Zf();return ir={paintYellow:s({color:15774234,roughness:.42,metalness:.15}),paintOrange:s({color:15234588,roughness:.45,metalness:.15}),paintWhite:s({color:15659248,roughness:.4,metalness:.12}),paintRed:s({color:13053994,roughness:.42,metalness:.15}),paintBlue:s({color:3104680,roughness:.42,metalness:.15}),paintGrey:s({color:7172984,roughness:.5,metalness:.25}),paintGreen:s({color:4028995,roughness:.45,metalness:.12}),steelDark:s({color:2829616,roughness:.62,metalness:.55}),steel:s({color:9080982,roughness:.45,metalness:.7}),steelWorn:s({color:6051406,roughness:.75,metalness:.5}),chrome:s({color:14672870,roughness:.15,metalness:1}),rubber:s({color:1776411,roughness:.92,metalness:0}),tire:s({color:2302755,roughness:.9,metalness:0,map:t}),rim:s({color:12106943,roughness:.35,metalness:.85}),rimYellow:s({color:14853402,roughness:.4,metalness:.4}),glass:s({color:3360602,roughness:.04,metalness:0,transparent:!0,opacity:.55,envMapIntensity:2.4}),glassDark:s({color:1845299,roughness:.05,metalness:.1,envMapIntensity:2.8}),seat:s({color:2368548,roughness:.8}),black:s({color:1118481,roughness:.7}),lightLens:s({color:16774877,emissive:16773836,emissiveIntensity:.6,roughness:.2}),tailLens:s({color:11145232,emissive:6684672,emissiveIntensity:.6,roughness:.25}),beacon:s({color:16751104,emissive:16742144,emissiveIntensity:.4,roughness:.3,transparent:!0,opacity:.9}),hazard:s({map:e,roughness:.5,metalness:.1}),dirt:s({color:7031343,roughness:1}),dirtLight:s({color:9069892,roughness:1}),gravel:s({color:9210500,roughness:1}),sand:s({color:13216886,roughness:1}),concreteWet:s({color:9342860,roughness:.35,metalness:0}),concrete:s({color:12170926,roughness:.88,map:lu(256,176)}),concreteDark:s({color:10131343,roughness:.9,map:lu(256,150)}),asphalt:s({color:16777215,roughness:.93,map:qf(256)}),wood:s({color:16777215,roughness:.85,map:Kf(256)}),woodDark:s({color:9399109,roughness:.9}),plywood:s({color:13810058,roughness:.85}),plaster:s({color:16777215,roughness:.92,map:Xl(256,[236,228,212])}),plasterWarm:s({color:16777215,roughness:.92,map:Xl(256,[228,196,160])}),plasterGrey:s({color:16777215,roughness:.92,map:Xl(256,[196,200,204])}),roofRed:s({color:16777215,roughness:.8,map:cu(256,[156,64,44])}),roofGrey:s({color:16777215,roughness:.75,map:cu(256,[84,88,96])}),roofFlat:s({color:5987939,roughness:.9}),windowGlass:s({color:16777215,roughness:.08,metalness:.3,map:jf(),envMapIntensity:1.5}),frameWhite:s({color:16053490,roughness:.5}),frameDark:s({color:3093046,roughness:.55,metalness:.3}),door:s({color:7028514,roughness:.6}),leaf:s({color:4156204,roughness:.9}),leafLight:s({color:6130229,roughness:.9}),leafDark:s({color:2903332,roughness:.9}),bark:s({color:5915440,roughness:.95}),fence:s({color:10923443,roughness:.5,metalness:.7,transparent:!0,opacity:.75}),fenceFoot:s({color:4869456,roughness:.8}),cone:s({color:15751700,roughness:.5}),white:s({color:15921906,roughness:.6}),rebar:s({color:6965813,roughness:.7,metalness:.5}),hivis:s({color:16742936,roughness:.65}),hivisYellow:s({color:14217256,roughness:.6}),reflect:s({color:14342874,roughness:.3,metalness:.6}),jeans:s({color:2899804,roughness:.85}),skin:s({color:13146232,roughness:.7}),boot:s({color:3811868,roughness:.8}),helmet:s({color:16171548,roughness:.35,metalness:.05}),ghost:new si({color:4244735,transparent:!0,opacity:.28,depthWrite:!1}),ghostOk:new si({color:4259706,transparent:!0,opacity:.38,depthWrite:!1}),marker:new si({color:16761856,transparent:!0,opacity:.85,depthWrite:!1}),lime:new si({color:16052710,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})},ir.textures={tread:t,hazard:e},ir}function Dt(){return ir||hu()}function ep(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=tp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=tp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function tp(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ne(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var po=new C;function Oi(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;po.copy(t),po[i]=0,po.normalize();let c=.5*o/(o+a),h=1-po.angleTo(s)/l;return Math.sign(po[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ql=class s extends Ye{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,h=new C(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new C,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=Oi(x,c,"z","y",r,i),d[y+1]=1-Oi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-Oi(x,c,"z","y",r,i),d[y+1]=1-Oi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-Oi(x,c,"x","z",r,t),d[y+1]=Oi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[y+0]=1-Oi(x,c,"x","z",r,t),d[y+1]=1-Oi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[y+0]=1-Oi(x,c,"x","y",r,t),d[y+1]=1-Oi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=Oi(x,c,"x","y",r,t),d[y+1]=1-Oi(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function qt(s,t,e,i=0,n=0,r=0,o=!0){let a=new Xt(s,t);return a.position.set(i,n,r),a.castShadow=o,a.receiveShadow=!0,e&&e.add(a),a}function z(s,t,e,i,n,r=0,o=0,a=0){return qt(new Ye(s,t,e),i,n,r,o,a)}function Fe(s,t,e,i,n,r,o=0,a=0,l=0,c=2){return qt(new ql(s,t,e,c,Math.min(i,s/2-.001,t/2-.001,e/2-.001)),n,r,o,a,l)}function ge(s,t,e,i,n,r,o=0,a=0,l=0){return qt(new $e(s,t,e,i),n,r,o,a,l)}function je(s,t,e,i,n,r=0,o=0,a=0){let l=new $e(s,s,t,e);return l.rotateZ(Math.PI/2),qt(l,i,n,r,o,a)}function hn(s,t,e,i,n,r=0,o=0,a=0,l=s){let c=new $e(l,s,t,e);return c.rotateX(Math.PI/2),qt(c,i,n,r,o,a)}function Yl(s,t,e,i,n=0,r=0,o=0,a=0){let l=new rn;l.moveTo(s[0][0],s[0][1]);for(let h=1;h<s.length;h++)l.lineTo(s[h][0],s[h][1]);l.closePath();let c=new bn(l,{depth:t-a*2,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:1});return c.translate(0,0,-(t-a*2)/2),c.rotateY(-Math.PI/2),qt(c,e,i,n,r,o)}var ki=class s{constructor(t,e,i=.09,n=.05,r=null){this.group=new lt,this.group.userData.keep=!0,t.add(this.group);let o=new $e(i,i,1,12);o.translate(0,.5,0),o.rotateX(Math.PI/2),this.barrel=qt(o,r||e.paintYellow,this.group);let a=new $e(n,n,1,10);a.translate(0,-.5,0),a.rotateX(Math.PI/2),this.rod=qt(a,e.chrome,this.group);let l=new ri(i*1.15,10,8);this.capA=qt(l,e.steelDark,this.group),this.capB=qt(l,e.steelDark,this.group),this._a=new C,this._b=new C,this.minBarrel=.4}set(t,e,i=null){let n=this.group;n.position.copy(t);let r=t.distanceTo(e);this._b.copy(e).sub(t).multiplyScalar(1/Math.max(1e-6,r)),n.quaternion.setFromUnitVectors(s.Z,this._b);let o=i||Math.max(this.minBarrel,r*.58);this.barrel.scale.set(1,1,Math.min(o,r)),this.rod.position.set(0,0,r),this.rod.scale.set(1,1,Math.max(.05,r-o*.85)),this.capA.position.set(0,0,0),this.capB.position.set(0,0,r)}};ki.Z=new C(0,0,1);function ae(s){s.updateMatrixWorld(!0);let t=new jt().copy(s.matrixWorld).invert(),e=new Map,i=[];s.traverse(n=>{if(!n.isMesh||n===s||n.userData.keep||n.isInstancedMesh||Array.isArray(n.material)||n.isSkinnedMesh)return;let r=n.parent,o=!1;for(;r&&r!==s;){if(r.userData.keep){o=!0;break}r=r.parent}if(o)return;let a=n.geometry.clone(),l=new jt().multiplyMatrices(t,n.matrixWorld);a.applyMatrix4(l);let c=n.material;e.has(c)||e.set(c,{geos:[],shadow:!1});let h=e.get(c);for(let u of Object.keys(a.attributes))u!=="position"&&u!=="normal"&&u!=="uv"&&a.deleteAttribute(u);a.attributes.uv||a.setAttribute("uv",new ne(new Float32Array(a.attributes.position.count*2),2)),h.geos.push(a.index?a.toNonIndexed():a),h.shadow=h.shadow||n.castShadow,i.push(n)});for(let n of i)n.parent.remove(n);for(let[n,r]of e){let o=ep(r.geos,!1);if(!o)continue;let a=new Xt(o,n);a.castShadow=r.shadow,a.receiveShadow=!0,s.add(a);for(let l of r.geos)l.dispose()}return s}function un(s){return s.userData.keep=!0,s}function $l(s,t,e,i={}){let n=new lt,r=new $e(t,t,e,28,1,!1);r.rotateZ(Math.PI/2);let o=qt(r,s.tire,n),a=new rs(t*.86,t*.14,8,28);a.rotateY(Math.PI/2),qt(a,s.tire,n,e*.5-t*.06,0,0),qt(a.clone(),s.tire,n,-e*.5+t*.06,0,0);let l=new $e(t*.6,t*.6,e*.92,18);l.rotateZ(Math.PI/2),qt(l,i.rimMat||s.rim,n);let c=new $e(t*.2,t*.26,e*1.02,10);c.rotateZ(Math.PI/2),qt(c,i.rimMat||s.rim,n);let h=new $e(t*.035,t*.035,e*1.06,6);h.rotateZ(Math.PI/2);for(let u=0;u<8;u++){let f=u/8*Math.PI*2;qt(h,i.rimMat||s.rim,n,0,Math.cos(f)*t*.36,Math.sin(f)*t*.36,!1)}return o.userData.tire=!0,ae(n),n}function ip(s,{w:t=512,h:e=256,bg:i="#f2b705",fg:n="#1a1a1a",border:r="#1a1a1a"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");a.fillStyle=i,a.fillRect(0,0,t,e),a.strokeStyle=r,a.lineWidth=12,a.strokeRect(10,10,t-20,e-20),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle";let l=s.length;s.forEach((h,u)=>{let f=u===0;a.font=(f?"900 "+Math.round(e*.26):"700 "+Math.round(e*.14))+"px Arial, Helvetica, sans-serif";let d=l===1?e/2:f?e*.36:e*(.36+u*.5/Math.max(1,l-1))-e*.04;a.fillText(h,t/2,d,t-50)});let c=new _i(o);return c.colorSpace=De,c.anisotropy=8,c}function nr(s,t={}){let e=Dt(),i=new lt,n=t.width||3,r=t.height||1.5,o=t.post||1.4,a=ip(s,t),l=new Kt({map:a,roughness:.6}),c=z(n,r,.08,[e.steelDark,e.steelDark,e.steelDark,e.steelDark,l,e.steelDark],i,0,o+r/2,0);c.castShadow=!0;for(let h of[-n/2+.15,n/2-.15])z(.1,o+r*.9,.1,e.steelDark,i,h,(o+r*.9)/2,-.08);return i}function mo(s,t=!0,e=null){let i=Dt(),n=new lt,r=6.06,o=2.44,a=2.6;Fe(o,a,r,.04,s,n,0,a/2+.12,0);for(let l=-2.7;l<=2.7;l+=.3)z(o+.03,a-.25,.06,s,n,0,a/2+.12,l);for(let l of[-1,1])for(let c of[-1,1])for(let h of[0,1])z(.18,.18,.18,i.steelDark,n,l*(o/2-.05),.2+h*(a-.12),c*(r/2-.05));for(let l of[-1.6,1.4])z(.06,.95,1.3,i.frameWhite,n,o/2+.03,1.7,l),z(.08,.82,1.17,i.windowGlass,n,o/2+.04,1.7,l);z(.06,2,.95,i.frameWhite,n,o/2+.03,1.15,0),z(.08,1.9,.85,i.door,n,o/2+.04,1.12,0);for(let l of[-.9,.9])z(.18,.14,r,i.steelDark,n,l,.07,0);if(e){let l=ip([e],{w:512,h:96,bg:"#ffffff",fg:"#1a1a1a",border:"#f2b705"}),c=new Kt({map:l,roughness:.6}),h=qt(new Be(4,.75),c,n,o/2+.07,2.42,0);h.rotation.y=Math.PI/2}if(t)for(let l=0;l<3;l++)z(.9,.08,.3,i.steelWorn,n,o/2+.6+l*.3,.25+l*.22,0);return n}function np(){let s=Dt(),t=new lt,e=new Kt({color:2977717,roughness:.55});return Fe(1.15,2.2,1.15,.08,e,t,0,1.1,0),Fe(1.25,.12,1.25,.05,s.white,t,0,2.26,0),z(.9,1.9,.04,s.white,t,0,1.05,.59),t}function sp(){let s=Dt(),t=new lt,e=s.paintGreen;hn(.9,3.6,20,e,t,0,1.6,0);for(let i of[-1.8,1.8]){let n=new ri(.9,18,10,0,Math.PI*2,0,Math.PI/2);n.rotateX(i>0?Math.PI/2:-Math.PI/2),qt(n,e,t,0,1.6,i)}for(let i of[-1.1,1.1])z(1.5,.7,.2,s.steelDark,t,0,.35,i);return z(.5,.6,.4,s.steelDark,t,.95,1.2,0),t}function rp(){let s=Dt(),t=new lt;Fe(1.4,1.2,2.4,.08,s.paintYellow,t,0,.9,0),je(.3,.2,12,s.tire,t,.75,.32,0),je(.3,.2,12,s.tire,t,-.75,.32,0),ge(.07,.1,7,8,s.steel,t,0,4.9,-.6);let e=z(2,.12,.12,s.steelDark,t,0,8.4,-.6);e.castShadow=!1;for(let i of[-.8,-.27,.27,.8])z(.42,.42,.18,s.steelDark,t,i,8.25,-.5),z(.36,.36,.05,s.lightLens,t,i,8.25,-.4);return t}function op(){let s=Dt(),t=new lt;ge(.07,.11,6.5,8,s.paintGrey,t,0,3.25,0);let e=z(.08,.08,1.6,s.paintGrey,t,0,6.45,.75);return e.castShadow=!1,z(.32,.12,.6,s.paintGrey,t,0,6.38,1.5),z(.26,.04,.5,s.lightLens,t,0,6.31,1.5),t}function ap(s,t,e,i){let n=Dt(),r=new lt;return ge(.02,.17,.7,12,n.cone,r,0,.38,0),ge(.12,.135,.12,12,n.white,r,0,.42,0).castShadow=!1,z(.42,.04,.42,n.cone,r,0,.02,0),r.position.set(t,e,i),s.add(r),r}function lp(s){let t=Dt(),e=new lt;ge(.29,.29,.88,14,s,e,0,.44,0);for(let i of[.25,.62])ge(.3,.3,.03,14,t.steelDark,e,0,i,0).castShadow=!1;return e}function cp(s=null){let t=Dt(),e=new lt;for(let i of[-.45,0,.45])z(1.2,.1,.1,t.wood,e,0,.05,i);for(let i of[-.5,-.25,0,.25,.5])z(.12,.03,1,t.wood,e,i,.115,0);if(s==="bricks"){let i=new Kt({color:10768431,roughness:.85});z(1.1,.75,.95,i,e,0,.51,0);for(let n=.2;n<.9;n+=.15)z(1.12,.012,.97,t.concrete,e,0,n,0).castShadow=!1}else if(s==="bags"){let i=new Kt({color:14209208,roughness:.9});for(let n=0;n<4;n++)for(let r of[-.27,.27])Fe(.5,.14,.9,.05,i,e,r,.2+n*.14,0)}else if(s==="blocks")for(let i=0;i<3;i++)for(let n of[-.3,.3])for(let r of[-.25,.25])z(.56,.24,.46,t.concreteDark,e,n,.25+i*.245,r);return e}function hp(){let s=Dt(),t=new lt,e=new Kt({color:13133354,roughness:.6});[4,3,2].forEach((n,r)=>{for(let o=0;o<n;o++)hn(.22,5,14,e,t,(o-(n-1)/2)*.46,.33+r*.4,0)});for(let n of[-1.8,1.8])z(2.2,.1,.12,s.wood,t,0,.05,n);return t}function up(s=16727423){let t=Dt(),e=new lt;z(.06,1,.06,t.wood,e,0,.5,0);let i=new Kt({color:s,roughness:.6});return z(.07,.12,.07,i,e,0,.92,0).castShadow=!1,e}function dp(){let s=Dt(),t=new lt;return z(.08,1,.08,s.wood,t,-.6,.5,0),z(.08,1,.08,s.wood,t,.6,.5,0),z(1.4,.15,.04,s.wood,t,0,.85,.05),t}function fp(s,t=1){let e=new Sn(t,1),i=e.attributes.position,n=new C;for(let r=0;r<i.count;r++)n.fromBufferAttribute(i,r),n.multiplyScalar(.75+s()*.45),n.y*=.7,i.setXYZ(r,n.x,n.y,n.z);return e.computeVertexNormals(),e}function pp(){let s=Dt(),t=new lt,e=s.paintWhite,i=s.paintGrey,n=s.paintYellow,r=[];for(let u=0;u<3;u++){let f=6+u*4,d=-6;ge(1.6,1.6,9,20,e,t,f,9.5,d),ge(.25,1.6,2.6,20,e,t,f,3.7,d);let p=new ri(1.6,20,8,0,Math.PI*2,0,Math.PI/2);p.scale(1,.25,1),qt(p,e,t,f,14,d);for(let[m,g]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]])z(.18,5,.18,i,t,f+m,2.5,d+g);ge(1.62,1.62,.5,20,n,t,f,12.4,d).castShadow=!1,r.push({x:f,z:d,r:1.9});let x=je(.18,6,8,i,t,f-3,4.5,d+2.5);x.rotation.z=.25}for(let[u,f]of[[-3.3,-3],[3.3,-3],[-3.3,3],[3.3,3]])z(.34,6.4,.34,i,t,u,3.2,f);z(7,3.2,6.4,i,t,0,8,0),z(7.2,.25,6.6,n,t,0,6.35,0),z(6.2,2.2,.08,s.windowGlass,t,0,8.4,3.22),z(.25,.02,6,s.hazard,t,-2,.02,0).castShadow=!1,z(.25,.02,6,s.hazard,t,2,.02,0).castShadow=!1;let o=ge(.55,.25,1.6,12,s.steelDark,t,0,5.4,0);o.userData.chute=!0;let a=s.concreteDark;for(let u=0;u<3;u++){let d=-6+u*4.6;z(4.2,2.2,.3,a,t,-10,1.1,d-2.15),z(.3,2.2,4.4,a,t,-10-2.1,1.1,d);let p=new Lr(2.1,1.8,12);qt(p,u===1?new Kt({color:13611130,roughness:1}):s.gravel,t,-10-.2,.9,d)}z(.3,2.2,4.4,a,t,-7.9,1.1,-1.4);let l=z(14,.35,1,i,t,-5.5,6,.5);l.rotation.z=.43;let c=mo(s.paintWhite,!0,"PLANT CONTROL");c.position.set(10,0,7),c.rotation.y=Math.PI,t.add(c),ge(1.4,1.4,3,16,s.paintBlue,t,-12,1.5,9);let h=[...r.map(u=>({x:u.x,z:u.z,r:u.r})),{x:-3.3,z:-3,r:.4},{x:3.3,z:-3,r:.4},{x:-3.3,z:3,r:.4},{x:3.3,z:3,r:.4},{box:!0,x:-10,z:.3,hx:2.3,hz:7.2},{box:!0,x:10,z:7,hx:1.3,hz:3.1},{x:-12,z:9,r:1.5}];return{group:t,colliders:h}}function mp(s,t=0){let e=Dt(),i=new lt,n=8+s()*3,r=7+s()*2,o=2.8+(t===1?2.8:0),a=[e.plaster,e.plasterWarm,e.plasterGrey][Math.floor(s()*3)];z(n+.4,.35,r+.4,e.concrete,i,0,.17,0),z(n,o,r,a,i,0,.35+o/2,0);let l=2.4,c=.45,h=s()<.5?e.roofRed:e.roofGrey,u=Math.hypot(n/2+c,l);for(let x of[-1,1]){let m=z(u,.18,r+c*2,h,i,x*(n/2+c)/2,.35+o+l/2,0);m.rotation.z=-x*Math.atan2(l,n/2+c)}let f=new rn;f.moveTo(-n/2,0),f.lineTo(n/2,0),f.lineTo(0,l),f.closePath();let d=new bn(f,{depth:r-.02,bevelEnabled:!1});d.translate(0,0,-(r-.02)/2),qt(d,a,i,0,.35+o,0);let p=Math.floor(n/2.6);for(let x=0;x<(t===1?2:1);x++)for(let m=0;m<p;m++){let g=-n/2+(m+.5)*(n/p);if(x===0&&m===Math.floor(p/2)){z(1,2.1,.08,e.door,i,g,.35+1.05,r/2+.03);continue}z(1.3,1.25,.06,e.frameWhite,i,g,.35+1.55+x*2.8,r/2+.02),z(1.15,1.1,.08,e.windowGlass,i,g,.35+1.55+x*2.8,r/2+.03)}for(let x=0;x<2;x++){let m=-r/4+x*(r/2);for(let g of[-1,1])z(.06,1.25,1.3,e.frameWhite,i,g*(n/2+.02),.35+1.55,m),z(.08,1.1,1.15,e.windowGlass,i,g*(n/2+.03),.35+1.55,m)}return z(.6,1.6,.6,e.concreteDark,i,n*.22,.35+o+1.6,-r*.2),ae(i),{group:i,w:n,d:r}}function gs(s,t,e,i,n,r){let o=Math.max(Math.abs(s-e)-n/2,0),a=Math.max(Math.abs(t-i)-r/2,0);return Math.hypot(o,a)}function go(s,t,e){let i=e.x1-e.x0,n=e.z1-e.z0,r=i*i+n*n,o=((s-e.x0)*i+(t-e.z0)*n)/r;return o=J(o,0,1),{d:Math.hypot(s-(e.x0+i*o),t-(e.z0+n*o)),t:o}}var Zl=class{constructor(t){this.scene=t,this.group=new lt,this.group.name="world",t.add(this.group),this.props=new lt,this.group.add(this.props),this.colliders=[],this.noise=new Dl(2024),this.signs={}}lowFreq(t,e){return 1.5*this.noise.fbm(t*.0085+3.1,e*.0085-1.7,3)}hillHeight(t,e){let i=Math.max(Math.abs(t),Math.abs(e));return ps(95,170,i)*(8+this.noise.fbm(t*.006+20,e*.006-8,4)*16+Math.max(0,i-150)*.08)}plotDrive(t){let e=t.access.x-t.x,i=t.access.z-t.z,n=t.x,r=t.z;return Math.abs(e)>Math.abs(i)?n=t.x+Math.sign(e)*Cn(t).hx:r=t.z+Math.sign(i)*Cn(t).hz,{x0:t.access.x,z0:t.access.z,x1:Math.abs(e)>Math.abs(i)?n:t.access.x,z1:Math.abs(e)>Math.abs(i)?t.access.z:r,w:5}}groundAt(t,e,i){let r=this.lowFreq(t,e)+this.noise.fbm(t*.045+7,e*.045-3,3)*.32+this.hillHeight(t,e);i.mat=kt.GRASS,this.noise.fbm(t*.07+40,e*.07,2)>.5&&(i.mat=kt.DIRT);for(let l in Ue){let c=Ue[l],h=gs(t,e,c.x,c.z,c.w,c.d);if(h>9)continue;let u=this.lowFreq(c.x,c.z);if(r=fs(r,u,1-ps(0,9,h)),h<=0&&(c.surface==="gravel"?(i.mat=kt.GRAVEL,i.hard=1):c.surface==="concrete"?(i.mat=kt.BASE,i.hard=1):i.mat=kt.DIRT,c.pit)){let f=gs(t,e,c.x,c.z,c.pit.w,c.pit.d),d=Math.min(c.pit.w/2-Math.abs(t-c.x),c.pit.d/2-Math.abs(e-c.z));f<=0&&(r-=Math.min(c.pit.depth,d*.75))}}for(let l of Ji){let c=Cn(l),h=gs(t,e,l.x,l.z,c.hx*2+4,c.hz*2+4);if(h>8)continue;let u=this.lowFreq(l.x,l.z);r=fs(r,u,1-ps(0,8,h)),gs(t,e,l.x,l.z,c.hx*2,c.hz*2)<=0&&(i.mat=kt.GRASS)}let o=Ue.quarry;if(gs(t,e,o.x,o.z,o.w,o.d)<=0){i.floor=r;for(let l of s_){let c=Math.hypot(t-(o.x+l.x),e-(o.z+l.z));c<l.r&&(r+=(l.r-c)*.62,i.mat=l.sand?kt.SAND:kt.GRAVEL)}}let a=[...tr,...Ji.map(l=>this.plotDrive(l))];for(let l of a){let{d:c,t:h}=go(t,e,l),u=l.w/2;if(c>u+6)continue;let f=this.roadLevelAt(l.x0,l.z0),d=this.lowFreq(l.x1+(l.x1-l.x0)*.01,l.z1+(l.z1-l.z0)*.01),p=fs(f,d,ps(0,1,h));r=fs(r,p,1-ps(u,u+6,c)),c<=u&&(i.mat=kt.GRAVEL,i.hard=1,i.floor=null)}for(let l of ms){let{d:c}=go(t,e,l),h=l.w/2;if(c>h+7)continue;let u=this.roadLevelAt(t,e,l);r=fs(r,u,1-ps(h+.6,h+7,c)),c<=h+.9&&(i.mat=c<=h?kt.BASE:kt.GRAVEL,i.hard=1,i.floor=null)}i.h=r}roadLevelAt(t,e,i=null){if(!i){let n=null,r=1e9;for(let o of ms){let{d:a}=go(t,e,o);a<r&&(r=a,n=o)}i=n}return i.z0===i.z1?this.lowFreq(t,i.z0):this.lowFreq(i.x0,e)}build(t){let e=Dt();this.terrain=new kl(224,.5),this.terrain.generate((o,a,l)=>this.groundAt(o,a,l));let i=Wf(512),n={grass:Gf(512),dirt:i.map,gravel:Xf(256),detailN:Yf(i.height,i.size,3),macro:Vf(256)};this.tex=n;let r=t.capabilities.getMaxAnisotropy();for(let o in n)n[o].anisotropy=Math.min(8,r);this.terrainMaterial=kf(n),this.terrain.buildMeshes(this.terrainMaterial,this.group),this.buildOuter(n),this.buildRoads(),this.buildDepot(),this.buildPlant(),this.buildSpoilYard(),this.buildQuarry(),this.buildPlotDecor(),this.buildNeighbourhood(),this.buildTrees(),this.buildBoundary(),ae(this.props)}buildOuter(t){let r=new Be(960,960,120,120);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=this.terrain.half;for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getZ(h),d;Math.abs(u)<=a+.01&&Math.abs(f)<=a+.01?d=Math.abs(Math.abs(u)-a)<.01||Math.abs(Math.abs(f)-a)<.01?this.terrain.heightAt(J(u,-a,a),J(f,-a,a)):this.terrain.heightAt(u,f)-3:d=this.lowFreq(u,f)+this.hillHeight(u,f)+this.noise.fbm(u*.045+7,f*.045-3,3)*.32,o.setY(h,d)}r.computeVertexNormals();let l=new Float32Array(o.count*4);for(let h=0;h<o.count;h++){let u=r.attributes.normal.getY(h);l[h*4]=u>.9?1:.6,l[h*4+1]=u>.9?0:.4}r.setAttribute("splat",new ne(l,4));let c=new Xt(r,this.terrainMaterial);c.receiveShadow=!0,this.group.add(c),this.outer=c}buildRoads(){let t=Dt(),e=this.terrain,i=(()=>{let a=document.createElement("canvas");a.width=32,a.height=256;let l=a.getContext("2d");l.clearRect(0,0,32,256),l.fillStyle="rgba(240,240,230,0.95)",l.fillRect(10,0,12,150);let c=new _i(a);return c.wrapS=c.wrapT=Ui,c.colorSpace=De,c})(),n=new Kt({map:i,transparent:!0,roughness:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),r=new Kt({color:15263968,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2});for(let a of ms){let l=Math.hypot(a.x1-a.x0,a.z1-a.z0),c=Math.ceil(l/2),h=(a.x1-a.x0)/l,u=(a.z1-a.z0)/l,f=-u,d=h,p=4,x=[],m=[],g=[];for(let b=0;b<=c;b++){let S=b/c*l;for(let _=0;_<=p;_++){let w=(_/p-.5)*a.w,R=a.x0+h*S+f*w,A=a.z0+u*S+d*w;x.push(R,e.heightAt(R,A)+.035,A),m.push(w/4,S/4)}}for(let b=0;b<c;b++)for(let S=0;S<p;S++){let _=b*(p+1)+S,w=_+1,R=_+p+1,A=R+1;g.push(_,w,R,w,A,R)}let y=new me;y.setAttribute("position",new Bt(x,3)),y.setAttribute("uv",new Bt(m,2)),y.setIndex(g),y.computeVertexNormals();let M=new Xt(y,t.asphalt);M.receiveShadow=!0,this.group.add(M);let v=(b,S,_,w)=>{let R=[],A=[],D=[];for(let I=0;I<=c;I++){let O=I/c*l;for(let W of[-.5,.5]){let B=b+W*S,nt=a.x0+h*O+f*B,X=a.z0+u*O+d*B;R.push(nt,e.heightAt(nt,X)+.05,X),A.push(W+.5,O/w)}}for(let I=0;I<c;I++){let O=I*2;D.push(O,O+1,O+2,O+1,O+3,O+2)}let U=new me;U.setAttribute("position",new Bt(R,3)),U.setAttribute("uv",new Bt(A,2)),U.setIndex(D),U.computeVertexNormals();let k=new Xt(U,_);k.receiveShadow=!0,this.group.add(k)};a.line&&v(0,.16,n,6),v(-a.w/2+.3,.14,r,1),v(a.w/2-.3,.14,r,1)}let o=[...tr.map(a=>({x:a.x0,side:Math.sign(a.z1-a.z0)})),...Ji.map(a=>({x:a.access.x,side:Math.sign(a.access.z)})),{x:-50,side:-1}];for(let a=-96;a<=96;a+=24)for(let l of[-1,1]){let c=a+(l>0?12:0);if(o.some(f=>f.side===l&&Math.abs(f.x-c)<10))continue;let h=op(),u=l*5.6;h.position.set(c,e.heightAt(c,u),u),h.rotation.y=l>0?Math.PI:0,this.props.add(h),this.colliders.push({x:c,z:u,r:.25})}}place(t,e,i,n=0,r=null){if(t.position.set(e,this.terrain.heightAt(e,i),i),t.rotation.y=n,this.props.add(t),r)for(let o of r)this.colliders.push(o);return t}addBoxCollider(t,e,i,n,r=0,o=3){this.colliders.push({box:!0,x:t,z:e,hx:i,hz:n,yaw:r,top:o})}buildDepot(){let t=Dt(),e=Ue.depot,i=mo(t.paintWhite,!0,"SITE OFFICE");this.place(i,e.x-14,e.z+4,-Math.PI/2+Math.PI);let n=mo(t.paintBlue,!1,null);n.position.set(e.x-14,this.terrain.heightAt(e.x-14,e.z+4)+2.75,e.z+4),n.rotation.y=Math.PI/2,this.props.add(n),this.addBoxCollider(e.x-14,e.z+4,3.2,1.4,0,5.4),this.officePos={x:e.x-14,z:e.z+1.3};let r=mo(t.paintGrey,!0,"STORE");this.place(r,e.x+15,e.z+10,Math.PI/2+Math.PI),this.addBoxCollider(e.x+15,e.z+10,3.2,1.4,0);let o=new lt;for(let d of[-5,5])for(let p of[-3,3])z(.25,5,.25,t.paintGrey,o,d,2.5,p);z(11,.3,7,t.steelDark,o,0,5.1,0),z(11.4,.12,7.4,t.roofFlat,o,0,5.3,0),ae(o),this.place(o,e.x+8,e.z-7,0);for(let d of[-5,5])for(let p of[-3,3])this.colliders.push({x:e.x+8+d,z:e.z-7+p,r:.3});let a=sp();this.place(a,e.x+16,e.z-5,0),this.addBoxCollider(e.x+16,e.z-5,1,2.6);for(let d=0;d<2;d++){let p=np();this.place(p,e.x-17.5,e.z-10+d*1.3,Math.PI/2),this.colliders.push({x:e.x-17.5,z:e.z-10+d*1.3,r:.7})}let l=rp();this.place(l,e.x-3,e.z+12,.6),this.colliders.push({x:e.x-3,z:e.z+12,r:1.2});let c=hp();this.place(c,e.x+2,e.z+11,Math.PI/2),this.addBoxCollider(e.x+2,e.z+11,2.6,1.1,0);let h=Pe(4);for(let d=0;d<4;d++){let p=cp(["bricks","bags","blocks","bricks"][d]);this.place(p,e.x+9+d%2*1.5,e.z+11-Math.floor(d/2)*1.4,h()*.2)}this.addBoxCollider(e.x+9.75,e.z+10.3,1.5,1.4,0);for(let d=0;d<5;d++){let p=lp(d%2?t.paintBlue:t.paintRed);this.place(p,e.x+18+d%3*.65,e.z+3+Math.floor(d/3)*.65,0)}this.colliders.push({x:e.x+18.6,z:e.z+3.3,r:1.1});let u=Dt().lime;for(let d=0;d<6;d++){let p=e.x-10+d*6,x=new Be(.15,8);x.rotateX(-Math.PI/2);let m=new Xt(x,u);m.position.set(p,this.terrain.heightAt(p,e.z-4)+.04,e.z-4),this.props.add(m)}let f=nr(["DEPOT","Hardhat Valley Works"],{width:3.4,height:1.6});this.place(f,-64,7.5,0),this.colliders.push({x:-64,z:7.5,r:.3})}buildPlant(){let t=Ue.plant,e=this.terrain,i=Dt(),n=new Xt(new Be(t.w-.5,t.d-.5,1,1),i.concrete);n.geometry.rotateX(-Math.PI/2),n.material=i.concrete.clone(),n.material.map=i.concrete.map.clone(),n.material.map.repeat.set(t.w/4,t.d/4),n.material.map.needsUpdate=!0,n.position.set(t.x,e.heightAt(t.x,t.z)+.03,t.z),n.receiveShadow=!0,this.group.add(n);let{group:r,colliders:o}=pp(),a=Xn.x,l=Xn.z;r.position.set(a,e.heightAt(a,l),l),this.props.add(r);for(let u of o)this.colliders.push({...u,x:u.x+a,z:u.z+l});this.plantChute=r.children.find(u=>u.userData.chute);let c=nr(["CONCRETE","Load under the chute"],{width:3.4,height:1.6,bg:"#e8e8e8"});this.place(c,64,7.5,0),this.colliders.push({x:64,z:7.5,r:.3});let h=new Xt(new wn(Xn.r-.2,Xn.r,40),i.lime);h.rotation.x=-Math.PI/2,h.position.set(a,e.heightAt(a,l)+.06,l),this.group.add(h)}buildSpoilYard(){let t=Ue.spoil,e=nr(["SPOIL YARD","Tip loads into the pit"],{width:3.4,height:1.6});this.place(e,71,-6.5,0),this.colliders.push({x:71,z:-6.5,r:.3});let i=Pe(8),n=Dt(),r=new Kt({color:9077882,roughness:.95});for(let o=0;o<9;o++){let a=o/9*Math.PI*2,l=t.x+Math.cos(a)*(t.w/2-2),c=t.z+Math.sin(a)*(t.d/2-2);if(Math.abs(l-66)<6&&c>t.z)continue;let h=.8+i()*.7,u=qt(fp(i,h),r,null);this.place(u,l,c,i()*6),this.colliders.push({x:l,z:c,r:h*.9})}for(let o=0;o<6;o++)ap(this.props,63+o%2*6,this.terrain.heightAt(63,-40+o),-40-Math.floor(o/2)*1.5)}buildQuarry(){let t=Ue.quarry,e=Dt(),i=nr(["GRAVEL PIT","Gravel & sand"],{width:3.4,height:1.6});this.place(i,-80,-6.5,0),this.colliders.push({x:-80,z:-6.5,r:.3});let n=new lt;z(3,2.2,6,e.paintGreen,n,0,1.9,0),z(3.2,.3,6.4,e.steelDark,n,0,.8,0);let r=z(1,.3,9,e.steelDark,n,0,2.8,6.5);r.rotation.x=-.35,ae(n),this.place(n,t.x-12,t.z-9,.3),this.addBoxCollider(t.x-12,t.z-9,1.6,3.2,.3)}buildPlotDecor(){this.plotDecor={};for(let t of Ji){let e=new lt,i=Cn(t),n=this.terrain;for(let[c,h]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let u=up(),f=t.x+c*i.hx,d=t.z+h*i.hz;u.position.set(f,n.heightAt(f,d),d),e.add(u)}let r=this.plotDrive(t),o=r.x1+(Math.abs(r.x1-r.x0)>.1?0:-5),a=r.z1+(Math.abs(r.x1-r.x0)>.1?-5:0),l=nr(["PLOT "+t.id,t.name],{width:2.6,height:1.3,bg:"#ffffff"});l.position.set(o,n.heightAt(o,a),a),l.rotation.y=Math.atan2(t.access.x-t.x,t.access.z-t.z),e.add(l),this.props.add(e),this.plotDecor[t.id]={group:e,sign:l}}}buildNeighbourhood(){let t=Pe(99),e=[{x:-92,z:22,yaw:Math.PI},{x:-92,z:-22,yaw:0},{x:90,z:22,yaw:Math.PI},{x:92,z:-24,yaw:0},{x:-58,z:80,yaw:Math.PI},{x:-22,z:74,yaw:Math.PI},{x:14,z:76,yaw:Math.PI},{x:58,z:82,yaw:Math.PI},{x:10,z:-80,yaw:0},{x:40,z:-82,yaw:0}];for(let i of e){let n=mp(t,t()<.35?1:0);this.place(n.group,i.x,i.z,i.yaw),this.addBoxCollider(i.x,i.z,n.w/2+.3,n.d/2+.3,i.yaw,6)}}buildTrees(){let t=new Ol(this.group),e=Pe(31),i=this.terrain,n=(o,a,l=0)=>{for(let c of ms)if(go(o,a,c).d<c.w/2+3+l)return!0;for(let c of[...tr,...Ji.map(h=>this.plotDrive(h))])if(go(o,a,c).d<c.w/2+3+l)return!0;for(let c in Ue){let h=Ue[c];if(gs(o,a,h.x,h.z,h.w,h.d)<3+l)return!0}for(let c of Ji){let h=Cn(c);if(gs(o,a,c.x,c.z,h.hx*2,h.hz*2)<4+l)return!0}for(let c of this.colliders)if(Math.hypot(c.x-o,c.z-a)<(c.r||Math.max(c.hx,c.hz))+2.5)return!0;return!1},r=0;for(let o=0;o<2400&&r<120;o++){let a=(e()*2-1)*94,l=(e()*2-1)*94;if(n(a,l)||this.noise.fbm(a*.03+11,l*.03-5,2)+Math.max(Math.abs(a),Math.abs(l))/200<.3&&e()>.15)continue;let h=e()<.45?"conif":e()<.5?"blob":"blob2",u=.75+e()*.6;if(t.add(a,i.heightAt(a,l)-.1,l,h,u,e()*6),this.colliders.push({x:a,z:l,r:.45*u,tree:!0}),e()<.5){let f=a+(e()-.5)*4,d=l+(e()-.5)*4;n(f,d,-1)||t.add(f,i.heightAt(f,d),d,"bush",.6+e()*.8,e()*6)}r++}for(let o=0;o<1100;o++){let a=e()*Math.PI*2,l=104+e()*150,c=Math.cos(a)*l,h=Math.sin(a)*l;if(Math.max(Math.abs(c),Math.abs(h))<103||Math.abs(h)<9&&Math.abs(c)>100)continue;let f=Math.abs(c)<=112&&Math.abs(h)<=112?i.heightAt(c,h):this.lowFreq(c,h)+this.hillHeight(c,h),d=e()<.6?"conif":e()<.5?"blob":"blob2";t.add(c,f-.2,h,d,.9+e()*.9,e()*6)}t.build()}buildBoundary(){this.bound=97}collide(t,e,i){let n=!1;for(let o of this.colliders)if(o.box){let a=t.x-o.x,l=t.z-o.z,c=Math.cos(o.yaw||0),h=Math.sin(o.yaw||0),u=a*c-l*h,f=a*h+l*c,d=J(u,-o.hx,o.hx),p=J(f,-o.hz,o.hz),x=u-d,m=f-p,g=Math.hypot(x,m);if(g<e){if(g<1e-5){let y=o.hx-Math.abs(u),M=o.hz-Math.abs(f);y<M?(x=Math.sign(u)||1,m=0,g=0):(x=0,m=Math.sign(f)||1,g=0);let v=(y<M?y:M)+e,b=x*c+m*h,S=-x*h+m*c;t.x+=b*v,t.z+=S*v}else{let y=e-g,M=x/g,v=m/g,b=M*c+v*h,S=-M*h+v*c;t.x+=b*y,t.z+=S*y,i&&(i.nx=b,i.nz=S)}n=!0}}else{let a=t.x-o.x,l=t.z-o.z,c=e+o.r,h=a*a+l*l;if(h<c*c){let u=Math.sqrt(h)||1e-4,f=c-u;t.x+=a/u*f,t.z+=l/u*f,i&&(i.nx=a/u,i.nz=l/u),n=!0}}let r=this.bound;return t.x<-r&&(t.x=-r,n=!0),t.x>r&&(t.x=r,n=!0),t.z<-r&&(t.z=-r,n=!0),t.z>r&&(t.z=r,n=!0),n}},s_=[{x:6,z:2,r:6,sand:!1},{x:8,z:-9,r:5,sand:!0},{x:-6,z:8,r:5.5,sand:!1}];function Cn(s){return Math.abs(Math.sin(s.yaw))>.7?{hx:s.lotD/2,hz:s.lotW/2}:{hx:s.lotW/2,hz:s.lotD/2}}var uu=new Map,xp=new WeakSet,du=null;function r_(s,t){return s===t.tire||s===t.rubber?.6:s===t.chrome||s===t.rim?.75:s===t.seat||s===t.black?.4:1}function vp(s){return s&&s.isMeshStandardMaterial&&!s.transparent&&!(s.emissiveIntensity>0&&s.emissive&&s.emissive.getHex()!==0)}function o_(s,t){s.onBeforeCompile=e=>{e.uniforms.tGrimeNoise={value:du},e.uniforms.uGrimeK={value:t},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
#endif`)},s.customProgramCacheKey=()=>"grime"+(s.isMeshPhysicalMaterial?"P":"S")}function yp(s){if(!vp(s))return s;let t=uu.get(s);if(t)return t;let e=Dt();return/^paint|^rimYellow$/.test(Object.keys(e).find(n=>e[n]===s)||"")?t=new Vr({color:s.color.clone(),roughness:Math.min(s.roughness,.5),metalness:s.metalness,map:s.map,clearcoat:.55,clearcoatRoughness:.18}):t=s.clone(),o_(t,r_(s,e)),uu.set(s,t),t}function _p(s){let t=uu.get(s);t&&t.color.copy(s.color)}function a_(s,t,e){let i=Math.min(1,Math.max(0,(e-s)/(t-s)));return i*i*(3-2*i)}function Mp(s,t,{lo:e=.25,hi:i=1.9}={}){du=du||t,s.updateMatrixWorld(!0);let n=new jt().copy(s.matrixWorld).invert(),r=new jt,o=new C;s.traverse(a=>{if(!a.isMesh||!(Array.isArray(a.material)?a.material:[a.material]).some(vp))return;a.material=Array.isArray(a.material)?a.material.map(yp):yp(a.material),xp.has(a.geometry)&&(a.geometry=a.geometry.clone());let c=a.geometry;xp.add(c);let h=c.attributes.position,u=new Float32Array(h.count);r.multiplyMatrices(n,a.matrixWorld);for(let f=0;f<h.count;f++){if(a.isInstancedMesh){u[f]=1;continue}o.fromBufferAttribute(h,f).applyMatrix4(r),u[f]=.1+.9*(1-a_(e,i,o.y))}c.setAttribute("aGrime",new ne(u,1))})}var l_=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,c_=`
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
}`,Kl=class{constructor(t,e){this.scene=t,this.sunDir=new C(-.7,.52,-.16).normalize(),this.colors={top:new Ot(2778292),horizon:new Ot(12834534),ground:new Ot(8225136),sun:new Ot(16771276)},this.uniforms={uSunDir:{value:this.sunDir},uTop:{value:this.colors.top},uHorizon:{value:this.colors.horizon},uGround:{value:this.colors.ground},uSun:{value:this.colors.sun},uTime:{value:0},uClouds:{value:.55}};let i=new ui({uniforms:this.uniforms,vertexShader:l_,fragmentShader:c_,side:oi,depthWrite:!1,fog:!1});this.dome=new Xt(new ri(1e3,32,16),i),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,t.add(this.dome),this.hemi=new qr(11849712,7036741,.72),this.hemi.layers.enable(1),t.add(this.hemi),this.sun=new $r(16770760,3.1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let n=this.sun.shadow.camera;n.left=-42,n.right=42,n.top=42,n.bottom=-42,n.near=1,n.far=260,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=2.2,this.sun.layers.enable(1),t.add(this.sun),t.add(this.sun.target),this.fog=new wr(this.colors.horizon.clone(),140,640),t.fog=this.fog;let r=new ns,o=new Xt(new ri(100,32,16),i.clone());o.material.uniforms=this.uniforms,r.add(o);let a=new Xt(new Dr(90,24),new si({color:7301717}));a.rotation.x=-Math.PI/2,a.position.y=-6,r.add(a);let l=new Zs(e);this.envMap=l.fromScene(r,.04).texture,l.dispose(),t.environment=this.envMap,"environmentIntensity"in t&&(t.environmentIntensity=.6)}setQuality(t){let e=t==="low"?1024:t==="medium"?2048:4096;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null));let i=t==="low"?34:t==="medium"?42:52,n=this.sun.shadow.camera;n.left=-i,n.right=i,n.top=i,n.bottom=-i,n.updateProjectionMatrix()}update(t,e,i){this.uniforms.uTime.value+=t,this.dome.position.copy(i.position);let n=120,r=this.sun.shadow.camera,o=(r.right-r.left)/this.sun.shadow.mapSize.x,a=Math.round(e.x/o)*o,l=Math.round(e.z/o)*o;this.sun.target.position.set(a,e.y,l),this.sun.position.set(a+this.sunDir.x*n,e.y+this.sunDir.y*n,l+this.sunDir.z*n)}};function xo(s,t={}){let e=Dt(),i=new lt;s.add(i);let n=new ks(.085,.62,4,8);n.translate(0,-.36,0);let r=new lt,o=new lt;r.position.set(.11,.92,0),o.position.set(-.11,.92,0);let a=t.trousers||e.jeans;qt(n,a,r),qt(n,a,o),z(.15,.1,.28,e.boot,r,0,-.84,.05),z(.15,.1,.28,e.boot,o,0,-.84,.05),i.add(r,o),Fe(.42,.56,.24,.08,t.vest||e.hivis,i,0,1.22,0),z(.43,.05,.25,e.reflect,i,0,1.12,0).castShadow=!1,z(.43,.05,.25,e.reflect,i,0,1.3,0).castShadow=!1,Fe(.4,.14,.22,.05,a,i,0,.94,0);let l=new ks(.065,.5,4,8);l.translate(0,-.27,0);let c=new lt,h=new lt;c.position.set(.27,1.45,0),h.position.set(-.27,1.45,0);let u=t.shirt||xo._shirt||(xo._shirt=new Kt({color:3820122,roughness:.8}));qt(l,u,c),qt(l,u,h);let f=new ri(.065,8,6);qt(f,e.skin,c,0,-.6,0),qt(f,e.skin,h,0,-.6,0),i.add(c,h);let d=new lt;d.position.set(0,1.66,0),i.add(d),qt(new ri(.13,14,10),e.skin,d,0,0,0);let p=t.hat||e.helmet,x=new ri(.155,16,8,0,Math.PI*2,0,Math.PI/2);return qt(x,p,d,0,.05,0),ge(.19,.19,.02,16,p,d,0,.05,.02),z(.08,.035,.12,p,d,0,.06,.17),s.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),{body:i,legL:r,legR:o,armL:c,armR:h,head:d}}var Jl=class{constructor(t){this.game=t,this.group=new lt,this.pos=new C,this.vel=new C,this.heading=0,this.speed=0,this.walkPhase=0,this.onGround=!0,this.radius=.38,this.active=!0,this.stepTimer=0,this._build(),t.scene.add(this.group)}_build(){Object.assign(this,xo(this.group))}setPosition(t,e,i=0){let n=this.game.world.terrain;this.pos.set(t,n.heightAt(t,e),e),this.heading=i,this.vel.set(0,0,0),this._apply()}setVisible(t){this.group.visible=t,this.active=t}update(t,e,i){if(!this.active)return;let n=this.game.world.terrain,r=e.axis("move"),o=e.down("run"),a=Math.min(1,Math.hypot(r.x,r.y)),l=-Math.sin(i),c=-Math.cos(i),h=-c,u=l,f=l*r.y+h*r.x,d=c*r.y+u*r.x,p=Math.hypot(f,d),x=o?6.4:3.3;p>.01&&(f/=p,d/=p,this.heading=Js(this.heading,Math.atan2(f,d),12,t));let m=a*x;this.speed=ye(this.speed,m,a>.01?8:12,t);let g=p>.01?f:Math.sin(this.heading),y=p>.01?d:Math.cos(this.heading);this.pos.x+=g*this.speed*t,this.pos.z+=y*this.speed*t;let M=n.heightAt(this.pos.x,this.pos.z);this.onGround&&e.consume("action")&&(this.vel.y=4.2,this.onGround=!1),this.onGround?M<this.pos.y-.35?(this.onGround=!1,this.vel.y=0):this.pos.y=M:(this.vel.y-=13*t,this.pos.y+=this.vel.y*t,this.pos.y<=M&&(this.pos.y=M,this.vel.y=0,this.onGround=!0,this.game.audio?.footstep(this.surface(),1.2,this.pos))),this.game.world.collide(this.pos,this.radius),this.game.collideWithVehicles(this.pos,this.radius,null);let v=this.speed;this.walkPhase+=t*(v>.2?2.2+v*1.35:0);let b=Math.sin(this.walkPhase*1)*J(v/3.3,0,1.3)*.55;this.legL.rotation.x=b,this.legR.rotation.x=-b,this.armL.rotation.x=-b*.8,this.armR.rotation.x=b*.8,this.body.position.y=Math.abs(Math.cos(this.walkPhase))*.04*J(v/3,0,1.2),v>.6&&this.onGround&&(this.stepTimer-=t*(v/(o?2.6:1.6)),this.stepTimer<=0&&(this.stepTimer=.62,this.game.audio?.footstep(this.surface(),o?1:.7,this.pos))),this._apply()}surface(){let e=this.game.world.terrain.matAt(this.pos.x,this.pos.z);return this.game.onConcrete&&this.game.onConcrete(this.pos.x,this.pos.z)?"concrete":e===0?"grass":e===1?"dirt":e===3?"concrete":"gravel"}_apply(){this.group.position.copy(this.pos),this.group.rotation.y=this.heading}};var jl=1400,sr=500,fu=4,vi=Pe(17),bp={[kt.DIRT]:[6177065,7294513,5059873],[kt.GRAVEL]:[9276293,7302504,11117980],[kt.SAND]:[13216886,12098147,14204296],[kt.GRASS]:[6177065,5204778,7294513],[kt.BASE]:[9276293,7302504,11117980],concrete:[10132118,9211016,11053218]},Ql=class{constructor(t){this.game=t,this.packets=[],this.receivers=new Set;let e=new Sn(.11,0),i=new Kt({roughness:1,vertexColors:!1});this.chunks=new nn(e,i,jl),this.chunks.instanceMatrix.setUsage(so),this.chunks.count=0,this.chunks.castShadow=!0,this.chunks.frustumCulled=!1;let n=new Ot;for(let a=0;a<jl;a++)this.chunks.setColorAt(a,n.setHex(7294513));t.scene.add(this.chunks),this._m=new jt,this._q=new He,this._s=new C,this._p=new C,this._e=new Ri,this._c=new Ot;let r=new me;this.dPos=new Float32Array(sr*3),this.dSize=new Float32Array(sr),this.dAlpha=new Float32Array(sr),this.dCol=new Float32Array(sr*3),r.setAttribute("position",new ne(this.dPos,3)),r.setAttribute("size",new ne(this.dSize,1)),r.setAttribute("alpha",new ne(this.dAlpha,1)),r.setAttribute("dcolor",new ne(this.dCol,3));let o=new ui({uniforms:{tex:{value:Jf()},scale:{value:600}},vertexShader:`uniform float scale; attribute float size; attribute float alpha; attribute vec3 dcolor; varying float vA; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * scale / max(0.5, -mv.z); vA = alpha; vC = dcolor; }`,fragmentShader:`uniform sampler2D tex; varying float vA; varying vec3 vC;
        void main(){ vec4 t = texture2D(tex, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA); if (gl_FragColor.a < 0.01) discard; }`,transparent:!0,depthWrite:!1});this.dust=new Rr(r,o),this.dust.frustumCulled=!1,this.dust.renderOrder=5,t.scene.add(this.dust),this.dustList=[]}setScale(t){this.dust.material.uniforms.scale.value=t*.8}emit(t,e,i,n,r,o,a,l,c=null){if(this.packets.length>jl/fu-2){this._land({x:t,y:e,z:i,vol:a,mat:l},!0);return}let h=[];for(let u=0;u<fu;u++)h.push((vi()-.5)*.35,(vi()-.5)*.25,(vi()-.5)*.35,.6+vi()*.9,vi()*6);this.packets.push({x:t,y:e,z:i,vx:n,vy:r,vz:o,vol:a,mat:l,age:0,off:h,source:c,col:vi()*3})}puff(t,e,i,n=3,r=1.4,o=[.55,.47,.38],a=.45,l=.6){for(let c=0;c<n;c++)this.dustList.length>=sr&&this.dustList.shift(),this.dustList.push({x:t+(vi()-.5)*.6,y:e+vi()*.3,z:i+(vi()-.5)*.6,vx:(vi()-.5)*.9,vy:l*(.5+vi()),vz:(vi()-.5)*.9,size:r*(.7+vi()*.6),grow:r*.9,a,life:0,max:1.6+vi()*1.4,col:o})}_land(t,e=!1){for(let n of this.receivers)if(n.catchPacket&&n.catchPacket(t))return;if(t.mat==="concrete"){e||this.puff(t.x,t.y,t.z,1,.8,[.6,.6,.58],.25,.2),this.game.onConcreteWasted?.(t.vol);return}let i=this.game.world.terrain;i.deposit(t.x,t.z,t.vol,.62,t.mat),this.game.onDeposit?.(t.x,t.z,t.vol,t.mat),!e&&vi()<.35&&this.puff(t.x,i.heightAt(t.x,t.z),t.z,1,1.3,t.mat===kt.SAND?[.72,.64,.5]:[.52,.45,.37],.32,.4)}update(t){let e=this.game.world.terrain,i=this.packets;for(let d=i.length-1;d>=0;d--){let p=i[d];p.age+=t,p.vy-=9.81*t,p.x+=p.vx*t,p.y+=p.vy*t,p.z+=p.vz*t;let x=!1;for(let m of this.receivers)if(m!==p.source&&m.catchPacket&&m.catchPacket(p)){x=!0;break}if(!x){let m=e.heightAt(p.x,p.z);(p.y<=m+.05||p.age>6)&&(p.y=m,this._land(p),x=!0)}x&&(i[d]=i[i.length-1],i.pop())}let n=0,r=this._m,o=this._q,a=this._s,l=this._p,c=this._e,h=this._c;for(let d of i){let p=bp[d.mat]||bp[kt.DIRT];for(let x=0;x<fu&&n<jl;x++){let m=x*5;l.set(d.x+d.off[m],d.y+d.off[m+1],d.z+d.off[m+2]),c.set(d.age*4+d.off[m+4],d.off[m+4],d.age*3),o.setFromEuler(c);let g=d.off[m+3]*J(d.vol*9,.5,1.4);a.set(g,g,g),r.compose(l,o,a),this.chunks.setMatrixAt(n,r),h.setHex(p[(x+Math.floor(d.col))%p.length]),this.chunks.setColorAt(n,h),n++}}this.chunks.count=n,this.chunks.instanceMatrix.needsUpdate=!0,this.chunks.instanceColor&&(this.chunks.instanceColor.needsUpdate=!0);let u=this.dustList;for(let d=u.length-1;d>=0;d--){let p=u[d];if(p.life+=t,p.life>p.max){u.splice(d,1);continue}p.x+=p.vx*t,p.y+=p.vy*t,p.z+=p.vz*t,p.vy*=1-t*.8,p.vx*=1-t*.6,p.vz*=1-t*.6,p.size+=p.grow*t}for(let d=0;d<sr;d++){let p=u[d];if(p){this.dPos[d*3]=p.x,this.dPos[d*3+1]=p.y,this.dPos[d*3+2]=p.z,this.dSize[d]=p.size;let x=p.life/p.max;this.dAlpha[d]=p.a*Math.min(1,p.life*6)*(1-x)*(1-x),this.dCol[d*3]=p.col[0],this.dCol[d*3+1]=p.col[1],this.dCol[d*3+2]=p.col[2]}else this.dAlpha[d]=0,this.dSize[d]=0}let f=this.dust.geometry.attributes;f.position.needsUpdate=f.size.needsUpdate=f.alpha.needsUpdate=f.dcolor.needsUpdate=!0}inFlight(){let t=0;for(let e of this.packets)t+=e.vol;return t}},tc=class{constructor(t,e,i,n){this.nx=t,this.nz=e,this.cell=i,this.h=new Float32Array(t*e),this.mat=kt.DIRT,this.dirty=!0;let r=new Be(t*i,e*i,t+1,e+1);r.rotateX(-Math.PI/2),this.geo=r,this.mesh=new Xt(r,n),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.visible=!1,this.material=n}volume(){let t=0;for(let e=0;e<this.h.length;e++)t+=this.h[e];return t*this.cell*this.cell}clear(){this.h.fill(0),this.dirty=!0}addAt(t,e,i,n=2){let r=this.nx,o=this.nz,a=this.cell,l=J(Math.floor(t/a+r/2),0,r-1),c=J(Math.floor(e/a+o/2),0,o-1),h=i/(a*a),u=[1,2,1,2,4,2,1,2,1],f=0;for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=l+p,m=c+d;x>=0&&m>=0&&x<r&&m<o&&(f+=u[(d+1)*3+p+1])}for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=l+p,m=c+d;x>=0&&m>=0&&x<r&&m<o&&(this.h[m*r+x]+=h*u[(d+1)*3+p+1]/f)}this.relax(3,.45*a*2),this.dirty=!0}relax(t,e){let i=this.nx,n=this.nz,r=this.h;for(let o=0;o<t;o++)for(let a=0;a<n;a++)for(let l=0;l<i;l++){let c=a*i+l,h=[l>0?c-1:-1,l<i-1?c+1:-1,a>0?c-i:-1,a<n-1?c+i:-1];for(let u of h){if(u<0)continue;let f=r[c]-r[u];if(f>e){let d=(f-e)*.22;r[c]-=d,r[u]+=d}}}}tip(t,e,i){i.length=0;let n=this.nx,r=this.nz,o=this.h,a=this.cell,l=J((e-.2)/.45,0,1)*2.2*t;if(l<=0)return i;for(let c=0;c<n;c++){let h=c,u=Math.min(o[h],o[h]*l*2.2+8e-4*(l>0?1:0));u>1e-5&&(o[h]-=u,i.push({x:(c+.5-n/2)*a,vol:u*a*a}))}for(let c=1;c<r;c++)for(let h=0;h<n;h++){let u=c*n+h,f=o[u]*l;o[u]-=f,o[u-n]+=f}return this.relax(1,.12),this.dirty=!0,i}syncMesh(t=0){if(!this.dirty)return;this.dirty=!1;let e=this.nx,i=this.nz,n=this.h,r=this.geo.attributes.position,o=e+2,a=i+2,l=!1;for(let c=0;c<a;c++)for(let h=0;h<o;h++){let u=J(h-1,0,e-1),f=J(c-1,0,i-1),d=n[f*e+u];(h===0||c===0||h===o-1||c===a-1)&&(d*=.85),d>.01&&(l=!0),r.setY(c*o+h,t+Math.max(-.02,d-.02))}r.needsUpdate=!0,this.geo.computeVertexNormals(),this.mesh.visible=l}};function Yn(s,t,e){let r=[],o=e.y||0,a=e.tag||"wall",l=e.frontSplit||2,c=e.backSplit||2,h=(f,d,p,x,m,g,y)=>{let M=p/d;for(let v=0;v<d;v++){let b=x+(v+.5)*M;r.push({kind:a,side:f,len:M,h:2.7,t:.24,openings:y(v,M),pos:[b,o,m],yaw:g,weight:+(M*.9).toFixed(1)})}};h("front",l,s,-s/2,t/2-.24/2,0,e.front),h("back",c,s,-s/2,-t/2+.24/2,Math.PI,e.back);let u=t-2*.24;for(let f of[-1,1])r.push({kind:a,side:f<0?"right":"left",len:u,h:2.7,t:.24,openings:e.side(f),pos:[f*(s/2-.24/2),o,0],yaw:f*Math.PI/2,weight:+(u*.9).toFixed(1)});for(let f of r)f.side==="back"&&(f.pos[0]=-f.pos[0]);return r}var xe=(s,t=1.4,e=1.3,i=.9)=>[s,t,e,i,"window"],rr=(s,t=1,e=2.15)=>[s,t,e,0,"door"],pu=(s,t=3,e=2.3)=>[s,t,e,0,"garage"];function ec(s,t,e,i,n,r){return[{kind:"roof",side:"front",roof:"gable",W:s,D:t,rise:i,ov:n,pos:[0,e,t/4],yaw:0,weight:+(s*.5).toFixed(1),style:r},{kind:"roof",side:"back",roof:"gable",W:s,D:t,rise:i,ov:n,pos:[0,e,-t/4],yaw:Math.PI,weight:+(s*.5).toFixed(1),style:r}]}function Sp(s,t,e,i,n){let r=[],o=s/i;for(let a=0;a<i;a++)r.push({kind:"roof",roof:"flat",side:"flat"+a,len:o,W:o,D:t+.4,pos:[-s/2+(a+.5)*o,e,0],yaw:0,weight:+(o*1.6).toFixed(1),style:n,last:a===i-1,first:a===0});return r}function wp(s,t,e,i){let n=[],r=s/i;for(let o=0;o<i;o++)n.push({kind:"floor",roof:"flat",side:"floor"+o,len:r,W:r,D:t,pos:[-s/2+(o+.5)*r,e,0],yaw:0,weight:+(r*1.8).toFixed(1),style:"floor"});return n}var Ep={bungalow:{title:"Bungalow",W:9,D:7,pitDepth:.4,concrete:12,wallMat:"plaster",roofMat:"roofRed",pay:9e3,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:Yn(s,t,{front:(i,n)=>i===0?[rr(n*.3),xe(n*.72)]:[xe(n*.5,2)],back:(i,n)=>[xe(n*.5)],side:()=>[xe(3.2,1.6)]})},{id:"roof",title:"Set the roof",elements:ec(s,t,2.7,2.1,.45,"roofRed")}]}},garage:{title:"Garage",W:10,D:8,pitDepth:.5,concrete:14,wallMat:"plasterGrey",roofMat:"roofFlat",pay:10500,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:Yn(s,t,{front:(i,n)=>i===0?[pu(n*.5)]:[pu(n*.5)],back:(i,n)=>[xe(n*.5,1.2,.8,1.4)],side:i=>i<0?[rr(2),xe(5,1.2,.8,1.4)]:[xe(3.8,1.2,.8,1.4)]})},{id:"roof",title:"Set the roof slabs",elements:Sp(s,t,2.7,2,"flat")}]}},house2:{title:"Two-storey house",W:9,D:8,pitDepth:.5,concrete:14,wallMat:"plasterWarm",roofMat:"roofGrey",pay:15e3,phases(){let s=this.W,t=this.D,e=Yn(s,t,{frontSplit:1,backSplit:1,front:(n,r)=>[xe(r*.2),rr(r*.5),xe(r*.8)],back:(n,r)=>[xe(r*.3,1.8),xe(r*.72)],side:()=>[xe(3.75,1.2)]}),i=Yn(s,t,{frontSplit:1,backSplit:1,y:2.7+.22,tag:"wall2",front:(n,r)=>[xe(r*.2),xe(r*.5,1),xe(r*.8)],back:(n,r)=>[xe(r*.3),xe(r*.72)],side:()=>[xe(3.75,1)]});return[{id:"walls",title:"Set the ground-floor walls",elements:e},{id:"floor",title:"Set the floor slabs",elements:wp(s,t,2.7,2)},{id:"walls2",title:"Set the upper walls",elements:i},{id:"roof",title:"Set the roof",elements:ec(s,t,2*2.7+.22,2.3,.45,"roofGrey")}]}},cottage:{title:"Cottage",W:8,D:7,pitDepth:.5,concrete:11,wallMat:"plasterWarm",roofMat:"roofRed",pay:9500,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:Yn(s,t,{front:(i,n)=>i===1?[rr(n*.4)]:[xe(n*.5,1.6)],back:(i,n)=>[xe(n*.5)],side:()=>[xe(3.25,1.2)]})},{id:"roof",title:"Set the roof",elements:ec(s,t,2.7,2.4,.4,"roofRed")}]}},workshop:{title:"Workshop",W:13,D:9,pitDepth:.5,concrete:18,wallMat:"plasterGrey",roofMat:"roofFlat",pay:16e3,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:Yn(s,t,{front:(i,n)=>i===0?[pu(n*.5,3.6,2.4)]:[rr(n*.25),xe(n*.65,2.4)],back:(i,n)=>[xe(n*.3,2,.8,1.5),xe(n*.72,2,.8,1.5)],side:()=>[xe(2.5,1.6,.8,1.5),xe(6,1.6,.8,1.5)]})},{id:"roof",title:"Set the roof slabs",elements:Sp(s,t,2.7,3,"flat")}]}},villa:{title:"Villa",W:11,D:9,pitDepth:.5,concrete:18,wallMat:"plaster",roofMat:"roofGrey",pay:22e3,phases(){let s=this.W,t=this.D,e=Yn(s,t,{front:(n,r)=>n===0?[xe(r*.35,1.8),rr(r*.8)]:[xe(r*.5,2.4)],back:(n,r)=>[xe(r*.5,2)],side:()=>[xe(2.4,1.2),xe(6,1.2)]}),i=Yn(s,t,{y:2.7+.22,tag:"wall2",front:(n,r)=>[xe(r*.3,1.2),xe(r*.72,1.2)],back:(n,r)=>[xe(r*.5,1.6)],side:()=>[xe(4.25,1.4)]});return[{id:"walls",title:"Set the ground-floor walls",elements:e},{id:"floor",title:"Set the floor slabs",elements:wp(s,t,2.7,2)},{id:"walls2",title:"Set the upper walls",elements:i},{id:"roof",title:"Set the roof",elements:ec(s,t,2*2.7+.22,2.6,.5,"roofGrey")}]}}};function Tp(s){let t=Dt();return t[s]||t.plaster}function h_(s,t){let e=Dt(),i=new lt,{len:n,h:r,t:o}=s,a=Tp(t),l=(s.openings||[]).map(([u,f,d,p,x])=>({x0:u-f/2-n/2,x1:u+f/2-n/2,b:p,top:p+d,type:x,w:f,oh:d})).sort((u,f)=>u.x0-f.x0),c=-n/2,h=(u,f,d,p)=>{f-u<.01||p-d<.01||z(f-u,p-d,o,a,i,(u+f)/2,(d+p)/2,0)};for(let u of l)h(c,u.x0,0,r),h(u.x0,u.x1,0,u.b),h(u.x0,u.x1,u.top,r),c=u.x1;h(c,n/2,0,r),z(n+.01,.28,.03,e.concreteDark,i,0,.14,o/2+.012).castShadow=!1;for(let u of l){let f=(u.x0+u.x1)/2,d=(u.b+u.top)/2;if(u.type==="window"){let p=o/2-.05,x=.07;z(u.w,x,.1,e.frameWhite,i,f,u.b+x/2,p),z(u.w,x,.1,e.frameWhite,i,f,u.top-x/2,p),z(x,u.oh,.1,e.frameWhite,i,u.x0+x/2,d,p),z(x,u.oh,.1,e.frameWhite,i,u.x1-x/2,d,p),u.w>1.3&&z(x*.8,u.oh,.08,e.frameWhite,i,f,d,p),z(u.w-.1,u.oh-.1,.03,e.windowGlass,i,f,d,p-.01).castShadow=!1,z(u.w+.12,.05,.16,e.concrete,i,f,u.b-.03,o/2+.03)}else if(u.type==="door")z(u.w,u.oh,.06,e.door,i,f,u.oh/2,o/2-.08),z(.06,u.oh,.12,e.frameWhite,i,u.x0,u.oh/2,o/2-.06),z(.06,u.oh,.12,e.frameWhite,i,u.x1,u.oh/2,o/2-.06),z(.12,.03,.05,e.steel,i,u.x1-.18,1,o/2-.02),z(.3,.35,.05,e.windowGlass,i,f,u.oh-.45,o/2-.045);else if(u.type==="garage"){let p=new Kt({color:14211804,roughness:.5,metalness:.3});z(u.w,u.oh,.05,p,i,f,u.oh/2,o/2-.08);for(let x=1;x<5;x++)z(u.w,.03,.06,e.paintGrey,i,f,u.oh*x/5,o/2-.05).castShadow=!1}}for(let u of[-.25,.25])z(.08,.14,.08,e.steelDark,i,u*n,r+.07,0);return ae(i),{group:i,lift:new C(0,r+.15,0),feet:[[-n/2+.15,0],[n/2-.15,0],[0,0]],half:[n/2,o/2],top:r,rigging:[[-.25*n,r+.14,0],[.25*n,r+.14,0]]}}function u_(s,t){let e=Dt(),i=new lt,{W:n,D:r,rise:o,ov:a}=s,l=e[s.style]||e.roofRed,c=Tp(t),h=r/2,u=Math.atan2(o,h),f=Math.hypot(h+a,a*o/h+o),d=z(n+.7,.18,f,l,i,0,0,0),p=-r/4,x=o+.1,m=r/4+a,g=-(a*o)/h+.1;d.position.set(0,(x+g)/2,(p+m)/2),d.rotation.x=u;let y=z(n+.6,.04,f-.1,e.woodDark,i,0,0,0);y.position.copy(d.position).add(new C(0,-.11/Math.cos(u),0)),y.rotation.x=u;let M=new rn;M.moveTo(-r/4,0),M.lineTo(r/4,0),M.lineTo(-r/4,o),M.closePath();let v=new bn(M,{depth:.24,bevelEnabled:!1});v.rotateY(-Math.PI/2);for(let S of[-1,1]){let _=qt(v,c,i,S*(n/2-.24/2)+.24/2,0,0);_.position.x=S>0?n/2:-n/2+.24}if(s.side==="front"){let S=z(n+.75,.16,.32,e.roofGrey,i,0,o+.2,-r/4);S.rotation.x=Math.PI/4}let b=new Xt(new $e(.07,.07,n+.7,8,1,!0,0,Math.PI),e.paintGrey);b.rotation.z=Math.PI/2,b.rotation.x=Math.PI,b.position.set(0,g-.05,m+.06),i.add(b);for(let S of[-.3,.3])z(.08,.12,.08,e.steelDark,i,S*n,(x+g)/2+.16,(p+m)/2);return ae(i),{group:i,lift:new C(0,(x+g)/2+.3,(p+m)/2),feet:[[-n/2+.2,-r/4+.2],[n/2-.2,-r/4+.2],[-n/2+.2,r/4-.2],[n/2-.2,r/4-.2]],half:[n/2,r/4],top:o,rigging:[[-.3*n,(x+g)/2+.2,(p+m)/2],[.3*n,(x+g)/2+.2,(p+m)/2]]}}function d_(s){let t=Dt(),e=new lt,i=s.kind==="floor",n=i?.22:.26,r=s.W,o=s.D;if(z(r-.02,n,o,i?t.concrete:t.concreteDark,e,0,n/2,0),!i){z(r-.02,.04,o,t.roofFlat,e,0,n+.02,0).castShadow=!1;for(let c of[-1,1])z(r,.3,.16,t.concreteDark,e,0,n+.15,c*(o/2-.08));s.first&&z(.16,.3,o,t.concreteDark,e,r/2-.08,n+.15,0),s.last&&z(.16,.3,o,t.concreteDark,e,-r/2+.08,n+.15,0)}for(let[c,h]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])z(.08,.12,.08,t.steelDark,e,c*r,n+.06,h*o);ae(e);let a=r/2-.3,l=o/2-.3;return{group:e,lift:new C(0,n+.15,0),feet:[[-a,-l],[a,-l],[-a,l],[a,l]],half:[r/2,o/2],top:n,rigging:[[-.3*r,n+.12,-.3*o],[.3*r,n+.12,-.3*o],[-.3*r,n+.12,.3*o],[.3*r,n+.12,.3*o]]}}function Ap(s,t){return s.kind==="wall"||s.kind==="wall2"?h_(s,t.wallMat):s.roof==="gable"?u_(s,t.wallMat):d_(s)}var nc=class{constructor(t,e,i){this.game=t,this.def=e,this.index=i,this.id=e.id,this.design=Ep[e.design],this.state="locked",this.phaseIndex=-1,this.phases=this.design.phases();let n=t.world.terrain;this.lotLevel=n.h0[n.idx(Math.round(n.gi(e.x)),Math.round(n.gi(e.z)))],this.pitDepth=this.design.pitDepth,this.slabTop=this.lotLevel+.15,this.yaw=e.yaw,this.cos=Math.cos(e.yaw),this.sin=Math.sin(e.yaw);let r=Math.abs(this.sin)>.7,o=this.design.W,a=this.design.D;this.pit={hx:(r?a:o)/2,hz:(r?o:a)/2},this.lot=Cn(e),this.pitVolume=o*a*this.pitDepth,this.spoilTarget=Math.round(this.pitVolume*.5),this.spoil=0,this.dug=0,this.poured=0,this.pourTarget=this.design.concrete,this.wasted=0,this.group=new lt,t.scene.add(this.group),this.elements=[],this.placedSupports=[],this.cureTimer=0,this.finishTimer=0,this._tmp=new C}toWorld(t,e){return{x:this.def.x+t*this.cos+e*this.sin,z:this.def.z-t*this.sin+e*this.cos}}toLocal(t,e){let i=t-this.def.x,n=e-this.def.z;return{x:i*this.cos-n*this.sin,z:i*this.sin+n*this.cos}}inPit(t,e,i=0){return Math.abs(t-this.def.x)<=this.pit.hx+i&&Math.abs(e-this.def.z)<=this.pit.hz+i}inLot(t,e,i=0){return Math.abs(t-this.def.x)<=this.lot.hx+i&&Math.abs(e-this.def.z)<=this.lot.hz+i}measurePit(){let t=this.game.world.terrain,e=0,i=0,n=this.pitDepth;return t.forRect(this.def.x-this.pit.hx,this.def.z-this.pit.hz,this.def.x+this.pit.hx,this.def.z+this.pit.hz,r=>{e+=J((t.h0[r]-t.h[r])/n,0,1),i++}),this.dug=i?e/i:0,this.dug}setOverlay(t){let e=this.game.world.terrainMaterial.userData;t?(e.uPit.value.set(this.def.x-this.pit.hx,this.def.z-this.pit.hz,this.def.x+this.pit.hx,this.def.z+this.pit.hz),e.uPitY.value=this.lotLevel-this.pitDepth,e.uPitOn.value=1):e.uPitOn.value=0}startDig(){this.state="dig",this.setOverlay(!0),this.buildStringLines()}buildStringLines(){let t=Dt(),e=this.game.world.terrain,i=new lt,n=1.6,r=this.pit.hx,o=this.pit.hz,a=this.def.x,l=this.def.z,c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[d,p]of c)for(let x of["x","z"]){let m=dp(),g=a+d*(r+(x==="x"?0:n)),y=l+p*(o+(x==="z"?0:n));m.position.set(g,e.h0[e.idx(Math.round(e.gi(g)),Math.round(e.gi(y)))],y),m.rotation.y=x==="x"?0:Math.PI/2,i.add(m)}let h=new si({color:16732064}),u=this.lotLevel+.86,f=(d,p,x,m)=>{let g=Math.hypot(x-d,m-p),y=new Xt(new Ye(.018,.018,g),h);y.position.set((d+x)/2,u,(p+m)/2),y.rotation.y=Math.atan2(x-d,m-p),i.add(y)};f(a-r-n,l-o,a+r+n,l-o),f(a-r-n,l+o,a+r+n,l+o),f(a-r,l-o-n,a-r,l+o+n),f(a+r,l-o-n,a+r,l+o+n),ae(i),this.group.add(i),this.strings=i}startPour(){this.state="pour",this.setOverlay(!1),this.strings&&(this.group.remove(this.strings),this.strings=null);let t=this.game.world.terrain,e=this.lotLevel-this.pitDepth,i=this.def.x-this.pit.hx,n=this.def.x+this.pit.hx,r=this.def.z-this.pit.hz,o=this.def.z+this.pit.hz;t.levelRect(i-.01,r-.01,n+.01,o+.01,m=>{t.h[m]=e,t.mat[m]=kt.GRAVEL}),this.floorY=e;let a=Dt(),l=new lt,c=this.pit.hx,h=this.pit.hz,u=this.slabTop-e+.12,f=(m,g,y,M)=>z(m,u,g,a.plywood,l,y,e+u/2,M);f(c*2+.1,.05,this.def.x,this.def.z-h-.025),f(c*2+.1,.05,this.def.x,this.def.z+h+.025),f(.05,h*2,this.def.x-c-.025,this.def.z),f(.05,h*2,this.def.x+c+.025,this.def.z);for(let m=-c;m<=c+.01;m+=1.5)for(let g of[-1,1])z(.06,u+.2,.06,a.wood,l,this.def.x+m,e+(u+.2)/2,this.def.z+g*(h+.09));let d=new lt,p=e+(this.slabTop-e)*.55;for(let m=-c+.25;m<c;m+=.4)z(.025,.025,h*2-.2,a.rebar,d,this.def.x+m,p,this.def.z).castShadow=!1;for(let m=-h+.25;m<h;m+=.4)z(c*2-.2,.025,.025,a.rebar,d,this.def.x,p+.03,this.def.z+m).castShadow=!1;ae(d),l.add(d),ae(l),this.group.add(l),this.formwork=l;let x=new Ye(c*2-.02,1,h*2-.02);x.translate(0,.5,0),this.concrete=qt(x,a.concreteWet,this.group,this.def.x,e,this.def.z),this.concrete.scale.y=.001,this.concrete.visible=!1,this.game.dirt.receivers.add(this)}catchPacket(t){if(this.state!=="pour"||t.mat!=="concrete"||!this.inPit(t.x,t.z,-.05))return!1;let e=this.concreteSurface();return t.y>e+.2?!1:(this.poured+=t.vol,this.game.onPoured?.(this,t.vol),Math.random()<.3&&this.game.dirt.puff(t.x,e,t.z,1,.9,[.62,.62,.6],.25,.2),!0)}concreteSurface(){let t=J(this.poured/this.pourTarget,0,1);return this.floorY+(this.slabTop-this.floorY)*t}updatePour(t){let e=J(this.poured/this.pourTarget,0,1);this.concrete&&(this.concrete.visible=e>.002,this.concrete.scale.y=Math.max(.001,(this.slabTop-this.floorY)*e))}startCure(){this.state="cure",this.cureTimer=0,this.game.dirt.receivers.delete(this)}finishSlab(){let t=Dt();this.formwork&&(this.group.remove(this.formwork),this.formwork=null),this.concrete&&(this.concrete.material=t.concrete);let e=this.game.world.terrain,i=this.def.x-this.pit.hx,n=this.def.x+this.pit.hx,r=this.def.z-this.pit.hz,o=this.def.z+this.pit.hz;e.levelRect(i+.01,r+.01,n-.01,o-.01,a=>{e.h[a]=this.slabTop-.02,e.floor[a]=this.slabTop-.02,e.hard[a]=1,e.mat[a]=kt.BASE}),e.levelRect(i-1.5,r-1.5,n+1.5,o+1.5,(a,l,c)=>{this.inPit(l,c,-.02)||e.h[a]<e.h0[a]-.05&&(e.h[a]=e.h0[a])}),this.slabSupport={x:this.def.x,z:this.def.z,hx:this.pit.hx,hz:this.pit.hz,yaw:0,top:this.slabTop}}startElements(t){this.phaseIndex=t;let e=this.phases[t];this.state=e.id;let i=this.design.W,n=e.elements.length,r=Pe(this.index*31+t),o=Dt();this.laydown&&this.group.remove(this.laydown);let a=new lt;this.group.add(a),this.laydown=a;let l=-(i/2+1),c=-(this.def.lotW/2-.4),h=e.elements.filter(x=>x.kind==="wall"||x.kind==="wall2").length,u=Math.min(.85,(l-c-.5)/Math.max(1,h-1)),f=0,d=0;e.elements.forEach((x,m)=>{let g=Ap(x,this.design),y={e:x,built:g,state:"laydown",obj:g.group,yaw:0,pos:new C,placedPos:null},M=this.toWorld(x.pos[0],x.pos[2]);y.slot={x:M.x,z:M.z,y:this.slabTop+x.pos[1],yaw:this.yaw+x.yaw};let v=x.kind==="roof"||x.kind==="floor",b;if(v&&x.roof==="gable"){let R=d%2?1:-1;b=this.toWorld(R*((l+c)/-2+.3),0),y.stack=0,d++}else v?(b=this.toWorld((l+c)/2-.3,d%2*.25-.12),y.stack=d++):(b=this.toWorld(l-.35-f*u,0),f++);let _=this.game.world.terrain.heightAt(b.x,b.z);if(y.pos.set(b.x,_+.16+(v?y.stack*.45+.3:0),b.z),y.yaw=this.yaw+Math.PI/2+(r()-.5)*.02,y.obj.position.copy(y.pos),y.obj.rotation.y=y.yaw,this.group.add(y.obj),!v||y.stack===0)for(let R of[-1,1]){let A=v?.45:.15,D=z(v?2.4:.6,A,.16,o.wood,a,0,0,0),U=v?(x.W||3)*.3:(x.len||3)*.3;D.position.set(y.pos.x+Math.cos(y.yaw)*R*U,_+A/2,y.pos.z-Math.sin(y.yaw)*R*U),D.rotation.y=y.yaw}let w=y.obj.clone(!0);w.traverse(R=>{R.isMesh&&(R.material=o.ghost,R.castShadow=!1,R.receiveShadow=!1)}),w.position.set(y.slot.x,y.slot.y,y.slot.z),w.rotation.y=y.slot.yaw,w.visible=!1,this.group.add(w),y.ghost=w,this.elements.push(y),this.addCollider(y)});let p=this.toWorld((l+c)/2,0);this.laydownCentre=p,this.game.dirt.puff(p.x,this.lotLevel+.3,p.z,8,2.5,[.6,.55,.48],.4,.5)}activeElements(){let t=this.phases[this.phaseIndex];return t?this.elements.filter(e=>t.elements.includes(e.e)):[]}remaining(){return this.activeElements().filter(t=>t.state!=="placed").length}supportAt(t,e,i=null){let r=this.game.world.terrain.heightAt(t,e);for(let o of this.placedSupports){if(o.el===i)continue;let a=t-o.x,l=e-o.z,c=Math.cos(o.yaw),h=Math.sin(o.yaw),u=a*c-l*h,f=a*h+l*c;Math.abs(u)<=o.hx&&Math.abs(f)<=o.hz&&o.top>r&&(r=o.top)}return r}checkSlot(t){let e=t.slot,i=Math.hypot(t.pos.x-e.x,t.pos.z-e.z),n=Math.abs(An(t.yaw,e.yaw));(t.e.kind==="floor"||t.e.roof==="flat")&&(n=Math.min(n,Math.abs(Math.PI-n)));let r=Math.abs(t.pos.y-e.y);return{dist:i,dyaw:n,dy:r,ok:i<.7&&n<.22&&r<.45,perfect:i<.22&&n<.07}}addCollider(t){if(t.e.kind!=="wall"&&t.e.kind!=="wall2")return;this.removeCollider(t);let e=t.built;t.collider={box:!0,x:t.pos.x,z:t.pos.z,hx:e.half[0],hz:e.half[1]+.04,yaw:t.yaw,top:t.pos.y+e.top},this.game.world.colliders.push(t.collider)}removeCollider(t){if(!t.collider)return;let e=this.game.world.colliders,i=e.indexOf(t.collider);i>=0&&e.splice(i,1),t.collider=null}place(t,e){t.state="placed",t.pos.set(t.slot.x,t.slot.y,t.slot.z),t.yaw=t.slot.yaw,t.obj.position.copy(t.pos),t.obj.rotation.y=t.yaw,t.ghost.visible=!1,t.perfect=e;let i=t.built;this.placedSupports.push({el:t,x:t.slot.x,z:t.slot.z,hx:i.half[0],hz:i.half[1],yaw:t.slot.yaw,top:t.slot.y+i.top}),this.addCollider(t)}startFinish(){this.state="finish",this.finishTimer=0,this.finishSteps=0,this.laydown&&(this.group.remove(this.laydown),this.laydown=null)}updateFinish(t){this.finishTimer+=t;let e=this.game.world.terrain;return this.finishSteps===0&&this.finishTimer>.5&&(this.finishSteps=1,e.levelRect(this.def.x-this.lot.hx,this.def.z-this.lot.hz,this.def.x+this.lot.hx,this.def.z+this.lot.hz,(i,n,r)=>{this.inPit(n,r,.02)||(e.h[i]=e.h0[i],e.mat[i]=kt.GRASS)}),this.addGarden(),this.game.dirt.puff(this.def.x,this.slabTop+1,this.def.z,14,3.5,[.85,.85,.8],.35,.8)),this.finishTimer>2.2}addGarden(){let t=Dt(),e=new lt,i=Pe(this.index*7+3),n=this.game.world.terrain,r=this.design.D;for(let l=r/2+.4;l<this.def.lotD/2+.3;l+=.62){let c=this.toWorld(0,l),h=z(1.1,.06,.55,t.concrete,e,c.x,n.heightAt(c.x,c.z)+.03,c.z);h.rotation.y=this.yaw}let o=t.leafDark;for(let l=0;l<14;l++){let c=i()<.5?-1:1,h=(i()-.5)*(this.design.D+4),u=c*(this.design.W/2+1.5+i()*2),f=this.toWorld(u,h),d=.5+i()*.5,p=qt(new Sn(d,1),i()<.5?t.leaf:o,e,f.x,n.heightAt(f.x,f.z)+d*.6,f.z);p.scale.y=.8}let a=this.toWorld(1.2,this.design.D/2+4.5);z(.08,1,.08,t.steelDark,e,a.x,n.heightAt(a.x,a.z)+.5,a.z),z(.25,.22,.4,t.paintRed,e,a.x,n.heightAt(a.x,a.z)+1.05,a.z).rotation.y=this.yaw,ae(e),this.group.add(e),this.garden=e}serialize(){return{st:this.state,ph:this.state==="delivery"?this.pendingPhase:this.phaseIndex,sp:+this.spoil.toFixed(2),po:+this.poured.toFixed(2),el:this.elements.map(t=>t.state==="placed"?1:0),pf:this.elements.map(t=>t.perfect?1:0)}}};var yo={spoilPerM3:45,pitDone:1500,slabDone:1800,element:300,perfect:200},sc=class{constructor(t){this.game=t,this.plots=Ji.map((e,i)=>new nc(t,e,i)),this.current=0,this.money=0,this.earned=0,this.stats={dug:0,hauled:0,poured:0,lifted:0,perfect:0,built:0},this.cycle=0,this.notifiedWaste=!1,this._measureT=0}get plot(){return this.plots[this.current]||null}start(){let t=this.plot;t&&t.state==="locked"&&t.startDig()}plotNear(t,e){for(let i of this.plots)if(i.inLot(t,e,6))return i;return null}inSpoilYard(t,e){let i=Ue.spoil;return Math.abs(t-i.x)<i.w/2&&Math.abs(e-i.z)<i.d/2}onDeposit(t,e,i){if(this.inSpoilYard(t,e)){let n=this.plot;n&&n.state==="dig"&&(n.spoil+=i),this.stats.hauled+=i,this._spoilPay=(this._spoilPay||0)+i*yo.spoilPerM3,this._spoilVol=(this._spoilVol||0)+i,this._spoilT=.6}}onDug(t){this.stats.dug+=t}onPoured(t,e){this.stats.poured+=e}onConcreteWasted(t){!this.notifiedWaste&&t>0&&(this.notifiedWaste=!0,this.game.hint("Concrete is landing outside the formwork - aim the chute with Q / E."))}pickupCandidate(t){let e=null,i=3;for(let n of this.plots)for(let r of n.elements){if(r.state!=="laydown"&&r.state!=="free"||n.phases[n.phaseIndex]&&!n.phases[n.phaseIndex].elements.includes(r.e))continue;let o=Math.cos(r.yaw),a=Math.sin(r.yaw),l=r.built.lift,c=r.pos.x+l.x*o+l.z*a,h=r.pos.y+l.y,u=r.pos.z-l.x*a+l.z*o,f=Math.hypot(t.x-c,t.z-u),d=t.y-h;if(d<-.6||d>3.2||f>1.6)continue;let p=Math.hypot(f,d*.6);p<i&&(i=p,e=r,r.plot=n)}return e}onHook(t){let e=t.plot;if(e&&e.removeCollider(t),e)for(let i of e.elements)i!==t&&i.ghost&&i.state!=="placed"&&(i.ghost.visible=!1);t.ghost&&(t.ghost.visible=!0),this.game.audio?.play("uiTick",{volume:.5})}onRelease(t){let e=t.plot;if(!e){t.state="free";return}let i=e.checkSlot(t);if(i.ok){e.place(t,i.perfect),this.stats.lifted++;let n=yo.element;i.perfect&&(n+=yo.perfect,this.stats.perfect++),this.pay(n,i.perfect?"Perfect fit!":"Element set",t.pos),this.game.audio?.play(i.perfect?"perfect":"placed",{volume:.8}),this.game.audio?.play("panelDown",{pos:t.pos,volume:.9}),this.game.rig.shake=.3}else t.state="free",e.addCollider(t),t.ghost&&(t.ghost.visible=!1),i.dist<2.5&&this.game.hint(i.dyaw>.22?"Not quite - turn the load with Q / E to match the blue outline.":"Not quite - line it up with the blue outline.")}payMultiplier(){return 1+.25*(this.cycle||0)}pay(t,e,i=null){t=Math.round(t*this.payMultiplier()),this.money+=t,this.earned+=t,this.game.hud?.toast("+"+ln(t),e,"money"),this.game.audio?.play("cash",{volume:.6}),this.game.save?.mark()}update(t){let e=this.plot;if(this._spoilT>0&&(this._spoilT-=t,this._spoilT<=0&&this._spoilPay>0&&(this.pay(this._spoilPay,(this._spoilVol||0).toFixed(1)+" m\xB3 of spoil delivered"),this._spoilPay=0,this._spoilVol=0)),!!e)switch(e.state){case"dig":{this._measureT-=t,this._measureT<=0&&(this._measureT=.25,e.measurePit()),e.dug>=.9&&e.spoil>=e.spoilTarget-.05&&(this.pay(yo.pitDone,"Foundation pit finished"),e.startPour(),this.game.hud?.banner("Pit done!","The crew levelled the floor and set up the formwork. Bring concrete from the plant."),this.game.audio?.play("stageDone",{volume:.8}),this.game.save?.mark(!0));break}case"pour":e.updatePour(t),e.poured>=e.pourTarget&&(e.startCure(),this.game.audio?.play("stageDone",{volume:.8}));break;case"cure":e.cureTimer+=t,e.updatePour(t),e.cureTimer>2.5&&(e.finishSlab(),this.pay(yo.slabDone,"Slab poured"),this.requestDelivery(e,0),this.game.save?.mark(!0));break;case"delivery":break;case"finish":e.updateFinish(t)&&this.completePlot(e);break;case"done":case"locked":break;default:e.remaining()===0&&(e.phaseIndex+1<e.phases.length?(this.requestDelivery(e,e.phaseIndex+1),this.game.audio?.play("stageDone",{volume:.8})):(e.startFinish(),this.game.audio?.play("stageDone",{volume:.8})),this.game.save?.mark(!0))}}requestDelivery(t,e){t.state="delivery",t.pendingPhase=e;let i=t.phases[e].title.toLowerCase().replace("set the ","");this.game.hud?.banner("Delivery on its way","The supplier is bringing the "+i+".",3.5);let n=()=>{t.startElements(e),this.game.hud?.banner("Delivery!","The "+i+" have arrived. Set them with the crane."),this.game.save?.mark(!0)};this.game.delivery?this.game.delivery.dispatch(t,n):n()}completePlot(t){t.state="done",this.stats.built++;let e=t.design.pay;this.pay(e,t.def.name+" handed over"),this.game.onPlotComplete?.(t,e),this.current++,this.current>=this.plots.length?this.current=this.plots.length:this.plot.startDig(),this.game.save?.mark(!0)}objectives(){let t=this.plot;if(!t)return{title:"Valley complete!",sub:"Every plot is built. Thanks for the hard work!",items:[]};let e=[],i="Plot "+t.id+" \xB7 "+t.def.name,n="";switch(t.state){case"dig":n="Dig the foundation pit and haul the spoil away",e.push({text:"Dig the pit (orange area)",progress:J(t.dug/.9,0,1),label:Math.round(J(t.dug/.9,0,1)*100)+"%"}),e.push({text:"Haul spoil to the Spoil Yard",progress:J(t.spoil/t.spoilTarget,0,1),label:t.spoil.toFixed(1)+" / "+t.spoilTarget+" m\xB3"});break;case"pour":n="Load concrete at the plant and pour the slab",e.push({text:"Pour the slab",progress:J(t.poured/t.pourTarget,0,1),label:t.poured.toFixed(1)+" / "+t.pourTarget+" m\xB3"});break;case"delivery":n="The prefab elements are on their way\u2026",e.push({text:"Delivery truck",progress:this.game.delivery?this.game.delivery.progress():1,label:""});break;case"cure":n="The slab is curing\u2026",e.push({text:"Curing",progress:J(t.cureTimer/2.5,0,1),label:""});break;case"finish":n="The finishing crew is at work\u2026",e.push({text:"Finishing",progress:J(t.finishTimer/2.2,0,1),label:""});break;default:{let r=t.phases[t.phaseIndex];if(r){n=r.title+" with the crane";let o=t.activeElements(),a=o.filter(l=>l.state==="placed").length;e.push({text:r.title,progress:a/o.length,label:a+" / "+o.length})}}}return{title:i,sub:n,items:e}}waypoint(){let t=this.plot,e=this.game;if(!t)return null;let i=e.active;if(t.state==="dig")return i&&i.type==="truck"&&i.heap.volume()>4?{x:Ue.spoil.x,z:Ue.spoil.z,label:"Spoil Yard"}:{x:t.def.x,z:t.def.z,label:"Pit"};if(t.state==="pour")return i&&i.type==="mixer"&&i.load<.5?{x:50,z:44,label:"Concrete Plant"}:{x:t.def.x,z:t.def.z,label:"Formwork"};if(t.state==="cure"||t.state==="finish")return null;if(t.state==="delivery"){let r=this.game.delivery;return r&&r.root.visible?{x:r.pos.x,z:r.pos.z,label:"Delivery"}:null}if(!i||i.type!=="crane")return{x:t.def.x,z:t.def.z,label:t.def.name};if(i.load)return{x:i.load.slot.x,z:i.load.slot.z,y:i.load.slot.y,label:"Target"};let n=t.activeElements().find(r=>r.state!=="placed");return n?{x:n.pos.x,z:n.pos.z,y:n.pos.y+n.built.lift.y,label:"Next element"}:null}serialize(){return{cur:this.current,money:this.money,earned:this.earned,stats:this.stats,cycle:this.cycle,plots:this.plots.map(t=>t.serialize())}}restore(t){t&&(this.money=t.money||0,this.earned=t.earned||0,this.stats=Object.assign(this.stats,t.stats||{}),this.current=t.cur||0,this.cycle=t.cycle||0,(t.plots||[]).forEach((e,i)=>{let n=this.plots[i];if(!n||!e)return;n.spoil=e.sp||0,n.poured=e.po||0;let r=e.st;r==="done"?this.fastForward(n,e,!0):r==="dig"?n.startDig():r==="pour"||r==="cure"?(n.startPour(),n.updatePour(0)):r&&r!=="locked"&&this.fastForward(n,e,!1)}))}fastForward(t,e,i){let n=t.spoil;t.startPour(),t.poured=t.pourTarget,t.updatePour(0),t.finishSlab(),t.spoil=n;let r=i?t.phases.length:Math.max(0,e.ph),o=e.el||[],a=0;for(let l=0;l<=Math.min(r,t.phases.length-1);l++){t.startElements(l);for(let c of t.activeElements())(i||l<r||o[a])&&t.place(c,!!(e.pf&&e.pf[a])),a++;if(l===r&&!i)break}i&&(t.startFinish(),t.finishTimer=.6,t.updateFinish(0),t.state="done")}};var rc=class{constructor(t){this.game=t,this.done=new Set,this.off=!1,this.current=null,this.el=null,this.timer=0}steps(){let t=this.game,e=t.excavator,i=t.truck,n=t.mixer,r=t.crane,o=t.jobs.plot,a=t.touch,l=o?o.state:"none",c=o&&!["dig","pour","cure","finish","done","locked"].includes(l),h=Math.hypot(i.pos.x-66,i.pos.z+62)<30;return[{id:"walk",when:l==="dig"&&!t.active,done:()=>t.active===e,text:a?"Walk to the yellow excavator with the left stick and tap GET IN.":"Walk to the excavator (W A S D) and press <kbd>F</kbd> to climb in."},{id:"digmode",when:l==="dig"&&t.active===e&&e.mode==="drive",done:()=>e.mode==="dig",text:a?"Tap DIG to switch the controls to digging.":"Press <kbd>Tab</kbd> to switch to DIG mode."},{id:"lower",when:l==="dig"&&t.active===e&&e.mode==="dig",done:()=>e.fill>.25||i.load()>.5,text:a?"Left stick: arm up/down and swing. Right stick: reach and bucket. Drag the open bucket through the orange area.":"<kbd>S</kbd> lowers the arm, <kbd>\u2191</kbd><kbd>\u2193</kbd> reach out and pull in. Pull the bucket through the <b>orange</b> area."},{id:"scoop",when:l==="dig"&&t.active===e&&e.mode==="dig",done:()=>e.fill>.75||i.load()>.5,text:a?"Push the right stick left to curl the bucket and scoop.":"<kbd>\u2190</kbd> curls the bucket to scoop. Fill it up!"},{id:"dump",when:l==="dig"&&t.active===e&&e.fill>.3,done:()=>i.load()>.4,text:a?"Raise the arm, swing over the truck body and push the right stick right to dump.":"Raise with <kbd>W</kbd>, swing with <kbd>A</kbd> <kbd>D</kbd> over the truck body, dump with <kbd>\u2192</kbd>."},{id:"fill",when:l==="dig"&&i.load()>.4,done:()=>i.load()>6||t.active===i,text:a?"Keep loading. When the truck is full, tap the truck button at the bottom.":"Keep loading! When the truck is full, press <kbd>2</kbd> to jump into it."},{id:"haul",when:l==="dig"&&t.active===i&&i.load()>1,done:()=>h,text:"Drive to the <b>Spoil Yard</b> - follow the blue marker."},{id:"tip",when:l==="dig"&&t.active===i&&h,done:()=>o.spoil>.5,text:a?"Back up to the edge of the pit and push the right stick up to tip.":"Back up to the pit edge and hold <kbd>\u2191</kbd> to tip the body. <kbd>\u2193</kbd> lowers it again."},{id:"repeat",when:l==="dig"&&o.spoil>.5,done:()=>l!=="dig",text:"Dig until the pit bar is full and haul enough spoil. Then the crew sets up the formwork."},{id:"mixer",when:l==="pour"&&t.active!==n&&n.load<1,done:()=>t.active===n,text:a?"Tap the mixer button to take the concrete mixer.":"Press <kbd>3</kbd> to take the concrete mixer."},{id:"load",when:l==="pour"&&t.active===n&&n.load<1,done:()=>n.load>1.5,text:"Drive to the <b>Concrete Plant</b> and stop with the back of the truck under the chute."},{id:"pour",when:l==="pour"&&t.active===n&&n.load>1.5,done:()=>o.poured>1,text:a?"Back up to the formwork. Right stick up pours, left/right swings the chute - the blue ring shows where it lands.":"Back up to the formwork. Hold <kbd>\u2191</kbd> to pour, <kbd>Q</kbd> <kbd>E</kbd> aim the chute (the blue ring shows where it lands)."},{id:"crane",when:c&&t.active!==r,done:()=>t.active===r,text:a?"Tap the crane button and drive it next to the building.":"Press <kbd>4</kbd> for the crane and park it next to the building."},{id:"setup",when:c&&t.active===r&&r.mode==="drive",done:()=>r.mode==="work",text:a?"Tap SETUP to lower the outriggers.":"Press <kbd>Tab</kbd> to lower the outriggers."},{id:"hook",when:c&&t.active===r&&r.mode==="work"&&!r.load,done:()=>!!r.load,text:a?"Move the hook over a panel with the left stick, lower it with the right stick, then tap HOOK.":r.controlScheme==="simple"?"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move the hook, <kbd>\u2191</kbd><kbd>\u2193</kbd> hoist. Lower it onto a panel's lugs and press <kbd>Space</kbd>.":"Slew <kbd>A</kbd><kbd>D</kbd>, boom <kbd>W</kbd><kbd>S</kbd>, telescope <kbd>\u2190</kbd><kbd>\u2192</kbd>, hoist <kbd>\u2191</kbd><kbd>\u2193</kbd>. Hook on over the lugs with <kbd>Space</kbd>."},{id:"place",when:c&&t.active===r&&!!r.load,done:()=>t.jobs.stats.lifted>0,text:a?"Lift it to the blue outline, turn it with \u27F2 \u27F3, lower until it sits, then tap HOOK.":"Lift it to the <b>blue outline</b>, turn it with <kbd>Q</kbd> <kbd>E</kbd>, lower until it sits (it turns green) and press <kbd>Space</kbd>."}]}ensureEl(){if(this.el)return;let t=document.createElement("div");t.className="coach",t.innerHTML='<div class="coach-ic">!</div><div class="coach-t"></div><button class="coach-x" title="Hide tips">\u2715</button>',document.getElementById("ui").appendChild(t),t.querySelector(".coach-x").addEventListener("pointerdown",e=>{e.stopPropagation(),this.off=!0,this.hide(),this.game.audio?.play("uiClose")}),this.el=t,this.textEl=t.querySelector(".coach-t")}hide(){this.el&&this.el.classList.remove("show"),this.current=null}onEnter(){}update(t){if(this.off||!this.game.hud||(this.timer-=t,this.timer>0))return;this.timer=.25;let e=this.steps();for(let n of e)!this.done.has(n.id)&&n.when&&n.done()&&this.done.add(n.id);let i=e.find(n=>!this.done.has(n.id)&&n.when);if(!i){this.hide();return}this.current!==i.id&&(this.ensureEl(),this.current=i.id,this.textEl.innerHTML=i.text,this.el.classList.remove("show"),this.el.offsetWidth,this.el.classList.add("show"))}serialize(){return{d:[...this.done],off:this.off}}restore(t){t&&(this.done=new Set(t.d||[]),this.off=!!t.off)}};var f_=9.81,xs=new C,Rp={x:0,z:0},Bi=class{constructor(t,e){this.game=t,this.type=e.type,this.name=e.name,this.root=new lt,this.root.rotation.order="YXZ",this.body=new lt,this.root.add(this.body),t.scene.add(this.root),this.pos=new C,this.heading=0,this.pitch=0,this.roll=0,this.y=0,this.vy=0,this.vPitch=0,this.vRoll=0,this.speed=0,this.accel=0,this.steer=0,this.yawRate=0,this.engineOn=!1,this.rpm=0,this.engineLoad=0,this.gear=1,this.handbrake=!0,this.occupied=!1,this.colliders=e.colliders||[{x:0,z:0,r:1.5}],this.contacts=e.contacts||[{x:1,z:2},{x:-1,z:2},{x:1,z:-2},{x:-1,z:-2}],this.drive=Object.assign({maxSpeed:12,reverseSpeed:4,accel:2.6,brake:7,wheelbase:4,maxSteer:.6,steerRate:1.8,climb:.62,mass:14},e.drive||{}),this.seat=e.seat||new C(.4,2.4,1.5),this.door=e.door||new C(1.4,0,1.4),this.camHeight=e.camHeight||2.4,this.camDist=e.camDist||11,this.idleTimer=0,this.horn=0,this.beacon=!1,this.bumpCooldown=0,this.distance=0,this.lastSurface="grass",this._out={nx:0,nz:0},this.wheels=[],this.boundR=e.boundR||5}toWorld(t,e,i=Rp){let n=Math.cos(this.heading),r=Math.sin(this.heading);return i.x=this.pos.x+t*n+e*r,i.z=this.pos.z-t*r+e*n,i}toLocal(t,e,i=Rp){let n=Math.cos(this.heading),r=Math.sin(this.heading),o=t-this.pos.x,a=e-this.pos.z;return i.x=o*n-a*r,i.z=o*r+a*n,i}forward(){return{x:Math.sin(this.heading),z:Math.cos(this.heading)}}place(t,e,i){this.pos.set(t,0,e),this.heading=i,this.speed=0,this._settle(1,!0),this.applyTransform()}_settle(t,e=!1){let i=this.game.world.terrain,n=0,r=0,o=0,a=this.contacts.length,l=this._hs||(this._hs=new Float32Array(a));for(let S=0;S<a;S++){let _=this.contacts[S],w=this.toWorld(_.x,_.z),R=i.heightAt(w.x,w.z);this.extraGround&&(R=Math.max(R,this.extraGround(w.x,w.z,R))),l[S]=R,n+=_.x,r+=_.z,o+=R}let c=n/a,h=r/a,u=o/a,f=0,d=0,p=0,x=0;for(let S=0;S<a;S++){let _=this.contacts[S],w=_.x-c,R=_.z-h,A=l[S]-u;f+=w*w,d+=R*R,p+=w*A,x+=R*A}let m=f>1e-6?p/f:0,g=d>1e-6?x/d:0,y=u-m*c-g*h,M=0;for(let S=0;S<a;S++){let _=this.contacts[S],w=y+m*_.x+g*_.z;M=Math.max(M,l[S]-w)}y+=M*.75;let v=Math.atan(g)+J(this.accel*.006,-.03,.03),b=Math.atan(m)+J(-this.yawRate*this.speed*.004,-.04,.04);if(e)this.y=y,this.pitch=v,this.roll=b,this.vy=this.vPitch=this.vRoll=0;else{let S=this.springK||140,_=this.springC||17;this.vy+=((y-this.y)*S-this.vy*_)*t,this.y+=this.vy*t,this.y<y-.08&&(this.y=y-.08,this.vy=Math.max(0,this.vy)),this.y>y+.6&&(this.y=y+.6);let w=(this.springK||140)*.8,R=(this.springC||17)*.9;this.vPitch+=((v-this.pitch)*w-this.vPitch*R)*t,this.pitch+=this.vPitch*t,this.vRoll+=((b-this.roll)*w-this.vRoll*R)*t,this.roll+=this.vRoll*t}this.groundSlope=g,this.groundY=y,this._contactHeights=l}applyTransform(){this.root.position.set(this.pos.x,this.y,this.pos.z),this.root.rotation.set(-this.pitch,this.heading,this.roll,"YXZ"),this.pos.y=this.y}surfaceAt(){let e=this.game.world.terrain.matAt(this.pos.x,this.pos.z);return e===3?"road":e===2?"gravel":e===1?"dirt":e===4?"sand":"grass"}driveWheeled(t,e,i,n){let r=this.drive,o=this.surfaceAt();this.lastSurface=o;let a=o==="road"?.012:o==="gravel"?.03:o==="dirt"||o==="sand"?.06:.045,l=this.speed,c=0,h=Math.abs(this.speed)>.3;e>.02?this.speed<-.3?c=r.brake*e:c=r.accel*e*J(1.15-this.speed/r.maxSpeed,0,1):e<-.02&&(this.speed>.3?c=-r.brake*-e:c=-r.accel*.8*-e*J(1.1+this.speed/r.reverseSpeed,0,1)),n&&(c=-Math.sign(this.speed)*r.brake*1.3);let u=-f_*Math.sin(Math.atan(this.groundSlope||0))*.85;(Math.abs(e)>.02||h)&&(c+=u),this.speed+=c*t,this.speed-=this.speed*(a+Math.abs(this.speed)*.002)*t*3,Math.abs(e)<.02&&!n&&(this.speed=_e(this.speed,0,(.6+a*8)*t)),Math.abs(e)<.02&&Math.abs(this.speed)<.35&&(this.speed=0),n&&Math.abs(this.speed)<.4&&(this.speed=0),this.speed=J(this.speed,-r.reverseSpeed,r.maxSpeed);let f=(this.groundSlope||0)*Math.sign(this.speed);f>r.climb&&(this.speed*=Math.max(0,1-(f-r.climb)*12*t)),this.accel=(this.speed-l)/Math.max(t,1e-4);let d=r.maxSteer*(1-J(Math.abs(this.speed)/r.maxSpeed,0,1)*.55);this.steer=_e(this.steer,-i*d,r.steerRate*t),this.yawRate=this.speed*Math.tan(this.steer)/r.wheelbase,this._integrate(t);let p=r.gears||[0,2.8,5.2,8,11.5,15,19],x=Math.abs(this.speed),m=1;for(;m<p.length-1&&x>p[m];)m++;this.gear=this.speed<-.1?-1:m;let g=p[m-1],y=p[m],M=J((x-g)/(y-g),0,1),v=Math.max(750+Math.abs(e)*500*(x<.5?1:.3),900+M*1250);this.rpm=ye(this.rpm||750,this.engineOn?v:0,6,t),this.engineLoad=ye(this.engineLoad,J(Math.abs(e)*(.55+Math.max(0,f)*2)+(c>0?.2:0),0,1),5,t)}driveTracked(t,e,i,n,r){let o=e*n,a=this.speed,l=(this.groundSlope||0)*Math.sign(o||this.speed),c=o;l>(this.drive.climb||.7)&&(c*=.2),this.speed=_e(this.speed,c,(Math.abs(c)>Math.abs(this.speed)?1.6:3.5)*t),this.accel=(this.speed-a)/Math.max(t,1e-4),this.yawRate=_e(this.yawRate,-i*r*(e<-.1?-1:1),2.2*t),this.trackL=this.speed-this.yawRate*1.15,this.trackR=this.speed+this.yawRate*1.15,this.lastSurface=this.surfaceAt(),this._integrate(t);let h=Math.max(Math.abs(e),Math.abs(i));this.rpm=ye(this.rpm||750,this.engineOn?900+h*900+(this.hydraulicDemand||0)*700:0,5,t),this.engineLoad=ye(this.engineLoad,J(h*.6+(this.hydraulicDemand||0)*.6,0,1),5,t)}_integrate(t){let e=this.pos.x,i=this.pos.z,n=this.heading;this.heading=ho(this.heading+this.yawRate*t);let r=this.forward();if(this.pos.x+=r.x*this.speed*t,this.pos.z+=r.z*this.speed*t,this.distance+=this.speed*t,this.resolveCollisions()){let a=Math.abs(this.speed);a>2.2&&this.bumpCooldown<=0&&(this.game.audio?.play("bump",{pos:this.pos,volume:J(a/8,.3,1)}),this.game.rig.shake=Math.min(1,a/6),this.bumpCooldown=.6);let l=this.pos.x-e,c=this.pos.z-i,h=l*r.x+c*r.z;if(Math.abs(this.speed)*t>1e-5){let u=J(h/(this.speed*t),-.5,1);this.speed*=Math.max(0,u)*.6}Math.abs(this.yawRate)>.01&&Math.abs(h)<1e-4&&(this.heading=n+(this.heading-n)*.5)}this.bumpCooldown>0&&(this.bumpCooldown-=t)}resolveCollisions(){let t=!1,e=this.game.world;for(let i=0;i<2;i++)for(let n of this.colliders){let r=this.toWorld(n.x,n.z);xs.set(r.x,0,r.z);let o=xs.x,a=xs.z,l=e.collide(xs,n.r,this._out);l=this.game.collideWithVehicles(xs,n.r,this)||l,l&&(this.pos.x+=xs.x-o,this.pos.z+=xs.z-a,t=!0)}return t}collideCircle(t,e){let i=t.x-this.pos.x,n=t.z-this.pos.z;if(i*i+n*n>(this.boundR+e)*(this.boundR+e))return!1;let r=!1;for(let o of this.colliders){let a=this.toWorld(o.x,o.z),l=t.x-a.x,c=t.z-a.z,h=e+o.r,u=l*l+c*c;if(u<h*h){let f=Math.sqrt(u)||1e-4;t.x+=l/f*(h-f),t.z+=c/f*(h-f),r=!0}}return r}updateWheels(t){let e=this.game.world.terrain;for(let i of this.wheels){i.spin=(i.spin||0)+this.speed*t/i.r*(i.side||1),i.obj.rotation.x=i.spin,i.steer&&(i.pivot.rotation.y=this.steer*i.steer);let n=this.toWorld(i.x,i.z),r=e.heightAt(n.x,n.z),o=this.y+Math.tan(this.pitch)*i.z+Math.tan(this.roll)*i.x,a=J(r-o,-.16,.16);i.pivot.position.y=i.y+ye(i.pivot.position.y-i.y,a,18,t)}}startEngine(){this.engineOn||(this.engineOn=!0,this.rpm=400,this.game.audio?.play("engineStart",{pos:this.pos,volume:.9}))}stopEngine(){this.engineOn=!1}enter(){this.occupied=!0,this.handbrake=!1,this.startEngine(),this.idleTimer=0}exit(){this.occupied=!1,this.handbrake=!0,Math.abs(this.speed)<3&&(this.speed=0),this.idleTimer=0}doorWorld(){let t=this.toWorld(this.door.x,this.door.z);return{x:t.x,z:t.z}}cabWorld(){this.root.updateMatrixWorld(!0);let t=this.seatObject?this.seatObject.getWorldPosition(new C):this.root.localToWorld(this.seat.clone()),e=this.seatObject?this.seatObject.getWorldQuaternion(new He):this.root.getWorldQuaternion(new He);return{pos:t,quat:e}}focus(){return{pos:this.pos,heading:this.heading,speed:this.speed,height:this.camHeight,follow:!0,cab:this.cabWorld()}}effects(t){let e=this.game.dirt;if(!e)return;if(this.engineOn&&this.exhaust){this._smokeT=(this._smokeT||0)-t;let n=this.engineLoad||0;if(this._smokeT<=0){this._smokeT=.32-n*.22+Math.random()*.1;let r=this.exhaustWorld(),o=.32-n*.12;e.puff(r.x,r.y,r.z,1,.35+n*.5,[o,o,o*1.02],.18+n*.3,1.4)}}let i=Math.abs(this.speed);if(i>4&&(this.lastSurface==="dirt"||this.lastSurface==="gravel"||this.lastSurface==="sand")&&(this._dustT=(this._dustT||0)-t*i*.25,this._dustT<=0)){this._dustT=1;let n=this.toWorld((Math.random()-.5)*2,-2.5,{});e.puff(n.x,this.pos.y+.2,n.z,1,1.6,[.62,.55,.45],.22,.3)}}exhaustWorld(){let t=this.exhaust,e=this._exv||(this._exv=new C);return e.copy(t.pos),(t.parent||this.root).updateMatrixWorld(!1),e.applyMatrix4((t.parent||this.root).matrixWorld)}baseUpdate(t){this.effects(t),this.occupied||(this.engineOn&&(this.idleTimer+=t,this.idleTimer>25&&this.stopEngine()),this.rpm=ye(this.rpm,this.engineOn?750:0,3,t),this.engineLoad=ye(this.engineLoad,0,3,t))}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm}}serialize(){return{x:+this.pos.x.toFixed(2),z:+this.pos.z.toFixed(2),h:+this.heading.toFixed(3)}}restore(t){t&&this.place(t.x,t.z,t.h)}};var Hi={wheelR:.53,axles:[2.75,-1.3,-2.7],trackX:1.02};function mu(){return[{x:0,z:3.3,r:1.25},{x:0,z:1.3,r:1.25},{x:0,z:-.8,r:1.25},{x:0,z:-2.8,r:1.25}]}function vo(){let s=[];for(let t of Hi.axles)for(let e of[Hi.trackX,-Hi.trackX])s.push({x:e,z:t});return s}function _o(s,t,e={}){let i=Dt(),n=s.body,r=new lt;n.add(r);for(let h of[.48,-.48])z(.22,.3,7.6,i.steelDark,r,h,.98,-.3);for(let h of[-3.6,-2,-.4,1.2,2.6])z(.96,.12,.14,i.steelDark,r,0,.98,h);for(let h of[1.02,-1.02])z(.66,.06,2.75,i.steelDark,r,h,1.36,-2),z(.66,.4,.06,i.black,r,h,1.17,-3.4);hn(.3,1.2,14,i.steel,r,.85,.95,.6),z(.5,.45,.7,i.black,r,-.85,.95,.6),hn(.15,.9,10,i.steelDark,r,-.75,.86,-.6),z(2.3,.12,.12,i.steelDark,r,0,.62,-3.95);for(let h of[.95,-.95])z(.3,.12,.05,i.tailLens,r,h,.85,-4),z(.05,.3,.05,i.steelDark,r,h*.6,.75,-3.95);let o=new lt;o.position.set(0,0,3.2),n.add(o),Fe(2.45,1.5,1.9,.14,t,o,0,1.92,0),Fe(2.45,.62,1.9,.1,t,o,0,2.95,-.05);let a=z(2.2,.95,.05,i.glassDark,o,0,2.86,.94);a.rotation.x=-.08;for(let h of[1,-1])z(.05,.75,1,i.glassDark,o,h*1.23,2.86,.25),z(.04,.95,.04,i.black,o,h*1.23,2,-.05),z(.05,.06,.25,i.steel,o,h*1.25,2.25,.5),z(.05,.05,.5,i.black,o,h*1.35,2.9,.8).rotation.y=h*.4,z(.06,.55,.28,i.black,o,h*1.55,2.75,.85),z(.5,.05,.3,i.steel,o,h*1.05,.72,.3),z(.5,.05,.3,i.steel,o,h*1.05,1.05,.3);z(1.5,.7,.06,i.black,o,0,1.75,.97);for(let h=0;h<6;h++)z(1.4,.03,.03,i.steel,o,0,1.47+h*.11,1).castShadow=!1;Fe(2.5,.38,.32,.06,i.steelDark,o,0,.95,.9);for(let h of[1,-1])z(.42,.18,.06,i.lightLens,o,h*.85,1.02,1.06),z(.18,.1,.06,i.beacon,o,h*1.12,1.02,1.06);z(2.3,.06,.32,t,o,0,3.32,1).rotation.x=-.15,s.beaconMesh=un(ge(.1,.12,.18,12,i.beacon,o,.6,3.37,-.3)),s.beaconMesh2=un(ge(.1,.12,.18,12,i.beacon,o,-.6,3.37,-.3)),ge(.08,.08,1.7,10,i.steel,n,-1.05,2.7,2.15),s.exhaust={pos:new C(-1.05,3.6,2.15),parent:null},ge(.16,.16,.9,12,i.black,n,1.05,2.9,2.15);let l=new Kt({map:er(e.brand||"HARDHAT",{color:e.brandColor||"#1b1b1b",font:"900 70px Arial Black, Arial, sans-serif"}),transparent:!0,roughness:.5});for(let h of[1,-1]){let u=new Xt(new Be(1.1,.28),l);u.position.set(h*1.235,1.8,3.35),u.rotation.y=h*Math.PI/2,n.add(u)}ae(r),z(.5,.12,.5,i.seat,o,.55,1.95,-.25);let c=ge(.2,.2,.04,16,i.black,o,.55,2.35,.45);c.rotation.x=-1,s.seatObject=new we,s.seatObject.position.set(.55,2.75,-.05),o.add(s.seatObject);for(let h=0;h<Hi.axles.length;h++){let u=Hi.axles[h];for(let f of[1,-1]){let d=new lt;d.position.set(f*Hi.trackX,Hi.wheelR,u),d.userData.keep=!0,n.add(d);let p=h===0?.42:.68,x=$l(i,Hi.wheelR,p,{rimMat:e.rimMat});d.add(x),s.wheels.push({obj:x,pivot:d,r:Hi.wheelR,x:f*Hi.trackX,z:u,y:Hi.wheelR,steer:h===0?1:0})}z(1.9,.14,.14,i.steelDark,n,0,Hi.wheelR,u)}}var oc=class extends Bi{constructor(t){super(t,{type:"truck",name:"Dump Truck",colliders:mu(),contacts:vo(),drive:{maxSpeed:15,reverseSpeed:4.5,accel:2.4,brake:7,wheelbase:4.75,maxSteer:.6,steerRate:1.6},door:new C(2,0,3.3),camHeight:2.8,camDist:13,boundR:5}),this.springK=120,this.springC=14,this.tip=0,this.tipVel=0,this.capacity=10,this.flowOut=[],this.outRate=0,this.build(),t.dirt.receivers.add(this)}build(){let t=Dt();_o(this,t.paintOrange,{brand:"HARDHAT",rimMat:t.rim});let e=new lt;e.position.set(0,1.32,-3.78),e.userData.keep=!0,this.body.add(e),this.bed=e;let i=t.paintYellow,n=5.35,r=2.38,o=1.2;this.bedDim={L:n,W:r,H:o,floor:.12},z(r,.12,n,t.steelDark,e,0,.06,n/2);for(let h of[1,-1]){z(.08,o,n,i,e,h*(r/2-.04),o/2+.1,n/2),z(.14,.12,n,i,e,h*(r/2+.02),o+.12,n/2);for(let u=1;u<6;u++)z(.06,o-.2,.08,i,e,h*(r/2+.03),o/2+.1,u*(n/6))}z(r,o+.25,.1,i,e,0,(o+.25)/2+.1,n-.05),z(r,.08,.7,i,e,0,o+.38,n+.3);for(let h of[.48,-.48])z(.16,.16,n,t.steelDark,e,h,-.08,n/2);let a=new lt;a.position.set(0,o+.1,0),e.add(a),z(r-.04,o,.08,i,a,0,-o/2,-.05);for(let h of[-.7,0,.7])z(.08,o-.1,.06,i,a,h,-o/2,-.11);this.gate=a;let l=9,c=21;this.heap=new tc(l,c,(r-.16)/l,t.dirt),this.heap.mesh.scale.z=(n-.15)/(c*this.heap.cell),this.heap.mesh.position.set(0,.13,n/2),e.add(this.heap.mesh),this.ram=new ki(this.body,t,.12,.08,t.steelDark),this.gate.userData.keep=!0,this.heap.mesh.userData.keep=!0,ae(this.bed),ae(this.body),this._ramA=new C(0,.95,.75),this._ramB=new C,this._inv=new jt,this._lp=new C}catchPacket(t){if(t.mat==="concrete")return!1;let e=this._lp.set(t.x,t.y,t.z);if(Math.abs(t.x-this.pos.x)>7||Math.abs(t.z-this.pos.z)>7)return!1;this._inv.copy(this.bed.matrixWorld).invert(),e.applyMatrix4(this._inv);let{L:i,W:n,floor:r}=this.bedDim;if(Math.abs(e.x)>n/2-.05||e.z<.05||e.z>i-.08)return!1;let o=(e.z-i/2)/this.heap.mesh.scale.z,a=r+this.heapHeight(e.x,o);return e.y>a+.12||e.y<r-.6||this.heap.volume()>this.capacity*1.18?!1:(this.heap.addAt(e.x,o,t.vol),t.mat!==kt.DIRT&&t.mat!==kt.GRASS?this.heap.mat=t.mat:this.heap.volume()<.3&&(this.heap.mat=kt.DIRT),this.game.audio?.play("dirtThud",{pos:this.pos,volume:J(t.vol*12,.2,.7)}),!0)}heapHeight(t,e){let i=this.heap,n=J(Math.floor(t/i.cell+i.nx/2),0,i.nx-1),r=J(Math.floor(e/i.cell+i.nz/2),0,i.nz-1);return i.h[r*i.nx+n]}load(){return this.heap.volume()}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0;if(e){let d=e.axis("move"),p=e.axis("tool"),x=e.axis("aux");i=d.y,n=d.x,r=e.down("action"),o=p.y||x.x}let a=this.heap.volume(),l=this.engineBoost||1;this.drive.accel=2.5*l/(1+a/14),this.drive.maxSpeed=this.tip>.06?2.2:15*(.85+.15*l),this.driveWheeled(t,i,n,r||!this.occupied&&!0),this.tipVel=_e(this.tipVel,o*(o>0?.24:.36),1.5*t);let c=this.tip;this.tip=J(this.tip+this.tipVel*t,0,.9),(this.tip===0||this.tip===.9)&&(this.tipVel=0),this.tipMoving=Math.abs(this.tip-c)>1e-5,this.bed.rotation.x=-this.tip,this.gate.rotation.x=Math.min(this.tip*1.15,1.1),this._settle(t),this.applyTransform(),this.updateWheels(t),this.root.updateMatrixWorld(!0),this.bed.updateMatrix(),this._ramB.set(0,-.05,3.9).applyMatrix4(this.bed.matrix),this.ram.set(this._ramA,this._ramB,.9),this.heap.tip(t,this.tip,this.flowOut);let h=0;if(this.flowOut.length){let d=this.bed.matrixWorld,p=Math.sin(this.heading)*this.speed,x=Math.cos(this.heading)*this.speed;this._acc=this._acc||new Float32Array(3);for(let m of this.flowOut){let g=J(Math.floor(m.x/this.bedDim.W*3+1.5),0,2);this._acc[g]+=m.vol,h+=m.vol}for(let m=0;m<3;m++)if(this._acc[m]>.035){let g=(m-1)*.7,y=this._lp.set(g,.35,-.25).applyMatrix4(d),M=this._lp2||(this._lp2=new C);M.set(0,0,-1).transformDirection(d),this.game.dirt.emit(y.x,y.y,y.z,p+M.x*1.1,-.2,x+M.z*1.1,this._acc[m],this.heap.mat,this),this._acc[m]=0}}this.outRate=ye(this.outRate,h/t,6,t),this.heap.syncMesh(0);let u=Dt();this.heap.mesh.material=this.heap.mat===kt.GRAVEL?u.gravel:this.heap.mat===kt.SAND?u.sand:u.dirt;let f=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9)):.1;this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=f)}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm,load:this.heap.volume(),capacity:this.capacity,tip:this.tip,mat:this.heap.mat}}serialize(){return{...super.serialize(),heap:Array.from(this.heap.h,t=>Math.round(t*100)),hm:this.heap.mat,tip:+this.tip.toFixed(3)}}restore(t){if(super.restore(t),!!t){if(t.heap&&t.heap.length===this.heap.h.length)for(let e=0;e<t.heap.length;e++)this.heap.h[e]=t.heap[e]/100;this.heap.mat=t.hm??kt.DIRT,this.heap.dirty=!0,this.tip=t.tip||0}}};var ac=class extends Bi{constructor(t){super(t,{type:"delivery",name:"Delivery",colliders:[],contacts:vo(),boundR:0});let e=Dt();_o(this,e.paintGreen,{brand:"VALLEY PREFAB",brandColor:"#ffffff",rimMat:e.rim});let i=this.body;z(2.45,.16,6.4,e.wood,i,0,1.42,-1);for(let n of[1,-1])for(let r=-4;r<=2;r+=1.5)z(.08,.9,.08,e.steelDark,i,n*1.18,1.95,r);this.cargo=z(2.2,1.4,5.6,new Kt({color:3894927,roughness:.8}),i,0,2.2,-1.1),this.cargo.userData.keep=!0,ae(i),this.springK=120,this.springC=14,this.root.visible=!1,this.state="idle",this.path=[],this.target=0}dispatch(t,e){let n=t.def.access.x,r=t.def.access.z<0?-1:1;this.plot=t,this.onArrive=e,Math.abs(t.def.access.z)>6?(this.path=[{x:-104,z:1.9},{x:-54,z:1.9},{x:-51.6,z:-6},{x:-51.6,z:t.def.access.z},{x:-51.6,z:t.def.access.z-10},{x:-51.6,z:-86}],this.stopIndex=3):(this.path=[{x:-104,z:1.9},{x:n-6,z:1.9},{x:n+2,z:1.9},{x:112,z:1.9}],this.stopIndex=2),this.place(this.path[0].x,this.path[0].z,Math.PI/2),this.root.visible=!0,this.cargo.visible=!0,this.engineOn=!0,this.rpm=900,this.target=1,this.state="driving",this.waitT=0,this.side=r}progress(){if(this.state!=="driving"||!this.path.length)return 1;let t=this.path[this.stopIndex],e=Math.hypot(t.x-this.path[0].x,t.z-this.path[0].z)+1;return J(1-Math.hypot(t.x-this.pos.x,t.z-this.pos.z)/e,0,1)}update(t){if(this.state==="idle")return;this.baseUpdate(t),this.occupied=!0;let e=0,i=0;if(this.state==="driving"||this.state==="leaving"){let n=this.path[this.target],r=n.x-this.pos.x,o=n.z-this.pos.z,a=Math.hypot(r,o),l=Math.atan2(r,o),c=An(this.heading,l);i=J(-c*2.2,-1,1);let h=this.state==="driving"&&this.target===this.stopIndex,u=h?J(a*.7,0,13):Math.abs(c)>.4?5:13;if(e=this.speed<u?.8:this.speed>u+1?-.6:0,a<(h?1.2:4)&&(h?(this.state="unloading",this.speed=0,this.waitT=0):this.target++,this.target>=this.path.length)){this.state="idle",this.root.visible=!1,this.engineOn=!1;return}}else this.state==="unloading"&&(this.waitT+=t,e=0,this.waitT>1.2&&this.cargo.visible&&(this.cargo.visible=!1,this.game.audio?.play("panelDown",{pos:this.pos,volume:.8}),this.onArrive&&this.onArrive()),this.waitT>3&&(this.state="leaving",this.target=this.stopIndex+1));this.driveWheeled(t,e,i,this.state==="unloading"),this._settle(t),this.applyTransform(),this.updateWheels(t)}collideCircle(){return!1}resolveCollisions(){return!1}};var Mo=class{constructor(t,e,i){if(this.game=t,this.kind=e,this.group=new lt,Object.assign(this,xo(this.group,i)),this.pos=new C,this.home=new C,this.heading=0,this.homeHeading=0,this.speed=0,this.phase=Math.random()*10,this.walk=0,this.state="idle",e==="shovel"||e==="rake"){let n=Dt(),r=new lt;ge(.02,.02,1.4,6,n.wood,r,0,-.1,0),e==="shovel"?z(.24,.3,.03,n.steelWorn,r,0,-.85,.02):z(.4,.05,.06,n.steelWorn,r,0,-.8,.04),r.position.set(0,-.55,.05),r.rotation.x=.25,ae(r),this.armR.add(r)}t.scene.add(this.group),this.group.visible=!1}setHome(t,e,i){this.home.set(t,0,e),this.homeHeading=i,this.group.visible||(this.pos.set(t,this.ground(t,e),e),this.heading=i),this.group.visible=!0}ground(t,e){return this.game.groundAt(t,e)}update(t,e){if(!this.group.visible)return;let i=this.game,n=null,r=1e9;for(let p of i.vehicles){let x=Math.hypot(p.pos.x-this.pos.x,p.pos.z-this.pos.z)-p.boundR*.55;x<r&&(r=x,n=p)}let o=this.home.x,a=this.home.z;if(n&&r<3.5){let p=this.pos.x-n.pos.x,x=this.pos.z-n.pos.z,m=Math.hypot(p,x)||1;o=this.pos.x+p/m*4,a=this.pos.z+x/m*4,this.state="dodge"}else if(this.kind==="banksman"&&e&&e.load&&e.mode==="work"){let p=e.load.slot,x=p.x-e.pos.x,m=p.z-e.pos.z,g=Math.hypot(x,m)||1;o=p.x+m/g*4.5,a=p.z-x/g*4.5,this.state="signal"}else this.state="idle";let l=o-this.pos.x,c=a-this.pos.z,h=Math.hypot(l,c),u=h>.4?Math.min(this.state==="dodge"?3.2:1.6,h*1.5):0;this.speed=ye(this.speed,u,6,t),h>.05&&(this.pos.x+=l/h*this.speed*t,this.pos.z+=c/h*this.speed*t),i.world.collide(this.pos,.35),this.pos.y=this.ground(this.pos.x,this.pos.z);let f=this.homeHeading;this.speed>.2?f=Math.atan2(l,c):this.state==="signal"&&e?f=Math.atan2(e.hook.x-this.pos.x,e.hook.z-this.pos.z):this.kind!=="banksman"&&i.active&&Math.hypot(i.active.pos.x-this.pos.x,i.active.pos.z-this.pos.z)<25&&(f=Math.atan2(i.active.pos.x-this.pos.x,i.active.pos.z-this.pos.z)),this.heading=Js(this.heading,f,4,t),this.phase+=t,this.walk+=t*this.speed*3.2;let d=Math.sin(this.walk)*J(this.speed/1.6,0,1)*.6;if(this.legL.rotation.x=d,this.legR.rotation.x=-d,this.state==="signal"&&this.speed<.3)this.armL.rotation.set(0,0,-2.6+Math.sin(this.phase*2)*.15),this.armR.rotation.set(-1.2+Math.sin(this.phase*3)*.5,0,0);else if(this.speed<.3&&(this.kind==="shovel"||this.kind==="rake")){let p=Math.sin(this.phase*1.7);this.armR.rotation.set(-.5+p*.35,0,0),this.armL.rotation.set(-.7+p*.3,0,-.2),this.body.rotation.x=.15+p*.08}else this.armL.rotation.set(-d*.8,0,0),this.armR.rotation.set(d*.8,0,0),this.body.rotation.x=0;this.head.rotation.y=Math.sin(this.phase*.4)*.4,this.group.position.copy(this.pos),this.group.rotation.y=this.heading}},lc=class{constructor(t){this.game=t;let e=Dt(),i=new Kt({color:14217256,roughness:.6}),n=new Kt({color:16053492,roughness:.35});this.workers=[new Mo(t,"shovel",{}),new Mo(t,"rake",{vest:i}),new Mo(t,"banksman",{vest:i,hat:n})],this.plot=null,this.state=""}update(t){let e=this.game,i=e.jobs.plot;(i!==this.plot||i&&i.state!==this.state)&&(this.plot=i,this.state=i?i.state:"",this.place(i));for(let n of this.workers)n.update(t,e.crane)}place(t){if(!t||t.state==="done"||t.state==="locked"){for(let o of this.workers)o.group.visible=!1;return}let e=t.design.W,i=t.design.D,n={dig:[[e/2+1.6,-i/2-1.2],[-e/2-1.4,-i/2+1],[e/2+2.5,i/2+2]],pour:[[e/2+1.2,0],[-e/2-1.2,-i/4],[e/2+2.5,i/2+2.5]],other:[[e/2+2.2,-i/2-1.5],[-e/2-1,-i/2-1.6],[e/2+1.8,i/2+1.8]]},r=n[t.state]||n.other;this.workers.forEach((o,a)=>{let[l,c]=r[a],h=t.toWorld(l,c),u=t.toWorld(0,0);o.setHome(h.x,h.z,Math.atan2(u.x-h.x,u.z-h.z))})}};var Gi=5.2,ji=2.7,cc=1.3,or=new C(-.2,.62,.95),p_=1,Vi={boom:[-.7,1.05],stick:[.42,2.62],bucket:[-.95,2.7]},hc=[];for(let s of[-.36,0,.36])for(let[t,e,i]of[[.42,.28,.3],[.82,.3,.3],[1.14,.12,.26]])hc.push({p:new C(s,e,t),r:i});var uc=class extends Bi{constructor(t){super(t,{type:"excavator",name:"Excavator",colliders:[{x:.85,z:1.35,r:.95},{x:-.85,z:1.35,r:.95},{x:.85,z:-1.35,r:.95},{x:-.85,z:-1.35,r:.95}],contacts:(()=>{let e=[];for(let i of[1.15,-1.15])for(let n of[-1.7,-.85,0,.85,1.7])e.push({x:i,z:n});return e})(),drive:{climb:.8},door:new C(2.2,0,.6),camHeight:3,camDist:13,boundR:3.5}),this.springK=220,this.springC=30,this.swing=0,this.boomElev=.4,this.stickAng=2.2,this.bucketAng=2.2,this.vel={swing:0,boom:0,stick:0,bucket:0,r:0,y:0,phi:0},this.mode="drive",this.controlScheme="simple",this.fill=0,this.fillMat=kt.DIRT,this.capacity=1.2,this.prevWant=0,this.prevHard=0,this.resist=0,this.spillAcc=0,this.digRate=0,this.spillRate=0,this.trackOffL=0,this.trackOffR=0,this.hydraulicDemand=0,this.lastTeeth=new C,this.mouth=new C,this.target={r:0,y:0,phi:0},this._spheres=hc.map(e=>({x:0,y:0,z:0,r:e.r})),this._v=new C,this._carve={removed:0},this.build(),this.applyArm()}build(){let t=Dt(),e=t.paintYellow,i=this.body,n=new lt;i.add(n);for(let M of[1,-1]){let v=M*1.15;z(.42,.42,3.1,t.steelDark,n,v,.44,0),z(.2,.3,2.6,t.steelDark,n,v-M*.25,.5,0),je(.37,.46,18,t.steelDark,n,v,.445,-1.72),je(.37,.46,18,t.steelDark,n,v,.445,1.72);for(let b=0;b<5;b++)je(.11,.4,10,t.steel,n,v,.19,-1.15+b*.575);for(let b of[-.6,.6])je(.09,.3,8,t.steel,n,v,.72,b);je(.18,.5,8,t.steelWorn,n,v,.445,-1.72)}z(1.5,.45,2.1,t.steelDark,n,0,.62,0),ge(.95,.95,.14,24,t.steelDark,n,0,.92,0),z(2.6,.55,.12,e,n,0,.35,2.38),z(2.5,.08,.14,t.steelWorn,n,0,.08,2.4);for(let M of[1,-1]){let v=z(.12,.12,.7,e,n,M*.7,.42,2.05);v.rotation.x=.15}ae(n);let r=new Ye(.6,.06,.19),o=new Ye(.6,.05,.035);o.translate(0,-.05,0);let a=m_(r,o);this.trackLen=2*3.44+2*Math.PI*.395,this.shoeCount=Math.round(this.trackLen/.205),this.shoes=[];for(let M of[1,-1]){let v=new nn(a,t.steelWorn,this.shoeCount);v.castShadow=!0,v.receiveShadow=!0,v.position.x=M*1.15,v.frustumCulled=!1,i.add(v),this.shoes.push(v)}this._layTracks();let l=new lt;l.position.y=p_,l.userData.keep=!0,i.add(l),this.house=l;let c=new lt;l.add(c),z(2.5,.24,3.75,t.steelDark,c,0,.12,-.35),Fe(2.5,.95,.85,.2,e,c,0,.7,-2.02);let h=new Xt(new Be(2.3,.32),t.hazard);h.position.set(0,.62,-2.455),h.rotation.y=Math.PI,c.add(h),Fe(1.45,.78,1.95,.12,e,c,-.5,.62,-.9);for(let M=0;M<5;M++)z(.9,.02,.06,t.black,c,-.5,1.02,-1.5+M*.22).castShadow=!1;Fe(.95,.68,1.15,.1,e,c,-.74,.56,.82),ge(.07,.07,.6,10,t.black,c,-.95,1.3,-.55),ge(.09,.09,.08,10,t.steel,c,-.95,1.6,-.55),this.exhaust={pos:new C(-.95,1.7,-.55),parent:l};let u=new Kt({map:er("HV 220",{color:"#1b1b1b"}),transparent:!0,roughness:.5});for(let M of[1,-1]){let v=new Xt(new Be(1.2,.3),u);v.position.set(M*1.26,.82,-1.25),v.rotation.y=M*Math.PI/2,c.add(v)}let f=new lt;f.position.set(.72,.24,.55),c.add(f),z(.98,1.62,1.48,t.glassDark,f,0,.83,0);let d=[[.47,.72],[-.47,.72],[.47,-.72],[-.47,-.72]];for(let[M,v]of d)z(.07,1.64,.07,e,f,M,.83,v);Fe(1.04,.12,1.56,.04,e,f,0,1.68,-.02),z(1,.36,1.5,e,f,0,.18,0),z(.07,.07,1.46,e,f,.47,1,0),z(.02,.05,.2,t.steel,f,.5,.95,.2),z(.3,.05,.25,t.steel,c,1.32,.05,.6),z(.5,.12,.5,t.seat,f,0,.5,-.2),z(.5,.6,.12,t.seat,f,0,.82,-.45);for(let M of[-1.7,-.2])ge(.025,.025,.45,6,t.steel,c,-.4,1.25,M);let p=hn(.025,1.5,6,t.steel,c,-.4,1.47,-.95);p.castShadow=!1,this.beaconMesh=ge(.09,.11,.16,12,t.beacon,f,-.3,1.82,-.5),un(this.beaconMesh),this.seatObject=new we,this.seatObject.position.set(.72,1.88,.58),l.add(this.seatObject),z(.7,.5,.6,t.steelDark,c,or.x,or.y-.15,or.z-.1),ae(c);let x=new lt;x.position.copy(or),l.add(x),this.boom=x,Yl([[-.35,-.25],[.4,-.4],[2.35,.42],[5.25,-.2],[5.42,.12],[5.2,.42],[2.6,1.22],[.25,.45],[-.4,.18]],.56,e,x,0,0,0,.03),je(.17,.7,14,t.steelDark,x,0,0,0),je(.15,.62,14,t.steelDark,x,0,0,Gi),z(.58,.04,.6,t.black,x,0,.92,2.55).rotation.x=-.32;let m=new lt;m.position.set(0,0,Gi),x.add(m),this.stick=m,Yl([[-.85,.32],[-.62,.6],[.3,.3],[2.75,.16],[2.8,-.12],[.05,-.3],[-.82,-.02]],.42,e,m,0,0,0,.02),je(.13,.5,12,t.steelDark,m,0,0,ji);let g=new lt;g.position.set(0,0,ji),m.add(g),this.bucket=g,this.buildBucket(g,t),this.rams={boomL:new ki(l,t,.1,.055),boomR:new ki(l,t,.1,.055),stick:new ki(x,t,.1,.055),bucket:new ki(m,t,.085,.045)};let y=new ri(1,14,10);this.fillMesh=qt(y,t.dirt,g,0,.36,.7),this.fillMesh.visible=!1,this.fillMesh.userData.keep=!0,m.userData.keep=!0,g.userData.keep=!0,ae(g),ae(m),ae(x)}buildBucket(t,e){let i=[[0,0],[-.06,.3],[.12,.6],[.52,.78],[.94,.64],[1.2,.34],[1.3,.08],[cc+.02,-.02]],n=1.16,r=[],o=[];for(let c=0;c<i.length;c++){let[h,u]=i[c];r.push(-n/2,u,h,n/2,u,h)}for(let c=0;c<i.length-1;c++){let h=c*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let a=new me;a.setAttribute("position",new Bt(r,3)),a.setIndex(o),a.computeVertexNormals();let l=e.paintYellow.clone();l.side=Ze,qt(a,l,t);for(let c of[-1,1])Yl(i,.04,e.paintYellow,t,c*(n/2+.02),0,0);z(n+.06,.05,.16,e.steelWorn,t,0,.02,cc-.06);for(let c=0;c<5;c++)z(.09,.07,.26,e.steelWorn,t,-.46+c*.23,0,cc+.1).scale.set(1,1,1);for(let c of[-1,1])z(.05,.4,.4,e.steelDark,t,c*.2,.15,.02);je(.1,.5,10,e.steelDark,t,0,0,0)}_layTracks(){let t=new we,e=this.trackLen,i=.395,n=.445,r=1.72;for(let o=0;o<2;o++){let a=this.shoes[o],l=o===0?this.trackOffL:this.trackOffR;for(let c=0;c<this.shoeCount;c++){let h=((c/this.shoeCount*e+l)%e+e)%e,u,f,d;if(h<2*r)f=r-h,u=n-i,d=0;else if((h-=2*r)<Math.PI*i){let p=h/i;f=-r-Math.sin(p)*i,u=n-Math.cos(p)*i,d=-p}else if((h-=Math.PI*i)<2*r)f=-r+h,u=n+i,d=Math.PI;else{h-=2*r;let p=h/i;f=r+Math.sin(p)*i,u=n+Math.cos(p)*i,d=Math.PI-p}t.position.set(0,u,f),t.rotation.set(d,0,0),t.updateMatrix(),a.setMatrixAt(c,t.matrix)}a.instanceMatrix.needsUpdate=!0}}applyArm(){this.house.rotation.y=this.swing,this.boom.rotation.x=-this.boomElev,this.stick.rotation.x=this.stickAng,this.bucket.rotation.x=this.bucketAng}_updateRams(){let t=this.rams,e=this._v;this.boom.updateMatrix(),this.stick.updateMatrix(),this.bucket.updateMatrix();for(let[r,o]of[[t.boomL,.3],[t.boomR,-.3]]){let a=new C(or.x+o,.35,or.z+.6);e.set(o,-.34,2.05).applyMatrix4(this.boom.matrix),r.set(a,e.clone(),1.5)}let i=new C(0,1.08,2.4);e.set(0,.55,-.72).applyMatrix4(this.stick.matrix),t.stick.set(i,e.clone(),1.6);let n=new C(0,.42,.05);e.set(0,.62,.05).applyMatrix4(this.bucket.matrix),t.bucket.set(n,e.clone(),1.1)}fk(t=this.boomElev,e=this.stickAng,i=this.bucketAng){let n=t-e,r=n-i,o=Gi*Math.cos(t),a=Gi*Math.sin(t),l=o+ji*Math.cos(n),c=a+ji*Math.sin(n);return{r:l,y:c,phi:r,sig:n}}ik(t,e,i){let n=Math.hypot(t,e);n=J(n,Math.abs(Gi-ji)+.6,Gi+ji-.05);let r=Math.atan2(e,t),o=Math.acos(J((Gi*Gi+n*n-ji*ji)/(2*Gi*n),-1,1)),a=Math.acos(J((Gi*Gi+ji*ji-n*n)/(2*Gi*ji),-1,1)),l=r+o,c=Math.PI-a,h=l-c-i;return{b:l,s:c,k:h}}enter(){super.enter();let t=this.fk();this.target.r=t.r,this.target.y=t.y,this.target.phi=t.phi}setMode(t){this.mode=t;let e=this.fk();this.target.r=e.r,this.target.y=e.y,this.target.phi=e.phi,this.game.audio?.play("lever",{volume:.6})}update(t,e){this.baseUpdate(t);let i=0,n=0,r={swing:this.swing,b:this.boomElev,s:this.stickAng,k:this.bucketAng},a=this.game.world.terrain.carveSpheres(this._shell(),0,this._before||(this._before={}),!0);r.want=a.want,r.hard=a.hardPen;let l={up:0,reach:0,curl:0,swing:0};if(e){e.consume("mode")&&this.setMode(this.mode==="drive"?"dig":"drive");let d=e.axis("move"),p=e.axis("tool");this.mode==="drive"?(i=d.y,n=d.x,l={up:p.y,reach:0,curl:p.x,swing:0}):l={up:d.y,reach:p.y,curl:p.x,swing:-d.x}}this.driveTracked(t,i,n,1.7,.55),this.trackOffL+=(this.trackL||0)*t,this.trackOffR+=(this.trackR||0)*t,Math.abs(this.trackL||0)+Math.abs(this.trackR||0)>.01&&this._layTracks();let c=(1-this.resist*.6)*(this.speedBoost||1),h=5*t,u=this.vel;u.swing=_e(u.swing,l.swing*.62,1.4*t),this.swing+=u.swing*t;let f=Math.abs(u.swing)*1.2;if(this.controlScheme==="simple"&&this.mode==="dig"){u.y=_e(u.y,l.up*1.7*c,h*1.6),u.r=_e(u.r,l.reach*1.9*c,h*1.6),u.phi=_e(u.phi,l.curl*1.9*c,h*2.5);let d=this.target;d.y+=u.y*t,d.r+=u.r*t,d.phi=J(d.phi+u.phi*t,-3.95,.35);let p=this.ik(d.r,d.y,d.phi);this.boomElev=_e(this.boomElev,J(p.b,Vi.boom[0],Vi.boom[1]),.9*t),this.stickAng=_e(this.stickAng,J(p.s,Vi.stick[0],Vi.stick[1]),1.5*t);let m=this.fk(this.boomElev,this.stickAng,0).sig-d.phi;this.bucketAng=_e(this.bucketAng,J(m,Vi.bucket[0],Vi.bucket[1]),2.4*t);let g=this.fk();d.r=ye(d.r,g.r,4,t),d.y=ye(d.y,g.y,4,t),d.phi=ye(d.phi,g.phi,4,t),f+=Math.abs(u.y)+Math.abs(u.r)+Math.abs(u.phi)*.5}else u.boom=_e(u.boom,l.up*.55*c,h*.7),u.stick=_e(u.stick,-l.reach*.8*c,h*.9),u.bucket=_e(u.bucket,-l.curl*1.3*c,h*1.4),this.boomElev=J(this.boomElev+u.boom*t,Vi.boom[0],Vi.boom[1]),this.stickAng=J(this.stickAng+u.stick*t,Vi.stick[0],Vi.stick[1]),this.bucketAng=J(this.bucketAng+u.bucket*t,Vi.bucket[0],Vi.bucket[1]),f+=Math.abs(u.boom)*2+Math.abs(u.stick)*1.5+Math.abs(u.bucket);this.hydraulicDemand=ye(this.hydraulicDemand,J(f,0,1.5),8,t),this._settle(t),this.applyTransform(),this.applyArm(),this.root.updateMatrixWorld(!0),this._dig(t,r),this._updateRams(),this._updateFill(t),this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9)):.1)}_shell(){let t=this.bucket.matrixWorld;for(let e=0;e<hc.length;e++){this._v.copy(hc[e].p).applyMatrix4(t);let i=this._spheres[e];i.x=this._v.x,i.y=this._v.y,i.z=this._v.z}return this._spheres}_dig(t,e){let i=this.game.world.terrain,n=i.carveSpheres(this._shell(),0,this._measure||(this._measure={}),!0),r=n.hardPen,o=this.bucket.getWorldQuaternion(this._q||(this._q=new He));this.mouth.set(0,-1,0).applyQuaternion(o);let a=this.mouth.y,l=()=>{this.swing=e.swing,this.boomElev=e.b,this.stickAng=e.s,this.bucketAng=e.k,this.vel.boom=this.vel.stick=this.vel.bucket=this.vel.r=this.vel.y=this.vel.phi=0,this.vel.swing*=.3,this.applyArm(),this.root.updateMatrixWorld(!0);let b=this.fk();this.target.r=b.r,this.target.y=b.y,this.target.phi=b.phi};if(r>e.hard+.004){l(),(!this._clunkT||this.game.time-this._clunkT>.5)&&(this._clunkT=this.game.time,this.game.audio?.play("clunk",{pos:this._teeth(),volume:.7}),this.game.rig.shake=Math.max(this.game.rig.shake,.25)),this.digRate=ye(this.digRate,0,8,t);return}let c=0,h=Math.max(0,this.capacity-this.fill),u=this._spheres,f=0,d=0,p=0;for(let b of u)f+=b.x,d+=b.y,p+=b.z;f/=u.length,d/=u.length,p/=u.length;let x=this.lastCentroid||(this.lastCentroid=new C(f,d,p)),m=f-x.x,g=d-x.y,y=p-x.z,M=Math.hypot(m,g,y);if(x.set(f,d,p),M>1e-4&&(m*this.mouth.x+g*this.mouth.y+y*this.mouth.z)/M<-.4&&n.want>e.want+6e-4&&(this.resist=Math.min(1,this.resist+.15)),n.want>4e-4){if(a>-.25){if(h<.002&&n.want>e.want+4e-4){l(),this.resist=1;return}if(c=i.carveSpheres(this._shell(),h,this._carve).removed,c>0){let S=this._teeth(),_=i.matAt(S.x,S.z);this.fillMat=_===kt.GRASS||_===kt.BASE?kt.DIRT:_,this.fill+=c,this.game.onDug?.(c,S)}}else if(c=i.carveSpheres(this._shell(),.06,this._carve).removed,c>0){let S=this._teeth(),_=S.x-this.lastTeeth.x,w=S.z-this.lastTeeth.z,R=Math.hypot(_,w)||1;i.deposit(S.x+_/R*.9,S.z+w/R*.9,c,.8,i.matAt(S.x,S.z)||kt.DIRT)}}if(this.digRate=ye(this.digRate,c/t,8,t),this.resist=ye(this.resist,J(c/t/1.2,0,.8),6,t),this.fill>5e-4&&a<.32&&n.want<.01){let b=(.32-a)*2.1,S=Math.min(this.fill,b*t);if(this.fill-=S,this.spillAcc+=S,this.spillRate=ye(this.spillRate,S/t,10,t),this.spillAcc>.022||this.fill<=5e-4){let _=this._v.set(0,.3,.8).applyMatrix4(this.bucket.matrixWorld),w=this._teeth(),R=(w.x-this.lastTeeth.x)/t*.4,A=(w.z-this.lastTeeth.z)/t*.4;this.game.dirt.emit(_.x+this.mouth.x*.2,_.y+this.mouth.y*.2,_.z+this.mouth.z*.2,R+this.mouth.x*.8,-.3,A+this.mouth.z*.8,this.spillAcc,this.fillMat,this),this.spillAcc=0}this.fill<=5e-4&&(this.fill=0)}else this.spillRate=ye(this.spillRate,0,10,t);this.lastTeeth.copy(this._teeth())}_teeth(){return(this._tv||(this._tv=new C)).set(0,0,cc+.15).applyMatrix4(this.bucket.matrixWorld)}_updateFill(){let t=this.fill/this.capacity;if(t<.02){this.fillMesh.visible=!1;return}this.fillMesh.visible=!0;let e=Math.cbrt(t);this.fillMesh.scale.set(.5*e+.05,.3*e+.04,.5*e+.05),this.fillMesh.position.set(0,.42-.12*e,.68);let i=Dt();this.fillMesh.material=this.fillMat===kt.GRAVEL?i.gravel:this.fillMat===kt.SAND?i.sand:i.dirt}focus(){let t=super.focus();if(t.cabYawHint=this.swing,t.cabPitchHint=this.mode==="dig"?-.25:-.08,this.mode==="dig"){let e=this._teeth();t.pos=(this._fp||(this._fp=new C)).set((this.pos.x*2+e.x)/3,this.pos.y,(this.pos.z*2+e.z)/3),t.heading=this.heading+this.swing,t.follow=!0,t.followAlways=!0}return t}hud(){return{speed:Math.abs(this.speed)*3.6,mode:this.mode,fill:this.fill,capacity:this.capacity,fillMat:this.fillMat,rpm:this.rpm}}serialize(){return{...super.serialize(),sw:+this.swing.toFixed(3),b:+this.boomElev.toFixed(3),s:+this.stickAng.toFixed(3),k:+this.bucketAng.toFixed(3),f:+this.fill.toFixed(3),fm:this.fillMat}}restore(t){super.restore(t),t&&(this.swing=t.sw??this.swing,this.boomElev=t.b??this.boomElev,this.stickAng=t.s??this.stickAng,this.bucketAng=t.k??this.bucketAng,this.fill=t.f||0,this.fillMat=t.fm??kt.DIRT,this.applyArm())}};function m_(s,t){let e=s.toNonIndexed(),i=t.toNonIndexed(),n=new Float32Array(e.attributes.position.count*3+i.attributes.position.count*3);n.set(e.attributes.position.array,0),n.set(i.attributes.position.array,e.attributes.position.array.length);let r=new Float32Array(n.length);r.set(e.attributes.normal.array,0),r.set(i.attributes.normal.array,e.attributes.normal.array.length);let o=new me;return o.setAttribute("position",new ne(n,3)),o.setAttribute("normal",new ne(r,3)),o}function g_(){let s=document.createElement("canvas");s.width=256,s.height=256;let t=s.getContext("2d");t.fillStyle="#e9ecee",t.fillRect(0,0,256,256),t.fillStyle="#2f5fa8";for(let i=-2;i<4;i++)t.beginPath(),t.moveTo(i*128,0),t.lineTo(i*128+60,0),t.lineTo(i*128+60+256,256),t.lineTo(i*128+256,256),t.fill();let e=new _i(s);return e.colorSpace=De,e.wrapS=e.wrapT=Ui,e}var dc=class extends Bi{constructor(t){super(t,{type:"mixer",name:"Concrete Mixer",colliders:mu(),contacts:vo(),drive:{maxSpeed:14,reverseSpeed:4.5,accel:2.3,brake:7,wheelbase:4.75,maxSteer:.6,steerRate:1.6},door:new C(2,0,3.3),camHeight:3,camDist:13,boundR:5}),this.springK=120,this.springC=14,this.capacity=8,this.load=0,this.drumAngle=0,this.drumSpeed=.5,this.chuteYaw=0,this.chuteVel=0,this.pour=0,this.pourAcc=0,this.loading=!1,this.bayTimer=0,this.build()}build(){let t=Dt();_o(this,t.paintWhite,{brand:"VALLEY MIX",brandColor:"#2f5fa8",rimMat:t.rim});let e=this.body,i=new lt;i.position.set(0,2.55,-.7),i.rotation.x=.2,e.add(i);let n=[],r=[[.05,-2.45],[.45,-2.4],[.95,-1.9],[1.18,-.9],[1.2,.2],[1.05,1.3],[.7,2.1],[.5,2.45],[.45,2.5]];for(let[x,m]of r)n.push(new st(x,m));let o=new Gr(n,28);o.rotateX(-Math.PI/2);let a=new Kt({map:g_(),roughness:.4,metalness:.2});a.map.repeat.set(2,1),this.drum=qt(o,a,i),un(this.drum),z(.3,1.2,.3,t.steelDark,e,.9,1.7,1.5),z(.3,1.2,.3,t.steelDark,e,-.9,1.7,1.5),z(2,.2,.3,t.steelDark,e,0,2.3,1.5),z(.25,1.6,.25,t.steelDark,e,.75,1.9,-3.1),z(.25,1.6,.25,t.steelDark,e,-.75,1.9,-3.1),z(1.8,.2,.3,t.steelDark,e,0,2.7,-3.1),hn(.45,.9,16,t.paintBlue,e,0,2.2,2);let l=new $e(.6,.22,.75,14,1,!0),c=t.steelDark.clone();c.side=Ze,qt(l,c,e,0,3.55,-3.55);for(let x=0;x<7;x++)z(.5,.04,.04,t.steel,e,-.95,1.1+x*.32,-3.9);z(.04,2.2,.04,t.steel,e,-.7,2.1,-3.9),z(.04,2.2,.04,t.steel,e,-1.2,2.1,-3.9);let h=new lt;h.position.set(0,2.85,-3.95),h.userData.keep=!0,e.add(h),this.chutePivot=h;let u=new lt;u.rotation.x=-.42,h.add(u),this.chute=u;let f=new $e(.26,.26,2.6,12,1,!0,-Math.PI/2,Math.PI);f.rotateX(Math.PI/2),f.translate(0,0,-1.3);let d=t.steelWorn.clone();d.side=Ze,qt(f,d,u,0,0,0),z(.06,.06,2.6,t.paintBlue,u,.27,0,-1.3),z(.06,.06,2.6,t.paintBlue,u,-.27,0,-1.3),this.chuteEnd=new we,this.chuteEnd.position.set(0,-.05,-2.6),u.add(this.chuteEnd);let p=new Xt(new wn(.35,.5,24),new si({color:10217471,transparent:!0,opacity:.8,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.visible=!1,this.game.scene.add(p),this.aimRing=p,this._v=new C,this._v2=new C,ae(u),ae(e)}hopperWorld(){return this.toWorld(0,-3.55,{})}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0,a=0;if(e){let f=e.axis("move"),d=e.axis("tool"),p=e.axis("aux");i=f.y,n=f.x,r=e.down("action"),o=d.y>.2?d.y:0,a=-(p.x||d.x)}let l=this.engineBoost||1;this.drive.accel=2.4*l/(1+this.load/12),this.drive.maxSpeed=14*(.85+.15*l),this.driveWheeled(t,i,n,r||!this.occupied),this.chuteVel=_e(this.chuteVel,a*.9,3*t),this.chuteYaw=J(this.chuteYaw+this.chuteVel*t,-1.45,1.45),this.chutePivot.rotation.y=this.chuteYaw;let c=this.hopperWorld(),h=Math.hypot(c.x-Xn.x,c.z-Xn.z)<3.2;if(h&&Math.abs(this.speed)<.3&&this.load<this.capacity-.01?this.bayTimer+=t:this.bayTimer=0,this.loading=this.bayTimer>.6,this.loading&&(this.load=Math.min(this.capacity,this.load+1.5*t),this.game.onMixerLoading?.(this,t)),this.inBay=h,this.pour=ye(this.pour,this.load>0&&o>0?o:0,5,t),this.pour>.02&&this.load>0){let f=Math.min(this.load,this.pour*.95*t);if(this.load-=f,this.pourAcc+=f,this.pourAcc>.03){this.root.updateMatrixWorld(!0);let d=this.chuteEnd.getWorldPosition(this._v),p=this._v2.set(0,-.35,-1).transformDirection(this.chuteEnd.matrixWorld),x=Math.sin(this.heading)*this.speed,m=Math.cos(this.heading)*this.speed;this.game.dirt.emit(d.x,d.y,d.z,x+p.x*1.6,p.y*1.6,m+p.z*1.6,this.pourAcc,"concrete",this),this.pourAcc=0}}let u=this.pour>.05?-2.6:this.engineOn?this.load>0?.9:.45:0;if(this.drumSpeed=ye(this.drumSpeed,u,2,t),this.drumAngle+=this.drumSpeed*t,this.drum.rotation.z=this.drumAngle,this._settle(t),this.applyTransform(),this.updateWheels(t),this.occupied&&this.load>0){this.root.updateMatrixWorld(!0);let f=this.chuteEnd.getWorldPosition(this._v),d=this._v2.set(0,-.35,-1).transformDirection(this.chuteEnd.matrixWorld),p=this.predictLanding(f,d);this.aimRing.visible=!0,this.aimRing.position.set(p.x,p.y+.05,p.z)}else this.aimRing.visible=!1;this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9+1)):.1)}predictLanding(t,e){let i=t.x,n=t.y,r=t.z,o=e.x*1.6+Math.sin(this.heading)*this.speed,a=e.y*1.6,l=e.z*1.6+Math.cos(this.heading)*this.speed,c=1/30;for(let h=0;h<90;h++){a-=9.81*c,i+=o*c,n+=a*c,r+=l*c;let u=this.game.groundAt?this.game.groundAt(i,r):this.game.world.terrain.heightAt(i,r);if(n<=u)return{x:i,y:u,z:r}}return{x:i,y:n,z:r}}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm,load:this.load,capacity:this.capacity,pour:this.pour,loading:this.loading,inBay:this.inBay}}serialize(){return{...super.serialize(),l:+this.load.toFixed(2)}}restore(t){super.restore(t),t&&(this.load=t.l||0)}};var bo=[3.55,1.95,-3.05],fc=1.08,pc=.66,So=new C(0,1.95,-1.4),mc=new C(-.25,1.35,-1.9),wo=9.6,ys=3,x_=5.8,y_=[[.92,1.02],[.8,.88],[.68,.74],[.56,.6]],gc=class extends Bi{constructor(t){super(t,{type:"crane",name:"Mobile Crane",colliders:[{x:0,z:4,r:1.35},{x:0,z:1.4,r:1.35},{x:0,z:-1.2,r:1.35},{x:0,z:-3.9,r:1.35}],contacts:(()=>{let e=[];for(let i of bo)for(let n of[fc,-fc])e.push({x:n,z:i});return e})(),drive:{maxSpeed:12,reverseSpeed:4,accel:1.9,brake:6.5,wheelbase:6.2,maxSteer:.55,steerRate:1.4},door:new C(2,0,4),camHeight:4,camDist:18,boundR:5.5}),this.springK=110,this.springC=14,this.mode="drive",this.outrig=0,this.outrigTarget=0,this.slew=0,this.luff=0,this.ext=0,this.ropeLen=3.2,this.vel={slew:0,luff:0,ext:0,rope:0,rot:0},this.hook=new C,this.hookVel=new C,this.load=null,this.loadYaw=0,this.loadYawVel=0,this.rigging=1.6,this.resting=!1,this.capacityTable={k:165,p:1.2,max:16},this.utilization=0,this.overload=!1,this.winchBoost=1,this.boomBoost=0,this.controlScheme="simple",this._t=new C,this._a=new C,this._b=new C,this.build(),this.hookInit=!1}build(){let t=Dt(),e=t.paintYellow,i=t.steelDark,n=this.body,r=new lt;n.add(r),Fe(2.55,.95,10.4,.1,e,r,0,1.38,-.05),z(2.3,.4,10,i,r,0,.95,-.05);for(let b of bo)for(let S of[1,-1])z(.75,.08,1.7,i,r,S*1.12,1.47,b);let o=new lt;o.position.set(.6,1.85,4.25),r.add(o),z(1.15,1.45,1.9,t.glassDark,o,0,.72,0),Fe(1.2,.12,1.98,.04,e,o,0,1.47,0);for(let[b,S]of[[.55,.92],[-.55,.92],[.55,-.92],[-.55,-.92]])z(.07,1.45,.07,e,o,b,.72,S);z(1.2,.4,1.96,e,o,0,.2,0),z(2.6,.45,.3,i,r,0,1,5.25);for(let b of[1,-1])z(.35,.16,.05,t.lightLens,r,b*.95,1.15,5.41);z(2,.12,.08,t.hazard,r,0,1.55,5.21).castShadow=!1,z(2.4,.12,.08,t.hazard,r,0,1.2,-5.26).castShadow=!1;for(let b of[1,-1])z(.3,.12,.05,t.tailLens,r,b*1,1,-5.27);ge(.08,.08,1.1,10,t.steel,r,-.95,2.4,3),this.exhaust={pos:new C(-.95,3,3),parent:null},z(.25,.9,.25,i,r,-.25,2.25,3.9),z(.9,.12,.35,i,r,-.25,2.7,3.9),this.outriggers=[];for(let b of[2.75,-4.4]){z(2.56,.46,.62,i,r,0,1,b);for(let S of[1,-1]){let _=new lt;_.position.set(0,1,b+S*.13),r.add(_),z(2.4,.3,.24,e,_,S*.05,0,0);let w=new lt;w.position.set(S*1.18,0,0),_.add(w),ge(.13,.13,.8,12,e,w,0,.15,0);let R=ge(.09,.09,1,10,t.chrome,w,0,-.4,0),A=ge(.38,.42,.1,16,i,w,0,-.95,0);un(_),this.outriggers.push({beam:_,jack:w,rod:R,pad:A,s:S,z:b})}}for(let b=0;b<bo.length;b++)for(let S of[1,-1]){let _=new lt;_.position.set(S*fc,pc,bo[b]),_.userData.keep=!0,n.add(_);let w=$l(t,pc,.55,{rimMat:t.rimYellow});_.add(w),this.wheels.push({obj:w,pivot:_,r:pc,x:S*fc,z:bo[b],y:pc,steer:b===0?1:b===1?.55:0})}let a=new Kt({map:er("HV LIFT 60",{color:"#1b1b1b"}),transparent:!0,roughness:.5});for(let b of[1,-1]){let S=new Xt(new Be(2.4,.6),a);S.position.set(b*1.285,1.4,.8),S.rotation.y=b*Math.PI/2,r.add(S)}ae(r),this.seatObject=new we,this.seatObject.position.set(.6,3.25,4.2),n.add(this.seatObject);let l=new lt;l.position.copy(So),l.userData.keep=!0,n.add(l),this.house=l;let c=new lt;l.add(c),ge(1.15,1.15,.25,24,i,c,0,.1,0),Fe(2.35,.9,4,.08,e,c,-.15,.7,-.6),Fe(2.45,1.15,1.25,.12,e,c,0,.75,-3);let h=new Xt(new Be(2.2,.3),t.hazard);h.position.set(0,.7,-3.63),h.rotation.y=Math.PI,c.add(h),je(.42,1.2,16,i,c,-.25,1.45,-2.55);let u=new lt;u.position.set(.95,.25,.65),c.add(u),z(.92,1.55,1.7,t.glassDark,u,0,.78,0),Fe(.98,.1,1.76,.03,e,u,0,1.58,0);for(let[b,S]of[[.43,.82],[-.43,.82],[.43,-.82],[-.43,-.82]])z(.06,1.55,.06,e,u,b,.78,S);z(.96,.35,1.74,e,u,0,.17,0),this.beaconMesh=un(ge(.09,.11,.16,12,t.beacon,u,0,1.72,-.5)),z(.7,.9,.8,i,c,mc.x,mc.y-.45,mc.z),ae(c),this.opSeat=new we,this.opSeat.position.set(.95,1.6,.75),l.add(this.opSeat);let f=new lt;f.position.copy(mc),l.add(f),this.boom=f,this.sections=[];for(let b=0;b<=ys;b++){let S=new lt;f.add(S);let[_,w]=y_[b],R=wo+(b?.2:0);if(Fe(_,w,R,.08,e,S,0,0,R/2-(b?.6:.4)),b===0){je(.2,1,12,i,S,0,-.1,-.2);let A=new Xt(new Be(2.6,.5),a);A.position.set(_/2+.005,0,3.5),A.rotation.y=Math.PI/2,S.add(A)}this.sections.push(S)}let d=new lt;this.sections[ys].add(d),d.position.set(0,0,wo-.4),z(.5,.65,.7,i,d,0,0,.2),je(.34,.36,18,t.steel,d,0,.05,.55),this.head=d,this.tipObj=new we,this.tipObj.position.set(0,-.2,.75),d.add(this.tipObj),this.luffRam=new ki(l,t,.17,.12);for(let b=1;b<=ys;b++)this.sections[b].userData.keep=!0;for(let b=ys;b>=0;b--)ae(this.sections[b]);let p=new lt;this.game.scene.add(p),this.hookBlock=p,z(.5,.7,.32,e,p,0,-.1,0),je(.24,.36,16,t.steel,p,0,.1,0);let x=new rs(.17,.05,8,16,Math.PI*1.5),m=qt(x,t.steelDark,p,0,-.7,0);m.rotation.y=Math.PI/2,ge(.05,.05,.3,8,t.steelDark,p,0,-.42,0);let g=new Kt({color:2763306,roughness:.6,metalness:.6}),y=new Ye(.035,.035,1);y.translate(0,0,.5),this.ropes=[qt(y,g,this.game.scene),qt(y,g,this.game.scene)];for(let b of this.ropes)b.castShadow=!1;let M=new Ye(.025,.025,1);M.translate(0,0,.5),this.slings=[];for(let b=0;b<4;b++){let S=qt(M,new Kt({color:14201372,roughness:.7}),this.game.scene);S.visible=!1,S.castShadow=!1,this.slings.push(S)}let v=new Xt(new wn(.3,.42,24),new si({color:16766282,transparent:!0,opacity:.85,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.visible=!1,this.game.scene.add(v),this.hookMarker=v,ae(p),ae(n)}boomLen(){return wo+this.ext}applyBoom(){this.house.rotation.y=this.slew,this.boom.rotation.x=-this.luff;let t=this.ext/ys;for(let e=1;e<=ys;e++)this.sections[e].position.z=t*e}tipWorld(t=this._t){return this.tipObj.getWorldPosition(t)}radius(){let t=this.toWorld(So.x,So.z);return Math.hypot(this.hook.x-t.x,this.hook.z-t.z)}capacityAt(t){let e=this.capacityTable;return J(e.k/Math.pow(Math.max(t,2.5),e.p),.5,e.max)}setMode(t){if(!(t==="work"&&Math.abs(this.speed)>.3)){if(t==="drive"&&this.load){this.game.hint?.("Set the load down before stowing the outriggers.");return}this.mode=t,this.tgt=null,this.outrigTarget=t==="work"?1:0,this.game.audio?.play("outrigger",{pos:this.pos,volume:.8})}}enter(){super.enter(),this.hookInit||this.resetHook()}resetHook(){this.root.updateMatrixWorld(!0);let t=this.tipWorld();this.hook.set(t.x,t.y-this.ropeLen,t.z),this.hookVel.set(0,0,0),this.hookInit=!0}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0,a=0,l=0,c=0,h=0,u=null;if(e){e.consume("mode")&&this.setMode(this.mode==="drive"?"work":"drive");let M=e.axis("move"),v=e.axis("tool"),b=e.axis("aux");this.mode==="drive"?(i=M.y,n=M.x,r=e.down("action")):(this.controlScheme==="simple"?u={x:M.x,y:M.y}:(o=-M.x,a=M.y,l=v.x),c=-v.y,h=-b.x,e.consume("action")&&this.toggleHook())}let f=this.outrig>.98;(this.mode==="work"||this.outrig>0)&&(r=!0),this.driveWheeled(t,this.mode==="drive"&&this.outrig<.02?i:0,n,r||!this.occupied),this.outrig=_e(this.outrig,this.outrigTarget,t/3.2);for(let M of this.outriggers){let v=J(this.outrig*1.6,0,1),b=J(this.outrig*1.6-.6,0,1);M.beam.position.x=M.s*v*2.05,M.jack.position.y=0,M.rod.position.y=-.4-b*.45,M.pad.position.y=-.95-b*.45}this.jackLift=J(this.outrig*1.6-.6,0,1)*.12;let d=this.vel,p=this.radius(),x=this.load?this.load.e.weight:0,m=this.capacityAt(p);this.capacity=m,this.utilization=x/m,this.overload=this.utilization>=1,this.overload&&(a<0&&(a=0),l>0&&(l=0),c<0&&(c=0));let g=f?1:0,y=ys*x_+this.boomBoost;if(d.rope=_e(d.rope,c*1.6*this.winchBoost*g,4*t),this.controlScheme==="simple"&&this.mode==="work"?f?this.simpleControl(t,u,y):this.tgt=null:(this.tgt=null,d.slew=_e(d.slew,o*.26*this.winchBoost*g,.35*t),d.luff=_e(d.luff,a*.13*g,.4*t),d.ext=_e(d.ext,l*1.25*g,3*t),this.slew+=d.slew*t,this.luff=J(this.luff+d.luff*t,0,1.38),(this.luff===0||this.luff===1.38)&&(d.luff=0),this.ext=J(this.ext+d.ext*t,0,y),(this.ext===0||this.ext===y)&&(d.ext=0)),!f&&this.outrig<.5&&(this.slew=_e(this.slew,Math.round(this.slew/(Math.PI*2))*Math.PI*2,.4*t),this.luff=_e(this.luff,0,.2*t),this.ext=_e(this.ext,0,2*t),this.ropeLen=_e(this.ropeLen,2,2*t)),this.hydraulicDemand=Math.abs(d.slew)*2+Math.abs(d.luff)*4+Math.abs(d.ext)*.5+Math.abs(d.rope)*.3,this.applyBoom(),this._settle(t),this.outrig>.6){let M=J((this.outrig-.6)/.4,0,1);this.pitch*=1-M,this.roll*=1-M,this.y+=this.jackLift}this.applyTransform(),this.updateWheels(t),this.root.updateMatrixWorld(!0),this.boom.updateMatrix(),this._a.set(-.25,.55,.9),this._b.set(0,-.5,3.6).applyMatrix4(this.boom.matrix),this.luffRam.set(this._a,this._b.clone(),1.9),this.ropeLen=J(this.ropeLen+d.rope*t,1.2,40),this.updateHook(t,h),this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*8)):.1)}simpleControl(t,e,i){let n=this.toWorld(So.x,So.z,{});if(!this.tgt){let Q=this.tipWorld();this.tgt={x:Q.x,z:Q.z}}let r=this.tgt,o=this._cd||(this._cd=new C);this.game.camera.getWorldDirection(o);let a=o.x,l=o.z,c=Math.hypot(a,l)||1;a/=c,l/=c;let h=-l,u=a,f=3.2*this.winchBoost;e&&(e.x||e.y)&&(r.x+=(a*e.y+h*e.x)*f*t,r.z+=(l*e.y+u*e.x)*f*t);let d=wo+.35,p=wo+.35+i,x=r.x-n.x,m=r.z-n.z,g=Math.hypot(x,m)||.001,y=this.radius(),M=(p-1.9)*.97;this.overload&&(M=Math.min(M,y));let v=J(g,3.5,M);v!==g&&(x*=v/g,m*=v/g,g=v,r.x=n.x+x,r.z=n.z+m);let b=g+1.9,S=J(b/Math.cos(1.13),d,p),_=J(Math.acos(J(b/S,0,1)),0,1.38),w=Math.cos(this.heading),R=Math.sin(this.heading),A=x*w-m*R,D=x*R+m*w,U=Math.atan2(A,D),k=this.vel,I=this.slew,O=this.luff,W=this.ext,B=.3*this.winchBoost*t;this.slew+=J(An(this.slew,U),-B,B),this.luff=_e(this.luff,_,.16*t),this.ext=_e(this.ext,J(S-d,0,i),1.6*t),k.slew=(this.slew-I)/t,k.luff=(this.luff-O)/t,k.ext=(this.ext-W)/t;let nt=this.tipWorld(),X=Math.hypot(r.x-nt.x,r.z-nt.z);X>3&&(r.x=nt.x+(r.x-nt.x)*3/X,r.z=nt.z+(r.z-nt.z)*3/X)}updateHook(t,e){this.hookInit||this.resetHook();let i=this.tipWorld(),n=this.hook,r=this.hookVel,o=9.81;r.y-=o*t;let a=this.load?.35:.5;r.multiplyScalar(1-a*t);let l=this._lastTip||(this._lastTip=i.clone()),c=(i.x-l.x)/Math.max(t,1e-4),h=(i.z-l.z)/Math.max(t,1e-4);l.copy(i);let u=(this.controlScheme==="simple"?2.6:.5)*(this.load?.85:1);r.x-=(r.x-c)*Math.min(1,u*t),r.z-=(r.z-h)*Math.min(1,u*t),n.addScaledVector(r,t);let f=n.x-i.x,d=n.y-i.y,p=n.z-i.z,x=Math.hypot(f,d,p);if(x>this.ropeLen){let v=f/x,b=d/x,S=p/x;n.set(i.x+v*this.ropeLen,i.y+b*this.ropeLen,i.z+S*this.ropeLen);let _=r.x*v+r.y*b+r.z*S;_>0&&r.set(r.x-_*v,r.y-_*b,r.z-_*S)}this.resting=!1;let m=this.game.jobs?.plotNear(n.x,n.z),g=(v,b,S)=>m?m.supportAt(v,b,S):this.game.world.terrain.heightAt(v,b);if(this.load){let v=this.load;this.loadYawVel=_e(this.loadYawVel,e*.55,1.5*t),v.yaw+=this.loadYawVel*t;let b=v.slot,S=Math.hypot(n.x-b.x,n.z-b.z),_=n.y-this.rigging-v.built.lift.y<b.y+2.2;if(S<3&&_&&Math.abs(e)<.01){let O=An(v.yaw,b.yaw);if(v.e.kind==="floor"||v.e.roof==="flat"){let W=An(v.yaw,b.yaw+Math.PI);Math.abs(W)<Math.abs(O)&&(O=W)}v.yaw+=J(O,-.5*t,.5*t)*(S<1.5?1.5:.8),S<1.4&&(r.x+=((b.x-n.x)*.9-r.x*.6)*t,r.z+=((b.z-n.z)*.9-r.z*.6)*t)}let w=v.built.lift,R=Math.cos(v.yaw),A=Math.sin(v.yaw),D=w.x*R+w.z*A,U=-w.x*A+w.z*R;v.pos.set(n.x-D,n.y-this.rigging-w.y,n.z-U);let k=-1/0;for(let[O,W]of v.built.feet){let B=v.pos.x+O*R+W*A,nt=v.pos.z-O*A+W*R,X=g(B,nt,v);k=Math.max(k,X-v.pos.y)}k>-.01&&(v.pos.y+=Math.max(0,k),n.y+=Math.max(0,k),r.y<0&&(r.y=0),r.x*=1-Math.min(1,7*t),r.z*=1-Math.min(1,7*t),this.resting=!0,!this._wasResting&&this._lastVy<-.8&&this.game.audio?.play("panelDown",{pos:n,volume:.7})),this._lastVy=r.y,this._wasResting=this.resting,v.obj.position.copy(v.pos),v.obj.rotation.y=v.yaw;let I=m&&v.plot===m?m.checkSlot(v):null;if(this.slotCheck=I,v.ghost){v.ghost.visible=!0;let O=I&&I.ok;v.ghost.traverse(W=>{W.isMesh&&(W.material=O?Dt().ghostOk:Dt().ghost)})}}else{let v=g(n.x,n.z,null)+.75;n.y<v&&(n.y=v,r.y<0&&(r.y=0),r.x*=1-Math.min(1,6*t),r.z*=1-Math.min(1,6*t),this.resting=!0),this.slotCheck=null}let y=this.hookBlock;y.position.set(n.x,n.y+.45,n.z),y.rotation.y=this.load?this.load.yaw:this.heading+this.slew;for(let v=0;v<2;v++){let b=this.ropes[v],S=(v-.5)*.18,_=i.x+Math.cos(this.heading+this.slew)*S,w=i.z-Math.sin(this.heading+this.slew)*S,R=n.x+Math.cos(this.heading+this.slew)*S,A=n.y+.55,D=n.z-Math.sin(this.heading+this.slew)*S;b.position.set(_,i.y,w);let U=Math.hypot(R-_,A-i.y,D-w);b.scale.set(1,1,Math.max(.01,U)),b.lookAt(R,A,D)}if(this.load){let v=this.load,b=v.built.rigging,S=Math.cos(v.yaw),_=Math.sin(v.yaw);for(let w=0;w<4;w++){let R=this.slings[w];if(w>=b.length){R.visible=!1;continue}let[A,D,U]=b[w],k=v.pos.x+A*S+U*_,I=v.pos.y+D,O=v.pos.z-A*_+U*S;R.visible=!0,R.position.set(n.x,n.y-.7,n.z),R.scale.set(1,1,Math.max(.01,Math.hypot(k-n.x,I-n.y+.7,O-n.z))),R.lookAt(k,I,O)}}else for(let v of this.slings)v.visible=!1;let M=this.occupied&&this.mode==="work";if(this.hookMarker.visible=M,M){let v=g(n.x,n.z,this.load);this.hookMarker.position.set(n.x,v+.06,n.z)}}toggleHook(){let t=this.game.jobs;if(this.load){if(!this.resting){this.game.hint?.("Lower the load until it rests, then release it."),this.game.audio?.play("uiError",{volume:.5});return}let n=this.load;this.load=null,n.hooked=!1,t?.onRelease(n,this),this.game.audio?.play("chain",{pos:this.hook,volume:.7});return}let e=t?.pickupCandidate(this.hook);if(!e){this.game.hint?.("Bring the hook right above a lifting point (the steel lugs) to hook on."),this.game.audio?.play("uiError",{volume:.5});return}this.load=e,e.state="hooked",e.hooked=!0;let i=e.built.lift;this.rigging=J(this.hook.y-(e.pos.y+i.y),.9,2.4),this.loadYawVel=0,this.game.audio?.play("chain",{pos:this.hook,volume:.8}),t?.onHook(e,this)}focus(){let t=super.focus();this.mode==="work"&&(t.pos=(this._fp||(this._fp=new C)).set((this.pos.x+this.hook.x)/2,Math.min(this.hook.y,this.pos.y+6),(this.pos.z+this.hook.z)/2),t.follow=!1,t.height=1,this.root.updateMatrixWorld(!0),t.cab={pos:this.opSeat.getWorldPosition(new C),quat:this.house.getWorldQuaternion(new He)},t.cabYawHint=0,t.cabPitchHint=.25);let e=this.tipWorld(new C);return t.hook={from:new C(e.x,e.y-.6,e.z),at:new C(this.hook.x,this.hook.y-2,this.hook.z)},t.heading=this.heading+this.slew,t}hud(){return{speed:Math.abs(this.speed)*3.6,mode:this.mode,outrig:this.outrig,radius:this.radius(),boom:this.boomLen(),luff:this.luff,hookH:this.hook.y-this.game.world.terrain.heightAt(this.hook.x,this.hook.z),load:this.load?this.load.e.weight:0,capacity:this.capacity||this.capacityAt(this.radius()),util:this.utilization,overload:this.overload,resting:this.resting,slot:this.slotCheck,rpm:this.rpm}}serialize(){return{...super.serialize(),sl:+this.slew.toFixed(3),lf:+this.luff.toFixed(3),ex:+this.ext.toFixed(2),rl:+this.ropeLen.toFixed(2),m:this.mode}}restore(t){super.restore(t),t&&(this.slew=t.sl||0,this.luff=t.lf||0,this.ext=t.ex||0,this.ropeLen=t.rl||3.2,t.m==="work"&&(this.mode="work",this.outrig=this.outrigTarget=1),this.applyBoom(),this.root.updateMatrixWorld(!0),this.resetHook())}};var v_={excavator:'<svg viewBox="0 0 64 40"><path d="M6 30h30v6H6z M10 24h22v6H10z M16 14h10v10H16z M26 18l14-12 14 6-4 4-10-3-10 9z M50 12l6 14-8 2-4-10z" fill="currentColor"/></svg>',truck:'<svg viewBox="0 0 64 40"><path d="M4 12h32l6 10v10H4z M42 16h10l8 8v8H42z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="26" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',mixer:'<svg viewBox="0 0 64 40"><ellipse cx="24" cy="18" rx="18" ry="11" fill="currentColor"/><path d="M42 14h10l8 8v10H42z M4 28h40v4H4z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',crane:'<svg viewBox="0 0 64 40"><path d="M4 26h52v6H4z M20 20h14v6H20z M24 22L58 4l2 3-34 18z M56 6v22" stroke="currentColor" stroke-width="2" fill="currentColor"/><circle cx="12" cy="34" r="4" fill="currentColor"/><circle cx="46" cy="34" r="4" fill="currentColor"/></svg>'},gu={excavator:"Excavator",truck:"Dump Truck",mixer:"Mixer",crane:"Crane"},xc=class{constructor(t){this.game=t;let e=document.getElementById("ui");this.root=e,e.innerHTML=`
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
    `,this.el=r=>e.querySelector("#"+r),this.moneyEl=this.el("money"),this.titleEl=this.el("c-title"),this.subEl=this.el("c-sub"),this.itemsEl=this.el("c-items"),this.keysEl=this.el("keys"),this.machineEl=this.el("machine"),this.promptEl=this.el("prompt"),this.hintEl=this.el("hint"),this.toastsEl=this.el("toasts"),this.bannerEl=this.el("banner"),this.wpEl=this.el("waypoint"),this.fleetEl=this.el("fleet"),this.fadeEl=this.el("fade"),this.map=this.el("minimap"),this.mapCtx=this.map.getContext("2d"),this.lastKeys="",this.lastItems="",this.lastMachine="",this.hintTimer=0,this.bannerTimer=0,this.shownMoney=0,this._v=new C,this.buildFleet(),this.el("btn-pause").onclick=()=>t.menus?.openPause(),this.el("btn-help").onclick=()=>t.menus?.openHelp(),this.el("btn-shop").onclick=()=>t.menus?.openShop();let i=this.el("btn-mute"),n=()=>{i.textContent=t.settings.master>0?"\u{1F50A}":"\u{1F507}"};i.onclick=()=>{t.settings.master>0?(this._lastMaster=t.settings.master,t.setSetting("master",0)):t.setSetting("master",this._lastMaster||.85),n()},n();for(let r of e.querySelectorAll("button"))r.addEventListener("pointerdown",o=>o.stopPropagation());this.drawMapBase()}buildFleet(){let t=this.game;this.fleetEl.innerHTML="",t.vehicles.forEach((e,i)=>{let n=document.createElement("button");n.className="fleet-btn",n.innerHTML=`<span class="fk">${i+1}</span>${v_[e.type]||""}<span class="fn">${gu[e.type]||e.name}</span>`,n.onclick=()=>t.callMachine(e),n.addEventListener("pointerdown",r=>r.stopPropagation()),this.fleetEl.appendChild(n),e._fleetBtn=n})}toast(t,e="",i=""){let n=document.createElement("div");for(n.className="toast "+i,n.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,this.toastsEl.appendChild(n),setTimeout(()=>n.classList.add("out"),2300),setTimeout(()=>n.remove(),2900);this.toastsEl.children.length>4;)this.toastsEl.firstChild.remove()}banner(t,e,i=4.5){this.bannerEl.querySelector(".b-title").textContent=t,this.bannerEl.querySelector(".b-text").textContent=e,this.bannerEl.classList.add("show"),this.bannerTimer=i}hint(t,e=4){this.hintEl.textContent=t,this.hintEl.classList.add("show"),this.hintTimer=e}fade(t){this.fadeEl.classList.toggle("on",t)}update(t){let e=this.game,i=e.jobs.money;this.shownMoney+=(i-this.shownMoney)*Math.min(1,t*6),Math.abs(i-this.shownMoney)<1&&(this.shownMoney=i),this.moneyEl.textContent=ln(this.shownMoney).slice(1);let n=e.jobs.objectives(),r=JSON.stringify(n);r!==this.lastItems&&(this.lastItems=r,this.titleEl.textContent=n.title,this.subEl.textContent=n.sub,this.itemsEl.innerHTML=n.items.map(o=>`<div class="c-item ${o.progress>=1?"done":""}"><div class="c-row"><span>${o.text}</span><span class="c-val">${o.label}</span></div><div class="bar"><i style="width:${Math.round(o.progress*100)}%"></i></div></div>`).join("")),this.hintTimer>0&&(this.hintTimer-=t,this.hintTimer<=0&&this.hintEl.classList.remove("show")),this.bannerTimer>0&&(this.bannerTimer-=t,this.bannerTimer<=0&&this.bannerEl.classList.remove("show")),this.updatePrompt(),this.updateKeys(),this.updateMachine(),this.updateWaypoint(),this.updateFleet(),this.drawMap()}updatePrompt(){let t=this.game,e="",i=n=>`<kbd>${t.input.keyLabel(n)}</kbd>`;if(t.active){let n=t.active;if(n.type==="mixer"){let r=n.hud();r.loading?e="Loading concrete\u2026 "+Math.round(r.load/n.capacity*100)+"%":r.inBay&&r.load>=n.capacity-.01&&(e="Drum full - drive to the formwork")}if(n.type==="crane"&&n.mode==="work"&&n.outrig<.98&&(e="Setting up outriggers\u2026"),n.type==="crane"&&n.mode==="work"&&n.outrig>=.98&&!n.load&&t.jobs.pickupCandidate(n.hook)&&(e=(t.touch?"Tap HOOK":i("Space"))+" Hook on"),n.type==="crane"&&n.load){let r=n.hud();r.slot&&r.slot.ok&&r.resting?e=(t.touch?"Tap HOOK":i("Space"))+" Release - it fits!":r.resting&&(e=(t.touch?"Tap HOOK":i("Space"))+" Release here")}}else{let n=t.nearestVehicle();n&&(e=(t.touch?"":i("KeyF")+" ")+"Get in the "+(gu[n.type]||n.name))}e!==this._prompt&&(this._prompt=e,this.promptEl.innerHTML=e,this.promptEl.classList.toggle("show",!!e))}updateKeys(){let t=this.game;if(t.touch||!t.settings.hints){this.lastKeys&&(this.keysEl.innerHTML="",this.lastKeys="");return}let e=o=>`<kbd>${t.input.keyLabel(o)}</kbd>`,i=[],n=t.active;n?n.type==="excavator"?n.mode==="drive"?i.push([e("KeyW")+e("KeyS"),"Tracks fwd / back"],[e("KeyA")+e("KeyD"),"Turn"],[e("ArrowUp")+e("ArrowDown"),"Boom up / down"],[e("ArrowLeft")+e("ArrowRight"),"Bucket curl / open"],[e("Tab"),"<b>DIG mode</b>"]):i.push([e("KeyW")+e("KeyS"),"Raise / lower arm"],[e("KeyA")+e("KeyD"),"Swing"],[e("ArrowUp")+e("ArrowDown"),"Reach out / pull in"],[e("ArrowLeft"),"Scoop (curl)"],[e("ArrowRight"),"Dump (open)"],[e("Tab"),"DRIVE mode"]):n.type==="truck"?i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Drive"],[e("Space"),"Brake"],[e("ArrowUp")+e("ArrowDown"),"Tip body up / down"],[e("KeyH"),"Horn"]):n.type==="mixer"?i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Drive"],[e("Space"),"Brake"],["Stop under chute","Load concrete"],[e("ArrowUp"),"Pour (hold)"],[e("KeyQ")+e("KeyE"),"Swing chute"]):n.type==="crane"&&(n.mode==="drive"?i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Drive"],[e("Space"),"Brake"],[e("Tab"),"<b>Set up outriggers</b>"]):n.controlScheme==="simple"?i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Move the hook"],[e("ArrowUp")+e("ArrowDown"),"Hoist up / down"],[e("KeyQ")+e("KeyE"),"Turn load"],[e("Space"),"Hook / release"],[e("Tab"),"Stow & drive"]):i.push([e("KeyA")+e("KeyD"),"Slew"],[e("KeyW")+e("KeyS"),"Boom up / down"],[e("ArrowLeft")+e("ArrowRight"),"Telescope in / out"],[e("ArrowUp")+e("ArrowDown"),"Hoist up / down"],[e("KeyQ")+e("KeyE"),"Turn load"],[e("Space"),"Hook / release"],[e("Tab"),"Stow & drive"])):i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Walk"],[e("ShiftLeft"),"Run"],[e("KeyF"),"Get in"],["1-4","Call a machine"],["Mouse drag","Look"]),n&&i.push([e("KeyF"),"Get out"],[e("KeyC"),"Camera"]);let r=i.map(([o,a])=>`<div class="krow"><span class="kk">${o}</span><span>${a}</span></div>`).join("");r!==this.lastKeys&&(this.lastKeys=r,this.keysEl.innerHTML=r)}updateMachine(){let t=this.game,e=t.active;if(!e){this.lastMachine&&(this.machineEl.innerHTML="",this.machineEl.classList.remove("show"),this.lastMachine="");return}let i=e.hud(),n=`<div class="m-name">${gu[e.type]||e.name}${i.mode?`<span class="badge ${i.mode}">${i.mode==="dig"?"DIG":i.mode==="work"?"CRANE":"DRIVE"}</span>`:""}</div>`,r=(o,a,l,c,h="")=>`<div class="gauge ${h}"><div class="g-row"><span>${o}</span><span>${a.toFixed(a<10?1:0)}${c} / ${l}${c}</span></div><div class="bar"><i style="width:${J(a/l*100,0,100)}%"></i></div></div>`;if((e.type!=="crane"||i.mode!=="work")&&(n+=`<div class="speed"><b>${Math.round(i.speed)}</b> km/h${i.gear!==void 0?`<span class="gear">${i.gear<0?"R":i.speed<.5?"N":i.gear}</span>`:""}</div>`),e.type==="excavator"&&(n+=r("Bucket",i.fill,i.capacity," m\xB3")),e.type==="truck"&&(n+=r("Load",i.load,i.capacity," m\xB3")+(i.tip>.02?`<div class="g-note">Body raised ${Math.round(i.tip*57)}\xB0</div>`:"")),e.type==="mixer"&&(n+=r("Concrete",i.load,i.capacity," m\xB3","grey")+(i.pour>.05?'<div class="g-note pour">Pouring\u2026</div>':"")),e.type==="crane"&&i.mode==="work"){let o=J(i.util,0,1.2);n+=`<div class="crane-info"><div><span>Radius</span><b>${i.radius.toFixed(1)} m</b></div><div><span>Boom</span><b>${i.boom.toFixed(1)} m</b></div><div><span>Hook</span><b>${i.hookH.toFixed(1)} m</b></div><div><span>Load</span><b>${i.load.toFixed(1)} t</b></div></div>`,n+=`<div class="gauge lmi-g ${i.overload?"over":o>.85?"warn":""}"><div class="g-row"><span>Load moment</span><span>${Math.round(o*100)}% \xB7 max ${i.capacity.toFixed(1)} t</span></div><div class="bar"><i style="width:${Math.min(100,o*100)}%"></i></div></div>`,i.overload&&(n+='<div class="g-note warn">OVERLOAD - raise the boom or pull it in</div>')}n!==this.lastMachine&&(this.lastMachine=n,this.machineEl.innerHTML=n,this.machineEl.classList.add("show"))}updateWaypoint(){let t=this.game,e=t.jobs.waypoint();if(!e||t.menus?.open){this.wpEl.style.display="none";return}let i=t.world.terrain,n=e.y!==void 0?e.y+1.2:i.heightAt(e.x,e.z)+3.5,r=this._v.set(e.x,n,e.z),o=t.camera,a=t.active?t.active.pos:t.player.pos,l=Math.hypot(e.x-a.x,e.z-a.z);r.project(o);let c=window.innerWidth,h=window.innerHeight,u=(r.x*.5+.5)*c,f=(-r.y*.5+.5)*h,d=r.z>1;d&&(u=c-u,f=h-f);let p=46,x=d||u<p||u>c-p||f<p+60||f>h-p-70;if(l<7&&!x&&e.label!=="Target"&&e.label!=="Next element"){this.wpEl.style.display="none";return}if(u=J(u,p,c-p),f=J(f,p+60,h-p-70),this.wpEl.style.display="block",this.wpEl.style.transform=`translate(${u}px, ${f}px)`,this.wpEl.classList.toggle("edge",x),x){let g=Math.atan2(f-h/2,u-c/2);this.wpEl.querySelector(".wp-arrow").style.transform=`rotate(${g+Math.PI/2}rad)`}else this.wpEl.querySelector(".wp-arrow").style.transform="";let m=e.label+(l>8?" \xB7 "+Math.round(l)+" m":"");m!==this._wpLabel&&(this._wpLabel=m,this.wpEl.querySelector(".wp-label").textContent=m)}updateFleet(){for(let t of this.game.vehicles)t._fleetBtn&&t._fleetBtn.classList.toggle("active",t===this.game.active)}drawMapBase(){let t=document.createElement("canvas");t.width=t.height=360;let e=t.getContext("2d"),i=360/224,n=o=>(o+112)*i;e.fillStyle="#3d5a2e",e.fillRect(0,0,360,360),e.fillStyle="#2d4523",e.fillRect(0,0,360,10*i),e.fillRect(0,350-10*i,360,30);let r={depot:"#7d7a72",plant:"#a7a7a2",spoil:"#6b4a2f",quarry:"#8a8579"};for(let o in Ue){let a=Ue[o];e.fillStyle=r[o],e.fillRect(n(a.x-a.w/2),n(a.z-a.d/2),a.w*i,a.d*i)}e.strokeStyle="#2b2d30",e.lineCap="butt";for(let o of ms)e.lineWidth=o.w*i,e.beginPath(),e.moveTo(n(o.x0),n(o.z0)),e.lineTo(n(o.x1),n(o.z1)),e.stroke();e.strokeStyle="#8f8a80";for(let o of tr)e.lineWidth=o.w*i,e.beginPath(),e.moveTo(n(o.x0),n(o.z0)),e.lineTo(n(o.x1),n(o.z1)),e.stroke();e.fillStyle="rgba(255,255,255,0.85)",e.font="bold 15px Arial",e.textAlign="center",e.fillText("DEPOT",n(Ue.depot.x),n(Ue.depot.z)+5),e.fillText("PLANT",n(Ue.plant.x),n(Ue.plant.z)+5),e.fillText("SPOIL",n(Ue.spoil.x),n(Ue.spoil.z)+5),e.fillText("GRAVEL",n(Ue.quarry.x),n(Ue.quarry.z)+5),this.mapBase=t}drawMap(){let t=this.game,e=this.mapCtx,i=180,n=70,r=t.active?t.active.pos:t.player.pos,o=i/2/n;e.save(),e.clearRect(0,0,i,i),e.beginPath(),e.arc(i/2,i/2,i/2-2,0,Math.PI*2),e.clip();let a=360/224,l=(r.x+112)*a,c=(r.z+112)*a,h=n*2*a;e.drawImage(this.mapBase,l-h/2,c-h/2,h,h,0,0,i,i);let u=(p,x)=>[i/2+(p-r.x)*o,i/2+(x-r.z)*o];for(let p of t.jobs.plots){let[x,m]=u(p.def.x,p.def.z),g=p===t.jobs.plot;e.fillStyle=p.state==="done"?"#c9b9a0":g?"rgba(242,183,5,0.55)":"rgba(255,255,255,0.18)",e.fillRect(x-p.lot.hx*o,m-p.lot.hz*o,p.lot.hx*2*o,p.lot.hz*2*o),p.state==="done"&&(e.fillStyle="#a0522d",e.fillRect(x-p.pit.hx*o,m-p.pit.hz*o,p.pit.hx*2*o,p.pit.hz*2*o))}for(let p of t.vehicles){let[x,m]=u(p.pos.x,p.pos.z);e.save(),e.translate(x,m),e.rotate(-p.heading),e.fillStyle=p===t.active?"#ffd23f":"#f0a020",e.strokeStyle="#222",e.lineWidth=1,e.fillRect(-3,-5,6,10),e.strokeRect(-3,-5,6,10),e.restore()}let f=t.jobs.waypoint();if(f){let[p,x]=u(f.x,f.z),m=p-i/2,g=x-i/2,y=Math.hypot(m,g);y>i/2-10&&(p=i/2+m/y*(i/2-10),x=i/2+g/y*(i/2-10)),e.fillStyle="#4fc3ff",e.strokeStyle="#fff",e.lineWidth=2,e.beginPath(),e.arc(p,x,5,0,Math.PI*2),e.fill(),e.stroke()}e.translate(i/2,i/2);let d=t.rig.yaw;e.rotate(-d),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-7),e.lineTo(5,6),e.lineTo(0,3),e.lineTo(-5,6),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(255,255,255,0.5)",e.lineWidth=2,e.beginPath(),e.arc(i/2,i/2,i/2-2,0,Math.PI*2),e.stroke(),e.fillStyle="#fff",e.font="bold 12px Arial",e.textAlign="center",e.fillText("N",i/2,14)}};var xu=[{id:"bucket",title:"Bigger bucket",desc:"+0.4 m\xB3 per scoop",prices:[5e3,9e3]},{id:"hydraulics",title:"Hydraulic pump",desc:"Excavator arm moves 25% faster",prices:[4e3,8e3]},{id:"body",title:"Truck body extension",desc:"+3 m\xB3 per load",prices:[6e3,1e4]},{id:"engine",title:"Turbo engines",desc:"Trucks and mixer: +20% power and top speed",prices:[4e3,8e3]},{id:"drum",title:"Large mixer drum",desc:"+2 m\xB3 of concrete per trip",prices:[5e3,9e3]},{id:"winch",title:"Crane winch & slew motors",desc:"Hoist and slew 35% faster",prices:[4e3,7e3]},{id:"boom",title:"Extra boom section",desc:"+6 m of reach",prices:[9e3]}],Eo=[{id:"yellow",title:"Hardhat Yellow",color:15774234,price:0},{id:"orange",title:"Safety Orange",color:15234588,price:3e3},{id:"white",title:"Arctic White",color:15330542,price:3e3},{id:"green",title:"Forest Green",color:4028995,price:4e3},{id:"blue",title:"Royal Blue",color:3104680,price:4e3},{id:"black",title:"Night Black",color:2763824,price:6e3}],yc=class{constructor(t){this.game=t;let e=document.createElement("div");e.className="modal-wrap",e.innerHTML='<div class="modal" id="modal"></div>',document.body.appendChild(e),this.wrap=e,this.box=e.querySelector("#modal"),this.open=null,e.addEventListener("pointerdown",i=>i.stopPropagation()),e.addEventListener("click",i=>{i.target===e&&this.open!=="result"&&this.close()})}show(t,e){let i=this.game;this.open||(i.setPaused(!0),i.audio?.play("uiOpen")),this.open=t,this.box.innerHTML=e,this.wrap.classList.add("show");for(let n of this.box.querySelectorAll("button"))n.addEventListener("pointerenter",()=>i.audio?.play("uiTick",{volume:.4}))}close(){this.open&&(this.open=null,this.wrap.classList.remove("show"),this.game.audio?.play("uiClose"),this.game.setPaused(!1))}bind(t,e){let i=this.box.querySelector(t);i&&(i.onclick=n=>{this.game.audio?.play("uiClick"),e(n)})}openPause(){if(this.open==="pause")return this.close();this.show("pause",`<h2>Paused</h2><p>${this.game.jobs.objectives().title}</p>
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
      <div class="mbtns"><button class="mbtn primary" id="m-back">Got it</button></div>`),this.bind("#m-back",()=>this.close())}openShop(){let t=this.game,e=t.upgrades,i=xu.map(r=>{let o=e[r.id]||0,a=o>=r.prices.length,l=a?0:r.prices[o],c=!a&&t.jobs.money>=l;return`<div class="shop-item"><div><div class="si-t">${r.title}</div><div class="si-d">${r.desc}</div><div class="si-lv">Level ${o} / ${r.prices.length}</div></div>
        <button class="mbtn ${c?"primary":""}" data-up="${r.id}" ${c?"":"disabled"}>${a?"Maxed":ln(l)}</button></div>`}).join(""),n=Eo.map(r=>{let o=(t.ownedPaints||[]).includes(r.id)||r.price===0,a=t.paint===r.id,l=o||t.jobs.money>=r.price;return`<div class="shop-item"><div style="display:flex;gap:10px;align-items:center"><span style="width:30px;height:30px;border-radius:8px;background:${"#"+r.color.toString(16).padStart(6,"0")};display:inline-block;border:2px solid rgba(255,255,255,.4)"></span><div class="si-t">${r.title}</div></div>
        <button class="mbtn ${a?"":l?"primary":""}" data-paint="${r.id}" ${a||!l?"disabled":""}>${a?"In use":o?"Paint":ln(r.price)}</button></div>`}).join("");this.show("shop",`<h2>Upgrades</h2><div class="money-line">Cash: ${ln(t.jobs.money)}</div>${i}<h2 style="font-size:26px;margin-top:16px">Fleet paint</h2>${n}
      <div class="mbtns"><button class="mbtn" id="m-back">Close</button></div>`);for(let r of this.box.querySelectorAll("[data-up]"))r.onclick=()=>{t.buyUpgrade(r.dataset.up)&&this.openShop()};for(let r of this.box.querySelectorAll("[data-paint]"))r.onclick=()=>{t.buyPaint(r.dataset.paint)&&this.openShop()};this.bind("#m-back",()=>this.close())}openResult(t,e){let i=this.game,n=t.elements.length,r=t.elements.filter(l=>l.perfect).length,o=1+(r>=n*.5?1:0)+(r>=n*.85?1:0),a=i.sdk.active&&!this.adUsedFor?.has(t.id);this.show("result",`<h2>${t.def.name} is finished!</h2>
      <div class="stars">${"\u2605".repeat(o)}${"\u2606".repeat(3-o)}</div>
      <div class="result-big">+${ln(e)}</div>
      <p style="text-align:center">${r} of ${n} elements set perfectly. The new owners are moving in!</p>
      <div class="mbtns">
        ${a?'<button class="mbtn ad" id="m-double">Double the payout (watch an ad)</button>':""}
        <button class="mbtn primary" id="m-next">${i.jobs.plot?"Next plot: "+i.jobs.plot.def.name:"Keep exploring"}</button>
        ${i.jobs.plot?"":'<button class="mbtn" id="m-valley">Start a new valley (+25% pay)</button>'}
      </div>
      <p class="small" style="text-align:center">Total earned: ${ln(i.jobs.earned)} \xB7 Houses built: ${i.jobs.stats.built}</p>`),this.bind("#m-next",async()=>{this.close(),this.watchedReward||await i.showMidgameAd(),this.watchedReward=!1,i.focusNextPlot()}),this.bind("#m-valley",()=>this.game.newValley()),this.bind("#m-double",async()=>{let l=this.box.querySelector("#m-double");l.disabled=!0,l.textContent="Loading ad\u2026";let c=await i.showRewardedAd();this.adUsedFor=this.adUsedFor||new Set,c?(this.adUsedFor.add(t.id),this.watchedReward=!0,i.jobs.pay(e,"Bonus from the happy owners"),i.audio?.play("cashBig"),l.textContent="Payout doubled!"):l.textContent="No ad available right now"})}};var vc=class{constructor(t){this.game=t;let e=t.input,i=document.createElement("div");i.className="touch",i.innerHTML=`
      <div class="stick left" data-axis="move"><div class="nub"></div><div class="lbl" id="t-lbl-l"></div></div>
      <div class="stick right" data-axis="tool"><div class="nub"></div><div class="lbl" id="t-lbl-r"></div></div>
      <button class="tbtn" data-btn="interact" style="right:188px;bottom:18px">GET<br>IN</button>
      <button class="tbtn" data-btn="mode" style="right:30px;bottom:182px">MODE</button>
      <button class="tbtn" data-btn="action" style="right:100px;bottom:182px">BRAKE</button>
      <button class="tbtn" data-btn="camera" style="left:188px;bottom:18px">CAM</button>
      <button class="tbtn" data-aux="-1" style="left:186px;bottom:88px">\u27F2</button>
      <button class="tbtn" data-aux="1" style="left:252px;bottom:88px">\u27F3</button>
    `,document.body.appendChild(i),this.root=i,this.btn={};for(let l of i.querySelectorAll("[data-btn]"))this.btn[l.dataset.btn]=l;this.aux=[...i.querySelectorAll("[data-aux]")];for(let l of i.querySelectorAll(".stick")){let c=l.querySelector(".nub"),h=l.dataset.axis,u=null,f=0,d=0,p=58,x=g=>{let y=g.clientX-f,M=g.clientY-d,v=Math.hypot(y,M);v>p&&(y*=p/v,M*=p/v),c.style.transform=`translate(${y}px, ${M}px)`;let b=y/p,S=-M/p;e.setTouchAxis(h,Math.abs(b)<.12?0:b,Math.abs(S)<.12?0:S)};l.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),u=g.pointerId;let y=l.getBoundingClientRect();f=y.left+y.width/2,d=y.top+y.height/2,l.setPointerCapture(u),x(g),t.audio?.unlock()}),l.addEventListener("pointermove",g=>{g.pointerId===u&&x(g)});let m=g=>{g.pointerId===u&&(u=null,c.style.transform="",e.setTouchAxis(h,0,0))};l.addEventListener("pointerup",m),l.addEventListener("pointercancel",m)}for(let l of i.querySelectorAll("[data-btn]")){let c=l.dataset.btn;l.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),e.touchPress(c),l.classList.add("on"),t.audio?.unlock()});let h=()=>{e.touchRelease(c),l.classList.remove("on")};l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h),l.addEventListener("pointerleave",h)}for(let l of this.aux){let c=+l.dataset.aux;l.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),e.setTouchAxis("aux",c,0),l.classList.add("on")});let h=()=>{e.setTouchAxis("aux",0,0),l.classList.remove("on")};l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h),l.addEventListener("pointerleave",h)}let n=new Map,r=0,o=t.renderer.domElement;o.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&(n.set(l.pointerId,{x:l.clientX,y:l.clientY}),t.audio?.unlock())}),o.addEventListener("pointermove",l=>{if(l.pointerType!=="touch"||!n.has(l.pointerId))return;let c=n.get(l.pointerId);if(n.size===1&&e.touchLook((l.clientX-c.x)*1.3,(l.clientY-c.y)*1.3),c.x=l.clientX,c.y=l.clientY,n.size===2){let[h,u]=[...n.values()],f=Math.hypot(h.x-u.x,h.y-u.y);r&&e.touchZoom((r-f)*.02),r=f}});let a=l=>{n.delete(l.pointerId),n.size<2&&(r=0)};o.addEventListener("pointerup",a),o.addEventListener("pointercancel",a)}show(t){this.root.classList.toggle("show",t),document.body.classList.toggle("is-touch",t)}update(){let t=this.game,e=t.active,i=(h,u,f=!0)=>{h&&(h._t!==u&&(h.innerHTML=u,h._t=u),h.style.display=f?"flex":"none")};i(this.btn.interact,e?"GET<br>OUT":"GET<br>IN",!!e||!!t.nearestVehicle()),i(this.btn.mode,e&&e.type==="excavator"?e.mode==="dig"?"DRIVE":"DIG":e&&e.type==="crane"?e.mode==="work"?"STOW":"SETUP":"MODE",!!e&&(e.type==="excavator"||e.type==="crane")),i(this.btn.action,e&&e.type==="crane"&&e.mode==="work"?"HOOK":e?"BRAKE":"JUMP",!0),i(this.btn.camera,"CAM",!!e);let n=!!e&&e.type==="crane"&&e.mode==="work";for(let h of this.aux)h.style.display=n?"flex":"none";let r=this.root.querySelector("#t-lbl-l"),o=this.root.querySelector("#t-lbl-r"),a="MOVE",l="";e&&e.type==="excavator"?(a=e.mode==="dig"?"ARM / SWING":"DRIVE",l=e.mode==="dig"?"REACH / BUCKET":"BOOM / BUCKET"):e&&e.type==="crane"&&e.mode==="work"&&e.controlScheme==="simple"?(a="MOVE HOOK",l="HOIST"):e&&e.type==="truck"?(a="DRIVE",l="TIP"):e&&e.type==="mixer"?(a="DRIVE",l="POUR / CHUTE"):e&&e.type==="crane"&&(a=e.mode==="work"?"SLEW / BOOM":"DRIVE",l=e.mode==="work"?"TELE / HOIST":""),r.textContent!==a&&(r.textContent=a),o.textContent!==l&&(o.textContent=l);let c=this.root.querySelector(".stick.right");c.style.display=l?"block":"none"}};var __={master:.85,sfx:1,music:.45,quality:"high",scheme:"simple",hints:!0,follow:!0};function ar(s,t){let e=document.getElementById("boot-fill");e&&(e.style.width=Math.round(s*100)+"%");let i=document.getElementById("boot-msg");i&&t&&(i.textContent=t)}var _c=()=>new Promise(s=>requestAnimationFrame(()=>s()));function M_(){let s=document.getElementById("boot-msg"),t=document.querySelector(".boot-bar");t&&(t.style.display="none"),s&&(s.style.maxWidth="420px",s.style.textAlign="center",s.style.lineHeight="1.5",s.textContent="Hardhat Valley needs 3D graphics (WebGL), which this browser has switched off. Turn on hardware acceleration in your browser settings, or try another browser."),window.__noWebGL=!0}var Mc=class{constructor(t){this.container=t,this.vehicles=[],this.active=null,this.time=0,this.playTime=0,this.paused=!1,this.debug=/[?&]dev=1/.test(location.search),this.settings={...__},this.upgrades={},this.paint="yellow",this.ownedPaints=["yellow"],this.fps=60,this.fpsAcc=0,this.fpsN=0,this.lowFpsTime=0}async boot(){this.sdk=new Ul,ar(.05,"Connecting\u2026"),await this.sdk.init(2500),this.sdk.loadingStart(),this.save=new Fl(this);let t=this.save.loadSettings();t&&Object.assign(this.settings,t);let e=this.sdk.deviceType();this.touch=e?e!=="desktop":window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(hover: hover)").matches,/[?&]touch=1/.test(location.search)&&(this.touch=!0),!t&&this.touch&&(this.settings.quality="low"),ar(.12,"Pouring the foundations\u2026"),await _c();let i;try{i=new Rl({antialias:!this.touch,powerPreference:"high-performance",stencil:!1})}catch(a){throw M_(),a}i.outputColorSpace=De,i.toneMapping=Kr,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=as,this.container.appendChild(i.domElement),this.renderer=i,this.scene=new ns,this.camera=new gi(58,window.innerWidth/window.innerHeight,.22,1800),this.input=new Il(i.domElement),this.audio=new Nl,this.audio.settings.master=this.settings.master,this.audio.settings.sfx=this.settings.sfx,this.audio.settings.music=this.settings.music,this.audio.sdkMuted=this.sdk.muteAudio,this.sdk.onSettings(a=>{this.audio.sdkMuted=!!(a&&a.muteAudio),this.audio.applyVolumes()}),hu(),this.sky=new Kl(this.scene,i),this.post=new zl(i),this.post.settings.fogColor.copy(this.sky.colors.horizon).multiplyScalar(1.05),ar(.25,"Shaping the valley\u2026"),await _c(),this.world=new Zl(this.scene),this.world.build(i),ar(.6,"Parking the machines\u2026"),await _c(),this.dirt=new Ql(this),this.rig=new Ll(this.camera,this.world.terrain),this.player=new Jl(this),this.excavator=new uc(this),this.truck=new oc(this),this.mixer=new dc(this),this.crane=new gc(this),this.vehicles.push(this.excavator,this.truck,this.mixer,this.crane),this.delivery=new ac(this);for(let a of[...this.vehicles,this.delivery])Mp(a.root,this.world.tex.macro,a.type==="crane"?{lo:.4,hi:2.2}:{});let n=Hf;this.excavator.place(n.excavator.x,n.excavator.z,n.excavator.yaw),this.truck.place(n.truck.x,n.truck.z,n.truck.yaw),this.mixer.place(n.mixer.x,n.mixer.z,n.mixer.yaw),this.crane.place(n.crane.x,n.crane.z,n.crane.yaw),this.player.setPosition(n.player.x,n.player.z,n.player.yaw),this.rig.setOrbitBehind(n.player.yaw,7.5),ar(.8,"Reading the plans\u2026"),await _c(),this.jobs=new sc(this),this.tutorial=new rc(this),this.crew=new lc(this);let r=this.save.load();r&&this.restore(r),(!r||this.jobs.plots.every(a=>a.state==="locked"))&&this.jobs.start(),this.applyUpgrades(),this.applyPaint(this.paint),this.grass=new Gl(this.world,this.scene),this.grass.setHoles(Ji.map(a=>{let l=Cn(a);return{x0:a.x-l.hx-.5,z0:a.z-l.hz-.5,x1:a.x+l.hx+.5,z1:a.z+l.hz+.5}})),this.hud=new xc(this),this.menus=new yc(this),this.touchUi=new vc(this),this.touchUi.show(this.touch),this.applyQuality(this.settings.quality),this.excavator.controlScheme=this.settings.scheme==="pro"?"pro":"simple",this.crane.controlScheme=this.settings.scheme==="pro"?"pro":"simple",this.bindGlobalEvents(),this.onResize(),ar(1,"Ready!"),this.renderer.render(this.scene,this.camera),this.last=performance.now(),this.renderer.setAnimationLoop(a=>this.frame(a)),this.ready=!0;let o=document.getElementById("boot");o&&o.classList.add("hide"),this.sdk.loadingStop(),this.sdk.gameplayStart(),r?this.jobs.cycle&&this.jobs.plots.every(a=>a.state!=="done")&&this.jobs.current===0?this.hud.banner("A new valley","Contracts pay "+Math.round(this.jobs.payMultiplier()*100)+"% now. Your machines and upgrades came along.",5):this.hud.banner("Welcome back",this.jobs.objectives().title,3.5):this.hud.banner("Hardhat Valley","Your first job: the "+this.jobs.plot.def.name+". Hop in the excavator!",5)}bindGlobalEvents(){window.addEventListener("resize",()=>this.onResize());let t=()=>this.audio.unlock();window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),document.addEventListener("touchend",t),document.addEventListener("visibilitychange",()=>{document.hidden?(this.audio.suspend(),this.save.write(),!this.menus.open&&!this.sdk.adRunning&&this.menus.openPause()):this.sdk.adRunning||this.audio.resume()}),window.addEventListener("pagehide",()=>this.save.write())}onResize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix();let i=this.renderer.getPixelRatio();this.dirt.setScale(e*i),this.post&&this.post.setSize(t*i,e*i)}setSetting(t,e){this.settings[t]=e,(t==="master"||t==="sfx"||t==="music")&&(this.audio.settings[t]=e,this.audio.applyVolumes(),t==="music"&&e>0&&!this.audio.musicStarted&&this.audio.startMusic()),t==="quality"&&this.applyQuality(e),t==="scheme"&&(this.excavator.controlScheme=e==="pro"?"pro":"simple",this.crane.controlScheme=e==="pro"?"pro":"simple"),this.save.saveSettings(this.settings)}applyQuality(t){let e=window.devicePixelRatio||1,i=t==="low"?Math.min(e,1):t==="medium"?Math.min(e,1.5):Math.min(e,2);this.renderer.setPixelRatio(i),this.sky.setQuality(t),this.post.setQuality(t),this.scene.fog=this.post.enabled?null:this.sky.fog,this.world?.setQuality?.(t),this.grass?.setQuality(t),this.camera.far=t==="low"?700:1800,this.camera.updateProjectionMatrix(),this.onResize()}buyUpgrade(t){let e=xu.find(r=>r.id===t),i=this.upgrades[t]||0;if(!e||i>=e.prices.length)return!1;let n=e.prices[i];return this.jobs.money<n?!1:(this.jobs.money-=n,this.upgrades[t]=i+1,this.applyUpgrades(),this.audio.play("cashBig"),this.hud.toast(e.title,"Upgrade installed"),this.save.mark(!0),!0)}buyPaint(t){let e=Eo.find(i=>i.id===t);if(!e)return!1;if(!this.ownedPaints.includes(t)){if(this.jobs.money<e.price)return!1;this.jobs.money-=e.price,this.ownedPaints.push(t),this.audio.play("cashBig")}return this.applyPaint(t),this.save.mark(!0),!0}applyPaint(t){let e=Eo.find(i=>i.id===t)||Eo[0];this.paint=e.id,Dt().paintYellow.color.setHex(e.color),_p(Dt().paintYellow)}applyUpgrades(){let t=this.upgrades;this.excavator.capacity=1.2+.4*(t.bucket||0),this.excavator.speedBoost=1+.25*(t.hydraulics||0),this.truck.capacity=10+3*(t.body||0),this.truck.engineBoost=1+.2*(t.engine||0),this.mixer.engineBoost=1+.2*(t.engine||0),this.mixer.capacity=8+2*(t.drum||0),this.crane.winchBoost=1+.35*(t.winch||0),this.crane.boomBoost=6*(t.boom||0)}collideWithVehicles(t,e,i){let n=!1;for(let r of this.vehicles)r===i||!r.collideCircle||r.collideCircle(t,e)&&(n=!0);return n}nearestVehicle(t=4.5){let e=null,i=t;for(let n of this.vehicles){let r=n.doorWorld(),o=Math.hypot(r.x-this.player.pos.x,r.z-this.player.pos.z),a=Math.hypot(n.pos.x-this.player.pos.x,n.pos.z-this.player.pos.z)-n.boundR*.6,l=Math.min(o,a);l<i&&(i=l,e=n)}return e}enterVehicle(t){this.active=t,t.enter(),this.player.setVisible(!1),this.rig.setOrbitBehind(t.heading,t.camDist),this.rig.snap(),this.rig.mode==="hook"&&t.type!=="crane"&&(this.rig.mode="orbit"),this.audio.play("door",{pos:t.pos,volume:.6}),this.tutorial?.onEnter(t)}exitVehicle(t=!1){let e=this.active;if(!e||!t&&Math.abs(e.speed)>3)return;e.exit(),this.active=null;let i=e.doorWorld(),n=new C(i.x,0,i.z);this.world.collide(n,.4),this.collideWithVehicles(n,.4,null),this.player.setPosition(n.x,n.z,e.heading+Math.PI/2),this.player.setVisible(!0),this.rig.mode="orbit",this.rig.distTarget=7.5,this.audio.play("door",{pos:e.pos,volume:.6})}callMachine(t){this.active===t||this.switching||(this.switching=!0,this.hud.fade(!0),setTimeout(()=>{this.active&&this.exitVehicle(!0);let e=t.doorWorld();this.player.setPosition(e.x,e.z,t.heading),this.enterVehicle(t),this.rig.snap(),this.hud.fade(!1),this.switching=!1},280))}groundAt(t,e){let i=this.jobs?.plotNear(t,e);return i?i.supportAt(t,e):this.world.terrain.heightAt(t,e)}onConcrete(t,e){let i=this.jobs?.plotNear(t,e);return!!(i&&i.slabSupport&&i.inPit(t,e))}onDeposit(t,e,i,n){this.jobs.onDeposit(t,e,i,n)}onDug(t){this.jobs.onDug(t)}onPoured(t,e){this.jobs.onPoured(t,e)}onConcreteWasted(t){this.jobs.onConcreteWasted(t)}onMixerLoading(t,e){if(Math.random()<e*8){let i=t.hopperWorld();this.dirt.puff(i.x,t.pos.y+3.8,i.z,1,.9,[.7,.7,.68],.35,-.5)}}hint(t){this.hud?.hint(t)}onPlotComplete(t,e){this.sdk.happytime(),this.audio.play("fanfare"),setTimeout(()=>this.audio.play("confetti"),250),this.confetti(t),this.hud.banner("Handed over!",t.def.name+" is finished.",3),setTimeout(()=>{this.active&&Math.abs(this.active.speed)>1&&(this.active.speed=0),this.menus.openResult(t,e)},2200)}confetti(t){let e=[[1,.8,.1],[.3,.8,1],[1,.4,.4],[.5,1,.5]];for(let i=0;i<40;i++){let n=e[i%e.length];this.dirt.puff(t.def.x+(Math.random()-.5)*8,t.slabTop+4+Math.random()*3,t.def.z+(Math.random()-.5)*8,1,.5,n,.9,-.4)}}focusNextPlot(){let t=this.jobs.plot;if(!t){this.hud.banner("Valley complete!","Every plot is built. Keep exploring - more contracts are coming soon.",6);return}this.hud.banner("New contract",t.def.name+" - plot "+t.id+". Dig the pit!",5)}async showMidgameAd(){this.sdk.active&&await this.sdk.requestAd("midgame",{start:()=>{this.audio.adMuted=!0,this.audio.applyVolumes(),this.setPaused(!0,!0)},end:()=>{this.audio.adMuted=!1,this.audio.applyVolumes(),this.setPaused(!1,!0)}})}async showRewardedAd(){return this.sdk.active?this.sdk.requestAd("rewarded",{start:()=>{this.audio.adMuted=!0,this.audio.applyVolumes()},end:()=>{this.audio.adMuted=!1,this.audio.applyVolumes()}}):!1}setPaused(t,e=!1){e&&(this.adPaused=t),this.paused=t||!!this.adPaused||!!(this.menus&&this.menus.open),this.paused?this.sdk.gameplayStop():this.sdk.gameplayStart()}newValley(){let t=this.jobs,e={v:1,t:Date.now(),jobs:{cur:0,money:t.money,earned:t.earned,stats:t.stats,cycle:(t.cycle||0)+1,plots:[]},upgrades:this.upgrades,paint:this.paint,ownedPaints:this.ownedPaints,machines:null,player:null,terrain:"",tutorial:{d:this.tutorial.serialize().d,off:!0},playTime:Math.round(this.playTime||0)};this.sdk.setItem("hardhat-valley-save-v1",JSON.stringify(e)),this.save.write=()=>{},location.reload()}resetProgress(){this.save.clear(),this.save.write=()=>{},location.reload()}restore(t){try{this.upgrades=t.upgrades||{},this.paint=t.paint||"yellow",this.ownedPaints=t.ownedPaints||["yellow",this.paint],this.playTime=t.playTime||0,this.world.terrain.deserialize(t.terrain),this.jobs.restore(t.jobs);for(let e of this.vehicles)t.machines&&t.machines[e.type]&&e.restore(t.machines[e.type]);t.player&&this.player.setPosition(t.player.x,t.player.z,0),t.tutorial&&this.tutorial.restore(t.tutorial)}catch(e){console.warn("restore failed",e)}}frame(t){let e=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.debugFixedDt&&(e=this.debugFixedDt),this.trackFps(e),this.input.update(),this.paused?this.input.pressed("pause")&&this.menus.open&&this.menus.open!=="result"&&this.menus.close():this.handleGlobalInput();let i=Math.max(1,Math.ceil(e/(1/60)-.01)),n=e/i;if(!this.paused&&e>0){for(let a=0;a<i;a++)this.step(n);this.playTime+=e,this.jobs.update(e),this.tutorial.update(e),this.save.update(e)}let r=this.input.takeMouse();if(!this.active&&!this.paused){let a=this.input.axis("tool");r.dx+=a.x*260*e,r.dy-=a.y*160*e}let o=this.focusInfo();if(this.debugCam||this.rig.update(e,this.paused?{dx:0,dy:0,wheel:0}:r,o,t),this.sky.update(e,this.debugFocus||o.pos,this.camera),fo.value+=e,this.grass&&(this.grass.setFlatteners(this.grassFlatteners()),this.grass.update(e,this.camera)),this.world.terrain.flush(10),(this._lodT=(this._lodT||0)+1)%10===0&&this.world.terrain.updateLod(this.camera.position,this.settings.quality==="low"?40:this.settings.quality==="medium"?55:72),this.audio.update(this.camera),this.renderDt=e,this.audio.ready){for(let a of this.vehicles)this.audio.updateMachine(a,a===this.active,this.rig.mode!=="orbit");this.audio.updateMachine(this.delivery,!1,!1)}this.hud.update(e),this.touch&&this.touchUi.update(),this.post.render(this.scene,this.camera,e,this.sky.sunDir),this.input.endFrame()}grassFlatteners(){let t=this._flat||(this._flat=[]);t.length=0;let e=(r,o,a)=>t.push({x:r,z:o,r:a}),i={truck:[2.3,1.8],mixer:[2.3,1.8],crane:[2.9,1.9],delivery:[2.6,1.8]};for(let r of[...this.vehicles,this.delivery]){if(!r||!r.pos)continue;let o=i[r.type];if(!o){e(r.pos.x,r.pos.z,2.5);continue}let a=r.forward();e(r.pos.x+a.x*o[0],r.pos.z+a.z*o[0],o[1]),e(r.pos.x-a.x*o[0],r.pos.z-a.z*o[0],o[1])}this.active||e(this.player.pos.x,this.player.pos.z,.6);for(let r of this.crew?.workers||[])r.group.visible&&e(r.pos.x,r.pos.z,.5);let n=this.camera.position;return t.sort((r,o)=>(r.x-n.x)**2+(r.z-n.z)**2-((o.x-n.x)**2+(o.z-n.z)**2)),t}trackFps(t){t<=0||(this.fpsAcc+=t,this.fpsN++,this.fpsAcc>1&&(this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=0,this.fpsN=0,this.fps<32&&!this.paused?this.lowFpsTime++:this.lowFpsTime=Math.max(0,this.lowFpsTime-1),this.lowFpsTime>6&&this.settings.quality!=="low"&&!this.autoDropped&&!this.debug&&(this.autoDropped=!0,this.setSetting("quality",this.settings.quality==="high"?"medium":"low"))))}handleGlobalInput(){let t=this.input;if(t.pressed("pause")){this.menus.openPause();return}if(t.pressed("help")){this.menus.openHelp();return}if(t.pressed("shop")){this.menus.openShop();return}if(t.pressed("interact"))if(this.active)this.exitVehicle();else{let e=this.nearestVehicle();e&&this.enterVehicle(e)}for(let e=0;e<this.vehicles.length;e++)t.pressed("v"+(e+1))&&this.callMachine(this.vehicles[e]);if(t.pressed("camera")&&this.active){let e=this.active.type==="crane"?["orbit","cab","hook"]:["orbit","cab"],i=e.indexOf(this.rig.mode);this.rig.mode=e[(i+1)%e.length],this.rig.snap()}t.pressed("horn")&&this.active&&this.audio.play("horn",{pos:this.active.pos,volume:.9,vary:!1})}step(t){this.time+=t,this.active||this.player.update(t,this.input,this.rig.yaw);for(let e of this.vehicles)e.update(t,e===this.active?this.input:null);this.delivery.update(t),this.crew.update(t),this.dirt.update(t)}focusInfo(){if(this.active){let t=this.active.focus();return this.settings.follow||(t.follow=!1),t}return{pos:this.player.pos,heading:this.player.heading,speed:this.player.speed,height:1.5,follow:!1}}debugStep(t,e=1/60){let i=Math.round(t/e);for(let n=0;n<i;n++)this.input.update(),this.handleGlobalInput(),this.step(e),this.jobs.update(e),this.input.endFrame();this.world.terrain.flush(1e3)}debugView(t,e,i,n,r,o){this.debugCam=!0,this.debugFocus=new C(n,r,o),this.camera.position.set(t,e,i),this.camera.lookAt(n,r,o)}};var b_=document.getElementById("game"),Cp=new Mc(b_);window.__game=Cp;Cp.boot().catch(s=>{if(console.error(s),window.__noWebGL)return;let t=document.getElementById("boot-error");t&&(t.style.display="block",t.textContent="Something went wrong while starting the game: "+(s&&s.message?s.message:s))});})();

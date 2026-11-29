var _t={fullId:"0.1.0_Unassigned_release_build-010_20261129T213847Z_gee794ca2407c_web",version:"0.1.0",codename:"Unassigned",builtAtUtc:"2026-11-29T21:38:47.145Z",sourceRevision:"ee794ca2407c85991056b28c222ac796396507a8",sourceDirty:!1};var ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Au=0,Uc=1,Ru=2;var Fc=1,Ea=2,Jn=3,di=0,sn=1,dn=2,mi=0,is=1,Oc=2,kc=3,Bc=4,Cu=5,Di=100,Pu=101,Iu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,jo=204,Qo=205,ku=206,Bu=207,zu=208,Hu=209,Vu=210,Gu=211,Wu=212,$u=213,Xu=214,Ta=0,Aa=1,Ra=2,ss=3,Ca=4,Pa=5,Ia=6,La=7,zc=0,qu=1,Yu=2,gi=0,Zu=1,Ju=2,Ku=3,Da=4,ju=5,Qu=6,ed=7;var Hc=300,us=301,ds=302,Na=303,Ua=304,ro=306,Ni=1e3,Li=1001,ea=1002,Rn=1003,td=1004;var oo=1005;var Bn=1006,Fa=1007;var zi=1008;var Wn=1009,Vc=1010,Gc=1011,Qs=1012,Oa=1013,Hi=1014,Kn=1015,er=1016,ka=1017,Ba=1018,tr=1020,Wc=35902,$c=35899,Xc=1021,qc=1022,Pn=1023,Hs=1026,nr=1027,Yc=1028,za=1029,Zc=1030,Ha=1031;var Va=1033,ao=33776,lo=33777,co=33778,ho=33779,Ga=35840,Wa=35841,$a=35842,Xa=35843,qa=36196,Ya=37492,Za=37496,Ja=37808,Ka=37809,ja=37810,Qa=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,ll=37820,cl=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,ml=36285,gl=36286;var Cr=2300,ta=2301,Ko=2302,Sc=2400,wc=2401,Ec=2402;var nd=3200,id=3201;var Jc=0,sd=1,xi="",Ft="srgb",rs="srgb-linear",Pr="linear",ft="srgb";var ts=7680;var Tc=519,rd=512,od=513,ad=514,Kc=515,ld=516,cd=517,hd=518,ud=519,Ac=35044;var jc="300 es",kn=2e3,Ir=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Er=Math.PI/180,Vs=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Qc(i,e){return(i%e+e)%e}function tp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function np(i,e,t){return i!==e?(t-i)/(e-i):0}function Tr(i,e,t){return(1-t)*i+t*e}function ip(i,e,t,n){return Tr(i,e,1-Math.exp(-t*n))}function sp(i,e=1){return e-Math.abs(Qc(i,e*2)-e)}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lp(i,e){return i+Math.random()*(e-i)}function cp(i){return i*(.5-Math.random())}function hp(i){i!==void 0&&(tu=i);let e=tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(i){return i*Er}function dp(i){return i*Vs}function fp(i){return(i&i-1)===0&&i!==0}function pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ir={DEG2RAD:Er,RAD2DEG:Vs,generateUUID:fs,clamp:je,euclideanModulo:Qc,mapLinear:tp,inverseLerp:np,lerp:Tr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:dp,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:en,denormalize:Bs},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),T=Math.atan2(R,p*S);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let x=a*S;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new F,nu=new Cn,Je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],v=s[4],x=s[7],R=s[2],T=s[5],E=s[8];return r[0]=o*_+a*S+l*R,r[3]=o*m+a*v+l*T,r[6]=o*p+a*x+l*E,r[1]=c*_+h*S+u*R,r[4]=c*m+h*v+u*T,r[7]=c*p+h*x+u*E,r[2]=d*_+f*S+g*R,r[5]=d*m+f*v+g*T,r[8]=d*p+f*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new Je;function eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=Lr("canvas");return i.style.display="block",i}var iu={};function Gs(i){i in iu||(iu[i]=!0,console.warn(i))}function fd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var su=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var lt=xp();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Lr("canvas")),As.width=e.width,As.height=e.height;let s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,Ws=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vp=0,tc=new F,ln=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Bn,o=zi,a=Pn,l=Wn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=fs(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Hc;ln.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,R=(p+1)/2,T=(h+d)/4,E=(u+_)/4,I=(g+m)/4;return v>x&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=E/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=I/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),Io.subVectors(this.max,yr),Rs.subVectors(e.a,yr),Cs.subVectors(e.b,yr),Ps.subVectors(e.c,yr),Ei.subVectors(Cs,Rs),Ti.subVectors(Ps,Cs),Ki.subVectors(Rs,Ps);let t=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Ki.z,Ki.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Ki.z,0,-Ki.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Ki.y,Ki.x,0];return!nc(t,Rs,Cs,Ps,Io)||(t=[1,0,0,0,1,0,0,0,1],!nc(t,Rs,Cs,Ps,Io))?!1:(Lo.crossVectors(Ei,Ti),t=[Lo.x,Lo.y,Lo.z],nc(t,Rs,Cs,Ps,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,Po=new Yn,Rs=new F,Cs=new F,Ps=new F,Ei=new F,Ti=new F,Ki=new F,yr=new F,Io=new F,Lo=new F,ji=new F;function nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ji.fromArray(i,r);let a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yp=new Yn,Mr=new F,ic=new F,$s=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(ic)),this.expandByPoint(Mr.copy(e.center).sub(ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ai=new F,sc=new F,Do=new F,Ai=new F,rc=new F,No=new F,oc=new F,os=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sc.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Do),a=Ai.dot(this.direction),l=-Ai.dot(Do),c=Ai.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sc).addScaledVector(Do,d),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){rc.subVectors(t,e),No.subVectors(n,e),oc.crossVectors(rc,No);let o=this.direction.dot(oc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let l=a*this.direction.dot(No.crossVectors(Ai,No));if(l<0)return null;let c=a*this.direction.dot(rc.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(oc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,bp)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ri.crossVectors(n,_n),Ri.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ri.crossVectors(n,_n)),Ri.normalize(),Uo.crossVectors(_n,Ri),s[0]=Ri.x,s[4]=Uo.x,s[8]=_n.x,s[1]=Ri.y,s[5]=Uo.y,s[9]=_n.y,s[2]=Ri.z,s[6]=Uo.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],v=n[7],x=n[11],R=n[15],T=s[0],E=s[4],I=s[8],M=s[12],y=s[1],P=s[5],O=s[9],H=s[13],k=s[2],B=s[6],A=s[10],L=s[14],U=s[3],$=s[7],X=s[11],q=s[15];return r[0]=o*T+a*y+l*k+c*U,r[4]=o*E+a*P+l*B+c*$,r[8]=o*I+a*O+l*A+c*X,r[12]=o*M+a*H+l*L+c*q,r[1]=h*T+u*y+d*k+f*U,r[5]=h*E+u*P+d*B+f*$,r[9]=h*I+u*O+d*A+f*X,r[13]=h*M+u*H+d*L+f*q,r[2]=g*T+_*y+m*k+p*U,r[6]=g*E+_*P+m*B+p*$,r[10]=g*I+_*O+m*A+p*X,r[14]=g*M+_*H+m*L+p*q,r[3]=S*T+v*y+x*k+R*U,r[7]=S*E+v*P+x*B+R*$,r[11]=S*I+v*O+x*A+R*X,r[15]=S*M+v*H+x*L+R*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,R=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,T=t*S+n*v+s*x+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=S*E,e[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*E,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*E,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*E,e[4]=v*E,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*E,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*E,e[8]=x*E,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*E,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*E,e[12]=R*E,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*E,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,S=l*c,v=l*h,x=l*u,R=n.x,T=n.y,E=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+x)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+v)*E,s[9]=(m-S)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let c=1/r,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===kn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ir)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===kn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ir)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Is=new F,Fn=new Ct,Mp=new F(0,0,0),bp=new F(1,1,1),Ri=new F,Uo=new F,_n=new F,ou=new Ct,au=new Cn,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sp=0,lu=new F,Ls=new Cn,li=new Ct,Fo=new F,br=new F,wp=new F,Ep=new Cn,cu=new F(1,0,0),hu=new F(0,1,0),uu=new F(0,0,1),du={type:"added"},Tp={type:"removed"},Ds={type:"childadded",child:null},ac={type:"childremoved",child:null},Yt=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new zn,n=new Cn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Je}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fo.copy(e):Fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(br,Fo,this.up):li.lookAt(Fo,br,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(li),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new F(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new F,ci=new F,lc=new F,hi=new F,Ns=new F,Us=new F,fu=new F,cc=new F,hc=new F,uc=new F,dc=new Pt,fc=new Pt,pc=new Pt,Ii=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),ci.subVectors(n,t),lc.subVectors(e,t);let o=On.dot(On),a=On.dot(ci),l=On.dot(lc),c=ci.dot(ci),h=ci.dot(lc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return dc.setScalar(0),fc.setScalar(0),pc.setScalar(0),dc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,n),pc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dc,r.x),o.addScaledVector(fc,r.y),o.addScaledVector(pc,r.z),o}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),ci.subVectors(e,t),On.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),On.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Us.subVectors(r,n),cc.subVectors(e,n);let l=Ns.dot(cc),c=Us.dot(cc);if(l<=0&&c<=0)return t.copy(n);hc.subVectors(e,s);let h=Ns.dot(hc),u=Us.dot(hc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ns,o);uc.subVectors(e,r);let f=Ns.dot(uc),g=Us.dot(uc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Us,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return fu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(fu,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Qc(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mc(o,r,e+1/3),this.g=mc(o,r,e),this.b=mc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return lt.workingToColorSpace(Xt.copy(this),e),Math.round(je(Xt.r*255,0,255))*65536+Math.round(je(Xt.g*255,0,255))*256+Math.round(je(Xt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Ft){lt.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Oo);let n=Tr(Ci.h,Oo.h,t),s=Tr(Ci.s,Oo.s,t),r=Tr(Ci.l,Oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new it;it.NAMES=pd;var Ap=0,Ui=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=is,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Qo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Qo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hn=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new F,ko=new de,Rp=0,yn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ac&&(e.usage=this.usage),e}};var Nr=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ur=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cp=0,An=new Ct,gc=new Yt,Fs=new F,vn=new Yn,Sr=new Yn,Gt=new F,cn=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eh(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(vn.min,Sr.min),vn.expandByPoint(Gt),Gt.addVectors(vn.max,Sr.max),vn.expandByPoint(Gt)):(vn.expandByPoint(Sr.min),vn.expandByPoint(Sr.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(e,c),Gt.add(Fs)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new F,l[I]=new F;let c=new F,h=new F,u=new F,d=new de,f=new de,g=new de,_=new F,m=new F;function p(I,M,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[M].add(_),a[y].add(_),l[I].add(m),l[M].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,M=S.length;I<M;++I){let y=S[I],P=y.start,O=y.count;for(let H=P,k=P+O;H<k;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let v=new F,x=new F,R=new F,T=new F;function E(I){R.fromBufferAttribute(s,I),T.copy(R);let M=a[I];v.copy(M),v.sub(R.multiplyScalar(R.dot(M))).normalize(),x.crossVectors(T,M);let P=x.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,M=S.length;I<M;++I){let y=S[I],P=y.start,O=y.count;for(let H=P,k=P+O;H<k;H+=3)E(e.getX(H+0)),E(e.getX(H+1)),E(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new yn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new Ct,Qi=new os,Bo=new $s,mu=new F,zo=new F,Ho=new F,Vo=new F,xc=new F,Go=new F,gu=new F,Wo=new F,ze=class extends Yt{constructor(e=new cn,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(xc.fromBufferAttribute(u,e),o?Go.addScaledVector(xc,h):Go.addScaledVector(xc.sub(t),h))}t.add(Go)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Bo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Bo,mu)===null||Qi.origin.distanceToSquared(mu)>(e.far-e.near)**2))&&(pu.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(pu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,R=v;x<R;x+=3){let T=a.getX(x),E=a.getX(x+1),I=a.getX(x+2);s=$o(this,p,e,n,c,h,u,T,E,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=$o(this,o,e,n,c,h,u,S,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,R=v;x<R;x+=3){let T=x,E=x+1,I=x+2;s=$o(this,p,e,n,c,h,u,T,E,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=m,v=m+1,x=m+2;s=$o(this,o,e,n,c,h,u,S,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Pp(i,e,t,n,s,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===di,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:i}}function $o(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,zo),i.getVertexPosition(l,Ho),i.getVertexPosition(c,Vo);let h=Pp(i,e,t,n,zo,Ho,Vo,gu);if(h){let u=new F;Ii.getBarycoord(gu,zo,Ho,Vo,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,l,c,u,new de)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};Ii.getNormal(zo,Ho,Vo,d.normal),h.face=d,h.barycoord=u}return h}var hn=class i extends cn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(_,m,p,S,v,x,R,T,E,I,M){let y=x/E,P=R/I,O=x/2,H=R/2,k=T/2,B=E+1,A=I+1,L=0,U=0,$=new F;for(let X=0;X<A;X++){let q=X*P-H;for(let ae=0;ae<B;ae++){let Pe=ae*y-O;$[_]=Pe*S,$[m]=q*v,$[p]=k,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(ae/E),u.push(1-X/I),L+=1}}for(let X=0;X<I;X++)for(let q=0;q<E;q++){let ae=d+q+B*X,Pe=d+q+B*(X+1),ye=d+(q+1)+B*(X+1),Te=d+(q+1)+B*X;l.push(ae,Pe,Te),l.push(Pe,ye,Te),U+=6}a.addGroup(f,U,M),f+=U,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var md={clone:ps,merge:Zt},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fr=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new F,xu=new de,_u=new de,qt=class extends Fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,xu,_u),t.subVectors(_u,xu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,ks=1,ra=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Os,ks,e,t);s.layers=this.layers,this.add(s);let r=new qt(Os,ks,e,t);r.layers=this.layers,this.add(r);let o=new qt(Os,ks,e,t);o.layers=this.layers,this.add(o);let a=new qt(Os,ks,e,t);a.layers=this.layers,this.add(a);let l=new qt(Os,ks,e,t);l.layers=this.layers,this.add(l);let c=new qt(Os,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Or=class extends ln{constructor(e=[],t=us,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oa=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:mi});r.uniforms.tEquirect.value=t;let o=new ze(s,r),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=Bn),new ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},tt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var kr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Br=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var _c=new F,Up=new F,Fp=new Je,tn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_c.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fp.getNormalMatrix(e),s=this.coplanarPoint(_c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new $s,Op=new de(.5,.5),Xo=new F,Ys=class{constructor(e=new tn,t=new tn,n=new tn,s=new tn,r=new tn,o=new tn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],v=r[13],x=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,p-g,R-S).normalize(),s[1].setComponents(c+o,f+h,p+g,R+S).normalize(),s[2].setComponents(c+a,f+u,p+_,R+v).normalize(),s[3].setComponents(c-a,f-u,p-_,R-v).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,R-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,R-x).normalize(),t===kn)s[5].setComponents(c+l,f+d,p+m,R+x).normalize();else if(t===Ir)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=Op.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fi=class extends ln{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends ln{constructor(e,t,n=Hi,s,r,o,a=Rn,l=Rn,c,h=Hs,u=1){if(h!==Hs&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vr=class i extends cn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},as=class i extends cn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function S(){let x=new F,R=new F,T=0,E=(t-e)/n;for(let I=0;I<=r;I++){let M=[],y=I/r,P=y*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,k=H*l+a,B=Math.sin(k),A=Math.cos(k);R.x=P*B,R.y=-y*n+m,R.z=P*A,u.push(R.x,R.y,R.z),x.set(B,E,A).normalize(),d.push(x.x,x.y,x.z),f.push(H,1-y),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let y=_[M][I],P=_[M+1][I],O=_[M+1][I+1],H=_[M][I+1];(e>0||M!==0)&&(h.push(y,P,H),T+=3),(t>0||M!==r-1)&&(h.push(P,O,H),T+=3)}c.addGroup(p,T,0),p+=T}function v(x){let R=g,T=new de,E=new F,I=0,M=x===!0?e:t,y=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let P=g;for(let O=0;O<=s;O++){let k=O/s*l+a,B=Math.cos(k),A=Math.sin(k);E.x=M*A,E.y=m*y,E.z=M*B,u.push(E.x,E.y,E.z),d.push(0,y,0),T.x=B*.5+.5,T.y=A*.5*y+.5,f.push(T.x,T.y),g++}for(let O=0;O<s;O++){let H=R+O,k=P+O;x===!0?h.push(k,k+1,H):h.push(k+1,k,H),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pi=class i extends as{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zs=class extends nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},aa=class extends Zs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var qo=new F,vc=new nh,yc=new nh,Mc=new nh,la=class extends nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),vc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),yc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Mc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Mc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vc.calc(l),yc.calc(l),Mc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function kp(i,e){let t=1-i;return t*t*e}function Bp(i,e){return 2*(1-i)*i*e}function zp(i,e){return i*i*e}function Ar(i,e,t,n){return kp(i,e)+Bp(i,t)+zp(i,n)}function Hp(i,e){let t=1-i;return t*t*t*e}function Vp(i,e){let t=1-i;return 3*t*t*i*e}function Gp(i,e){return 3*(1-i)*i*i*e}function Wp(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return Hp(i,e)+Vp(i,t)+Gp(i,n)+Wp(i,s)}var Gr=class extends nn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends nn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wr=class extends nn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends nn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends nn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends nn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y),Ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(vu(a,l.x,c.x,h.x,u.x),vu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:la,CubicBezierCurve:Gr,CubicBezierCurve3:ca,EllipseCurve:Zs,LineCurve:Wr,LineCurve3:ha,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Xr,SplineCurve:qr}),da=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ua[s.type]().fromJSON(s))}return this}},Zn=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wr(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $r(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Gr(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Zs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ls=class extends Zn{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Zn().fromJSON(s))}return this}};function $p(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Jp(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Yr(r,o,t,a,l,c,0),o}function gd(i,e,t,n,s){let r;if(s===am(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=yu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=yu(o/n|0,i[o],i[o+1],r);return r&&Js(r,r.next)&&(Jr(r),r=r.next),r}function cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Js(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&tm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?qp(i,n,s,r):Xp(i)){e.push(l.i,i.i,c.i),Jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Yp(cs(i),e),Yr(i,e,t,n,s,r,2)):o===2&&Zp(i,e,t,n,s,r):Yr(cs(i),e,t,n,s,r,1);break}}}function Xp(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&wr(s,a,r,l,o,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Rt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),p=Rc(f,g,e,t,n),S=Rc(_,m,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&wr(a,h,l,u,c,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&wr(a,h,l,u,c,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&wr(a,h,l,u,c,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&wr(a,h,l,u,c,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Yp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Js(n,s)&&_d(n,t,t.next,s)&&Zr(n,s)&&Zr(s,n)&&(e.push(n.i,t.i,s.i),Jr(t),Jr(t.next),t=i=s),t=t.next}while(t!==i);return cs(t)}function Zp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sm(o,a)){let l=vd(o,a);o=cs(o,o.next),l=cs(l,l.next),Yr(o,e,t,n,s,r,0),Yr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Jp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=gd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(im(c))}s.sort(Kp);for(let r=0;r<s.length;r++)t=jp(s[r],t);return t}function Kp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function jp(i,e){let t=Qp(i,e);if(!t)return e;let n=vd(t,i);return cs(n,n.next),cs(t,t.next)}function Qp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Js(i,t))return t;do{if(Js(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Zr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&em(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function em(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function tm(i,e,t,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,nm(s)}function nm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function im(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function wr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&xd(i,e,t,n,s,r,o,a)}function sm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rm(i,e)&&(Zr(i,e)&&Zr(e,i)&&om(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||Js(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Js(i,e){return i.x===e.x&&i.y===e.y}function _d(i,e,t,n){let s=Zo(Rt(i,e,t)),r=Zo(Rt(i,e,n)),o=Zo(Rt(t,n,i)),a=Zo(Rt(t,n,e));return!!(s!==r&&o!==a||s===0&&Yo(i,t,e)||r===0&&Yo(i,n,e)||o===0&&Yo(t,i,n)||a===0&&Yo(t,e,n))}function Yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zo(i){return i>0?1:i<0?-1:0}function rm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_d(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zr(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function om(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vd(i,e){let t=Cc(i.i,i.x,i.y),n=Cc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yu(i,e,t,n){let s=Cc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Pc=class{static triangulate(e,t,n=2){return $p(e,t,n)}},ns=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Mu(e),bu(n,e);let o=e.length;t.forEach(Mu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,bu(n,t[l]);let a=Pc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Mu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ks=class i extends cn{constructor(e=new ls([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:lm,v,x=!1,R,T,E,I;p&&(v=p.getSpacedPoints(h),x=!0,d=!1,R=p.computeFrenetFrames(h,!1),T=new F,E=new F,I=new F),d||(m=0,f=0,g=0,_=0);let M=a.extractPoints(c),y=M.shape,P=M.holes;if(!ns.isClockWise(y)){y=y.reverse();for(let se=0,te=P.length;se<te;se++){let ee=P[se];ns.isClockWise(ee)&&(P[se]=ee.reverse())}}function H(se){let ee=10000000000000001e-36,ne=se[0];for(let ge=1;ge<=se.length;ge++){let le=ge%se.length,xe=se[le],Xe=xe.x-ne.x,We=xe.y-ne.y,C=Xe*Xe+We*We,b=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(ne.x),Math.abs(ne.y)),W=ee*b*b;if(C<=W){se.splice(le,1),ge--;continue}ne=xe}}H(y),P.forEach(H);let k=P.length,B=y;for(let se=0;se<k;se++){let te=P[se];y=y.concat(te)}function A(se,te,ee){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(te,ee)}let L=y.length;function U(se,te,ee){let ne,ge,le,xe=se.x-te.x,Xe=se.y-te.y,We=ee.x-se.x,C=ee.y-se.y,b=xe*xe+Xe*Xe,W=xe*C-Xe*We;if(Math.abs(W)>Number.EPSILON){let j=Math.sqrt(b),oe=Math.sqrt(We*We+C*C),Q=te.x-Xe/j,Ne=te.y+xe/j,pe=ee.x-C/oe,Ie=ee.y+We/oe,Le=((pe-Q)*C-(Ie-Ne)*We)/(xe*C-Xe*We);ne=Q+xe*Le-se.x,ge=Ne+Xe*Le-se.y;let ce=ne*ne+ge*ge;if(ce<=2)return new de(ne,ge);le=Math.sqrt(ce/2)}else{let j=!1;xe>Number.EPSILON?We>Number.EPSILON&&(j=!0):xe<-Number.EPSILON?We<-Number.EPSILON&&(j=!0):Math.sign(Xe)===Math.sign(C)&&(j=!0),j?(ne=-Xe,ge=xe,le=Math.sqrt(b)):(ne=xe,ge=Xe,le=Math.sqrt(b/2))}return new de(ne/le,ge/le)}let $=[];for(let se=0,te=B.length,ee=te-1,ne=se+1;se<te;se++,ee++,ne++)ee===te&&(ee=0),ne===te&&(ne=0),$[se]=U(B[se],B[ee],B[ne]);let X=[],q,ae=$.concat();for(let se=0,te=k;se<te;se++){let ee=P[se];q=[];for(let ne=0,ge=ee.length,le=ge-1,xe=ne+1;ne<ge;ne++,le++,xe++)le===ge&&(le=0),xe===ge&&(xe=0),q[ne]=U(ee[ne],ee[le],ee[xe]);X.push(q),ae=ae.concat(q)}let Pe;if(m===0)Pe=ns.triangulateShape(B,P);else{let se=[],te=[];for(let ee=0;ee<m;ee++){let ne=ee/m,ge=f*Math.cos(ne*Math.PI/2),le=g*Math.sin(ne*Math.PI/2)+_;for(let xe=0,Xe=B.length;xe<Xe;xe++){let We=A(B[xe],$[xe],le);me(We.x,We.y,-ge),ne===0&&se.push(We)}for(let xe=0,Xe=k;xe<Xe;xe++){let We=P[xe];q=X[xe];let C=[];for(let b=0,W=We.length;b<W;b++){let j=A(We[b],q[b],le);me(j.x,j.y,-ge),ne===0&&C.push(j)}ne===0&&te.push(C)}}Pe=ns.triangulateShape(se,te)}let ye=Pe.length,Te=g+_;for(let se=0;se<L;se++){let te=d?A(y[se],ae[se],Te):y[se];x?(E.copy(R.normals[0]).multiplyScalar(te.x),T.copy(R.binormals[0]).multiplyScalar(te.y),I.copy(v[0]).add(E).add(T),me(I.x,I.y,I.z)):me(te.x,te.y,0)}for(let se=1;se<=h;se++)for(let te=0;te<L;te++){let ee=d?A(y[te],ae[te],Te):y[te];x?(E.copy(R.normals[se]).multiplyScalar(ee.x),T.copy(R.binormals[se]).multiplyScalar(ee.y),I.copy(v[se]).add(E).add(T),me(I.x,I.y,I.z)):me(ee.x,ee.y,u/h*se)}for(let se=m-1;se>=0;se--){let te=se/m,ee=f*Math.cos(te*Math.PI/2),ne=g*Math.sin(te*Math.PI/2)+_;for(let ge=0,le=B.length;ge<le;ge++){let xe=A(B[ge],$[ge],ne);me(xe.x,xe.y,u+ee)}for(let ge=0,le=P.length;ge<le;ge++){let xe=P[ge];q=X[ge];for(let Xe=0,We=xe.length;Xe<We;Xe++){let C=A(xe[Xe],q[Xe],ne);x?me(C.x,C.y+v[h-1].y,v[h-1].x+ee):me(C.x,C.y,u+ee)}}}Y(),J();function Y(){let se=s.length/3;if(d){let te=0,ee=L*te;for(let ne=0;ne<ye;ne++){let ge=Pe[ne];Ee(ge[2]+ee,ge[1]+ee,ge[0]+ee)}te=h+m*2,ee=L*te;for(let ne=0;ne<ye;ne++){let ge=Pe[ne];Ee(ge[0]+ee,ge[1]+ee,ge[2]+ee)}}else{for(let te=0;te<ye;te++){let ee=Pe[te];Ee(ee[2],ee[1],ee[0])}for(let te=0;te<ye;te++){let ee=Pe[te];Ee(ee[0]+L*h,ee[1]+L*h,ee[2]+L*h)}}n.addGroup(se,s.length/3-se,0)}function J(){let se=s.length/3,te=0;re(B,te),te+=B.length;for(let ee=0,ne=P.length;ee<ne;ee++){let ge=P[ee];re(ge,te),te+=ge.length}n.addGroup(se,s.length/3-se,1)}function re(se,te){let ee=se.length;for(;--ee>=0;){let ne=ee,ge=ee-1;ge<0&&(ge=se.length-1);for(let le=0,xe=h+m*2;le<xe;le++){let Xe=L*le,We=L*(le+1),C=te+ne+Xe,b=te+ge+Xe,W=te+ge+We,j=te+ne+We;$e(C,b,W,j)}}}function me(se,te,ee){l.push(se),l.push(te),l.push(ee)}function Ee(se,te,ee){at(se),at(te),at(ee);let ne=s.length/3,ge=S.generateTopUV(n,s,ne-3,ne-2,ne-1);D(ge[0]),D(ge[1]),D(ge[2])}function $e(se,te,ee,ne){at(se),at(te),at(ne),at(te),at(ee),at(ne);let ge=s.length/3,le=S.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);D(le[0]),D(le[1]),D(le[3]),D(le[1]),D(le[2]),D(le[3])}function at(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function D(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ua[s.type]().fromJSON(s)),new i(n,e.options)}},lm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(d,1-g),new de(_,1-p)]:[new de(a,1-l),new de(h,1-u),new de(f,1-g),new de(m,1-p)]}};function cm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gn=class i extends cn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let v=0;v<c;v++){let x=v*u-r;g.push(x,-S,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let v=S+c*p,x=S+c*(p+1),R=S+1+c*(p+1),T=S+1+c*p;f.push(v,x,T),f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var un=class i extends cn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+x,1-v),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let v=h[p][S+1],x=h[p][S],R=h[p+1][S],T=h[p+1][S+1];(p!==0||o>0)&&f.push(v,x,T),(p!==n-1||l<Math.PI)&&f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mn=class i extends cn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kr=class i extends cn{constructor(e=new Xr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new de,h=new F,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function _(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),S(),p()}function m(v){h=e.getPointAt(v/t,h);let x=o.normals[v],R=o.binormals[v];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,I=Math.sin(E),M=-Math.cos(E);l.x=M*x.x+I*R.x,l.y=M*x.y+I*R.y,l.z=M*x.z+I*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let R=(s+1)*(v-1)+(x-1),T=(s+1)*v+(x-1),E=(s+1)*v+x,I=(s+1)*(v-1)+x;g.push(R,T,I),g.push(T,E,I)}}function S(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)c.x=v/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bn=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fa=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ma=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wc:r=e,a=2*t-n;break;case Ec:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:o=e,l=2*n-t;break;case Ec:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+S*o[c+R]+v*o[l+R]+x*o[u+R];return r}},ga=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},xa=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jo(t,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jo(e.times,Array),values:Jo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&hm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ta;var Fi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Cr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var va=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="number";var ya=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},jr=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Cr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="vector";var ba=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yd=new ba,Sa=class{constructor(e){this.manager=e!==void 0?e:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},eo=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bc=new Ct,Su=new F,wu=new F,Ic=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var to=class extends Fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lc=class extends Ic{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Lc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wa=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ih="\\[\\]\\.:\\/",um=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",dm="[^"+ih.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",sh),pm=/(WCOD+)?/.source.replace("WCOD",dm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),xm=new RegExp("^"+fm+pm+mm+gm+"$"),_m=["material","materials","bones","map"],Dc=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(um,"")}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Dc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var Eu=new Ct,io=class{constructor(e,t,n=0,s=1/0){this.ray=new os(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(e,t=!0,n=[]){return Nc(e,this,n,t),n.sort(Tu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nc(e[s],this,n,t);return n.sort(Tu),n}};function Tu(i,e){return i.distance-e.distance}function Nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nc(r[o],e,t,!0)}}var js=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var so=class extends Xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function rh(i,e,t,n){let s=vm(n);switch(t){case Xc:return i*e;case Yc:return i*e/s.components*s.byteLength;case za:return i*e/s.components*s.byteLength;case Zc:return i*e*2/s.components*s.byteLength;case Ha:return i*e*2/s.components*s.byteLength;case qc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Va:return i*e*4/s.components*s.byteLength;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:case Xa:return Math.max(i,16)*Math.max(e,8)/4;case Ga:case $a:return Math.max(i,8)*Math.max(e,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hl:case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vm(i){switch(i){case Wn:case Vc:return{byteLength:1,components:1};case Qs:case Gc:case er:return{byteLength:2,components:1};case ka:case Ba:return{byteLength:2,components:4};case Hi:case Oa:case Kn:return{byteLength:4,components:1};case Wc:case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$m=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,p0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,y0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,M0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,k0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,og=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,kg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gg=`#define PHONG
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
}`,Wg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$g=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qg=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Em,alphatest_fragment:Tm,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:Im,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:Hm,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Wm,common:$m,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Km,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:_0,lights_physical_fragment:v0,lights_physical_pars_fragment:y0,lights_fragment_begin:M0,lights_fragment_maps:b0,lights_fragment_end:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:C0,map_particle_fragment:P0,map_particle_pars_fragment:I0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:D0,morphinstance_vertex:N0,morphcolor_vertex:U0,morphnormal_vertex:F0,morphtarget_pars_vertex:O0,morphtarget_vertex:k0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:H0,normal_pars_vertex:V0,normal_vertex:G0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:K0,project_vertex:j0,dithering_fragment:Q0,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:dg,tonemapping_fragment:fg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:_g,uv_vertex:vg,worldpos_vertex:yg,background_vert:Mg,background_frag:bg,backgroundCube_vert:Sg,backgroundCube_frag:wg,cube_vert:Eg,cube_frag:Tg,depth_vert:Ag,depth_frag:Rg,distanceRGBA_vert:Cg,distanceRGBA_frag:Pg,equirect_vert:Ig,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:kg,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:Hg,meshnormal_frag:Vg,meshphong_vert:Gg,meshphong_frag:Wg,meshphysical_vert:$g,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Zg,points_frag:Jg,shadow_vert:Kg,shadow_frag:jg,sprite_vert:Qg,sprite_frag:ex},ve={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},jn={basic:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new it(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Zt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Zt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new it(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Zt([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Zt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Zt([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Zt([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Zt([ve.common,ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Zt([ve.lights,ve.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};jn.physical={uniforms:Zt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var xl={r:0,b:0,g:0},ms=new zn,tx=new Ct;function nx(i,e,t,n,s,r,o){let a=new it(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,R=g(v);R===null?p(a,l):R&&R.isColor&&(p(R,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let R=g(x);R&&(R.isCubeTexture||R.mapping===ro)?(h===void 0&&(h=new ze(new hn(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:ps(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ms.copy(x.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(ms)),h.material.toneMapped=lt.getTransfer(R.colorSpace)!==ft,(u!==R||d!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ze(new Gn(2,2),new Vn({name:"BackgroundMaterial",uniforms:ps(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=lt.getTransfer(R.colorSpace)!==ft,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(xl,th(i)),n.buffers.color.setClear(xl.r,xl.g,xl.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m,dispose:S}}function ix(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,P,O,H,k){let B=!1,A=u(H,O,P);r!==A&&(r=A,c(r.object)),B=f(y,H,O,k),B&&g(y,H,O,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(y,P,O,H),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,O){let H=O.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let B=k[P.id];B===void 0&&(B={},k[P.id]=B);let A=B[H];return A===void 0&&(A=d(l()),B[H]=A),A}function d(y){let P=[],O=[],H=[];for(let k=0;k<t;k++)P[k]=0,O[k]=0,H[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:H,object:y,attributes:{},index:null}}function f(y,P,O,H){let k=r.attributes,B=P.attributes,A=0,L=O.getAttributes();for(let U in L)if(L[U].location>=0){let X=k[U],q=B[U];if(q===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),X===void 0||X.attribute!==q||q&&X.data!==q.data)return!0;A++}return r.attributesNum!==A||r.index!==H}function g(y,P,O,H){let k={},B=P.attributes,A=0,L=O.getAttributes();for(let U in L)if(L[U].location>=0){let X=B[U];X===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(X=y.instanceColor));let q={};q.attribute=X,X&&X.data&&(q.data=X.data),k[U]=q,A++}r.attributes=k,r.attributesNum=A,r.index=H}function _(){let y=r.newAttributes;for(let P=0,O=y.length;P<O;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){let O=r.newAttributes,H=r.enabledAttributes,k=r.attributeDivisors;O[y]=1,H[y]===0&&(i.enableVertexAttribArray(y),H[y]=1),k[y]!==P&&(i.vertexAttribDivisor(y,P),k[y]=P)}function S(){let y=r.newAttributes,P=r.enabledAttributes;for(let O=0,H=P.length;O<H;O++)P[O]!==y[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function v(y,P,O,H,k,B,A){A===!0?i.vertexAttribIPointer(y,P,O,k,B):i.vertexAttribPointer(y,P,O,H,k,B)}function x(y,P,O,H){_();let k=H.attributes,B=O.getAttributes(),A=P.defaultAttributeValues;for(let L in B){let U=B[L];if(U.location>=0){let $=k[L];if($===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),$!==void 0){let X=$.normalized,q=$.itemSize,ae=e.get($);if(ae===void 0)continue;let Pe=ae.buffer,ye=ae.type,Te=ae.bytesPerElement,Y=ye===i.INT||ye===i.UNSIGNED_INT||$.gpuType===Oa;if($.isInterleavedBufferAttribute){let J=$.data,re=J.stride,me=$.offset;if(J.isInstancedInterleavedBuffer){for(let Ee=0;Ee<U.locationSize;Ee++)p(U.location+Ee,J.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ee=0;Ee<U.locationSize;Ee++)m(U.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Ee=0;Ee<U.locationSize;Ee++)v(U.location+Ee,q/U.locationSize,ye,X,re*Te,(me+q/U.locationSize*Ee)*Te,Y)}else{if($.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)p(U.location+J,$.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let J=0;J<U.locationSize;J++)m(U.location+J);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let J=0;J<U.locationSize;J++)v(U.location+J,q/U.locationSize,ye,X,q*Te,q/U.locationSize*J*Te,Y)}}else if(A!==void 0){let X=A[L];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}S()}function R(){I();for(let y in n){let P=n[y];for(let O in P){let H=P[O];for(let k in H)h(H[k].object),delete H[k];delete P[O]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let O in P){let H=P[O];for(let k in H)h(H[k].object),delete H[k];delete P[O]}delete n[y.id]}function E(y){for(let P in n){let O=n[P];if(O[y.id]===void 0)continue;let H=O[y.id];for(let k in H)h(H[k].object),delete H[k];delete O[y.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function sx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Pn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Kn&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function ox(i){let e=this,t=null,n=0,s=!1,r=!1,o=new tn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,v=S*4,x=p.clippingState||null;l.value=x,x=h(g,d,v,f);for(let R=0;R!==v;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ax(i){let e=new WeakMap;function t(o,a){return a===Na?o.mapping=us:a===Ua&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Na||a===Ua)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var rr=4,Md=[.125,.215,.35,.446,.526,.582],_s=20,oh=new to,bd=new it,ah=null,lh=0,ch=0,hh=!1,xs=(1+Math.sqrt(5))/2,sr=1/xs,Sd=[new F(-xs,sr,0),new F(xs,sr,0),new F(-sr,0,xs),new F(sr,0,xs),new F(0,xs,-sr),new F(0,xs,sr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],lx=new F,yl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=lx}=r;ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ah,lh,ch),this._renderer.xr.enabled=hh,e.scissorTest=!1,_l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:er,format:Pn,colorSpace:rs,depthBuffer:!1},s=wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cx(r)),this._blurMaterial=hx(r,e,t)}return s}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,n,s,r){let l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(bd),u.toneMapping=gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Hn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new ze(new hn,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(bd),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let R=this._cubeSize;_l(s,x*R,v>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===us||e.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;_l(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sd[(s-r-1)%Sd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ze(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_s-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],S=0;for(let E=0;E<_s;++E){let I=E/_,M=Math.exp(-I*I/2);p.push(M),E===0?S+=M:E<m&&(S+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let x=this._sizeLods[s],R=3*x*(s>v-rr?s-v+rr:0),T=4*(this._cubeSize-x);_l(t,R,T,3*x,2*x),l.setRenderTarget(t),l.render(u,oh)}};function cx(i){let e=[],t=[],n=[],s=i,r=i-rr+1+Md.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-rr?l=Md[o-i+rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,I=T>2?0:-1,M=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];S.set(M,_*g*T),v.set(d,m*g*T);let y=[T,T,T,T,T,T];x.set(y,p*g*T)}let R=new cn;R.setAttribute("position",new yn(S,_)),R.setAttribute("uv",new yn(v,m)),R.setAttribute("faceIndex",new yn(x,p)),e.push(R),s>rr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wd(i,e,t){let n=new qn(i,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _l(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hx(i,e,t){let n=new Float32Array(_s),s=new F(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ed(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Td(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function ux(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Na||l===Ua,h=l===us||l===ds;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new yl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new yl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function dx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let v=0,x=S.length;v<x;v+=3){let R=S[v+0],T=S[v+1],E=S[v+2];d.push(R,T,T,E,E,R)}}else if(g!==void 0){let S=g.array;_=g.version;for(let v=0,x=S.length/3-1;v<x;v+=3){let R=v+0,T=v+1,E=v+2;d.push(R,T,T,E,E,R)}}else return;let m=new(eh(d)?Ur:Nr)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function px(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*R*4*u),E=new Dr(T,x,R,u);E.type=Kn,E.needsUpdate=!0;let I=v*4;for(let y=0;y<u;y++){let P=m[y],O=p[y],H=S[y],k=x*R*4*y;for(let B=0;B<P.count;B++){let A=B*I;f===!0&&(s.fromBufferAttribute(P,B),T[k+A+0]=s.x,T[k+A+1]=s.y,T[k+A+2]=s.z,T[k+A+3]=0),g===!0&&(s.fromBufferAttribute(O,B),T[k+A+4]=s.x,T[k+A+5]=s.y,T[k+A+6]=s.z,T[k+A+7]=0),_===!0&&(s.fromBufferAttribute(H,B),T[k+A+8]=s.x,T[k+A+9]=s.y,T[k+A+10]=s.z,T[k+A+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new de(x,R)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var $d=new ln,Ad=new zr(1,1),Xd=new Dr,qd=new sa,Yd=new Or,Rd=[],Cd=[],Pd=new Float32Array(16),Id=new Float32Array(9),Ld=new Float32Array(4);function ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bl(i,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),kt(t,n)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),kt(t,n)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),kt(t,n)}}function Ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ad.compareFunction=Kc,r=Ad):r=$d,t.setTexture2D(e||r,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qd,s)}function Ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yd,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xd,s)}function Ox(i){switch(i){case 5126:return _x;case 35664:return vx;case 35665:return yx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function kx(i,e){i.uniform1fv(this.addr,e)}function Bx(i,e){let t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function zx(i,e){let t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Hx(i,e){let t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Vx(i,e){let t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gx(i,e){let t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wx(i,e){let t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $x(i,e){i.uniform1iv(this.addr,e)}function Xx(i,e){i.uniform2iv(this.addr,e)}function qx(i,e){i.uniform3iv(this.addr,e)}function Yx(i,e){i.uniform4iv(this.addr,e)}function Zx(i,e){i.uniform1uiv(this.addr,e)}function Jx(i,e){i.uniform2uiv(this.addr,e)}function Kx(i,e){i.uniform3uiv(this.addr,e)}function jx(i,e){i.uniform4uiv(this.addr,e)}function Qx(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||$d,r[o])}function e_(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qd,r[o])}function t_(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Yd,r[o])}function n_(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xd,r[o])}function i_(i){switch(i){case 5126:return kx;case 35664:return Bx;case 35665:return zx;case 35666:return Hx;case 35674:return Vx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return $x;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Jx;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}var dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i_(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Dd(i,e){i.seq.push(e),i.map[e.id]=e}function s_(i,e,t){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dd(t,c===void 0?new dh(a,i,e):new fh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ph(a),Dd(t,u)),t=u}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);s_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Nd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r_=37297,o_=0;function a_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ud=new Je;function l_(i){lt._getMatrix(Ud,lt.workingColorSpace,i);let e=`mat3( ${Ud.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+a_(i.getShaderSource(e),a)}else return r}function c_(i,e){let t=l_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function h_(i,e){let t;switch(e){case Zu:t="Linear";break;case Ju:t="Reinhard";break;case Ku:t="Cineon";break;case Da:t="ACESFilmic";break;case Qu:t="AgX";break;case ed:t="Neutral";break;case ju:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new F;function u_(){lt.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function f_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function uo(i){return i!==""}function Od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(m_,x_)}var g_=new Map;function x_(i,e){let t=Qe[e];if(t===void 0){let n=g_.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(__,v_)}function v_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function y_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ea?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function M_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case ds:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function S_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zc:e="ENVMAP_BLENDING_MULTIPLY";break;case qu:e="ENVMAP_BLENDING_MIX";break;case Yu:e="ENVMAP_BLENDING_ADD";break}return e}function w_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function E_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=y_(t),c=M_(t),h=b_(t),u=S_(t),d=w_(t),f=d_(t),g=f_(r),_=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(m=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==gi?h_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,c_("linearToOutputTexel",t.outputColorSpace),u_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=mh(o),o=Od(o,t),o=kd(o,t),a=mh(a),a=Od(a,t),a=kd(a,t),o=Bd(o),a=Bd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+o,x=S+p+a,R=Nd(s,s.VERTEX_SHADER,v),T=Nd(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(R)||"",k=s.getShaderInfoLog(T)||"",B=O.trim(),A=H.trim(),L=k.trim(),U=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{let X=Fd(s,R,"vertex"),q=Fd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+X+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(A===""||L==="")&&($=!1);$&&(P.diagnostics={runnable:U,programLog:B,vertexShader:{log:A,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(R),s.deleteShader(T),I=new or(s,_),M=p_(s,_)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,r_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var T_=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}};function A_(i,e,t,n,s,r,o){let a=new Xs,l=new gh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,O,H){let k=O.fog,B=H.geometry,A=M.isMeshStandardMaterial?O.environment:null,L=(M.isMeshStandardMaterial?t:e).get(M.envMap||A),U=L&&L.mapping===ro?L.image.height:null,$=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,q=X!==void 0?X.length:0,ae=0;B.morphAttributes.position!==void 0&&(ae=1),B.morphAttributes.normal!==void 0&&(ae=2),B.morphAttributes.color!==void 0&&(ae=3);let Pe,ye,Te,Y;if($){let dt=jn[$];Pe=dt.vertexShader,ye=dt.fragmentShader}else Pe=M.vertexShader,ye=M.fragmentShader,l.update(M),Te=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let J=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),me=H.isInstancedMesh===!0,Ee=H.isBatchedMesh===!0,$e=!!M.map,at=!!M.matcap,D=!!L,se=!!M.aoMap,te=!!M.lightMap,ee=!!M.bumpMap,ne=!!M.normalMap,ge=!!M.displacementMap,le=!!M.emissiveMap,xe=!!M.metalnessMap,Xe=!!M.roughnessMap,We=M.anisotropy>0,C=M.clearcoat>0,b=M.dispersion>0,W=M.iridescence>0,j=M.sheen>0,oe=M.transmission>0,Q=We&&!!M.anisotropyMap,Ne=C&&!!M.clearcoatMap,pe=C&&!!M.clearcoatNormalMap,Ie=C&&!!M.clearcoatRoughnessMap,Le=W&&!!M.iridescenceMap,ce=W&&!!M.iridescenceThicknessMap,Se=j&&!!M.sheenColorMap,He=j&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,Me=!!M.specularColorMap,Ke=!!M.specularIntensityMap,z=oe&&!!M.transmissionMap,fe=oe&&!!M.thicknessMap,_e=!!M.gradientMap,Re=!!M.alphaMap,he=M.alphaTest>0,ie=!!M.alphaHash,De=!!M.extensions,qe=gi;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(qe=i.toneMapping);let Mt={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:Pe,fragmentShader:ye,defines:M.defines,customVertexShaderID:Te,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&H._colorsTexture!==null,instancing:me,instancingColor:me&&H.instanceColor!==null,instancingMorph:me&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:rs,alphaToCoverage:!!M.alphaToCoverage,map:$e,matcap:at,envMap:D,envMapMode:D&&L.mapping,envMapCubeUVHeight:U,aoMap:se,lightMap:te,bumpMap:ee,normalMap:ne,displacementMap:d&&ge,emissiveMap:le,normalMapObjectSpace:ne&&M.normalMapType===sd,normalMapTangentSpace:ne&&M.normalMapType===Jc,metalnessMap:xe,roughnessMap:Xe,anisotropy:We,anisotropyMap:Q,clearcoat:C,clearcoatMap:Ne,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ie,dispersion:b,iridescence:W,iridescenceMap:Le,iridescenceThicknessMap:ce,sheen:j,sheenColorMap:Se,sheenRoughnessMap:He,specularMap:Ue,specularColorMap:Me,specularIntensityMap:Ke,transmission:oe,transmissionMap:z,thicknessMap:fe,gradientMap:_e,opaque:M.transparent===!1&&M.blending===is&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:he,alphaHash:ie,combine:M.combine,mapUv:$e&&_(M.map.channel),aoMapUv:se&&_(M.aoMap.channel),lightMapUv:te&&_(M.lightMap.channel),bumpMapUv:ee&&_(M.bumpMap.channel),normalMapUv:ne&&_(M.normalMap.channel),displacementMapUv:ge&&_(M.displacementMap.channel),emissiveMapUv:le&&_(M.emissiveMap.channel),metalnessMapUv:xe&&_(M.metalnessMap.channel),roughnessMapUv:Xe&&_(M.roughnessMap.channel),anisotropyMapUv:Q&&_(M.anisotropyMap.channel),clearcoatMapUv:Ne&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(M.sheenRoughnessMap.channel),specularMapUv:Ue&&_(M.specularMap.channel),specularColorMapUv:Me&&_(M.specularColorMap.channel),specularIntensityMapUv:Ke&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:fe&&_(M.thicknessMap.channel),alphaMapUv:Re&&_(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ne||We),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!B.attributes.uv&&($e||Re),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:H.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ae,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:$e&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:le&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===dn,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:De&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&M.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(S(y,M),v(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let y=g[M.type],P;if(y){let O=jn[y];P=md.clone(O.uniforms)}else P=M.uniforms;return P}function R(M,y){let P;for(let O=0,H=h.length;O<H;O++){let k=h[O];if(k.cacheKey===y){P=k,++P.usedTimes;break}}return P===void 0&&(P=new E_(i,y,M,r),h.push(P)),P}function T(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:I}}function R_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function C_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||C_),n.length>1&&n.sort(d||Hd),s.length>1&&s.sort(d||Hd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function P_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vd,i.set(n,[o])):s>=r.length?(o=new Vd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function I_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new it};break;case"SpotLight":t={position:new F,direction:new F,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function L_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var D_=0;function N_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function U_(i){let e=new I_,t=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Ct,o=new Ct;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,v=0,x=0,R=0,T=0,E=0;c.sort(N_);for(let M=0,y=c.length;M<y;M++){let P=c[M],O=P.color,H=P.intensity,k=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*H,u+=O.g*H,d+=O.b*H;else if(P.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(P.sh.coefficients[A],H);E++}else if(P.isDirectionalLight){let A=e.get(P);if(A.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,U=t.get(P);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=P.shadow.matrix,S++}n.directional[f]=A,f++}else if(P.isSpotLight){let A=e.get(P);A.position.setFromMatrixPosition(P.matrixWorld),A.color.copy(O).multiplyScalar(H),A.distance=k,A.coneCos=Math.cos(P.angle),A.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),A.decay=P.decay,n.spot[_]=A;let L=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,L.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=L.matrix,P.castShadow){let U=t.get(P);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=B,x++}_++}else if(P.isRectAreaLight){let A=e.get(P);A.color.copy(O).multiplyScalar(H),A.halfWidth.set(P.width*.5,0,0),A.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=A,m++}else if(P.isPointLight){let A=e.get(P);if(A.color.copy(P.color).multiplyScalar(P.intensity),A.distance=P.distance,A.decay=P.decay,P.castShadow){let L=P.shadow,U=t.get(P);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=A,g++}else if(P.isHemisphereLight){let A=e.get(P);A.skyColor.copy(P.color).multiplyScalar(H),A.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[p]=A,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==v||I.numSpotShadows!==x||I.numSpotMaps!==R||I.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=R,I.numLightProbes=E,n.version=D_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Gd(i){let e=new U_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function F_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gd(i),e.set(s,[a])):r>=o.length?(a=new Gd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function B_(i,e,t){let n=new Ys,s=new de,r=new de,o=new Pt,a=new fa({depthPacking:id}),l=new pa,c={},h=t.maxTextureSize,u={[di]:sn,[sn]:di,[dn]:dn},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:O_,fragmentShader:k_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new cn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let p=this.type;this.render=function(T,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(mi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==Jn&&this.type===Jn,k=p===Jn&&this.type!==Jn;for(let B=0,A=T.length;B<A;B++){let L=T[B],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();if(s.multiply($),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,U.mapSize.y=r.y)),U.map===null||H===!0||k===!0){let q=this.type!==Jn?{minFilter:Rn,magFilter:Rn}:{};U.map!==null&&U.map.dispose(),U.map=new qn(s.x,s.y,q),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let X=U.getViewportCount();for(let q=0;q<X;q++){let ae=U.getViewport(q);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),O.viewport(o),U.updateMatrices(L,q),n=U.getFrustum(),x(E,I,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===Jn&&S(U,I),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,P)};function S(T,E){let I=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,I,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,I,f,_,null)}function v(T,E,I,M){let y=null,P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let O=y.uuid,H=E.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let B=k[H];B===void 0&&(B=y.clone(),k[H]=B,E.addEventListener("dispose",R)),y=B}if(y.visible=E.visible,y.wireframe=E.wireframe,M===Jn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=i.properties.get(y);O.light=I}return y}function x(T,E,I,M,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let H=e.update(T),k=T.material;if(Array.isArray(k)){let B=H.groups;for(let A=0,L=B.length;A<L;A++){let U=B[A],$=k[U.materialIndex];if($&&$.visible){let X=v(T,$,M,y);T.onBeforeShadow(i,T,E,I,H,X,U),i.renderBufferDirect(I,null,H,X,T,U),T.onAfterShadow(i,T,E,I,H,X,U)}}}else if(k.visible){let B=v(T,k,M,y);T.onBeforeShadow(i,T,E,I,H,B,null),i.renderBufferDirect(I,null,H,B,T,null),T.onAfterShadow(i,T,E,I,H,B,null)}}let O=T.children;for(let H=0,k=O.length;H<k;H++)x(O[H],E,I,M,y)}function R(T){T.target.removeEventListener("dispose",R);for(let I in c){let M=c[I],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var z_={[Ta]:Aa,[Ra]:Ia,[Ca]:La,[ss]:Pa,[Aa]:Ta,[Ia]:Ra,[La]:Ca,[Pa]:ss};function H_(i,e){function t(){let z=!1,fe=new Pt,_e=null,Re=new Pt(0,0,0,0);return{setMask:function(he){_e!==he&&!z&&(i.colorMask(he,he,he,he),_e=he)},setLocked:function(he){z=he},setClear:function(he,ie,De,qe,Mt){Mt===!0&&(he*=qe,ie*=qe,De*=qe),fe.set(he,ie,De,qe),Re.equals(fe)===!1&&(i.clearColor(he,ie,De,qe),Re.copy(fe))},reset:function(){z=!1,_e=null,Re.set(-1,0,0,0)}}}function n(){let z=!1,fe=!1,_e=null,Re=null,he=null;return{setReversed:function(ie){if(fe!==ie){let De=e.get("EXT_clip_control");ie?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),fe=ie;let qe=he;he=null,this.setClear(qe)}},getReversed:function(){return fe},setTest:function(ie){ie?J(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(ie){_e!==ie&&!z&&(i.depthMask(ie),_e=ie)},setFunc:function(ie){if(fe&&(ie=z_[ie]),Re!==ie){switch(ie){case Ta:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ie}},setLocked:function(ie){z=ie},setClear:function(ie){he!==ie&&(fe&&(ie=1-ie),i.clearDepth(ie),he=ie)},reset:function(){z=!1,_e=null,Re=null,he=null,fe=!1}}}function s(){let z=!1,fe=null,_e=null,Re=null,he=null,ie=null,De=null,qe=null,Mt=null;return{setTest:function(dt){z||(dt?J(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(dt){fe!==dt&&!z&&(i.stencilMask(dt),fe=dt)},setFunc:function(dt,ri,$n){(_e!==dt||Re!==ri||he!==$n)&&(i.stencilFunc(dt,ri,$n),_e=dt,Re=ri,he=$n)},setOp:function(dt,ri,$n){(ie!==dt||De!==ri||qe!==$n)&&(i.stencilOp(dt,ri,$n),ie=dt,De=ri,qe=$n)},setLocked:function(dt){z=dt},setClear:function(dt){Mt!==dt&&(i.clearStencil(dt),Mt=dt)},reset:function(){z=!1,fe=null,_e=null,Re=null,he=null,ie=null,De=null,qe=null,Mt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,v=null,x=null,R=null,T=null,E=new it(0,0,0),I=0,M=!1,y=null,P=null,O=null,H=null,k=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,L=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),A=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),A=L>=2);let $=null,X={},q=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Pe=new Pt().fromArray(q),ye=new Pt().fromArray(ae);function Te(z,fe,_e,Re){let he=new Uint8Array(4),ie=i.createTexture();i.bindTexture(z,ie),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<_e;De++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(fe+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ie}let Y={};Y[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(ss),ee(!1),ne(Uc),J(i.CULL_FACE),se(mi);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function re(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function me(z,fe){return u[z]!==fe?(i.bindFramebuffer(z,fe),u[z]=fe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ee(z,fe){let _e=f,Re=!1;if(z){_e=d.get(fe),_e===void 0&&(_e=[],d.set(fe,_e));let he=z.textures;if(_e.length!==he.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,De=he.length;ie<De;ie++)_e[ie]=i.COLOR_ATTACHMENT0+ie;_e.length=he.length,Re=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Re=!0);Re&&i.drawBuffers(_e)}function $e(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let at={[Di]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};at[Lu]=i.MIN,at[Du]=i.MAX;let D={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[Qo]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(z,fe,_e,Re,he,ie,De,qe,Mt,dt){if(z===mi){_===!0&&(re(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),z!==Cu){if(z!==m||dt!==M){if((p!==Di||x!==Di)&&(i.blendEquation(i.FUNC_ADD),p=Di,x=Di),dt)switch(z){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,v=null,R=null,T=null,E.set(0,0,0),I=0,m=z,M=dt}return}he=he||fe,ie=ie||_e,De=De||Re,(fe!==p||he!==x)&&(i.blendEquationSeparate(at[fe],at[he]),p=fe,x=he),(_e!==S||Re!==v||ie!==R||De!==T)&&(i.blendFuncSeparate(D[_e],D[Re],D[ie],D[De]),S=_e,v=Re,R=ie,T=De),(qe.equals(E)===!1||Mt!==I)&&(i.blendColor(qe.r,qe.g,qe.b,Mt),E.copy(qe),I=Mt),m=z,M=!1}function te(z,fe){z.side===dn?re(i.CULL_FACE):J(i.CULL_FACE);let _e=z.side===sn;fe&&(_e=!_e),ee(_e),z.blending===is&&z.transparent===!1?se(mi):se(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Re=z.stencilWrite;a.setTest(Re),Re&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function ne(z){z!==Au?(J(i.CULL_FACE),z!==P&&(z===Uc?i.cullFace(i.BACK):z===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),P=z}function ge(z){z!==O&&(A&&i.lineWidth(z),O=z)}function le(z,fe,_e){z?(J(i.POLYGON_OFFSET_FILL),(H!==fe||k!==_e)&&(i.polygonOffset(fe,_e),H=fe,k=_e)):re(i.POLYGON_OFFSET_FILL)}function xe(z){z?J(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Xe(z){z===void 0&&(z=i.TEXTURE0+B-1),$!==z&&(i.activeTexture(z),$=z)}function We(z,fe,_e){_e===void 0&&($===null?_e=i.TEXTURE0+B-1:_e=$);let Re=X[_e];Re===void 0&&(Re={type:void 0,texture:void 0},X[_e]=Re),(Re.type!==z||Re.texture!==fe)&&($!==_e&&(i.activeTexture(_e),$=_e),i.bindTexture(z,fe||Y[z]),Re.type=z,Re.texture=fe)}function C(){let z=X[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(z){Pe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Pe.copy(z))}function He(z){ye.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ye.copy(z))}function Ue(z,fe){let _e=c.get(fe);_e===void 0&&(_e=new WeakMap,c.set(fe,_e));let Re=_e.get(z);Re===void 0&&(Re=i.getUniformBlockIndex(fe,z.name),_e.set(z,Re))}function Me(z,fe){let Re=c.get(fe).get(z);l.get(fe)!==Re&&(i.uniformBlockBinding(fe,Re,z.__bindingPointIndex),l.set(fe,Re))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,X={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,v=null,x=null,R=null,T=null,E=new it(0,0,0),I=0,M=!1,y=null,P=null,O=null,H=null,k=null,Pe.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:re,bindFramebuffer:me,drawBuffers:Ee,useProgram:$e,setBlending:se,setMaterial:te,setFlipSided:ee,setCullFace:ne,setLineWidth:ge,setPolygonOffset:le,setScissorTest:xe,activeTexture:Xe,bindTexture:We,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:Le,texImage3D:ce,updateUBOMapping:Ue,uniformBlockBinding:Me,texStorage2D:pe,texStorage3D:Ie,texSubImage2D:j,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ne,scissor:Se,viewport:He,reset:Ke}}function V_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Lr("canvas")}function _(C,b,W){let j=1,oe=We(C);if((oe.width>W||oe.height>W)&&(j=W/Math.max(oe.width,oe.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(j*oe.width),Ne=Math.floor(j*oe.height);u===void 0&&(u=g(Q,Ne));let pe=b?g(Q,Ne):u;return pe.width=Q,pe.height=Ne,pe.getContext("2d").drawImage(C,0,0,Q,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+Ne+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,W,j,oe=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=b;if(b===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),b===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){let Ne=oe?Pr:lt.getTransfer(j);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=Ne===ft?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(C,b){let W;return C?b===null||b===Hi||b===tr?W=i.DEPTH24_STENCIL8:b===Kn?W=i.DEPTH32F_STENCIL8:b===Qs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===tr?W=i.DEPTH_COMPONENT24:b===Kn?W=i.DEPTH_COMPONENT32F:b===Qs&&(W=i.DEPTH_COMPONENT16),W}function R(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Rn&&C.minFilter!==Bn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){let b=C.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&h.delete(b)}function E(C){let b=C.target;b.removeEventListener("dispose",E),y(b)}function I(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,j=d.get(W);if(j){let oe=j[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(C),Object.keys(j).length===0&&d.delete(W)}n.remove(C)}function M(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,j=d.get(W);delete j[b.__cacheKey],o.memory.textures--}function y(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let oe=0;oe<b.__webglFramebuffer[j].length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[j][oe]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=C.textures;for(let j=0,oe=W.length;j<oe;j++){let Q=n.get(W[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(W[j])}n.remove(C)}let P=0;function O(){P=0}function H(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function k(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){let W=n.get(C);if(C.isVideoTexture&&xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function A(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Y(W,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function L(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Y(W,C,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function U(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){J(W,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let $={[Ni]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},X={[Rn]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},q={[rd]:i.NEVER,[ud]:i.ALWAYS,[od]:i.LESS,[Kc]:i.LEQUAL,[ad]:i.EQUAL,[hd]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function ae(C,b){if(b.type===Kn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Bn||b.magFilter===Fa||b.magFilter===oo||b.magFilter===zi||b.minFilter===Bn||b.minFilter===Fa||b.minFilter===oo||b.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,X[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,X[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Rn||b.minFilter!==oo&&b.minFilter!==zi||b.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));let j=b.source,oe=d.get(j);oe===void 0&&(oe={},d.set(j,oe));let Q=k(b);if(Q!==C.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[Q].usedTimes++;let Ne=oe[C.__cacheKey];Ne!==void 0&&(oe[C.__cacheKey].usedTimes--,Ne.usedTimes===0&&M(b)),C.__cacheKey=Q,C.__webglTexture=oe[Q].texture}return W}function ye(C,b,W){return Math.floor(Math.floor(C/W)/b)}function Te(C,b,W,j){let Q=C.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,j,b.data);else{Q.sort((ce,Se)=>ce.start-Se.start);let Ne=0;for(let ce=1;ce<Q.length;ce++){let Se=Q[Ne],He=Q[ce],Ue=Se.start+Se.count,Me=ye(He.start,b.width,4),Ke=ye(Se.start,b.width,4);He.start<=Ue+1&&Me===Ke&&ye(He.start+He.count-1,b.width,4)===Me?Se.count=Math.max(Se.count,He.start+He.count-Se.start):(++Ne,Q[Ne]=He)}Q.length=Ne+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ce=0,Se=Q.length;ce<Se;ce++){let He=Q[ce],Ue=Math.floor(He.start/4),Me=Math.ceil(He.count/4),Ke=Ue%b.width,z=Math.floor(Ue/b.width),fe=Me,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ke,z,fe,_e,W,j,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function Y(C,b,W){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let oe=Pe(C,b),Q=b.source;t.bindTexture(j,C.__webglTexture,i.TEXTURE0+W);let Ne=n.get(Q);if(Q.version!==Ne.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let pe=lt.getPrimaries(lt.workingColorSpace),Ie=b.colorSpace===xi?null:lt.getPrimaries(b.colorSpace),Le=b.colorSpace===xi||pe===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ce=_(b.image,!1,s.maxTextureSize);ce=Xe(b,ce);let Se=r.convert(b.format,b.colorSpace),He=r.convert(b.type),Ue=v(b.internalFormat,Se,He,b.colorSpace,b.isVideoTexture);ae(j,b);let Me,Ke=b.mipmaps,z=b.isVideoTexture!==!0,fe=Ne.__version===void 0||oe===!0,_e=Q.dataReady,Re=R(b,ce);if(b.isDepthTexture)Ue=x(b.format===nr,b.type),fe&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Se,He,null));else if(b.isDataTexture)if(Ke.length>0){z&&fe&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,Ke[0].width,Ke[0].height);for(let he=0,ie=Ke.length;he<ie;he++)Me=Ke[he],z?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Se,He,Me.data):t.texImage2D(i.TEXTURE_2D,he,Ue,Me.width,Me.height,0,Se,He,Me.data);b.generateMipmaps=!1}else z?(fe&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,ce.width,ce.height),_e&&Te(b,ce,Se,He)):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Se,He,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ue,Ke[0].width,Ke[0].height,ce.depth);for(let he=0,ie=Ke.length;he<ie;he++)if(Me=Ke[he],b.format!==Pn)if(Se!==null)if(z){if(_e)if(b.layerUpdates.size>0){let De=rh(Me.width,Me.height,b.format,b.type);for(let qe of b.layerUpdates){let Mt=Me.data.subarray(qe*De/Me.data.BYTES_PER_ELEMENT,(qe+1)*De/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,qe,Me.width,Me.height,1,Se,Mt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Me.width,Me.height,ce.depth,Se,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Ue,Me.width,Me.height,ce.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Me.width,Me.height,ce.depth,Se,He,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Ue,Me.width,Me.height,ce.depth,0,Se,He,Me.data)}else{z&&fe&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,Ke[0].width,Ke[0].height);for(let he=0,ie=Ke.length;he<ie;he++)Me=Ke[he],b.format!==Pn?Se!==null?z?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Se,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Ue,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Se,He,Me.data):t.texImage2D(i.TEXTURE_2D,he,Ue,Me.width,Me.height,0,Se,He,Me.data)}else if(b.isDataArrayTexture)if(z){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ue,ce.width,ce.height,ce.depth),_e)if(b.layerUpdates.size>0){let he=rh(ce.width,ce.height,b.format,b.type);for(let ie of b.layerUpdates){let De=ce.data.subarray(ie*he/ce.data.BYTES_PER_ELEMENT,(ie+1)*he/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,Se,He,De)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,He,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,Se,He,ce.data);else if(b.isData3DTexture)z?(fe&&t.texStorage3D(i.TEXTURE_3D,Re,Ue,ce.width,ce.height,ce.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,He,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,Se,He,ce.data);else if(b.isFramebufferTexture){if(fe)if(z)t.texStorage2D(i.TEXTURE_2D,Re,Ue,ce.width,ce.height);else{let he=ce.width,ie=ce.height;for(let De=0;De<Re;De++)t.texImage2D(i.TEXTURE_2D,De,Ue,he,ie,0,Se,He,null),he>>=1,ie>>=1}}else if(Ke.length>0){if(z&&fe){let he=We(Ke[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ue,he.width,he.height)}for(let he=0,ie=Ke.length;he<ie;he++)Me=Ke[he],z?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Se,He,Me):t.texImage2D(i.TEXTURE_2D,he,Ue,Se,He,Me);b.generateMipmaps=!1}else if(z){if(fe){let he=We(ce);t.texStorage2D(i.TEXTURE_2D,Re,Ue,he.width,he.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,He,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Se,He,ce);m(b)&&p(j),Ne.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function J(C,b,W){if(b.image.length!==6)return;let j=Pe(C,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let Q=n.get(oe);if(oe.version!==Q.__version||j===!0){t.activeTexture(i.TEXTURE0+W);let Ne=lt.getPrimaries(lt.workingColorSpace),pe=b.colorSpace===xi?null:lt.getPrimaries(b.colorSpace),Ie=b.colorSpace===xi||Ne===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let ie=0;ie<6;ie++)!Le&&!ce?Se[ie]=_(b.image[ie],!0,s.maxCubemapSize):Se[ie]=ce?b.image[ie].image:b.image[ie],Se[ie]=Xe(b,Se[ie]);let He=Se[0],Ue=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),Ke=v(b.internalFormat,Ue,Me,b.colorSpace),z=b.isVideoTexture!==!0,fe=Q.__version===void 0||j===!0,_e=oe.dataReady,Re=R(b,He);ae(i.TEXTURE_CUBE_MAP,b);let he;if(Le){z&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ke,He.width,He.height);for(let ie=0;ie<6;ie++){he=Se[ie].mipmaps;for(let De=0;De<he.length;De++){let qe=he[De];b.format!==Pn?Ue!==null?z?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,qe.width,qe.height,Ue,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,Ke,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,qe.width,qe.height,Ue,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,Ke,qe.width,qe.height,0,Ue,Me,qe.data)}}}else{if(he=b.mipmaps,z&&fe){he.length>0&&Re++;let ie=We(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ke,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Se[ie].width,Se[ie].height,Ue,Me,Se[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ke,Se[ie].width,Se[ie].height,0,Ue,Me,Se[ie].data);for(let De=0;De<he.length;De++){let Mt=he[De].image[ie].image;z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,Mt.width,Mt.height,Ue,Me,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,Ke,Mt.width,Mt.height,0,Ue,Me,Mt.data)}}else{z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,Me,Se[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ke,Ue,Me,Se[ie]);for(let De=0;De<he.length;De++){let qe=he[De];z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,Ue,Me,qe.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,Ke,Ue,Me,qe.image[ie])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=oe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function re(C,b,W,j,oe,Q){let Ne=r.convert(W.format,W.colorSpace),pe=r.convert(W.type),Ie=v(W.internalFormat,Ne,pe,W.colorSpace),Le=n.get(b),ce=n.get(W);if(ce.__renderTarget=b,!Le.__hasExternalTextures){let Se=Math.max(1,b.width>>Q),He=Math.max(1,b.height>>Q);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Ie,Se,He,b.depth,0,Ne,pe,null):t.texImage2D(oe,Q,Ie,Se,He,0,Ne,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,oe,ce.__webglTexture,0,ge(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,oe,ce.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let j=b.depthTexture,oe=j&&j.isDepthTexture?j.type:null,Q=x(b.stencilBuffer,oe),Ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=ge(b);le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Q,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,C)}else{let j=b.textures;for(let oe=0;oe<j.length;oe++){let Q=j[oe],Ne=r.convert(Q.format,Q.colorSpace),pe=r.convert(Q.type),Ie=v(Q.internalFormat,Ne,pe,Q.colorSpace),Le=ge(b);W&&le(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Ie,b.width,b.height):le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);let oe=j.__webglTexture,Q=ge(b);if(b.depthTexture.format===Hs)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(b.depthTexture.format===nr)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function $e(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",oe)};j.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?Ee(b.__webglFramebuffer[0],C):Ee(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),me(b.__webglDepthbuffer[j],C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),me(b.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,b,W){let j=n.get(C);b!==void 0&&re(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&$e(C)}function D(C){let b=C.texture,W=n.get(C),j=n.get(b);C.addEventListener("dispose",E);let oe=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Ne=oe.length>1;if(Ne||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[pe]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)W.__webglFramebuffer[pe][Ie]=i.createFramebuffer()}else W.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)W.__webglFramebuffer[pe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let pe=0,Ie=oe.length;pe<Ie;pe++){let Le=n.get(oe[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&le(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pe=0;pe<oe.length;pe++){let Ie=oe[pe];W.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pe]);let Le=r.convert(Ie.format,Ie.colorSpace),ce=r.convert(Ie.type),Se=v(Ie.internalFormat,Le,ce,Ie.colorSpace,C.isXRRenderTarget===!0),He=ge(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,W.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),me(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ae(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)re(W.__webglFramebuffer[pe][Ie],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie);else re(W.__webglFramebuffer[pe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let pe=0,Ie=oe.length;pe<Ie;pe++){let Le=oe[pe],ce=n.get(Le),Se=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ce.__webglTexture),ae(Se,Le),re(W.__webglFramebuffer,C,Le,i.COLOR_ATTACHMENT0+pe,Se,0),m(Le)&&p(Se)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),ae(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)re(W.__webglFramebuffer[Ie],C,b,i.COLOR_ATTACHMENT0,pe,Ie);else re(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,pe,0);m(b)&&p(pe),t.unbindTexture()}C.depthBuffer&&$e(C)}function se(C){let b=C.textures;for(let W=0,j=b.length;W<j;W++){let oe=b[W];if(m(oe)){let Q=S(C),Ne=n.get(oe).__webglTexture;t.bindTexture(Q,Ne),p(Q),t.unbindTexture()}}}let te=[],ee=[];function ne(C){if(C.samples>0){if(le(C)===!1){let b=C.textures,W=C.width,j=C.height,oe=i.COLOR_BUFFER_BIT,Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(C),pe=b.length>1;if(pe)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Ie=C.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ce=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,W,j,0,0,W,j,oe,i.NEAREST),l===!0&&(te.length=0,ee.length=0,te.push(i.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.resolveDepthBuffer===!1&&(te.push(Q),ee.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ce=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ge(C){return Math.min(s.maxSamples,C.samples)}function le(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xe(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Xe(C,b){let W=C.colorSpace,j=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==rs&&W!==xi&&(lt.getTransfer(W)===ft?(j!==Pn||oe!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=B,this.setTexture2DArray=A,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=at,this.setupRenderTarget=D,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=re,this.useMultisampledRTT=le}function G_(i,e){function t(n,s=xi){let r,o=lt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===Pn)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===za)return i.RED_INTEGER;if(n===Zc)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===ao||n===lo||n===co||n===ho)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===$a||n===Xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:W_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new _h,p={},S=t.getContextAttributes(),v=null,x=null,R=[],T=[],E=new de,I=null,M=new qt;M.viewport=new Pt;let y=new qt;y.viewport=new Pt;let P=[M,y],O=new wa,H=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=R[Y];return J===void 0&&(J=new qs,R[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=R[Y];return J===void 0&&(J=new qs,R[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=R[Y];return J===void 0&&(J=new qs,R[Y]=J),J.getHandSpace()};function B(Y){let J=T.indexOf(Y.inputSource);if(J===-1)return;let re=R[J];re!==void 0&&(re.update(Y.inputSource,Y.frame,c||o),re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function A(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",L);for(let Y=0;Y<R.length;Y++){let J=T[Y];J!==null&&(T[Y]=null,R[Y].disconnect(J))}H=null,k=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(v),f=null,d=null,u=null,s=null,x=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",A),s.addEventListener("inputsourceschange",L),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,me=null,Ee=null;S.depth&&(Ee=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=S.stencil?nr:Hs,me=S.stencil?tr:Hi);let $e={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new qn(d.textureWidth,d.textureHeight,{format:Pn,type:Wn,depthTexture:new zr(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new qn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(Y){for(let J=0;J<Y.removed.length;J++){let re=Y.removed[J],me=T.indexOf(re);me>=0&&(T[me]=null,R[me].disconnect(re))}for(let J=0;J<Y.added.length;J++){let re=Y.added[J],me=T.indexOf(re);if(me===-1){for(let $e=0;$e<R.length;$e++)if($e>=T.length){T.push(re),me=$e;break}else if(T[$e]===null){T[$e]=re,me=$e;break}if(me===-1)break}let Ee=R[me];Ee&&Ee.connect(re)}}let U=new F,$=new F;function X(Y,J,re){U.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(re.matrixWorld);let me=U.distanceTo($),Ee=J.projectionMatrix.elements,$e=re.projectionMatrix.elements,at=Ee[14]/(Ee[10]-1),D=Ee[14]/(Ee[10]+1),se=(Ee[9]+1)/Ee[5],te=(Ee[9]-1)/Ee[5],ee=(Ee[8]-1)/Ee[0],ne=($e[8]+1)/$e[0],ge=at*ee,le=at*ne,xe=me/(-ee+ne),Xe=xe*-ee;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xe),Y.translateZ(xe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ee[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let We=at+xe,C=D+xe,b=ge-Xe,W=le+(me-Xe),j=se*D/C*We,oe=te*D/C*We;Y.projectionMatrix.makePerspective(b,W,j,oe,We,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,re=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(re=m.depthFar)),O.near=y.near=M.near=J,O.far=y.far=M.far=re,(H!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,k=O.far),O.layers.mask=Y.layers.mask|6,M.layers.mask=O.layers.mask&3,y.layers.mask=O.layers.mask&5;let me=Y.parent,Ee=O.cameras;q(O,me);for(let $e=0;$e<Ee.length;$e++)q(Ee[$e],me);Ee.length===2?X(O,M,y):O.projectionMatrix.copy(M.projectionMatrix),ae(Y,O,me)};function ae(Y,J,re){re===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return p[Y]};let Pe=null;function ye(Y,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let me=!1;re.length!==O.cameras.length&&(O.cameras.length=0,me=!0);for(let D=0;D<re.length;D++){let se=re[D],te=null;if(f!==null)te=f.getViewport(se);else{let ne=u.getViewSubImage(d,se);te=ne.viewport,D===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let ee=P[D];ee===void 0&&(ee=new qt,ee.layers.enable(D),ee.viewport=new Pt,P[D]=ee),ee.matrix.fromArray(se.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(se.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(te.x,te.y,te.width,te.height),D===0&&(O.matrix.copy(ee.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),me===!0&&O.cameras.push(ee)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let D=u.getDepthInformation(re[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Ee&&Ee.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<re.length;D++){let se=re[D].camera;if(se){let te=p[se];te||(te=new Hr,p[se]=te);let ee=u.getCameraImage(se);te.sourceTexture=ee}}}}for(let re=0;re<R.length;re++){let me=T[re],Ee=R[re];me!==null&&Ee!==void 0&&Ee.update(me,J,c||o)}Pe&&Pe(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Te=new Wd;Te.setAnimationLoop(ye),this.setAnimationLoop=function(Y){Pe=Y},this.dispose=function(){}}},gs=new zn,X_=new Ct;function q_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,th(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,x=S.envMapRotation;v&&(m.envMap.value=v,gs.copy(x),gs.x*=-1,gs.y*=-1,gs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(gs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let x=v.program;n.uniformBlockBinding(S,x)}function c(S,v){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(S,R);let T=e.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){let v=u();S.__bindingPointIndex=v;let x=i.createBuffer(),R=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=s[S.id],x=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,E=x.length;T<E;T++){let I=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,y=I.length;M<y;M++){let P=I[M];if(f(P,T,M,R)===!0){let O=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],k=0;for(let B=0;B<H.length;B++){let A=H[B],L=_(A);typeof A=="number"||typeof A=="boolean"?(P.__data[0]=A,i.bufferSubData(i.UNIFORM_BUFFER,O+k,P.__data)):A.isMatrix3?(P.__data[0]=A.elements[0],P.__data[1]=A.elements[1],P.__data[2]=A.elements[2],P.__data[3]=0,P.__data[4]=A.elements[3],P.__data[5]=A.elements[4],P.__data[6]=A.elements[5],P.__data[7]=0,P.__data[8]=A.elements[6],P.__data[9]=A.elements[7],P.__data[10]=A.elements[8],P.__data[11]=0):(A.toArray(P.__data,k),k+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,v,x,R){let T=S.value,E=v+"_"+x;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{let I=R[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(S){let v=S.uniforms,x=0,R=16;for(let E=0,I=v.length;E<I;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,P=M.length;y<P;y++){let O=M[y],H=Array.isArray(O.value)?O.value:[O.value];for(let k=0,B=H.length;k<B;k++){let A=H[k],L=_(A),U=x%R,$=U%L.boundary,X=U+$;x+=$,X!==0&&R-X<L.storage&&(x+=R-X),O.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=L.storage}}}let T=x%R;return T>0&&(x+=R-T),S.__size=x,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ml=class{constructor(e={}){let{canvas:t=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,R=!1;this._outputColorSpace=Ft;let T=0,E=0,I=null,M=-1,y=null,P=new Pt,O=new Pt,H=null,k=new it(0),B=0,A=t.width,L=t.height,U=1,$=null,X=null,q=new Pt(0,0,A,L),ae=new Pt(0,0,A,L),Pe=!1,ye=new Ys,Te=!1,Y=!1,J=new Ct,re=new F,me=new Pt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function at(){return I===null?U:1}let D=n;function se(w,V){return t.getContext(w,V)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){let V="webgl2";if(D=se(V,w),D===null)throw se(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,ee,ne,ge,le,xe,Xe,We,C,b,W,j,oe,Q,Ne,pe,Ie,Le,ce,Se,He,Ue,Me,Ke;function z(){te=new dx(D),te.init(),Ue=new G_(D,te),ee=new rx(D,te,e,Ue),ne=new H_(D,te),ee.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),ge=new mx(D),le=new R_,xe=new V_(D,te,ne,le,ee,Ue,ge),Xe=new ax(x),We=new ux(x),C=new Mm(D),Me=new ix(D,C),b=new fx(D,C,ge,Me),W=new xx(D,b,C,ge),ce=new gx(D,ee,xe),pe=new ox(le),j=new A_(x,Xe,We,te,ee,Me,pe),oe=new q_(x,le),Q=new P_,Ne=new F_(te),Le=new nx(x,Xe,We,ne,W,f,l),Ie=new B_(x,W,ee),Ke=new Y_(D,ge,ee,ne),Se=new sx(D,te,ge),He=new px(D,te,ge),ge.programs=j.programs,x.capabilities=ee,x.extensions=te,x.properties=le,x.renderLists=Q,x.shadowMap=Ie,x.state=ne,x.info=ge}z();let fe=new vh(x,D);this.xr=fe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(w){w!==void 0&&(U=w,this.setSize(A,L,!1))},this.getSize=function(w){return w.set(A,L)},this.setSize=function(w,V,Z=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=w,L=V,t.width=Math.floor(w*U),t.height=Math.floor(V*U),Z===!0&&(t.style.width=w+"px",t.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(A*U,L*U).floor()},this.setDrawingBufferSize=function(w,V,Z){A=w,L=V,U=Z,t.width=Math.floor(w*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(q)},this.setViewport=function(w,V,Z,K){w.isVector4?q.set(w.x,w.y,w.z,w.w):q.set(w,V,Z,K),ne.viewport(P.copy(q).multiplyScalar(U).round())},this.getScissor=function(w){return w.copy(ae)},this.setScissor=function(w,V,Z,K){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,V,Z,K),ne.scissor(O.copy(ae).multiplyScalar(U).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(w){ne.setScissorTest(Pe=w)},this.setOpaqueSort=function(w){$=w},this.setTransparentSort=function(w){X=w},this.getClearColor=function(w){return w.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,Z=!0){let K=0;if(w){let G=!1;if(I!==null){let ue=I.texture.format;G=ue===Va||ue===Ha||ue===za}if(G){let ue=I.texture.type,be=ue===Wn||ue===Hi||ue===Qs||ue===tr||ue===ka||ue===Ba,Ce=Le.getClearColor(),Ae=Le.getClearAlpha(),Be=Ce.r,Ge=Ce.g,Oe=Ce.b;be?(g[0]=Be,g[1]=Ge,g[2]=Oe,g[3]=Ae,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Be,_[1]=Ge,_[2]=Oe,_[3]=Ae,D.clearBufferiv(D.COLOR,0,_))}else K|=D.COLOR_BUFFER_BIT}V&&(K|=D.DEPTH_BUFFER_BIT),Z&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Le.dispose(),Q.dispose(),Ne.dispose(),le.dispose(),Xe.dispose(),We.dispose(),W.dispose(),Me.dispose(),Ke.dispose(),j.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",$n),fe.removeEventListener("sessionend",Zh),Zi.stop()};function _e(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=ge.autoReset,V=Ie.enabled,Z=Ie.autoUpdate,K=Ie.needsUpdate,G=Ie.type;z(),ge.autoReset=w,Ie.enabled=V,Ie.autoUpdate=Z,Ie.needsUpdate=K,Ie.type=G}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ie(w){let V=w.target;V.removeEventListener("dispose",ie),De(V)}function De(w){qe(w),le.remove(w)}function qe(w){let V=le.get(w).programs;V!==void 0&&(V.forEach(function(Z){j.releaseProgram(Z)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,Z,K,G,ue){V===null&&(V=Ee);let be=G.isMesh&&G.matrixWorld.determinant()<0,Ce=Yf(w,V,Z,K,G);ne.setMaterial(K,be);let Ae=Z.index,Be=1;if(K.wireframe===!0){if(Ae=b.getWireframeAttribute(Z),Ae===void 0)return;Be=2}let Ge=Z.drawRange,Oe=Z.attributes.position,rt=Ge.start*Be,pt=(Ge.start+Ge.count)*Be;ue!==null&&(rt=Math.max(rt,ue.start*Be),pt=Math.min(pt,(ue.start+ue.count)*Be)),Ae!==null?(rt=Math.max(rt,0),pt=Math.min(pt,Ae.count)):Oe!=null&&(rt=Math.max(rt,0),pt=Math.min(pt,Oe.count));let It=pt-rt;if(It<0||It===1/0)return;Me.setup(G,K,Ce,Z,Ae);let St,xt=Se;if(Ae!==null&&(St=C.get(Ae),xt=He,xt.setIndex(St)),G.isMesh)K.wireframe===!0?(ne.setLineWidth(K.wireframeLinewidth*at()),xt.setMode(D.LINES)):xt.setMode(D.TRIANGLES);else if(G.isLine){let ke=K.linewidth;ke===void 0&&(ke=1),ne.setLineWidth(ke*at()),G.isLineSegments?xt.setMode(D.LINES):G.isLineLoop?xt.setMode(D.LINE_LOOP):xt.setMode(D.LINE_STRIP)}else G.isPoints?xt.setMode(D.POINTS):G.isSprite&&xt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))xt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,Tt=G._multiDrawCounts,ct=G._multiDrawCount,gn=Ae?C.get(Ae).bytesPerElement:1,Ts=le.get(K).currentProgram.getUniforms();for(let xn=0;xn<ct;xn++)Ts.setValue(D,"_gl_DrawID",xn),xt.render(ke[xn]/gn,Tt[xn])}else if(G.isInstancedMesh)xt.renderInstances(rt,It,G.count);else if(Z.isInstancedBufferGeometry){let ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Tt=Math.min(Z.instanceCount,ke);xt.renderInstances(rt,It,Tt)}else xt.render(rt,It)};function Mt(w,V,Z){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,Co(w,V,Z),w.side=di,w.needsUpdate=!0,Co(w,V,Z),w.side=dn):Co(w,V,Z)}this.compile=function(w,V,Z=null){Z===null&&(Z=w),p=Ne.get(Z),p.init(V),v.push(p),Z.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),w!==Z&&w.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let K=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){let Ce=ue[be];Mt(Ce,Z,G),K.add(Ce)}else Mt(ue,Z,G),K.add(ue)}),p=v.pop(),K},this.compileAsync=function(w,V,Z=null){let K=this.compile(w,V,Z);return new Promise(G=>{function ue(){if(K.forEach(function(be){le.get(be).currentProgram.isReady()&&K.delete(be)}),K.size===0){G(w);return}setTimeout(ue,10)}te.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let dt=null;function ri(w){dt&&dt(w)}function $n(){Zi.stop()}function Zh(){Zi.start()}let Zi=new Wd;Zi.setAnimationLoop(ri),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){dt=w,fe.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},fe.addEventListener("sessionstart",$n),fe.addEventListener("sessionend",Zh),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,V,I),p=Ne.get(w,v.length),p.init(V),v.push(p),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ye.setFromProjectionMatrix(J,kn,V.reversedDepth),Y=this.localClippingEnabled,Te=pe.init(this.clippingPlanes,Y),m=Q.get(w,S.length),m.init(),S.push(m),fe.enabled===!0&&fe.isPresenting===!0){let ue=x.xr.getDepthSensingMesh();ue!==null&&Jl(ue,V,-1/0,x.sortObjects)}Jl(w,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort($,X),$e=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,$e&&Le.addToRenderList(m,w),this.info.render.frame++,Te===!0&&pe.beginShadows();let Z=p.state.shadowsArray;Ie.render(Z,w,V),Te===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let ue=V.cameras;if(G.length>0)for(let be=0,Ce=ue.length;be<Ce;be++){let Ae=ue[be];Kh(K,G,w,Ae)}$e&&Le.render(w);for(let be=0,Ce=ue.length;be<Ce;be++){let Ae=ue[be];Jh(m,w,Ae,Ae.viewport)}}else G.length>0&&Kh(K,G,w,V),$e&&Le.render(w),Jh(m,w,V);I!==null&&E===0&&(xe.updateMultisampleRenderTarget(I),xe.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(x,w,V),Me.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],Te===!0&&pe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Jl(w,V,Z,K){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ye.intersectsSprite(w)){K&&me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);let be=W.update(w),Ce=w.material;Ce.visible&&m.push(w,be,Ce,Z,me.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ye.intersectsObject(w))){let be=W.update(w),Ce=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),me.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),me.copy(be.boundingSphere.center)),me.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(Ce)){let Ae=be.groups;for(let Be=0,Ge=Ae.length;Be<Ge;Be++){let Oe=Ae[Be],rt=Ce[Oe.materialIndex];rt&&rt.visible&&m.push(w,be,rt,Z,me.z,Oe)}}else Ce.visible&&m.push(w,be,Ce,Z,me.z,null)}}let ue=w.children;for(let be=0,Ce=ue.length;be<Ce;be++)Jl(ue[be],V,Z,K)}function Jh(w,V,Z,K){let G=w.opaque,ue=w.transmissive,be=w.transparent;p.setupLightsView(Z),Te===!0&&pe.setGlobalState(x.clippingPlanes,Z),K&&ne.viewport(P.copy(K)),G.length>0&&Ro(G,V,Z),ue.length>0&&Ro(ue,V,Z),be.length>0&&Ro(be,V,Z),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Kh(w,V,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new qn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?er:Wn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ue=p.state.transmissionRenderTarget[K.id],be=K.viewport||P;ue.setSize(be.z*x.transmissionResolutionScale,be.w*x.transmissionResolutionScale);let Ce=x.getRenderTarget(),Ae=x.getActiveCubeFace(),Be=x.getActiveMipmapLevel();x.setRenderTarget(ue),x.getClearColor(k),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),$e&&Le.render(Z);let Ge=x.toneMapping;x.toneMapping=gi;let Oe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),Te===!0&&pe.setGlobalState(x.clippingPlanes,K),Ro(w,Z,K),xe.updateMultisampleRenderTarget(ue),xe.updateRenderTargetMipmap(ue),te.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let pt=0,It=V.length;pt<It;pt++){let St=V[pt],xt=St.object,ke=St.geometry,Tt=St.material,ct=St.group;if(Tt.side===dn&&xt.layers.test(K.layers)){let gn=Tt.side;Tt.side=sn,Tt.needsUpdate=!0,jh(xt,Z,K,ke,Tt,ct),Tt.side=gn,Tt.needsUpdate=!0,rt=!0}}rt===!0&&(xe.updateMultisampleRenderTarget(ue),xe.updateRenderTargetMipmap(ue))}x.setRenderTarget(Ce,Ae,Be),x.setClearColor(k,B),Oe!==void 0&&(K.viewport=Oe),x.toneMapping=Ge}function Ro(w,V,Z){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ue=w.length;G<ue;G++){let be=w[G],Ce=be.object,Ae=be.geometry,Be=be.group,Ge=be.material;Ge.allowOverride===!0&&K!==null&&(Ge=K),Ce.layers.test(Z.layers)&&jh(Ce,V,Z,Ae,Ge,Be)}}function jh(w,V,Z,K,G,ue){w.onBeforeRender(x,V,Z,K,G,ue),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(x,V,Z,K,w,ue),G.transparent===!0&&G.side===dn&&G.forceSinglePass===!1?(G.side=sn,G.needsUpdate=!0,x.renderBufferDirect(Z,V,K,G,w,ue),G.side=di,G.needsUpdate=!0,x.renderBufferDirect(Z,V,K,G,w,ue),G.side=dn):x.renderBufferDirect(Z,V,K,G,w,ue),w.onAfterRender(x,V,Z,K,G,ue)}function Co(w,V,Z){V.isScene!==!0&&(V=Ee);let K=le.get(w),G=p.state.lights,ue=p.state.shadowsArray,be=G.state.version,Ce=j.getParameters(w,G.state,ue,V,Z),Ae=j.getProgramCacheKey(Ce),Be=K.programs;K.environment=w.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(w.isMeshStandardMaterial?We:Xe).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",ie),Be=new Map,K.programs=Be);let Ge=Be.get(Ae);if(Ge!==void 0){if(K.currentProgram===Ge&&K.lightsStateVersion===be)return eu(w,Ce),Ge}else Ce.uniforms=j.getUniforms(w),w.onBeforeCompile(Ce,x),Ge=j.acquireProgram(Ce,Ae),Be.set(Ae,Ge),K.uniforms=Ce.uniforms;let Oe=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=pe.uniform),eu(w,Ce),K.needsLights=Jf(w),K.lightsStateVersion=be,K.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ge,K.uniformsList=null,Ge}function Qh(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=or.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function eu(w,V){let Z=le.get(w);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Yf(w,V,Z,K,G){V.isScene!==!0&&(V=Ee),xe.resetTextureUnits();let ue=V.fog,be=K.isMeshStandardMaterial?V.environment:null,Ce=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:rs,Ae=(K.isMeshStandardMaterial?We:Xe).get(K.envMap||be),Be=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ge=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Oe=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,pt=!!Z.morphAttributes.color,It=gi;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(It=x.toneMapping);let St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=St!==void 0?St.length:0,ke=le.get(K),Tt=p.state.lights;if(Te===!0&&(Y===!0||w!==y)){let Qt=w===y&&K.id===M;pe.setState(K,w,Qt)}let ct=!1;K.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Tt.state.version||ke.outputColorSpace!==Ce||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Ae||K.fog===!0&&ke.fog!==ue||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==pe.numPlanes||ke.numIntersection!==pe.numIntersection)||ke.vertexAlphas!==Be||ke.vertexTangents!==Ge||ke.morphTargets!==Oe||ke.morphNormals!==rt||ke.morphColors!==pt||ke.toneMapping!==It||ke.morphTargetsCount!==xt)&&(ct=!0):(ct=!0,ke.__version=K.version);let gn=ke.currentProgram;ct===!0&&(gn=Co(K,V,G));let Ts=!1,xn=!1,vr=!1,At=gn.getUniforms(),En=ke.uniforms;if(ne.useProgram(gn.program)&&(Ts=!0,xn=!0,vr=!0),K.id!==M&&(M=K.id,xn=!0),Ts||y!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),At.setValue(D,"projectionMatrix",w.projectionMatrix),At.setValue(D,"viewMatrix",w.matrixWorldInverse);let an=At.map.cameraPosition;an!==void 0&&an.setValue(D,re.setFromMatrixPosition(w.matrixWorld)),ee.logarithmicDepthBuffer&&At.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&At.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,xn=!0,vr=!0)}if(G.isSkinnedMesh){At.setOptional(D,G,"bindMatrix"),At.setOptional(D,G,"bindMatrixInverse");let Qt=G.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),At.setValue(D,"boneTexture",Qt.boneTexture,xe))}G.isBatchedMesh&&(At.setOptional(D,G,"batchingTexture"),At.setValue(D,"batchingTexture",G._matricesTexture,xe),At.setOptional(D,G,"batchingIdTexture"),At.setValue(D,"batchingIdTexture",G._indirectTexture,xe),At.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&At.setValue(D,"batchingColorTexture",G._colorsTexture,xe));let Tn=Z.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&ce.update(G,Z,gn),(xn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,At.setValue(D,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(En.envMap.value=Ae,En.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(En.envMapIntensity.value=V.environmentIntensity),xn&&(At.setValue(D,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&Zf(En,vr),ue&&K.fog===!0&&oe.refreshFogUniforms(En,ue),oe.refreshMaterialUniforms(En,K,U,L,p.state.transmissionRenderTarget[w.id]),or.upload(D,Qh(ke),En,xe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(or.upload(D,Qh(ke),En,xe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&At.setValue(D,"center",G.center),At.setValue(D,"modelViewMatrix",G.modelViewMatrix),At.setValue(D,"normalMatrix",G.normalMatrix),At.setValue(D,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Qt=K.uniformsGroups;for(let an=0,Kl=Qt.length;an<Kl;an++){let Ji=Qt[an];Ke.update(Ji,gn),Ke.bind(Ji,gn)}}return gn}function Zf(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Jf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,V,Z){let K=le.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),le.get(w.texture).__webglTexture=V,le.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let Z=le.get(w);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Kf=D.createFramebuffer();this.setRenderTarget=function(w,V=0,Z=0){I=w,T=V,E=Z;let K=!0,G=null,ue=!1,be=!1;if(w){let Ae=le.get(w);if(Ae.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Ae.__webglFramebuffer===void 0)xe.setupRenderTarget(w);else if(Ae.__hasExternalTextures)xe.rebindTextures(w,le.get(w.texture).__webglTexture,le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Oe=w.depthTexture;if(Ae.__boundDepthTexture!==Oe){if(Oe!==null&&le.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(be=!0);let Ge=le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?G=Ge[V][Z]:G=Ge[V],ue=!0):w.samples>0&&xe.useMultisampledRTT(w)===!1?G=le.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[Z]:G=Ge,P.copy(w.viewport),O.copy(w.scissor),H=w.scissorTest}else P.copy(q).multiplyScalar(U).floor(),O.copy(ae).multiplyScalar(U).floor(),H=Pe;if(Z!==0&&(G=Kf),ne.bindFramebuffer(D.FRAMEBUFFER,G)&&K&&ne.drawBuffers(w,G),ne.viewport(P),ne.scissor(O),ne.setScissorTest(H),ue){let Ae=le.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ae.__webglTexture,Z)}else if(be){let Ae=V;for(let Be=0;Be<w.textures.length;Be++){let Ge=le.get(w.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,Z,Ae)}}else if(w!==null&&Z!==0){let Ae=le.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(w,V,Z,K,G,ue,be,Ce=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){ne.bindFramebuffer(D.FRAMEBUFFER,Ae);try{let Be=w.textures[Ce],Ge=Be.format,Oe=Be.type;if(!ee.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-K&&Z>=0&&Z<=w.height-G&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(V,Z,K,G,Ue.convert(Ge),Ue.convert(Oe),ue))}finally{let Be=I!==null?le.get(I).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,V,Z,K,G,ue,be,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae)if(V>=0&&V<=w.width-K&&Z>=0&&Z<=w.height-G){ne.bindFramebuffer(D.FRAMEBUFFER,Ae);let Be=w.textures[Ce],Ge=Be.format,Oe=Be.type;if(!ee.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(V,Z,K,G,Ue.convert(Ge),Ue.convert(Oe),0);let pt=I!==null?le.get(I).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,pt);let It=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await fd(D,It,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.deleteBuffer(rt),D.deleteSync(It),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,Z=0){let K=Math.pow(2,-Z),G=Math.floor(w.image.width*K),ue=Math.floor(w.image.height*K),be=V!==null?V.x:0,Ce=V!==null?V.y:0;xe.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,be,Ce,G,ue),ne.unbindTexture()};let jf=D.createFramebuffer(),Qf=D.createFramebuffer();this.copyTextureToTexture=function(w,V,Z=null,K=null,G=0,ue=null){ue===null&&(G!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=G,G=0):ue=0);let be,Ce,Ae,Be,Ge,Oe,rt,pt,It,St=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(Z!==null)be=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Be=Z.min.x,Ge=Z.min.y,Oe=Z.isBox3?Z.min.z:0;else{let Tn=Math.pow(2,-G);be=Math.floor(St.width*Tn),Ce=Math.floor(St.height*Tn),w.isDataArrayTexture?Ae=St.depth:w.isData3DTexture?Ae=Math.floor(St.depth*Tn):Ae=1,Be=0,Ge=0,Oe=0}K!==null?(rt=K.x,pt=K.y,It=K.z):(rt=0,pt=0,It=0);let xt=Ue.convert(V.format),ke=Ue.convert(V.type),Tt;V.isData3DTexture?(xe.setTexture3D(V,0),Tt=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(xe.setTexture2DArray(V,0),Tt=D.TEXTURE_2D_ARRAY):(xe.setTexture2D(V,0),Tt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let ct=D.getParameter(D.UNPACK_ROW_LENGTH),gn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ts=D.getParameter(D.UNPACK_SKIP_PIXELS),xn=D.getParameter(D.UNPACK_SKIP_ROWS),vr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);let At=w.isDataArrayTexture||w.isData3DTexture,En=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let Tn=le.get(w),Qt=le.get(V),an=le.get(Tn.__renderTarget),Kl=le.get(Qt.__renderTarget);ne.bindFramebuffer(D.READ_FRAMEBUFFER,an.__webglFramebuffer),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,Kl.__webglFramebuffer);for(let Ji=0;Ji<Ae;Ji++)At&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(w).__webglTexture,G,Oe+Ji),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(V).__webglTexture,ue,It+Ji)),D.blitFramebuffer(Be,Ge,be,Ce,rt,pt,be,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||le.has(w)){let Tn=le.get(w),Qt=le.get(V);ne.bindFramebuffer(D.READ_FRAMEBUFFER,jf),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qf);for(let an=0;an<Ae;an++)At?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tn.__webglTexture,G,Oe+an):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tn.__webglTexture,G),En?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qt.__webglTexture,ue,It+an):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qt.__webglTexture,ue),G!==0?D.blitFramebuffer(Be,Ge,be,Ce,rt,pt,be,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):En?D.copyTexSubImage3D(Tt,ue,rt,pt,It+an,Be,Ge,be,Ce):D.copyTexSubImage2D(Tt,ue,rt,pt,Be,Ge,be,Ce);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else En?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Tt,ue,rt,pt,It,be,Ce,Ae,xt,ke,St.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Tt,ue,rt,pt,It,be,Ce,Ae,xt,St.data):D.texSubImage3D(Tt,ue,rt,pt,It,be,Ce,Ae,xt,ke,St):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,rt,pt,be,Ce,xt,ke,St.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,rt,pt,St.width,St.height,xt,St.data):D.texSubImage2D(D.TEXTURE_2D,ue,rt,pt,be,Ce,xt,ke,St);D.pixelStorei(D.UNPACK_ROW_LENGTH,ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ts),D.pixelStorei(D.UNPACK_SKIP_ROWS,xn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,vr),ue===0&&V.generateMipmaps&&D.generateMipmap(Tt),ne.unbindTexture()},this.initRenderTarget=function(w){le.get(w).__webglFramebuffer===void 0&&xe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?xe.setTextureCube(w,0):w.isData3DTexture?xe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?xe.setTexture2DArray(w,0):xe.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,ne.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Zd={type:"change"},bh={type:"start"},Kd={type:"end"},wl=new os,Jd=new tn,Z_=Math.cos(70*ir.DEG2RAD),Bt=new F,fn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mh=1e-6,El=class extends so{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ki.ROTATE,MIDDLE:ki.DOLLY,RIGHT:ki.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Cn,this._lastTargetPosition=new F,this._quat=new Cn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new js,this._sphericalDelta=new js,this._scale=1,this._panOffset=new F,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new F,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=K_.bind(this),this._onPointerDown=J_.bind(this),this._onPointerUp=j_.bind(this),this._onContextMenu=rv.bind(this),this._onMouseWheel=tv.bind(this),this._onKeyDown=nv.bind(this),this._onTouchStart=iv.bind(this),this._onTouchMove=sv.bind(this),this._onMouseDown=Q_.bind(this),this._onMouseMove=ev.bind(this),this._interceptControlDown=ov.bind(this),this._interceptControlUp=av.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zd),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fn:n>Math.PI&&(n-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Bt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(wl.origin.copy(this.object.position),wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wl.direction))<Z_?this.object.lookAt(this.target):(Jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),wl.intersectPlane(Jd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mh||this._lastTargetPosition.distanceToSquared(this.target)>Mh?(this.dispatchEvent(Zd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fn/60*this.autoRotateSpeed*e:fn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bt.copy(s).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function J_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function K_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function j_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kd),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Q_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case ki.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case ki.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(bh)}function ev(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function tv(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(bh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kd))}function nv(i){this.enabled!==!1&&this._handleKeyDown(i)}function iv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(bh)}function sv(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function rv(i){this.enabled!==!1&&i.preventDefault()}function ov(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function av(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fo=new F;function In(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;fo.copy(e),fo[n]=0,fo.normalize();let c=.5*o/(o+a),h=1-fo.angleTo(i)/l;return Math.sign(fo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Tl=class i extends hn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new F,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[S+0]=In(_,c,"z","y",r,n),f[S+1]=1-In(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[S+0]=1-In(_,c,"z","y",r,n),f[S+1]=1-In(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[S+0]=1-In(_,c,"x","z",r,e),f[S+1]=In(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[S+0]=1-In(_,c,"x","z",r,e),f[S+1]=1-In(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[S+0]=1-In(_,c,"x","y",r,e),f[S+1]=1-In(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[S+0]=In(_,c,"x","y",r,e),f[S+1]=1-In(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Fe={ink:1456953,effort:2067069,fulcrum:8213160,load:12744476,gear:13933098,gearB:3112885,wood:14264428,woodDark:11039295,ramp:15909997,rail:9413536,steel:12175048,brick:14249806,cream:16774876,goal:7126883,rope:7031339,red:14834763,glass:12577023,sky:14673625},Sh=new Map;function ht(i,e={}){let t=`${i}|${JSON.stringify(e)}`;return Sh.has(t)||Sh.set(t,new bn({color:i,roughness:.55,metalness:.05,...e})),Sh.get(t)}var wh=new Map;function Ye(i,e,t,n,s={}){let r=Math.min(s.radius??.02,i/2.2,e/2.2,t/2.2),o=`${i.toFixed(3)}|${e.toFixed(3)}|${t.toFixed(3)}|${r.toFixed(3)}`;wh.has(o)||wh.set(o,r>.004?new Tl(i,e,t,2,r):new hn(i,e,t));let a=new ze(wh.get(o),s.material??ht(n,s.mat));return a.castShadow=s.shadow!==!1,a.receiveShadow=!0,a}function gt(i,e,t,n,s={}){let r=new ze(new as(i,e,t,s.seg??20),s.material??ht(n,s.mat));return r.castShadow=s.shadow!==!1,r.receiveShadow=!0,r}function rn(i,e,t={}){let n=new ze(new un(i,t.seg??24,Math.round((t.seg??24)*.7)),t.material??ht(e,t.mat));return n.castShadow=t.shadow!==!1,n}function Th(i,e,t,n,s,r,o,a={}){let l=Math.hypot(t-i,n-e),c=Ye(Math.max(l,.01),Math.max(s,.02),r,o,a);return c.position.set((i+t)/2,(e+n)/2,a.z??0),c.rotation.z=Math.atan2(n-e,t-i),c}var lv=new as(1,1,1,8);function Vi(i=Fe.rope,e=.012){let t=new ze(lv,ht(i));return t.userData.radius=e,t.castShadow=!0,t}var Al=new F,Rl=new F,cv=new F(0,1,0);function Qn(i,e,t,n,s,r,o){Al.set(e,t,n),Rl.set(s,r,o);let a=Al.distanceTo(Rl);i.visible=a>1e-4,i.position.copy(Al).add(Rl).multiplyScalar(.5),i.scale.set(i.userData.radius,Math.max(a,1e-4),i.userData.radius),i.quaternion.setFromUnitVectors(cv,Rl.sub(Al).normalize())}var Eh=new Map;function hv(i,e,t=.06,n=null){let s=`${i}|${e}|${t}|${n}`;if(Eh.has(s))return Eh.get(s);let r=e*i/2,o=r+e*.9,a=r-e*1.1,l=new ls,c=Math.PI*2/i;for(let f=0;f<i;f++){let g=f*c;[[a,g-c*.5],[a,g-c*.28],[o,g-c*.16],[o,g+c*.16],[a,g+c*.28]].forEach(([m,p],S)=>{let v=m*Math.cos(p),x=m*Math.sin(p);f===0&&S===0?l.moveTo(v,x):l.lineTo(v,x)})}l.closePath();let h=new Zn,u=n??Math.max(.02,r*.12);if(h.absarc(0,0,u,0,Math.PI*2,!0),l.holes.push(h),r>.22)for(let f=0;f<5;f++){let g=f/5*Math.PI*2,_=r*.55,m=r*.17,p=new Zn;p.absarc(_*Math.cos(g),_*Math.sin(g),m,0,Math.PI*2,!0),l.holes.push(p)}let d=new Ks(l,{depth:t,bevelEnabled:!0,bevelThickness:.008,bevelSize:.006,bevelSegments:1,curveSegments:6});return d.translate(0,0,-t/2),Eh.set(s,d),d}function Gi(i,e,t,n=.06){let s=new ze(hv(i,e,n),ht(t,{metalness:.25,roughness:.4}));s.castShadow=!0,s.receiveShadow=!0;let r=rn(Math.max(.018,e*.7),16777215,{seg:10});return r.position.set(e*i/2*.72,0,n/2+.01),s.add(r),s}function Ah(i,e,t,n,s=0){let r=new ls;r.absarc(0,0,i,0,Math.PI*2,!1);let o=new Zn;if(o.absarc(e,0,t,0,Math.PI*2,!0),r.holes.push(o),s>0){let c=new Zn;c.absarc(0,0,s,0,Math.PI*2,!0),r.holes.push(c)}let a=new Ks(r,{depth:.03,bevelEnabled:!1,curveSegments:48});a.rotateX(-Math.PI/2);let l=new ze(a,ht(n,{metalness:.2,roughness:.45}));return l.castShadow=!0,l.receiveShadow=!0,l}function uv(i,{size:e=64,color:t="#163b39",bg:n=null,pad:s=12,bold:r=!0}={}){let o=document.createElement("canvas"),a=o.getContext("2d"),l=`${r?"700 ":""}${e}px "Comic Sans MS", "Comic Sans", "Comic Neue", cursive`;a.font=l;let c=Math.ceil(a.measureText(i).width)+s*2,h=Math.ceil(e*1.3)+s;o.width=c,o.height=h,a.font=l,n&&(a.fillStyle=n,a.beginPath(),a.roundRect(0,0,c,h,16),a.fill()),a.fillStyle=t,a.textBaseline="middle",a.fillText(i,s,h/2+2);let u=new fi(o);return u.colorSpace=Ft,u.anisotropy=4,{tex:u,aspect:c/h}}function Wt(i,e,t={}){let{tex:n,aspect:s}=uv(i,t);return new ze(new Gn(e*s,e),new Hn({map:n,transparent:!0,depthWrite:!1}))}function jd(i,e=.09){let n=Math.ceil(i*8)+20,s=96,r=document.createElement("canvas");r.width=s,r.height=n;let o=r.getContext("2d");o.fillStyle="#f7d774",o.fillRect(0,0,s,n),o.strokeStyle="#3c2f12",o.fillStyle="#3c2f12",o.font='700 22px "Comic Sans MS", "Comic Neue", cursive';for(let h=0;h<=i;h++){let u=n-10-h*8,d=h%10===0?40:h%5===0?26:14;o.lineWidth=h%10===0?3:1.5,o.beginPath(),o.moveTo(0,u),o.lineTo(d,u),o.stroke(),h%10===0&&h>0&&o.fillText(String(h),44,u+8)}let a=new fi(r);a.colorSpace=Ft,a.anisotropy=8;let l=n/8/100,c=new ze(new hn(e,l,.015),[ht(15255130),ht(15255130),ht(15255130),ht(15255130),new bn({map:a,roughness:.7}),ht(15255130)]);return c.userData.zeroOffset=-l/2+10/8/100,c}var Cl=null;function po(){if(Cl)return Cl;let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d");e.fillStyle="#f5c518",e.fillRect(0,0,64,64),e.fillStyle="#22252a";for(let n=-64;n<128;n+=32)e.beginPath(),e.moveTo(n,0),e.lineTo(n+16,0),e.lineTo(n+16-64,64),e.lineTo(n-64,64),e.fill();let t=new fi(i);return t.wrapS=t.wrapT=Ni,t.repeat.set(3,3),t.colorSpace=Ft,t.anisotropy=4,Cl=new bn({map:t,roughness:.5,metalness:.15}),Cl}var Qd={gate:"Gate: holds your passenger in the carrier while it lifts, then drops into the floor. A hand-off part, not part of the math.",kicker:"Kicker: a spring paddle. It flips up behind your passenger, then pushes it to the next machine. A hand-off part, not part of the math.","start-gate":"Start Gate: holds your passenger until you press Run.","exit-door":"Exit Door: slides open only when the wheel stops. The pocket must be lined up with it."};var zt={ball:{id:"ball",name:"Pip",kind:"Ping-Pong Ball",title:"Pip The Giant Ping-Pong Ball",weight:12,sound:"tock"},chicken:{id:"chicken",name:"Henrietta",kind:"Chicken",title:"Henrietta The Hen",weight:24,sound:"cluck"},llama:{id:"llama",name:"Cria",kind:"Llama",title:"Cria The Baby Llama",weight:96,sound:"hum"}};var ei=4.5;function ef(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,int:(n,s)=>n+Math.floor(t()*(s-n+1)),pick:n=>n[Math.floor(t()*n.length)],shuffle:n=>{let s=n.slice();for(let r=s.length-1;r>0;r--){let o=Math.floor(t()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s}}}function tf(i){let e=3735928559,t=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);e=Math.imul(e^s,2654435761),t=Math.imul(t^s,1597334677)}return e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),(e^t)>>>0}var lr=(i,e,t=1)=>{let n=[];for(let s=i;s<=e+1e-9;s+=t)n.push(Math.round(s*1e3)/1e3);return n},et=(i,e=2)=>{if(!Number.isFinite(i))return"\u2014";let t=Math.round(i*10**e)/10**e;return String(t)};function nt(i,e=12){if(Number.isInteger(i))return String(i);for(let t=2;t<=e;t++){let n=Math.round(i*t);if(Math.abs(n/t-i)<1e-9){let s=Math.floor(n/t),r=n-s*t;return s?`${s} ${r}/${t}`:`${n}/${t}`}}return et(i,3)}function dv(i,e){for(i=Math.abs(i),e=Math.abs(e);e;)[i,e]=[e,i%e];return i}function mo(i,e){let t=dv(i,e);return`${i/t}:${e/t}`}function Pl(i){let e=[{}];for(let t of i){let n=[];for(let s of e)for(let r of t.options)n.push({...s,[t.key]:r});e=n}return e}var _i=.004166666666666667;function sf({x:i,y:e,r:t,mass:n}){return{x:i,y:e,vx:0,vy:0,angle:0,omega:0,r:t,mass:n,inertia:.4*n*t*t,frozen:!1}}function pn(i,e,t,n,s={}){return{ax:i,ay:e,bx:t,by:n,thick:s.thick??.02,restitution:s.restitution??.25,friction:s.friction??.6,frame:s.frame??null,enabled:s.enabled??!0,tag:s.tag??"part",owner:s.owner??null,style:s.style??null,wax:i,way:e,wbx:t,wby:n}}function nf(i){let e=i.frame;if(!e){i.wax=i.ax,i.way=i.ay,i.wbx=i.bx,i.wby=i.by;return}let t=Math.cos(e.angle||0),n=Math.sin(e.angle||0);i.wax=e.x+i.ax*t-i.ay*n,i.way=e.y+i.ax*n+i.ay*t,i.wbx=e.x+i.bx*t-i.by*n,i.wby=e.y+i.bx*n+i.by*t}function fv(i,e,t){let n=i.frame;if(!n)return[0,0];let s=n.omega||0;return[(n.vx||0)-s*(t-n.y),(n.vy||0)+s*(e-n.x)]}function pv(i,e,t,n,s,r){let o=t-i,a=n-e,l=o*o+a*a,c=l>0?((s-i)*o+(r-e)*a)/l:0;return c=Math.max(0,Math.min(1,c)),[i+o*c,e+a*c]}var Il=class{constructor(){this.colliders=[],this.cargo=null,this.time=0,this.contacts=[],this.onContact=null}add(...e){for(let t of e)this.colliders.push(t),nf(t);return e[0]}step(e){let t=this.cargo;this.contacts.length=0;for(let n of this.colliders)nf(n);if(!t||t.frozen){this.time+=e;return}t.vy-=9.8*e,t.vx*=1-.05*e,t.vy*=1-.05*e,t.omega*=1-.6*e,t.x+=t.vx*e,t.y+=t.vy*e,t.angle+=t.omega*e;for(let n=0;n<3;n++)for(let s of this.colliders){if(!s.enabled)continue;let[r,o]=pv(s.wax,s.way,s.wbx,s.wby,t.x,t.y),a=t.x-r,l=t.y-o,c=Math.hypot(a,l),h=t.r+s.thick;if(c>=h)continue;c<1e-9?(a=0,l=1):(a/=c,l/=c);let u=h-c;t.x+=a*u,t.y+=l*u;let[d,f]=fv(s,r,o),g=t.vx-d,_=t.vy-f,m=g*a+_*l;if(n===0&&this.contacts.push({collider:s,nx:a,ny:l,speed:-m}),m>=0)continue;let S=-(1+(-m>.6?s.restitution:0))*m;t.vx+=a*S,t.vy+=l*S,n===0&&this.onContact&&this.onContact(s,-m);let v=-l,x=a,R=-t.omega*t.r,E=-(g*v+_*x+R)/3.5,I=s.friction*S;E>I?E=I:E<-I&&(E=-I),t.vx+=v*E,t.vy+=x*E,t.omega+=-t.r*E*t.mass/t.inertia}this.time+=e}};var vi={cw:.27,floor0:.3,gap:.3,slotClear:.07,sillOffset:.105,kickSpeed:1.8,settleSpeed:.12};function mv(i,e){let{cw:t,floor0:n,gap:s,slotClear:r,sillOffset:o}=vi,a=i+t+.05+s,l=n+e/100-o,c=2*.12+r,h=a+.95,u=l-.13;return{cx:i,xw:a,S:l,h:c,xOut:h,yOut:u,inX:i-t-.45,inY:n+.08}}function ti({ox:i,oy:e,cx:t,targetCm:n,drive:s,kickDelay:r=null,rackLimitCm:o=1/0,hold:a=!1,startRunning:l=!1}){let{cw:c,floor0:h}=vi,u=mv(t,n),d=(T,E)=>[i+T,e+E],f=[],g=(T,E,I,M,y={})=>{let[P,O]=d(T,E),[H,k]=d(I,M),B=pn(P,O,H,k,y);return f.push(B),B};g(u.inX,u.inY-.03,t-c-.04,h-.03+.005,{thick:.03,friction:.7,style:"ramp"}),g(t-c-.6,-.03,u.xw,-.03,{thick:.03,tag:"ground",restitution:.35,style:"hidden"}),g(u.xw,0,u.xw,u.S,{thick:.03,restitution:.15,style:"hidden"}),g(u.xw,u.S-.03,u.xw+.3,u.S-.035,{thick:.03,friction:.7,style:"sill"}),g(u.xw+.3,u.S-.035,u.xOut,u.yOut-.03,{thick:.03,friction:.7,style:"ramp"}),g(u.xw,u.S+u.h,u.xw,u.S+u.h+1.4,{thick:.03,restitution:.15,style:"hidden"}),g(u.xw,u.S+u.h+.03,u.xw+.3,u.S+u.h+.03,{thick:.03,restitution:.15,style:"hidden"});let _={x:i+t,y:e+h,angle:0,vx:0,vy:0,omega:0},m={x:i+t-c,y:e+h,angle:0,vx:0,vy:0,omega:0},p=pn(-c-.04,-.03,c+.04,-.03,{frame:_,thick:.03,friction:.8,restitution:.1,style:"hidden"}),S=pn(c+.03,0,c+.03,.27,{frame:_,thick:.025,restitution:.2,style:"hidden"}),v=pn(0,.005,0,.21,{frame:m,thick:.025,enabled:!1,restitution:.05,friction:.2,style:"hidden"});f.push(p,S,v);let x={colliders:f,input:{x:i+u.inX,y:e+u.inY},output:{x:i+u.xOut,y:e+u.yOut},spawn:{x:i+t+.05,y:e+h+.12+.002},geometry:{...u,ox:i,oy:e,cw:c,floor0:h},phase:"idle",timer:0,settle:0,lift:0,vlift:0,kickX:-c,gateOpen:0,kickerUp:0,drive:s,failed:null,passed:!1,visual:{}},R=T=>T&&Math.abs(T.x-_.x)<c+.02&&T.y>_.y&&T.y<_.y+.45;return x.isLoaded=T=>R(T),x.readyToArm=(T,E)=>x.phase!=="idle"||!R(T)?(x.settle=0,!1):(Math.hypot(T.vx,T.vy)<vi.settleSpeed?x.settle+=E:x.settle=0,x.settle>.25),x.arm=()=>{x.phase="arming",x.timer=0,v.enabled=!0},x.update=(T,E)=>{x.timer+=T;let I=R(E);if(x.phase==="arming")x.kickerUp=Math.min(1,x.timer/.25),x.timer>.3&&(x.phase="running",x.timer=0,s.start?.());else if(x.phase==="running"){let y=s.step(T,I);x.vlift=T>0?(y.lift-x.lift)/T:0,x.lift=y.lift,y.fail?a||(x.failed=y.fail,x.phase="stalled",x.vlift=0):x.lift*100>o?(x.phase="derailed",x.failed={code:"derail",text:"The rack ran past the end of its teeth, slipped off the pinion, and dropped."}):y.done&&!a&&(x.phase="stopped",x.timer=0,x.vlift=0,x.stopVelocity=y.impactSpeed??0)}else if(x.phase==="derailed")x.vlift-=9.8*T,x.lift=Math.max(0,x.lift+x.vlift*T),x.lift===0&&(x.vlift=0);else if(x.phase==="stopped"){let y=E&&Math.hypot(E.vx-0,E.vy)<.25;(r!=null?x.timer>=r:x.timer>.45&&y||x.timer>2.5)&&(x.phase="kicking",x.timer=0,S.enabled=!1)}else x.phase==="kicking"?(x.gateOpen=Math.min(1,x.timer/.05),x.timer>.06&&(x.kickX=Math.min(c+.08,x.kickX+vi.kickSpeed*T)),x.kickX>=c+.08&&(x.phase="done",x.timer=0)):x.phase==="done"&&(x.kickX=Math.max(-c,x.kickX-.8*T),v.enabled=!1,x.kickX<=-c&&(x.kickerUp=Math.max(0,x.kickerUp-T/.25)));_.y=e+h+x.lift,_.vy=x.vlift,m.y=_.y,m.vy=_.vy;let M=x.phase==="kicking"&&x.timer>.06&&x.kickX<c+.08?vi.kickSpeed:0;m.x=_.x+x.kickX,m.vx=M,E&&!x.passed&&E.x>i+u.xw+.2&&E.y>e+u.S-.15&&(x.passed=!0),x.visual={carrierY:_.y,lift:x.lift,kickX:x.kickX,kickerUp:x.kickerUp,gateOpen:x.gateOpen,phase:x.phase,...s.visual?.()??{}}},x.busy=()=>["arming","running","stopped","kicking"].includes(x.phase),x.missReason=()=>{let T=x.lift*100;return x.failed?x.failed:x.phase==="idle"?{code:"never-arrived",text:"The cargo never settled into the carrier."}:T<n-ei?{code:"too-low",text:`The carrier stopped ${Math.round(n-T)} cm below the doorway, so the cargo hit the wall under the slot.`}:T>n+ei?{code:"too-high",text:`The carrier stopped ${Math.round(T-n)} cm above the doorway, so the cargo hit the wall over the slot.`}:x.phase==="done"||x.phase==="kicking"?{code:"bounced",text:"The cargo was bouncing when the kicker fired and missed the doorway."}:{code:"missed",text:"The cargo missed the doorway."}},x.measured=()=>({liftCm:Math.round(x.lift*1e3)/10,targetCm:n}),x.hold=a,l&&(x.phase="running",x.kickerUp=1,v.enabled=!0,x.lift=s.initialLift?.()??0),x.update(0,null),x}var cr=9.8;function yi(i){return i<=20?Math.ceil(i-1e-9):i<=100?Math.ceil(i/2-1e-9)*2:i<=400?Math.ceil(i/5-1e-9)*5:Math.ceil(i/10-1e-9)*10}function Jt(i,e){let t=Math.abs(i-e);return t<=ei-1.5?"pass":t>=ei+1.5?"fail":"edge"}function ni(i,e){return i>=e*1.04?"pass":i<=e?"fail":"edge"}function ii(...i){return i.includes("fail")?"fail":i.includes("edge")?"edge":"pass"}function Mi(i,e){return i<e-ei?`Lifts ${et(i,1)} cm, but the doorway is ${e} cm up (too low).`:i>e+ei?`Lifts ${et(i,1)} cm, but the doorway is ${e} cm up (too high).`:`Lifts ${et(i,1)} cm to the ${e} cm doorway.`}function Ln(i,e,t,{allowEdges:n=!1}={}){for(let s of t){let r=Pl(i.variables(s)),o=0,a=0;for(let l of r){let c=i.predict(s,l,e).verdict;c==="pass"?o++:c==="edge"&&a++}if(o>0&&(n||a===0))return s}throw new Error(`No valid ${i.type} configuration for ${e.id}`)}function rf(i,e,t){let n=Pl(i.variables(e)),s=n[Math.floor(n.length/2)];return[s,...n].find(o=>i.predict(e,o,t).verdict==="fail")??s}function si(i){return{code:"stall",text:i}}var bi=(i,e=.25)=>Math.min(1,i/e);var gv=(i,e,t)=>i+(e-i)*t,vs=Math.PI*2,hr=i=>i-Math.floor(i);function of({type:i,title:e,subtitle:t,compound:n}){let s=n?[12,24,36]:[12,18,24,36],r=n?[12,24,36,48]:[12,24,36,48],o=n?[{key:"driverA",role:"driver",label:"Gear A (Driver)",help:"Teeth on the motor gear",options:s,unit:"teeth"},{key:"drivenB",role:"driven",label:"Gear B (Driven)",help:"Teeth on the gear that A turns",options:r,unit:"teeth"},{key:"driverC",role:"driver",label:"Gear C (Driver)",help:"Teeth on the gear sharing a shaft with B",options:s,unit:"teeth"},{key:"drivenD",role:"driven",label:"Gear D (Driven)",help:"Teeth on the gear that turns the pinion",options:r,unit:"teeth"}]:[{key:"driverA",role:"driver",label:"Driver Gear",help:"Teeth on the motor gear",options:s,unit:"teeth"},{key:"drivenB",role:"driven",label:"Driven Gear",help:"Teeth on the gear that turns the pinion",options:r,unit:"teeth"}],a={type:i,family:"gear",title:e,subtitle:t,compound:n,blurb:n?"Two gear pairs work together. Multiply the two gear ratios to find how far the pinion turns, then how far the rack lifts.":"The motor turns the driver gear. The driven gear turns the pinion, and the pinion pushes the rack up. Rotary motion becomes linear motion.",width:3.3,carrierX:2.35,variables:()=>o,generate(l,c){let h=c.weight,u=[];for(let d of n?[2,3,4,6]:[2,3,4])for(let f of n?[30,40,60]:[30,40,50]){let g=[];for(let _ of s)for(let m of r)if(n)for(let p of s)for(let S of r)g.push({driverA:_,drivenB:m,driverC:p,drivenD:S});else g.push({driverA:_,drivenB:m});for(let _ of g){let m=n?_.driverA/_.drivenB*(_.driverC/_.drivenD):_.driverA/_.drivenB;if(n&&(_.driverA===_.drivenB||_.driverC===_.drivenD))continue;let p=d*m*f;if(Math.abs(p-Math.round(p))>1e-9||p<40||p>130)continue;let S=yi(h*m*gv(1.15,1.4,l.next()));u.push({motorTurns:d,pinionTravel:f,motorForce:S,targetCm:p,answer:_})}}return Ln(a,c,l.shuffle(u),{allowEdges:n})},numbers(l,c,h){let u=c.drivenB/c.driverA,d=n?c.drivenD/c.driverC:1,f=u*d,g=l.motorTurns/f;return{gr:f,r1:u,r2:d,W:h.weight,pinionTurns:g,rise:g*l.pinionTravel,rackForce:l.motorForce*f,ma:f}},predict(l,c,h){let u=a.numbers(l,c,h),d=ni(u.rackForce,u.W);return d==="fail"?{verdict:"fail",code:"stall",reason:`The rack pushes with ${et(u.rackForce,1)} N, not more than the ${u.W} N load.`,...u}:{verdict:ii(d,Jt(u.rise,l.targetCm)),code:"lift",reason:Mi(u.rise,l.targetCm),...u}},explain(l,c,h){let u=a.numbers(l,c,h);return{ma:{label:"Gear Ratio",expr:n?`({driven|B} \xF7 {driver|A}) \xD7 ({driven|D} \xF7 {driver|C}) = ({driven|${c.drivenB}} \xF7 {driver|${c.driverA}}) \xD7 ({driven|${c.drivenD}} \xF7 {driver|${c.driverC}})`:`{driven|Driven Teeth} \xF7 {driver|Driver Teeth} = {driven|${c.drivenB}} \xF7 {driver|${c.driverA}}`,value:`${nt(u.gr)}  (${n?mo(c.drivenB*c.drivenD,c.driverA*c.driverC):mo(c.drivenB,c.driverA)})`},rows:[{term:"driven-gear",label:"Pinion Turns",expr:`{driver|Motor Turns} \xF7 Gear Ratio = {driver|${l.motorTurns}} \xF7 ${nt(u.gr)}`,value:`{driven|${et(u.pinionTurns,2)} turns}`},{term:"load-distance",label:"Rack Lift",expr:`{driven|Pinion Turns} \xD7 ${l.pinionTravel} cm per turn`,value:`{load|${et(u.rise,1)} cm}`,given:`Doorway: ${l.targetCm} cm up`,ok:Jt(u.rise,l.targetCm)==="pass"},{term:"effort-force",label:"Rack Push",expr:`{effort|Motor Push} \xD7 Gear Ratio = {effort|${l.motorForce} N} \xD7 ${nt(u.gr)}`,value:`{effort|${et(u.rackForce,1)} N}`,given:`{load|Load: ${u.W} N}`,ok:u.rackForce>u.W}]}},build(l,c,h,u,d){let f=a.numbers(l,c,h),g=f.rackForce>h.weight,_=0,m=0,p={step(v,x){if(m+=v,x&&!g)return m>1.3?{lift:0,fail:si(`The motor hums but stalls: the rack only pushes ${et(f.rackForce,1)} N against the ${h.weight} N load.`)}:{lift:0};_=Math.min(l.motorTurns,_+.55*bi(m)*v);let R=_/f.gr*l.pinionTravel/100;return _>=l.motorTurns?{lift:R,done:!0}:{lift:R}},visual:()=>({motorTurns:_,strain:g?0:Math.sin(m*40)*.004})},S=ti({ox:u,oy:d,cx:a.carrierX,targetCm:l.targetCm,drive:p,rackLimitCm:l.targetCm+22});return S.mech={settings:c,gr:f.gr,r1:f.r1,rackLimitCm:l.targetCm+22,pinionTravel:l.pinionTravel},S}};return a}var af=of({type:"rack",title:"Rack And Pinion Lift",subtitle:"Rotary To Linear",compound:!1}),lf=of({type:"rack2",title:"Compound Gear Lift",subtitle:"Two Gear Pairs",compound:!0}),bt={xt:1.4,y1:1.4,gap:.05,holeR:.19,rhoA:.28,module:.035,speed:.2,pass:.03,fail:.075};function cf(i,e){let t=bt.module*(i+e)/2;return{d:t,rhoA:bt.rhoA,rhoB:t-bt.rhoA,rA:bt.module*i/2,rB:bt.module*e/2}}function hf(i,e,t){let n=vs*(t-i.topTurns),s=vs*(i.bottomTurns-t*e.driverA/e.drivenB);return[n,s]}var Rh=(i,e)=>2*i*Math.abs(Math.sin(e/2));function xv(i,e){let t=cf(e.driverA,e.drivenB),n=1/0,s=null;for(let r=0;r<=i.motorTurns+1e-9;r+=5e-4){let[o,a]=hf(i,e,r),l=Math.max(Rh(t.rhoA,o),Rh(t.rhoB,a));l<n&&(n=l,s=r)}return{margin:n,at:s}}var Ll={type:"holes",family:"gear",title:"Hole Aligner",subtitle:"Line Up Two Spinning Holes",blurb:"Two spinning plates each have a hole. The ball drops through only when both holes are under the tube at the same moment.",width:2.9,variables:()=>[{key:"driverA",role:"driver",label:"Top Gear (Driver)",help:"Teeth on the motor gear that spins the top plate",options:[16,24,32],unit:"teeth"},{key:"drivenB",role:"driven",label:"Bottom Gear (Driven)",help:"Teeth on the gear that spins the bottom plate",options:[16,24,32,48],unit:"teeth"}],generate(i,e){let t=[];for(let n of[2,3])for(let s of[.25,.5,.75])for(let r of[0,1]){let o=s+r;if(!(o>n-.25))for(let a of[16,24,32])for(let l of[16,24,32,48]){if(a===l)continue;let c=hr(o*a/l);c<.05||c>.95||t.push({motorTurns:n,topTurns:s,bottomTurns:Math.round(c*1e6)/1e6,answer:{driverA:a,drivenB:l}})}}return Ln(Ll,e,i.shuffle(t))},numbers(i,e){let t=e.drivenB/e.driverA,{margin:n,at:s}=xv(i,e);return{gr:t,margin:n,at:s,bottomPerTop:1/t}},predict(i,e){let t=Ll.numbers(i,e),n=t.margin<=bt.pass?"pass":t.margin>=bt.fail?"fail":"edge";return{verdict:n,code:"align",reason:n==="pass"?`The holes line up after ${et(t.at,2)} turns of the top gear.`:"The holes never line up while the motor runs.",...t}},explain(i,e){let t=e.drivenB/e.driverA,n=i.topTurns,s=i.bottomTurns,r=[];for(let o=0;n+o<=i.motorTurns+1e-9;o++){let a=(n+o)/t;r.push({term:"driven-gear",label:`Top Hole Arrives (${nt(n+o)} turns)`,expr:`{driven|Bottom Turns} = {driver|${nt(n+o)}} \xF7 ${nt(t)}`,value:`{driven|${nt(Math.round(a*1e3)/1e3)} turns}`,given:`Bottom hole arrives at ${nt(s)}, ${nt(s+1)}, ${nt(s+2)}\u2026 turns`,ok:Math.abs(hr(a-s+.5)-.5)<.02})}return{ma:{label:"Gear Ratio",expr:`{driven|Driven Teeth} \xF7 {driver|Driver Teeth} = {driven|${e.drivenB}} \xF7 {driver|${e.driverA}}`,value:`${nt(t)}  (${mo(e.drivenB,e.driverA)})`},rows:r}},build(i,e,t,n,s){let{xt:r,y1:o,gap:a,holeR:l,speed:c}=bt,h=o-a,u=cf(e.driverA,e.drivenB),d=[],f=(H,k,B,A,L={})=>{let U=pn(n+H,s+k,n+B,s+A,{thick:.02,...L});return d.push(U),U},g=r-.155,_=r+.155;f(0,2.3-.03,g,2.16,{thick:.03,friction:.7,style:"ramp"}),f(g,.5,g,2.12,{style:"glass"}),f(_,.8,_,2.75,{style:"glass"}),f(g,.56,_+.18,.42,{thick:.03,restitution:.15,style:"ramp"}),f(_+.18,.42-.005,2.9,.27,{thick:.03,friction:.7,style:"ramp"});let m={x:n+r,y:s+o,angle:0,vx:0,vy:0,omega:0},p=pn(-.06,0,.06,0,{frame:m,thick:.02,friction:.3,restitution:0,style:"hidden"});d.push(p);let S=0,v=0,x="idle",R=0,T=!1,E=!1,I=null,M=0,y=(H,k,B)=>{let A=l-Rh(H,k);return A>=.12?-1/0:A<=0?B+.12:B+Math.sqrt(.12*.12-A*A)},P={colliders:d,input:{x:n,y:s+2.3},output:{x:n+2.9,y:s+.27},spawn:{x:n+r,y:s+o+.12+.003},geometry:{ox:n,oy:s,xt:r,y1:o,y2:h,...u},mech:{settings:e,gr:e.drivenB/e.driverA,...u},phase:x,failed:null,passed:!1,visual:{}},O=H=>H&&Math.abs(H.x-(n+r))<.2&&H.y>s+h-.05&&H.y<s+2.7;return P.readyToArm=(H,k)=>P.phase!=="idle"||!O(H)?(R=0,!1):(R=Math.hypot(H.vx,H.vy)<.1?R+k:0,R>.3),P.arm=()=>{P.phase="running",v=0},P.isLoaded=O,P.update=(H,k)=>{P.phase==="running"?(v+=H,S=Math.min(i.motorTurns,S+c*bi(v,.4)*H),S>=i.motorTurns&&(P.phase="stopped",M=0)):P.phase==="stopped"&&(M+=H,!E&&M>1.2&&(P.failed={code:"misaligned",text:"The motor stopped, and the two holes never lined up under the tube at the same time."}));let[B,A]=hf(i,e,S);k&&!E&&k.y<s+h-.01&&(E=!0);let L=-1/0;E||(L=Math.max(y(u.rhoA,B,s+o),y(u.rhoB,A,s+h))),Number.isFinite(L)&&k&&k.y>L-.06?(p.enabled=!0,m.y=L-.12-.02,m.vy=I!=null&&Number.isFinite(I)&&H>0?Math.max(-3,Math.min(3,(L-I)/H)):0):p.enabled=!1,I=L,k&&!P.passed&&k.x>n+r+.35&&k.y<s+.9&&(P.passed=!0),P.visual={turnsA:S,angleA:B,angleB:A,phase:P.phase,through:E}},P.busy=()=>P.phase==="running",P.missReason=()=>P.failed??{code:"misaligned",text:"The holes never lined up while the motor was running."},P.measured=()=>({turns:Math.round(S*100)/100,through:E}),P.update(0,null),P}},Kt={cx:1.3,cy:2,rim:.78,shroud:.82,speed:.45,open:.34,pass:3,fail:13},go={type:"wheel",family:"gear",title:"Sorting Wheel",subtitle:"Stop At The Exit Door",blurb:"A crank turns the driver gear a set number of times. The big wheel turns with the driven gear. The exit door only opens if the pocket stops right in front of it.",width:3.1,variables:()=>[{key:"driverA",role:"driver",label:"Crank Gear (Driver)",help:"Teeth on the gear the crank turns",options:[12,16,24,32],unit:"teeth"},{key:"drivenB",role:"driven",label:"Wheel Gear (Driven)",help:"Teeth on the gear that turns the wheel",options:[16,24,32,48,64],unit:"teeth"}],generate(i,e){let t=[];for(let n of[1,2,3])for(let s of[12,16,24,32])for(let r of[16,24,32,48,64]){let o=hr(n*s/r),a=o*360;a<110||a>200||t.push({crankTurns:n,exitTurns:Math.round(o*1e6)/1e6,answer:{driverA:s,drivenB:r}})}return Ln(go,e,i.shuffle(t))},numbers(i,e){let t=e.drivenB/e.driverA,n=i.crankTurns/t,s=hr(n),r=Math.abs(hr(s-i.exitTurns+.5)-.5)*360;return{gr:t,wheelTurns:n,stop:s,diffDeg:r}},predict(i,e){let t=go.numbers(i,e),n=t.diffDeg<=Kt.pass?"pass":t.diffDeg>=Kt.fail?"fail":"edge";return{verdict:n,code:"stop",reason:`The wheel turns ${nt(Math.round(t.wheelTurns*1e3)/1e3)} turns and stops ${n==="pass"?"at":"away from"} the exit door.`,...t}},explain(i,e){let t=go.numbers(i,e);return{ma:{label:"Gear Ratio",expr:`{driven|Driven Teeth} \xF7 {driver|Driver Teeth} = {driven|${e.drivenB}} \xF7 {driver|${e.driverA}}`,value:`${nt(t.gr)}  (${mo(e.drivenB,e.driverA)})`},rows:[{term:"driven-gear",label:"Wheel Turns",expr:`{driver|Crank Turns} \xF7 Gear Ratio = {driver|${i.crankTurns}} \xF7 ${nt(t.gr)}`,value:`{driven|${nt(Math.round(t.wheelTurns*1e3)/1e3)} turns}`,given:`Exit door: ${nt(i.exitTurns)} turn (or ${nt(i.exitTurns+1)}, ${nt(i.exitTurns+2)}\u2026)`,ok:t.diffDeg<=Kt.pass}]}},build(i,e,t,n,s){let{cx:r,cy:o,rim:a,shroud:l,speed:c}=Kt,h=e.drivenB/e.driverA,u=i.exitTurns*vs,d=[],f=(ye,Te,Y,J,re={})=>{let me=pn(n+ye,s+Te,n+Y,s+J,{thick:.02,...re});return d.push(me),me},g=(ye,Te)=>[r+Te*Math.sin(ye),o+Te*Math.cos(ye)];f(0,3.25-.03,r-.36,3.05,{thick:.03,friction:.7,style:"ramp"}),f(r-.36,3.05,r-.17,2.85,{style:"ramp"}),f(r+.42,3.3,r+.17,2.85,{style:"ramp"});let _=Kt.open/2/l+.04,m=60/360*vs,p=300/360*vs,S=(ye,Te)=>{let Y=Math.max(2,Math.ceil((Te-ye)/.12));for(let J=0;J<Y;J++){let re=g(ye+(Te-ye)*J/Y,l),me=g(ye+(Te-ye)*(J+1)/Y,l);f(re[0],re[1],me[0],me[1],{friction:.15,restitution:.1,style:"shroud"})}};S(m,u-_),S(u+_,p);let v=g(u-_,l),x=g(u+_,l),R=f(v[0],v[1],x[0],x[1],{friction:.15,restitution:.1,style:"door"}),T=[Math.sin(u),Math.cos(u)],E=g(u-_,l),I=g(u+_,l),M=.32;f(E[0],E[1],E[0]+T[0]*M,E[1]+T[1]*M,{style:"ramp"}),f(I[0],I[1],I[0]+T[0]*M,I[1]+T[1]*M,{style:"ramp"});let y=[r+(l+M)*T[0],o+(l+M)*T[1]],P=3.1,O=.25,H=Math.min(y[0]-.35,r+.2),k=Math.min(y[1]-.25,o-1);f(H,k,P,O,{thick:.03,friction:.7,style:"ramp"}),f(H,k,H-.02,k+.5,{style:"post"});let B={x:n+r,y:s+o,angle:0,vx:0,vy:0,omega:0},A=[pn(-.16,.4,.16,.4,{frame:B,thick:.02,friction:.4,style:"hidden"}),pn(-.155,.4,-.155,.76,{frame:B,thick:.02,friction:.2,style:"hidden"}),pn(.155,.4,.155,.76,{frame:B,thick:.02,friction:.2,style:"hidden"})];d.push(...A);let L=0,U=0,$=0,X=0,q={colliders:d,input:{x:n,y:s+3.25},output:{x:n+P,y:s+O},spawn:{x:n+r,y:s+o+.42+.12+.003},geometry:{ox:n,oy:s,cx:r,cy:o,rim:a,shroud:l,exitAng:u,half:_,mouth:y,startX:H,startY:k,outX:P,outY:O},mech:{settings:e,gr:h},phase:"idle",failed:null,passed:!1,visual:{}},ae=()=>L/h*vs,Pe=ye=>{if(!ye)return!1;let Te=ae(),Y=r+.55*Math.sin(Te),J=o+.55*Math.cos(Te);return Math.hypot(ye.x-(n+Y),ye.y-(s+J))<.3};return q.isLoaded=Pe,q.readyToArm=(ye,Te)=>q.phase!=="idle"||!Pe(ye)?(X=0,!1):(X=Math.hypot(ye.vx,ye.vy)<.1?X+Te:0,X>.3),q.arm=()=>{q.phase="running",U=0},q.update=(ye,Te)=>{let Y=0;if(q.phase==="running"){U+=ye;let re=c*bi(U,.4)*ye;L=Math.min(i.crankTurns,L+re),Y=re/ye,L>=i.crankTurns&&(q.phase="stopped",$=0,R.enabled=!1)}else if(q.phase==="stopped"&&($+=ye,!q.passed&&$>2)){let re=Math.abs(hr(L/h-i.exitTurns+.5)-.5);q.failed={code:"wrong-stop",text:`The wheel stopped ${nt(Math.round(re*24)/24)} of a turn away from the exit door, so the pocket stayed shut.`}}let J=ae();B.angle=-J,B.omega=-(Y/h)*vs,Te&&!q.passed&&Te.y<s+q.geometry.startY+.2&&Te.x>n+q.geometry.startX&&Te.x<n+P+.1&&(q.passed=!0),q.visual={crankTurns:L,wheelAngle:J,doorOpen:q.phase==="stopped"?Math.min(1,$/.25):0,phase:q.phase}},q.busy=()=>q.phase==="running",q.missReason=()=>q.failed??{code:"wrong-stop",text:"The pocket did not stop at the exit door."},q.measured=()=>({wheelTurns:Math.round(L/h*1e3)/1e3,exitTurns:i.exitTurns}),q.update(0,null),q}};var Ht=-.42,Ch=.2;function Vt(i,e,t){return i.traverse(n=>{n.isMesh&&(n.userData.solid=e,n.userData.solidName=t)}),i}function on(i,e){return i.userData.drag=e,i.traverse?.(t=>{t.userData.drag=e}),i}var xo=(i,e,t,n,s,r="z",o=0)=>({key:i,label:s,plane:r,z:o,y:t,value:a=>2*(r==="y"?Math.hypot(a.x-e,a.z-o):Math.hypot(a.x-e,a.y-t))/n,cursor:"nwse-resize",hint:`Drag the edge out for more teeth, in for fewer: ${s}`}),mn=.014,Dl=null;function _v(){if(Dl)return Dl;class i extends nn{getPoint(t,n=new F){let s=t*Math.PI*2*9;return n.set(t,.03*Math.sin(s),.03*Math.cos(s))}}return Dl=new Kr(new i,160,.006,5,!1),Dl}function Ph(i,e,t){let n=i.geometry,{ox:s,oy:r,cx:o,cw:a,floor0:l,xw:c,S:h,h:u}=n,d=q=>s+q,f=q=>r+q,g=h+u+.9;for(let q of[-1,1]){let ae=Ye(.05,g,.05,Fe.steel,{mat:{metalness:.5,roughness:.3}});ae.position.set(d(o+q*(a+.08)),f(g/2),-.24),t.add(ae)}let _=Ye(c-(o-a-.5),.02,.9,6254443);_.position.set(d((c+o-a-.5)/2),f(.01),-.1),t.add(_);let m=.32,p=.95,S=Ye(m,h,p,Fe.brick);S.position.set(d(c+m/2),f(h/2),-.15),t.add(Vt(S,"static","doorway wall (below slot)"));let v=Ye(m,1.4,p,Fe.brick);v.position.set(d(c+m/2),f(h+u+.7),-.15),t.add(Vt(v,"static","doorway wall (above slot)"));let x=Ye(m,u,.3,10111541);x.position.set(d(c+m/2),f(h+u/2),-.47),t.add(Vt(x,"static","doorway back"));for(let q of[h,h+u]){let ae=Ye(m+.06,.05,p+.04,Fe.cream);ae.position.set(d(c+m/2),f(q),-.15),t.add(ae)}let R=Wt(`Doorway ${e.targetCm} cm`,.16,{bg:"#fff6dc",color:"#7a2f1c",size:56});R.position.set(d(c+m/2),f(h+u+.22),.34),t.add(R);let T=Math.ceil((e.targetCm+40)/10)*10,E=jd(T);E.position.set(d(o-a-.16),f(l)-E.userData.zeroOffset,.22),t.add(E);let I=Ye(.22,.012,.03,Fe.red);I.position.set(d(o-a-.16),f(l+e.targetCm/100),.24),t.add(I);let M=new tt;t.add(M),M.userData.solidGroup="carrier";let y=Ye(2*a+.1,.06,.44,Fe.wood);y.position.set(0,-.03,0),M.add(Vt(y,"moving","carrier floor"));let P=Ye(2*a+.1,.5,.04,Fe.woodDark);P.position.set(0,.22,-.23),M.add(Vt(P,"moving","carrier back"));let O=new ze(new hn(.04,.27,.4).translate(0,.135,0),po());O.castShadow=!0,O.position.set(a+.03,0,0),O.userData.part="gate",M.add(Vt(O,"moving","carrier gate"));let H=Ye(.07,.02,.44,2830131,{shadow:!1});H.position.set(a+.03,-.005,0),M.add(H);let k=new tt;M.add(k);let B=new ze(new hn(.05,.2,.38).translate(0,.1,0),po());B.castShadow=!0,B.userData.part="kicker",k.add(Vt(B,"moving","kicker"));let A=gt(.018,.018,.42,7041909);A.rotation.x=Math.PI/2,k.add(A);let L=new ze(_v(),ht(10134694,{metalness:.6}));L.userData.part="kicker",M.add(L);let U=Vi(7041909,.012);U.userData.part="kicker",M.add(U);let $=Ye(.06,.1,.08,7041909);$.position.set(-a-.02,.12,-.17),M.add($);let X=new ze(new pi(.035,.08,3),ht(Fe.ink));return X.rotation.z=Math.PI/2,X.position.set(-a-.09,0,.24),M.add(X),{top:g,X:d,Y:f,update(q){M.position.set(d(o),q.carrierY+(q.strain??0),0),O.position.y=-q.gateOpen*.3;let ae=q.kickerUp??0;k.position.set(q.kickX,0,0),k.rotation.z=-(1-ae)*Math.PI/2;let Pe=q.kickX-.03,ye=Pe-(-a+.01);U.visible=L.visible=ae>.6&&ye>.02,Qn(U,-a+.01,.12,-.17,Pe,.12,-.17),L.position.set(-a+.01,.12,-.17),L.scale.set(Math.max(.02,ye),1,1)}}}function vv(i,e,t,n,s){let r=Ph(i,e,n),{X:o,Y:a}=r,l=i.mech,c=i.geometry,h=o(l.pivotX),u=a(l.pivotY),d=new tt;d.position.set(h,u,Ht),n.add(d);let f=s==="seesaw"?[-l.Le,l.Ll]:s==="wheelbarrow"?[0,l.Le]:[0,l.Ll],g=Ye(f[1]-f[0]+.12,.11,.12,13226961,{mat:{metalness:.4,roughness:.35}});g.position.x=(f[0]+f[1])/2,d.add(Vt(g,"moving","beam"));let _=s==="seesaw"?[-l.Le,0]:[0,l.Le],m=[0,l.Ll],p=Ye(Math.abs(_[1]-_[0]),.045,.13,Fe.effort);p.position.set((_[0]+_[1])/2,.07,0),d.add(p);let S=Ye(m[1]-m[0],.045,.13,Fe.load);S.position.set((m[0]+m[1])/2,s==="seesaw"?.07:-.07,0),d.add(S);for(let I=f[0];I<=f[1]+1e-6;I+=.25){let M=gt(.014,.014,.012,3228223,{seg:10});M.rotation.x=Math.PI/2,M.position.set(I,0,.056),d.add(M)}let v=u-a(0),x=gt(.03,.2,v,Fe.fulcrum,{seg:3});x.position.set(h,a(v/2),Ht-.02),n.add(x);let R=gt(.04,.04,.2,16765286);if(R.rotation.x=Math.PI/2,R.position.set(h,u,Ht),n.add(R),s==="seesaw"){let I=h-l.Le,M={key:"fulcrum",label:"Effort Arm",z:Ht,value:y=>(y.x-I)*100,cursor:"ew-resize",hint:"Drag the fulcrum along the beam"};on(x,M),on(R,M)}else if(s==="wheelbarrow"){let I=h+l.Ll,M={key:"loadArm",label:"Load Arm",z:Ht,value:y=>(I-y.x)*100,cursor:"ew-resize",hint:"Drag the fulcrum along the beam"};on(x,M),on(R,M)}let T=Vi(5925736,.015);n.add(T);let E={};if(s==="seesaw"){let I=gt(.14,.14,.2,Fe.effort,{mat:{metalness:.3}});n.add(Vt(I,"moving","effort weight"));let M=Wt(`${e.effortWeight} N`,.1,{color:"#ffffff"});I.add(M),M.position.set(0,0,.142);let y=Vi();n.add(y);let P=u-l.effortDrop-Ch-.1-a(0),O=Ye(.3,Math.max(.04,P),.3,7044987);n.add(Vt(O,"static","stop pillar")),O.position.set(h-l.Le,a(0)+Math.max(.04,P)/2,Ht),E={wt:I,cord:y,stop:O}}else if(s==="wheelbarrow"){let I=Ye(.34,.24,.3,Fe.effort);I.position.set(h+l.Le,u+l.pull+.55,Ht),n.add(Vt(I,"static","winch"));let M=gt(.07,.07,.32,3228223);M.rotation.x=Math.PI/2,M.position.set(h+l.Le,u+l.pull+.4,Ht),n.add(M);let y=Wt(`${e.winchForce} N winch`,.08,{color:"#ffffff"});y.position.set(0,.04,.155),I.add(y);let P=Vi();n.add(P),E={cord:P,drum:M}}else{let I=gt(.07,.07,.3,Fe.effort);n.add(I);let M=gt(.03,.03,1,13226961,{mat:{metalness:.6}});n.add(M);let y={key:"effortArm",label:"Effort Arm",z:Ht,value:O=>(O.x-h)*100,cursor:"ew-resize",hint:"Drag the piston along the beam"};on(I,y),on(M,y);let P=Wt(`${e.pistonForce} N piston`,.07,{color:"#163b39",bg:"#fff6dc"});n.add(P),E={housing:I,rod:M,lbl:P}}return{update(I){let M=I.visual;r.update(M);let y=M.theta??0;d.rotation.z=y;let P=Math.cos(y),O=Math.sin(y),H=h+l.Ll*P,k=u+l.Ll*O;if(Qn(T,H,k,Ht,H,M.carrierY+.48,-.22),s==="seesaw"){let B=h-l.Le*P,A=u-l.Le*O;E.wt.position.set(B,A-Ch,Ht),Qn(E.cord,B,A,Ht,B,A-Ch+.1,Ht)}else if(s==="wheelbarrow"){let B=h+l.Le*P,A=u+l.Le*O;Qn(E.cord,B,A,Ht,B,u+l.pull+.4,Ht),E.drum.rotation.y=(M.rope??0)*12}else{let B=h+l.Le*P,A=u+l.Le*O,L=a(.15);E.housing.position.set(h+l.Le,L,Ht),Qn(E.rod,h+l.Le,L+.15,Ht,B,A-.04,Ht),E.rod.scale.x=E.rod.scale.z=.03,E.lbl.position.set(h+l.Le,L+.3,Ht+.1)}}}}function yv(i,e,t,n,s){let r=Ph(i,e,n),{X:o,Y:a}=r,l=i.geometry,c=s==="elevator"?e.strands:t.strands,h=s==="tackle"?e.effortDrop/100:s==="elevator"?c*e.targetCm/100:0,u=.3,d=s==="elevator"?.12:.1,f=i.mech?.maxRise??e.targetCm/100,g=Math.max(r.top+.35,l.floor0+f+.62+.3,u+d*2+h+.45+(s==="elevator"?.25:0)),_=a(g),m=o(l.cx),p=-.3,S=Ye(2,.1,.12,Fe.woodDark);S.position.set(m-.5,_+.12,p),n.add(Vt(S,"static","gantry beam"));for(let A of[m-1.45,m+.45]){let L=Ye(.1,_+.12-a(0),.1,Fe.woodDark);L.position.set(A,(_+.12+a(0))/2,p-.1),n.add(L)}let v=Math.ceil(c/2),x=new tt;x.position.set(m,_-.05,p),n.add(x);let R=new tt;if(n.add(R),s!=="elevator"){let A={key:"strands",label:"Supporting Strands",z:p,value:(L,U,$)=>$+(L.x-U.x)/.12,cursor:"ew-resize",hint:"Drag a pulley block sideways to add or remove strands"};on(x,A),on(R,A)}let T=.08+.07*Math.max(1,c),E=Ye(T,.14,.1,Fe.fulcrum);x.add(Vt(E,"static","fixed pulley block"));let I=Ye(T,.14,.1,Fe.load);R.add(Vt(I,"moving","moving pulley block"));for(let A=0;A<v;A++){let L=gt(.06,.06,.03,16765286);L.rotation.x=Math.PI/2,L.position.set((A-(v-1)/2)*.07,0,.065),x.add(L)}let M=Array.from({length:c},()=>{let A=Vi(15260080,.01);return n.add(A),A}),y=M.map((A,L)=>{let U=Wt(String(L+1),.07,{bg:"#ffffff",color:"#176b61",size:48});return n.add(U),U}),P=gt(.08,.08,.04,16765286);P.rotation.x=Math.PI/2,P.position.set(m-1.2,_,p),n.add(P);let O=Vi(15260080,.011);n.add(O);let H=Vi(15260080,.011);n.add(H);let k;if(s==="tackle"){k=gt(.12,.12,.2,Fe.effort,{mat:{metalness:.3}});let A=Wt(`${e.effortWeight} N`,.09,{color:"#ffffff"});A.position.z=.122,k.add(A)}else if(s==="elevator"){k=new tt;let A=gt(.15,.12,.24,9083543,{mat:{metalness:.5}});k.add(A);for(let $=0;$<t.bags;$++){let X=Ye(.1,.05,.08,12094282,{radius:.02});X.position.set(($%3-1)*.08,.14+Math.floor($/3)*.055,($%2-.5)*.05),k.add(X)}let L=gt(.12,.12,.05,16765286);L.rotation.x=Math.PI/2,L.position.set(m+.33,_-.25,p),n.add(L);let U=Wt("1 m/s Brake",.07,{bg:"#fff6dc",color:"#7a2f1c",size:44});U.position.set(m+.33,_-.42,p+.05),n.add(U),k.userData.gov=L}else{k=new tt;let A=Ye(.32,.26,.3,Fe.effort);k.add(A);let L=gt(.08,.08,.34,3228223);L.rotation.x=Math.PI/2,L.position.set(0,.2,0),k.add(L);let U=Wt(`${e.motorForce} N motor`,.08,{color:"#ffffff"});U.position.set(0,-.02,.155),k.add(U),k.userData.drum=L}n.add(s==="hoist"?Vt(k,"static","winch motor"):Vt(k,"moving",s==="tackle"?"counterweight":"sandbag bucket")),s==="elevator"&&on(k,{key:"bags",label:"Sandbags",z:p,value:(A,L,U)=>U+(L.y-A.y)/.06,cursor:"ns-resize",hint:"Drag the bucket down to add sandbags, up to remove them"}),s==="hoist"&&on(k,{key:"rope",label:"Rope Reeled In",z:p,value:(A,L,U)=>U+(L.y-A.y)*100,cursor:"ns-resize",hint:"Drag the winch down to reel in more rope, up for less"});let B=s==="hoist"?a(.13):a(u+d)+h;if(s!=="hoist"){let A=Ye(.36,u,.36,7044987);A.position.set(m-1.2-.08,a(u/2),p),n.add(Vt(A,"static","landing pad"))}return{update(A){let L=A.visual;r.update(L);let U=L.carrierY+.62;R.position.set(m,U,p);for(let X=0;X<c;X++){let q=m+(X-(c-1)/2)*Math.min(.07,T/c);Qn(M[X],q,_-.1,p+.07,q,U+.06,p+.07),y[X].position.set(q,(_+U)/2+(X%2?.1:-.1),p+.12)}Qn(H,m-T/2,_-.05,p,m-1.2,_+.08,p);let $=m-1.2-.08;if(s==="hoist")k.position.set($,a(.13),p),Qn(O,$,_,p,$,a(.33),p),k.userData.drum.rotation.y=(L.reeled??0)*10;else{let X=B-(L.weightDrop??0);k.position.set($,X,p),Qn(O,$,_,p,$,X+.12,p),k.userData.gov&&(k.userData.gov.rotation.z-=(L.speed??0)*.3,k.userData.gov.material=ht(L.tripped?Fe.red:16765286))}}}}function uf(i,e,t,n,s){let r=Ph(i,e,n),{X:o,Y:a}=r,l=i.geometry,h=i.mech.rackLimitCm/100,u=new tt;n.add(u),u.userData.isRack=!0;let d=Ye(.06,h,.06,10135461,{mat:{metalness:.5}});d.position.set(0,h/2,0),u.add(Vt(d,"moving","rack"));for(let H=.02;H<h;H+=.035){let k=Ye(.03,.016,.06,8227464,{radius:.004,shadow:!1});k.position.set(-.04,H,0),u.add(k)}let f=o(l.cx-l.cw-.04),g=e.pinionTravel/100/(2*Math.PI),_=Gi(10,2*g/10,Fe.load,.07),m=a(l.floor0)+h,p=f-.04-g;_.position.set(p,m,-.3),n.add(_);let S=[],v=(H,k,B,A,L)=>{let U=Gi(H,mn,k);return U.position.set(B,A,L),n.add(U),U},x=v(t.drivenB,Fe.gearB,p,m,-.4),R=mn*t.driverA/2,T=mn*t.drivenB/2,E=v(t.driverA,Fe.gear,p-(R+T),m,-.4);S.push(E,x);let I=null,M=null;if(s){let H=mn*t.driverC/2,k=mn*t.drivenD/2;M=x,M.geometry=Gi(t.drivenD,mn,Fe.gearB).geometry,M.position.set(p,m,-.4);let B=p-(H+k),A=m;I=v(t.driverC,Fe.gear,B,A,-.3);let L=v(t.drivenB,Fe.gearB,B,A,-.4);E.position.set(B,A+R+mn*t.drivenB/2,-.4),S.length=0,S.push(E,L,I,M);let U=gt(.015,.015,.2,3228223);U.rotation.x=Math.PI/2,U.position.set(B,A,-.46),n.add(U)}let y=Ye(.22,.22,.18,Fe.effort);y.position.set(E.position.x,E.position.y,-.6),n.add(Vt(y,"static","motor"));let P=(H,k,B)=>on(H,xo(k,H.position.x,H.position.y,mn,B,"z",H.position.z));s?(P(S[0],"driverA","Gear A"),P(S[1],"drivenB","Gear B"),P(S[2],"driverC","Gear C"),P(S[3],"drivenD","Gear D")):(P(E,"driverA","Driver Gear"),P(x,"drivenB","Driven Gear"));let O=Wt(`Motor: ${e.motorTurns} turns`,.07,{bg:"#fff6dc",color:"#163b39",size:44});return O.position.set(E.position.x,E.position.y+Math.max(R,.12)+.1,-.25),n.add(O),{update(H){let k=H.visual;r.update(k),u.position.set(f,k.carrierY,-.3);let B=k.motorTurns??0,A=Math.PI*2;if(s){let L=B*t.driverA/t.drivenB,U=L*t.driverC/t.drivenD;S[0].rotation.z=B*A,S[1].rotation.z=-L*A,S[2].rotation.z=-L*A,S[3].rotation.z=U*A,_.rotation.z=U*A}else{let L=B*t.driverA/t.drivenB;S[0].rotation.z=B*A,S[1].rotation.z=-L*A,_.rotation.z=-L*A}y.position.x=S[0].position.x+(k.strain??0)*4}}}function Mv(i,e,t,n){let s=i.geometry,{ox:r,oy:o}=s,a=y=>r+y,l=y=>o+y,c=a(bt.xt),h=s.rhoA,u=-s.rhoB,d=Ah(s.rhoA+bt.holeR+.05,s.rhoA,bt.holeR,10475209),f=Ah(s.rhoB+bt.holeR+.05,s.rhoB,bt.holeR,15976843,Math.max(0,s.rhoB-bt.holeR-.08)),g=new tt;g.position.set(c,l(bt.y1-.03),h),g.add(d),n.add(g);let _=new tt;if(_.position.set(c,l(s.y2-.03),u),_.add(f),n.add(_),s.rhoB>bt.holeR+.12)for(let y=0;y<4;y++){let P=Ye(s.rhoB-bt.holeR-.08,.02,.04,14263130);P.position.set((s.rhoB-bt.holeR-.08)/2,.015,0);let O=new tt;O.rotation.y=y*Math.PI/2,O.add(P),_.add(O)}let m=l(3),p=Gi(t.driverA,bt.module,Fe.gear,.05);p.rotation.x=-Math.PI/2;let S=Gi(t.drivenB,bt.module,Fe.gearB,.05);S.rotation.x=-Math.PI/2;let v=new tt;v.position.set(c,m,h),v.add(p),n.add(v);let x=new tt;x.position.set(c,m,u),x.add(S),n.add(x);for(let[y,P]of[[h,bt.y1],[u,s.y2]]){let O=gt(.02,.02,m-l(P),3228223);O.position.set(c,(m+l(P))/2,y),n.add(O)}let R=Ye(.22,.2,.22,Fe.effort);R.position.set(c,m+.16,h),n.add(R),on(p,xo("driverA",c,m,bt.module,"Top Gear","y",h)),on(S,xo("drivenB",c,m,bt.module,"Bottom Gear","y",u));let T=Wt(`Motor: ${e.motorTurns} turns`,.08,{bg:"#fff6dc",color:"#163b39",size:44});T.position.set(c+.45,m+.3,.2),n.add(T);let E=Wt("Tube",.07,{bg:"#ffffff",size:40});E.position.set(c+.3,l(2.55),.15),n.add(E);let I=new ze(new Mn(bt.holeR,.012,6,24),ht(Fe.effort));I.rotation.x=Math.PI/2,I.position.set(s.rhoA,.035,0),d.add(I);let M=new ze(new Mn(bt.holeR,.012,6,24),ht(Fe.load));return M.rotation.x=Math.PI/2,M.position.set(s.rhoB,.035,0),f.add(M),{update(y){let P=y.visual;g.rotation.y=Math.PI/2+(P.angleA??0),_.rotation.y=-Math.PI/2-(P.angleB??0),v.rotation.y=(P.turnsA??0)*Math.PI*2,x.rotation.y=-(P.turnsA??0)*Math.PI*2*t.driverA/t.drivenB}}}function bv(i,e,t,n){let s=i.geometry,{ox:r,oy:o}=s,a=B=>r+B,l=B=>o+B,c=a(Kt.cx),h=l(Kt.cy),u=new tt;u.position.set(c,h,0),n.add(u);for(let B=0;B<6;B++){let A=Ye(.05,Kt.rim*2-.04,.04,14727271);A.rotation.z=B*Math.PI/6,A.position.z=-.24,u.add(A)}let d=gt(.08,.08,.1,16765286);d.rotation.x=Math.PI/2,d.position.z=-.24,u.add(d);let f=new ze(new Mn(Kt.rim,.025,8,64),ht(Fe.load));f.position.z=-.21,u.add(f);let g=Fe.effort,_=Ye(.34,.04,.42,g);_.position.set(0,.4,0),u.add(_);for(let B of[-.155,.155]){let A=Ye(.04,.38,.42,g);A.position.set(B,.58,0),u.add(A)}let m=Ye(.34,.38,.03,1332813);m.position.set(0,.58,-.21),u.add(m);let p=new tt;p.position.set(c,h,-.2),n.add(p);for(let B=0;B<24;B++){let A=B/24*Math.PI*2,L=B%3===0,U=Ye(.016,L?.12:.06,.01,Fe.ink);U.position.set((Kt.shroud+.1)*Math.sin(A),(Kt.shroud+.1)*Math.cos(A),0),U.rotation.z=-A,p.add(U)}for(let[B,A]of[[0,"0"],[.25,"\xBC"],[.5,"\xBD"],[.75,"\xBE"]]){let L=Wt(A,.12,{size:64}),U=B*Math.PI*2;L.position.set((Kt.shroud+.26)*Math.sin(U),(Kt.shroud+.26)*Math.cos(U),0),p.add(L)}let S=e.exitTurns*Math.PI*2,v=Wt(`Exit: ${nt(e.exitTurns)} turn`,.1,{bg:"#fff6dc",color:"#7a2f1c",size:52});v.position.set(c+(Kt.shroud+.55)*Math.sin(S),h+(Kt.shroud+.55)*Math.cos(S),.3),n.add(v);let x=mn*1.6*t.driverA/2,R=mn*1.6*t.drivenB/2,T=Gi(t.drivenB,mn*1.6,Fe.gearB);T.position.set(c,h,-.4),n.add(T);let E=c-(x+R)*Math.cos(.5),I=h+(x+R)*Math.sin(.5),M=Gi(t.driverA,mn*1.6,Fe.gear);M.position.set(E,I,-.4),n.add(M),on(M,xo("driverA",E,I,mn*1.6,"Crank Gear","z",-.4)),on(T,xo("drivenB",c,h,mn*1.6,"Wheel Gear","z",-.4));let y=new tt;y.position.set(E,I,-.3),n.add(y);let P=Ye(Math.max(.2,x+.08),.05,.04,Fe.effort);P.position.x=Math.max(.2,x+.08)/2,y.add(P);let O=gt(.035,.035,.14,Fe.red);O.rotation.x=Math.PI/2,O.position.set(Math.max(.2,x+.08),0,.08),y.add(O);let H=Wt(`Crank: ${e.crankTurns} turn${e.crankTurns>1?"s":""}`,.08,{bg:"#fff6dc",size:44});H.position.set(E-.1,I+x+.22,-.1),n.add(H);let k=Ye(.12,h-l(0),.12,Fe.woodDark);return k.position.set(c,(h+l(0))/2,-.55),n.add(k),{update(B){let A=B.visual;u.rotation.z=-(A.wheelAngle??0),T.rotation.z=-(A.wheelAngle??0),M.rotation.z=(A.crankTurns??0)*Math.PI*2,y.rotation.z=M.rotation.z}}}function df(i,e,t){let n=new tt,s;switch(i.type){case"seesaw":case"wheelbarrow":case"flipper":s=vv(i,e,t,n,i.type);break;case"tackle":case"elevator":case"hoist":s=yv(i,e,t,n,i.type);break;case"rack":s=uf(i,e,t,n,!1);break;case"rack2":s=uf(i,e,t,n,!0);break;case"holes":s=Mv(i,e,t,n);break;case"wheel":s=bv(i,e,t,n);break;default:s={update(){}}}return n.userData.nodeIndex=i.index,n.traverse(r=>{r.userData.nodeIndex=i.index}),{group:n,update:r=>s.update(r)}}function ur(i,e,t,n=.012){let s=rn(n,1776411,{seg:10,shadow:!1});s.position.set(i,e,t);let r=rn(n*.35,16777215,{seg:6,shadow:!1});return r.position.set(n*.3,n*.35,n*.8),s.add(r),s}function Sv(i=12577023){let e=new tt,t=new ze(new un(.12,32,22),new bn({color:i,transparent:!0,opacity:.22,roughness:.05,metalness:.1,depthWrite:!1}));e.add(t);for(let n of[0,Math.PI/2]){let s=new ze(new Mn(.12*.995,.006,6,48),ht(6990025,{transparent:!0,opacity:.8}));s.rotation.y=n,e.add(s)}return e}function wv(){let i=new tt,e=rn(.07,16775920);e.scale.set(1.15,.95,.9),e.position.y=-.02,i.add(e);let t=rn(.042,16775920);t.position.set(.045,.055,0),i.add(t);for(let o=0;o<3;o++){let a=rn(.014,14696506,{seg:8});a.position.set(.03+o*.014,.1-Math.abs(o-1)*.006,0),i.add(a)}let n=new ze(new pi(.013,.035,8),ht(15901974));n.rotation.z=-Math.PI/2,n.position.set(.094,.05,0),i.add(n);let s=rn(.01,14696506,{seg:8});s.position.set(.08,.025,0),i.add(s),i.add(ur(.07,.068,.028),ur(.07,.068,-.028));for(let o of[1,-1]){let a=rn(.045,15985367);a.scale.set(1.1,.7,.3),a.position.set(-.01,-.015,o*.062),i.add(a)}let r=new ze(new pi(.03,.06,8),ht(16775920));r.rotation.z=Math.PI/3,r.position.set(-.075,.025,0),i.add(r);for(let o of[1,-1]){let a=gt(.006,.006,.04,15901974,{seg:6});a.position.set(0,-.09,o*.022),i.add(a)}return i}function Ev(){let i=new tt,e=15852230,t=15258284,n=rn(.068,e);n.scale.set(1.25,.8,.95),n.position.set(-.015,-.04,0),i.add(n);for(let l=0;l<6;l++){let c=rn(.03,e,{seg:10}),h=l/6*Math.PI*2;c.position.set(-.015+Math.cos(h)*.06,-.02+Math.sin(h)*.035,Math.sin(h*2)*.03),i.add(c)}let s=gt(.026,.032,.09,e);s.position.set(.045,.02,0),s.rotation.z=-.25,i.add(s);let r=rn(.036,t);r.scale.set(1.3,.95,.95),r.position.set(.07,.07,0),i.add(r);let o=rn(.02,14269842,{seg:10});o.position.set(.105,.06,0),i.add(o);for(let l of[1,-1]){let c=new ze(new pi(.011,.045,8),ht(t));c.position.set(.058,.115,l*.02),c.rotation.x=l*.25,i.add(c)}let a=rn(.02,e,{seg:10});a.position.set(.06,.1,0),i.add(a),i.add(ur(.09,.08,.026,.01),ur(.09,.08,-.026,.01));for(let l of[1,-1]){let c=rn(.022,e,{seg:8});c.scale.set(1.6,.6,.8),c.position.set(.02,-.088,l*.03),i.add(c)}return i.scale.setScalar(.95),i}function Tv(){let i=new tt,e=new ze(new un(.12,32,22),ht(16775406,{roughness:.35}));e.castShadow=!0,i.add(e);let t=new ze(new Mn(.12*1.001,.012,8,48),ht(15895070));i.add(t);let n=new ze(new Vr(.04,5),ht(15895070,{side:dn}));n.position.z=.12*1.002,i.add(n);let s=new tt;s.add(ur(.03,.03,.12*.97,.014),ur(-.03,.03,.12*.97,.014));let r=new ze(new Mn(.03,.006,6,16,Math.PI),ht(1776411));return r.rotation.z=Math.PI,r.position.set(0,-.005,.12*.96),s.add(r),s.rotation.y=0,i.userData.face=s,i}function Ih(i){let e=new tt,t=new tt;e.add(t);let n=null;if(i==="ball"){let s=Tv();t.add(s),t.add(s.userData.face)}else{t.add(Sv(i==="llama"?16770756:12577023)),n=i==="chicken"?wv():Ev(),n.position.y=-.005,e.add(n);let s=new ze(new un(.12*.98,16,12),new Hn({colorWrite:!1,depthWrite:!1}));s.castShadow=!0,e.add(s)}return e.userData={spin:t,rider:n,mood:"calm",t:0},e}function ff(i,e,t,n="calm"){let s=i.userData;if(s.t+=t,i.position.set(e.x,e.y,0),s.spin.rotation.z=e.angle,s.rider){let r=Math.hypot(e.vx,e.vy),o=n==="scared"?Math.sin(s.t*30)*.15:n==="happy"?Math.sin(s.t*8)*.1:Math.sin(s.t*2)*.03+Math.min(.25,r*.06)*Math.sign(-e.vx||1)*.3;s.rider.rotation.z=o,s.rider.position.y=-.005+(n==="happy"?Math.abs(Math.sin(s.t*8))*.012:0),s.rider.rotation.y=e.vx<-.05?Math.PI:e.vx>.05?0:s.rider.rotation.y}}var Nl={ramp:{color:Fe.ramp,depth:.4},sill:{color:Fe.cream,depth:.95},post:{color:Fe.woodDark,depth:.12},gate:{color:Fe.red,depth:.36},goal:{color:Fe.goal,depth:.7},glass:{color:Fe.glass,depth:.32,mat:{transparent:!0,opacity:.35,roughness:.05}},shroud:{color:11122870,depth:.42,mat:{metalness:.5,roughness:.35}},door:{color:Fe.red,depth:.42}};function pf(i,e,t,n=[1,1]){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new fi(s);return r.wrapS=r.wrapT=Ni,r.repeat.set(...n),r.colorSpace=Ft,r.anisotropy=8,r}globalThis.__THREE={Box3:Yn,Vector3:F};var Ul=class{constructor(e,{onPick:t,reducedMotion:n=()=>!1}={}){this.container=e,this.onPick=t,this.reducedMotion=n;let s=new Ml({antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=Ea,s.toneMapping=Da,s.toneMappingExposure=1.05,s.outputColorSpace=Ft,e.appendChild(s.domElement),s.domElement.setAttribute("aria-label","The contraption in 3D. Drag to look around, scroll to zoom. Click a machine to open it."),s.domElement.tabIndex=0,this.renderer=s;let r=new Br;r.background=new it(15002847),r.fog=new kr(15002847,40,110),this.scene=r,this.camera=new qt(38,1,.05,300),this.controls=new El(this.camera,s.domElement),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.09,minDistance:1.5,maxDistance:70,maxPolarAngle:Math.PI*.53,minPolarAngle:Math.PI*.15,screenSpacePanning:!0}),this.controls.minAzimuthAngle=-1.1,this.controls.maxAzimuthAngle=1.1,this.controls.addEventListener("start",()=>{this.userMoved=!0,this.tween=null}),r.add(new eo(16776176,12036231,1.25));let o=new no(16774109,2.1);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:60}),o.shadow.bias=-4e-4,o.shadow.normalBias=.02,r.add(o,o.target),this.sun=o,this.levelGroup=new tt,r.add(this.levelGroup),this.effects=[],this.raycaster=new io,this.follow=!1,this.buildEnvironment(),new ResizeObserver(()=>this.resize()).observe(e),this.resize();let l=null;s.domElement.addEventListener("pointerdown",c=>{l=[c.clientX,c.clientY]}),s.domElement.addEventListener("pointerup",c=>{l&&Math.hypot(c.clientX-l[0],c.clientY-l[1])<6&&this.handlePick(c),l=null}),s.domElement.addEventListener("pointermove",c=>this.handleHover(c)),e.addEventListener("pointerdown",c=>this.dragStart(c),!0),window.addEventListener("pointermove",c=>this.dragMove(c)),window.addEventListener("pointerup",c=>this.dragEnd(c)),window.addEventListener("pointercancel",c=>this.dragEnd(c))}buildEnvironment(){let e=pf(512,512,(o,a,l)=>{o.fillStyle="#e3c193",o.fillRect(0,0,a,l);for(let c=0;c<8;c++)o.fillStyle=c%2?"#dcb684":"#e7c79c",o.fillRect(0,c*l/8,a,l/8-3),o.fillStyle="#c79f6c",o.fillRect(0,(c+1)*l/8-3,a,3),o.fillRect(c*137%a,c*l/8,3,l/8)},[40,12]),t=new ze(new Gn(400,120),new bn({map:e,roughness:.85}));t.rotation.x=-Math.PI/2,t.position.set(0,0,0),t.receiveShadow=!0,this.scene.add(t);let n=pf(256,256,(o,a,l)=>{o.fillStyle="#c99d6a",o.fillRect(0,0,a,l),o.fillStyle="#8f6a42";for(let c=16;c<a;c+=32)for(let h=16;h<l;h+=32)o.beginPath(),o.arc(c,h,4,0,Math.PI*2),o.fill()},[160,14]),s=new ze(new Gn(400,34),new bn({map:n,roughness:.9}));s.position.set(0,17,-1.35),s.receiveShadow=!0,this.scene.add(s);let r=Ye(400,.5,.2,10186565);r.position.set(0,.25,-1.25),this.scene.add(r)}setInsets(e){let t=JSON.stringify(this.insets);this.insets={left:0,top:0,right:0,bottom:0,...e},JSON.stringify(this.insets)!==t&&this.resize()}resize(){let e=this.container.clientWidth||1,t=this.container.clientHeight||1;this.renderer.setSize(e,t,!1);let n=this.insets??{left:0,top:0,right:0,bottom:0};this.camera.aspect=e/t;let s=(n.left-n.right)/2,r=(n.top-n.bottom)/2;this.camera.setViewOffset(e,t,-s,-r,e,t),this.camera.updateProjectionMatrix(),this.safeAspect=Math.max(.3,(e-n.left-n.right)/Math.max(1,t-n.top-n.bottom)),this.safeScaleY=Math.max(.3,(t-n.top-n.bottom)/t)}clearLevel(){this.levelGroup.traverse(e=>{e.geometry&&!e.geometry.userData?.shared&&e.geometry.dispose?.()}),this.scene.remove(this.levelGroup),this.levelGroup=new tt,this.scene.add(this.levelGroup),this.machineVisuals=[],this.toggles=[]}setContraption(e,t){this.clearLevel(),this.sim=e;let n=e.layout,s=this.levelGroup;for(let o of e.nodes)this.addTower(s,o.place.ox-.05,o.place.ox+o.place.width+.05,o.place.oy);this.addTower(s,n.start.x-.4,n.start.x+.75,n.start.y-.03,!0),this.addTower(s,n.goal.x-.1,n.goal.x+1.1,n.goal.y-.06,!0),this.staticMeshes=new tt,s.add(this.staticMeshes);for(let o of e.world.colliders)this.addStatic(o);let r=Wt("Start",.18,{bg:"#fff6dc",size:60});r.position.set(n.start.x+.15,n.start.y+.65,.2),s.add(r),this.addGoal(s,n.goal,t),this.machineGroup=new tt,s.add(this.machineGroup),this.machineVisuals=e.nodes.map(o=>this.buildMachine(o)),this.cargoId=t,this.cargo=Ih(t),s.add(this.cargo),this.frameSim(0)}buildMachine(e){let t=df(e,this.sim.configs[e.index],this.sim.settings[e.index]);return this.machineGroup.add(t.group),t.update(e),t}updateContraption(e,t){if(this.sim=e,t!=null){let s=this.machineVisuals[t];this.machineGroup.remove(s.group),this.machineVisuals[t]=this.buildMachine(e.nodes[t])}let n=e.world.colliders.filter(s=>!s.frame&&s.style&&Nl[s.style]&&s.tag!=="ground");this.toggles.forEach((s,r)=>{s.collider=n[s.order]??s.collider}),this.frameSim(0)}addTower(e,t,n,s,r=!1){if(s<.05)return;let o=n-t,a=r?.6:1.25,l=r?-.05:-.4,c=Ye(o,.08,a,Fe.wood);c.position.set((t+n)/2,s-.04,l),e.add(c);for(let h of[t+.08,n-.08])for(let u of[l-a/2+.08,l+a/2-.08]){let d=Ye(.1,s,.1,Fe.woodDark);d.position.set(h,s/2,u),e.add(d)}for(let h=.6;h<s-.3;h+=1.2){let u=Ye(o-.1,.06,.05,Fe.woodDark);u.position.set((t+n)/2,h,.16),e.add(u)}}addStatic(e){if(e.frame||e.tag==="ground"||!e.style||!Nl[e.style])return;let t=Nl[e.style],n=Th(e.wax,e.way,e.wbx,e.wby,e.thick*2,t.depth,t.color,{z:(e.style==="shroud"||e.style==="door",0),mat:t.mat});if(e.style==="ramp")for(let s of[-.2,.2]){let r=Th(e.wax,e.way+.05,e.wbx,e.wby+.05,.03,.025,Fe.load,{z:s});this.staticMeshes.add(r)}if(this.staticMeshes.add(n),e.style==="gate"||e.style==="door"){n.material=po(),n.userData.part=e.style==="gate"?"start-gate":"exit-door";let s=this.sim.world.colliders.filter(a=>!a.frame&&a.style&&Nl[a.style]&&a.tag!=="ground").indexOf(e),r=Math.hypot(e.wbx-e.wax,e.wby-e.way),o=e.style==="gate"?[0,-(r+.04)]:[(e.wbx-e.wax)/r*(r+.04),(e.wby-e.way)/r*(r+.04)];e.style==="door"&&(n.position.z=-.03),this.toggles.push({collider:e,mesh:n,order:s,base:n.position.clone(),dir:o,t:e.enabled?0:1})}}addGoal(e,t,n){let s=new tt;if(s.position.set(t.x+.45,t.y,0),e.add(s),n==="chicken"){let a=new ze(new Mn(.3,.12,10,24),ht(13214298));a.rotation.x=Math.PI/2,a.position.y=.06,s.add(a);for(let l=0;l<3;l++){let c=new ze(new un(.05,12,10),ht(16774112));c.scale.y=1.3,c.position.set(-.15+l*.13,.08,-.2),s.add(c)}}else if(n==="llama"){for(let[h,u]of[[-.35,-.3],[.35,-.3]]){let d=Ye(.4,.3,.3,15189082,{radius:.05});d.position.set(h,.15,u),s.add(d)}let a=new ze(new un(.25,16,12),ht(15852230));a.scale.set(1.4,1,1),a.position.set(.1,.55,-.45),s.add(a);let l=gt(.08,.1,.5,15852230);l.position.set(.4,.85,-.45),s.add(l);let c=new ze(new un(.1,12,10),ht(15258284));c.scale.set(1.4,1,1),c.position.set(.46,1.12,-.45),s.add(c);for(let h of[-.15,.3])for(let u of[-.55,-.35]){let d=gt(.04,.04,.4,15258284);d.position.set(h,.2,u),s.add(d)}}else{let a=gt(.3,.22,.25,3112885,{seg:28});a.position.set(.05,.3,-.35),s.add(a);let l=gt(.2,.2,.03,14834763,{seg:24});l.rotation.x=Math.PI/2,l.position.set(-.3,.45,-.4),s.add(l)}let r=gt(.02,.02,1,Fe.woodDark);r.position.set(.5,.5,-.2),s.add(r);let o=Wt("Goal!",.16,{bg:"#6cbf63",color:"#ffffff",size:60});o.position.set(.68,.9,-.2),s.add(o),this.goalFlag=o}setCargoModel(e){this.cargo&&this.levelGroup.remove(this.cargo),this.cargo=Ih(e),this.levelGroup.add(this.cargo)}frameSim(e){let t=this.sim;if(!t)return;t.nodes.forEach((s,r)=>this.machineVisuals[r]?.update(s));for(let s of this.toggles){let r=s.collider.enabled?0:1;s.t=e>0&&!this.reducedMotion()?r>s.t?Math.min(r,s.t+e/.25):Math.max(r,s.t-e/.25):r,s.mesh.position.set(s.base.x+s.dir[0]*s.t,s.base.y+s.dir[1]*s.t,s.base.z)}let n=t.status==="failing"||t.status==="done"&&t.result?.status==="fail"?"scared":t.result?.status==="success"?"happy":"calm";ff(this.cargo,t.world.cargo,e,n)}levelBounds(){let e=this.sim.layout;return{x0:e.left,x1:e.right,y0:0,y1:e.top}}viewFor(e,t,n,s,{azimuth:r=.32,polar:o=.42}={}){let a=(e+t)/2,l=(n+s)/2,c=ir.degToRad(this.camera.fov),h=this.safeScaleY??1,u=this.safeAspect??this.camera.aspect,d=(s-n)/2/(Math.tan(c/2)*h),f=(t-e)/2/(Math.tan(c/2)*h*u),g=Math.max(d,f)*1.04+.8,_=new F(a,l,-.3),m=new F(a+g*Math.sin(r)*Math.cos(o),l+g*Math.sin(o),-.3+g*Math.cos(r)*Math.cos(o));return{target:_,pos:m}}animateTo(e,t=!1){if(t||this.reducedMotion()){this.camera.position.copy(e.pos),this.controls.target.copy(e.target),this.tween=null;return}this.tween={from:{pos:this.camera.position.clone(),target:this.controls.target.clone()},to:e,t:0}}homeView(e=!1){let t=this.levelBounds();this.animateTo(this.viewFor(t.x0,t.x1,t.y0,t.y1),e)}sideView(){let e=this.levelBounds();this.animateTo(this.viewFor(e.x0,e.x1,e.y0,e.y1,{azimuth:0,polar:.12}))}focusNode(e){let n=this.sim.nodes[e].place,s=Math.max(n.inY,n.outY,3.4)+n.oy;this.animateTo(this.viewFor(n.ox-.6,n.ox+n.width+.6,n.oy-.2,s+.4,{azimuth:.38,polar:.3}))}zoom(e){let t=this.camera.position.clone().sub(this.controls.target),n=ir.clamp(t.length()*e,this.controls.minDistance,this.controls.maxDistance);this.animateTo({pos:this.controls.target.clone().add(t.setLength(n)),target:this.controls.target.clone()})}ndc(e){let t=this.renderer.domElement.getBoundingClientRect();return new de((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}pickIndex(e){if(!this.machineGroup)return null;this.raycaster.setFromCamera(this.ndc(e),this.camera);let t=this.raycaster.intersectObjects(this.machineGroup.children,!0)[0];return t?t.object.userData.nodeIndex??null:null}handlePick(e){let t=this.pickIndex(e);t!=null&&this.onPick?.(t)}handleHover(e){if(e.buttons||this.dragging)return;let t=this.pickIndex(e);this.renderer.domElement.style.cursor=t!=null?"pointer":"grab",this.raycaster.setFromCamera(this.ndc(e),this.camera);let s=this.raycaster.intersectObjects([this.machineGroup,this.staticMeshes].filter(Boolean),!0)[0]?.object;for(;s&&!s.userData.drag&&!s.userData.part;)s=s.parent;if(s?.userData.drag){this.renderer.domElement.style.cursor=s.userData.drag.cursor??"grab",this.onHoverPart?.(`${s.userData.drag.hint}.`,e.clientX,e.clientY);return}let r=s?.userData.part;this.onHoverPart?.(r?Qd[r]:null,e.clientX,e.clientY)}screenPoint(e,t,n=0){let s=new F(e,t,n).project(this.camera),r=this.renderer.domElement;return{x:(s.x+1)/2*r.clientWidth,y:(1-s.y)/2*r.clientHeight,behind:s.z>1}}dragSpecAt(e){if(!this.machineGroup)return null;this.raycaster.setFromCamera(this.ndc(e),this.camera);let t=this.raycaster.intersectObjects(this.machineGroup.children,!0)[0];if(!t)return null;let n=t.object;for(;n&&!n.userData.drag;)n=n.parent;return n?{spec:n.userData.drag,node:n.userData.nodeIndex??t.object.userData.nodeIndex}:null}dragPoint(e,t){this.raycaster.setFromCamera(this.ndc(e),this.camera);let n=t.plane==="y"?new tn(new F(0,1,0),-t.y):new tn(new F(0,0,1),-t.z),s=new F;return this.raycaster.ray.intersectPlane(n,s)?s:null}dragStart(e){if(e.button!==0||!e.isPrimary)return;let t=this.dragSpecAt(e);if(!t||!this.onDragPart)return;let n=this.dragPoint(e,t.spec);!n||this.onDragPart("start",t.node,t.spec,n,n)===!1||(this.dragging={...t,start:n.clone(),pointerId:e.pointerId},this.controls.enabled=!1,this.tween=null,this.renderer.domElement.style.cursor="grabbing",e.stopPropagation())}dragMove(e){let t=this.dragging;if(!t||e.pointerId!==t.pointerId)return;let n=this.dragPoint(e,t.spec);n&&this.onDragPart("move",t.node,t.spec,n,t.start)}dragEnd(e){let t=this.dragging;!t||e.pointerId!=null&&e.pointerId!==t.pointerId||(this.dragging=null,this.controls.enabled=!0,this.renderer.domElement.style.cursor="grab",this.onDragPart("end",t.node,t.spec,null,t.start))}puff(e,t,n=16050898,s=10){this.reducedMotion()&&(s=4);for(let r=0;r<s;r++){let o=new ze(new un(.04+Math.random()*.04,8,6),new bn({color:n,transparent:!0,opacity:.9}));o.position.set(e,t,(Math.random()-.5)*.3);let a=new F((Math.random()-.5)*1.6,Math.random()*1.5,(Math.random()-.5)*1.2);this.scene.add(o),this.effects.push({m:o,v:a,life:.9,age:0,grav:2.5})}}confetti(e,t){let n=[14834763,15909997,7126883,3112885,8213160,2067069],s=this.reducedMotion()?12:70;for(let r=0;r<s;r++){let o=new ze(new Gn(.05,.08),new Hn({color:n[r%n.length],side:dn,transparent:!0}));o.position.set(e,t+.3,0);let a=new F((Math.random()-.5)*3,2+Math.random()*3,(Math.random()-.5)*2);this.scene.add(o),this.effects.push({m:o,v:a,life:2.4,age:0,grav:4,spin:Math.random()*10})}}render(e){if(this.tween){let s=this.tween;s.t=Math.min(1,s.t+e/.9);let r=1-Math.pow(1-s.t,3);this.camera.position.lerpVectors(s.from.pos,s.to.pos,r),this.controls.target.lerpVectors(s.from.target,s.to.target,r),s.t>=1&&(this.tween=null)}else if(this.follow&&this.sim&&!this.userMoved){let s=this.sim.world.cargo,r=new F(s.x,s.y+.3,-.3),o=1-Math.pow(.02,e),a=r.sub(this.controls.target).multiplyScalar(o);this.controls.target.add(a),this.camera.position.add(a)}this.controls.update();let t=this.camera.position.distanceTo(this.controls.target);this.scene.fog.near=Math.max(40,t*1.6),this.scene.fog.far=Math.max(110,t*3.5),this.distance=t;let n=this.controls.target;this.sun.position.set(n.x+6,n.y+12,n.z+9),this.sun.target.position.copy(n);for(let s=this.effects.length-1;s>=0;s--){let r=this.effects[s];r.age+=e,r.v.y-=r.grav*e,r.m.position.addScaledVector(r.v,e),r.spin&&(r.m.rotation.x+=r.spin*e,r.m.rotation.y+=r.spin*.7*e),r.m.material.opacity=Math.max(0,1-r.age/r.life),r.age>r.life&&(this.scene.remove(r.m),r.m.geometry.dispose(),r.m.material.dispose(),this.effects.splice(s,1))}this.renderer.render(this.scene,this.camera)}};var Lh=(i,e,t)=>i+(e-i)*t,ys={type:"seesaw",family:"lever",title:"Seesaw Lift",subtitle:"First-Class Lever",blurb:"A hanging effort weight pushes one end of the beam down. The other end lifts the carrier. Slide the fulcrum to trade force for distance.",width:4.3,carrierX:3.55,beamCm:300,variables:i=>[{key:"fulcrum",role:"effort",label:"Effort Arm",help:"Distance from the effort end to the fulcrum",options:lr(75,225,25),unit:"cm"}],generate(i,e){let t=e.weight,n=300,s=[];for(let r of[40,45,50,60])for(let o of lr(75,225,25)){let a=n-o,l=r*a/o;if(Math.abs(l-Math.round(l))>1e-9||l<30||l>130)continue;let c=t*a/o;s.push({effortDrop:r,effortWeight:yi(c*Lh(1.15,1.45,i.next())),targetCm:l,beamCm:n,answer:{fulcrum:o}})}return Ln(ys,e,i.shuffle(s))},numbers(i,e,t){let n=e.fulcrum,s=i.beamCm-n,r=t.weight,o=n/s;return{Le:n,Ll:s,W:r,ma:o,need:r/o,have:i.effortWeight,effortDist:i.effortDrop,rise:i.effortDrop/o}},predict(i,e,t){let n=ys.numbers(i,e,t),s=ni(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs ${et(n.need,1)} N of effort but the weight is only ${n.have} N.`,...n}:{verdict:ii(s,Jt(n.rise,i.targetCm)),code:"lift",reason:Mi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=ys.numbers(i,e,t);return{ma:{expr:`{effort|Effort Arm} \xF7 {load|Load Arm} = {effort|${n.Le} cm} \xF7 {load|${n.Ll} cm}`,value:nt(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`{load|Load} \xF7 MA = {load|${n.W} N} \xF7 ${nt(n.ma)}`,value:`{effort|${et(n.need,1)} N}`,given:`{effort|Effort weight: ${n.have} N}`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`{effort|Effort Distance} \xF7 MA = {effort|${n.effortDist} cm} \xF7 ${nt(n.ma)}`,value:`{load|${et(n.rise,1)} cm}`,given:`Doorway: ${i.targetCm} cm up`,ok:Jt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s,r={}){let o=e.fulcrum/100,a=(i.beamCm-e.fulcrum)/100,l=i.effortDrop/100,c=i.effortWeight/cr,h=t.weight/cr,u=Math.asin(Math.min(.999,l/o)),d=0,f=0,g=0;r.init?.theta!=null&&(d=Math.min(u,Math.max(0,r.init.theta)),f=d>0&&d<u?r.init.w??0:0);let _={step(p,S){g+=p;let v=S?h:0,x=c*o*o+v*a*a,R=(c*o-v*a)*cr;if(d===0&&f===0&&R<=0)return g>1.3?{lift:0,fail:si(`The ${i.effortWeight} N effort weight is not enough to lift the ${t.weight} N load with this fulcrum spot.`)}:{lift:0};let T=Math.cos(d),E=Math.sin(d),I=x*T*T+.08,M=(R*T+x*T*E*f*f)/I;if(f+=M*p,d+=f*p,d>=u){d=u;let y=f*a*Math.cos(d);return f=0,{lift:a*Math.sin(d),done:!0,impactSpeed:y}}return d<0&&(d=0,f=0),{lift:a*Math.sin(d)}},visual:()=>({theta:d,strain:d===0&&!r.hold?Math.sin(g*40)*.004:0}),state:()=>({theta:d,w:f}),initialLift:()=>a*Math.sin(d)},m=ti({ox:n,oy:s,cx:ys.carrierX,targetCm:i.targetCm,drive:_,hold:r.hold,startRunning:r.hold});return m.mech={Le:o,Ll:a,pivotX:ys.carrierX-a,pivotY:vi.floor0+.8,effortDrop:l},m}},Ms={type:"wheelbarrow",family:"lever",title:"Winch Wheelbarrow",subtitle:"Second-Class Lever",blurb:"The fulcrum is at one end and a winch pulls up the other end. The carrier is in the middle. Slide the fulcrum to change both arms.",width:4,carrierX:3.1,loadToEffort:50,variables:()=>[{key:"loadArm",role:"load",label:"Load Arm",help:"Distance from the fulcrum to the carrier",options:[25,50,75,100,150],unit:"cm"}],generate(i,e){let t=e.weight,n=50,s=[];for(let r of[90,100,120,150])for(let o of[25,50,75,100,150]){let a=r*o/(o+n);if(Math.abs(a-Math.round(a))>1e-9||a<30||a>130)continue;let l=t*o/(o+n);s.push({pull:r,winchForce:yi(l*Lh(1.12,1.3,i.next())),targetCm:a,loadToEffort:n,answer:{loadArm:o}})}return Ln(Ms,e,i.shuffle(s))},numbers(i,e,t){let n=e.loadArm,s=n+i.loadToEffort,r=t.weight,o=s/n;return{Le:s,Ll:n,W:r,ma:o,need:r/o,have:i.winchForce,effortDist:i.pull,rise:i.pull/o}},predict(i,e,t){let n=Ms.numbers(i,e,t),s=ni(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs ${et(n.need,1)} N but the winch pulls only ${n.have} N.`,...n}:{verdict:ii(s,Jt(n.rise,i.targetCm)),code:"lift",reason:Mi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=Ms.numbers(i,e,t);return{ma:{expr:`{effort|Effort Arm} \xF7 {load|Load Arm} = {effort|${n.Le} cm} \xF7 {load|${n.Ll} cm}`,value:nt(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`{load|Load} \xF7 MA = {load|${n.W} N} \xF7 ${nt(n.ma)}`,value:`{effort|${et(n.need,1)} N}`,given:`{effort|Winch strength: ${n.have} N}`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`{effort|Effort Distance} \xF7 MA = {effort|${n.effortDist} cm} \xF7 ${nt(n.ma)}`,value:`{load|${et(n.rise,1)} cm}`,given:`Doorway: ${i.targetCm} cm up`,ok:Jt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s){let r=e.loadArm/100,o=(e.loadArm+i.loadToEffort)/100,a=i.pull/100,l=0,c=0,h=i.winchForce*o>t.weight*r,u={step(f,g){if(c+=f,g&&!h)return c>1.3?{lift:0,fail:si(`The winch strains at ${i.winchForce} N but cannot lift the ${t.weight} N load from here.`)}:{lift:0};l=Math.min(a,l+.32*bi(c)*f);let _=l*r/o;return l>=a?{lift:_,done:!0}:{lift:_}},visual:()=>({theta:Math.asin(Math.min(1,l/o)),rope:l,strain:!h&&l===0?Math.sin(c*40)*.004:0})},d=ti({ox:n,oy:s,cx:Ms.carrierX,targetCm:i.targetCm,drive:u});return d.mech={Le:o,Ll:r,pivotX:Ms.carrierX-r,pivotY:vi.floor0+.55,pull:a},d}},bs={type:"flipper",family:"lever",title:"Piston Flipper",subtitle:"Third-Class Lever",blurb:"A piston pushes up between the fulcrum and the carrier. It moves a short distance with a big force, and the carrier moves far.",width:3.6,carrierX:2.9,loadArm:200,variables:()=>[{key:"effortArm",role:"effort",label:"Effort Arm",help:"Distance from the fulcrum to the piston",options:[40,50,80,100],unit:"cm"}],generate(i,e){let t=e.weight,n=200,s=[];for(let r of[15,20,24,30])for(let o of[40,50,80,100]){let a=r*n/o;if(Math.abs(a-Math.round(a))>1e-9||a<30||a>130)continue;let l=t*n/o;s.push({stroke:r,pistonForce:yi(l*Lh(1.12,1.3,i.next())),targetCm:a,loadArm:n,answer:{effortArm:o}})}return Ln(bs,e,i.shuffle(s))},numbers(i,e,t){let n=e.effortArm,s=i.loadArm,r=t.weight,o=n/s;return{Le:n,Ll:s,W:r,ma:o,need:r/o,have:i.pistonForce,effortDist:i.stroke,rise:i.stroke/o}},predict(i,e,t){let n=bs.numbers(i,e,t),s=ni(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs ${et(n.need,1)} N but the piston pushes only ${n.have} N.`,...n}:{verdict:ii(s,Jt(n.rise,i.targetCm)),code:"lift",reason:Mi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=bs.numbers(i,e,t);return{ma:{expr:`{effort|Effort Arm} \xF7 {load|Load Arm} = {effort|${n.Le} cm} \xF7 {load|${n.Ll} cm}`,value:nt(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`{load|Load} \xF7 MA = {load|${n.W} N} \xF7 ${nt(n.ma)}`,value:`{effort|${et(n.need,1)} N}`,given:`{effort|Piston strength: ${n.have} N}`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`{effort|Effort Distance} \xF7 MA = {effort|${n.effortDist} cm} \xF7 ${nt(n.ma)}`,value:`{load|${et(n.rise,1)} cm}`,given:`Doorway: ${i.targetCm} cm up`,ok:Jt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s){let r=e.effortArm/100,o=i.loadArm/100,a=i.stroke/100,l=0,c=0,h=i.pistonForce*r>t.weight*o,u={step(f,g){if(c+=f,g&&!h)return c>1.3?{lift:0,fail:si(`The ${i.pistonForce} N piston is too weak to lift the ${t.weight} N load from this spot.`)}:{lift:0};l=Math.min(a,l+.16*bi(c)*f);let _=l*o/r;return l>=a?{lift:_,done:!0}:{lift:_}},visual:()=>({theta:Math.asin(Math.min(1,l/r)),piston:l,strain:!h&&l===0?Math.sin(c*40)*.004:0})},d=ti({ox:n,oy:s,cx:bs.carrierX,targetCm:i.targetCm,drive:u});return d.mech={Le:r,Ll:o,pivotX:bs.carrierX-o,pivotY:vi.floor0+.45,stroke:a},d}};var mf=(i,e,t)=>i+(e-i)*t,Fl=40;function Ol(i,e,t){return cr*(i*e-t)/(t+i*i*e)}var dr={type:"tackle",family:"pulley",title:"Block And Tackle",subtitle:"Choose The Strands",blurb:"A counterweight falls and pulls the rope. More supporting strands make the effort easier, but the carrier rises a shorter distance.",width:3.4,carrierX:2.45,variables:()=>[{key:"strands",label:"Supporting Strands",help:"Rope strands that hold up the moving pulley block",options:[1,2,3,4,5,6],unit:""}],generate(i,e){let t=e.weight,n=[];for(let s of[120,150,180,240])for(let r of[2,3,4,5,6]){let o=s/r;Math.abs(o-Math.round(o))>1e-9||o<30||o>130||n.push({effortDrop:s,effortWeight:yi(t/r*mf(1.2,1.45,i.next())),targetCm:o,answer:{strands:r}})}return Ln(dr,e,i.shuffle(n))},numbers(i,e,t){let n=e.strands,s=t.weight;return{ma:n,W:s,need:s/n,have:i.effortWeight,effortDist:i.effortDrop,rise:i.effortDrop/n}},predict(i,e,t){let n=dr.numbers(i,e,t),s=ni(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs more than ${et(n.need,1)} N but the counterweight is ${n.have} N.`,...n}:{verdict:ii(s,Jt(n.rise,i.targetCm)),code:"lift",reason:Mi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=dr.numbers(i,e,t);return{ma:{expr:"Number of supporting strands",value:String(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`{load|Load} \xF7 MA = {load|${n.W} N} \xF7 ${n.ma}`,value:`{effort|${et(n.need,1)} N}`,given:`{effort|Counterweight: ${n.have} N}`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`{effort|Effort Distance} \xF7 MA = {effort|${n.effortDist} cm} \xF7 ${n.ma}`,value:`{load|${et(n.rise,1)} cm}`,given:`Doorway: ${i.targetCm} cm up`,ok:Jt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s,r={}){let o=e.strands,a=i.effortWeight,l=t.weight,c=Math.min(i.effortDrop/100/o,(i.targetCm+Fl)/100),h=0,u=0,d=0;r.init?.x!=null&&(h=Math.min(c,Math.max(0,r.init.x)),u=h>0&&h<c?r.init.v??0:0);let f={step(_,m){d+=_;let p=Ol(o,a,m?l:0);if(h===0&&u===0&&p<=0)return d>1.3?{lift:0,fail:si(`${o} strand${o>1?"s":""} \xD7 ${a} N = ${o*a} N of lifting force, which is not more than the ${l} N load.`)}:{lift:0};if(u+=p*_,h+=u*_,h<0&&(h=0,u=0),h>=c){h=c;let S=u;return u=0,{lift:h,done:!0,impactSpeed:S}}return{lift:h}},visual:()=>({weightDrop:h*o,strands:o}),state:()=>({x:h,v:u}),initialLift:()=>h},g=ti({ox:n,oy:s,cx:dr.carrierX,targetCm:i.targetCm,drive:f,hold:r.hold,startRunning:r.hold});return g.mech={strands:o,effortDrop:i.effortDrop/100,maxRise:(i.targetCm+Fl)/100},g}},fr=1;function Av(i,e,t,n){return Math.sqrt(Math.max(0,2*Ol(i,e,t)*n))}function Rv(i,e,t,n){let s=Ol(i,e,t);return s<=0?0:Math.min(n,fr*fr/(2*s))}var pr={type:"elevator",family:"pulley",title:"Sandbag Elevator",subtitle:"Choose The Effort Force",blurb:"Fill the bucket with sandbags: enough to lift the load, but not so much that the car speeds past 1 m/s and trips the safety brake.",width:3.4,carrierX:2.45,variables:()=>[{key:"bags",role:"effort",label:"Sandbags In The Bucket",help:"Each sandbag adds weight to the effort bucket",options:lr(0,12),unit:""}],generate(i,e){let t=e.weight,n=[],s=t<=12?[.5,1,2]:t<=24?[1,2,3,4]:[2,4,5,6,8];for(let r of[2,3,4])for(let o of[60,70,80,90,100])for(let a of s)for(let l of[1,2,3,4,5].filter(c=>c<t/r*.5)){let c=t/r,h=Math.floor((c-l)/a)+1;h<2||h>10||n.push({strands:r,targetCm:o,bagWeight:a,bucketWeight:l})}return Ln(pr,e,i.shuffle(n))},numbers(i,e,t){let n=i.strands,s=t.weight,r=i.bucketWeight+e.bags*i.bagWeight,o=i.targetCm/100;return{ma:n,W:s,E:r,need:s/n,have:r,topSpeed:Av(n,r,s,o),stopCm:Rv(n,r,s,o)*100,effortDist:n*i.targetCm,rise:i.targetCm}},predict(i,e,t){let n=pr.numbers(i,e,t),s=ni(n.E,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`${n.E} N is not more than the ${et(n.need,1)} N needed.`,...n}:n.topSpeed>fr?{verdict:ii(s,Jt(n.stopCm,i.targetCm)),code:"governor",reason:`${n.E} N is so much more than the ${et(n.need,1)} N needed that the car passes 1 m/s and the safety brake stops it at ${et(n.stopCm,1)} cm.`,...n}:{verdict:s,code:"lift",reason:`${n.E} N is a little more than the ${et(n.need,1)} N needed.`,...n}},explain(i,e,t){let n=pr.numbers(i,e,t);return{ma:{expr:"Number of supporting strands",value:String(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`{load|Load} \xF7 MA = {load|${n.W} N} \xF7 ${n.ma}`,value:`more than {effort|${et(n.need,1)} N}`,given:`{effort|Bucket ${i.bucketWeight} N + ${e.bags} \xD7 ${i.bagWeight} N = ${et(n.E,1)} N}`,ok:n.E>n.need},{term:"effort-distance",label:"Top Speed",expr:"Safety brake trips above 1 m/s",value:`${et(n.topSpeed,2)} m/s`,given:n.E>n.need?n.topSpeed>fr?"Too fast: lighten the bucket":"Safe speed":"Not moving",ok:n.E>n.need&&n.topSpeed<=fr},{term:"effort-distance",label:"Effort Distance",expr:`{load|Load Distance} \xD7 MA = {load|${i.targetCm} cm} \xD7 ${n.ma}`,value:`{effort|${n.effortDist} cm}`,given:"The bucket falls this far"}]}},build(i,e,t,n,s,r={}){let o=i.strands,a=i.bucketWeight+e.bags*i.bagWeight,l=t.weight,c=i.targetCm/100,h=0,u=0,d=0,f=!1;r.init?.x!=null&&(h=Math.min(c,Math.max(0,r.init.x)),u=h>0&&h<c?r.init.v??0:0);let g={step(p,S){if(d+=p,f&&r.hold)return{lift:h,done:!0};let v=Ol(o,a,S?l:0);if(h===0&&u===0&&v<=0)return d>1.3?{lift:0,fail:si(`${o} strands \xD7 ${et(a,1)} N = ${et(o*a,1)} N of lifting force, which is not more than the ${l} N load.`)}:{lift:0};if(u+=v*p,h+=u*p,h<0&&(h=0,u=0),u>fr&&h<c){f=!0;let x=u;return u=0,{lift:h,done:!0,impactSpeed:x}}if(h>=c){h=c;let x=u;return u=0,{lift:h,done:!0,impactSpeed:x}}return{lift:h}},visual:()=>({weightDrop:h*o,strands:o,bags:e.bags,speed:u,tripped:f}),state:()=>({x:h,v:u}),initialLift:()=>h},_=ti({ox:n,oy:s,cx:pr.carrierX,targetCm:i.targetCm,drive:g,hold:r.hold,startRunning:r.hold});_.mech={strands:o,bags:e.bags};let m=_.missReason;return _.missReason=()=>f?{code:"governor",text:`Too much effort! The car went faster than 1 m/s, so the safety brake grabbed it ${Math.round((c-h)*100)} cm below the doorway.`}:m(),_}},mr={type:"hoist",family:"pulley",title:"Motor Hoist",subtitle:"Strands And Rope Length",blurb:"A winch motor has a limited pull. Pick enough strands for the motor to lift the load, then reel in just enough rope.",width:3.4,carrierX:2.45,variables:()=>[{key:"strands",label:"Supporting Strands",help:"Rope strands that hold up the moving pulley block",options:[1,2,3,4,5,6],unit:""},{key:"rope",role:"effort",label:"Rope Reeled In",help:"How much rope the winch pulls in (the effort distance)",options:lr(20,400,10),unit:"cm"}],generate(i,e){let t=e.weight,n=[];for(let s of[2,3,4])for(let r of[40,50,60,70,80,90]){let o=yi(t/(s-mf(.25,.45,i.next())));(s-1)*o>=t*.97||s*o<t*1.06||s*r>400||n.push({motorForce:o,targetCm:r,answer:{strands:s,rope:s*r}})}return Ln(mr,e,i.shuffle(n),{allowEdges:!0})},numbers(i,e,t){let n=e.strands,s=t.weight;return{ma:n,W:s,need:s/n,have:i.motorForce,effortDist:e.rope,rise:e.rope/n}},predict(i,e,t){let n=mr.numbers(i,e,t),s=ni(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs ${et(n.need,1)} N but the motor pulls only ${n.have} N.`,...n}:{verdict:ii(s,Jt(n.rise,i.targetCm)),code:"lift",reason:Mi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=mr.numbers(i,e,t);return{ma:{expr:"Number of supporting strands",value:String(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`{load|Load} \xF7 MA = {load|${n.W} N} \xF7 ${n.ma}`,value:`{effort|${et(n.need,1)} N}`,given:`{effort|Motor strength: ${n.have} N}`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`{effort|Effort Distance} \xF7 MA = {effort|${n.effortDist} cm} \xF7 ${n.ma}`,value:`{load|${et(n.rise,1)} cm}`,given:`Doorway: ${i.targetCm} cm up`,ok:Jt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s){let r=e.strands,o=Math.min(e.rope/100,r*(i.targetCm+Fl)/100),a=i.motorForce*r>t.weight,l=0,c=0,h={step(d,f){return c+=d,f&&!a?c>1.3?{lift:0,fail:si(`The ${i.motorForce} N motor stalls: ${r} strand${r>1?"s":""} only share the ${t.weight} N load ${r} way${r>1?"s":""}.`)}:{lift:0}:(l=Math.min(o,l+.55*bi(c)*d),l>=o?{lift:l/r,done:!0}:{lift:l/r})},visual:()=>({reeled:l,strands:r,strain:a?0:Math.sin(c*40)*.004})},u=ti({ox:n,oy:s,cx:mr.carrierX,targetCm:i.targetCm,drive:h});return u.mech={strands:r,maxRise:(i.targetCm+Fl)/100},u}};var Lt={seesaw:ys,wheelbarrow:Ms,flipper:bs,tackle:dr,elevator:pr,hoist:mr,rack:af,rack2:lf,holes:Ll,wheel:go},gf=["seesaw","wheelbarrow","flipper","tackle","elevator","hoist","rack","rack2","holes","wheel"],Dh={lever:{title:"Lever",color:"#714896"},pulley:{title:"Pulley",color:"#176b61"},gear:{title:"Gear",color:"#b06a10"}};var Pv=1.1,xf=.17;function Nh(i,e,t){let n=zt[t],s=i.nodes.map((m,p)=>{let S=Lt[m],v=e[p].answer??Object.fromEntries(S.variables(e[p]).map(R=>[R.key,R.options[0]])),x=S.build(e[p],v,n,0,0);return{inX:x.input.x,inY:x.input.y,outX:x.output.x,outY:x.output.y,width:Math.max(S.width,x.output.x)}}),r=[],o={x:0,y:0},a=-1/0;s.forEach((m,p)=>{let S,v;if(p===0)S=0,v=0;else{S=Math.max(o.x+Pv-m.inX,a+.35);let x=S+m.inX-o.x;v=o.y-Math.max(.14,x*xf)-m.inY}r.push({ox:S,oy:v,...m}),o={x:S+m.outX,y:v+m.outY},a=S+m.width});let l={x:o.x+1.3,y:o.y-1.3*xf},h=-Math.min(...r.map(m=>m.oy),l.y-.12);for(let m of r)m.oy+=h;l.y+=h;let u=r[0],d=u.ox-1.1,f=u.ox+u.inX-d,g={x:d,y:u.oy+u.inY+Math.max(.3,f*.16)},_=l.x+1.4;return{nodes:r,goal:l,start:g,left:g.x-.6,right:_,top:Math.max(...r.map(m=>m.oy+3.6),g.y+1)}}var kl=class{constructor({level:e,cargoId:t,configs:n,settings:s,mode:r="run",testIndex:o=0,nodeOptions:a=null,layout:l=null}){this.level=e,this.cargoId=t,this.cargo=zt[t],this.configs=n,this.settings=s,this.mode=r,this.testIndex=o,this.layout=l??Nh(e,n,t),this.world=new Il,this.statics=[],this.nodes=e.nodes.map((d,f)=>{let g=this.layout.nodes[f],_=Lt[d].build(n[f],s[f],this.cargo,g.ox,g.oy,a?.[f]??{});return _.type=d,_.index=f,_.place=g,this.world.add(..._.colliders),_}),this.buildTrack();let c=this.cargo.weight/9.8,h=r==="test"?this.nodes[o].spawn:{x:this.layout.start.x+.25,y:this.layout.start.y+.12+.01};this.world.cargo=sf({x:h.x,y:h.y,r:.12,mass:c});let u=r==="test"?this.nodes[o]:null;u?.hold&&u.visual?.carrierY!=null&&(this.world.cargo.y=u.visual.carrierY+.12+.002),this.status="ready",this.result=null,this.events=[],this.time=0,this.acc=0,this.still=0,this.after=0,this.activeNode=r==="test"?o:-1,this.world.onContact=(d,f)=>{f>1.2&&this.events.push({type:"impact",speed:f,tag:d.tag,x:this.world.cargo.x,y:this.world.cargo.y})}}addStatic(e,t,n,s,r={}){let o=pn(e,t,n,s,{thick:.03,friction:.7,...r});return this.world.add(o),this.statics.push(o),o}buildTrack(){let e=this.layout,t=this.nodes[0];this.addStatic(e.start.x-.1,e.start.y-.03,t.input.x,t.input.y-.03,{style:"ramp"}),this.addStatic(e.start.x-.08,e.start.y,e.start.x-.08,e.start.y+.35,{thick:.025,style:"post"}),this.startGate=this.addStatic(e.start.x+.42,e.start.y,e.start.x+.42,e.start.y+.32,{thick:.025,style:"gate"});for(let r=1;r<this.nodes.length;r++){let o=this.nodes[r-1].output,a=this.nodes[r].input;this.addStatic(o.x,o.y-.03,a.x,a.y-.03,{style:"ramp"})}let n=this.nodes[this.nodes.length-1].output,s=e.goal;this.addStatic(n.x,n.y-.03,s.x,s.y-.03,{style:"ramp"}),this.addStatic(s.x,s.y-.03,s.x+.9,s.y-.03+.06,{style:"goal",friction:.9}),this.addStatic(s.x+.9,s.y,s.x+.95,s.y+.45,{style:"goal",restitution:.05}),this.goalZone={x0:s.x,x1:s.x+.95,y0:s.y-.05,y1:s.y+.6},this.addStatic(e.left-5,-.03,e.right+5,-.03,{tag:"ground",style:"hidden",restitution:.4});for(let r of this.nodes)r.place.oy>.05&&this.addStatic(r.place.ox-.05,r.place.oy-.03,r.place.ox+r.place.width,r.place.oy-.03,{tag:"ground",style:"hidden",restitution:.4})}start(){this.status==="ready"&&(this.status="running",this.startGate.enabled=!1,this.events.push({type:"start"}),this.mode==="test"&&(this.nodes[this.testIndex].arm(),this.events.push({type:"arm",node:this.testIndex})))}nodeAt(e){let t=this.activeNode;for(let n of this.nodes)e>=n.place.ox-.3&&e<=n.place.ox+n.place.width&&(t=n.index);return t}fail(e,t){if(this.status!=="running")return;this.status="failing";let n=t??this.nodeAt(this.world.cargo.x),s=this.nodes[n];this.result={status:"fail",nodeIndex:n,type:s?.type,code:e.code,text:e.text,time:this.time,measured:s?.measured?.()},this.events.push({type:"fail",...this.result})}succeed(){if(this.status!=="running")return;this.status="succeeding";let e=this.mode==="test"?this.nodes[this.testIndex]:null;this.result={status:"success",nodeIndex:this.mode==="test"?this.testIndex:null,type:e?.type,time:this.time,measured:e?.measured?.()},this.events.push({type:"success",...this.result})}advance(e){for(this.acc+=Math.min(e,.1);this.acc>=_i;)this.acc-=_i,this.substep(_i)}substep(e){let t=this.world.cargo;if(this.status==="ready"){for(let n of this.nodes)n.update(0,t);return}if(this.status!=="done"){this.time+=e;for(let n of this.nodes)this.status==="running"&&(this.mode==="run"||n.index===this.testIndex)&&n.phase==="idle"&&n.readyToArm(t,e)&&(n.arm(),this.activeNode=n.index,this.events.push({type:"arm",node:n.index})),n.update(e,t),n.phase!==n.lastPhase&&(n.lastPhase!==void 0&&this.events.push({type:"phase",node:n.index,phase:n.phase}),n.lastPhase=n.phase);if(this.world.step(e),this.status==="running"){for(let s of this.world.contacts)if(s.collider.tag==="ground"){let r=this.nodeAt(t.x),a=this.nodes[r]?.missReason?.()??{code:"fell",text:"The cargo fell off the track."};this.fail({code:a.code==="stall"?"fell":a.code,text:`${a.text}`},r);break}for(let s of this.nodes)s.failed&&this.status==="running"&&this.fail(s.failed,s.index);if((t.y<-2||t.x<this.layout.left-4||t.x>this.layout.right+4)&&this.fail({code:"flew",text:"The cargo flew right off the contraption!"}),this.mode==="test"&&this.nodes[this.testIndex].passed&&this.succeed(),this.mode==="run"){let s=this.goalZone;t.x>s.x0&&t.x<s.x1&&t.y>s.y0&&t.y<s.y1&&Math.hypot(t.vx,t.vy)<.25&&this.succeed()}let n=this.nodes.some(s=>s.busy?.());if(this.still=!n&&Math.hypot(t.vx,t.vy)<.03?this.still+e:0,this.still>2.5&&this.status==="running"){let s=this.nodeAt(t.x),r=this.nodes[s],o=r&&r.phase!=="idle"?r.missReason():{code:"stuck",text:"The cargo stopped rolling before it reached the next machine."};this.fail(o,s)}this.time>(this.mode==="test"?25:180)&&this.fail({code:"timeout",text:"The machine took too long."})}else(this.status==="failing"||this.status==="succeeding")&&(this.after+=e,this.after>(this.status==="failing"?2.2:.8)&&(this.status="done",this.events.push({type:"done",result:this.result})))}}previewStep(e){for(this.acc+=Math.min(e,.1);this.acc>=_i;){this.acc-=_i;for(let t of this.nodes)t.update(_i,this.world.cargo);this.world.step(_i)}}runToEnd(e=200){for(this.start();this.status!=="done"&&this.time<e;)this.substep(_i);return this.result}};var _o={tutorial:{id:"tutorial",mode:"learn",title:"Getting Started",subtitle:"Tutorial",blurb:"Meet one lever, one pulley, and one gear machine. The coach walks you through each one.",nodes:["seesaw","tackle","rack"]},level1:{id:"level1",mode:"challenge",title:"The Barnyard Express",subtitle:"Level 1",blurb:"Four machines: a lever, a pulley, and two gear puzzles.",nodes:["seesaw","holes","tackle","wheel"]},level2:{id:"level2",mode:"challenge",title:"The Clocktower Climb",subtitle:"Level 2",blurb:"Six machines. Meet second- and third-class levers, a motor hoist, and rack-and-pinion gears.",nodes:["flipper","holes","rack","wheel","wheelbarrow","hoist"]},level3:{id:"level3",mode:"challenge",title:"The Grand Contraption",subtitle:"Level 3",blurb:"Thirteen machines in one long chain reaction. Every kind of lever, pulley, and gear puzzle.",nodes:["seesaw","holes","elevator","wheel","flipper","rack2","holes","hoist","wheel","wheelbarrow","tackle","holes","rack"]}},gr=["level1","level2","level3"];function Iv(i){let e=Lt[i];return{id:`free-${i}`,mode:"free",title:e.title,subtitle:"Free Play",blurb:e.blurb,nodes:[i]}}function _f(i){if(_o[i])return _o[i];if(i.startsWith("free-"))return Iv(i.slice(5));throw new Error(`Unknown level ${i}`)}function vf(i,e,t,n=0){let s=zt[e];return i.nodes.map((r,o)=>{let a=ef(tf(`${t}|${i.id}|${e}|${o}|${r}|${n}`));return Lt[r].generate(a,s)})}function yf(i,e,t){let n=zt[e];return i.nodes.map((s,r)=>rf(Lt[s],t[r],n))}var Lv=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),vo=i=>new TextEncoder().encode(i);function xr(i){let e=typeof i=="string"?vo(i):i,t=e.length,n=t+9+63>>6<<6,s=new Uint8Array(n);s.set(e),s[t]=128;let r=new DataView(s.buffer);r.setUint32(n-4,t*8>>>0),r.setUint32(n-8,Math.floor(t/536870912));let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),a=new Uint32Array(64);for(let h=0;h<n;h+=64){for(let v=0;v<16;v++)a[v]=r.getUint32(h+v*4);for(let v=16;v<64;v++){let x=a[v-15],R=a[v-2],T=(x>>>7|x<<25)^(x>>>18|x<<14)^x>>>3,E=(R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10;a[v]=a[v-16]+T+a[v-7]+E>>>0}let[u,d,f,g,_,m,p,S]=o;for(let v=0;v<64;v++){let x=(_>>>6|_<<26)^(_>>>11|_<<21)^(_>>>25|_<<7),R=S+x+(_&m^~_&p)+Lv[v]+a[v]>>>0,E=((u>>>2|u<<30)^(u>>>13|u<<19)^(u>>>22|u<<10))+(u&d^u&f^d&f)>>>0;S=p,p=m,m=_,_=g+R>>>0,g=f,f=d,d=u,u=R+E>>>0}o[0]+=u,o[1]+=d,o[2]+=f,o[3]+=g,o[4]+=_,o[5]+=m,o[6]+=p,o[7]+=S}let l=new Uint8Array(32),c=new DataView(l.buffer);for(let h=0;h<8;h++)c.setUint32(h*4,o[h]);return l}var Mf=i=>Array.from(i,e=>e.toString(16).padStart(2,"0")).join(""),bf=i=>Mf(xr(i));function Sf(i,e){let t=typeof i=="string"?vo(i):i;t.length>64&&(t=xr(t));let n=new Uint8Array(64);n.set(t);let s=typeof e=="string"?vo(e):e,r=new Uint8Array(64+s.length),o=new Uint8Array(96);for(let a=0;a<64;a++)r[a]=n[a]^54,o[a]=n[a]^92;return r.set(s,64),o.set(xr(r),64),Mf(xr(o))}var Ef=["gr3at","Contr4ption","\xB7NCHS\xB7","pltw","gears&levers"].join("~"),Tf=".gclog",Dv="-----BEGIN CONTRAPTION LOG-----",Nv="-----END CONTRAPTION LOG-----",wf="ABCDEFGHJKMNPQRSTUVWXYZ23456789";function Af(i){let e=i??crypto.getRandomValues(new Uint8Array(12)),t="";for(let n=0;n<12;n++)t+=wf[e[n]%wf.length],n%4===3&&n<11&&(t+="-");return`GC-${t}`}function Uh(i,e){let{h:t,...n}=e;return bf(`${i}|${JSON.stringify(n)}`).slice(0,20)}function Uv(i,e){let t=new Uint8Array(e.length);for(let n=0;n*32<e.length;n++){let s=xr(`${Ef}|${i}|${n}`);for(let r=0;r<32&&n*32+r<e.length;r++)t[n*32+r]=e[n*32+r]^s[r]}return t}var Fv=i=>{let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)};async function Ov(i,e){let t=new Response(new Blob([e]).stream().pipeThrough(i));return new Uint8Array(await t.arrayBuffer())}var kv=i=>typeof CompressionStream=="function"?Ov(new CompressionStream("deflate-raw"),i):Promise.resolve(i);async function Rf(i){let e=vo(JSON.stringify(i)),t=typeof CompressionStream=="function",n=Uv(i.id,await kv(e)),s=`${t?"z":"r"}${Fv(n)}`,r=Sf(Ef,`${i.id}.${s}`),o=s.match(/.{1,76}/g)??[],a=new Date(i.savedAt).toLocaleString();return["THE GREAT CONTRAPTION \xB7 STUDENT LOG",`Session: ${i.id}`,`Saved: ${a}`,"Turn this file in on Google Classroom. Do not edit it: the Log Reader checks every character.","",Dv,...o,`=${r}`,Nv,""].join(`
`)}var Cf="great-contraption/session/v1",Pf=25e3,Bl=class{constructor(e=globalThis.localStorage,t=null){this.storage=e;let n=null;try{n=JSON.parse(e?.getItem(Cf)??"null")}catch{n=null}if(!n||!n.id)n={id:Af(),createdAt:new Date().toISOString(),events:[],progress:{},saved:{}},this.data=n,this.log("session-start",{build:t?.fullId??null,userAgent:globalThis.navigator?.userAgent??"node"});else{delete n.name,delete n.period;let s=n.events??[];if(s.some(r=>r.type==="student-name"&&("name"in r||"period"in r))){let r=n.id;for(let o of s)o.type==="student-name"&&(delete o.name,delete o.period),o.h=Uh(r,o),r=o.h}this.data=n,this.log("session-resume",{build:t?.fullId??null})}this.save()}get id(){return this.data.id}get seed(){return this.data.id}log(e,t={}){let n=this.data.events,s=n.length?n[n.length-1].h:this.data.id,r=Date.parse(this.data.createdAt),o=Date.now(),a={n:n.length+1,at:new Date(o).toISOString(),ms:o-r,type:e,...t};return a.h=Uh(s,a),n.push(a),n.length>Pf&&n.splice(1,n.length-Pf),this.dirty=!0,a}progressKey(e,t){return`${e}/${t}`}markComplete(e,t){this.data.progress[this.progressKey(e,t)]={at:new Date().toISOString()},this.save()}isComplete(e,t){return!!this.data.progress[this.progressKey(e,t)]}anyComplete(e){return Object.keys(this.data.progress).some(t=>t.startsWith(`${e}/`))}saveSettings(e,t,n,s){this.data.saved[`${e}/${t}/${n}`]=s,this.save()}loadSettings(e,t,n){return this.data.saved[`${e}/${t}/${n}`]??null}save(){try{this.storage?.setItem(Cf,JSON.stringify(this.data)),this.dirty=!1}catch{}}async exportFile(e){this.log("log-download",{events:this.data.events.length+1}),this.save();let t={format:"great-contraption-log",version:1,id:this.data.id,createdAt:this.data.createdAt,savedAt:new Date().toISOString(),build:e??null,progress:this.data.progress,events:this.data.events};return{text:await Rf(t),filename:`GreatContraption_${this.data.id}${Tf}`}}};var Fh={"simple-machine":{term:"Simple Machine",def:"A basic device that changes the size or direction of a force. Levers, pulleys, and gears (wheels and axles) are simple machines.",group:"Big Ideas"},"mechanical-advantage":{term:"Mechanical Advantage (MA)",def:"How many times a machine multiplies your force. MA = [[load-force|load force]] \xF7 [[effort-force|effort force]]. An MA of 3 means you push with \u2153 of the force, but you must move 3 times as far.",group:"Big Ideas"},"ideal-mechanical-advantage":{term:"Ideal Mechanical Advantage (IMA)",def:"The mechanical advantage of a perfect machine with no friction. For a lever, IMA = [[effort-arm|effort arm]] \xF7 [[load-arm|load arm]]. This game uses ideal machines.",group:"Big Ideas"},work:{term:"Work",def:"Force \xD7 distance. A machine cannot create work. If it lowers the force you need, you pay for it by moving a longer distance: [[effort-force|effort force]] \xD7 [[effort-distance|effort distance]] = [[load-force|load force]] \xD7 [[load-distance|load distance]].",group:"Big Ideas"},"trade-off":{term:"Force\u2013Distance Trade-Off",def:"Every simple machine trades force for distance. Less force means more distance. More force means less distance.",group:"Big Ideas"},"effort-force":{term:"Effort Force",def:"The push or pull you put into a machine. In this game it comes from a weight, a winch, a piston, or a motor. Measured in [[newton|newtons]].",group:"Forces And Distances"},"load-force":{term:"Load Force",def:"The weight the machine has to move: here, your passenger. Also called the resistance force. Measured in [[newton|newtons]].",group:"Forces And Distances"},"effort-distance":{term:"Effort Distance",def:"How far the [[effort-force|effort]] moves while the machine works. For a lever it depends on the [[effort-arm|effort arm]].",group:"Forces And Distances"},"load-distance":{term:"Load Distance",def:"How far the load moves. Load distance = [[effort-distance|effort distance]] \xF7 [[mechanical-advantage|MA]].",group:"Forces And Distances"},newton:{term:"Newton (N)",def:"The metric unit of force. An apple weighs about 1 N. The game rounds weights to friendly numbers.",group:"Forces And Distances"},weight:{term:"Weight",def:"The pull of gravity on an object, measured in [[newton|newtons]]. Pip weighs 12 N, Henrietta 24 N, and Cria 96 N in this game.",group:"Forces And Distances"},centimeter:{term:"Centimeter (cm)",def:"One hundredth of a meter. The yellow rulers on each lift are marked every centimeter, with numbers every 10 cm.",group:"Forces And Distances"},lever:{term:"Lever",def:"A rigid bar that turns around a [[fulcrum|fulcrum]]. Where you put the fulcrum, effort, and load decides the [[lever-class|class]].",group:"Levers"},fulcrum:{term:"Fulcrum",def:"The fixed point a [[lever|lever]] turns around (the pivot).",group:"Levers"},"effort-arm":{term:"Effort Arm",def:"The distance from the [[fulcrum|fulcrum]] to where the [[effort-force|effort]] pushes or pulls.",group:"Levers"},"load-arm":{term:"Load Arm",def:"The distance from the [[fulcrum|fulcrum]] to the load. Also called the resistance arm.",group:"Levers"},"lever-class":{term:"Lever Classes",def:"Levers are sorted by what is in the middle. [[first-class|First class]]: fulcrum in the middle. [[second-class|Second class]]: load in the middle. [[third-class|Third class]]: effort in the middle.",group:"Levers"},"first-class":{term:"First-Class Lever",def:"The [[fulcrum|fulcrum]] is between the effort and the load, like a seesaw. The effort and load move in opposite directions.",group:"Levers"},"second-class":{term:"Second-Class Lever",def:"The load is between the [[fulcrum|fulcrum]] and the effort, like a wheelbarrow. MA is always more than 1.",group:"Levers"},"third-class":{term:"Third-Class Lever",def:"The effort is between the [[fulcrum|fulcrum]] and the load, like a broom or your forearm. MA is less than 1: you need more force, but the load moves farther and faster.",group:"Levers"},pulley:{term:"Pulley",def:"A wheel with a groove for a rope. Pulleys can change the direction of a force, and groups of pulleys can multiply it.",group:"Pulleys"},"fixed-pulley":{term:"Fixed Pulley",def:"A [[pulley|pulley]] attached to something that does not move. It only changes the direction of the pull (MA = 1).",group:"Pulleys"},"movable-pulley":{term:"Movable Pulley",def:"A [[pulley|pulley]] that rides up and down with the load. It adds [[supporting-strand|supporting strands]].",group:"Pulleys"},"block-and-tackle":{term:"Block And Tackle",def:"A set of [[fixed-pulley|fixed]] and [[movable-pulley|movable pulleys]] with one rope. Its MA equals the number of [[supporting-strand|supporting strands]].",group:"Pulleys"},"supporting-strand":{term:"Supporting Strand",def:"A section of rope that holds up the moving pulley block. Each one carries an equal share of the load, so MA = number of supporting strands. The strands are numbered in the game.",group:"Pulleys"},counterweight:{term:"Counterweight",def:"A weight hung on the other side of a rope or lever to provide the [[effort-force|effort force]].",group:"Pulleys"},gear:{term:"Gear",def:"A wheel with teeth. When two gears mesh, turning one turns the other the opposite way.",group:"Gears"},"driver-gear":{term:"Driver Gear",def:"The [[gear|gear]] that gets turned by the motor or crank. It drives the other gear.",group:"Gears"},"driven-gear":{term:"Driven Gear",def:"The [[gear|gear]] that is turned by the [[driver-gear|driver gear]]. Driven turns = driver turns \xF7 [[gear-ratio|gear ratio]].",group:"Gears"},"gear-ratio":{term:"Gear Ratio (GR)",def:"GR = [[driven-gear|driven]] teeth \xF7 [[driver-gear|driver]] teeth. A ratio of 2:1 means the driver turns twice for every one turn of the driven gear. A bigger ratio is slower but stronger.",group:"Gears"},teeth:{term:"Teeth",def:"The bumps around a [[gear|gear]]. Meshing gears pass the same number of teeth each second, which is why tooth counts set the [[gear-ratio|gear ratio]].",group:"Gears"},"compound-gear-train":{term:"Compound Gear Train",def:"Two or more gear pairs where two gears share one shaft. Multiply the [[gear-ratio|gear ratios]] of each pair to get the total ratio.",group:"Gears"},"rack-and-pinion":{term:"Rack And Pinion",def:"A small round gear (the pinion) meshed with a straight toothed bar (the rack). It turns [[rotary-motion|rotary motion]] into [[linear-motion|linear motion]].",group:"Gears"},"rotary-motion":{term:"Rotary Motion",def:"Motion in a circle, like a spinning wheel or gear.",group:"Gears"},"linear-motion":{term:"Linear Motion",def:"Motion in a straight line, like a rack sliding up.",group:"Gears"},torque:{term:"Torque",def:"A turning force. A bigger [[gear-ratio|gear ratio]] gives the driven gear more torque but fewer turns.",group:"Gears"},turn:{term:"Turn (Revolution)",def:"One full trip around a circle (360\xB0). Half a turn is 180\xB0; a quarter turn is 90\xB0.",group:"Gears"},"hand-off-parts":{term:"Hand-Off Parts",def:"The yellow-and-black striped parts that pass your passenger from one machine to the next: the [[gate|gates]], [[kicker|kickers]], and [[exit-door|exit doors]]. They are not part of the math.",group:"Machine Parts"},gate:{term:"Gate",def:"A striped wall that holds your passenger in place. The carrier gate drops into the floor when the lift stops. The start gate drops when you press Run.",group:"Machine Parts"},kicker:{term:"Kicker",def:"A striped paddle with a spring. It flips up behind your passenger, then pushes it toward the next machine at the same speed every time.",group:"Machine Parts"},"exit-door":{term:"Exit Door",def:"The striped door on the Sorting Wheel. It slides open only after the crank stops. If the pocket is not lined up with it, your passenger stays stuck.",group:"Machine Parts"},governor:{term:"Overspeed Governor",def:"A safety device on elevators. If the car goes too fast, it grabs the rail and stops the car. In this game it trips at 1 m/s.",group:"Machine Parts"},winch:{term:"Winch",def:"A drum that winds up rope, turned by a motor or crank. Its pull is the [[effort-force|effort force]].",group:"Machine Parts"},piston:{term:"Piston",def:"A rod that pushes straight out of a cylinder. Its push is the [[effort-force|effort force]] and its stroke is the [[effort-distance|effort distance]].",group:"Machine Parts"},"chain-reaction":{term:"Chain Reaction Machine",def:"A machine where each part sets off the next one, so a simple job happens in a long, silly, wonderful way.",group:"Big Ideas"}},Bv=[["Mechanical Advantage","MA = Load Force \xF7 Effort Force"],["Lever MA","MA = Effort Arm \xF7 Load Arm"],["Pulley MA","MA = Number Of Supporting Strands"],["Effort Needed","Effort Force = Load Force \xF7 MA"],["How Far The Load Moves","Load Distance = Effort Distance \xF7 MA"],["Work In = Work Out","Effort Force \xD7 Effort Distance = Load Force \xD7 Load Distance"],["Gear Ratio","GR = Driven Teeth \xF7 Driver Teeth"],["Driven Gear Turns","Driven Turns = Driver Turns \xF7 GR"],["Compound Gear Ratio","GR = GR\u2081 \xD7 GR\u2082"],["Rack And Pinion","Rack Distance = Pinion Turns \xD7 Distance Per Turn"]],Ss=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function If(i){return Ss(i).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g,(e,t,n)=>`<button type="button" class="term" data-term="${t}">${n}</button>`)}var Dt=(i,e)=>`<button type="button" class="term" data-term="${i}">${Ss(e??Fh[i]?.term??i)}</button>`,zl=class{constructor(e,{openReference:t,onOpen:n}={}){this.root=e,this.stack=[],this.openReference=t,this.onOpen=n,this.layer=document.createElement("div"),this.layer.className="term-layer",document.body.append(this.layer);let s=null;document.addEventListener("click",r=>{let o=r.target.closest?.(".term");if(o){r.preventDefault(),r.stopPropagation(),this.open(o.dataset.term,o,!0);return}r.target.closest?.(".term-card")||this.closeAll()},!0),document.addEventListener("mouseover",r=>{let o=r.target.closest?.(".term");o&&!o.closest(".term-card")&&(clearTimeout(s),s=setTimeout(()=>this.open(o.dataset.term,o,!1),350))}),document.addEventListener("mouseout",r=>{r.target.closest?.(".term")&&clearTimeout(s)}),document.addEventListener("focusin",r=>{let o=r.target.closest?.(".term");o&&r.target.matches(":focus-visible")&&this.open(o.dataset.term,o,!1)}),document.addEventListener("keydown",r=>{r.key==="Escape"&&this.stack.length&&(this.close(this.stack.length-1),r.stopPropagation())},!0)}open(e,t,n){let s=Fh[e];if(!s)return;let r=t.closest(".term-card"),o=r?Number(r.dataset.depth)+1:0;if(r?this.close(o):this.closeAll(),this.stack[o]?.dataset.term===e)return;let a=document.createElement("div");a.className="term-card",a.dataset.term=e,a.dataset.depth=o,a.setAttribute("role","dialog"),a.setAttribute("aria-label",s.term),a.innerHTML=`<button type="button" class="term-close" aria-label="Close definition">\xD7</button><h3>${Ss(s.term)}</h3><p>${If(s.def)}</p><button type="button" class="ref-link">Open In Reference \u2192</button><p class="term-note">Move between terms to read nested definitions. Esc closes one card.</p>`,a.querySelector(".term-close").addEventListener("click",()=>this.close(o)),a.querySelector(".ref-link").addEventListener("click",()=>{this.closeAll(),this.openReference?.(e)}),this.layer.append(a);let l=t.getBoundingClientRect(),h=Math.min(window.innerWidth-320-10,Math.max(10,l.left+o*24-20)),u=l.bottom+8;a.style.left=`${h}px`,a.style.top=`${u}px`;let d=a.offsetHeight;u+d>window.innerHeight-10&&(a.style.top=`${Math.max(10,l.top-d-8)}px`),this.stack[o]=a,this.onOpen?.(e)}close(e){for(;this.stack.length>e;)this.stack.pop()?.remove()}closeAll(){this.close(0)}};function Oh(i,e="",t=null){let n=e.trim().toLowerCase(),s={};for(let[a,l]of Object.entries(Fh))n&&!`${l.term} ${l.def}`.toLowerCase().includes(n)||(s[l.group]??=[]).push([a,l]);let r=Bv.filter(([a,l])=>!n||`${a} ${l}`.toLowerCase().includes(n)),o="";r.length&&(o+=`<section><h3>Formulas</h3><dl class="formulas">${r.map(([a,l])=>`<dt>${Ss(a)}</dt><dd>${Ss(l)}</dd>`).join("")}</dl></section>`);for(let[a,l]of Object.entries(s))o+=`<section><h3>${Ss(a)}</h3><dl>${l.map(([c,h])=>`<dt id="ref-${c}" class="${c===t?"focus":""}">${Ss(h.term)}</dt><dd>${If(h.def)}</dd>`).join("")}</dl></section>`;i.innerHTML=o||"<p>No matches. Try another word.</p>",t&&i.querySelector(`#ref-${t}`)?.scrollIntoView({block:"center"})}var zv="http://www.w3.org/2000/svg",st={effort:"#1f8a7d",load:"#c2771c",fulcrum:"#7d52a8",ink:"#163b39",gearA:"#d49a2a",gearB:"#2f7fb5",gearC:"#e0b44c",gearD:"#5b9bd0",rope:"#8b6a3e",beam:"#c9d3d1",good:"#2f8a3e",bad:"#c8432f"},Si=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),wn=i=>Math.round(i*10)/10;function Ve(i,e={},t){let n=document.createElementNS(zv,i);for(let[s,r]of Object.entries(e))n.setAttribute(s,r);return t?.append(n),n}function jt(i,e,t,n,s={}){let r=Ve("text",{x:e,y:t,"font-size":12,fill:st.ink,"text-anchor":"middle",...s},i);return r.textContent=n,r}function Hv(i,e,t,n,s,r=5){Ve("line",{x1:e,x2:e,y1:t,y2:n,stroke:s,"stroke-width":r,"stroke-linecap":"round"},i);let o=Math.sign(n-t)||1;Ve("path",{d:`M${e-7},${n-o*2} L${e+7},${n-o*2} L${e},${n+o*9} Z`,fill:s},i)}function Vv(i,e){let t=e+3.5,n=e-3.5,s=Math.PI*2/i,r="";for(let o=0;o<i;o++){let a=o*s;for(let[l,c]of[[n,a-s*.5],[n,a-s*.25],[t,a-s*.15],[t,a+s*.15],[n,a+s*.25]])r+=`${r?"L":"M"}${(l*Math.cos(c)).toFixed(1)},${(l*Math.sin(c)).toFixed(1)}`}return r+"Z"}var Gv=(i,e)=>{let t=Math.min(i.max,Math.max(i.min,Math.round(e/i.step)*i.step));return Math.round(t*1e3)/1e3},Wv={seesaw:{effort:25,load:10,xE:0,xF:100,xL:300},wheelbarrow:{effort:12,load:30,xF:0,xL:100,xE:300},flipper:{effort:35,load:10,xF:0,xE:100,xL:300}},$v=[{key:"effort",role:"effort",label:"Effort Force",min:1,max:100,step:1,unit:"N"},{key:"load",role:"load",label:"Load Force",min:1,max:100,step:1,unit:"N"},{key:"xF",role:"fulcrum",label:"Fulcrum At",min:0,max:300,step:10,unit:"cm"},{key:"xE",role:"effort",label:"Effort At",min:0,max:300,step:10,unit:"cm"},{key:"xL",role:"load",label:"Load At",min:0,max:300,step:10,unit:"cm"}],Xv=[{key:"strands",label:"Strands",min:1,max:6,step:1,unit:""},{key:"load",role:"load",label:"Load Force",min:2,max:100,step:1,unit:"N"},{key:"effort",role:"effort",label:"Effort Force",min:1,max:100,step:1,unit:"N"},{key:"pull",role:"effort",label:"Rope Pulled",min:10,max:120,step:5,unit:"cm"}],qv={pair:[{key:"a",role:"driver",label:"Driver Teeth",min:8,max:48,step:1,unit:""},{key:"b",role:"driven",label:"Driven Teeth",min:8,max:48,step:1,unit:""},{key:"turns",role:"driver",label:"Driver Turns",min:1,max:12,step:1,unit:""}],rack:[{key:"a",role:"driver",label:"Driver Teeth",min:8,max:48,step:1,unit:""},{key:"b",role:"driven",label:"Driven Teeth",min:8,max:48,step:1,unit:""},{key:"turns",label:"Motor Turns",min:1,max:12,step:1,unit:""},{key:"travel",label:"Rack Per Turn",min:10,max:60,step:5,unit:"cm"}],compound:[{key:"a",role:"driver",label:"Gear A Teeth",min:8,max:40,step:1,unit:""},{key:"b",role:"driven",label:"Gear B Teeth",min:8,max:40,step:1,unit:""},{key:"c",role:"driver",label:"Gear C Teeth",min:8,max:40,step:1,unit:""},{key:"d",role:"driven",label:"Gear D Teeth",min:8,max:40,step:1,unit:""},{key:"turns",label:"Motor Turns",min:1,max:12,step:1,unit:""}]};function Hh(i){return["seesaw","wheelbarrow","flipper"].includes(i)?"lever":["tackle","elevator","hoist"].includes(i)?"pulley":i==="rack"?"rack":i==="rack2"?"compound":"pair"}function Yv(i){let e=Hh(i);return e==="lever"?$v:e==="pulley"?Xv:qv[e]}function Lf(i){let e=Hh(i);return e==="lever"?{...Wv[i]}:e==="pulley"?{strands:2,load:20,effort:12,pull:60}:e==="rack"?{a:12,b:24,turns:2,travel:30}:e==="compound"?{a:12,b:24,c:12,d:36,turns:6}:{a:12,b:24,turns:2}}function kh(i){let e=Math.abs(i.xE-i.xF),t=Math.abs(i.xL-i.xF),n=(u,d,f)=>(u-d)*(f-d)<0,s=n(i.xE,i.xF,i.xL)?"First-Class Lever":n(i.xF,i.xL,i.xE)?"Second-Class Lever":n(i.xF,i.xE,i.xL)?"Third-Class Lever":null,r=e>0&&t>0,o=r?e/t:null,a=r?i.load*t/e:null,l=i.effort*e,c=i.load*t,h=r?Math.abs(l-c)<=.005*Math.max(l,c)?"balanced":l>c?"effort":"load":"none";return{dE:e,dL:t,cls:s,ma:o,need:a,winner:h,sameSide:r&&Math.sign(i.xE-i.xF)===Math.sign(i.xL-i.xF)}}var Bh=i=>({ma:i.strands,need:i.load/i.strands,each:i.load/i.strands,winner:i.effort*i.strands>i.load*1.0001?"effort":Math.abs(i.effort*i.strands-i.load)<.001?"balanced":"load",rise:i.pull/i.strands});function zh(i,e){let t=e==="compound"?i.b/i.a*(i.d/i.c):i.b/i.a,n=i.turns/t;return{gr:t,out:n,rack:e==="rack"?n*i.travel:null}}function Df(i,{type:e,values:t,reveal:n,onChange:s}){let r=Hh(e),o=Yv(e),a=t;i.innerHTML='<div class="ex-picture"></div><p class="ex-result" aria-live="polite"></p><div class="ex-controls"></div>';let l=i.querySelector(".ex-picture"),c=i.querySelector(".ex-result"),h=i.querySelector(".ex-controls"),u=["pair","rack","compound"].includes(r)?232:200,d=Ve("svg",{viewBox:`0 0 340 ${u}`,role:"img","aria-label":"Example diagram. Drag the parts to change them."},l);d.style.fontFamily="inherit",d.style.touchAction="none";let f=Ve("g",{},d),g={tilt:0,lift:0,spin:0,t:0},_=[];h.innerHTML=o.map(A=>`<div class="ex-row ${A.role?`role-row role-${A.role}`:""}" data-key="${A.key}"><label for="ex-${A.key}">${Si(A.label)}</label>
    <button type="button" data-step="-1" aria-label="Less ${Si(A.label)}">\u2212</button>
    <span class="numbox small"><input id="ex-${A.key}" class="num" type="text" inputmode="decimal" autocomplete="off" maxlength="5" value="${a[A.key]}">${A.unit?`<span class="unit">${Si(A.unit)}</span>`:""}</span>
    <button type="button" data-step="1" aria-label="More ${Si(A.label)}">+</button>
    <input type="range" min="${A.min}" max="${A.max}" step="${A.step}" value="${a[A.key]}" aria-label="${Si(A.label)} slider"></div>`).join("");let m=(A,L,U)=>{let $=o.find(q=>q.key===A),X=Gv($,L);if(r==="lever"&&["xE","xF","xL"].includes(A)){let q=["xE","xF","xL"].filter(ae=>ae!==A).map(ae=>a[ae]);if(q.includes(X)&&(X=q.includes(X+$.step)||X+$.step>$.max?X-$.step:X+$.step),X=Math.min($.max,Math.max($.min,X)),q.includes(X))return}if(a[A]===X){p();return}a[A]=X,p(),R(),s?.(A,X,U)};function p(){for(let A of h.querySelectorAll(".ex-row")){let L=A.dataset.key,U=A.querySelector("input.num"),$=A.querySelector("input[type=range]");document.activeElement!==U&&(U.value=a[L]),$.value=a[L]}}for(let A of h.querySelectorAll(".ex-row")){let L=A.dataset.key,U=o.find(ae=>ae.key===L);A.querySelectorAll("button").forEach(ae=>ae.addEventListener("click",()=>m(L,a[L]+Number(ae.dataset.step)*U.step,"button")));let $=A.querySelector("input[type=range]"),X=A.querySelector("input.num");$.addEventListener("input",()=>m(L,Number($.value),"slider")),X.addEventListener("input",()=>{let ae=X.value.replace(/[^0-9.]/g,"");ae!==X.value&&(X.value=ae)});let q=()=>{let ae=parseFloat(X.value);Number.isFinite(ae)&&m(L,ae,"typed"),X.value=a[L]};X.addEventListener("change",q),X.addEventListener("keydown",ae=>{ae.key==="Enter"&&(ae.preventDefault(),q())})}let S=A=>{let L=d.createSVGPoint();return L.x=A.clientX,L.y=A.clientY,L.matrixTransform(d.getScreenCTM().inverse())},v=null;d.addEventListener("pointerdown",A=>{let L=A.target.closest("[data-handle]");if(!L)return;let U=_.find(X=>X.id===L.dataset.handle);if(!U)return;A.preventDefault(),d.setPointerCapture(A.pointerId);let $=S(A);v={spec:U,start:$,startVals:{...a},axis:U.axis??null},d.classList.add("dragging")}),d.addEventListener("pointermove",A=>{if(!v){let q=A.target.closest?.("[data-handle]");d.style.cursor=q?_.find(ae=>ae.id===q.dataset.handle)?.cursor??"grab":"default";return}let L=S(A),U=L.x-v.start.x,$=L.y-v.start.y;if(!v.axis){if(Math.hypot(U,$)<5)return;v.axis=v.spec.x&&v.spec.y?Math.abs(U)>Math.abs($)?"x":"y":v.spec.x?"x":v.spec.y?"y":"r"}if(v.axis==="r"&&v.spec.r){let q=v.spec.r;m(q.key,q.value(L),"drag");return}let X=v.spec[v.axis];X&&m(X.key,v.startVals[X.key]+(v.axis==="x"?U:$)*X.per,"drag")});let x=()=>{v&&(v=null,d.classList.remove("dragging"),s?.(null,null,"drag-end"))};d.addEventListener("pointerup",x),d.addEventListener("pointercancel",x);function R(){f.replaceChildren(),_=[],r==="lever"?M():r==="pulley"?y():P()}let T=30,E=310,I=A=>T+A/300*(E-T);function M(){let A=kh(a),L=112,U=g.tilt,$=I(a.xF),X=Ve("g",{},f);Ve("line",{x1:10,x2:330,y1:160,y2:160,stroke:"#cfc6ad","stroke-width":2},f);let ae=-(Math.sign(a.xL-a.xF)||1)*U*57.3,Pe=Ve("g",{transform:`rotate(${ae} ${$} ${L})`},X);Ve("rect",{x:T-6,y:L-5,width:E-T+12,height:10,rx:4,fill:st.beam,stroke:st.ink,"stroke-width":1.2},Pe);for(let D=0;D<=300;D+=50)Ve("line",{x1:I(D),x2:I(D),y1:L-5,y2:L+5,stroke:"#7f8d8a","stroke-width":1},Pe);A.dE>0&&Ve("rect",{x:Math.min(I(a.xE),$),y:L-9,width:Math.abs(I(a.xE)-$),height:4,fill:st.effort},Pe),A.dL>0&&Ve("rect",{x:Math.min(I(a.xL),$),y:L+5,width:Math.abs(I(a.xL)-$),height:4,fill:st.load},Pe);let ye=14+Math.sqrt(a.load)*3.2,Te=I(a.xL),Y=Ve("g",{"data-handle":"load"},Pe);Ve("rect",{x:Te-ye/2,y:L-5-ye,width:ye,height:ye,rx:4,fill:st.load,stroke:"#6e430d","stroke-width":1.5},Y),jt(Y,Te,L-5-ye/2+4,`${a.load}`,{fill:"#fff","font-weight":700,"font-size":11});let J=I(a.xE),re=14+Math.sqrt(a.effort)*3.2,me=Ve("g",{"data-handle":"effort"},Pe);!A.sameSide?(Ve("line",{x1:J,x2:J,y1:L+5,y2:L+18,stroke:st.rope,"stroke-width":2},me),Ve("rect",{x:J-re/2,y:L+18,width:re,height:re*.8,rx:5,fill:st.effort,stroke:"#0f544c","stroke-width":1.5},me),jt(me,J,L+18+re*.4+4,`${a.effort}`,{fill:"#fff","font-weight":700,"font-size":11})):(Ve("line",{x1:J,x2:J,y1:L-5,y2:L-26,stroke:st.rope,"stroke-width":2},me),Ve("rect",{x:J-re/2,y:L-26-re*.8,width:re,height:re*.8,rx:5,fill:st.effort,stroke:"#0f544c","stroke-width":1.5},me),jt(me,J,L-26-re*.4+4,`${a.effort}`,{fill:"#fff","font-weight":700,"font-size":11}),Hv(me,J+re/2+8,L-18,L-40,st.effort,3));let $e=Ve("g",{"data-handle":"fulcrum"},X);Ve("path",{d:`M${$},${L+6} l-14,26 h28 z`,fill:st.fulcrum,stroke:"#4e2d6e","stroke-width":1.2},$e),Ve("rect",{x:$-16,y:L+32,width:32,height:26,fill:"transparent"},$e),jt(f,170,18,A.cls??"Put the fulcrum, effort, and load in different spots",{"font-weight":700,"font-size":14,fill:st.fulcrum}),jt(f,330,194,"Drag the parts. Drag a weight down to make it heavier.",{"font-size":10,"text-anchor":"end",fill:"#5b6f68"});let at=300/(E-T);_.push({id:"fulcrum",x:{key:"xF",per:at},cursor:"ew-resize"},{id:"load",x:{key:"xL",per:at},y:{key:"load",per:.5},cursor:"move"},{id:"effort",x:{key:"xE",per:at},y:{key:"effort",per:.5},cursor:"move"})}function y(){let A=Bh(a),L=a.strands,U=190,$=34;Ve("rect",{x:70,y:14,width:250,height:9,rx:3,fill:"#a8723f"},f);let X=26+15*L;Ve("rect",{x:U-X/2,y:$,width:X,height:15,rx:5,fill:st.fulcrum},f);let q=g.lift,ae=112-q*Math.min(40,A.rise*.6);for(let te=0;te<L;te++){let ee=U-X/2+13+(X-26)*(L===1?.5:te/(L-1));Ve("line",{x1:ee,x2:ee,y1:$+15,y2:ae,stroke:st.rope,"stroke-width":3},f),jt(f,ee+7,($+15+ae)/2+4,String(te+1),{fill:st.effort,"font-weight":700,"font-size":11})}let Pe=Ve("g",{},f);Ve("rect",{x:U-X/2,y:ae,width:X,height:15,rx:5,fill:st.load},Pe);let ye=Ve("g",{"data-handle":"strands"},Pe);Ve("rect",{x:U+X/2-2,y:ae-2,width:16,height:19,rx:4,fill:"#fff",stroke:st.ink,"stroke-width":1.5},ye),jt(ye,U+X/2+6,ae+12,"\u2194",{"font-size":11});let Te=16+Math.sqrt(a.load)*3.4,Y=Ve("g",{"data-handle":"load"},Pe);Ve("line",{x1:U,x2:U,y1:ae+15,y2:ae+22,stroke:st.rope,"stroke-width":2},Y),Ve("rect",{x:U-Te/2,y:ae+22,width:Te,height:Te*.75,rx:5,fill:"#f3e6c8",stroke:st.load,"stroke-width":2},Y),jt(Y,U,ae+22+Te*.375+4,`${a.load} N`,{"font-weight":700,"font-size":11});let J=52,re=70+q*Math.min(70,a.pull*.6);Ve("line",{x1:U-X/2,y1:$+7,x2:J,y2:$+7,stroke:st.rope,"stroke-width":3},f),Ve("line",{x1:J,x2:J,y1:$+7,y2:re,stroke:st.rope,"stroke-width":3},f);let me=14+Math.sqrt(a.effort)*3.2,Ee=Ve("g",{"data-handle":"effort"},f);Ve("rect",{x:J-me/2,y:re,width:me,height:me*.8,rx:5,fill:st.effort,stroke:"#0f544c","stroke-width":1.5},Ee),jt(Ee,J,re+me*.4+4,`${a.effort}`,{fill:"#fff","font-weight":700,"font-size":11});let $e=16,at=70,D=Math.min(70,a.pull*.6);Ve("line",{x1:$e,x2:$e,y1:at,y2:at+72,stroke:"#c9b77a","stroke-width":6,"stroke-linecap":"round"},f);let se=Ve("g",{"data-handle":"pull"},f);Ve("path",{d:`M${$e+4},${at+D} l10,-6 v12 z`,fill:st.ink},se),Ve("rect",{x:$e-6,y:at+D-9,width:26,height:18,fill:"transparent"},se),jt(f,300,194,"Drag weights, the \u2194 handle, or the pull marker.",{"font-size":10,"text-anchor":"end",fill:"#5b6f68"}),_.push({id:"strands",x:{key:"strands",per:1/15},cursor:"ew-resize"},{id:"load",y:{key:"load",per:.5},cursor:"ns-resize"},{id:"effort",y:{key:"effort",per:.5},cursor:"ns-resize"},{id:"pull",y:{key:"pull",per:1/.6},cursor:"ns-resize"})}function P(){let A=zh(a,r),L=r==="compound"?1.2:1.4,U=92,$=(q,ae,Pe,ye,Te,Y)=>{let J=q*L,re=Ve("g",{transform:`translate(${ae} ${Pe})`},f),me=Ve("g",{transform:`rotate(${Te*57.3})`},re);return Ve("path",{d:Vv(q,J),fill:ye,stroke:st.ink,"stroke-width":1},me),Ve("circle",{cx:J*.62,cy:0,r:3.5,fill:"#fff",stroke:st.ink},me),Ve("circle",{r:3.5,fill:st.ink},re),Ve("circle",{r:J+1,fill:"none",stroke:"transparent","stroke-width":16,"data-handle":Y,"pointer-events":"stroke"},re),_.push({id:Y,r:{key:Y,value:Ee=>Math.hypot(Ee.x-ae,Ee.y-Pe)/L},cursor:"nwse-resize"}),J},X=g.spin;if(r==="compound"){let q=a.a*L,ae=a.b*L,Pe=a.c*L,ye=a.d*L,Te=18+q,Y=Te+q+ae,J=Y+Pe+ye,re=Math.min(0,330-(J+ye)),me=-X*Math.PI*2*a.a/a.b,Ee=-me*a.c/a.d;$(a.a,Te+re,U,st.gearA,X*Math.PI*2,"a"),$(a.b,Y+re,U,st.gearB,me,"b"),$(a.c,Y+re,U,st.gearC,me,"c"),$(a.d,J+re,U,st.gearD,Ee,"d"),jt(f,Te+re,U+q+18,`A ${a.a}`,{"font-weight":700,fill:"#8a5d0c"}),jt(f,Y+re,U+ae+18,`B ${a.b} + C ${a.c}`,{"font-weight":700,fill:st.gearB}),jt(f,J+re,U+ye+18,`D ${a.d}`,{"font-weight":700,fill:st.gearB})}else{let q=a.a*L,ae=a.b*L,Pe=Math.max(18+q,170-(q+ae)/2),ye=Pe+q+ae,Te=-X*Math.PI*2*a.a/a.b;if($(a.a,Pe,U,st.gearA,X*Math.PI*2,"a"),$(a.b,ye,U,st.gearB,Te,"b"),jt(f,Pe,U+q+18,`Driver ${a.a}`,{"font-weight":700,fill:"#8a5d0c"}),jt(f,ye,U+ae+18,`Driven ${a.b}`,{"font-weight":700,fill:st.gearB}),r==="rack"){let Y=X*a.a/a.b*a.travel*.4%60,J=192;Ve("rect",{x:20,y:J,width:300,height:8,fill:"#9aa7a5"},f),Ve("rect",{x:150+Y-40,y:J-3,width:80,height:14,rx:3,fill:st.load,opacity:.85},f)}}jt(f,330,226,"Drag a gear\u2019s edge out for more teeth, in for fewer.",{"font-size":10,"text-anchor":"end",fill:"#5b6f68"})}function O(){if(r==="lever"){let L=kh(a);if(L.winner==="none")return{cls:"",html:"Move the parts apart so each has its own spot."};let U=L.winner==="effort"?"The effort wins: the load goes up!":L.winner==="balanced"?"Balanced: the beam stays level.":"The load wins: the effort is not strong enough.";if(!n)return{cls:L.winner,html:Si(U)};let $=q=>`<span class="role role-effort">${q}</span>`,X=q=>`<span class="role role-load">${q}</span>`;return{cls:L.winner,html:`MA = ${$("effort arm")} \xF7 ${X("load arm")} = ${$(L.dE)} \xF7 ${X(L.dL)} = <b>${wn(L.ma)}</b>. Effort needed = ${X(a.load)} \xD7 ${X(L.dL)} \xF7 ${$(L.dE)} = <b>${$(`${wn(L.need)} N`)}</b>. ${Si(U)} If the effort moves 10 cm, the load moves 10 \xD7 ${X(L.dL)} \xF7 ${$(L.dE)} = <b>${X(`${wn(10/L.ma)} cm`)}</b>.`}}if(r==="pulley"){let L=Bh(a),U=L.winner==="effort"?"The effort wins: the load goes up!":L.winner==="balanced"?"Balanced: nothing moves.":"Too heavy: the effort cannot lift it.";return n?{cls:L.winner,html:`MA = <b>${a.strands}</b> strands. Each strand holds ${wn(L.each)} N, so you need more than <b>${wn(L.need)} N</b>. ${Si(U)} Pull ${a.pull} cm of rope and the load rises <b>${wn(L.rise)} cm</b>.`}:{cls:L.winner,html:Si(U)}}let A=zh(a,r);return n?r==="compound"?{cls:"effort",html:`Gear ratio = (${a.b} \xF7 ${a.a}) \xD7 (${a.d} \xF7 ${a.c}) = <b>${wn(A.gr)}</b>. ${a.turns} motor turns \u2192 gear D turns <b>${wn(A.out)}</b> times.`}:r==="rack"?{cls:"effort",html:`Gear ratio = ${a.b} \xF7 ${a.a} = <b>${wn(A.gr)}</b>. ${a.turns} motor turns \u2192 the pinion turns ${wn(A.out)} times \u2192 the rack moves <b>${wn(A.rack)} cm</b>.`}:{cls:"effort",html:`Gear ratio = <span class="role role-driven">${a.b}</span> \xF7 <span class="role role-driver">${a.a}</span> = <b>${wn(A.gr)}</b>. <span class="role role-driver">${a.turns} driver turns</span> \u2192 the driven gear turns <b class="role role-driven">${wn(A.out)}</b> times.`}:{cls:"effort",html:"Watch the white dots to count the turns."}}let H="",k="";function B(){let A=O();A.html!==H&&(c.innerHTML=A.html,c.className=`ex-result ${A.cls}`,H=A.html)}return R(),B(),{update(A,L){let U=Math.min(.1,Math.max(0,A-(g.t||A)));if(g.t=A,r==="lever"){let X=kh(a),q=X.winner==="effort"?.16:X.winner==="load"?-.16:0;g.tilt+=(q-g.tilt)*(L?1:Math.min(1,U*5))}else if(r==="pulley"){let X=Bh(a);g.lift=X.winner==="effort"?L?1:(Math.sin(A*1.4)+1)/2:0}else if(!L){let X=zh(a,r);g.spin=A*.25%a.turns}let $=`${JSON.stringify(a)}|${g.tilt.toFixed(3)}|${g.lift.toFixed(3)}|${g.spin.toFixed(3)}`;$!==k&&(R(),k=$),B()}}}var Wi=[{title:"Welcome To The Workshop",body:()=>`<p>This is a <b>${Dt("chain-reaction","chain reaction machine")}</b>. Each machine passes your passenger to the next one until it reaches the goal.</p><p>Pick a passenger at the top of the screen. Heavier passengers need more ${Dt("effort-force","effort force")}!</p><p>The yellow-and-black striped parts are ${Dt("hand-off-parts","hand-off parts")}. They just pass your passenger along. The math is in the levers, pulleys, and gears.</p>`,next:!0},{title:"Meet Machine 1: A Lever",body:()=>"<p>Click <b>machine 1, the Seesaw Lift</b>. You can click the machine itself or its number tag.</p>",wait:i=>i.type==="select"&&i.node===0},{title:"Read The Lever",body:()=>`<p>A ${Dt("lever")} turns around a ${Dt("fulcrum")}. The teal bar is the ${Dt("effort-arm","effort arm")}. The orange bar is the ${Dt("load-arm","load arm")}.</p><p><b>${Dt("mechanical-advantage","Mechanical advantage")} = effort arm \xF7 load arm.</b></p><p>Move the <b>Effort Arm</b> slider and watch the arms and arrows change.</p>`,wait:i=>i.type==="set"&&i.node===0},{title:"Force Or Distance?",body:()=>`<p>A bigger MA means you need <b>less force</b>, but the load moves a <b>shorter distance</b>. That is the ${Dt("trade-off","force\u2013distance trade-off")}.</p><p>Find the fulcrum spot that lifts the carrier <b>exactly to the doorway</b> (check the yellow ruler) while the effort weight is still strong enough. Then press <b>Test This Part</b>.</p>`,wait:i=>i.type==="test-part"&&i.node===0&&i.result==="success",hint:"Use the math box: the lift must match the doorway height, and the effort weight must be bigger than the effort needed."},{title:"Machine 2: Block And Tackle",body:()=>`<p>Nice lifting! Now click <b>machine 2</b>, a ${Dt("block-and-tackle","block and tackle")}.</p>`,wait:i=>i.type==="select"&&i.node===1},{title:"Count The Strands",body:()=>`<p>Count the numbered ${Dt("supporting-strand","supporting strands")}. For pulleys, <b>MA = the number of supporting strands</b>.</p><p>More strands: the counterweight can be lighter, but the carrier rises <b>effort distance \xF7 strands</b>. Choose strands so the carrier stops at the doorway, then test it.</p>`,wait:i=>i.type==="test-part"&&i.node===1&&i.result==="success",hint:"The counterweight falls a set distance. Divide that distance by the number of strands to find the lift."},{title:"Machine 3: Rack And Pinion",body:()=>`<p>Last one! Click <b>machine 3</b>. Its ${Dt("gear","gears")} turn ${Dt("rotary-motion","rotary motion")} into ${Dt("linear-motion","linear motion")}.</p>`,wait:i=>i.type==="select"&&i.node===2},{title:"Gear Ratio",body:()=>`<p><b>${Dt("gear-ratio","Gear ratio")} = driven teeth \xF7 driver teeth.</b></p><p>The motor turns the ${Dt("driver-gear","driver")} a set number of times. The ${Dt("driven-gear","driven gear")} turns <b>motor turns \xF7 gear ratio</b> times, and every pinion turn lifts the rack a set distance. Pick gears that lift to the doorway, then test.</p>`,wait:i=>i.type==="test-part"&&i.node===2&&i.result==="success",hint:"Lift = (motor turns \xF7 gear ratio) \xD7 distance per pinion turn."},{title:"Run The Whole Contraption!",body:()=>"<p>Every part works by itself. Now press <b>Run The Whole Machine</b> and watch the chain reaction!</p>",wait:i=>i.type==="run"&&i.result==="success"},{title:"Tutorial Complete",body:()=>"<p>You used a <b>lever</b>, a <b>pulley</b>, and <b>gears</b>, and you matched force and distance with math. You are ready for the Challenge levels!</p>",finish:!0}];var Hl=class{constructor(){this.muted=!1,this.ctx=null}ensure(){if(this.muted)return null;if(!this.ctx)try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}tone({freq:e=440,to:t=null,dur:n=.12,type:s="sine",vol:r=.12,delay:o=0}){let a=this.ensure();if(!a)return;let l=a.currentTime+o,c=a.createOscillator(),h=a.createGain();c.type=s,c.frequency.setValueAtTime(e,l),t&&c.frequency.exponentialRampToValueAtTime(t,l+n),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+.01),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(a.destination),c.start(l),c.stop(l+n+.02)}play(e){switch(e){case"click":return this.tone({freq:660,dur:.05,type:"triangle",vol:.06});case"test":return this.tone({freq:392,to:523,dur:.15,type:"triangle"});case"bonk":return this.tone({freq:180,to:70,dur:.25,type:"square",vol:.08});case"clank":return this.tone({freq:140,to:120,dur:.12,type:"sawtooth",vol:.05});case"success":[523,659,784].forEach((t,n)=>this.tone({freq:t,dur:.18,type:"triangle",delay:n*.1}));return;case"fanfare":[523,659,784,1047].forEach((t,n)=>this.tone({freq:t,dur:.25,type:"triangle",delay:n*.12,vol:.14}));return;case"fail":return this.tone({freq:330,to:165,dur:.45,type:"sawtooth",vol:.06});case"cluck":[0,.12].forEach(t=>this.tone({freq:900,to:500,dur:.07,type:"square",vol:.05,delay:t}));return;case"hum":return this.tone({freq:220,to:260,dur:.4,type:"sine",vol:.1});case"tock":return this.tone({freq:1200,to:900,dur:.04,type:"triangle",vol:.08});default:return}}};var we=i=>document.querySelector(i),ws=i=>[...document.querySelectorAll(i)],ot=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),yo=i=>ot(i).replace(/\{(effort|load|fulcrum|driver|driven)\|([^{}]*)\}/g,'<span class="role role-$1">$2</span>'),Nf=i=>/^Load/.test(i)?"load":/^(Motor Turns|Crank Turns|Top Hole)/.test(i)?"driver":/^(Bottom Hole|Bottom Plate|Exit Door|Rack Per Pinion)/.test(i)?"driven":/Effort|Counterweight|Winch|Piston|Motor|Bucket|Sandbag/.test(i)?"effort":"",Xi=_t??null,Bf="great-contraption/prefs/v1",ut=new Bl(globalThis.localStorage,Xi),Nn=new Hl,yt=(()=>{try{return JSON.parse(localStorage.getItem(Bf)??"{}")}catch{return{}}})(),$i=()=>{try{localStorage.setItem(Bf,JSON.stringify(yt))}catch{}},N={mode:yt.mode??"learn",levelId:yt.levelId??"tutorial",cargoId:yt.cargoId??"ball",variant:0,configs:[],settings:[],level:null,selected:null,sim:null,running:null,speed:1,status:[],measured:[],revealed:new Set,coachStep:yt.coachStep??0};window.__contraption=N;var Ze;try{Ze=new Ul(we("#scene"),{onPick:i=>Yi(i),reducedMotion:()=>yt.reduced}),we("#scene .loading")?.remove(),window.__view=Ze,Ze.onDragPart=(...i)=>jv(...i),Ze.onHoverPart=(i,e,t)=>{let n=we("#part-tip");if(!i){n.hidden=!0;return}n.textContent=i,n.hidden=!1,n.style.left=`${Math.min(window.innerWidth-300,e+14)}px`,n.style.top=`${t+16}px`}}catch(i){we("#scene").innerHTML='<p class="loading">This computer could not start 3D graphics (WebGL). Try another browser, or ask your teacher.</p>',console.error(i)}var iE=new zl(document.body,{openReference:i=>$f(i),onOpen:i=>ut.log("term",{term:i})});function Gl(){return N.mode==="free"?N.variant:0}function qi(i,{cargoId:e=N.cargoId,keepCamera:t=!1}={}){N.levelId=i,N.cargoId=e,N.level=_f(i),N.configs=vf(N.level,e,ut.seed,Gl());let n=ut.loadSettings(i,e,Gl()),s=yf(N.level,e,N.configs);N.settings=s.map((r,o)=>n?.[o]&&Object.keys(r).every(a=>a in n[o])?n[o]:r),N.status=N.level.nodes.map(()=>"untested"),N.measured=N.level.nodes.map(()=>null),N.revealed=new Set,N.examples={},N.selected=null,N.running=null,yt.levelId=i,yt.cargoId=e,yt.mode=N.mode,$i(),N.layout=Nh(N.level,N.configs,e),N.sim=wo("run"),Ze&&Ze.setContraption(N.sim,e),ut.log("level-start",{level:i,cargo:e,variant:Gl(),targets:N.configs.map(r=>r.targetCm??r.exitTurns??r.topTurns??null)}),ey(),Eo(),ty(),ql(),Dn(),Zl(),Ze&&!t&&(Xf(),Ze.homeView(!0)),wi(N.mode==="challenge"?"Open each machine, do the math, and test it.":"Click a machine to open it.")}function wo(i,e=0,t=N.settings,n=null){return new kl({level:N.level,cargoId:N.cargoId,configs:N.configs,settings:t,mode:i,testIndex:e,nodeOptions:n,layout:N.layout})}var Zv=new Set(["seesaw","tackle","elevator"]);function zf(){let i=N.selected;return i==null||N.running||N.mode==="challenge"||!N.level?null:Zv.has(N.level.nodes[i])?i:null}function Jv(i,e=N.settings){let t=N.sim?.preview===i?N.sim.nodes[i].drive?.state?.():null,n=wo("test",i,e,{[i]:{hold:!0,init:t}});return n.preview=i,n}function Es(i=null,e=N.settings){let t=zf();N.sim=t!=null?Jv(t,e):wo("run",0,e),N.running=null,Ze?.updateContraption(N.sim,i)}var Nt=null;function Hf(i,e){return Lt[N.level.nodes[i]].variables(N.configs[i]).find(t=>t.key===e)}var Kv=new Set(["strands","bags","driverA","drivenB","driverC","drivenD"]);function Wh(i,e,t){let n=N.settings.map((s,r)=>r===i?{...s,[e]:t}:s);if(Es(i,n),N.selected===i){let s=we(`#t-${e}`),r=Hf(i,e);s&&(s.value=Math.round(t));let o=we(`#v-${e}`);o&&r&&(o.value=r.options.indexOf(Wl(r,t)))}}function jv(i,e,t,n,s){if(i==="start"){if(N.running||e==null)return!1;N.selected!==e&&Yi(e,{keepCamera:!0});let u=Hf(e,t.key);return u?(Dn(),Nt={i:e,spec:t,v:u,start:N.settings[e][t.key],value:N.settings[e][t.key],pending:null},!0):!1}if(!Nt)return;if(i==="move"){let u=Math.min(...Nt.v.options),d=Math.max(...Nt.v.options),f=Math.min(d,Math.max(u,t.value(n,s,Nt.start)));Kv.has(t.key)&&(f=Math.round(f)),Nt.pending=f;let g=we("#part-tip"),_=Wl(Nt.v,f);g.textContent=`${Nt.v.label}: ${Math.round(f)}${Nt.v.unit?` ${Nt.v.unit}`:""}${_!==Math.round(f)?` (lets go at ${_})`:""}`,g.hidden=!1;return}let r=Nt;Nt=null,we("#part-tip").hidden=!0;let o=r.value,a=Wl(r.v,r.pending??r.value),l=performance.now(),c=yt.reduced?0:160,h=u=>{let d=c?Math.min(1,(u-l)/c):1;if(d<1){Wh(r.i,r.spec.key,o+(a-o)*(1-(1-d)**3)),requestAnimationFrame(h);return}a!==N.settings[r.i][r.spec.key]?Mo(r.i,r.spec.key,a,"drag"):Es(r.i)};requestAnimationFrame(h)}function Qv(){Nt&&Nt.pending!=null&&Nt.pending!==Nt.value&&(Nt.value=Nt.pending,Wh(Nt.i,Nt.spec.key,Nt.value))}function ey(){we("#level-title").textContent=N.level.title,we("#level-sub").textContent=N.level.subtitle,we("#change-level").textContent=N.mode==="free"?"Choose A Machine":N.mode==="challenge"?"Change Level":"Restart Tutorial",ws(".cargo-pick button").forEach(i=>i.setAttribute("aria-checked",String(i.dataset.cargo===N.cargoId))),ws(".modes button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.mode===N.mode))),we("#brand-sub").textContent=`Mechanical Advantage & Gear Ratios \xB7 ${zt[N.cargoId].title}`}function Eo(){let i=we("#chips");i.innerHTML=N.level.nodes.map((e,t)=>{let n=Lt[e],s=N.level.nodes.length<=4?` ${ot(n.title)}`:"";return`<button class="chip fam-${n.family} ${N.status[t]}" data-node="${t}" aria-current="${N.selected===t}" title="${t+1}. ${ot(n.title)} (${ot(n.subtitle)})" aria-label="Machine ${t+1}: ${ot(n.title)}, ${N.status[t]}"><span class="dot" aria-hidden="true"></span>${t+1}${s}</button>`}).join("")}var $h=[];function ty(){let i=we("#tags");i.innerHTML="",$h=N.level.nodes.map((e,t)=>{let n=Lt[e],s=document.createElement("button");return s.className=`node-tag fam-${n.family}`,s.dataset.node=t,s.innerHTML=`<b>${t+1}</b><span>${ot(n.title)}</span>`,s.setAttribute("aria-label",`Machine ${t+1}: ${n.title}`),s.addEventListener("click",()=>Yi(t)),i.append(s),s}),To()}function To(){$h.forEach((i,e)=>{i.classList.toggle("pass",N.status[e]==="pass"),i.classList.toggle("fail",N.status[e]==="fail"),i.setAttribute("aria-current",String(N.selected===e))})}function ny(){if(!Ze?.sim)return;let i=window.innerWidth,e=window.innerHeight;we("#tags").classList.toggle("compact",(Ze.distance??0)>20&&N.level.nodes.length>4),N.sim.nodes.forEach((t,n)=>{let s=t.place,r=s.oy+Math.max(s.inY,2.4)+.9,o=Ze.screenPoint(s.ox+s.width/2,r,-.3),a=$h[n];if(!a)return;let l=o.behind||o.x<-50||o.x>i+50||o.y<0||o.y>e;a.classList.toggle("offscreen",l),l||(a.style.left=`${o.x}px`,a.style.top=`${o.y}px`)})}function iy(i,e,t){let n=[`Load (${t.name})`,`${t.weight} N`],s=["Doorway Height",`${e.targetCm} cm`];switch(i){case"seesaw":return[n,["Effort Weight",`${e.effortWeight} N`],["Effort Distance",`${e.effortDrop} cm down`],["Beam Length",`${e.beamCm} cm`],s];case"wheelbarrow":return[n,["Winch Strength",`${e.winchForce} N`],["Effort Distance",`winch pulls ${e.pull} cm`],["Carrier To Winch",`${e.loadToEffort} cm`],s];case"flipper":return[n,["Piston Strength",`${e.pistonForce} N`],["Effort Distance",`piston pushes ${e.stroke} cm`],["Load Arm",`${e.loadArm} cm`],s];case"tackle":return[n,["Counterweight",`${e.effortWeight} N`],["Effort Distance",`falls ${e.effortDrop} cm`],s];case"elevator":return[n,["Supporting Strands",`${e.strands}`],["Empty Bucket",`${e.bucketWeight} N`],["Each Sandbag",`${e.bagWeight} N`],["Doorway Height",`${e.targetCm} cm (car always stops here)`],["Safety Brake","trips above 1 m/s"]];case"hoist":return[n,["Motor Strength",`${e.motorForce} N`],s];case"rack":case"rack2":return[n,["Motor Turns",`${e.motorTurns}`],["Rack Per Pinion Turn",`${e.pinionTravel} cm`],["Motor Push (1:1)",`${e.motorForce} N`],s];case"holes":return[["Motor Turns (Top Gear)",`${e.motorTurns}`],["Top Hole Reaches Tube",`after ${nt(e.topTurns)} turn`],["Bottom Hole Reaches Tube",`after ${nt(e.bottomTurns)} turn of the bottom plate`],["Bottom Plate","spins the other way"]];case"wheel":return[["Crank Turns",`${e.crankTurns}`],["Exit Door",`${nt(e.exitTurns)} turn clockwise from the top`],["Pocket Starts","at the top (0)"]];default:return[n]}}var Uf={"Effort Force Needed":"effort-force","Load Distance (Lift)":"load-distance","Effort Distance":"effort-distance","Pinion Turns":"driven-gear","Rack Lift":"rack-and-pinion","Rack Push":"torque","Wheel Turns":"driven-gear","Top Speed":"governor"},Ff=()=>N.mode!=="challenge";function sy(i,e,t){let n=i.unit?` ${i.unit}`:"",s=i.options,r=s.slice(1).map((l,c)=>Math.round((l-s[c])*1e3)/1e3),a=r.every(l=>l===r[0])?`go from ${s[0]} to ${s[s.length-1]}${n} in steps of ${r[0]}`:`are ${s.slice(0,-1).join(", ")}, or ${s[s.length-1]}${n}`;return`${i.label} choices ${a}, so ${e} became ${t}${n}.`}function Wl(i,e){return i.options.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t,i.options[0])}var So=null;function Xl(){let i=N.selected,e=we("#panel");if(i==null){e.hidden=!0,So=null;return}let t=N.level.nodes[i],n=Lt[t],s=N.configs[i],r=N.settings[i],o=zt[N.cargoId],a=n.explain(s,r,o),l=Ff()||N.revealed.has(i),c=yt.fold??{},h=n.variables(s).map(m=>{let p=m.options.indexOf(r[m.key]),S=m.unit?`<span class="unit">${ot(m.unit)}</span>`:"",v=N.snapNote?.key===m.key&&N.snapNote.node===i?ot(N.snapNote.text):"";return`<div class="var ${m.role?`role-row role-${m.role}`:""}" data-key="${m.key}"><label for="t-${m.key}">${ot(m.label)}</label><div class="help">${ot(m.help)}</div>
      <div class="stepper" data-key="${m.key}">
        <button type="button" data-step="-1" aria-label="Less ${ot(m.label)}">\u2212</button>
        <span class="numbox"><input id="t-${m.key}" class="num" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" maxlength="6" value="${ot(r[m.key])}" aria-describedby="note-${m.key}">${S}</span>
        <button type="button" data-step="1" aria-label="More ${ot(m.label)}">+</button>
        <input id="v-${m.key}" type="range" min="0" max="${m.options.length-1}" step="1" value="${p}" aria-label="${ot(m.label)} slider" aria-valuetext="${ot(r[m.key])}${m.unit?` ${ot(m.unit)}`:""}">
      </div><p class="snap-note" id="note-${m.key}" aria-live="polite">${v}</p></div>`}).join(""),u=a.ma.label??"Mechanical Advantage",d=u==="Gear Ratio"?"gear-ratio":"mechanical-advantage",f=a.rows.map(m=>`<div class="row"><span class="lbl">${Uf[m.label]?Dt(Uf[m.label],m.label):ot(m.label)}</span><span class="expr">${yo(m.expr)} = ${l?`<span class="val ${m.ok===void 0||!Ff()&&!N.revealed.has(i)?"":m.ok?"ok":"no"}">${yo(m.value)}</span>`:'<span class="hidden-val">?</span>'}</span>${m.given?`<span class="given">${yo(m.given)}</span>`:""}</div>`).join(""),g=N.measured[i];e.innerHTML=`
    <section class="psec psec-machine fam-${n.family}" aria-label="The machine">
      <div class="panel-head"><div><span class="fam-badge" style="background:var(--fam)">${ot(Dh[n.family].title)} \xB7 Machine ${i+1} of ${N.level.nodes.length}</span><h2>${ot(n.title)}</h2><p class="eyebrow">${ot(n.subtitle)}</p></div><button class="close" aria-label="Close machine panel">\xD7</button></div>
      <p class="blurb">${ot(n.blurb)}</p>
      <div class="givens">${iy(t,s,o).map(([m,p])=>`<div class="${Nf(m)?`role-given role-${Nf(m)}`:""}"><span>${ot(m)}</span>${ot(p)}</div>`).join("")}</div>
      ${h}
      ${g?`<div class="measured"><b>Last test:</b> ${ot(g)}</div>`:""}
      <button class="primary big" id="test-part">\u25B6 Test This Part</button>
    </section>
    <details class="psec psec-example" data-fold="example" ${c.example===!1?"":"open"}>
      <summary><span>Example: How It Works</span></summary>
      <p class="ex-intro">Try your own numbers here. This example does not change your machine.</p>
      <div class="diagram"></div>
    </details>
    <details class="psec math" data-fold="math" ${c.math===!1?"":"open"}>
      <summary><span>The Math</span></summary>
      <div class="ma">${Dt(d,u)} = ${yo(a.ma.expr)} = ${l?`<b>${yo(a.ma.value)}</b>`:'<span class="hidden-val">?</span>'}</div>${f}
      ${l?"":'<button class="small" id="reveal">Show My Math (Hint)</button>'}
      ${["seesaw","wheelbarrow","flipper","tackle","hoist","rack","rack2"].includes(t)?`<p class="given fine">The doorway accepts a lift within about ${Math.floor(ei)} cm.</p>`:""}
    </details>`,e.hidden=!1;let _=`${N.levelId}/${i}`;N.examples[_]??=Lf(t),So=Df(e.querySelector(".diagram"),{type:t,values:N.examples[_],reveal:l,onChange:(m,p,S)=>Gh(i,t,m,p,S)}),e.querySelector(".close").addEventListener("click",ql),e.querySelector("#test-part").addEventListener("click",()=>Vf(i)),e.querySelector("#reveal")?.addEventListener("click",()=>{N.revealed.add(i),ut.log("hint",{level:N.levelId,node:i,machine:t}),Xl()}),e.querySelectorAll("details[data-fold]").forEach(m=>m.addEventListener("toggle",()=>{yt.fold={...yt.fold??{},[m.dataset.fold]:m.open},$i()}));for(let m of e.querySelectorAll(".stepper")){let p=m.dataset.key,S=n.variables(s).find(E=>E.key===p),v=e.querySelector(`#note-${p}`);m.querySelectorAll("button").forEach(E=>E.addEventListener("click",()=>{let I=S.options.indexOf(N.settings[i][p]),M=Math.max(0,Math.min(S.options.length-1,I+Number(E.dataset.step)));Mo(i,p,S.options[M],"button")}));let x=m.querySelector("input[type=range]"),R=m.querySelector("input.num");x.addEventListener("input",()=>{let E=S.options[Number(x.value)];R.value=E,N.running||Wh(i,p,E)}),x.addEventListener("change",()=>Mo(i,p,S.options[Number(x.value)],"slider")),R.addEventListener("input",()=>{let E=R.value.replace(/[^0-9.]/g,"").replace(/(\..*)\./g,"$1");E!==R.value&&(R.value=E)});let T=()=>{let E=parseFloat(R.value);if(!Number.isFinite(E)){R.value=N.settings[i][p],N.snapNote={node:i,key:p,text:"Type a number."},v.textContent="Type a number.";return}let I=Wl(S,E);if(N.snapNote=I!==E?{node:i,key:p,text:sy(S,E,I)}:null,I===N.settings[i][p]){R.value=I,v.textContent=N.snapNote?.text??"";return}Mo(i,p,I,"typed",E)};R.addEventListener("keydown",E=>{E.key==="Enter"?(E.preventDefault(),T()):(E.key==="ArrowUp"||E.key==="ArrowDown")&&(E.preventDefault(),m.querySelector(`button[data-step="${E.key==="ArrowUp"?1:-1}"]`).click())}),R.addEventListener("change",T)}}var Vl=null;function Gh(i,e,t,n,s){let r=()=>{Vl&&(ut.log("example",Vl),Vl=null)};if(s==="drag-end"){r();return}t&&(Vl={level:N.levelId,node:i,machine:e,values:{...N.examples[`${N.levelId}/${i}`]},via:s},clearTimeout(Gh.timer),s==="button"||s==="typed"?r():Gh.timer=setTimeout(r,900))}function Mo(i,e,t,n="button",s=null){let r=N.settings[i][e];if(r===t||N.running){N.running&&Yh("Wait for the machine to stop, or press Reset.");return}n!=="typed"&&N.snapNote?.node===i&&N.snapNote.key===e&&(N.snapNote=null),N.settings[i]={...N.settings[i],[e]:t},ut.saveSettings(N.levelId,N.cargoId,Gl(),N.settings),ut.log("set",{level:N.levelId,node:i,machine:N.level.nodes[i],key:e,from:r,to:t,via:n,...s!=null&&s!==t?{typed:s}:{}}),bo({type:"set",node:i}),N.status[i]="untested",N.measured[i]=null,Nn.play("click"),Es(i),Xl(),Eo(),To();let o=n==="typed"?`#t-${e}`:n==="slider"?`#v-${e}`:null;o&&we(o)?.focus()}function Yi(i,{keepCamera:e=!1}={}){if(i==null||i>=N.level.nodes.length)return;let t=N.sim?.preview!=null;N.selected=i,!N.running&&(t||zf()!=null)&&Es(),ut.log("select",{level:N.levelId,node:i,machine:N.level.nodes[i]}),bo({type:"select",node:i}),Xl(),Eo(),To(),!N.running&&!e&&Ze?.focusNode(i),we("#coach").hidden=!0}function ql(){N.selected=null,we("#panel").hidden=!0,So=null,N.sim?.preview!=null&&!N.running&&Es(),Eo(),To(),Zl()}function Vf(i){N.running||(Dn(),N.sim=wo("test",i),Ze?.updateContraption(N.sim,null),N.sim.start(),N.running={kind:"test",node:i,started:performance.now()},Nn.play("test"),Ze&&(Ze.userMoved=!1,Ze.follow=!1),Ze?.focusNode(i),wi(`Testing machine ${i+1}: ${Lt[N.level.nodes[i]].title}\u2026`),Yl())}function Xh(){if(!N.running){if(Dn(),ql(),N.sim=wo("run"),Ze?.updateContraption(N.sim,null),N.sim.start(),N.running={kind:"run",started:performance.now()},Nn.play("test"),Ze){Ze.userMoved=!1,Ze.follow=we("#cam-follow").getAttribute("aria-pressed")==="true";let i=N.sim.world.cargo;Ze.animateTo(Ze.viewFor(i.x-2.5,i.x+2.5,i.y-1.6,i.y+1.6,{azimuth:.3,polar:.25}))}wi("Here goes\u2026"),Yl()}}function _r(){Dn(),Es(),wi("Reset. Ready to run."),Yl()}function Yl(){let i=!!N.running;we("#run").disabled=i,we("#panel #test-part")&&(we("#panel #test-part").disabled=i)}function Gf(){let i=N.sim;if(i)for(let e of i.events.splice(0))if(e.type==="impact")e.tag==="ground"||e.speed>3?(Ze?.puff(e.x,e.y-.1),Nn.play("bonk")):e.speed>1.6&&Nn.play("clank");else if(e.type==="phase"){let t=zt[N.cargoId].name,n=e.node+1,s={arming:`Machine ${n}: the striped gate holds ${t} in, and the kicker flips up behind.`,kicking:`Machine ${n}: the gate drops and the kicker pushes ${t} toward the doorway!`}[e.phase]??(e.phase==="stopped"&&N.level.nodes[e.node]==="wheel"?`Machine ${n}: the crank stopped, so the striped exit door slides open.`:null);s&&wi(s)}else e.type==="arm"&&N.running?.kind==="run"?wi(`Machine ${e.node+1}: ${Lt[N.level.nodes[e.node]].title}`):e.type==="fail"?(Nn.play("fail"),N.cargoId==="chicken"&&setTimeout(()=>Nn.play("cluck"),250)):e.type==="success"?(Nn.play(N.running?.kind==="run"?"fanfare":"success"),N.cargoId==="llama"&&setTimeout(()=>Nn.play("hum"),300),N.running?.kind==="run"&&Ze?.confetti(i.world.cargo.x,i.world.cargo.y)):e.type==="done"&&oy(e.result)}function ry(i,e,t){let n=t?.measured;return n?n.liftCm!=null?`The carrier lifted ${et(n.liftCm,1)} cm. The doorway is ${n.targetCm} cm up.`:n.wheelTurns!=null?`The wheel turned ${nt(n.wheelTurns)} turns. The exit door is at ${nt(n.exitTurns)} turn.`:n.turns!=null?n.through?"The ball dropped through both holes.":`The top gear turned ${n.turns} times and the holes never lined up.`:"":""}function oy(i){let e=N.running;if(N.running=null,Yl(),wi(i?.status==="success"?"":"Press Reset or Try Again to put the passenger back."),!i||!e)return;let t=Math.round((performance.now()-e.started)/100)/10;if(e.kind==="test"){let n=e.node,s=N.level.nodes[n];N.status[n]=i.status==="success"?"pass":"fail",N.measured[n]=ry(s,N.configs[n],i)||(i.status==="success"?"It worked!":i.text),ut.log("test-part",{level:N.levelId,cargo:N.cargoId,node:n,machine:s,settings:N.settings[n],result:i.status,code:i.code??null,reason:i.text??null,measured:i.measured??null,seconds:t}),bo({type:"test-part",node:n,result:i.status}),N.selected===n?Xl():Yi(n),Vh(i.status==="success"?{good:!0,title:"That Part Works!",text:`Machine ${n+1} passed the ${zt[N.cargoId].kind.toLowerCase()} along. ${N.measured[n]}`,buttons:[["Next Machine",()=>{Dn(),Yi(Math.min(n+1,N.level.nodes.length-1))}],["Close",Dn]]}:{good:!1,title:"Not Quite!",text:`${i.text}`,sub:N.mode==="challenge"&&!N.revealed.has(n)?"Check your math, or press Show My Math for a hint.":"Look at the math box and try a different setting.",buttons:[["Try Again",()=>{Dn(),_r()}]]})}else if(i.status==="success"){N.status=N.status.map(()=>"pass"),ut.log("run",{level:N.levelId,cargo:N.cargoId,settings:N.settings,result:"success",seconds:t}),bo({type:"run",result:"success"});let n=!ut.isComplete(N.levelId,N.cargoId);ut.markComplete(N.levelId,N.cargoId),N.mode!=="free"&&ut.log("level-complete",{level:N.levelId,cargo:N.cargoId,first:n});let s=N.mode==="challenge"?gr[gr.indexOf(N.levelId)+1]:N.levelId==="tutorial"?"level1":null,r=Object.keys(zt).find(a=>!ut.isComplete(N.levelId,a)),o=[];s&&o.push([`Go To ${_o[s].subtitle}`,()=>{N.mode!=="challenge"?Ao("challenge",s):qi(s)}]),r&&N.mode!=="free"&&o.push([`Try The ${zt[r].kind}`,()=>qh(r)]),o.push(["Watch Again",()=>{Dn(),_r(),Xh()}],["Close",Dn]),Vh({good:!0,title:N.mode==="free"?"Delivered!":`${N.level.title} Complete!`,text:`${zt[N.cargoId].title} made it through every machine to the goal!`,buttons:o}),wi("Success! \u{1F389}")}else{let n=i.nodeIndex;n!=null&&(N.status[n]="fail"),ut.log("run",{level:N.levelId,cargo:N.cargoId,settings:N.settings,result:"fail",failedAt:n,code:i.code??null,reason:i.text??null,seconds:t}),bo({type:"run",result:"fail"}),Vh({good:!1,title:"Crash! Oh No!",text:n!=null?`Machine ${n+1} (${Lt[N.level.nodes[n]].title}): ${i.text}`:i.text,buttons:[[`Open Machine ${n+1}`,()=>{Dn(),_r(),Yi(n)}],["Try Again",()=>{Dn(),_r()}]]}),wi("The chain reaction stopped. Fix that machine and try again.")}Eo(),To()}function Vh({good:i,title:e,text:t,sub:n,buttons:s}){let r=we("#result");r.className=`glass ${i?"good":"bad"}`,r.innerHTML=`<h2>${ot(e)}</h2><p>${ot(t)}</p>${n?`<p class="fine">${ot(n)}</p>`:""}<div class="buttons"></div>`;let o=r.querySelector(".buttons");s.forEach(([a,l],c)=>{let h=document.createElement("button");h.textContent=a,c===0&&(h.className="primary"),h.addEventListener("click",l),o.append(h)}),r.hidden=!1,o.querySelector("button")?.focus({preventScroll:!0})}function Dn(){we("#result").hidden=!0}function Zl(){let i=we("#coach");if(N.mode!=="learn"||N.levelId!=="tutorial"||N.selected!=null){i.hidden=!0;return}let e=Math.min(N.coachStep,Wi.length-1),t=Wi[e];i.innerHTML=`<p class="eyebrow">Tutorial \xB7 Step ${e+1} of ${Wi.length}</p><div class="coach-progress">${Wi.map((n,s)=>`<i class="${s<e?"done":s===e?"now":""}"></i>`).join("")}</div><h2>${ot(t.title)}</h2>${t.body()}${t.hint?`<p class="coach-hint">\u{1F4A1} ${ot(t.hint)}</p>`:""}
    <div class="coach-nav">${e>0?'<button id="coach-back" class="small">Back</button>':""}${t.next?'<button id="coach-next" class="primary">Next</button>':""}${t.finish?'<button id="coach-done" class="primary">Go To Challenge Level 1</button>':""}</div>`,i.hidden=!1,i.querySelector("#coach-next")?.addEventListener("click",()=>Wf()),i.querySelector("#coach-back")?.addEventListener("click",()=>{N.coachStep=Math.max(0,e-1),yt.coachStep=N.coachStep,$i(),Zl()}),i.querySelector("#coach-done")?.addEventListener("click",()=>Ao("challenge","level1"))}function Wf(){N.coachStep=Math.min(Wi.length-1,N.coachStep+1),yt.coachStep=N.coachStep,$i(),ut.log("tutorial-step",{level:"tutorial",step:N.coachStep,title:Wi[N.coachStep].title}),Zl()}function bo(i){if(N.mode!=="learn"||N.levelId!=="tutorial")return;Wi[N.coachStep]?.wait?.(i)&&Wf()}function Ao(i,e){N.mode=i,ut.log("mode",{mode:i}),N.variant=0,qi(i==="learn"?"tutorial":i==="challenge"?gr.includes(e)?e:gr.find(t=>!ut.anyComplete(t))??"level1":e?.startsWith("free-")&&Lt[e.slice(5)]?e:"free-seesaw"),i==="challenge"&&!e&&$l(),i==="free"&&!e&&$l()}function qh(i){N.running||(ut.log("cargo",{level:N.levelId,cargo:i}),Nn.play(zt[i].sound),qi(N.levelId,{cargoId:i,keepCamera:!0}),Yh(`${zt[i].title} weighs ${zt[i].weight} N. The numbers changed: redo your math!`))}function $l(){let i=we("#level-dialog"),e=we("#level-cards"),t=n=>Object.keys(zt).map(s=>`<span title="${ot(zt[s].kind)}${ut.isComplete(n,s)?" complete":""}" style="opacity:${ut.isComplete(n,s)?1:.25}">${{ball:"\u{1F3D3}",chicken:"\u{1F414}",llama:"\u{1F999}"}[s]}</span>`).join(" ");if(N.mode==="free"){we("#level-dialog-eyebrow").textContent="Free Play",we("#level-dialog-title").textContent="Choose A Machine To Explore";let n="";for(let s of["lever","pulley","gear"])n+=`<h3 class="card-group">${Dh[s].title}s</h3>`,n+=gf.filter(r=>Lt[r].family===s).map(r=>`<button class="card fam-${s}" data-level="free-${r}"><strong>${ot(Lt[r].title)}</strong><span>${ot(Lt[r].subtitle)}</span><span>${ot(Lt[r].blurb)}</span></button>`).join("");e.innerHTML=n}else we("#level-dialog-eyebrow").textContent="Challenge",we("#level-dialog-title").textContent="Choose A Level",e.innerHTML=gr.map(n=>{let s=_o[n];return`<button class="card" data-level="${n}"><span class="eyebrow">${ot(s.subtitle)} \xB7 ${s.nodes.length} machines</span><strong>${ot(s.title)}</strong><span>${ot(s.blurb)}</span><span class="badges">${t(n)}</span></button>`}).join("");e.querySelectorAll("[data-level]").forEach(n=>n.addEventListener("click",()=>{i.close(),qi(n.dataset.level)})),i.showModal()}function $f(i=null){ut.log("reference",{term:i});let e=we("#reference-dialog");we("#ref-search").value="",Oh(we("#ref-body"),"",i),e.open||e.showModal()}var Of=null;function Yh(i){let e=we("#toast");e.textContent=i,e.classList.add("show"),clearTimeout(Of),Of=setTimeout(()=>e.classList.remove("show"),3600)}function wi(i){we("#status").textContent=i}function ay(){we("#session-id").textContent=ut.id}async function ly(){let{text:i,filename:e}=await ut.exportFile(Xi?{fullId:Xi.fullId,version:Xi.version}:{fullId:"development"}),t=URL.createObjectURL(new Blob([i],{type:"application/octet-stream"})),n=document.createElement("a");n.href=t,n.download=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3),Yh(`Saved ${e}. Turn it in on Google Classroom.`)}function cy(){ws(".modes button").forEach(i=>i.addEventListener("click",()=>{!N.running&&i.dataset.mode!==N.mode?Ao(i.dataset.mode):i.dataset.mode===N.mode&&N.mode!=="learn"&&$l()})),ws(".cargo-pick button").forEach(i=>i.addEventListener("click",()=>{i.dataset.cargo!==N.cargoId&&qh(i.dataset.cargo)})),we("#chips").addEventListener("click",i=>{let e=i.target.closest("[data-node]");e&&Yi(Number(e.dataset.node))}),we("#change-level").addEventListener("click",()=>{N.mode==="learn"?(N.coachStep=0,yt.coachStep=0,$i(),qi("tutorial")):$l()}),we("#run").addEventListener("click",Xh),we("#reset").addEventListener("click",_r),ws(".speed button").forEach(i=>i.addEventListener("click",()=>{N.speed=Number(i.dataset.speed),ws(".speed button").forEach(e=>e.setAttribute("aria-pressed",String(e===i)))})),we("#cam-home").addEventListener("click",()=>{Ze&&(Ze.userMoved=!0,Ze.homeView())}),we("#cam-side").addEventListener("click",()=>{Ze&&(Ze.userMoved=!0,Ze.sideView())}),we("#cam-in").addEventListener("click",()=>Ze?.zoom(.75)),we("#cam-out").addEventListener("click",()=>Ze?.zoom(1.33)),we("#cam-follow").addEventListener("click",i=>{let e=i.currentTarget.getAttribute("aria-pressed")!=="true";i.currentTarget.setAttribute("aria-pressed",String(e)),Ze&&(Ze.follow=e&&!!N.running,Ze.userMoved=!1)}),we("#open-reference").addEventListener("click",()=>$f()),we("#ref-search").addEventListener("input",i=>Oh(we("#ref-body"),i.target.value)),we("#open-help").addEventListener("click",()=>we("#help-dialog").showModal()),we("#fullscreen").addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}),ws("dialog .dialog-close").forEach(i=>i.addEventListener("click",()=>i.closest("dialog").close())),we("#download-log").addEventListener("click",ly),we("#start-form").addEventListener("submit",()=>{yt.introSeen=!0,$i(),ut.log("intro-closed")}),we("#reduced").checked=!!yt.reduced,document.body.classList.toggle("reduced",!!yt.reduced),we("#reduced").addEventListener("change",i=>{yt.reduced=i.target.checked,$i(),document.body.classList.toggle("reduced",yt.reduced)}),we("#mute").checked=!!yt.muted,Nn.muted=!!yt.muted,we("#mute").addEventListener("change",i=>{yt.muted=i.target.checked,Nn.muted=yt.muted,$i()}),we("#build-details").addEventListener("click",()=>{we("#build-info").textContent=Xi?Object.entries(Xi).map(([i,e])=>`${i}: ${e}`).join(`
`):"Development copy (not a numbered build).",we("#build-dialog").showModal()}),document.addEventListener("keydown",i=>{i.target.closest?.("input, dialog")||i.key==="Escape"&&N.selected!=null&&ql()}),document.addEventListener("visibilitychange",()=>{ut.log("visibility",{hidden:document.hidden}),ut.save()}),window.addEventListener("pagehide",()=>ut.save()),setInterval(()=>{ut.dirty&&ut.save()},5e3)}function Xf(){if(!Ze)return;let i=we("#panel").hidden?we("#coach").hidden?null:we("#coach"):we("#panel"),e=we("#levelbar").getBoundingClientRect().bottom+14,t=window.innerHeight-we("#actionbar").getBoundingClientRect().top+6,n=!!i&&window.innerWidth>860;document.body.classList.toggle("with-side",n),Ze.setInsets({left:n?i.getBoundingClientRect().right+10:0,top:e,bottom:t})}var kf=performance.now();function qf(i){let e=Math.min(.1,(i-kf)/1e3);kf=i,Qv(),!N.running&&N.sim?.preview!=null&&N.sim.previewStep(e),N.running&&N.sim&&(N.sim.advance(e*N.speed),Gf()),Ze&&(Xf(),Ze.frameSim(e),N.running||(Ze.follow=!1),Ze.render(e),ny()),So&&!we("#panel").hidden&&So.update(i/1e3,!!yt.reduced),requestAnimationFrame(qf)}window.__app={loadLevel:qi,setMode:Ao,selectNode:Yi,setVar:Mo,testPart:Vf,runAll:Xh,resetRun:_r,switchCargo:qh,state:N,session:ut,MACHINES:Lt,rebuild:Es};window.__advance=i=>{for(let e=0;e<i&&N.running;e+=.05)N.sim.advance(.05),Gf();return N.sim?.result??null};cy();ay();Xi&&console.info(`THE GREAT CONTRAPTION ${Xi.fullId}`);Ao(N.mode,N.mode==="learn"?"tutorial":N.levelId);yt.introSeen||we("#start-dialog").showModal();requestAnimationFrame(qf);

var _t={fullId:"0.1.0_Unassigned_release_build-006_20261129T201251Z_g50982ccbbfa5_web",version:"0.1.0",codename:"Unassigned",builtAtUtc:"2026-11-29T20:12:51.500Z",sourceRevision:"50982ccbbfa50bdc62fbcb7d1972457913bdeb03",sourceDirty:!1};var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bu=0,Lc=1,Su=2;var Dc=1,Sa=2,Yn=3,hi=0,nn=1,un=2,fi=0,ns=1,Nc=2,Uc=3,Fc=4,wu=5,Ii=100,Eu=101,Tu=102,Au=103,Ru=104,Cu=200,Pu=201,Iu=202,Lu=203,Jo=204,Ko=205,Du=206,Nu=207,Uu=208,Fu=209,Ou=210,ku=211,Bu=212,zu=213,Hu=214,wa=0,Ea=1,Ta=2,is=3,Aa=4,Ra=5,Ca=6,Pa=7,Oc=0,Vu=1,Gu=2,pi=0,Wu=1,$u=2,Xu=3,Ia=4,qu=5,Yu=6,Zu=7;var kc=300,hs=301,us=302,La=303,Da=304,so=306,Li=1e3,Pi=1001,jo=1002,An=1003,Ju=1004;var ro=1005;var kn=1006,Na=1007;var Bi=1008;var Gn=1009,Bc=1010,zc=1011,Ks=1012,Ua=1013,zi=1014,Zn=1015,js=1016,Fa=1017,Oa=1018,Qs=1020,Hc=35902,Vc=35899,Gc=1021,Wc=1022,Cn=1023,Bs=1026,er=1027,$c=1028,ka=1029,Xc=1030,Ba=1031;var za=1033,oo=33776,ao=33777,lo=33778,co=33779,Ha=35840,Va=35841,Ga=35842,Wa=35843,$a=36196,Xa=37492,qa=37496,Ya=37808,Za=37809,Ja=37810,Ka=37811,ja=37812,Qa=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,hl=36495,ul=36283,dl=36284,fl=36285,pl=36286;var Rr=2300,Qo=2301,Zo=2302,vc=2400,Mc=2401,bc=2402;var Ku=3200,ju=3201;var qc=0,Qu=1,mi="",Ut="srgb",ss="srgb-linear",Cr="linear",ft="srgb";var es=7680;var Sc=519,ed=512,td=513,nd=514,Yc=515,id=516,sd=517,rd=518,od=519,wc=35044;var Zc="300 es",On=2e3,Pr=2001;var $n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,wr=Math.PI/180,zs=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Jc(i,e){return(i%e+e)%e}function Jf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kf(i,e,t){return i!==e?(t-i)/(e-i):0}function Er(i,e,t){return(1-t)*i+t*e}function jf(i,e,t,n){return Er(i,e,1-Math.exp(-t*n))}function Qf(i,e=1){return e-Math.abs(Jc(i,e*2)-e)}function ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function np(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ip(i,e){return i+Math.random()*(e-i)}function sp(i){return i*(.5-Math.random())}function rp(i){i!==void 0&&(Jh=i);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function op(i){return i*wr}function ap(i){return i*zs}function lp(i){return(i&i-1)===0&&i!==0}function cp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function up(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Os(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tr={DEG2RAD:wr,RAD2DEG:zs,generateUUID:ds,clamp:je,euclideanModulo:Jc,mapLinear:Jf,inverseLerp:Kf,lerp:Er,damp:jf,pingpong:Qf,smoothstep:ep,smootherstep:tp,randInt:np,randFloat:ip,randFloatSpread:sp,seededRandom:rp,degToRad:op,radToDeg:ap,isPowerOfTwo:lp,ceilPowerOfTwo:cp,floorPowerOfTwo:hp,setQuaternionFromProperEuler:up,normalize:Qt,denormalize:Os},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),A=Math.atan2(R,p*S);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}let x=a*S;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new F,Kh=new Rn,Ze=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],v=s[4],x=s[7],R=s[2],A=s[5],E=s[8];return r[0]=o*_+a*S+l*R,r[3]=o*m+a*v+l*A,r[6]=o*p+a*x+l*E,r[1]=c*_+h*S+u*R,r[4]=c*m+h*v+u*A,r[7]=c*p+h*x+u*E,r[2]=d*_+f*S+g*R,r[5]=d*m+f*v+g*A,r[8]=d*p+f*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new Ze;function Kc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){let i=Ir("canvas");return i.style.display="block",i}var jh={};function Hs(i){i in jh||(jh[i]=!0,console.warn(i))}function ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ss]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var lt=dp();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=Ir("canvas")),Es.width=e.width,Es.height=e.height;let s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fp=0,Vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kl(s[o].image)):r.push(Kl(s[o]))}else r=Kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pp=0,jl=new F,an=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=kn,o=Bi,a=Cn,l=Gn,c=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ds(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=kc;an.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,R=(p+1)/2,A=(h+d)/4,E=(u+_)/4,P=(g+m)/4;return v>x&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=E/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=P/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new an(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),Co.subVectors(this.max,yr),Ts.subVectors(e.a,yr),As.subVectors(e.b,yr),Rs.subVectors(e.c,yr),Si.subVectors(As,Ts),wi.subVectors(Rs,As),Ji.subVectors(Ts,Rs);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Ji.z,Ji.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Ji.z,0,-Ji.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Ji.y,Ji.x,0];return!Ql(t,Ts,As,Rs,Co)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,Ts,As,Rs,Co))?!1:(Po.crossVectors(Si,wi),t=[Po.x,Po.y,Po.z],Ql(t,Ts,As,Rs,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new F,new F,new F,new F,new F,new F,new F,new F],Nn=new F,Ro=new Di,Ts=new F,As=new F,Rs=new F,Si=new F,wi=new F,Ji=new F,yr=new F,Co=new F,Po=new F,Ki=new F;function Ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mp=new Di,vr=new F,ec=new F,Gs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(ec)),this.expandByPoint(vr.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new F,tc=new F,Io=new F,Ei=new F,nc=new F,Lo=new F,ic=new F,rs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=Ei.dot(this.direction),l=-Ei.dot(Io),c=Ei.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(Io,d),f}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){nc.subVectors(t,e),Lo.subVectors(n,e),ic.crossVectors(nc,Lo);let o=this.direction.dot(ic),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let l=a*this.direction.dot(Lo.crossVectors(Ei,Lo));if(l<0)return null;let c=a*this.direction.dot(nc.cross(Ei));if(c<0||l+c>o)return null;let h=-a*Ei.dot(ic);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,xp)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ti.crossVectors(n,xn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ti.crossVectors(n,xn)),Ti.normalize(),Do.crossVectors(xn,Ti),s[0]=Ti.x,s[4]=Do.x,s[8]=xn.x,s[1]=Ti.y,s[5]=Do.y,s[9]=xn.y,s[2]=Ti.z,s[6]=Do.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],v=n[7],x=n[11],R=n[15],A=s[0],E=s[4],P=s[8],y=s[12],M=s[1],T=s[5],N=s[9],k=s[13],H=s[2],B=s[6],I=s[10],U=s[14],O=s[3],K=s[7],J=s[11],Z=s[15];return r[0]=o*A+a*M+l*H+c*O,r[4]=o*E+a*T+l*B+c*K,r[8]=o*P+a*N+l*I+c*J,r[12]=o*y+a*k+l*U+c*Z,r[1]=h*A+u*M+d*H+f*O,r[5]=h*E+u*T+d*B+f*K,r[9]=h*P+u*N+d*I+f*J,r[13]=h*y+u*k+d*U+f*Z,r[2]=g*A+_*M+m*H+p*O,r[6]=g*E+_*T+m*B+p*K,r[10]=g*P+_*N+m*I+p*J,r[14]=g*y+_*k+m*U+p*Z,r[3]=S*A+v*M+x*H+R*O,r[7]=S*E+v*T+x*B+R*K,r[11]=S*P+v*N+x*I+R*J,r[15]=S*y+v*k+x*U+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,R=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,A=t*S+n*v+s*x+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=S*E,e[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*E,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*E,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*E,e[4]=v*E,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*E,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*E,e[8]=x*E,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*E,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*E,e[12]=R*E,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*E,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,S=l*c,v=l*h,x=l*u,R=n.x,A=n.y,E=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+x)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+v)*E,s[9]=(m-S)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),a=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);let c=1/r,h=1/o,u=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=On,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===On)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Pr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=On,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===On)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Pr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cs=new F,Un=new Ct,gp=new F(0,0,0),xp=new F(1,1,1),Ti=new F,Do=new F,xn=new F,tu=new Ct,nu=new Rn,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_p=0,iu=new F,Ps=new Rn,oi=new Ct,No=new F,Mr=new F,yp=new F,vp=new Rn,su=new F(1,0,0),ru=new F(0,1,0),ou=new F(0,0,1),au={type:"added"},Mp={type:"removed"},Is={type:"childadded",child:null},sc={type:"childremoved",child:null},qt=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Bn,n=new Rn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Ze}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Mr,No,this.up):oi.lookAt(No,Mr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(oi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),Is.child=e,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mp),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new F(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new F,ai=new F,rc=new F,li=new F,Ls=new F,Ds=new F,lu=new F,oc=new F,ac=new F,lc=new F,cc=new Pt,hc=new Pt,uc=new Pt,Ci=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ai.subVectors(n,t),rc.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(ai),l=Fn.dot(rc),c=ai.dot(ai),h=ai.dot(rc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ai.subVectors(e,t),Fn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Ds.subVectors(r,n),oc.subVectors(e,n);let l=Ls.dot(oc),c=Ds.dot(oc);if(l<=0&&c<=0)return t.copy(n);ac.subVectors(e,s);let h=Ls.dot(ac),u=Ds.dot(ac);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ls,o);lc.subVectors(e,r);let f=Ls.dot(lc),g=Ds.dot(lc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ds,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return lu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(lu,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Jc(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dc(o,r,e+1/3),this.g=dc(o,r,e),this.b=dc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return lt.workingToColorSpace($t.copy(this),e),Math.round(je($t.r*255,0,255))*65536+Math.round(je($t.g*255,0,255))*256+Math.round(je($t.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ut){lt.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Uo);let n=Er(Ai.h,Uo.h,t),s=Er(Ai.s,Uo.s,t),r=Er(Ai.l,Uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new st;st.NAMES=cd;var bp=0,Ni=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=ns,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Ko,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zn=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new F,Fo=new de,Sp=0,yn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Os(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Os(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Os(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Os(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wc&&(e.usage=this.usage),e}};var Dr=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nr=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},wp=0,Tn=new Ct,fc=new qt,Ns=new F,_n=new Di,br=new Di,Vt=new F,ln=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kc(e)?Nr:Dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(_n.min,br.min),_n.expandByPoint(Vt),Vt.addVectors(_n.max,br.max),_n.expandByPoint(Vt)):(_n.expandByPoint(br.min),_n.expandByPoint(br.max))}_n.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vt.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(e,c),Vt.add(Ns)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new F,l[P]=new F;let c=new F,h=new F,u=new F,d=new de,f=new de,g=new de,_=new F,m=new F;function p(P,y,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),a[P].add(_),a[y].add(_),a[M].add(_),l[P].add(m),l[y].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,y=S.length;P<y;++P){let M=S[P],T=M.start,N=M.count;for(let k=T,H=T+N;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new F,x=new F,R=new F,A=new F;function E(P){R.fromBufferAttribute(s,P),A.copy(R);let y=a[P];v.copy(y),v.sub(R.multiplyScalar(R.dot(y))).normalize(),x.crossVectors(A,y);let T=x.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,T)}for(let P=0,y=S.length;P<y;++P){let M=S[P],T=M.start,N=M.count;for(let k=T,H=T+N;k<H;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new yn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new Ct,ji=new rs,Oo=new Gs,hu=new F,ko=new F,Bo=new F,zo=new F,pc=new F,Ho=new F,uu=new F,Vo=new F,ze=class extends qt{constructor(e=new ln,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(pc.fromBufferAttribute(u,e),o?Ho.addScaledVector(pc,h):Ho.addScaledVector(pc.sub(t),h))}t.add(Ho)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Oo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Oo,hu)===null||ji.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),ji.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,R=v;x<R;x+=3){let A=a.getX(x),E=a.getX(x+1),P=a.getX(x+2);s=Go(this,p,e,n,c,h,u,A,E,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Go(this,o,e,n,c,h,u,S,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,R=v;x<R;x+=3){let A=x,E=x+1,P=x+2;s=Go(this,p,e,n,c,h,u,A,E,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=m,v=m+1,x=m+2;s=Go(this,o,e,n,c,h,u,S,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ep(i,e,t,n,s,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===hi,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function Go(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ko),i.getVertexPosition(l,Bo),i.getVertexPosition(c,zo);let h=Ep(i,e,t,n,ko,Bo,zo,uu);if(h){let u=new F;Ci.getBarycoord(uu,ko,Bo,zo,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new de)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};Ci.getNormal(ko,Bo,zo,d.normal),h.face=d,h.barycoord=u}return h}var cn=class i extends ln{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function g(_,m,p,S,v,x,R,A,E,P,y){let M=x/E,T=R/P,N=x/2,k=R/2,H=A/2,B=E+1,I=P+1,U=0,O=0,K=new F;for(let J=0;J<I;J++){let Z=J*T-k;for(let ae=0;ae<B;ae++){let Pe=ae*M-N;K[_]=Pe*S,K[m]=Z*v,K[p]=H,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(ae/E),u.push(1-J/P),U+=1}}for(let J=0;J<P;J++)for(let Z=0;Z<E;Z++){let ae=d+Z+B*J,Pe=d+Z+B*(J+1),ve=d+(Z+1)+B*(J+1),Te=d+(Z+1)+B*J;l.push(ae,Pe,Te),l.push(Pe,ve,Te),O+=6}a.addGroup(f,O,y),f+=O,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Tp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var hd={clone:fs,merge:Yt},Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ur=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new F,du=new de,fu=new de,Xt=class extends Ur{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,du,fu),t.subVectors(fu,du)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Us=-90,Fs=1,ia=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Us,Fs,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Us,Fs,e,t);r.layers=this.layers,this.add(r);let o=new Xt(Us,Fs,e,t);o.layers=this.layers,this.add(o);let a=new Xt(Us,Fs,e,t);a.layers=this.layers,this.add(a);let l=new Xt(Us,Fs,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Us,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fr=class extends an{constructor(e=[],t=hs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:fi});r.uniforms.tEquirect.value=t;let o=new ze(s,r),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=kn),new ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},nt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cp={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Or=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new st(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var mc=new F,Pp=new F,Ip=new Ze,en=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mc.subVectors(n,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ip.getNormalMatrix(e),s=this.coplanarPoint(mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new Gs,Lp=new de(.5,.5),Wo=new F,Xs=class{constructor(e=new en,t=new en,n=new en,s=new en,r=new en,o=new en){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],v=r[13],x=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,p-g,R-S).normalize(),s[1].setComponents(c+o,f+h,p+g,R+S).normalize(),s[2].setComponents(c+a,f+u,p+_,R+v).normalize(),s[3].setComponents(c-a,f-u,p-_,R-v).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,R-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,R-x).normalize(),t===On)s[5].setComponents(c+l,f+d,p+m,R+x).normalize();else if(t===Pr)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=Lp.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wo.x=s.normal.x>0?e.max.x:e.min.x,Wo.y=s.normal.y>0?e.max.y:e.min.y,Wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ui=class extends an{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Br=class extends an{constructor(e,t,n=zi,s,r,o,a=An,l=An,c,h=Bs,u=1){if(h!==Bs&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zr=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Hr=class i extends ln{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},os=class i extends ln{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(f,2));function S(){let x=new F,R=new F,A=0,E=(t-e)/n;for(let P=0;P<=r;P++){let y=[],M=P/r,T=M*(t-e)+e;for(let N=0;N<=s;N++){let k=N/s,H=k*l+a,B=Math.sin(H),I=Math.cos(H);R.x=T*B,R.y=-M*n+m,R.z=T*I,u.push(R.x,R.y,R.z),x.set(B,E,I).normalize(),d.push(x.x,x.y,x.z),f.push(k,1-M),y.push(g++)}_.push(y)}for(let P=0;P<s;P++)for(let y=0;y<r;y++){let M=_[y][P],T=_[y+1][P],N=_[y+1][P+1],k=_[y][P+1];(e>0||y!==0)&&(h.push(M,T,k),A+=3),(t>0||y!==r-1)&&(h.push(T,N,k),A+=3)}c.addGroup(p,A,0),p+=A}function v(x){let R=g,A=new de,E=new F,P=0,y=x===!0?e:t,M=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let T=g;for(let N=0;N<=s;N++){let H=N/s*l+a,B=Math.cos(H),I=Math.sin(H);E.x=y*I,E.y=m*M,E.z=y*B,u.push(E.x,E.y,E.z),d.push(0,M,0),A.x=B*.5+.5,A.y=I*.5*M+.5,f.push(A.x,A.y),g++}for(let N=0;N<s;N++){let k=R+N,H=T+N;x===!0?h.push(H,H+1,k):h.push(H+1,H,k),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},di=class i extends os{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qs=class extends tn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ra=class extends qs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $o=new F,gc=new Qc,xc=new Qc,_c=new Qc,oa=class extends tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),c=$o);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),gc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),xc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),_c.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_c.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(gc.calc(l),xc.calc(l),_c.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Dp(i,e){let t=1-i;return t*t*e}function Np(i,e){return 2*(1-i)*i*e}function Up(i,e){return i*i*e}function Tr(i,e,t,n){return Dp(i,e)+Np(i,t)+Up(i,n)}function Fp(i,e){let t=1-i;return t*t*t*e}function Op(i,e){let t=1-i;return 3*t*t*i*e}function kp(i,e){return 3*(1-i)*i*i*e}function Bp(i,e){return i*i*i*e}function Ar(i,e,t,n,s){return Fp(i,e)+Op(i,t)+kp(i,n)+Bp(i,s)}var Vr=class extends tn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends tn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y),Ar(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class extends tn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends tn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends tn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends tn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y),Tr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(pu(a,l.x,c.x,h.x,u.x),pu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:oa,CubicBezierCurve:Vr,CubicBezierCurve3:aa,EllipseCurve:qs,LineCurve:Gr,LineCurve3:la,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:$r,SplineCurve:Xr}),ha=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ca[s.type]().fromJSON(s))}return this}},qn=class extends ha{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gr(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wr(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Vr(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new qs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},as=class extends qn{constructor(e){super(e),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qn().fromJSON(s))}return this}};function zp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ud(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$p(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return qr(r,o,t,a,l,c,0),o}function ud(i,e,t,n,s){let r;if(s===nm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mu(o/n|0,i[o],i[o+1],r);return r&&Ys(r,r.next)&&(Zr(r),r=r.next),r}function ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ys(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vp(i,n,s,r):Hp(i)){e.push(l.i,i.i,c.i),Zr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Gp(ls(i),e),qr(i,e,t,n,s,r,2)):o===2&&Wp(i,e,t,n,s,r):qr(ls(i),e,t,n,s,r,1);break}}}function Hp(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Sr(s,a,r,l,o,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Rt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),p=Ec(f,g,e,t,n),S=Ec(_,m,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Sr(a,h,l,u,c,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Sr(a,h,l,u,c,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Sr(a,h,l,u,c,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Sr(a,h,l,u,c,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Gp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ys(n,s)&&fd(n,t,t.next,s)&&Yr(n,s)&&Yr(s,n)&&(e.push(n.i,t.i,s.i),Zr(t),Zr(t.next),t=i=s),t=t.next}while(t!==i);return ls(t)}function Wp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qp(o,a)){let l=pd(o,a);o=ls(o,o.next),l=ls(l,l.next),qr(o,e,t,n,s,r,0),qr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $p(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ud(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jp(c))}s.sort(Xp);for(let r=0;r<s.length;r++)t=qp(s[r],t);return t}function Xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qp(i,e){let t=Yp(i,e);if(!t)return e;let n=pd(t,i);return ls(n,n.next),ls(t,t.next)}function Yp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ys(i,t))return t;do{if(Ys(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Yr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Zp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Zp(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function Jp(i,e,t,n){let s=i;do s.z===0&&(s.z=Ec(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kp(s)}function Kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ec(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Sr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&dd(i,e,t,n,s,r,o,a)}function Qp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!em(i,e)&&(Yr(i,e)&&Yr(e,i)&&tm(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||Ys(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ys(i,e){return i.x===e.x&&i.y===e.y}function fd(i,e,t,n){let s=qo(Rt(i,e,t)),r=qo(Rt(i,e,n)),o=qo(Rt(t,n,i)),a=qo(Rt(t,n,e));return!!(s!==r&&o!==a||s===0&&Xo(i,t,e)||r===0&&Xo(i,n,e)||o===0&&Xo(t,i,n)||a===0&&Xo(t,e,n))}function Xo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qo(i){return i>0?1:i<0?-1:0}function em(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&fd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yr(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function tm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pd(i,e){let t=Tc(i.i,i.x,i.y),n=Tc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mu(i,e,t,n){let s=Tc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ac=class{static triangulate(e,t,n=2){return zp(e,t,n)}},ts=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gu(e),xu(n,e);let o=e.length;t.forEach(gu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xu(n,t[l]);let a=Ac.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zs=class i extends ln{constructor(e=new as([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:im,v,x=!1,R,A,E,P;p&&(v=p.getSpacedPoints(h),x=!0,d=!1,R=p.computeFrenetFrames(h,!1),A=new F,E=new F,P=new F),d||(m=0,f=0,g=0,_=0);let y=a.extractPoints(c),M=y.shape,T=y.holes;if(!ts.isClockWise(M)){M=M.reverse();for(let se=0,te=T.length;se<te;se++){let ee=T[se];ts.isClockWise(ee)&&(T[se]=ee.reverse())}}function k(se){let ee=10000000000000001e-36,ne=se[0];for(let ge=1;ge<=se.length;ge++){let le=ge%se.length,xe=se[le],Xe=xe.x-ne.x,We=xe.y-ne.y,C=Xe*Xe+We*We,b=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(ne.x),Math.abs(ne.y)),W=ee*b*b;if(C<=W){se.splice(le,1),ge--;continue}ne=xe}}k(M),T.forEach(k);let H=T.length,B=M;for(let se=0;se<H;se++){let te=T[se];M=M.concat(te)}function I(se,te,ee){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(te,ee)}let U=M.length;function O(se,te,ee){let ne,ge,le,xe=se.x-te.x,Xe=se.y-te.y,We=ee.x-se.x,C=ee.y-se.y,b=xe*xe+Xe*Xe,W=xe*C-Xe*We;if(Math.abs(W)>Number.EPSILON){let j=Math.sqrt(b),oe=Math.sqrt(We*We+C*C),Q=te.x-Xe/j,Ne=te.y+xe/j,pe=ee.x-C/oe,Ie=ee.y+We/oe,Le=((pe-Q)*C-(Ie-Ne)*We)/(xe*C-Xe*We);ne=Q+xe*Le-se.x,ge=Ne+Xe*Le-se.y;let ce=ne*ne+ge*ge;if(ce<=2)return new de(ne,ge);le=Math.sqrt(ce/2)}else{let j=!1;xe>Number.EPSILON?We>Number.EPSILON&&(j=!0):xe<-Number.EPSILON?We<-Number.EPSILON&&(j=!0):Math.sign(Xe)===Math.sign(C)&&(j=!0),j?(ne=-Xe,ge=xe,le=Math.sqrt(b)):(ne=xe,ge=Xe,le=Math.sqrt(b/2))}return new de(ne/le,ge/le)}let K=[];for(let se=0,te=B.length,ee=te-1,ne=se+1;se<te;se++,ee++,ne++)ee===te&&(ee=0),ne===te&&(ne=0),K[se]=O(B[se],B[ee],B[ne]);let J=[],Z,ae=K.concat();for(let se=0,te=H;se<te;se++){let ee=T[se];Z=[];for(let ne=0,ge=ee.length,le=ge-1,xe=ne+1;ne<ge;ne++,le++,xe++)le===ge&&(le=0),xe===ge&&(xe=0),Z[ne]=O(ee[ne],ee[le],ee[xe]);J.push(Z),ae=ae.concat(Z)}let Pe;if(m===0)Pe=ts.triangulateShape(B,T);else{let se=[],te=[];for(let ee=0;ee<m;ee++){let ne=ee/m,ge=f*Math.cos(ne*Math.PI/2),le=g*Math.sin(ne*Math.PI/2)+_;for(let xe=0,Xe=B.length;xe<Xe;xe++){let We=I(B[xe],K[xe],le);me(We.x,We.y,-ge),ne===0&&se.push(We)}for(let xe=0,Xe=H;xe<Xe;xe++){let We=T[xe];Z=J[xe];let C=[];for(let b=0,W=We.length;b<W;b++){let j=I(We[b],Z[b],le);me(j.x,j.y,-ge),ne===0&&C.push(j)}ne===0&&te.push(C)}}Pe=ts.triangulateShape(se,te)}let ve=Pe.length,Te=g+_;for(let se=0;se<U;se++){let te=d?I(M[se],ae[se],Te):M[se];x?(E.copy(R.normals[0]).multiplyScalar(te.x),A.copy(R.binormals[0]).multiplyScalar(te.y),P.copy(v[0]).add(E).add(A),me(P.x,P.y,P.z)):me(te.x,te.y,0)}for(let se=1;se<=h;se++)for(let te=0;te<U;te++){let ee=d?I(M[te],ae[te],Te):M[te];x?(E.copy(R.normals[se]).multiplyScalar(ee.x),A.copy(R.binormals[se]).multiplyScalar(ee.y),P.copy(v[se]).add(E).add(A),me(P.x,P.y,P.z)):me(ee.x,ee.y,u/h*se)}for(let se=m-1;se>=0;se--){let te=se/m,ee=f*Math.cos(te*Math.PI/2),ne=g*Math.sin(te*Math.PI/2)+_;for(let ge=0,le=B.length;ge<le;ge++){let xe=I(B[ge],K[ge],ne);me(xe.x,xe.y,u+ee)}for(let ge=0,le=T.length;ge<le;ge++){let xe=T[ge];Z=J[ge];for(let Xe=0,We=xe.length;Xe<We;Xe++){let C=I(xe[Xe],Z[Xe],ne);x?me(C.x,C.y+v[h-1].y,v[h-1].x+ee):me(C.x,C.y,u+ee)}}}$(),q();function $(){let se=s.length/3;if(d){let te=0,ee=U*te;for(let ne=0;ne<ve;ne++){let ge=Pe[ne];Ee(ge[2]+ee,ge[1]+ee,ge[0]+ee)}te=h+m*2,ee=U*te;for(let ne=0;ne<ve;ne++){let ge=Pe[ne];Ee(ge[0]+ee,ge[1]+ee,ge[2]+ee)}}else{for(let te=0;te<ve;te++){let ee=Pe[te];Ee(ee[2],ee[1],ee[0])}for(let te=0;te<ve;te++){let ee=Pe[te];Ee(ee[0]+U*h,ee[1]+U*h,ee[2]+U*h)}}n.addGroup(se,s.length/3-se,0)}function q(){let se=s.length/3,te=0;re(B,te),te+=B.length;for(let ee=0,ne=T.length;ee<ne;ee++){let ge=T[ee];re(ge,te),te+=ge.length}n.addGroup(se,s.length/3-se,1)}function re(se,te){let ee=se.length;for(;--ee>=0;){let ne=ee,ge=ee-1;ge<0&&(ge=se.length-1);for(let le=0,xe=h+m*2;le<xe;le++){let Xe=U*le,We=U*(le+1),C=te+ne+Xe,b=te+ge+Xe,W=te+ge+We,j=te+ne+We;$e(C,b,W,j)}}}function me(se,te,ee){l.push(se),l.push(te),l.push(ee)}function Ee(se,te,ee){at(se),at(te),at(ee);let ne=s.length/3,ge=S.generateTopUV(n,s,ne-3,ne-2,ne-1);L(ge[0]),L(ge[1]),L(ge[2])}function $e(se,te,ee,ne){at(se),at(te),at(ne),at(te),at(ee),at(ne);let ge=s.length/3,le=S.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);L(le[0]),L(le[1]),L(le[3]),L(le[1]),L(le[2]),L(le[3])}function at(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function L(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ca[s.type]().fromJSON(s)),new i(n,e.options)}},im={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(d,1-g),new de(_,1-p)]:[new de(a,1-l),new de(h,1-u),new de(f,1-g),new de(m,1-p)]}};function sm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vn=class i extends ln{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let v=0;v<c;v++){let x=v*u-r;g.push(x,-S,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let v=S+c*p,x=S+c*(p+1),R=S+1+c*(p+1),A=S+1+c*p;f.push(v,x,A),f.push(x,R,A)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hn=class i extends ln{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-v),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let v=h[p][S+1],x=h[p][S],R=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&f.push(v,x,A),(p!==n-1||l<Math.PI)&&f.push(x,R,A)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class i extends ln{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Jr=class i extends ln{constructor(e=new $r(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new de,h=new F,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(f,2));function _(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),S(),p()}function m(v){h=e.getPointAt(v/t,h);let x=o.normals[v],R=o.binormals[v];for(let A=0;A<=s;A++){let E=A/s*Math.PI*2,P=Math.sin(E),y=-Math.cos(E);l.x=y*x.x+P*R.x,l.y=y*x.y+P*R.y,l.z=y*x.z+P*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let R=(s+1)*(v-1)+(x-1),A=(s+1)*v+(x-1),E=(s+1)*v+x,P=(s+1)*(v-1)+x;g.push(R,A,P),g.push(A,E,P)}}function S(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)c.x=v/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mn=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ua=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},da=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fa=class extends cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,a=2*t-n;break;case bc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:o=e,l=2*n-t;break;case bc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+S*o[c+R]+v*o[l+R]+x*o[u+R];return r}},pa=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ma=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&rm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Qo;var Ui=class extends bn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Rr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="color";var xa=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="number";var _a=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Kr=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends bn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Rr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="vector";var va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},md=new va,Ma=class{constructor(e){this.manager=e!==void 0?e:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qr=class extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yc=new Ct,_u=new F,yu=new F,Rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yu),t.updateMatrixWorld(),yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var eo=class extends Ur{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cc=class extends Rc{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Cc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ba=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var eh="\\[\\]\\.:\\/",om=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",am="[^"+eh.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",th),cm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),dm=new RegExp("^"+lm+cm+hm+um+"$"),fm=["material","materials","bones","map"],Pc=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(om,"")}static parseTrackName(e){let t=dm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Pc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var vu=new Ct,no=class{constructor(e,t,n=0,s=1/0){this.ray=new rs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(e,t=!0,n=[]){return Ic(e,this,n,t),n.sort(Mu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ic(e[s],this,n,t);return n.sort(Mu),n}};function Mu(i,e){return i.distance-e.distance}function Ic(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ic(r[o],e,t,!0)}}var Js=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var io=class extends $n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function nh(i,e,t,n){let s=pm(n);switch(t){case Gc:return i*e;case $c:return i*e/s.components*s.byteLength;case ka:return i*e/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case Ba:return i*e*2/s.components*s.byteLength;case Wc:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case za:return i*e*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Wa:return Math.max(i,16)*Math.max(e,8)/4;case Ha:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case $a:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(i){switch(i){case Gn:case Bc:return{byteLength:1,components:1};case Ks:case zc:case js:return{byteLength:2,components:1};case Fa:case Oa:return{byteLength:2,components:4};case zi:case Ua:case Zn:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`struct PhysicalMaterial {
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:ym,alphamap_pars_fragment:vm,alphatest_fragment:Mm,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:wm,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Um,color_fragment:Fm,color_pars_fragment:Om,color_pars_vertex:km,color_vertex:Bm,common:zm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Wm,emissivemap_fragment:$m,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Km,envmap_pars_vertex:jm,envmap_physical_pars_fragment:c0,envmap_vertex:Qm,fog_vertex:e0,fog_pars_vertex:t0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:l0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:d0,lights_phong_pars_fragment:f0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:_0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:b0,map_fragment:S0,map_pars_fragment:w0,map_particle_fragment:E0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:L0,morphtarget_vertex:D0,normal_fragment_begin:N0,normal_fragment_maps:U0,normal_pars_fragment:F0,normal_pars_vertex:O0,normal_vertex:k0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:G0,opaque_fragment:W0,packing:$0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Q0,shadowmap_vertex:eg,shadowmask_pars_fragment:tg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:_g,backgroundCube_frag:yg,cube_vert:vg,cube_frag:Mg,depth_vert:bg,depth_frag:Sg,distanceRGBA_vert:wg,distanceRGBA_frag:Eg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ng,meshmatcap_frag:Ug,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:kg,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:Hg,meshtoon_vert:Vg,meshtoon_frag:Gg,points_vert:Wg,points_frag:$g,shadow_vert:Xg,shadow_frag:qg,sprite_vert:Yg,sprite_frag:Zg},ye={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Jn={basic:{uniforms:Yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new st(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Yt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Yt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new st(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Yt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Yt([ye.points,ye.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Yt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Yt([ye.common,ye.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Yt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Yt([ye.sprite,ye.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Yt([ye.common,ye.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Yt([ye.lights,ye.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Jn.physical={uniforms:Yt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ml={r:0,b:0,g:0},ps=new Bn,Jg=new Ct;function Kg(i,e,t,n,s,r,o){let a=new st(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,R=g(v);R===null?p(a,l):R&&R.isColor&&(p(R,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let R=g(x);R&&(R.isCubeTexture||R.mapping===so)?(h===void 0&&(h=new ze(new cn(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:fs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(x.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(ps)),h.material.toneMapped=lt.getTransfer(R.colorSpace)!==ft,(u!==R||d!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ze(new Vn(2,2),new Hn({name:"BackgroundMaterial",uniforms:fs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=lt.getTransfer(R.colorSpace)!==ft,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(ml,jc(i)),n.buffers.color.setClear(ml.r,ml.g,ml.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m,dispose:S}}function jg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,T,N,k,H){let B=!1,I=u(k,N,T);r!==I&&(r=I,c(r.object)),B=f(M,k,N,H),B&&g(M,k,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(M,T,N,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,N){let k=N.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let B=H[T.id];B===void 0&&(B={},H[T.id]=B);let I=B[k];return I===void 0&&(I=d(l()),B[k]=I),I}function d(M){let T=[],N=[],k=[];for(let H=0;H<t;H++)T[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,T,N,k){let H=r.attributes,B=T.attributes,I=0,U=N.getAttributes();for(let O in U)if(U[O].location>=0){let J=H[O],Z=B[O];if(Z===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),J===void 0||J.attribute!==Z||Z&&J.data!==Z.data)return!0;I++}return r.attributesNum!==I||r.index!==k}function g(M,T,N,k){let H={},B=T.attributes,I=0,U=N.getAttributes();for(let O in U)if(U[O].location>=0){let J=B[O];J===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let Z={};Z.attribute=J,J&&J.data&&(Z.data=J.data),H[O]=Z,I++}r.attributes=H,r.attributesNum=I,r.index=k}function _(){let M=r.newAttributes;for(let T=0,N=M.length;T<N;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){let N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),H[M]!==T&&(i.vertexAttribDivisor(M,T),H[M]=T)}function S(){let M=r.newAttributes,T=r.enabledAttributes;for(let N=0,k=T.length;N<k;N++)T[N]!==M[N]&&(i.disableVertexAttribArray(N),T[N]=0)}function v(M,T,N,k,H,B,I){I===!0?i.vertexAttribIPointer(M,T,N,H,B):i.vertexAttribPointer(M,T,N,k,H,B)}function x(M,T,N,k){_();let H=k.attributes,B=N.getAttributes(),I=T.defaultAttributeValues;for(let U in B){let O=B[U];if(O.location>=0){let K=H[U];if(K===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let J=K.normalized,Z=K.itemSize,ae=e.get(K);if(ae===void 0)continue;let Pe=ae.buffer,ve=ae.type,Te=ae.bytesPerElement,$=ve===i.INT||ve===i.UNSIGNED_INT||K.gpuType===Ua;if(K.isInterleavedBufferAttribute){let q=K.data,re=q.stride,me=K.offset;if(q.isInstancedInterleavedBuffer){for(let Ee=0;Ee<O.locationSize;Ee++)p(O.location+Ee,q.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ee=0;Ee<O.locationSize;Ee++)m(O.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Ee=0;Ee<O.locationSize;Ee++)v(O.location+Ee,Z/O.locationSize,ve,J,re*Te,(me+Z/O.locationSize*Ee)*Te,$)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<O.locationSize;q++)p(O.location+q,K.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<O.locationSize;q++)m(O.location+q);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let q=0;q<O.locationSize;q++)v(O.location+q,Z/O.locationSize,ve,J,Z*Te,Z/O.locationSize*q*Te,$)}}else if(I!==void 0){let J=I[U];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}S()}function R(){P();for(let M in n){let T=n[M];for(let N in T){let k=T[N];for(let H in k)h(k[H].object),delete k[H];delete T[N]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let N in T){let k=T[N];for(let H in k)h(k[H].object),delete k[H];delete T[N]}delete n[M.id]}function E(M){for(let T in n){let N=n[T];if(N[M.id]===void 0)continue;let k=N[M.id];for(let H in k)h(k[H].object),delete k[H];delete N[M.id]}}function P(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Qg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ex(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Cn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Gn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:A}}function tx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new en,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,v=S*4,x=p.clippingState||null;l.value=x,x=h(g,d,v,f);for(let R=0;R!==v;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function nx(i){let e=new WeakMap;function t(o,a){return a===La?o.mapping=hs:a===Da&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===La||a===Da)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ir=4,gd=[.125,.215,.35,.446,.526,.582],xs=20,ih=new eo,xd=new st,sh=null,rh=0,oh=0,ah=!1,gs=(1+Math.sqrt(5))/2,nr=1/gs,_d=[new F(-gs,nr,0),new F(gs,nr,0),new F(-nr,0,gs),new F(nr,0,gs),new F(0,gs,-nr),new F(0,gs,nr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ix=new F,_l=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ix}=r;sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,rh,oh),this._renderer.xr.enabled=ah,e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:js,format:Cn,colorSpace:ss,depthBuffer:!1},s=yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sx(r)),this._blurMaterial=rx(r,e,t)}return s}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,ih)}_sceneToCubeUV(e,t,n,s,r){let l=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(xd),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new zn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new ze(new cn,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(xd),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let R=this._cubeSize;gl(s,x*R,v>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hs||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;gl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ih)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_d[(s-r-1)%_d.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ze(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let p=[],S=0;for(let E=0;E<xs;++E){let P=E/_,y=Math.exp(-P*P/2);p.push(y),E===0?S+=y:E<m&&(S+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let x=this._sizeLods[s],R=3*x*(s>v-ir?s-v+ir:0),A=4*(this._cubeSize-x);gl(t,R,A,3*x,2*x),l.setRenderTarget(t),l.render(u,ih)}};function sx(i){let e=[],t=[],n=[],s=i,r=i-ir+1+gd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ir?l=gd[o-i+ir-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){let E=A%3*2/3-1,P=A>2?0:-1,y=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];S.set(y,_*g*A),v.set(d,m*g*A);let M=[A,A,A,A,A,A];x.set(M,p*g*A)}let R=new ln;R.setAttribute("position",new yn(S,_)),R.setAttribute("uv",new yn(v,m)),R.setAttribute("faceIndex",new yn(x,p)),e.push(R),s>ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yd(i,e,t){let n=new Xn(i,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function rx(i,e,t){let n=new Float32Array(xs),s=new F(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function vd(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Md(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function ox(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===La||l===Da,h=l===hs||l===us;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _l(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new _l(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ax(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let v=0,x=S.length;v<x;v+=3){let R=S[v+0],A=S[v+1],E=S[v+2];d.push(R,A,A,E,E,R)}}else if(g!==void 0){let S=g.array;_=g.version;for(let v=0,x=S.length/3-1;v<x;v+=3){let R=v+0,A=v+1,E=v+2;d.push(R,A,A,E,E,R)}}else return;let m=new(Kc(d)?Nr:Dr)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function cx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*R*4*u),E=new Lr(A,x,R,u);E.type=Zn,E.needsUpdate=!0;let P=v*4;for(let M=0;M<u;M++){let T=m[M],N=p[M],k=S[M],H=x*R*4*M;for(let B=0;B<T.count;B++){let I=B*P;f===!0&&(s.fromBufferAttribute(T,B),A[H+I+0]=s.x,A[H+I+1]=s.y,A[H+I+2]=s.z,A[H+I+3]=0),g===!0&&(s.fromBufferAttribute(N,B),A[H+I+4]=s.x,A[H+I+5]=s.y,A[H+I+6]=s.z,A[H+I+7]=0),_===!0&&(s.fromBufferAttribute(k,B),A[H+I+8]=s.x,A[H+I+9]=s.y,A[H+I+10]=s.z,A[H+I+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new de(x,R)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var zd=new an,bd=new Br(1,1),Hd=new Lr,Vd=new na,Gd=new Fr,Sd=[],wd=[],Ed=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Ad.set(n),i.uniformMatrix2fv(this.addr,!1,Ad),kt(t,n)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Td.set(n),i.uniformMatrix3fv(this.addr,!1,Td),kt(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),kt(t,n)}}function vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bd.compareFunction=Yc,r=bd):r=zd,t.setTexture2D(e||r,s)}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vd,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gd,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hd,s)}function Lx(i){switch(i){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return vx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}function Dx(i,e){i.uniform1fv(this.addr,e)}function Nx(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ux(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Fx(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ox(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kx(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bx(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zx(i,e){i.uniform1iv(this.addr,e)}function Hx(i,e){i.uniform2iv(this.addr,e)}function Vx(i,e){i.uniform3iv(this.addr,e)}function Gx(i,e){i.uniform4iv(this.addr,e)}function Wx(i,e){i.uniform1uiv(this.addr,e)}function $x(i,e){i.uniform2uiv(this.addr,e)}function Xx(i,e){i.uniform3uiv(this.addr,e)}function qx(i,e){i.uniform4uiv(this.addr,e)}function Yx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zd,r[o])}function Zx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vd,r[o])}function Jx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gd,r[o])}function Kx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hd,r[o])}function jx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return kx;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return $x;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lx(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Rd(i,e){i.seq.push(e),i.map[e.id]=e}function Qx(i,e,t){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rd(t,c===void 0?new ch(a,i,e):new hh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new uh(a),Rd(t,u)),t=u}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Cd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var e_=37297,t_=0;function n_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pd=new Ze;function i_(i){lt._getMatrix(Pd,lt.workingColorSpace,i);let e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Cr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Id(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+n_(i.getShaderSource(e),a)}else return r}function s_(i,e){let t=i_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function r_(i,e){let t;switch(e){case Wu:t="Linear";break;case $u:t="Reinhard";break;case Xu:t="Cineon";break;case Ia:t="ACESFilmic";break;case Yu:t="AgX";break;case Zu:t="Neutral";break;case qu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new F;function o_(){lt.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function l_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ho(i){return i!==""}function Ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(h_,d_)}var u_=new Map;function d_(i,e){let t=Qe[e];if(t===void 0){let n=u_.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dh(t)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(f_,p_)}function p_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function m_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function g_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case us:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function __(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:e="ENVMAP_BLENDING_MULTIPLY";break;case Vu:e="ENVMAP_BLENDING_MIX";break;case Gu:e="ENVMAP_BLENDING_ADD";break}return e}function y_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function v_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=m_(t),c=g_(t),h=x_(t),u=__(t),d=y_(t),f=a_(t),g=l_(r),_=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(m=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==pi?r_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,s_("linearToOutputTexel",t.outputColorSpace),o_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=dh(o),o=Ld(o,t),o=Dd(o,t),a=dh(a),a=Ld(a,t),a=Dd(a,t),o=Nd(o),a=Nd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+o,x=S+p+a,R=Cd(s,s.VERTEX_SHADER,v),A=Cd(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(T){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(R)||"",H=s.getShaderInfoLog(A)||"",B=N.trim(),I=k.trim(),U=H.trim(),O=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,A);else{let J=Id(s,R,"vertex"),Z=Id(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+J+`
`+Z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(I===""||U==="")&&(K=!1);K&&(T.diagnostics={runnable:O,programLog:B,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(R),s.deleteShader(A),P=new sr(s,_),y=c_(s,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,e_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}var M_=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ph(e),t.set(e,n)),n}},ph=class{constructor(e){this.id=M_++,this.code=e,this.usedTimes=0}};function b_(i,e,t,n,s,r,o){let a=new Ws,l=new fh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,T,N,k){let H=N.fog,B=k.geometry,I=y.isMeshStandardMaterial?N.environment:null,U=(y.isMeshStandardMaterial?t:e).get(y.envMap||I),O=U&&U.mapping===so?U.image.height:null,K=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Z=J!==void 0?J.length:0,ae=0;B.morphAttributes.position!==void 0&&(ae=1),B.morphAttributes.normal!==void 0&&(ae=2),B.morphAttributes.color!==void 0&&(ae=3);let Pe,ve,Te,$;if(K){let dt=Jn[K];Pe=dt.vertexShader,ve=dt.fragmentShader}else Pe=y.vertexShader,ve=y.fragmentShader,l.update(y),Te=l.getVertexShaderID(y),$=l.getFragmentShaderID(y);let q=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),me=k.isInstancedMesh===!0,Ee=k.isBatchedMesh===!0,$e=!!y.map,at=!!y.matcap,L=!!U,se=!!y.aoMap,te=!!y.lightMap,ee=!!y.bumpMap,ne=!!y.normalMap,ge=!!y.displacementMap,le=!!y.emissiveMap,xe=!!y.metalnessMap,Xe=!!y.roughnessMap,We=y.anisotropy>0,C=y.clearcoat>0,b=y.dispersion>0,W=y.iridescence>0,j=y.sheen>0,oe=y.transmission>0,Q=We&&!!y.anisotropyMap,Ne=C&&!!y.clearcoatMap,pe=C&&!!y.clearcoatNormalMap,Ie=C&&!!y.clearcoatRoughnessMap,Le=W&&!!y.iridescenceMap,ce=W&&!!y.iridescenceThicknessMap,Se=j&&!!y.sheenColorMap,He=j&&!!y.sheenRoughnessMap,Ue=!!y.specularMap,Me=!!y.specularColorMap,Ke=!!y.specularIntensityMap,z=oe&&!!y.transmissionMap,fe=oe&&!!y.thicknessMap,_e=!!y.gradientMap,Re=!!y.alphaMap,he=y.alphaTest>0,ie=!!y.alphaHash,De=!!y.extensions,qe=pi;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(qe=i.toneMapping);let Mt={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Pe,fragmentShader:ve,defines:y.defines,customVertexShaderID:Te,customFragmentShaderID:$,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&k._colorsTexture!==null,instancing:me,instancingColor:me&&k.instanceColor!==null,instancingMorph:me&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ss,alphaToCoverage:!!y.alphaToCoverage,map:$e,matcap:at,envMap:L,envMapMode:L&&U.mapping,envMapCubeUVHeight:O,aoMap:se,lightMap:te,bumpMap:ee,normalMap:ne,displacementMap:d&&ge,emissiveMap:le,normalMapObjectSpace:ne&&y.normalMapType===Qu,normalMapTangentSpace:ne&&y.normalMapType===qc,metalnessMap:xe,roughnessMap:Xe,anisotropy:We,anisotropyMap:Q,clearcoat:C,clearcoatMap:Ne,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ie,dispersion:b,iridescence:W,iridescenceMap:Le,iridescenceThicknessMap:ce,sheen:j,sheenColorMap:Se,sheenRoughnessMap:He,specularMap:Ue,specularColorMap:Me,specularIntensityMap:Ke,transmission:oe,transmissionMap:z,thicknessMap:fe,gradientMap:_e,opaque:y.transparent===!1&&y.blending===ns&&y.alphaToCoverage===!1,alphaMap:Re,alphaTest:he,alphaHash:ie,combine:y.combine,mapUv:$e&&_(y.map.channel),aoMapUv:se&&_(y.aoMap.channel),lightMapUv:te&&_(y.lightMap.channel),bumpMapUv:ee&&_(y.bumpMap.channel),normalMapUv:ne&&_(y.normalMap.channel),displacementMapUv:ge&&_(y.displacementMap.channel),emissiveMapUv:le&&_(y.emissiveMap.channel),metalnessMapUv:xe&&_(y.metalnessMap.channel),roughnessMapUv:Xe&&_(y.roughnessMap.channel),anisotropyMapUv:Q&&_(y.anisotropyMap.channel),clearcoatMapUv:Ne&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(y.sheenRoughnessMap.channel),specularMapUv:Ue&&_(y.specularMap.channel),specularColorMapUv:Me&&_(y.specularColorMap.channel),specularIntensityMapUv:Ke&&_(y.specularIntensityMap.channel),transmissionMapUv:z&&_(y.transmissionMap.channel),thicknessMapUv:fe&&_(y.thicknessMap.channel),alphaMapUv:Re&&_(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ne||We),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&($e||Re),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ae,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:$e&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===ft,decodeVideoTextureEmissive:le&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===un,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:De&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&y.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)M.push(T),M.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(S(M,y),v(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let M=g[y.type],T;if(M){let N=Jn[M];T=hd.clone(N.uniforms)}else T=y.uniforms;return T}function R(y,M){let T;for(let N=0,k=h.length;N<k;N++){let H=h[N];if(H.cacheKey===M){T=H,++T.usedTimes;break}}return T===void 0&&(T=new v_(i,M,y,r),h.push(T)),T}function A(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:P}}function S_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||w_),n.length>1&&n.sort(d||Fd),s.length>1&&s.sort(d||Fd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function E_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Od,i.set(n,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function T_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new st};break;case"SpotLight":t={position:new F,direction:new F,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function A_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R_=0;function C_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P_(i){let e=new T_,t=A_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Ct,o=new Ct;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,v=0,x=0,R=0,A=0,E=0;c.sort(C_);for(let y=0,M=c.length;y<M;y++){let T=c[y],N=T.color,k=T.intensity,H=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=N.r*k,u+=N.g*k,d+=N.b*k;else if(T.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(T.sh.coefficients[I],k);E++}else if(T.isDirectionalLight){let I=e.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let U=T.shadow,O=t.get(T);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=T.shadow.matrix,S++}n.directional[f]=I,f++}else if(T.isSpotLight){let I=e.get(T);I.position.setFromMatrixPosition(T.matrixWorld),I.color.copy(N).multiplyScalar(k),I.distance=H,I.coneCos=Math.cos(T.angle),I.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),I.decay=T.decay,n.spot[_]=I;let U=T.shadow;if(T.map&&(n.spotLightMap[R]=T.map,R++,U.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[_]=U.matrix,T.castShadow){let O=t.get(T);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=B,x++}_++}else if(T.isRectAreaLight){let I=e.get(T);I.color.copy(N).multiplyScalar(k),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=I,m++}else if(T.isPointLight){let I=e.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),I.distance=T.distance,I.decay=T.decay,T.castShadow){let U=T.shadow,O=t.get(T);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=T.shadow.matrix,v++}n.point[g]=I,g++}else if(T.isHemisphereLight){let I=e.get(T);I.skyColor.copy(T.color).multiplyScalar(k),I.groundColor.copy(T.groundColor).multiplyScalar(k),n.hemi[p]=I,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=E,n.version=R_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function kd(i){let e=new P_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function I_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kd(i),e.set(s,[a])):r>=o.length?(a=new kd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`;function N_(i,e,t){let n=new Xs,s=new de,r=new de,o=new Pt,a=new ua({depthPacking:ju}),l=new da,c={},h=t.maxTextureSize,u={[hi]:nn,[nn]:hi,[un]:un},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ln;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let p=this.type;this.render=function(A,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(fi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=p!==Yn&&this.type===Yn,H=p===Yn&&this.type!==Yn;for(let B=0,I=A.length;B<I;B++){let U=A[B],O=U.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let K=O.getFrameExtents();if(s.multiply(K),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,O.mapSize.y=r.y)),O.map===null||k===!0||H===!0){let Z=this.type!==Yn?{minFilter:An,magFilter:An}:{};O.map!==null&&O.map.dispose(),O.map=new Xn(s.x,s.y,Z),O.map.texture.name=U.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let J=O.getViewportCount();for(let Z=0;Z<J;Z++){let ae=O.getViewport(Z);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),N.viewport(o),O.updateMatrices(U,Z),n=O.getFrustum(),x(E,P,O.camera,U,this.type)}O.isPointLightShadow!==!0&&this.type===Yn&&S(O,P),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,T)};function S(A,E){let P=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Xn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,P,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,P,f,_,null)}function v(A,E,P,y){let M=null,T=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)M=T;else if(M=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=M.uuid,k=E.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let B=H[k];B===void 0&&(B=M.clone(),H[k]=B,E.addEventListener("dispose",R)),M=B}if(M.visible=E.visible,M.wireframe=E.wireframe,y===Yn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=P}return M}function x(A,E,P,y,M){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Yn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let k=e.update(A),H=A.material;if(Array.isArray(H)){let B=k.groups;for(let I=0,U=B.length;I<U;I++){let O=B[I],K=H[O.materialIndex];if(K&&K.visible){let J=v(A,K,y,M);A.onBeforeShadow(i,A,E,P,k,J,O),i.renderBufferDirect(P,null,k,J,A,O),A.onAfterShadow(i,A,E,P,k,J,O)}}}else if(H.visible){let B=v(A,H,y,M);A.onBeforeShadow(i,A,E,P,k,B,null),i.renderBufferDirect(P,null,k,B,A,null),A.onAfterShadow(i,A,E,P,k,B,null)}}let N=A.children;for(let k=0,H=N.length;k<H;k++)x(N[k],E,P,y,M)}function R(A){A.target.removeEventListener("dispose",R);for(let P in c){let y=c[P],M=A.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var U_={[wa]:Ea,[Ta]:Ca,[Aa]:Pa,[is]:Ra,[Ea]:wa,[Ca]:Ta,[Pa]:Aa,[Ra]:is};function F_(i,e){function t(){let z=!1,fe=new Pt,_e=null,Re=new Pt(0,0,0,0);return{setMask:function(he){_e!==he&&!z&&(i.colorMask(he,he,he,he),_e=he)},setLocked:function(he){z=he},setClear:function(he,ie,De,qe,Mt){Mt===!0&&(he*=qe,ie*=qe,De*=qe),fe.set(he,ie,De,qe),Re.equals(fe)===!1&&(i.clearColor(he,ie,De,qe),Re.copy(fe))},reset:function(){z=!1,_e=null,Re.set(-1,0,0,0)}}}function n(){let z=!1,fe=!1,_e=null,Re=null,he=null;return{setReversed:function(ie){if(fe!==ie){let De=e.get("EXT_clip_control");ie?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),fe=ie;let qe=he;he=null,this.setClear(qe)}},getReversed:function(){return fe},setTest:function(ie){ie?q(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(ie){_e!==ie&&!z&&(i.depthMask(ie),_e=ie)},setFunc:function(ie){if(fe&&(ie=U_[ie]),Re!==ie){switch(ie){case wa:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ie}},setLocked:function(ie){z=ie},setClear:function(ie){he!==ie&&(fe&&(ie=1-ie),i.clearDepth(ie),he=ie)},reset:function(){z=!1,_e=null,Re=null,he=null,fe=!1}}}function s(){let z=!1,fe=null,_e=null,Re=null,he=null,ie=null,De=null,qe=null,Mt=null;return{setTest:function(dt){z||(dt?q(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(dt){fe!==dt&&!z&&(i.stencilMask(dt),fe=dt)},setFunc:function(dt,ii,Wn){(_e!==dt||Re!==ii||he!==Wn)&&(i.stencilFunc(dt,ii,Wn),_e=dt,Re=ii,he=Wn)},setOp:function(dt,ii,Wn){(ie!==dt||De!==ii||qe!==Wn)&&(i.stencilOp(dt,ii,Wn),ie=dt,De=ii,qe=Wn)},setLocked:function(dt){z=dt},setClear:function(dt){Mt!==dt&&(i.clearStencil(dt),Mt=dt)},reset:function(){z=!1,fe=null,_e=null,Re=null,he=null,ie=null,De=null,qe=null,Mt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,v=null,x=null,R=null,A=null,E=new st(0,0,0),P=0,y=!1,M=null,T=null,N=null,k=null,H=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,U=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),I=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),I=U>=2);let K=null,J={},Z=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Pe=new Pt().fromArray(Z),ve=new Pt().fromArray(ae);function Te(z,fe,_e,Re){let he=new Uint8Array(4),ie=i.createTexture();i.bindTexture(z,ie),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<_e;De++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(fe+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ie}let $={};$[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(is),ee(!1),ne(Lc),q(i.CULL_FACE),se(fi);function q(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function re(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function me(z,fe){return u[z]!==fe?(i.bindFramebuffer(z,fe),u[z]=fe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ee(z,fe){let _e=f,Re=!1;if(z){_e=d.get(fe),_e===void 0&&(_e=[],d.set(fe,_e));let he=z.textures;if(_e.length!==he.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,De=he.length;ie<De;ie++)_e[ie]=i.COLOR_ATTACHMENT0+ie;_e.length=he.length,Re=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Re=!0);Re&&i.drawBuffers(_e)}function $e(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let at={[Ii]:i.FUNC_ADD,[Eu]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};at[Au]=i.MIN,at[Ru]=i.MAX;let L={[Cu]:i.ZERO,[Pu]:i.ONE,[Iu]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Ou]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Du]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[zu]:i.CONSTANT_ALPHA,[Hu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(z,fe,_e,Re,he,ie,De,qe,Mt,dt){if(z===fi){_===!0&&(re(i.BLEND),_=!1);return}if(_===!1&&(q(i.BLEND),_=!0),z!==wu){if(z!==m||dt!==y){if((p!==Ii||x!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,x=Ii),dt)switch(z){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,v=null,R=null,A=null,E.set(0,0,0),P=0,m=z,y=dt}return}he=he||fe,ie=ie||_e,De=De||Re,(fe!==p||he!==x)&&(i.blendEquationSeparate(at[fe],at[he]),p=fe,x=he),(_e!==S||Re!==v||ie!==R||De!==A)&&(i.blendFuncSeparate(L[_e],L[Re],L[ie],L[De]),S=_e,v=Re,R=ie,A=De),(qe.equals(E)===!1||Mt!==P)&&(i.blendColor(qe.r,qe.g,qe.b,Mt),E.copy(qe),P=Mt),m=z,y=!1}function te(z,fe){z.side===un?re(i.CULL_FACE):q(i.CULL_FACE);let _e=z.side===nn;fe&&(_e=!_e),ee(_e),z.blending===ns&&z.transparent===!1?se(fi):se(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Re=z.stencilWrite;a.setTest(Re),Re&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function ne(z){z!==bu?(q(i.CULL_FACE),z!==T&&(z===Lc?i.cullFace(i.BACK):z===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),T=z}function ge(z){z!==N&&(I&&i.lineWidth(z),N=z)}function le(z,fe,_e){z?(q(i.POLYGON_OFFSET_FILL),(k!==fe||H!==_e)&&(i.polygonOffset(fe,_e),k=fe,H=_e)):re(i.POLYGON_OFFSET_FILL)}function xe(z){z?q(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Xe(z){z===void 0&&(z=i.TEXTURE0+B-1),K!==z&&(i.activeTexture(z),K=z)}function We(z,fe,_e){_e===void 0&&(K===null?_e=i.TEXTURE0+B-1:_e=K);let Re=J[_e];Re===void 0&&(Re={type:void 0,texture:void 0},J[_e]=Re),(Re.type!==z||Re.texture!==fe)&&(K!==_e&&(i.activeTexture(_e),K=_e),i.bindTexture(z,fe||$[z]),Re.type=z,Re.texture=fe)}function C(){let z=J[K];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(z){Pe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Pe.copy(z))}function He(z){ve.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ve.copy(z))}function Ue(z,fe){let _e=c.get(fe);_e===void 0&&(_e=new WeakMap,c.set(fe,_e));let Re=_e.get(z);Re===void 0&&(Re=i.getUniformBlockIndex(fe,z.name),_e.set(z,Re))}function Me(z,fe){let Re=c.get(fe).get(z);l.get(fe)!==Re&&(i.uniformBlockBinding(fe,Re,z.__bindingPointIndex),l.set(fe,Re))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,J={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,v=null,x=null,R=null,A=null,E=new st(0,0,0),P=0,y=!1,M=null,T=null,N=null,k=null,H=null,Pe.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:re,bindFramebuffer:me,drawBuffers:Ee,useProgram:$e,setBlending:se,setMaterial:te,setFlipSided:ee,setCullFace:ne,setLineWidth:ge,setPolygonOffset:le,setScissorTest:xe,activeTexture:Xe,bindTexture:We,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:Le,texImage3D:ce,updateUBOMapping:Ue,uniformBlockBinding:Me,texStorage2D:pe,texStorage3D:Ie,texSubImage2D:j,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ne,scissor:Se,viewport:He,reset:Ke}}function O_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Ir("canvas")}function _(C,b,W){let j=1,oe=We(C);if((oe.width>W||oe.height>W)&&(j=W/Math.max(oe.width,oe.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(j*oe.width),Ne=Math.floor(j*oe.height);u===void 0&&(u=g(Q,Ne));let pe=b?g(Q,Ne):u;return pe.width=Q,pe.height=Ne,pe.getContext("2d").drawImage(C,0,0,Q,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+Ne+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,W,j,oe=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=b;if(b===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),b===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){let Ne=oe?Cr:lt.getTransfer(j);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=Ne===ft?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(C,b){let W;return C?b===null||b===zi||b===Qs?W=i.DEPTH24_STENCIL8:b===Zn?W=i.DEPTH32F_STENCIL8:b===Ks&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zi||b===Qs?W=i.DEPTH_COMPONENT24:b===Zn?W=i.DEPTH_COMPONENT32F:b===Ks&&(W=i.DEPTH_COMPONENT16),W}function R(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==An&&C.minFilter!==kn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){let b=C.target;b.removeEventListener("dispose",A),P(b),b.isVideoTexture&&h.delete(b)}function E(C){let b=C.target;b.removeEventListener("dispose",E),M(b)}function P(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,j=d.get(W);if(j){let oe=j[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&y(C),Object.keys(j).length===0&&d.delete(W)}n.remove(C)}function y(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,j=d.get(W);delete j[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let oe=0;oe<b.__webglFramebuffer[j].length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[j][oe]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=C.textures;for(let j=0,oe=W.length;j<oe;j++){let Q=n.get(W[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(W[j])}n.remove(C)}let T=0;function N(){T=0}function k(){let C=T;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),T+=1,C}function H(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){let W=n.get(C);if(C.isVideoTexture&&xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function I(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){$(W,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function U(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){$(W,C,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function O(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){q(W,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let K={[Li]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},J={[An]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Z={[ed]:i.NEVER,[od]:i.ALWAYS,[td]:i.LESS,[Yc]:i.LEQUAL,[nd]:i.EQUAL,[rd]:i.GEQUAL,[id]:i.GREATER,[sd]:i.NOTEQUAL};function ae(C,b){if(b.type===Zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===kn||b.magFilter===Na||b.magFilter===ro||b.magFilter===Bi||b.minFilter===kn||b.minFilter===Na||b.minFilter===ro||b.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,J[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,J[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==ro&&b.minFilter!==Bi||b.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));let j=b.source,oe=d.get(j);oe===void 0&&(oe={},d.set(j,oe));let Q=H(b);if(Q!==C.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[Q].usedTimes++;let Ne=oe[C.__cacheKey];Ne!==void 0&&(oe[C.__cacheKey].usedTimes--,Ne.usedTimes===0&&y(b)),C.__cacheKey=Q,C.__webglTexture=oe[Q].texture}return W}function ve(C,b,W){return Math.floor(Math.floor(C/W)/b)}function Te(C,b,W,j){let Q=C.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,j,b.data);else{Q.sort((ce,Se)=>ce.start-Se.start);let Ne=0;for(let ce=1;ce<Q.length;ce++){let Se=Q[Ne],He=Q[ce],Ue=Se.start+Se.count,Me=ve(He.start,b.width,4),Ke=ve(Se.start,b.width,4);He.start<=Ue+1&&Me===Ke&&ve(He.start+He.count-1,b.width,4)===Me?Se.count=Math.max(Se.count,He.start+He.count-Se.start):(++Ne,Q[Ne]=He)}Q.length=Ne+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ce=0,Se=Q.length;ce<Se;ce++){let He=Q[ce],Ue=Math.floor(He.start/4),Me=Math.ceil(He.count/4),Ke=Ue%b.width,z=Math.floor(Ue/b.width),fe=Me,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ke,z,fe,_e,W,j,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function $(C,b,W){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let oe=Pe(C,b),Q=b.source;t.bindTexture(j,C.__webglTexture,i.TEXTURE0+W);let Ne=n.get(Q);if(Q.version!==Ne.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let pe=lt.getPrimaries(lt.workingColorSpace),Ie=b.colorSpace===mi?null:lt.getPrimaries(b.colorSpace),Le=b.colorSpace===mi||pe===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ce=_(b.image,!1,s.maxTextureSize);ce=Xe(b,ce);let Se=r.convert(b.format,b.colorSpace),He=r.convert(b.type),Ue=v(b.internalFormat,Se,He,b.colorSpace,b.isVideoTexture);ae(j,b);let Me,Ke=b.mipmaps,z=b.isVideoTexture!==!0,fe=Ne.__version===void 0||oe===!0,_e=Q.dataReady,Re=R(b,ce);if(b.isDepthTexture)Ue=x(b.format===er,b.type),fe&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Se,He,null));else if(b.isDataTexture)if(Ke.length>0){z&&fe&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,Ke[0].width,Ke[0].height);for(let he=0,ie=Ke.length;he<ie;he++)Me=Ke[he],z?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Se,He,Me.data):t.texImage2D(i.TEXTURE_2D,he,Ue,Me.width,Me.height,0,Se,He,Me.data);b.generateMipmaps=!1}else z?(fe&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,ce.width,ce.height),_e&&Te(b,ce,Se,He)):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Se,He,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ue,Ke[0].width,Ke[0].height,ce.depth);for(let he=0,ie=Ke.length;he<ie;he++)if(Me=Ke[he],b.format!==Cn)if(Se!==null)if(z){if(_e)if(b.layerUpdates.size>0){let De=nh(Me.width,Me.height,b.format,b.type);for(let qe of b.layerUpdates){let Mt=Me.data.subarray(qe*De/Me.data.BYTES_PER_ELEMENT,(qe+1)*De/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,qe,Me.width,Me.height,1,Se,Mt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Me.width,Me.height,ce.depth,Se,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Ue,Me.width,Me.height,ce.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Me.width,Me.height,ce.depth,Se,He,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Ue,Me.width,Me.height,ce.depth,0,Se,He,Me.data)}else{z&&fe&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,Ke[0].width,Ke[0].height);for(let he=0,ie=Ke.length;he<ie;he++)Me=Ke[he],b.format!==Cn?Se!==null?z?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Se,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Ue,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Me.width,Me.height,Se,He,Me.data):t.texImage2D(i.TEXTURE_2D,he,Ue,Me.width,Me.height,0,Se,He,Me.data)}else if(b.isDataArrayTexture)if(z){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ue,ce.width,ce.height,ce.depth),_e)if(b.layerUpdates.size>0){let he=nh(ce.width,ce.height,b.format,b.type);for(let ie of b.layerUpdates){let De=ce.data.subarray(ie*he/ce.data.BYTES_PER_ELEMENT,(ie+1)*he/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,Se,He,De)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,He,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,Se,He,ce.data);else if(b.isData3DTexture)z?(fe&&t.texStorage3D(i.TEXTURE_3D,Re,Ue,ce.width,ce.height,ce.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,He,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,Se,He,ce.data);else if(b.isFramebufferTexture){if(fe)if(z)t.texStorage2D(i.TEXTURE_2D,Re,Ue,ce.width,ce.height);else{let he=ce.width,ie=ce.height;for(let De=0;De<Re;De++)t.texImage2D(i.TEXTURE_2D,De,Ue,he,ie,0,Se,He,null),he>>=1,ie>>=1}}else if(Ke.length>0){if(z&&fe){let he=We(Ke[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ue,he.width,he.height)}for(let he=0,ie=Ke.length;he<ie;he++)Me=Ke[he],z?_e&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Se,He,Me):t.texImage2D(i.TEXTURE_2D,he,Ue,Se,He,Me);b.generateMipmaps=!1}else if(z){if(fe){let he=We(ce);t.texStorage2D(i.TEXTURE_2D,Re,Ue,he.width,he.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,He,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Se,He,ce);m(b)&&p(j),Ne.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function q(C,b,W){if(b.image.length!==6)return;let j=Pe(C,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let Q=n.get(oe);if(oe.version!==Q.__version||j===!0){t.activeTexture(i.TEXTURE0+W);let Ne=lt.getPrimaries(lt.workingColorSpace),pe=b.colorSpace===mi?null:lt.getPrimaries(b.colorSpace),Ie=b.colorSpace===mi||Ne===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let ie=0;ie<6;ie++)!Le&&!ce?Se[ie]=_(b.image[ie],!0,s.maxCubemapSize):Se[ie]=ce?b.image[ie].image:b.image[ie],Se[ie]=Xe(b,Se[ie]);let He=Se[0],Ue=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),Ke=v(b.internalFormat,Ue,Me,b.colorSpace),z=b.isVideoTexture!==!0,fe=Q.__version===void 0||j===!0,_e=oe.dataReady,Re=R(b,He);ae(i.TEXTURE_CUBE_MAP,b);let he;if(Le){z&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ke,He.width,He.height);for(let ie=0;ie<6;ie++){he=Se[ie].mipmaps;for(let De=0;De<he.length;De++){let qe=he[De];b.format!==Cn?Ue!==null?z?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,qe.width,qe.height,Ue,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,Ke,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,qe.width,qe.height,Ue,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,Ke,qe.width,qe.height,0,Ue,Me,qe.data)}}}else{if(he=b.mipmaps,z&&fe){he.length>0&&Re++;let ie=We(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ke,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Se[ie].width,Se[ie].height,Ue,Me,Se[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ke,Se[ie].width,Se[ie].height,0,Ue,Me,Se[ie].data);for(let De=0;De<he.length;De++){let Mt=he[De].image[ie].image;z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,Mt.width,Mt.height,Ue,Me,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,Ke,Mt.width,Mt.height,0,Ue,Me,Mt.data)}}else{z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,Me,Se[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ke,Ue,Me,Se[ie]);for(let De=0;De<he.length;De++){let qe=he[De];z?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,Ue,Me,qe.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,Ke,Ue,Me,qe.image[ie])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=oe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function re(C,b,W,j,oe,Q){let Ne=r.convert(W.format,W.colorSpace),pe=r.convert(W.type),Ie=v(W.internalFormat,Ne,pe,W.colorSpace),Le=n.get(b),ce=n.get(W);if(ce.__renderTarget=b,!Le.__hasExternalTextures){let Se=Math.max(1,b.width>>Q),He=Math.max(1,b.height>>Q);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Ie,Se,He,b.depth,0,Ne,pe,null):t.texImage2D(oe,Q,Ie,Se,He,0,Ne,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,oe,ce.__webglTexture,0,ge(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,oe,ce.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let j=b.depthTexture,oe=j&&j.isDepthTexture?j.type:null,Q=x(b.stencilBuffer,oe),Ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=ge(b);le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Q,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,C)}else{let j=b.textures;for(let oe=0;oe<j.length;oe++){let Q=j[oe],Ne=r.convert(Q.format,Q.colorSpace),pe=r.convert(Q.type),Ie=v(Q.internalFormat,Ne,pe,Q.colorSpace),Le=ge(b);W&&le(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Ie,b.width,b.height):le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);let oe=j.__webglTexture,Q=ge(b);if(b.depthTexture.format===Bs)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(b.depthTexture.format===er)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function $e(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",oe)};j.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?Ee(b.__webglFramebuffer[0],C):Ee(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),me(b.__webglDepthbuffer[j],C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),me(b.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,b,W){let j=n.get(C);b!==void 0&&re(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&$e(C)}function L(C){let b=C.texture,W=n.get(C),j=n.get(b);C.addEventListener("dispose",E);let oe=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Ne=oe.length>1;if(Ne||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[pe]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)W.__webglFramebuffer[pe][Ie]=i.createFramebuffer()}else W.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)W.__webglFramebuffer[pe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let pe=0,Ie=oe.length;pe<Ie;pe++){let Le=n.get(oe[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&le(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pe=0;pe<oe.length;pe++){let Ie=oe[pe];W.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pe]);let Le=r.convert(Ie.format,Ie.colorSpace),ce=r.convert(Ie.type),Se=v(Ie.internalFormat,Le,ce,Ie.colorSpace,C.isXRRenderTarget===!0),He=ge(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,W.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),me(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ae(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)re(W.__webglFramebuffer[pe][Ie],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie);else re(W.__webglFramebuffer[pe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let pe=0,Ie=oe.length;pe<Ie;pe++){let Le=oe[pe],ce=n.get(Le),Se=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ce.__webglTexture),ae(Se,Le),re(W.__webglFramebuffer,C,Le,i.COLOR_ATTACHMENT0+pe,Se,0),m(Le)&&p(Se)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),ae(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)re(W.__webglFramebuffer[Ie],C,b,i.COLOR_ATTACHMENT0,pe,Ie);else re(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,pe,0);m(b)&&p(pe),t.unbindTexture()}C.depthBuffer&&$e(C)}function se(C){let b=C.textures;for(let W=0,j=b.length;W<j;W++){let oe=b[W];if(m(oe)){let Q=S(C),Ne=n.get(oe).__webglTexture;t.bindTexture(Q,Ne),p(Q),t.unbindTexture()}}}let te=[],ee=[];function ne(C){if(C.samples>0){if(le(C)===!1){let b=C.textures,W=C.width,j=C.height,oe=i.COLOR_BUFFER_BIT,Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(C),pe=b.length>1;if(pe)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Ie=C.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ce=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,W,j,0,0,W,j,oe,i.NEAREST),l===!0&&(te.length=0,ee.length=0,te.push(i.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.resolveDepthBuffer===!1&&(te.push(Q),ee.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ce=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ge(C){return Math.min(s.maxSamples,C.samples)}function le(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xe(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Xe(C,b){let W=C.colorSpace,j=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==ss&&W!==mi&&(lt.getTransfer(W)===ft?(j!==Cn||oe!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=I,this.setTexture3D=U,this.setTextureCube=O,this.rebindTextures=at,this.setupRenderTarget=L,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=re,this.useMultisampledRTT=le}function k_(i,e){function t(n,s=mi){let r,o=lt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===zc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===Cn)return i.RGBA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Xc)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===za)return i.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Va||n===Ga||n===Wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Xa)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===dl||n===fl||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:B_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new mh,p={},S=t.getContextAttributes(),v=null,x=null,R=[],A=[],E=new de,P=null,y=new Xt;y.viewport=new Pt;let M=new Xt;M.viewport=new Pt;let T=[y,M],N=new ba,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let q=R[$];return q===void 0&&(q=new $s,R[$]=q),q.getTargetRaySpace()},this.getControllerGrip=function($){let q=R[$];return q===void 0&&(q=new $s,R[$]=q),q.getGripSpace()},this.getHand=function($){let q=R[$];return q===void 0&&(q=new $s,R[$]=q),q.getHandSpace()};function B($){let q=A.indexOf($.inputSource);if(q===-1)return;let re=R[q];re!==void 0&&(re.update($.inputSource,$.frame,c||o),re.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",U);for(let $=0;$<R.length;$++){let q=A[$];q!==null&&(A[$]=null,R[$].disconnect(q))}k=null,H=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(v),f=null,d=null,u=null,s=null,x=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",I),s.addEventListener("inputsourceschange",U),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,me=null,Ee=null;S.depth&&(Ee=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=S.stencil?er:Bs,me=S.stencil?Qs:zi);let $e={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Xn(d.textureWidth,d.textureHeight,{format:Cn,type:Gn,depthTexture:new Br(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Xn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U($){for(let q=0;q<$.removed.length;q++){let re=$.removed[q],me=A.indexOf(re);me>=0&&(A[me]=null,R[me].disconnect(re))}for(let q=0;q<$.added.length;q++){let re=$.added[q],me=A.indexOf(re);if(me===-1){for(let $e=0;$e<R.length;$e++)if($e>=A.length){A.push(re),me=$e;break}else if(A[$e]===null){A[$e]=re,me=$e;break}if(me===-1)break}let Ee=R[me];Ee&&Ee.connect(re)}}let O=new F,K=new F;function J($,q,re){O.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(re.matrixWorld);let me=O.distanceTo(K),Ee=q.projectionMatrix.elements,$e=re.projectionMatrix.elements,at=Ee[14]/(Ee[10]-1),L=Ee[14]/(Ee[10]+1),se=(Ee[9]+1)/Ee[5],te=(Ee[9]-1)/Ee[5],ee=(Ee[8]-1)/Ee[0],ne=($e[8]+1)/$e[0],ge=at*ee,le=at*ne,xe=me/(-ee+ne),Xe=xe*-ee;if(q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Xe),$.translateZ(xe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ee[10]===-1)$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let We=at+xe,C=L+xe,b=ge-Xe,W=le+(me-Xe),j=se*L/C*We,oe=te*L/C*We;$.projectionMatrix.makePerspective(b,W,j,oe,We,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Z($,q){q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let q=$.near,re=$.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(re=m.depthFar)),N.near=M.near=y.near=q,N.far=M.far=y.far=re,(k!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,H=N.far),N.layers.mask=$.layers.mask|6,y.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let me=$.parent,Ee=N.cameras;Z(N,me);for(let $e=0;$e<Ee.length;$e++)Z(Ee[$e],me);Ee.length===2?J(N,y,M):N.projectionMatrix.copy(y.projectionMatrix),ae($,N,me)};function ae($,q,re){re===null?$.matrix.copy(q.matrixWorld):($.matrix.copy(re.matrixWorld),$.matrix.invert(),$.matrix.multiply(q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let Pe=null;function ve($,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let me=!1;re.length!==N.cameras.length&&(N.cameras.length=0,me=!0);for(let L=0;L<re.length;L++){let se=re[L],te=null;if(f!==null)te=f.getViewport(se);else{let ne=u.getViewSubImage(d,se);te=ne.viewport,L===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let ee=T[L];ee===void 0&&(ee=new Xt,ee.layers.enable(L),ee.viewport=new Pt,T[L]=ee),ee.matrix.fromArray(se.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(se.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(te.x,te.y,te.width,te.height),L===0&&(N.matrix.copy(ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),me===!0&&N.cameras.push(ee)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let L=u.getDepthInformation(re[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Ee&&Ee.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<re.length;L++){let se=re[L].camera;if(se){let te=p[se];te||(te=new zr,p[se]=te);let ee=u.getCameraImage(se);te.sourceTexture=ee}}}}for(let re=0;re<R.length;re++){let me=A[re],Ee=R[re];me!==null&&Ee!==void 0&&Ee.update(me,q,c||o)}Pe&&Pe($,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Te=new Bd;Te.setAnimationLoop(ve),this.setAnimationLoop=function($){Pe=$},this.dispose=function(){}}},ms=new Bn,H_=new Ct;function V_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,x=S.envMapRotation;v&&(m.envMap.value=v,ms.copy(x),ms.x*=-1,ms.y*=-1,ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(ms)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let x=v.program;n.uniformBlockBinding(S,x)}function c(S,v){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(S,R);let A=e.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let v=u();S.__bindingPointIndex=v;let x=i.createBuffer(),R=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=s[S.id],x=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,E=x.length;A<E;A++){let P=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,M=P.length;y<M;y++){let T=P[y];if(f(T,A,y,R)===!0){let N=T.__offset,k=Array.isArray(T.value)?T.value:[T.value],H=0;for(let B=0;B<k.length;B++){let I=k[B],U=_(I);typeof I=="number"||typeof I=="boolean"?(T.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,N+H,T.__data)):I.isMatrix3?(T.__data[0]=I.elements[0],T.__data[1]=I.elements[1],T.__data[2]=I.elements[2],T.__data[3]=0,T.__data[4]=I.elements[3],T.__data[5]=I.elements[4],T.__data[6]=I.elements[5],T.__data[7]=0,T.__data[8]=I.elements[6],T.__data[9]=I.elements[7],T.__data[10]=I.elements[8],T.__data[11]=0):(I.toArray(T.__data,H),H+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,v,x,R){let A=S.value,E=v+"_"+x;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{let P=R[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return R[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(S){let v=S.uniforms,x=0,R=16;for(let E=0,P=v.length;E<P;E++){let y=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,T=y.length;M<T;M++){let N=y[M],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,B=k.length;H<B;H++){let I=k[H],U=_(I),O=x%R,K=O%U.boundary,J=O+K;x+=K,J!==0&&R-J<U.storage&&(x+=R-J),N.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=U.storage}}}let A=x%R;return A>0&&(x+=R-A),S.__size=x,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var yl=class{constructor(e={}){let{canvas:t=ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,R=!1;this._outputColorSpace=Ut;let A=0,E=0,P=null,y=-1,M=null,T=new Pt,N=new Pt,k=null,H=new st(0),B=0,I=t.width,U=t.height,O=1,K=null,J=null,Z=new Pt(0,0,I,U),ae=new Pt(0,0,I,U),Pe=!1,ve=new Xs,Te=!1,$=!1,q=new Ct,re=new F,me=new Pt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function at(){return P===null?O:1}let L=n;function se(w,V){return t.getContext(w,V)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",he,!1),L===null){let V="webgl2";if(L=se(V,w),L===null)throw se(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,ee,ne,ge,le,xe,Xe,We,C,b,W,j,oe,Q,Ne,pe,Ie,Le,ce,Se,He,Ue,Me,Ke;function z(){te=new ax(L),te.init(),Ue=new k_(L,te),ee=new ex(L,te,e,Ue),ne=new F_(L,te),ee.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),ge=new hx(L),le=new S_,xe=new O_(L,te,ne,le,ee,Ue,ge),Xe=new nx(x),We=new ox(x),C=new gm(L),Me=new jg(L,C),b=new lx(L,C,ge,Me),W=new dx(L,b,C,ge),ce=new ux(L,ee,xe),pe=new tx(le),j=new b_(x,Xe,We,te,ee,Me,pe),oe=new V_(x,le),Q=new E_,Ne=new I_(te),Le=new Kg(x,Xe,We,ne,W,f,l),Ie=new N_(x,W,ee),Ke=new G_(L,ge,ee,ne),Se=new Qg(L,te,ge),He=new cx(L,te,ge),ge.programs=j.programs,x.capabilities=ee,x.extensions=te,x.properties=le,x.renderLists=Q,x.shadowMap=Ie,x.state=ne,x.info=ge}z();let fe=new gh(x,L);this.xr=fe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(I,U,!1))},this.getSize=function(w){return w.set(I,U)},this.setSize=function(w,V,X=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=w,U=V,t.width=Math.floor(w*O),t.height=Math.floor(V*O),X===!0&&(t.style.width=w+"px",t.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(I*O,U*O).floor()},this.setDrawingBufferSize=function(w,V,X){I=w,U=V,O=X,t.width=Math.floor(w*X),t.height=Math.floor(V*X),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,V,X,Y){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,V,X,Y),ne.viewport(T.copy(Z).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(ae)},this.setScissor=function(w,V,X,Y){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,V,X,Y),ne.scissor(N.copy(ae).multiplyScalar(O).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(w){ne.setScissorTest(Pe=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){J=w},this.getClearColor=function(w){return w.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,X=!0){let Y=0;if(w){let G=!1;if(P!==null){let ue=P.texture.format;G=ue===za||ue===Ba||ue===ka}if(G){let ue=P.texture.type,be=ue===Gn||ue===zi||ue===Ks||ue===Qs||ue===Fa||ue===Oa,Ce=Le.getClearColor(),Ae=Le.getClearAlpha(),Be=Ce.r,Ge=Ce.g,Oe=Ce.b;be?(g[0]=Be,g[1]=Ge,g[2]=Oe,g[3]=Ae,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Be,_[1]=Ge,_[2]=Oe,_[3]=Ae,L.clearBufferiv(L.COLOR,0,_))}else Y|=L.COLOR_BUFFER_BIT}V&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Le.dispose(),Q.dispose(),Ne.dispose(),le.dispose(),Xe.dispose(),We.dispose(),W.dispose(),Me.dispose(),Ke.dispose(),j.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Wn),fe.removeEventListener("sessionend",Wh),Yi.stop()};function _e(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=ge.autoReset,V=Ie.enabled,X=Ie.autoUpdate,Y=Ie.needsUpdate,G=Ie.type;z(),ge.autoReset=w,Ie.enabled=V,Ie.autoUpdate=X,Ie.needsUpdate=Y,Ie.type=G}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ie(w){let V=w.target;V.removeEventListener("dispose",ie),De(V)}function De(w){qe(w),le.remove(w)}function qe(w){let V=le.get(w).programs;V!==void 0&&(V.forEach(function(X){j.releaseProgram(X)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,X,Y,G,ue){V===null&&(V=Ee);let be=G.isMesh&&G.matrixWorld.determinant()<0,Ce=Gf(w,V,X,Y,G);ne.setMaterial(Y,be);let Ae=X.index,Be=1;if(Y.wireframe===!0){if(Ae=b.getWireframeAttribute(X),Ae===void 0)return;Be=2}let Ge=X.drawRange,Oe=X.attributes.position,ot=Ge.start*Be,pt=(Ge.start+Ge.count)*Be;ue!==null&&(ot=Math.max(ot,ue.start*Be),pt=Math.min(pt,(ue.start+ue.count)*Be)),Ae!==null?(ot=Math.max(ot,0),pt=Math.min(pt,Ae.count)):Oe!=null&&(ot=Math.max(ot,0),pt=Math.min(pt,Oe.count));let It=pt-ot;if(It<0||It===1/0)return;Me.setup(G,Y,Ce,X,Ae);let St,xt=Se;if(Ae!==null&&(St=C.get(Ae),xt=He,xt.setIndex(St)),G.isMesh)Y.wireframe===!0?(ne.setLineWidth(Y.wireframeLinewidth*at()),xt.setMode(L.LINES)):xt.setMode(L.TRIANGLES);else if(G.isLine){let ke=Y.linewidth;ke===void 0&&(ke=1),ne.setLineWidth(ke*at()),G.isLineSegments?xt.setMode(L.LINES):G.isLineLoop?xt.setMode(L.LINE_LOOP):xt.setMode(L.LINE_STRIP)}else G.isPoints?xt.setMode(L.POINTS):G.isSprite&&xt.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))xt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,Tt=G._multiDrawCounts,ct=G._multiDrawCount,mn=Ae?C.get(Ae).bytesPerElement:1,ws=le.get(Y).currentProgram.getUniforms();for(let gn=0;gn<ct;gn++)ws.setValue(L,"_gl_DrawID",gn),xt.render(ke[gn]/mn,Tt[gn])}else if(G.isInstancedMesh)xt.renderInstances(ot,It,G.count);else if(X.isInstancedBufferGeometry){let ke=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,ke);xt.renderInstances(ot,It,Tt)}else xt.render(ot,It)};function Mt(w,V,X){w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Ao(w,V,X),w.side=hi,w.needsUpdate=!0,Ao(w,V,X),w.side=un):Ao(w,V,X)}this.compile=function(w,V,X=null){X===null&&(X=w),p=Ne.get(X),p.init(V),v.push(p),X.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),w!==X&&w.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Y=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){let Ce=ue[be];Mt(Ce,X,G),Y.add(Ce)}else Mt(ue,X,G),Y.add(ue)}),p=v.pop(),Y},this.compileAsync=function(w,V,X=null){let Y=this.compile(w,V,X);return new Promise(G=>{function ue(){if(Y.forEach(function(be){le.get(be).currentProgram.isReady()&&Y.delete(be)}),Y.size===0){G(w);return}setTimeout(ue,10)}te.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let dt=null;function ii(w){dt&&dt(w)}function Wn(){Yi.stop()}function Wh(){Yi.start()}let Yi=new Bd;Yi.setAnimationLoop(ii),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(w){dt=w,fe.setAnimationLoop(w),w===null?Yi.stop():Yi.start()},fe.addEventListener("sessionstart",Wn),fe.addEventListener("sessionend",Wh),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,V,P),p=Ne.get(w,v.length),p.init(V),v.push(p),q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ve.setFromProjectionMatrix(q,On,V.reversedDepth),$=this.localClippingEnabled,Te=pe.init(this.clippingPlanes,$),m=Q.get(w,S.length),m.init(),S.push(m),fe.enabled===!0&&fe.isPresenting===!0){let ue=x.xr.getDepthSensingMesh();ue!==null&&ql(ue,V,-1/0,x.sortObjects)}ql(w,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,J),$e=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,$e&&Le.addToRenderList(m,w),this.info.render.frame++,Te===!0&&pe.beginShadows();let X=p.state.shadowsArray;Ie.render(X,w,V),Te===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let ue=V.cameras;if(G.length>0)for(let be=0,Ce=ue.length;be<Ce;be++){let Ae=ue[be];Xh(Y,G,w,Ae)}$e&&Le.render(w);for(let be=0,Ce=ue.length;be<Ce;be++){let Ae=ue[be];$h(m,w,Ae,Ae.viewport)}}else G.length>0&&Xh(Y,G,w,V),$e&&Le.render(w),$h(m,w,V);P!==null&&E===0&&(xe.updateMultisampleRenderTarget(P),xe.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,V),Me.resetDefaultState(),y=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Te===!0&&pe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ql(w,V,X,Y){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ve.intersectsSprite(w)){Y&&me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(q);let be=W.update(w),Ce=w.material;Ce.visible&&m.push(w,be,Ce,X,me.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ve.intersectsObject(w))){let be=W.update(w),Ce=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),me.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),me.copy(be.boundingSphere.center)),me.applyMatrix4(w.matrixWorld).applyMatrix4(q)),Array.isArray(Ce)){let Ae=be.groups;for(let Be=0,Ge=Ae.length;Be<Ge;Be++){let Oe=Ae[Be],ot=Ce[Oe.materialIndex];ot&&ot.visible&&m.push(w,be,ot,X,me.z,Oe)}}else Ce.visible&&m.push(w,be,Ce,X,me.z,null)}}let ue=w.children;for(let be=0,Ce=ue.length;be<Ce;be++)ql(ue[be],V,X,Y)}function $h(w,V,X,Y){let G=w.opaque,ue=w.transmissive,be=w.transparent;p.setupLightsView(X),Te===!0&&pe.setGlobalState(x.clippingPlanes,X),Y&&ne.viewport(T.copy(Y)),G.length>0&&To(G,V,X),ue.length>0&&To(ue,V,X),be.length>0&&To(be,V,X),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Xh(w,V,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Xn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?js:Gn,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ue=p.state.transmissionRenderTarget[Y.id],be=Y.viewport||T;ue.setSize(be.z*x.transmissionResolutionScale,be.w*x.transmissionResolutionScale);let Ce=x.getRenderTarget(),Ae=x.getActiveCubeFace(),Be=x.getActiveMipmapLevel();x.setRenderTarget(ue),x.getClearColor(H),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),$e&&Le.render(X);let Ge=x.toneMapping;x.toneMapping=pi;let Oe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Te===!0&&pe.setGlobalState(x.clippingPlanes,Y),To(w,X,Y),xe.updateMultisampleRenderTarget(ue),xe.updateRenderTargetMipmap(ue),te.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let pt=0,It=V.length;pt<It;pt++){let St=V[pt],xt=St.object,ke=St.geometry,Tt=St.material,ct=St.group;if(Tt.side===un&&xt.layers.test(Y.layers)){let mn=Tt.side;Tt.side=nn,Tt.needsUpdate=!0,qh(xt,X,Y,ke,Tt,ct),Tt.side=mn,Tt.needsUpdate=!0,ot=!0}}ot===!0&&(xe.updateMultisampleRenderTarget(ue),xe.updateRenderTargetMipmap(ue))}x.setRenderTarget(Ce,Ae,Be),x.setClearColor(H,B),Oe!==void 0&&(Y.viewport=Oe),x.toneMapping=Ge}function To(w,V,X){let Y=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ue=w.length;G<ue;G++){let be=w[G],Ce=be.object,Ae=be.geometry,Be=be.group,Ge=be.material;Ge.allowOverride===!0&&Y!==null&&(Ge=Y),Ce.layers.test(X.layers)&&qh(Ce,V,X,Ae,Ge,Be)}}function qh(w,V,X,Y,G,ue){w.onBeforeRender(x,V,X,Y,G,ue),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(x,V,X,Y,w,ue),G.transparent===!0&&G.side===un&&G.forceSinglePass===!1?(G.side=nn,G.needsUpdate=!0,x.renderBufferDirect(X,V,Y,G,w,ue),G.side=hi,G.needsUpdate=!0,x.renderBufferDirect(X,V,Y,G,w,ue),G.side=un):x.renderBufferDirect(X,V,Y,G,w,ue),w.onAfterRender(x,V,X,Y,G,ue)}function Ao(w,V,X){V.isScene!==!0&&(V=Ee);let Y=le.get(w),G=p.state.lights,ue=p.state.shadowsArray,be=G.state.version,Ce=j.getParameters(w,G.state,ue,V,X),Ae=j.getProgramCacheKey(Ce),Be=Y.programs;Y.environment=w.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(w.isMeshStandardMaterial?We:Xe).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",ie),Be=new Map,Y.programs=Be);let Ge=Be.get(Ae);if(Ge!==void 0){if(Y.currentProgram===Ge&&Y.lightsStateVersion===be)return Zh(w,Ce),Ge}else Ce.uniforms=j.getUniforms(w),w.onBeforeCompile(Ce,x),Ge=j.acquireProgram(Ce,Ae),Be.set(Ae,Ge),Y.uniforms=Ce.uniforms;let Oe=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=pe.uniform),Zh(w,Ce),Y.needsLights=$f(w),Y.lightsStateVersion=be,Y.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=Ge,Y.uniformsList=null,Ge}function Yh(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=sr.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Zh(w,V){let X=le.get(w);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}function Gf(w,V,X,Y,G){V.isScene!==!0&&(V=Ee),xe.resetTextureUnits();let ue=V.fog,be=Y.isMeshStandardMaterial?V.environment:null,Ce=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ss,Ae=(Y.isMeshStandardMaterial?We:Xe).get(Y.envMap||be),Be=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ge=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,pt=!!X.morphAttributes.color,It=pi;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(It=x.toneMapping);let St=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xt=St!==void 0?St.length:0,ke=le.get(Y),Tt=p.state.lights;if(Te===!0&&($===!0||w!==M)){let jt=w===M&&Y.id===y;pe.setState(Y,w,jt)}let ct=!1;Y.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Tt.state.version||ke.outputColorSpace!==Ce||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Ae||Y.fog===!0&&ke.fog!==ue||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==pe.numPlanes||ke.numIntersection!==pe.numIntersection)||ke.vertexAlphas!==Be||ke.vertexTangents!==Ge||ke.morphTargets!==Oe||ke.morphNormals!==ot||ke.morphColors!==pt||ke.toneMapping!==It||ke.morphTargetsCount!==xt)&&(ct=!0):(ct=!0,ke.__version=Y.version);let mn=ke.currentProgram;ct===!0&&(mn=Ao(Y,V,G));let ws=!1,gn=!1,_r=!1,At=mn.getUniforms(),wn=ke.uniforms;if(ne.useProgram(mn.program)&&(ws=!0,gn=!0,_r=!0),Y.id!==y&&(y=Y.id,gn=!0),ws||M!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),At.setValue(L,"projectionMatrix",w.projectionMatrix),At.setValue(L,"viewMatrix",w.matrixWorldInverse);let on=At.map.cameraPosition;on!==void 0&&on.setValue(L,re.setFromMatrixPosition(w.matrixWorld)),ee.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&At.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,gn=!0,_r=!0)}if(G.isSkinnedMesh){At.setOptional(L,G,"bindMatrix"),At.setOptional(L,G,"bindMatrixInverse");let jt=G.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),At.setValue(L,"boneTexture",jt.boneTexture,xe))}G.isBatchedMesh&&(At.setOptional(L,G,"batchingTexture"),At.setValue(L,"batchingTexture",G._matricesTexture,xe),At.setOptional(L,G,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",G._indirectTexture,xe),At.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",G._colorsTexture,xe));let En=X.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&ce.update(G,X,mn),(gn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,At.setValue(L,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(wn.envMap.value=Ae,wn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(wn.envMapIntensity.value=V.environmentIntensity),gn&&(At.setValue(L,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&Wf(wn,_r),ue&&Y.fog===!0&&oe.refreshFogUniforms(wn,ue),oe.refreshMaterialUniforms(wn,Y,O,U,p.state.transmissionRenderTarget[w.id]),sr.upload(L,Yh(ke),wn,xe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(sr.upload(L,Yh(ke),wn,xe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&At.setValue(L,"center",G.center),At.setValue(L,"modelViewMatrix",G.modelViewMatrix),At.setValue(L,"normalMatrix",G.normalMatrix),At.setValue(L,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let jt=Y.uniformsGroups;for(let on=0,Yl=jt.length;on<Yl;on++){let Zi=jt[on];Ke.update(Zi,mn),Ke.bind(Zi,mn)}}return mn}function Wf(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function $f(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,V,X){let Y=le.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),le.get(w.texture).__webglTexture=V,le.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let X=le.get(w);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0};let Xf=L.createFramebuffer();this.setRenderTarget=function(w,V=0,X=0){P=w,A=V,E=X;let Y=!0,G=null,ue=!1,be=!1;if(w){let Ae=le.get(w);if(Ae.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ae.__webglFramebuffer===void 0)xe.setupRenderTarget(w);else if(Ae.__hasExternalTextures)xe.rebindTextures(w,le.get(w.texture).__webglTexture,le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Oe=w.depthTexture;if(Ae.__boundDepthTexture!==Oe){if(Oe!==null&&le.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(be=!0);let Ge=le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?G=Ge[V][X]:G=Ge[V],ue=!0):w.samples>0&&xe.useMultisampledRTT(w)===!1?G=le.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[X]:G=Ge,T.copy(w.viewport),N.copy(w.scissor),k=w.scissorTest}else T.copy(Z).multiplyScalar(O).floor(),N.copy(ae).multiplyScalar(O).floor(),k=Pe;if(X!==0&&(G=Xf),ne.bindFramebuffer(L.FRAMEBUFFER,G)&&Y&&ne.drawBuffers(w,G),ne.viewport(T),ne.scissor(N),ne.setScissorTest(k),ue){let Ae=le.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ae.__webglTexture,X)}else if(be){let Ae=V;for(let Be=0;Be<w.textures.length;Be++){let Ge=le.get(w.textures[Be]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,X,Ae)}}else if(w!==null&&X!==0){let Ae=le.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ae.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(w,V,X,Y,G,ue,be,Ce=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){ne.bindFramebuffer(L.FRAMEBUFFER,Ae);try{let Be=w.textures[Ce],Ge=Be.format,Oe=Be.type;if(!ee.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-Y&&X>=0&&X<=w.height-G&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ce),L.readPixels(V,X,Y,G,Ue.convert(Ge),Ue.convert(Oe),ue))}finally{let Be=P!==null?le.get(P).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,V,X,Y,G,ue,be,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae)if(V>=0&&V<=w.width-Y&&X>=0&&X<=w.height-G){ne.bindFramebuffer(L.FRAMEBUFFER,Ae);let Be=w.textures[Ce],Ge=Be.format,Oe=Be.type;if(!ee.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ce),L.readPixels(V,X,Y,G,Ue.convert(Ge),Ue.convert(Oe),0);let pt=P!==null?le.get(P).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,pt);let It=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ld(L,It,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.deleteBuffer(ot),L.deleteSync(It),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,X=0){let Y=Math.pow(2,-X),G=Math.floor(w.image.width*Y),ue=Math.floor(w.image.height*Y),be=V!==null?V.x:0,Ce=V!==null?V.y:0;xe.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,be,Ce,G,ue),ne.unbindTexture()};let qf=L.createFramebuffer(),Yf=L.createFramebuffer();this.copyTextureToTexture=function(w,V,X=null,Y=null,G=0,ue=null){ue===null&&(G!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=G,G=0):ue=0);let be,Ce,Ae,Be,Ge,Oe,ot,pt,It,St=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(X!==null)be=X.max.x-X.min.x,Ce=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,Ge=X.min.y,Oe=X.isBox3?X.min.z:0;else{let En=Math.pow(2,-G);be=Math.floor(St.width*En),Ce=Math.floor(St.height*En),w.isDataArrayTexture?Ae=St.depth:w.isData3DTexture?Ae=Math.floor(St.depth*En):Ae=1,Be=0,Ge=0,Oe=0}Y!==null?(ot=Y.x,pt=Y.y,It=Y.z):(ot=0,pt=0,It=0);let xt=Ue.convert(V.format),ke=Ue.convert(V.type),Tt;V.isData3DTexture?(xe.setTexture3D(V,0),Tt=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(xe.setTexture2DArray(V,0),Tt=L.TEXTURE_2D_ARRAY):(xe.setTexture2D(V,0),Tt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let ct=L.getParameter(L.UNPACK_ROW_LENGTH),mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ws=L.getParameter(L.UNPACK_SKIP_PIXELS),gn=L.getParameter(L.UNPACK_SKIP_ROWS),_r=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Be),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oe);let At=w.isDataArrayTexture||w.isData3DTexture,wn=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let En=le.get(w),jt=le.get(V),on=le.get(En.__renderTarget),Yl=le.get(jt.__renderTarget);ne.bindFramebuffer(L.READ_FRAMEBUFFER,on.__webglFramebuffer),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yl.__webglFramebuffer);for(let Zi=0;Zi<Ae;Zi++)At&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(w).__webglTexture,G,Oe+Zi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(V).__webglTexture,ue,It+Zi)),L.blitFramebuffer(Be,Ge,be,Ce,ot,pt,be,Ce,L.DEPTH_BUFFER_BIT,L.NEAREST);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||le.has(w)){let En=le.get(w),jt=le.get(V);ne.bindFramebuffer(L.READ_FRAMEBUFFER,qf),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yf);for(let on=0;on<Ae;on++)At?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,En.__webglTexture,G,Oe+on):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,En.__webglTexture,G),wn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.__webglTexture,ue,It+on):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jt.__webglTexture,ue),G!==0?L.blitFramebuffer(Be,Ge,be,Ce,ot,pt,be,Ce,L.COLOR_BUFFER_BIT,L.NEAREST):wn?L.copyTexSubImage3D(Tt,ue,ot,pt,It+on,Be,Ge,be,Ce):L.copyTexSubImage2D(Tt,ue,ot,pt,Be,Ge,be,Ce);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else wn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Tt,ue,ot,pt,It,be,Ce,Ae,xt,ke,St.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,ue,ot,pt,It,be,Ce,Ae,xt,St.data):L.texSubImage3D(Tt,ue,ot,pt,It,be,Ce,Ae,xt,ke,St):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ue,ot,pt,be,Ce,xt,ke,St.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ue,ot,pt,St.width,St.height,xt,St.data):L.texSubImage2D(L.TEXTURE_2D,ue,ot,pt,be,Ce,xt,ke,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ws),L.pixelStorei(L.UNPACK_SKIP_ROWS,gn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_r),ue===0&&V.generateMipmaps&&L.generateMipmap(Tt),ne.unbindTexture()},this.initRenderTarget=function(w){le.get(w).__webglFramebuffer===void 0&&xe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?xe.setTextureCube(w,0):w.isData3DTexture?xe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?xe.setTexture2DArray(w,0):xe.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){A=0,E=0,P=null,ne.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Wd={type:"change"},yh={type:"start"},Xd={type:"end"},bl=new rs,$d=new en,W_=Math.cos(70*tr.DEG2RAD),Bt=new F,dn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_h=1e-6,Sl=class extends io{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:ki.ROTATE,TWO:ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Rn,this._lastTargetPosition=new F,this._quat=new Rn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Js,this._sphericalDelta=new Js,this._scale=1,this._panOffset=new F,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new F,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X_.bind(this),this._onPointerDown=$_.bind(this),this._onPointerUp=q_.bind(this),this._onContextMenu=ey.bind(this),this._onMouseWheel=J_.bind(this),this._onKeyDown=K_.bind(this),this._onTouchStart=j_.bind(this),this._onTouchMove=Q_.bind(this),this._onMouseDown=Y_.bind(this),this._onMouseMove=Z_.bind(this),this._interceptControlDown=ty.bind(this),this._interceptControlUp=ny.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wd),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Bt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bl.origin.copy(this.object.position),bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bl.direction))<W_?this.object.lookAt(this.target):($d.setFromNormalAndCoplanarPoint(this.object.up,this.target),bl.intersectPlane($d,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_h||this._lastTargetPosition.distanceToSquared(this.target)>_h?(this.dispatchEvent(Wd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?dn/60*this.autoRotateSpeed*e:dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bt.copy(s).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function X_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function q_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xd),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Y_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(yh)}function Z_(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function J_(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(yh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Xd))}function K_(i){this.enabled!==!1&&this._handleKeyDown(i)}function j_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(yh)}function Q_(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function ey(i){this.enabled!==!1&&i.preventDefault()}function ty(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ny(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var uo=new F;function Pn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;uo.copy(e),uo[n]=0,uo.normalize();let c=.5*o/(o+a),h=1-uo.angleTo(i)/l;return Math.sign(uo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var wl=class i extends cn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new F,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[S+0]=Pn(_,c,"z","y",r,n),f[S+1]=1-Pn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[S+0]=1-Pn(_,c,"z","y",r,n),f[S+1]=1-Pn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[S+0]=1-Pn(_,c,"x","z",r,e),f[S+1]=Pn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[S+0]=1-Pn(_,c,"x","z",r,e),f[S+1]=1-Pn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[S+0]=1-Pn(_,c,"x","y",r,e),f[S+1]=1-Pn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[S+0]=Pn(_,c,"x","y",r,e),f[S+1]=1-Pn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Fe={ink:1456953,effort:2067069,fulcrum:8213160,load:12744476,gear:13933098,gearB:3112885,wood:14264428,woodDark:11039295,ramp:15909997,rail:9413536,steel:12175048,brick:14249806,cream:16774876,goal:7126883,rope:7031339,red:14834763,glass:12577023,sky:14673625},vh=new Map;function ht(i,e={}){let t=`${i}|${JSON.stringify(e)}`;return vh.has(t)||vh.set(t,new Mn({color:i,roughness:.55,metalness:.05,...e})),vh.get(t)}var Mh=new Map;function Je(i,e,t,n,s={}){let r=Math.min(s.radius??.02,i/2.2,e/2.2,t/2.2),o=`${i.toFixed(3)}|${e.toFixed(3)}|${t.toFixed(3)}|${r.toFixed(3)}`;Mh.has(o)||Mh.set(o,r>.004?new wl(i,e,t,2,r):new cn(i,e,t));let a=new ze(Mh.get(o),s.material??ht(n,s.mat));return a.castShadow=s.shadow!==!1,a.receiveShadow=!0,a}function gt(i,e,t,n,s={}){let r=new ze(new os(i,e,t,s.seg??20),s.material??ht(n,s.mat));return r.castShadow=s.shadow!==!1,r.receiveShadow=!0,r}function sn(i,e,t={}){let n=new ze(new hn(i,t.seg??24,Math.round((t.seg??24)*.7)),t.material??ht(e,t.mat));return n.castShadow=t.shadow!==!1,n}function Sh(i,e,t,n,s,r,o,a={}){let l=Math.hypot(t-i,n-e),c=Je(Math.max(l,.01),Math.max(s,.02),r,o,a);return c.position.set((i+t)/2,(e+n)/2,a.z??0),c.rotation.z=Math.atan2(n-e,t-i),c}var iy=new os(1,1,1,8);function Hi(i=Fe.rope,e=.012){let t=new ze(iy,ht(i));return t.userData.radius=e,t.castShadow=!0,t}var El=new F,Tl=new F,sy=new F(0,1,0);function Kn(i,e,t,n,s,r,o){El.set(e,t,n),Tl.set(s,r,o);let a=El.distanceTo(Tl);i.visible=a>1e-4,i.position.copy(El).add(Tl).multiplyScalar(.5),i.scale.set(i.userData.radius,Math.max(a,1e-4),i.userData.radius),i.quaternion.setFromUnitVectors(sy,Tl.sub(El).normalize())}var bh=new Map;function ry(i,e,t=.06,n=null){let s=`${i}|${e}|${t}|${n}`;if(bh.has(s))return bh.get(s);let r=e*i/2,o=r+e*.9,a=r-e*1.1,l=new as,c=Math.PI*2/i;for(let f=0;f<i;f++){let g=f*c;[[a,g-c*.5],[a,g-c*.28],[o,g-c*.16],[o,g+c*.16],[a,g+c*.28]].forEach(([m,p],S)=>{let v=m*Math.cos(p),x=m*Math.sin(p);f===0&&S===0?l.moveTo(v,x):l.lineTo(v,x)})}l.closePath();let h=new qn,u=n??Math.max(.02,r*.12);if(h.absarc(0,0,u,0,Math.PI*2,!0),l.holes.push(h),r>.22)for(let f=0;f<5;f++){let g=f/5*Math.PI*2,_=r*.55,m=r*.17,p=new qn;p.absarc(_*Math.cos(g),_*Math.sin(g),m,0,Math.PI*2,!0),l.holes.push(p)}let d=new Zs(l,{depth:t,bevelEnabled:!0,bevelThickness:.008,bevelSize:.006,bevelSegments:1,curveSegments:6});return d.translate(0,0,-t/2),bh.set(s,d),d}function Vi(i,e,t,n=.06){let s=new ze(ry(i,e,n),ht(t,{metalness:.25,roughness:.4}));s.castShadow=!0,s.receiveShadow=!0;let r=sn(Math.max(.018,e*.7),16777215,{seg:10});return r.position.set(e*i/2*.72,0,n/2+.01),s.add(r),s}function wh(i,e,t,n,s=0){let r=new as;r.absarc(0,0,i,0,Math.PI*2,!1);let o=new qn;if(o.absarc(e,0,t,0,Math.PI*2,!0),r.holes.push(o),s>0){let c=new qn;c.absarc(0,0,s,0,Math.PI*2,!0),r.holes.push(c)}let a=new Zs(r,{depth:.03,bevelEnabled:!1,curveSegments:48});a.rotateX(-Math.PI/2);let l=new ze(a,ht(n,{metalness:.2,roughness:.45}));return l.castShadow=!0,l.receiveShadow=!0,l}function oy(i,{size:e=64,color:t="#163b39",bg:n=null,pad:s=12,bold:r=!0}={}){let o=document.createElement("canvas"),a=o.getContext("2d"),l=`${r?"700 ":""}${e}px "Comic Sans MS", "Comic Sans", "Comic Neue", cursive`;a.font=l;let c=Math.ceil(a.measureText(i).width)+s*2,h=Math.ceil(e*1.3)+s;o.width=c,o.height=h,a.font=l,n&&(a.fillStyle=n,a.beginPath(),a.roundRect(0,0,c,h,16),a.fill()),a.fillStyle=t,a.textBaseline="middle",a.fillText(i,s,h/2+2);let u=new ui(o);return u.colorSpace=Ut,u.anisotropy=4,{tex:u,aspect:c/h}}function Gt(i,e,t={}){let{tex:n,aspect:s}=oy(i,t);return new ze(new Vn(e*s,e),new zn({map:n,transparent:!0,depthWrite:!1}))}function qd(i,e=.09){let n=Math.ceil(i*8)+20,s=96,r=document.createElement("canvas");r.width=s,r.height=n;let o=r.getContext("2d");o.fillStyle="#f7d774",o.fillRect(0,0,s,n),o.strokeStyle="#3c2f12",o.fillStyle="#3c2f12",o.font='700 22px "Comic Sans MS", "Comic Neue", cursive';for(let h=0;h<=i;h++){let u=n-10-h*8,d=h%10===0?40:h%5===0?26:14;o.lineWidth=h%10===0?3:1.5,o.beginPath(),o.moveTo(0,u),o.lineTo(d,u),o.stroke(),h%10===0&&h>0&&o.fillText(String(h),44,u+8)}let a=new ui(r);a.colorSpace=Ut,a.anisotropy=8;let l=n/8/100,c=new ze(new cn(e,l,.015),[ht(15255130),ht(15255130),ht(15255130),ht(15255130),new Mn({map:a,roughness:.7}),ht(15255130)]);return c.userData.zeroOffset=-l/2+10/8/100,c}var Al=null;function fo(){if(Al)return Al;let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d");e.fillStyle="#f5c518",e.fillRect(0,0,64,64),e.fillStyle="#22252a";for(let n=-64;n<128;n+=32)e.beginPath(),e.moveTo(n,0),e.lineTo(n+16,0),e.lineTo(n+16-64,64),e.lineTo(n-64,64),e.fill();let t=new ui(i);return t.wrapS=t.wrapT=Li,t.repeat.set(3,3),t.colorSpace=Ut,t.anisotropy=4,Al=new Mn({map:t,roughness:.5,metalness:.15}),Al}var Yd={gate:"Gate: holds your passenger in the carrier while it lifts, then drops into the floor. A hand-off part, not part of the math.",kicker:"Kicker: a spring paddle. It flips up behind your passenger, then pushes it to the next machine. A hand-off part, not part of the math.","start-gate":"Start Gate: holds your passenger until you press Run.","exit-door":"Exit Door: slides open only when the wheel stops. The pocket must be lined up with it."};var zt={ball:{id:"ball",name:"Pip",kind:"Ping-Pong Ball",title:"Pip The Giant Ping-Pong Ball",weight:12,sound:"tock"},chicken:{id:"chicken",name:"Henrietta",kind:"Chicken",title:"Henrietta The Hen",weight:24,sound:"cluck"},llama:{id:"llama",name:"Cria",kind:"Llama",title:"Cria The Baby Llama",weight:96,sound:"hum"}};var jn=4.5;function Zd(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,int:(n,s)=>n+Math.floor(t()*(s-n+1)),pick:n=>n[Math.floor(t()*n.length)],shuffle:n=>{let s=n.slice();for(let r=s.length-1;r>0;r--){let o=Math.floor(t()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s}}}function Jd(i){let e=3735928559,t=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);e=Math.imul(e^s,2654435761),t=Math.imul(t^s,1597334677)}return e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),(e^t)>>>0}var or=(i,e,t=1)=>{let n=[];for(let s=i;s<=e+1e-9;s+=t)n.push(Math.round(s*1e3)/1e3);return n},et=(i,e=2)=>{if(!Number.isFinite(i))return"\u2014";let t=Math.round(i*10**e)/10**e;return String(t)};function it(i,e=12){if(Number.isInteger(i))return String(i);for(let t=2;t<=e;t++){let n=Math.round(i*t);if(Math.abs(n/t-i)<1e-9){let s=Math.floor(n/t),r=n-s*t;return s?`${s} ${r}/${t}`:`${n}/${t}`}}return et(i,3)}function ay(i,e){for(i=Math.abs(i),e=Math.abs(e);e;)[i,e]=[e,i%e];return i}function po(i,e){let t=ay(i,e);return`${i/t}:${e/t}`}function Rl(i){let e=[{}];for(let t of i){let n=[];for(let s of e)for(let r of t.options)n.push({...s,[t.key]:r});e=n}return e}var gi=.004166666666666667;function jd({x:i,y:e,r:t,mass:n}){return{x:i,y:e,vx:0,vy:0,angle:0,omega:0,r:t,mass:n,inertia:.4*n*t*t,frozen:!1}}function fn(i,e,t,n,s={}){return{ax:i,ay:e,bx:t,by:n,thick:s.thick??.02,restitution:s.restitution??.25,friction:s.friction??.6,frame:s.frame??null,enabled:s.enabled??!0,tag:s.tag??"part",owner:s.owner??null,style:s.style??null,wax:i,way:e,wbx:t,wby:n}}function Kd(i){let e=i.frame;if(!e){i.wax=i.ax,i.way=i.ay,i.wbx=i.bx,i.wby=i.by;return}let t=Math.cos(e.angle||0),n=Math.sin(e.angle||0);i.wax=e.x+i.ax*t-i.ay*n,i.way=e.y+i.ax*n+i.ay*t,i.wbx=e.x+i.bx*t-i.by*n,i.wby=e.y+i.bx*n+i.by*t}function ly(i,e,t){let n=i.frame;if(!n)return[0,0];let s=n.omega||0;return[(n.vx||0)-s*(t-n.y),(n.vy||0)+s*(e-n.x)]}function cy(i,e,t,n,s,r){let o=t-i,a=n-e,l=o*o+a*a,c=l>0?((s-i)*o+(r-e)*a)/l:0;return c=Math.max(0,Math.min(1,c)),[i+o*c,e+a*c]}var Cl=class{constructor(){this.colliders=[],this.cargo=null,this.time=0,this.contacts=[],this.onContact=null}add(...e){for(let t of e)this.colliders.push(t),Kd(t);return e[0]}step(e){let t=this.cargo;this.contacts.length=0;for(let n of this.colliders)Kd(n);if(!t||t.frozen){this.time+=e;return}t.vy-=9.8*e,t.vx*=1-.05*e,t.vy*=1-.05*e,t.omega*=1-.6*e,t.x+=t.vx*e,t.y+=t.vy*e,t.angle+=t.omega*e;for(let n=0;n<3;n++)for(let s of this.colliders){if(!s.enabled)continue;let[r,o]=cy(s.wax,s.way,s.wbx,s.wby,t.x,t.y),a=t.x-r,l=t.y-o,c=Math.hypot(a,l),h=t.r+s.thick;if(c>=h)continue;c<1e-9?(a=0,l=1):(a/=c,l/=c);let u=h-c;t.x+=a*u,t.y+=l*u;let[d,f]=ly(s,r,o),g=t.vx-d,_=t.vy-f,m=g*a+_*l;if(n===0&&this.contacts.push({collider:s,nx:a,ny:l,speed:-m}),m>=0)continue;let S=-(1+(-m>.6?s.restitution:0))*m;t.vx+=a*S,t.vy+=l*S,n===0&&this.onContact&&this.onContact(s,-m);let v=-l,x=a,R=-t.omega*t.r,E=-(g*v+_*x+R)/3.5,P=s.friction*S;E>P?E=P:E<-P&&(E=-P),t.vx+=v*E,t.vy+=x*E,t.omega+=-t.r*E*t.mass/t.inertia}this.time+=e}};var xi={cw:.27,floor0:.3,gap:.3,slotClear:.07,sillOffset:.105,kickSpeed:1.8,settleSpeed:.12};function hy(i,e){let{cw:t,floor0:n,gap:s,slotClear:r,sillOffset:o}=xi,a=i+t+.05+s,l=n+e/100-o,c=2*.12+r,h=a+.95,u=l-.13;return{cx:i,xw:a,S:l,h:c,xOut:h,yOut:u,inX:i-t-.45,inY:n+.08}}function Qn({ox:i,oy:e,cx:t,targetCm:n,drive:s,kickDelay:r=null,rackLimitCm:o=1/0,hold:a=!1,startRunning:l=!1}){let{cw:c,floor0:h}=xi,u=hy(t,n),d=(A,E)=>[i+A,e+E],f=[],g=(A,E,P,y,M={})=>{let[T,N]=d(A,E),[k,H]=d(P,y),B=fn(T,N,k,H,M);return f.push(B),B};g(u.inX,u.inY-.03,t-c-.04,h-.03+.005,{thick:.03,friction:.7,style:"ramp"}),g(t-c-.6,-.03,u.xw,-.03,{thick:.03,tag:"ground",restitution:.35,style:"hidden"}),g(u.xw,0,u.xw,u.S,{thick:.03,restitution:.15,style:"hidden"}),g(u.xw,u.S-.03,u.xw+.3,u.S-.035,{thick:.03,friction:.7,style:"sill"}),g(u.xw+.3,u.S-.035,u.xOut,u.yOut-.03,{thick:.03,friction:.7,style:"ramp"}),g(u.xw,u.S+u.h,u.xw,u.S+u.h+1.4,{thick:.03,restitution:.15,style:"hidden"}),g(u.xw,u.S+u.h+.03,u.xw+.3,u.S+u.h+.03,{thick:.03,restitution:.15,style:"hidden"});let _={x:i+t,y:e+h,angle:0,vx:0,vy:0,omega:0},m={x:i+t-c,y:e+h,angle:0,vx:0,vy:0,omega:0},p=fn(-c-.04,-.03,c+.04,-.03,{frame:_,thick:.03,friction:.8,restitution:.1,style:"hidden"}),S=fn(c+.03,0,c+.03,.27,{frame:_,thick:.025,restitution:.2,style:"hidden"}),v=fn(0,.005,0,.21,{frame:m,thick:.025,enabled:!1,restitution:.05,friction:.2,style:"hidden"});f.push(p,S,v);let x={colliders:f,input:{x:i+u.inX,y:e+u.inY},output:{x:i+u.xOut,y:e+u.yOut},spawn:{x:i+t+.05,y:e+h+.12+.002},geometry:{...u,ox:i,oy:e,cw:c,floor0:h},phase:"idle",timer:0,settle:0,lift:0,vlift:0,kickX:-c,gateOpen:0,kickerUp:0,drive:s,failed:null,passed:!1,visual:{}},R=A=>A&&Math.abs(A.x-_.x)<c+.02&&A.y>_.y&&A.y<_.y+.45;return x.isLoaded=A=>R(A),x.readyToArm=(A,E)=>x.phase!=="idle"||!R(A)?(x.settle=0,!1):(Math.hypot(A.vx,A.vy)<xi.settleSpeed?x.settle+=E:x.settle=0,x.settle>.25),x.arm=()=>{x.phase="arming",x.timer=0,v.enabled=!0},x.update=(A,E)=>{x.timer+=A;let P=R(E);if(x.phase==="arming")x.kickerUp=Math.min(1,x.timer/.25),x.timer>.3&&(x.phase="running",x.timer=0,s.start?.());else if(x.phase==="running"){let M=s.step(A,P);x.vlift=A>0?(M.lift-x.lift)/A:0,x.lift=M.lift,M.fail?a||(x.failed=M.fail,x.phase="stalled",x.vlift=0):x.lift*100>o?(x.phase="derailed",x.failed={code:"derail",text:"The rack ran past the end of its teeth, slipped off the pinion, and dropped."}):M.done&&!a&&(x.phase="stopped",x.timer=0,x.vlift=0,x.stopVelocity=M.impactSpeed??0)}else if(x.phase==="derailed")x.vlift-=9.8*A,x.lift=Math.max(0,x.lift+x.vlift*A),x.lift===0&&(x.vlift=0);else if(x.phase==="stopped"){let M=E&&Math.hypot(E.vx-0,E.vy)<.25;(r!=null?x.timer>=r:x.timer>.45&&M||x.timer>2.5)&&(x.phase="kicking",x.timer=0,S.enabled=!1)}else x.phase==="kicking"?(x.gateOpen=Math.min(1,x.timer/.05),x.timer>.06&&(x.kickX=Math.min(c+.08,x.kickX+xi.kickSpeed*A)),x.kickX>=c+.08&&(x.phase="done",x.timer=0)):x.phase==="done"&&(x.kickX=Math.max(-c,x.kickX-.8*A),v.enabled=!1,x.kickX<=-c&&(x.kickerUp=Math.max(0,x.kickerUp-A/.25)));_.y=e+h+x.lift,_.vy=x.vlift,m.y=_.y,m.vy=_.vy;let y=x.phase==="kicking"&&x.timer>.06&&x.kickX<c+.08?xi.kickSpeed:0;m.x=_.x+x.kickX,m.vx=y,E&&!x.passed&&E.x>i+u.xw+.2&&E.y>e+u.S-.15&&(x.passed=!0),x.visual={carrierY:_.y,lift:x.lift,kickX:x.kickX,kickerUp:x.kickerUp,gateOpen:x.gateOpen,phase:x.phase,...s.visual?.()??{}}},x.busy=()=>["arming","running","stopped","kicking"].includes(x.phase),x.missReason=()=>{let A=x.lift*100;return x.failed?x.failed:x.phase==="idle"?{code:"never-arrived",text:"The cargo never settled into the carrier."}:A<n-jn?{code:"too-low",text:`The carrier stopped ${Math.round(n-A)} cm below the doorway, so the cargo hit the wall under the slot.`}:A>n+jn?{code:"too-high",text:`The carrier stopped ${Math.round(A-n)} cm above the doorway, so the cargo hit the wall over the slot.`}:x.phase==="done"||x.phase==="kicking"?{code:"bounced",text:"The cargo was bouncing when the kicker fired and missed the doorway."}:{code:"missed",text:"The cargo missed the doorway."}},x.measured=()=>({liftCm:Math.round(x.lift*1e3)/10,targetCm:n}),x.hold=a,l&&(x.phase="running",x.kickerUp=1,v.enabled=!0,x.lift=s.initialLift?.()??0),x.update(0,null),x}var ar=9.8;function _i(i){return i<=20?Math.ceil(i-1e-9):i<=100?Math.ceil(i/2-1e-9)*2:i<=400?Math.ceil(i/5-1e-9)*5:Math.ceil(i/10-1e-9)*10}function Zt(i,e){let t=Math.abs(i-e);return t<=jn-1.5?"pass":t>=jn+1.5?"fail":"edge"}function ei(i,e){return i>=e*1.04?"pass":i<=e?"fail":"edge"}function ti(...i){return i.includes("fail")?"fail":i.includes("edge")?"edge":"pass"}function yi(i,e){return i<e-jn?`Lifts ${et(i,1)} cm, but the doorway is ${e} cm up (too low).`:i>e+jn?`Lifts ${et(i,1)} cm, but the doorway is ${e} cm up (too high).`:`Lifts ${et(i,1)} cm to the ${e} cm doorway.`}function In(i,e,t,{allowEdges:n=!1}={}){for(let s of t){let r=Rl(i.variables(s)),o=0,a=0;for(let l of r){let c=i.predict(s,l,e).verdict;c==="pass"?o++:c==="edge"&&a++}if(o>0&&(n||a===0))return s}throw new Error(`No valid ${i.type} configuration for ${e.id}`)}function Qd(i,e,t){let n=Rl(i.variables(e)),s=n[Math.floor(n.length/2)];return[s,...n].find(o=>i.predict(e,o,t).verdict==="fail")??s}function ni(i){return{code:"stall",text:i}}var vi=(i,e=.25)=>Math.min(1,i/e);var uy=(i,e,t)=>i+(e-i)*t,_s=Math.PI*2,lr=i=>i-Math.floor(i);function ef({type:i,title:e,subtitle:t,compound:n}){let s=n?[12,24,36]:[12,18,24,36],r=n?[12,24,36,48]:[12,24,36,48],o=n?[{key:"driverA",label:"Gear A (Driver)",help:"Teeth on the motor gear",options:s,unit:"teeth"},{key:"drivenB",label:"Gear B (Driven)",help:"Teeth on the gear that A turns",options:r,unit:"teeth"},{key:"driverC",label:"Gear C (Driver)",help:"Teeth on the gear sharing a shaft with B",options:s,unit:"teeth"},{key:"drivenD",label:"Gear D (Driven)",help:"Teeth on the gear that turns the pinion",options:r,unit:"teeth"}]:[{key:"driverA",label:"Driver Gear",help:"Teeth on the motor gear",options:s,unit:"teeth"},{key:"drivenB",label:"Driven Gear",help:"Teeth on the gear that turns the pinion",options:r,unit:"teeth"}],a={type:i,family:"gear",title:e,subtitle:t,compound:n,blurb:n?"Two gear pairs work together. Multiply the two gear ratios to find how far the pinion turns, then how far the rack lifts.":"The motor turns the driver gear. The driven gear turns the pinion, and the pinion pushes the rack up. Rotary motion becomes linear motion.",width:3.3,carrierX:2.35,variables:()=>o,generate(l,c){let h=c.weight,u=[];for(let d of n?[2,3,4,6]:[2,3,4])for(let f of n?[30,40,60]:[30,40,50]){let g=[];for(let _ of s)for(let m of r)if(n)for(let p of s)for(let S of r)g.push({driverA:_,drivenB:m,driverC:p,drivenD:S});else g.push({driverA:_,drivenB:m});for(let _ of g){let m=n?_.driverA/_.drivenB*(_.driverC/_.drivenD):_.driverA/_.drivenB;if(n&&(_.driverA===_.drivenB||_.driverC===_.drivenD))continue;let p=d*m*f;if(Math.abs(p-Math.round(p))>1e-9||p<40||p>130)continue;let S=_i(h*m*uy(1.15,1.4,l.next()));u.push({motorTurns:d,pinionTravel:f,motorForce:S,targetCm:p,answer:_})}}return In(a,c,l.shuffle(u),{allowEdges:n})},numbers(l,c,h){let u=c.drivenB/c.driverA,d=n?c.drivenD/c.driverC:1,f=u*d,g=l.motorTurns/f;return{gr:f,r1:u,r2:d,W:h.weight,pinionTurns:g,rise:g*l.pinionTravel,rackForce:l.motorForce*f,ma:f}},predict(l,c,h){let u=a.numbers(l,c,h),d=ei(u.rackForce,u.W);return d==="fail"?{verdict:"fail",code:"stall",reason:`The rack pushes with ${et(u.rackForce,1)} N, not more than the ${u.W} N load.`,...u}:{verdict:ti(d,Zt(u.rise,l.targetCm)),code:"lift",reason:yi(u.rise,l.targetCm),...u}},explain(l,c,h){let u=a.numbers(l,c,h);return{ma:{label:"Gear Ratio",expr:n?`(B \xF7 A) \xD7 (D \xF7 C) = (${c.drivenB} \xF7 ${c.driverA}) \xD7 (${c.drivenD} \xF7 ${c.driverC})`:`Driven Teeth \xF7 Driver Teeth = ${c.drivenB} \xF7 ${c.driverA}`,value:`${it(u.gr)}  (${n?po(c.drivenB*c.drivenD,c.driverA*c.driverC):po(c.drivenB,c.driverA)})`},rows:[{term:"driven-gear",label:"Pinion Turns",expr:`Motor Turns \xF7 Gear Ratio = ${l.motorTurns} \xF7 ${it(u.gr)}`,value:`${et(u.pinionTurns,2)} turns`},{term:"load-distance",label:"Rack Lift",expr:`Pinion Turns \xD7 ${l.pinionTravel} cm per turn`,value:`${et(u.rise,1)} cm`,given:`Doorway: ${l.targetCm} cm up`,ok:Zt(u.rise,l.targetCm)==="pass"},{term:"effort-force",label:"Rack Push",expr:`Motor Push \xD7 Gear Ratio = ${l.motorForce} N \xD7 ${it(u.gr)}`,value:`${et(u.rackForce,1)} N`,given:`Load: ${u.W} N`,ok:u.rackForce>u.W}]}},build(l,c,h,u,d){let f=a.numbers(l,c,h),g=f.rackForce>h.weight,_=0,m=0,p={step(v,x){if(m+=v,x&&!g)return m>1.3?{lift:0,fail:ni(`The motor hums but stalls: the rack only pushes ${et(f.rackForce,1)} N against the ${h.weight} N load.`)}:{lift:0};_=Math.min(l.motorTurns,_+.55*vi(m)*v);let R=_/f.gr*l.pinionTravel/100;return _>=l.motorTurns?{lift:R,done:!0}:{lift:R}},visual:()=>({motorTurns:_,strain:g?0:Math.sin(m*40)*.004})},S=Qn({ox:u,oy:d,cx:a.carrierX,targetCm:l.targetCm,drive:p,rackLimitCm:l.targetCm+22});return S.mech={settings:c,gr:f.gr,r1:f.r1,rackLimitCm:l.targetCm+22,pinionTravel:l.pinionTravel},S}};return a}var tf=ef({type:"rack",title:"Rack And Pinion Lift",subtitle:"Rotary To Linear",compound:!1}),nf=ef({type:"rack2",title:"Compound Gear Lift",subtitle:"Two Gear Pairs",compound:!0}),bt={xt:1.4,y1:1.4,gap:.05,holeR:.19,rhoA:.28,module:.035,speed:.2,pass:.03,fail:.075};function sf(i,e){let t=bt.module*(i+e)/2;return{d:t,rhoA:bt.rhoA,rhoB:t-bt.rhoA,rA:bt.module*i/2,rB:bt.module*e/2}}function rf(i,e,t){let n=_s*(t-i.topTurns),s=_s*(i.bottomTurns-t*e.driverA/e.drivenB);return[n,s]}var Eh=(i,e)=>2*i*Math.abs(Math.sin(e/2));function dy(i,e){let t=sf(e.driverA,e.drivenB),n=1/0,s=null;for(let r=0;r<=i.motorTurns+1e-9;r+=5e-4){let[o,a]=rf(i,e,r),l=Math.max(Eh(t.rhoA,o),Eh(t.rhoB,a));l<n&&(n=l,s=r)}return{margin:n,at:s}}var Pl={type:"holes",family:"gear",title:"Hole Aligner",subtitle:"Line Up Two Spinning Holes",blurb:"Two spinning plates each have a hole. The ball drops through only when both holes are under the tube at the same moment.",width:2.9,variables:()=>[{key:"driverA",label:"Top Gear (Driver)",help:"Teeth on the motor gear that spins the top plate",options:[16,24,32],unit:"teeth"},{key:"drivenB",label:"Bottom Gear (Driven)",help:"Teeth on the gear that spins the bottom plate",options:[16,24,32,48],unit:"teeth"}],generate(i,e){let t=[];for(let n of[2,3])for(let s of[.25,.5,.75])for(let r of[0,1]){let o=s+r;if(!(o>n-.25))for(let a of[16,24,32])for(let l of[16,24,32,48]){if(a===l)continue;let c=lr(o*a/l);c<.05||c>.95||t.push({motorTurns:n,topTurns:s,bottomTurns:Math.round(c*1e6)/1e6,answer:{driverA:a,drivenB:l}})}}return In(Pl,e,i.shuffle(t))},numbers(i,e){let t=e.drivenB/e.driverA,{margin:n,at:s}=dy(i,e);return{gr:t,margin:n,at:s,bottomPerTop:1/t}},predict(i,e){let t=Pl.numbers(i,e),n=t.margin<=bt.pass?"pass":t.margin>=bt.fail?"fail":"edge";return{verdict:n,code:"align",reason:n==="pass"?`The holes line up after ${et(t.at,2)} turns of the top gear.`:"The holes never line up while the motor runs.",...t}},explain(i,e){let t=e.drivenB/e.driverA,n=i.topTurns,s=i.bottomTurns,r=[];for(let o=0;n+o<=i.motorTurns+1e-9;o++){let a=(n+o)/t;r.push({term:"driven-gear",label:`Top Hole Arrives (${it(n+o)} turns)`,expr:`Bottom Turns = ${it(n+o)} \xF7 ${it(t)}`,value:`${it(Math.round(a*1e3)/1e3)} turns`,given:`Bottom hole arrives at ${it(s)}, ${it(s+1)}, ${it(s+2)}\u2026 turns`,ok:Math.abs(lr(a-s+.5)-.5)<.02})}return{ma:{label:"Gear Ratio",expr:`Driven Teeth \xF7 Driver Teeth = ${e.drivenB} \xF7 ${e.driverA}`,value:`${it(t)}  (${po(e.drivenB,e.driverA)})`},rows:r}},build(i,e,t,n,s){let{xt:r,y1:o,gap:a,holeR:l,speed:c}=bt,h=o-a,u=sf(e.driverA,e.drivenB),d=[],f=(k,H,B,I,U={})=>{let O=fn(n+k,s+H,n+B,s+I,{thick:.02,...U});return d.push(O),O},g=r-.155,_=r+.155;f(0,2.3-.03,g,2.16,{thick:.03,friction:.7,style:"ramp"}),f(g,.5,g,2.12,{style:"glass"}),f(_,.8,_,2.75,{style:"glass"}),f(g,.56,_+.18,.42,{thick:.03,restitution:.15,style:"ramp"}),f(_+.18,.42-.005,2.9,.27,{thick:.03,friction:.7,style:"ramp"});let m={x:n+r,y:s+o,angle:0,vx:0,vy:0,omega:0},p=fn(-.06,0,.06,0,{frame:m,thick:.02,friction:.3,restitution:0,style:"hidden"});d.push(p);let S=0,v=0,x="idle",R=0,A=!1,E=!1,P=null,y=0,M=(k,H,B)=>{let I=l-Eh(k,H);return I>=.12?-1/0:I<=0?B+.12:B+Math.sqrt(.12*.12-I*I)},T={colliders:d,input:{x:n,y:s+2.3},output:{x:n+2.9,y:s+.27},spawn:{x:n+r,y:s+o+.12+.003},geometry:{ox:n,oy:s,xt:r,y1:o,y2:h,...u},mech:{settings:e,gr:e.drivenB/e.driverA,...u},phase:x,failed:null,passed:!1,visual:{}},N=k=>k&&Math.abs(k.x-(n+r))<.2&&k.y>s+h-.05&&k.y<s+2.7;return T.readyToArm=(k,H)=>T.phase!=="idle"||!N(k)?(R=0,!1):(R=Math.hypot(k.vx,k.vy)<.1?R+H:0,R>.3),T.arm=()=>{T.phase="running",v=0},T.isLoaded=N,T.update=(k,H)=>{T.phase==="running"?(v+=k,S=Math.min(i.motorTurns,S+c*vi(v,.4)*k),S>=i.motorTurns&&(T.phase="stopped",y=0)):T.phase==="stopped"&&(y+=k,!E&&y>1.2&&(T.failed={code:"misaligned",text:"The motor stopped, and the two holes never lined up under the tube at the same time."}));let[B,I]=rf(i,e,S);H&&!E&&H.y<s+h-.01&&(E=!0);let U=-1/0;E||(U=Math.max(M(u.rhoA,B,s+o),M(u.rhoB,I,s+h))),Number.isFinite(U)&&H&&H.y>U-.06?(p.enabled=!0,m.y=U-.12-.02,m.vy=P!=null&&Number.isFinite(P)&&k>0?Math.max(-3,Math.min(3,(U-P)/k)):0):p.enabled=!1,P=U,H&&!T.passed&&H.x>n+r+.35&&H.y<s+.9&&(T.passed=!0),T.visual={turnsA:S,angleA:B,angleB:I,phase:T.phase,through:E}},T.busy=()=>T.phase==="running",T.missReason=()=>T.failed??{code:"misaligned",text:"The holes never lined up while the motor was running."},T.measured=()=>({turns:Math.round(S*100)/100,through:E}),T.update(0,null),T}},Jt={cx:1.3,cy:2,rim:.78,shroud:.82,speed:.45,open:.34,pass:3,fail:13},mo={type:"wheel",family:"gear",title:"Sorting Wheel",subtitle:"Stop At The Exit Door",blurb:"A crank turns the driver gear a set number of times. The big wheel turns with the driven gear. The exit door only opens if the pocket stops right in front of it.",width:3.1,variables:()=>[{key:"driverA",label:"Crank Gear (Driver)",help:"Teeth on the gear the crank turns",options:[12,16,24,32],unit:"teeth"},{key:"drivenB",label:"Wheel Gear (Driven)",help:"Teeth on the gear that turns the wheel",options:[16,24,32,48,64],unit:"teeth"}],generate(i,e){let t=[];for(let n of[1,2,3])for(let s of[12,16,24,32])for(let r of[16,24,32,48,64]){let o=lr(n*s/r),a=o*360;a<110||a>200||t.push({crankTurns:n,exitTurns:Math.round(o*1e6)/1e6,answer:{driverA:s,drivenB:r}})}return In(mo,e,i.shuffle(t))},numbers(i,e){let t=e.drivenB/e.driverA,n=i.crankTurns/t,s=lr(n),r=Math.abs(lr(s-i.exitTurns+.5)-.5)*360;return{gr:t,wheelTurns:n,stop:s,diffDeg:r}},predict(i,e){let t=mo.numbers(i,e),n=t.diffDeg<=Jt.pass?"pass":t.diffDeg>=Jt.fail?"fail":"edge";return{verdict:n,code:"stop",reason:`The wheel turns ${it(Math.round(t.wheelTurns*1e3)/1e3)} turns and stops ${n==="pass"?"at":"away from"} the exit door.`,...t}},explain(i,e){let t=mo.numbers(i,e);return{ma:{label:"Gear Ratio",expr:`Driven Teeth \xF7 Driver Teeth = ${e.drivenB} \xF7 ${e.driverA}`,value:`${it(t.gr)}  (${po(e.drivenB,e.driverA)})`},rows:[{term:"driven-gear",label:"Wheel Turns",expr:`Crank Turns \xF7 Gear Ratio = ${i.crankTurns} \xF7 ${it(t.gr)}`,value:`${it(Math.round(t.wheelTurns*1e3)/1e3)} turns`,given:`Exit door: ${it(i.exitTurns)} turn (or ${it(i.exitTurns+1)}, ${it(i.exitTurns+2)}\u2026)`,ok:t.diffDeg<=Jt.pass}]}},build(i,e,t,n,s){let{cx:r,cy:o,rim:a,shroud:l,speed:c}=Jt,h=e.drivenB/e.driverA,u=i.exitTurns*_s,d=[],f=(ve,Te,$,q,re={})=>{let me=fn(n+ve,s+Te,n+$,s+q,{thick:.02,...re});return d.push(me),me},g=(ve,Te)=>[r+Te*Math.sin(ve),o+Te*Math.cos(ve)];f(0,3.25-.03,r-.36,3.05,{thick:.03,friction:.7,style:"ramp"}),f(r-.36,3.05,r-.17,2.85,{style:"ramp"}),f(r+.42,3.3,r+.17,2.85,{style:"ramp"});let _=Jt.open/2/l+.04,m=60/360*_s,p=300/360*_s,S=(ve,Te)=>{let $=Math.max(2,Math.ceil((Te-ve)/.12));for(let q=0;q<$;q++){let re=g(ve+(Te-ve)*q/$,l),me=g(ve+(Te-ve)*(q+1)/$,l);f(re[0],re[1],me[0],me[1],{friction:.15,restitution:.1,style:"shroud"})}};S(m,u-_),S(u+_,p);let v=g(u-_,l),x=g(u+_,l),R=f(v[0],v[1],x[0],x[1],{friction:.15,restitution:.1,style:"door"}),A=[Math.sin(u),Math.cos(u)],E=g(u-_,l),P=g(u+_,l),y=.32;f(E[0],E[1],E[0]+A[0]*y,E[1]+A[1]*y,{style:"ramp"}),f(P[0],P[1],P[0]+A[0]*y,P[1]+A[1]*y,{style:"ramp"});let M=[r+(l+y)*A[0],o+(l+y)*A[1]],T=3.1,N=.25,k=Math.min(M[0]-.35,r+.2),H=Math.min(M[1]-.25,o-1);f(k,H,T,N,{thick:.03,friction:.7,style:"ramp"}),f(k,H,k-.02,H+.5,{style:"post"});let B={x:n+r,y:s+o,angle:0,vx:0,vy:0,omega:0},I=[fn(-.16,.4,.16,.4,{frame:B,thick:.02,friction:.4,style:"hidden"}),fn(-.155,.4,-.155,.76,{frame:B,thick:.02,friction:.2,style:"hidden"}),fn(.155,.4,.155,.76,{frame:B,thick:.02,friction:.2,style:"hidden"})];d.push(...I);let U=0,O=0,K=0,J=0,Z={colliders:d,input:{x:n,y:s+3.25},output:{x:n+T,y:s+N},spawn:{x:n+r,y:s+o+.42+.12+.003},geometry:{ox:n,oy:s,cx:r,cy:o,rim:a,shroud:l,exitAng:u,half:_,mouth:M,startX:k,startY:H,outX:T,outY:N},mech:{settings:e,gr:h},phase:"idle",failed:null,passed:!1,visual:{}},ae=()=>U/h*_s,Pe=ve=>{if(!ve)return!1;let Te=ae(),$=r+.55*Math.sin(Te),q=o+.55*Math.cos(Te);return Math.hypot(ve.x-(n+$),ve.y-(s+q))<.3};return Z.isLoaded=Pe,Z.readyToArm=(ve,Te)=>Z.phase!=="idle"||!Pe(ve)?(J=0,!1):(J=Math.hypot(ve.vx,ve.vy)<.1?J+Te:0,J>.3),Z.arm=()=>{Z.phase="running",O=0},Z.update=(ve,Te)=>{let $=0;if(Z.phase==="running"){O+=ve;let re=c*vi(O,.4)*ve;U=Math.min(i.crankTurns,U+re),$=re/ve,U>=i.crankTurns&&(Z.phase="stopped",K=0,R.enabled=!1)}else if(Z.phase==="stopped"&&(K+=ve,!Z.passed&&K>2)){let re=Math.abs(lr(U/h-i.exitTurns+.5)-.5);Z.failed={code:"wrong-stop",text:`The wheel stopped ${it(Math.round(re*24)/24)} of a turn away from the exit door, so the pocket stayed shut.`}}let q=ae();B.angle=-q,B.omega=-($/h)*_s,Te&&!Z.passed&&Te.y<s+Z.geometry.startY+.2&&Te.x>n+Z.geometry.startX&&Te.x<n+T+.1&&(Z.passed=!0),Z.visual={crankTurns:U,wheelAngle:q,doorOpen:Z.phase==="stopped"?Math.min(1,K/.25):0,phase:Z.phase}},Z.busy=()=>Z.phase==="running",Z.missReason=()=>Z.failed??{code:"wrong-stop",text:"The pocket did not stop at the exit door."},Z.measured=()=>({wheelTurns:Math.round(U/h*1e3)/1e3,exitTurns:i.exitTurns}),Z.update(0,null),Z}};var Ht=-.42;function rn(i,e){return i.userData.drag=e,i.traverse?.(t=>{t.userData.drag=e}),i}var go=(i,e,t,n,s,r="z",o=0)=>({key:i,label:s,plane:r,z:o,y:t,value:a=>2*(r==="y"?Math.hypot(a.x-e,a.z-o):Math.hypot(a.x-e,a.y-t))/n,cursor:"nwse-resize",hint:`Drag the edge out for more teeth, in for fewer: ${s}`}),pn=.014,Il=null;function fy(){if(Il)return Il;class i extends tn{getPoint(t,n=new F){let s=t*Math.PI*2*9;return n.set(t,.03*Math.sin(s),.03*Math.cos(s))}}return Il=new Jr(new i,160,.006,5,!1),Il}function Th(i,e,t){let n=i.geometry,{ox:s,oy:r,cx:o,cw:a,floor0:l,xw:c,S:h,h:u}=n,d=Z=>s+Z,f=Z=>r+Z,g=h+u+.9;for(let Z of[-1,1]){let ae=Je(.05,g,.05,Fe.steel,{mat:{metalness:.5,roughness:.3}});ae.position.set(d(o+Z*(a+.08)),f(g/2),-.24),t.add(ae)}let _=Je(c-(o-a-.5),.02,.9,6254443);_.position.set(d((c+o-a-.5)/2),f(.01),-.1),t.add(_);let m=.32,p=.95,S=Je(m,h,p,Fe.brick);S.position.set(d(c+m/2),f(h/2),-.15),t.add(S);let v=Je(m,1.4,p,Fe.brick);v.position.set(d(c+m/2),f(h+u+.7),-.15),t.add(v);let x=Je(m,u,.3,10111541);x.position.set(d(c+m/2),f(h+u/2),-.47),t.add(x);for(let Z of[h,h+u]){let ae=Je(m+.06,.05,p+.04,Fe.cream);ae.position.set(d(c+m/2),f(Z),-.15),t.add(ae)}let R=Gt(`Doorway ${e.targetCm} cm`,.16,{bg:"#fff6dc",color:"#7a2f1c",size:56});R.position.set(d(c+m/2),f(h+u+.22),.34),t.add(R);let A=Math.ceil((e.targetCm+40)/10)*10,E=qd(A);E.position.set(d(o-a-.16),f(l)-E.userData.zeroOffset,.22),t.add(E);let P=Je(.22,.012,.03,Fe.red);P.position.set(d(o-a-.16),f(l+e.targetCm/100),.24),t.add(P);let y=new nt;t.add(y);let M=Je(2*a+.1,.06,.44,Fe.wood);M.position.set(0,-.03,0),y.add(M);let T=Je(2*a+.1,.5,.04,Fe.woodDark);T.position.set(0,.22,-.23),y.add(T);let N=new ze(new cn(.04,.27,.4).translate(0,.135,0),fo());N.castShadow=!0,N.position.set(a+.03,0,0),N.userData.part="gate",y.add(N);let k=Je(.07,.02,.44,2830131,{shadow:!1});k.position.set(a+.03,-.005,0),y.add(k);let H=new nt;y.add(H);let B=new ze(new cn(.05,.2,.38).translate(0,.1,0),fo());B.castShadow=!0,B.userData.part="kicker",H.add(B);let I=gt(.018,.018,.42,7041909);I.rotation.x=Math.PI/2,H.add(I);let U=new ze(fy(),ht(10134694,{metalness:.6}));U.userData.part="kicker",y.add(U);let O=Hi(7041909,.012);O.userData.part="kicker",y.add(O);let K=Je(.06,.1,.08,7041909);K.position.set(-a-.02,.12,-.17),y.add(K);let J=new ze(new di(.035,.08,3),ht(Fe.ink));return J.rotation.z=Math.PI/2,J.position.set(-a-.09,0,.24),y.add(J),{top:g,X:d,Y:f,update(Z){y.position.set(d(o),Z.carrierY+(Z.strain??0),0),N.position.y=-Z.gateOpen*.3;let ae=Z.kickerUp??0;H.position.set(Z.kickX,0,0),H.rotation.z=-(1-ae)*Math.PI/2;let Pe=Z.kickX-.03,ve=Pe-(-a+.01);O.visible=U.visible=ae>.6&&ve>.02,Kn(O,-a+.01,.12,-.17,Pe,.12,-.17),U.position.set(-a+.01,.12,-.17),U.scale.set(Math.max(.02,ve),1,1)}}}function py(i,e,t,n,s){let r=Th(i,e,n),{X:o,Y:a}=r,l=i.mech,c=i.geometry,h=o(l.pivotX),u=a(l.pivotY),d=new nt;d.position.set(h,u,Ht),n.add(d);let f=s==="seesaw"?[-l.Le,l.Ll]:s==="wheelbarrow"?[0,l.Le]:[0,l.Ll],g=Je(f[1]-f[0]+.12,.11,.12,13226961,{mat:{metalness:.4,roughness:.35}});g.position.x=(f[0]+f[1])/2,d.add(g);let _=s==="seesaw"?[-l.Le,0]:[0,l.Le],m=[0,l.Ll],p=Je(Math.abs(_[1]-_[0]),.045,.13,Fe.effort);p.position.set((_[0]+_[1])/2,.07,0),d.add(p);let S=Je(m[1]-m[0],.045,.13,Fe.load);S.position.set((m[0]+m[1])/2,s==="seesaw"?.07:-.07,0),d.add(S);for(let P=f[0];P<=f[1]+1e-6;P+=.25){let y=gt(.014,.014,.012,3228223,{seg:10});y.rotation.x=Math.PI/2,y.position.set(P,0,.056),d.add(y)}let v=u-a(0),x=gt(.03,.2,v,Fe.fulcrum,{seg:3});x.position.set(h,a(v/2),Ht-.02),n.add(x);let R=gt(.04,.04,.2,16765286);if(R.rotation.x=Math.PI/2,R.position.set(h,u,Ht),n.add(R),s==="seesaw"){let P=h-l.Le,y={key:"fulcrum",label:"Effort Arm",z:Ht,value:M=>(M.x-P)*100,cursor:"ew-resize",hint:"Drag the fulcrum along the beam"};rn(x,y),rn(R,y)}else if(s==="wheelbarrow"){let P=h+l.Ll,y={key:"loadArm",label:"Load Arm",z:Ht,value:M=>(P-M.x)*100,cursor:"ew-resize",hint:"Drag the fulcrum along the beam"};rn(x,y),rn(R,y)}let A=Hi(5925736,.015);n.add(A);let E={};if(s==="seesaw"){let P=gt(.14,.14,.2,Fe.effort,{mat:{metalness:.3}});n.add(P);let y=Gt(`${e.effortWeight} N`,.1,{color:"#ffffff"});P.add(y),y.position.set(0,0,.142);let M=Hi();n.add(M);let T=Je(.3,.12,.3,7044987);n.add(T);let N=u;T.position.set(h-l.Le,N-l.effortDrop-.36-.06,Ht),E={wt:P,cord:M,stop:T}}else if(s==="wheelbarrow"){let P=Je(.34,.24,.3,Fe.effort);P.position.set(h+l.Le,u+l.pull+.55,Ht),n.add(P);let y=gt(.07,.07,.32,3228223);y.rotation.x=Math.PI/2,y.position.set(h+l.Le,u+l.pull+.4,Ht),n.add(y);let M=Gt(`${e.winchForce} N winch`,.08,{color:"#ffffff"});M.position.set(0,.04,.155),P.add(M);let T=Hi();n.add(T),E={cord:T,drum:y}}else{let P=gt(.07,.07,.3,Fe.effort);n.add(P);let y=gt(.03,.03,1,13226961,{mat:{metalness:.6}});n.add(y);let M={key:"effortArm",label:"Effort Arm",z:Ht,value:N=>(N.x-h)*100,cursor:"ew-resize",hint:"Drag the piston along the beam"};rn(P,M),rn(y,M);let T=Gt(`${e.pistonForce} N piston`,.07,{color:"#163b39",bg:"#fff6dc"});n.add(T),E={housing:P,rod:y,lbl:T}}return{update(P){let y=P.visual;r.update(y);let M=y.theta??0;d.rotation.z=M;let T=Math.cos(M),N=Math.sin(M),k=h+l.Ll*T,H=u+l.Ll*N;if(Kn(A,k,H,Ht,k,y.carrierY+.48,-.22),s==="seesaw"){let B=h-l.Le*T,I=u-l.Le*N;E.wt.position.set(B,I-.36,Ht),Kn(E.cord,B,I,Ht,B,I-.28,Ht)}else if(s==="wheelbarrow"){let B=h+l.Le*T,I=u+l.Le*N;Kn(E.cord,B,I,Ht,B,u+l.pull+.4,Ht),E.drum.rotation.y=(y.rope??0)*12}else{let B=h+l.Le*T,I=u+l.Le*N,U=a(.15);E.housing.position.set(h+l.Le,U,Ht),Kn(E.rod,h+l.Le,U+.15,Ht,B,I-.04,Ht),E.rod.scale.x=E.rod.scale.z=.03,E.lbl.position.set(h+l.Le,U+.3,Ht+.1)}}}}function my(i,e,t,n,s){let r=Th(i,e,n),{X:o,Y:a}=r,l=i.geometry,c=s==="elevator"?e.strands:t.strands,h=a(r.top+.35),u=o(l.cx),d=-.3,f=Je(2,.1,.12,Fe.woodDark);f.position.set(u-.5,h+.12,d),n.add(f);for(let T of[u-1.45,u+.45]){let N=Je(.1,h+.12-a(0),.1,Fe.woodDark);N.position.set(T,(h+.12+a(0))/2,d-.1),n.add(N)}let g=Math.ceil(c/2),_=new nt;_.position.set(u,h-.05,d),n.add(_);let m=new nt;if(n.add(m),s!=="elevator"){let T={key:"strands",label:"Supporting Strands",z:d,value:(N,k,H)=>H+(N.x-k.x)/.12,cursor:"ew-resize",hint:"Drag a pulley block sideways to add or remove strands"};rn(_,T),rn(m,T)}let p=.08+.07*Math.max(1,c),S=Je(p,.14,.1,Fe.fulcrum);_.add(S);let v=Je(p,.14,.1,Fe.load);m.add(v);for(let T=0;T<g;T++){let N=gt(.06,.06,.03,16765286);N.rotation.x=Math.PI/2,N.position.set((T-(g-1)/2)*.07,0,.065),_.add(N)}let x=Array.from({length:c},()=>{let T=Hi(15260080,.01);return n.add(T),T}),R=x.map((T,N)=>{let k=Gt(String(N+1),.07,{bg:"#ffffff",color:"#176b61",size:48});return n.add(k),k}),A=gt(.08,.08,.04,16765286);A.rotation.x=Math.PI/2,A.position.set(u-1.2,h,d),n.add(A);let E=Hi(15260080,.011);n.add(E);let P=Hi(15260080,.011);n.add(P);let y;if(s==="tackle"){y=gt(.12,.12,.2,Fe.effort,{mat:{metalness:.3}});let T=Gt(`${e.effortWeight} N`,.09,{color:"#ffffff"});T.position.z=.122,y.add(T)}else if(s==="elevator"){y=new nt;let T=gt(.15,.12,.24,9083543,{mat:{metalness:.5}});y.add(T);for(let H=0;H<t.bags;H++){let B=Je(.1,.05,.08,12094282,{radius:.02});B.position.set((H%3-1)*.08,.14+Math.floor(H/3)*.055,(H%2-.5)*.05),y.add(B)}let N=gt(.12,.12,.05,16765286);N.rotation.x=Math.PI/2,N.position.set(u+.33,h-.25,d),n.add(N);let k=Gt("1 m/s Brake",.07,{bg:"#fff6dc",color:"#7a2f1c",size:44});k.position.set(u+.33,h-.42,d+.05),n.add(k),y.userData.gov=N}else{y=new nt;let T=Je(.32,.26,.3,Fe.effort);y.add(T);let N=gt(.08,.08,.34,3228223);N.rotation.x=Math.PI/2,N.position.set(0,.2,0),y.add(N);let k=Gt(`${e.motorForce} N motor`,.08,{color:"#ffffff"});k.position.set(0,-.02,.155),y.add(k),y.userData.drum=N}n.add(y),s==="elevator"&&rn(y,{key:"bags",label:"Sandbags",z:d,value:(T,N,k)=>k+(N.y-T.y)/.06,cursor:"ns-resize",hint:"Drag the bucket down to add sandbags, up to remove them"}),s==="hoist"&&rn(y,{key:"rope",label:"Rope Reeled In",z:d,value:(T,N,k)=>k+(N.y-T.y)*100,cursor:"ns-resize",hint:"Drag the winch down to reel in more rope, up for less"});let M=s==="hoist"?a(.13):a(.3)+(s==="tackle"?e.effortDrop/100:c*e.targetCm/100)+.15;return{update(T){let N=T.visual;r.update(N);let k=N.carrierY+.62;m.position.set(u,k,d);for(let B=0;B<c;B++){let I=u+(B-(c-1)/2)*Math.min(.07,p/c);Kn(x[B],I,h-.1,d+.07,I,k+.06,d+.07),R[B].position.set(I,(h+k)/2+(B%2?.1:-.1),d+.12)}Kn(P,u-p/2,h-.05,d,u-1.2,h+.08,d);let H=u-1.2-.08;if(s==="hoist")y.position.set(H,a(.13),d),Kn(E,H,h,d,H,a(.33),d),y.userData.drum.rotation.y=(N.reeled??0)*10;else{let B=M-(N.weightDrop??0);y.position.set(H,B,d),Kn(E,H,h,d,H,B+.12,d),y.userData.gov&&(y.userData.gov.rotation.z-=(N.speed??0)*.3,y.userData.gov.material=ht(N.tripped?Fe.red:16765286))}}}}function of(i,e,t,n,s){let r=Th(i,e,n),{X:o,Y:a}=r,l=i.geometry,h=i.mech.rackLimitCm/100,u=new nt;n.add(u);let d=Je(.06,h,.06,10135461,{mat:{metalness:.5}});d.position.set(0,h/2,0),u.add(d);for(let k=.02;k<h;k+=.035){let H=Je(.03,.016,.06,8227464,{radius:.004,shadow:!1});H.position.set(-.04,k,0),u.add(H)}let f=o(l.cx-l.cw-.04),g=e.pinionTravel/100/(2*Math.PI),_=Vi(10,2*g/10,Fe.load,.07),m=a(l.floor0)+h,p=f-.04-g;_.position.set(p,m,-.3),n.add(_);let S=[],v=(k,H,B,I,U)=>{let O=Vi(k,pn,H);return O.position.set(B,I,U),n.add(O),O},x=v(t.drivenB,Fe.gearB,p,m,-.4),R=pn*t.driverA/2,A=pn*t.drivenB/2,E=v(t.driverA,Fe.gear,p-(R+A),m,-.4);S.push(E,x);let P=null,y=null;if(s){let k=pn*t.driverC/2,H=pn*t.drivenD/2;y=x,y.geometry=Vi(t.drivenD,pn,Fe.gearB).geometry,y.position.set(p,m,-.4);let B=p-(k+H),I=m;P=v(t.driverC,Fe.gear,B,I,-.3);let U=v(t.drivenB,Fe.gearB,B,I,-.4);E.position.set(B,I+R+pn*t.drivenB/2,-.4),S.length=0,S.push(E,U,P,y);let O=gt(.015,.015,.2,3228223);O.rotation.x=Math.PI/2,O.position.set(B,I,-.46),n.add(O)}let M=Je(.22,.22,.18,Fe.effort);M.position.set(E.position.x,E.position.y,-.6),n.add(M);let T=(k,H,B)=>rn(k,go(H,k.position.x,k.position.y,pn,B,"z",k.position.z));s?(T(S[0],"driverA","Gear A"),T(S[1],"drivenB","Gear B"),T(S[2],"driverC","Gear C"),T(S[3],"drivenD","Gear D")):(T(E,"driverA","Driver Gear"),T(x,"drivenB","Driven Gear"));let N=Gt(`Motor: ${e.motorTurns} turns`,.07,{bg:"#fff6dc",color:"#163b39",size:44});return N.position.set(E.position.x,E.position.y+Math.max(R,.12)+.1,-.25),n.add(N),{update(k){let H=k.visual;r.update(H),u.position.set(f,H.carrierY,-.3);let B=H.motorTurns??0,I=Math.PI*2;if(s){let U=B*t.driverA/t.drivenB,O=U*t.driverC/t.drivenD;S[0].rotation.z=B*I,S[1].rotation.z=-U*I,S[2].rotation.z=-U*I,S[3].rotation.z=O*I,_.rotation.z=O*I}else{let U=B*t.driverA/t.drivenB;S[0].rotation.z=B*I,S[1].rotation.z=-U*I,_.rotation.z=-U*I}M.position.x=S[0].position.x+(H.strain??0)*4}}}function gy(i,e,t,n){let s=i.geometry,{ox:r,oy:o}=s,a=M=>r+M,l=M=>o+M,c=a(bt.xt),h=s.rhoA,u=-s.rhoB,d=wh(s.rhoA+bt.holeR+.05,s.rhoA,bt.holeR,10475209),f=wh(s.rhoB+bt.holeR+.05,s.rhoB,bt.holeR,15976843,Math.max(0,s.rhoB-bt.holeR-.08)),g=new nt;g.position.set(c,l(bt.y1-.03),h),g.add(d),n.add(g);let _=new nt;if(_.position.set(c,l(s.y2-.03),u),_.add(f),n.add(_),s.rhoB>bt.holeR+.12)for(let M=0;M<4;M++){let T=Je(s.rhoB-bt.holeR-.08,.02,.04,14263130);T.position.set((s.rhoB-bt.holeR-.08)/2,.015,0);let N=new nt;N.rotation.y=M*Math.PI/2,N.add(T),_.add(N)}let m=l(3),p=Vi(t.driverA,bt.module,Fe.gear,.05);p.rotation.x=-Math.PI/2;let S=Vi(t.drivenB,bt.module,Fe.gearB,.05);S.rotation.x=-Math.PI/2;let v=new nt;v.position.set(c,m,h),v.add(p),n.add(v);let x=new nt;x.position.set(c,m,u),x.add(S),n.add(x);for(let[M,T]of[[h,bt.y1],[u,s.y2]]){let N=gt(.02,.02,m-l(T),3228223);N.position.set(c,(m+l(T))/2,M),n.add(N)}let R=Je(.22,.2,.22,Fe.effort);R.position.set(c,m+.16,h),n.add(R),rn(p,go("driverA",c,m,bt.module,"Top Gear","y",h)),rn(S,go("drivenB",c,m,bt.module,"Bottom Gear","y",u));let A=Gt(`Motor: ${e.motorTurns} turns`,.08,{bg:"#fff6dc",color:"#163b39",size:44});A.position.set(c+.45,m+.3,.2),n.add(A);let E=Gt("Tube",.07,{bg:"#ffffff",size:40});E.position.set(c+.3,l(2.55),.15),n.add(E);let P=new ze(new vn(bt.holeR,.012,6,24),ht(Fe.effort));P.rotation.x=Math.PI/2,P.position.set(s.rhoA,.035,0),d.add(P);let y=new ze(new vn(bt.holeR,.012,6,24),ht(Fe.load));return y.rotation.x=Math.PI/2,y.position.set(s.rhoB,.035,0),f.add(y),{update(M){let T=M.visual;g.rotation.y=Math.PI/2+(T.angleA??0),_.rotation.y=-Math.PI/2-(T.angleB??0),v.rotation.y=(T.turnsA??0)*Math.PI*2,x.rotation.y=-(T.turnsA??0)*Math.PI*2*t.driverA/t.drivenB}}}function xy(i,e,t,n){let s=i.geometry,{ox:r,oy:o}=s,a=B=>r+B,l=B=>o+B,c=a(Jt.cx),h=l(Jt.cy),u=new nt;u.position.set(c,h,0),n.add(u);for(let B=0;B<6;B++){let I=Je(.05,Jt.rim*2-.04,.04,14727271);I.rotation.z=B*Math.PI/6,I.position.z=-.24,u.add(I)}let d=gt(.08,.08,.1,16765286);d.rotation.x=Math.PI/2,d.position.z=-.24,u.add(d);let f=new ze(new vn(Jt.rim,.025,8,64),ht(Fe.load));f.position.z=-.21,u.add(f);let g=Fe.effort,_=Je(.34,.04,.42,g);_.position.set(0,.4,0),u.add(_);for(let B of[-.155,.155]){let I=Je(.04,.38,.42,g);I.position.set(B,.58,0),u.add(I)}let m=Je(.34,.38,.03,1332813);m.position.set(0,.58,-.21),u.add(m);let p=new nt;p.position.set(c,h,-.2),n.add(p);for(let B=0;B<24;B++){let I=B/24*Math.PI*2,U=B%3===0,O=Je(.016,U?.12:.06,.01,Fe.ink);O.position.set((Jt.shroud+.1)*Math.sin(I),(Jt.shroud+.1)*Math.cos(I),0),O.rotation.z=-I,p.add(O)}for(let[B,I]of[[0,"0"],[.25,"\xBC"],[.5,"\xBD"],[.75,"\xBE"]]){let U=Gt(I,.12,{size:64}),O=B*Math.PI*2;U.position.set((Jt.shroud+.26)*Math.sin(O),(Jt.shroud+.26)*Math.cos(O),0),p.add(U)}let S=e.exitTurns*Math.PI*2,v=Gt(`Exit: ${it(e.exitTurns)} turn`,.1,{bg:"#fff6dc",color:"#7a2f1c",size:52});v.position.set(c+(Jt.shroud+.55)*Math.sin(S),h+(Jt.shroud+.55)*Math.cos(S),.3),n.add(v);let x=pn*1.6*t.driverA/2,R=pn*1.6*t.drivenB/2,A=Vi(t.drivenB,pn*1.6,Fe.gearB);A.position.set(c,h,-.4),n.add(A);let E=c-(x+R)*Math.cos(.5),P=h+(x+R)*Math.sin(.5),y=Vi(t.driverA,pn*1.6,Fe.gear);y.position.set(E,P,-.4),n.add(y),rn(y,go("driverA",E,P,pn*1.6,"Crank Gear","z",-.4)),rn(A,go("drivenB",c,h,pn*1.6,"Wheel Gear","z",-.4));let M=new nt;M.position.set(E,P,-.3),n.add(M);let T=Je(Math.max(.2,x+.08),.05,.04,Fe.effort);T.position.x=Math.max(.2,x+.08)/2,M.add(T);let N=gt(.035,.035,.14,Fe.red);N.rotation.x=Math.PI/2,N.position.set(Math.max(.2,x+.08),0,.08),M.add(N);let k=Gt(`Crank: ${e.crankTurns} turn${e.crankTurns>1?"s":""}`,.08,{bg:"#fff6dc",size:44});k.position.set(E-.1,P+x+.22,-.1),n.add(k);let H=Je(.12,h-l(0),.12,Fe.woodDark);return H.position.set(c,(h+l(0))/2,-.55),n.add(H),{update(B){let I=B.visual;u.rotation.z=-(I.wheelAngle??0),A.rotation.z=-(I.wheelAngle??0),y.rotation.z=(I.crankTurns??0)*Math.PI*2,M.rotation.z=y.rotation.z}}}function af(i,e,t){let n=new nt,s;switch(i.type){case"seesaw":case"wheelbarrow":case"flipper":s=py(i,e,t,n,i.type);break;case"tackle":case"elevator":case"hoist":s=my(i,e,t,n,i.type);break;case"rack":s=of(i,e,t,n,!1);break;case"rack2":s=of(i,e,t,n,!0);break;case"holes":s=gy(i,e,t,n);break;case"wheel":s=xy(i,e,t,n);break;default:s={update(){}}}return n.userData.nodeIndex=i.index,n.traverse(r=>{r.userData.nodeIndex=i.index}),{group:n,update:r=>s.update(r)}}function cr(i,e,t,n=.012){let s=sn(n,1776411,{seg:10,shadow:!1});s.position.set(i,e,t);let r=sn(n*.35,16777215,{seg:6,shadow:!1});return r.position.set(n*.3,n*.35,n*.8),s.add(r),s}function _y(i=12577023){let e=new nt,t=new ze(new hn(.12,32,22),new Mn({color:i,transparent:!0,opacity:.22,roughness:.05,metalness:.1,depthWrite:!1}));e.add(t);for(let n of[0,Math.PI/2]){let s=new ze(new vn(.12*.995,.006,6,48),ht(6990025,{transparent:!0,opacity:.8}));s.rotation.y=n,e.add(s)}return e}function yy(){let i=new nt,e=sn(.07,16775920);e.scale.set(1.15,.95,.9),e.position.y=-.02,i.add(e);let t=sn(.042,16775920);t.position.set(.045,.055,0),i.add(t);for(let o=0;o<3;o++){let a=sn(.014,14696506,{seg:8});a.position.set(.03+o*.014,.1-Math.abs(o-1)*.006,0),i.add(a)}let n=new ze(new di(.013,.035,8),ht(15901974));n.rotation.z=-Math.PI/2,n.position.set(.094,.05,0),i.add(n);let s=sn(.01,14696506,{seg:8});s.position.set(.08,.025,0),i.add(s),i.add(cr(.07,.068,.028),cr(.07,.068,-.028));for(let o of[1,-1]){let a=sn(.045,15985367);a.scale.set(1.1,.7,.3),a.position.set(-.01,-.015,o*.062),i.add(a)}let r=new ze(new di(.03,.06,8),ht(16775920));r.rotation.z=Math.PI/3,r.position.set(-.075,.025,0),i.add(r);for(let o of[1,-1]){let a=gt(.006,.006,.04,15901974,{seg:6});a.position.set(0,-.09,o*.022),i.add(a)}return i}function vy(){let i=new nt,e=15852230,t=15258284,n=sn(.068,e);n.scale.set(1.25,.8,.95),n.position.set(-.015,-.04,0),i.add(n);for(let l=0;l<6;l++){let c=sn(.03,e,{seg:10}),h=l/6*Math.PI*2;c.position.set(-.015+Math.cos(h)*.06,-.02+Math.sin(h)*.035,Math.sin(h*2)*.03),i.add(c)}let s=gt(.026,.032,.09,e);s.position.set(.045,.02,0),s.rotation.z=-.25,i.add(s);let r=sn(.036,t);r.scale.set(1.3,.95,.95),r.position.set(.07,.07,0),i.add(r);let o=sn(.02,14269842,{seg:10});o.position.set(.105,.06,0),i.add(o);for(let l of[1,-1]){let c=new ze(new di(.011,.045,8),ht(t));c.position.set(.058,.115,l*.02),c.rotation.x=l*.25,i.add(c)}let a=sn(.02,e,{seg:10});a.position.set(.06,.1,0),i.add(a),i.add(cr(.09,.08,.026,.01),cr(.09,.08,-.026,.01));for(let l of[1,-1]){let c=sn(.022,e,{seg:8});c.scale.set(1.6,.6,.8),c.position.set(.02,-.088,l*.03),i.add(c)}return i.scale.setScalar(.95),i}function My(){let i=new nt,e=new ze(new hn(.12,32,22),ht(16775406,{roughness:.35}));e.castShadow=!0,i.add(e);let t=new ze(new vn(.12*1.001,.012,8,48),ht(15895070));i.add(t);let n=new ze(new Hr(.04,5),ht(15895070,{side:un}));n.position.z=.12*1.002,i.add(n);let s=new nt;s.add(cr(.03,.03,.12*.97,.014),cr(-.03,.03,.12*.97,.014));let r=new ze(new vn(.03,.006,6,16,Math.PI),ht(1776411));return r.rotation.z=Math.PI,r.position.set(0,-.005,.12*.96),s.add(r),s.rotation.y=0,i.userData.face=s,i}function Ah(i){let e=new nt,t=new nt;e.add(t);let n=null;if(i==="ball"){let s=My();t.add(s),t.add(s.userData.face)}else{t.add(_y(i==="llama"?16770756:12577023)),n=i==="chicken"?yy():vy(),n.position.y=-.005,e.add(n);let s=new ze(new hn(.12*.98,16,12),new zn({colorWrite:!1,depthWrite:!1}));s.castShadow=!0,e.add(s)}return e.userData={spin:t,rider:n,mood:"calm",t:0},e}function lf(i,e,t,n="calm"){let s=i.userData;if(s.t+=t,i.position.set(e.x,e.y,0),s.spin.rotation.z=e.angle,s.rider){let r=Math.hypot(e.vx,e.vy),o=n==="scared"?Math.sin(s.t*30)*.15:n==="happy"?Math.sin(s.t*8)*.1:Math.sin(s.t*2)*.03+Math.min(.25,r*.06)*Math.sign(-e.vx||1)*.3;s.rider.rotation.z=o,s.rider.position.y=-.005+(n==="happy"?Math.abs(Math.sin(s.t*8))*.012:0),s.rider.rotation.y=e.vx<-.05?Math.PI:e.vx>.05?0:s.rider.rotation.y}}var Ll={ramp:{color:Fe.ramp,depth:.4},sill:{color:Fe.cream,depth:.95},post:{color:Fe.woodDark,depth:.12},gate:{color:Fe.red,depth:.36},goal:{color:Fe.goal,depth:.7},glass:{color:Fe.glass,depth:.32,mat:{transparent:!0,opacity:.35,roughness:.05}},shroud:{color:11122870,depth:.42,mat:{metalness:.5,roughness:.35}},door:{color:Fe.red,depth:.42}};function cf(i,e,t,n=[1,1]){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new ui(s);return r.wrapS=r.wrapT=Li,r.repeat.set(...n),r.colorSpace=Ut,r.anisotropy=8,r}var Dl=class{constructor(e,{onPick:t,reducedMotion:n=()=>!1}={}){this.container=e,this.onPick=t,this.reducedMotion=n;let s=new yl({antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=Sa,s.toneMapping=Ia,s.toneMappingExposure=1.05,s.outputColorSpace=Ut,e.appendChild(s.domElement),s.domElement.setAttribute("aria-label","The contraption in 3D. Drag to look around, scroll to zoom. Click a machine to open it."),s.domElement.tabIndex=0,this.renderer=s;let r=new kr;r.background=new st(15002847),r.fog=new Or(15002847,40,110),this.scene=r,this.camera=new Xt(38,1,.05,300),this.controls=new Sl(this.camera,s.domElement),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.09,minDistance:1.5,maxDistance:70,maxPolarAngle:Math.PI*.53,minPolarAngle:Math.PI*.15,screenSpacePanning:!0}),this.controls.minAzimuthAngle=-1.1,this.controls.maxAzimuthAngle=1.1,this.controls.addEventListener("start",()=>{this.userMoved=!0,this.tween=null}),r.add(new Qr(16776176,12036231,1.25));let o=new to(16774109,2.1);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:60}),o.shadow.bias=-4e-4,o.shadow.normalBias=.02,r.add(o,o.target),this.sun=o,this.levelGroup=new nt,r.add(this.levelGroup),this.effects=[],this.raycaster=new no,this.follow=!1,this.buildEnvironment(),new ResizeObserver(()=>this.resize()).observe(e),this.resize();let l=null;s.domElement.addEventListener("pointerdown",c=>{l=[c.clientX,c.clientY]}),s.domElement.addEventListener("pointerup",c=>{l&&Math.hypot(c.clientX-l[0],c.clientY-l[1])<6&&this.handlePick(c),l=null}),s.domElement.addEventListener("pointermove",c=>this.handleHover(c)),e.addEventListener("pointerdown",c=>this.dragStart(c),!0),window.addEventListener("pointermove",c=>this.dragMove(c)),window.addEventListener("pointerup",c=>this.dragEnd(c)),window.addEventListener("pointercancel",c=>this.dragEnd(c))}buildEnvironment(){let e=cf(512,512,(o,a,l)=>{o.fillStyle="#e3c193",o.fillRect(0,0,a,l);for(let c=0;c<8;c++)o.fillStyle=c%2?"#dcb684":"#e7c79c",o.fillRect(0,c*l/8,a,l/8-3),o.fillStyle="#c79f6c",o.fillRect(0,(c+1)*l/8-3,a,3),o.fillRect(c*137%a,c*l/8,3,l/8)},[40,12]),t=new ze(new Vn(400,120),new Mn({map:e,roughness:.85}));t.rotation.x=-Math.PI/2,t.position.set(0,0,0),t.receiveShadow=!0,this.scene.add(t);let n=cf(256,256,(o,a,l)=>{o.fillStyle="#c99d6a",o.fillRect(0,0,a,l),o.fillStyle="#8f6a42";for(let c=16;c<a;c+=32)for(let h=16;h<l;h+=32)o.beginPath(),o.arc(c,h,4,0,Math.PI*2),o.fill()},[160,14]),s=new ze(new Vn(400,34),new Mn({map:n,roughness:.9}));s.position.set(0,17,-1.35),s.receiveShadow=!0,this.scene.add(s);let r=Je(400,.5,.2,10186565);r.position.set(0,.25,-1.25),this.scene.add(r)}setInsets(e){let t=JSON.stringify(this.insets);this.insets={left:0,top:0,right:0,bottom:0,...e},JSON.stringify(this.insets)!==t&&this.resize()}resize(){let e=this.container.clientWidth||1,t=this.container.clientHeight||1;this.renderer.setSize(e,t,!1);let n=this.insets??{left:0,top:0,right:0,bottom:0};this.camera.aspect=e/t;let s=(n.left-n.right)/2,r=(n.top-n.bottom)/2;this.camera.setViewOffset(e,t,-s,-r,e,t),this.camera.updateProjectionMatrix(),this.safeAspect=Math.max(.3,(e-n.left-n.right)/Math.max(1,t-n.top-n.bottom)),this.safeScaleY=Math.max(.3,(t-n.top-n.bottom)/t)}clearLevel(){this.levelGroup.traverse(e=>{e.geometry&&!e.geometry.userData?.shared&&e.geometry.dispose?.()}),this.scene.remove(this.levelGroup),this.levelGroup=new nt,this.scene.add(this.levelGroup),this.machineVisuals=[],this.toggles=[]}setContraption(e,t){this.clearLevel(),this.sim=e;let n=e.layout,s=this.levelGroup;for(let o of e.nodes)this.addTower(s,o.place.ox-.05,o.place.ox+o.place.width+.05,o.place.oy);this.addTower(s,n.start.x-.4,n.start.x+.75,n.start.y-.03,!0),this.addTower(s,n.goal.x-.1,n.goal.x+1.1,n.goal.y-.06,!0),this.staticMeshes=new nt,s.add(this.staticMeshes);for(let o of e.world.colliders)this.addStatic(o);let r=Gt("Start",.18,{bg:"#fff6dc",size:60});r.position.set(n.start.x+.15,n.start.y+.65,.2),s.add(r),this.addGoal(s,n.goal,t),this.machineGroup=new nt,s.add(this.machineGroup),this.machineVisuals=e.nodes.map(o=>this.buildMachine(o)),this.cargoId=t,this.cargo=Ah(t),s.add(this.cargo),this.frameSim(0)}buildMachine(e){let t=af(e,this.sim.configs[e.index],this.sim.settings[e.index]);return this.machineGroup.add(t.group),t.update(e),t}updateContraption(e,t){if(this.sim=e,t!=null){let s=this.machineVisuals[t];this.machineGroup.remove(s.group),this.machineVisuals[t]=this.buildMachine(e.nodes[t])}let n=e.world.colliders.filter(s=>!s.frame&&s.style&&Ll[s.style]&&s.tag!=="ground");this.toggles.forEach((s,r)=>{s.collider=n[s.order]??s.collider}),this.frameSim(0)}addTower(e,t,n,s,r=!1){if(s<.05)return;let o=n-t,a=r?.6:1.25,l=r?-.05:-.4,c=Je(o,.08,a,Fe.wood);c.position.set((t+n)/2,s-.04,l),e.add(c);for(let h of[t+.08,n-.08])for(let u of[l-a/2+.08,l+a/2-.08]){let d=Je(.1,s,.1,Fe.woodDark);d.position.set(h,s/2,u),e.add(d)}for(let h=.6;h<s-.3;h+=1.2){let u=Je(o-.1,.06,.05,Fe.woodDark);u.position.set((t+n)/2,h,.16),e.add(u)}}addStatic(e){if(e.frame||e.tag==="ground"||!e.style||!Ll[e.style])return;let t=Ll[e.style],n=Sh(e.wax,e.way,e.wbx,e.wby,e.thick*2,t.depth,t.color,{z:(e.style==="shroud"||e.style==="door",0),mat:t.mat});if(e.style==="ramp")for(let s of[-.2,.2]){let r=Sh(e.wax,e.way+.05,e.wbx,e.wby+.05,.03,.025,Fe.load,{z:s});this.staticMeshes.add(r)}if(this.staticMeshes.add(n),e.style==="gate"||e.style==="door"){n.material=fo(),n.userData.part=e.style==="gate"?"start-gate":"exit-door";let s=this.sim.world.colliders.filter(a=>!a.frame&&a.style&&Ll[a.style]&&a.tag!=="ground").indexOf(e),r=Math.hypot(e.wbx-e.wax,e.wby-e.way),o=e.style==="gate"?[0,-(r+.04)]:[(e.wbx-e.wax)/r*(r+.04),(e.wby-e.way)/r*(r+.04)];e.style==="door"&&(n.position.z=-.03),this.toggles.push({collider:e,mesh:n,order:s,base:n.position.clone(),dir:o,t:e.enabled?0:1})}}addGoal(e,t,n){let s=new nt;if(s.position.set(t.x+.45,t.y,0),e.add(s),n==="chicken"){let a=new ze(new vn(.3,.12,10,24),ht(13214298));a.rotation.x=Math.PI/2,a.position.y=.06,s.add(a);for(let l=0;l<3;l++){let c=new ze(new hn(.05,12,10),ht(16774112));c.scale.y=1.3,c.position.set(-.15+l*.13,.08,-.2),s.add(c)}}else if(n==="llama"){for(let[h,u]of[[-.35,-.3],[.35,-.3]]){let d=Je(.4,.3,.3,15189082,{radius:.05});d.position.set(h,.15,u),s.add(d)}let a=new ze(new hn(.25,16,12),ht(15852230));a.scale.set(1.4,1,1),a.position.set(.1,.55,-.45),s.add(a);let l=gt(.08,.1,.5,15852230);l.position.set(.4,.85,-.45),s.add(l);let c=new ze(new hn(.1,12,10),ht(15258284));c.scale.set(1.4,1,1),c.position.set(.46,1.12,-.45),s.add(c);for(let h of[-.15,.3])for(let u of[-.55,-.35]){let d=gt(.04,.04,.4,15258284);d.position.set(h,.2,u),s.add(d)}}else{let a=gt(.3,.22,.25,3112885,{seg:28});a.position.set(.05,.3,-.35),s.add(a);let l=gt(.2,.2,.03,14834763,{seg:24});l.rotation.x=Math.PI/2,l.position.set(-.3,.45,-.4),s.add(l)}let r=gt(.02,.02,1,Fe.woodDark);r.position.set(.5,.5,-.2),s.add(r);let o=Gt("Goal!",.16,{bg:"#6cbf63",color:"#ffffff",size:60});o.position.set(.68,.9,-.2),s.add(o),this.goalFlag=o}setCargoModel(e){this.cargo&&this.levelGroup.remove(this.cargo),this.cargo=Ah(e),this.levelGroup.add(this.cargo)}frameSim(e){let t=this.sim;if(!t)return;t.nodes.forEach((s,r)=>this.machineVisuals[r]?.update(s));for(let s of this.toggles){let r=s.collider.enabled?0:1;s.t=e>0&&!this.reducedMotion()?r>s.t?Math.min(r,s.t+e/.25):Math.max(r,s.t-e/.25):r,s.mesh.position.set(s.base.x+s.dir[0]*s.t,s.base.y+s.dir[1]*s.t,s.base.z)}let n=t.status==="failing"||t.status==="done"&&t.result?.status==="fail"?"scared":t.result?.status==="success"?"happy":"calm";lf(this.cargo,t.world.cargo,e,n)}levelBounds(){let e=this.sim.layout;return{x0:e.left,x1:e.right,y0:0,y1:e.top}}viewFor(e,t,n,s,{azimuth:r=.32,polar:o=.42}={}){let a=(e+t)/2,l=(n+s)/2,c=tr.degToRad(this.camera.fov),h=this.safeScaleY??1,u=this.safeAspect??this.camera.aspect,d=(s-n)/2/(Math.tan(c/2)*h),f=(t-e)/2/(Math.tan(c/2)*h*u),g=Math.max(d,f)*1.04+.8,_=new F(a,l,-.3),m=new F(a+g*Math.sin(r)*Math.cos(o),l+g*Math.sin(o),-.3+g*Math.cos(r)*Math.cos(o));return{target:_,pos:m}}animateTo(e,t=!1){if(t||this.reducedMotion()){this.camera.position.copy(e.pos),this.controls.target.copy(e.target),this.tween=null;return}this.tween={from:{pos:this.camera.position.clone(),target:this.controls.target.clone()},to:e,t:0}}homeView(e=!1){let t=this.levelBounds();this.animateTo(this.viewFor(t.x0,t.x1,t.y0,t.y1),e)}sideView(){let e=this.levelBounds();this.animateTo(this.viewFor(e.x0,e.x1,e.y0,e.y1,{azimuth:0,polar:.12}))}focusNode(e){let n=this.sim.nodes[e].place,s=Math.max(n.inY,n.outY,3.4)+n.oy;this.animateTo(this.viewFor(n.ox-.6,n.ox+n.width+.6,n.oy-.2,s+.4,{azimuth:.38,polar:.3}))}zoom(e){let t=this.camera.position.clone().sub(this.controls.target),n=tr.clamp(t.length()*e,this.controls.minDistance,this.controls.maxDistance);this.animateTo({pos:this.controls.target.clone().add(t.setLength(n)),target:this.controls.target.clone()})}ndc(e){let t=this.renderer.domElement.getBoundingClientRect();return new de((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}pickIndex(e){if(!this.machineGroup)return null;this.raycaster.setFromCamera(this.ndc(e),this.camera);let t=this.raycaster.intersectObjects(this.machineGroup.children,!0)[0];return t?t.object.userData.nodeIndex??null:null}handlePick(e){let t=this.pickIndex(e);t!=null&&this.onPick?.(t)}handleHover(e){if(e.buttons||this.dragging)return;let t=this.pickIndex(e);this.renderer.domElement.style.cursor=t!=null?"pointer":"grab",this.raycaster.setFromCamera(this.ndc(e),this.camera);let s=this.raycaster.intersectObjects([this.machineGroup,this.staticMeshes].filter(Boolean),!0)[0]?.object;for(;s&&!s.userData.drag&&!s.userData.part;)s=s.parent;if(s?.userData.drag){this.renderer.domElement.style.cursor=s.userData.drag.cursor??"grab",this.onHoverPart?.(`${s.userData.drag.hint}.`,e.clientX,e.clientY);return}let r=s?.userData.part;this.onHoverPart?.(r?Yd[r]:null,e.clientX,e.clientY)}screenPoint(e,t,n=0){let s=new F(e,t,n).project(this.camera),r=this.renderer.domElement;return{x:(s.x+1)/2*r.clientWidth,y:(1-s.y)/2*r.clientHeight,behind:s.z>1}}dragSpecAt(e){if(!this.machineGroup)return null;this.raycaster.setFromCamera(this.ndc(e),this.camera);let t=this.raycaster.intersectObjects(this.machineGroup.children,!0)[0];if(!t)return null;let n=t.object;for(;n&&!n.userData.drag;)n=n.parent;return n?{spec:n.userData.drag,node:n.userData.nodeIndex??t.object.userData.nodeIndex}:null}dragPoint(e,t){this.raycaster.setFromCamera(this.ndc(e),this.camera);let n=t.plane==="y"?new en(new F(0,1,0),-t.y):new en(new F(0,0,1),-t.z),s=new F;return this.raycaster.ray.intersectPlane(n,s)?s:null}dragStart(e){if(e.button!==0||!e.isPrimary)return;let t=this.dragSpecAt(e);if(!t||!this.onDragPart)return;let n=this.dragPoint(e,t.spec);!n||this.onDragPart("start",t.node,t.spec,n,n)===!1||(this.dragging={...t,start:n.clone(),pointerId:e.pointerId},this.controls.enabled=!1,this.tween=null,this.renderer.domElement.style.cursor="grabbing",e.stopPropagation())}dragMove(e){let t=this.dragging;if(!t||e.pointerId!==t.pointerId)return;let n=this.dragPoint(e,t.spec);n&&this.onDragPart("move",t.node,t.spec,n,t.start)}dragEnd(e){let t=this.dragging;!t||e.pointerId!=null&&e.pointerId!==t.pointerId||(this.dragging=null,this.controls.enabled=!0,this.renderer.domElement.style.cursor="grab",this.onDragPart("end",t.node,t.spec,null,t.start))}puff(e,t,n=16050898,s=10){this.reducedMotion()&&(s=4);for(let r=0;r<s;r++){let o=new ze(new hn(.04+Math.random()*.04,8,6),new Mn({color:n,transparent:!0,opacity:.9}));o.position.set(e,t,(Math.random()-.5)*.3);let a=new F((Math.random()-.5)*1.6,Math.random()*1.5,(Math.random()-.5)*1.2);this.scene.add(o),this.effects.push({m:o,v:a,life:.9,age:0,grav:2.5})}}confetti(e,t){let n=[14834763,15909997,7126883,3112885,8213160,2067069],s=this.reducedMotion()?12:70;for(let r=0;r<s;r++){let o=new ze(new Vn(.05,.08),new zn({color:n[r%n.length],side:un,transparent:!0}));o.position.set(e,t+.3,0);let a=new F((Math.random()-.5)*3,2+Math.random()*3,(Math.random()-.5)*2);this.scene.add(o),this.effects.push({m:o,v:a,life:2.4,age:0,grav:4,spin:Math.random()*10})}}render(e){if(this.tween){let s=this.tween;s.t=Math.min(1,s.t+e/.9);let r=1-Math.pow(1-s.t,3);this.camera.position.lerpVectors(s.from.pos,s.to.pos,r),this.controls.target.lerpVectors(s.from.target,s.to.target,r),s.t>=1&&(this.tween=null)}else if(this.follow&&this.sim&&!this.userMoved){let s=this.sim.world.cargo,r=new F(s.x,s.y+.3,-.3),o=1-Math.pow(.02,e),a=r.sub(this.controls.target).multiplyScalar(o);this.controls.target.add(a),this.camera.position.add(a)}this.controls.update();let t=this.camera.position.distanceTo(this.controls.target);this.scene.fog.near=Math.max(40,t*1.6),this.scene.fog.far=Math.max(110,t*3.5),this.distance=t;let n=this.controls.target;this.sun.position.set(n.x+6,n.y+12,n.z+9),this.sun.target.position.copy(n);for(let s=this.effects.length-1;s>=0;s--){let r=this.effects[s];r.age+=e,r.v.y-=r.grav*e,r.m.position.addScaledVector(r.v,e),r.spin&&(r.m.rotation.x+=r.spin*e,r.m.rotation.y+=r.spin*.7*e),r.m.material.opacity=Math.max(0,1-r.age/r.life),r.age>r.life&&(this.scene.remove(r.m),r.m.geometry.dispose(),r.m.material.dispose(),this.effects.splice(s,1))}this.renderer.render(this.scene,this.camera)}};var Rh=(i,e,t)=>i+(e-i)*t,ys={type:"seesaw",family:"lever",title:"Seesaw Lift",subtitle:"First-Class Lever",blurb:"A hanging effort weight pushes one end of the beam down. The other end lifts the carrier. Slide the fulcrum to trade force for distance.",width:4.3,carrierX:3.55,beamCm:300,variables:i=>[{key:"fulcrum",label:"Effort Arm",help:"Distance from the effort end to the fulcrum",options:or(75,225,25),unit:"cm"}],generate(i,e){let t=e.weight,n=300,s=[];for(let r of[40,45,50,60])for(let o of or(75,225,25)){let a=n-o,l=r*a/o;if(Math.abs(l-Math.round(l))>1e-9||l<30||l>130)continue;let c=t*a/o;s.push({effortDrop:r,effortWeight:_i(c*Rh(1.15,1.45,i.next())),targetCm:l,beamCm:n,answer:{fulcrum:o}})}return In(ys,e,i.shuffle(s))},numbers(i,e,t){let n=e.fulcrum,s=i.beamCm-n,r=t.weight,o=n/s;return{Le:n,Ll:s,W:r,ma:o,need:r/o,have:i.effortWeight,effortDist:i.effortDrop,rise:i.effortDrop/o}},predict(i,e,t){let n=ys.numbers(i,e,t),s=ei(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs ${et(n.need,1)} N of effort but the weight is only ${n.have} N.`,...n}:{verdict:ti(s,Zt(n.rise,i.targetCm)),code:"lift",reason:yi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=ys.numbers(i,e,t);return{ma:{expr:`Effort Arm \xF7 Load Arm = ${n.Le} cm \xF7 ${n.Ll} cm`,value:it(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`Load \xF7 MA = ${n.W} N \xF7 ${it(n.ma)}`,value:`${et(n.need,1)} N`,given:`Effort weight: ${n.have} N`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`Effort Distance \xF7 MA = ${n.effortDist} cm \xF7 ${it(n.ma)}`,value:`${et(n.rise,1)} cm`,given:`Doorway: ${i.targetCm} cm up`,ok:Zt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s,r={}){let o=e.fulcrum/100,a=(i.beamCm-e.fulcrum)/100,l=i.effortDrop/100,c=i.effortWeight/ar,h=t.weight/ar,u=Math.asin(Math.min(.999,l/o)),d=0,f=0,g=0;r.init?.theta!=null&&(d=Math.min(u,Math.max(0,r.init.theta)),f=d>0&&d<u?r.init.w??0:0);let _={step(p,S){g+=p;let v=S?h:0,x=c*o*o+v*a*a,R=(c*o-v*a)*ar;if(d===0&&f===0&&R<=0)return g>1.3?{lift:0,fail:ni(`The ${i.effortWeight} N effort weight is not enough to lift the ${t.weight} N load with this fulcrum spot.`)}:{lift:0};let A=Math.cos(d),E=Math.sin(d),P=x*A*A+.08,y=(R*A+x*A*E*f*f)/P;if(f+=y*p,d+=f*p,d>=u){d=u;let M=f*a*Math.cos(d);return f=0,{lift:a*Math.sin(d),done:!0,impactSpeed:M}}return d<0&&(d=0,f=0),{lift:a*Math.sin(d)}},visual:()=>({theta:d,strain:d===0&&!r.hold?Math.sin(g*40)*.004:0}),state:()=>({theta:d,w:f}),initialLift:()=>a*Math.sin(d)},m=Qn({ox:n,oy:s,cx:ys.carrierX,targetCm:i.targetCm,drive:_,hold:r.hold,startRunning:r.hold});return m.mech={Le:o,Ll:a,pivotX:ys.carrierX-a,pivotY:xi.floor0+.55,effortDrop:l},m}},vs={type:"wheelbarrow",family:"lever",title:"Winch Wheelbarrow",subtitle:"Second-Class Lever",blurb:"The fulcrum is at one end and a winch pulls up the other end. The carrier is in the middle. Slide the fulcrum to change both arms.",width:4,carrierX:3.1,loadToEffort:50,variables:()=>[{key:"loadArm",label:"Load Arm",help:"Distance from the fulcrum to the carrier",options:[25,50,75,100,150],unit:"cm"}],generate(i,e){let t=e.weight,n=50,s=[];for(let r of[90,100,120,150])for(let o of[25,50,75,100,150]){let a=r*o/(o+n);if(Math.abs(a-Math.round(a))>1e-9||a<30||a>130)continue;let l=t*o/(o+n);s.push({pull:r,winchForce:_i(l*Rh(1.12,1.3,i.next())),targetCm:a,loadToEffort:n,answer:{loadArm:o}})}return In(vs,e,i.shuffle(s))},numbers(i,e,t){let n=e.loadArm,s=n+i.loadToEffort,r=t.weight,o=s/n;return{Le:s,Ll:n,W:r,ma:o,need:r/o,have:i.winchForce,effortDist:i.pull,rise:i.pull/o}},predict(i,e,t){let n=vs.numbers(i,e,t),s=ei(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs ${et(n.need,1)} N but the winch pulls only ${n.have} N.`,...n}:{verdict:ti(s,Zt(n.rise,i.targetCm)),code:"lift",reason:yi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=vs.numbers(i,e,t);return{ma:{expr:`Effort Arm \xF7 Load Arm = ${n.Le} cm \xF7 ${n.Ll} cm`,value:it(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`Load \xF7 MA = ${n.W} N \xF7 ${it(n.ma)}`,value:`${et(n.need,1)} N`,given:`Winch strength: ${n.have} N`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`Effort Distance \xF7 MA = ${n.effortDist} cm \xF7 ${it(n.ma)}`,value:`${et(n.rise,1)} cm`,given:`Doorway: ${i.targetCm} cm up`,ok:Zt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s){let r=e.loadArm/100,o=(e.loadArm+i.loadToEffort)/100,a=i.pull/100,l=0,c=0,h=i.winchForce*o>t.weight*r,u={step(f,g){if(c+=f,g&&!h)return c>1.3?{lift:0,fail:ni(`The winch strains at ${i.winchForce} N but cannot lift the ${t.weight} N load from here.`)}:{lift:0};l=Math.min(a,l+.32*vi(c)*f);let _=l*r/o;return l>=a?{lift:_,done:!0}:{lift:_}},visual:()=>({theta:Math.asin(Math.min(1,l/o)),rope:l,strain:!h&&l===0?Math.sin(c*40)*.004:0})},d=Qn({ox:n,oy:s,cx:vs.carrierX,targetCm:i.targetCm,drive:u});return d.mech={Le:o,Ll:r,pivotX:vs.carrierX-r,pivotY:xi.floor0+.55,pull:a},d}},Ms={type:"flipper",family:"lever",title:"Piston Flipper",subtitle:"Third-Class Lever",blurb:"A piston pushes up between the fulcrum and the carrier. It moves a short distance with a big force, and the carrier moves far.",width:3.6,carrierX:2.9,loadArm:200,variables:()=>[{key:"effortArm",label:"Effort Arm",help:"Distance from the fulcrum to the piston",options:[40,50,80,100],unit:"cm"}],generate(i,e){let t=e.weight,n=200,s=[];for(let r of[15,20,24,30])for(let o of[40,50,80,100]){let a=r*n/o;if(Math.abs(a-Math.round(a))>1e-9||a<30||a>130)continue;let l=t*n/o;s.push({stroke:r,pistonForce:_i(l*Rh(1.12,1.3,i.next())),targetCm:a,loadArm:n,answer:{effortArm:o}})}return In(Ms,e,i.shuffle(s))},numbers(i,e,t){let n=e.effortArm,s=i.loadArm,r=t.weight,o=n/s;return{Le:n,Ll:s,W:r,ma:o,need:r/o,have:i.pistonForce,effortDist:i.stroke,rise:i.stroke/o}},predict(i,e,t){let n=Ms.numbers(i,e,t),s=ei(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs ${et(n.need,1)} N but the piston pushes only ${n.have} N.`,...n}:{verdict:ti(s,Zt(n.rise,i.targetCm)),code:"lift",reason:yi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=Ms.numbers(i,e,t);return{ma:{expr:`Effort Arm \xF7 Load Arm = ${n.Le} cm \xF7 ${n.Ll} cm`,value:it(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`Load \xF7 MA = ${n.W} N \xF7 ${it(n.ma)}`,value:`${et(n.need,1)} N`,given:`Piston strength: ${n.have} N`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`Effort Distance \xF7 MA = ${n.effortDist} cm \xF7 ${it(n.ma)}`,value:`${et(n.rise,1)} cm`,given:`Doorway: ${i.targetCm} cm up`,ok:Zt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s){let r=e.effortArm/100,o=i.loadArm/100,a=i.stroke/100,l=0,c=0,h=i.pistonForce*r>t.weight*o,u={step(f,g){if(c+=f,g&&!h)return c>1.3?{lift:0,fail:ni(`The ${i.pistonForce} N piston is too weak to lift the ${t.weight} N load from this spot.`)}:{lift:0};l=Math.min(a,l+.16*vi(c)*f);let _=l*o/r;return l>=a?{lift:_,done:!0}:{lift:_}},visual:()=>({theta:Math.asin(Math.min(1,l/r)),piston:l,strain:!h&&l===0?Math.sin(c*40)*.004:0})},d=Qn({ox:n,oy:s,cx:Ms.carrierX,targetCm:i.targetCm,drive:u});return d.mech={Le:r,Ll:o,pivotX:Ms.carrierX-o,pivotY:xi.floor0+.45,stroke:a},d}};var hf=(i,e,t)=>i+(e-i)*t;function Nl(i,e,t){return ar*(i*e-t)/(t+i*i*e)}var hr={type:"tackle",family:"pulley",title:"Block And Tackle",subtitle:"Choose The Strands",blurb:"A counterweight falls and pulls the rope. More supporting strands make the effort easier, but the carrier rises a shorter distance.",width:3.4,carrierX:2.45,variables:()=>[{key:"strands",label:"Supporting Strands",help:"Rope strands that hold up the moving pulley block",options:[1,2,3,4,5,6],unit:""}],generate(i,e){let t=e.weight,n=[];for(let s of[120,150,180,240])for(let r of[2,3,4,5,6]){let o=s/r;Math.abs(o-Math.round(o))>1e-9||o<30||o>130||n.push({effortDrop:s,effortWeight:_i(t/r*hf(1.2,1.45,i.next())),targetCm:o,answer:{strands:r}})}return In(hr,e,i.shuffle(n))},numbers(i,e,t){let n=e.strands,s=t.weight;return{ma:n,W:s,need:s/n,have:i.effortWeight,effortDist:i.effortDrop,rise:i.effortDrop/n}},predict(i,e,t){let n=hr.numbers(i,e,t),s=ei(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs more than ${et(n.need,1)} N but the counterweight is ${n.have} N.`,...n}:{verdict:ti(s,Zt(n.rise,i.targetCm)),code:"lift",reason:yi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=hr.numbers(i,e,t);return{ma:{expr:"Number of supporting strands",value:String(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`Load \xF7 MA = ${n.W} N \xF7 ${n.ma}`,value:`${et(n.need,1)} N`,given:`Counterweight: ${n.have} N`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`Effort Distance \xF7 MA = ${n.effortDist} cm \xF7 ${n.ma}`,value:`${et(n.rise,1)} cm`,given:`Doorway: ${i.targetCm} cm up`,ok:Zt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s,r={}){let o=e.strands,a=i.effortWeight,l=t.weight,c=i.effortDrop/100/o,h=0,u=0,d=0;r.init?.x!=null&&(h=Math.min(c,Math.max(0,r.init.x)),u=h>0&&h<c?r.init.v??0:0);let f={step(_,m){d+=_;let p=Nl(o,a,m?l:0);if(h===0&&u===0&&p<=0)return d>1.3?{lift:0,fail:ni(`${o} strand${o>1?"s":""} \xD7 ${a} N = ${o*a} N of lifting force, which is not more than the ${l} N load.`)}:{lift:0};if(u+=p*_,h+=u*_,h<0&&(h=0,u=0),h>=c){h=c;let S=u;return u=0,{lift:h,done:!0,impactSpeed:S}}return{lift:h}},visual:()=>({weightDrop:h*o,strands:o}),state:()=>({x:h,v:u}),initialLift:()=>h},g=Qn({ox:n,oy:s,cx:hr.carrierX,targetCm:i.targetCm,drive:f,hold:r.hold,startRunning:r.hold});return g.mech={strands:o,effortDrop:i.effortDrop/100},g}},ur=1;function by(i,e,t,n){return Math.sqrt(Math.max(0,2*Nl(i,e,t)*n))}function Sy(i,e,t,n){let s=Nl(i,e,t);return s<=0?0:Math.min(n,ur*ur/(2*s))}var dr={type:"elevator",family:"pulley",title:"Sandbag Elevator",subtitle:"Choose The Effort Force",blurb:"Fill the bucket with sandbags: enough to lift the load, but not so much that the car speeds past 1 m/s and trips the safety brake.",width:3.4,carrierX:2.45,variables:()=>[{key:"bags",label:"Sandbags In The Bucket",help:"Each sandbag adds weight to the effort bucket",options:or(0,12),unit:""}],generate(i,e){let t=e.weight,n=[],s=t<=12?[.5,1,2]:t<=24?[1,2,3,4]:[2,4,5,6,8];for(let r of[2,3,4])for(let o of[60,70,80,90,100])for(let a of s)for(let l of[1,2,3,4,5].filter(c=>c<t/r*.5)){let c=t/r,h=Math.floor((c-l)/a)+1;h<2||h>10||n.push({strands:r,targetCm:o,bagWeight:a,bucketWeight:l})}return In(dr,e,i.shuffle(n))},numbers(i,e,t){let n=i.strands,s=t.weight,r=i.bucketWeight+e.bags*i.bagWeight,o=i.targetCm/100;return{ma:n,W:s,E:r,need:s/n,have:r,topSpeed:by(n,r,s,o),stopCm:Sy(n,r,s,o)*100,effortDist:n*i.targetCm,rise:i.targetCm}},predict(i,e,t){let n=dr.numbers(i,e,t),s=ei(n.E,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`${n.E} N is not more than the ${et(n.need,1)} N needed.`,...n}:n.topSpeed>ur?{verdict:ti(s,Zt(n.stopCm,i.targetCm)),code:"governor",reason:`${n.E} N is so much more than the ${et(n.need,1)} N needed that the car passes 1 m/s and the safety brake stops it at ${et(n.stopCm,1)} cm.`,...n}:{verdict:s,code:"lift",reason:`${n.E} N is a little more than the ${et(n.need,1)} N needed.`,...n}},explain(i,e,t){let n=dr.numbers(i,e,t);return{ma:{expr:"Number of supporting strands",value:String(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`Load \xF7 MA = ${n.W} N \xF7 ${n.ma}`,value:`more than ${et(n.need,1)} N`,given:`Bucket ${i.bucketWeight} N + ${e.bags} \xD7 ${i.bagWeight} N = ${et(n.E,1)} N`,ok:n.E>n.need},{term:"effort-distance",label:"Top Speed",expr:"Safety brake trips above 1 m/s",value:`${et(n.topSpeed,2)} m/s`,given:n.E>n.need?n.topSpeed>ur?"Too fast: lighten the bucket":"Safe speed":"Not moving",ok:n.E>n.need&&n.topSpeed<=ur},{term:"effort-distance",label:"Effort Distance",expr:`Load Distance \xD7 MA = ${i.targetCm} cm \xD7 ${n.ma}`,value:`${n.effortDist} cm`,given:"The bucket falls this far"}]}},build(i,e,t,n,s,r={}){let o=i.strands,a=i.bucketWeight+e.bags*i.bagWeight,l=t.weight,c=i.targetCm/100,h=0,u=0,d=0,f=!1;r.init?.x!=null&&(h=Math.min(c,Math.max(0,r.init.x)),u=h>0&&h<c?r.init.v??0:0);let g={step(p,S){if(d+=p,f&&r.hold)return{lift:h,done:!0};let v=Nl(o,a,S?l:0);if(h===0&&u===0&&v<=0)return d>1.3?{lift:0,fail:ni(`${o} strands \xD7 ${et(a,1)} N = ${et(o*a,1)} N of lifting force, which is not more than the ${l} N load.`)}:{lift:0};if(u+=v*p,h+=u*p,h<0&&(h=0,u=0),u>ur&&h<c){f=!0;let x=u;return u=0,{lift:h,done:!0,impactSpeed:x}}if(h>=c){h=c;let x=u;return u=0,{lift:h,done:!0,impactSpeed:x}}return{lift:h}},visual:()=>({weightDrop:h*o,strands:o,bags:e.bags,speed:u,tripped:f}),state:()=>({x:h,v:u}),initialLift:()=>h},_=Qn({ox:n,oy:s,cx:dr.carrierX,targetCm:i.targetCm,drive:g,hold:r.hold,startRunning:r.hold});_.mech={strands:o,bags:e.bags};let m=_.missReason;return _.missReason=()=>f?{code:"governor",text:`Too much effort! The car went faster than 1 m/s, so the safety brake grabbed it ${Math.round((c-h)*100)} cm below the doorway.`}:m(),_}},fr={type:"hoist",family:"pulley",title:"Motor Hoist",subtitle:"Strands And Rope Length",blurb:"A winch motor has a limited pull. Pick enough strands for the motor to lift the load, then reel in just enough rope.",width:3.4,carrierX:2.45,variables:()=>[{key:"strands",label:"Supporting Strands",help:"Rope strands that hold up the moving pulley block",options:[1,2,3,4,5,6],unit:""},{key:"rope",label:"Rope Reeled In",help:"How much rope the winch pulls in (the effort distance)",options:or(20,400,10),unit:"cm"}],generate(i,e){let t=e.weight,n=[];for(let s of[2,3,4])for(let r of[40,50,60,70,80,90]){let o=_i(t/(s-hf(.25,.45,i.next())));(s-1)*o>=t*.97||s*o<t*1.06||s*r>400||n.push({motorForce:o,targetCm:r,answer:{strands:s,rope:s*r}})}return In(fr,e,i.shuffle(n),{allowEdges:!0})},numbers(i,e,t){let n=e.strands,s=t.weight;return{ma:n,W:s,need:s/n,have:i.motorForce,effortDist:e.rope,rise:e.rope/n}},predict(i,e,t){let n=fr.numbers(i,e,t),s=ei(n.have,n.need);return s==="fail"?{verdict:"fail",code:"stall",reason:`Needs ${et(n.need,1)} N but the motor pulls only ${n.have} N.`,...n}:{verdict:ti(s,Zt(n.rise,i.targetCm)),code:"lift",reason:yi(n.rise,i.targetCm),...n}},explain(i,e,t){let n=fr.numbers(i,e,t);return{ma:{expr:"Number of supporting strands",value:String(n.ma)},rows:[{term:"effort-force",label:"Effort Force Needed",expr:`Load \xF7 MA = ${n.W} N \xF7 ${n.ma}`,value:`${et(n.need,1)} N`,given:`Motor strength: ${n.have} N`,ok:n.have>n.need},{term:"load-distance",label:"Load Distance (Lift)",expr:`Effort Distance \xF7 MA = ${n.effortDist} cm \xF7 ${n.ma}`,value:`${et(n.rise,1)} cm`,given:`Doorway: ${i.targetCm} cm up`,ok:Zt(n.rise,i.targetCm)==="pass"}]}},build(i,e,t,n,s){let r=e.strands,o=e.rope/100,a=i.motorForce*r>t.weight,l=0,c=0,h={step(d,f){return c+=d,f&&!a?c>1.3?{lift:0,fail:ni(`The ${i.motorForce} N motor stalls: ${r} strand${r>1?"s":""} only share the ${t.weight} N load ${r} way${r>1?"s":""}.`)}:{lift:0}:(l=Math.min(o,l+.55*vi(c)*d),l>=o?{lift:l/r,done:!0}:{lift:l/r})},visual:()=>({reeled:l,strands:r,strain:a?0:Math.sin(c*40)*.004})},u=Qn({ox:n,oy:s,cx:fr.carrierX,targetCm:i.targetCm,drive:h});return u.mech={strands:r},u}};var Ft={seesaw:ys,wheelbarrow:vs,flipper:Ms,tackle:hr,elevator:dr,hoist:fr,rack:tf,rack2:nf,holes:Pl,wheel:mo},uf=["seesaw","wheelbarrow","flipper","tackle","elevator","hoist","rack","rack2","holes","wheel"],Ch={lever:{title:"Lever",color:"#714896"},pulley:{title:"Pulley",color:"#176b61"},gear:{title:"Gear",color:"#b06a10"}};var Ey=1.1,df=.17;function Ph(i,e,t){let n=zt[t],s=i.nodes.map((m,p)=>{let S=Ft[m],v=e[p].answer??Object.fromEntries(S.variables(e[p]).map(R=>[R.key,R.options[0]])),x=S.build(e[p],v,n,0,0);return{inX:x.input.x,inY:x.input.y,outX:x.output.x,outY:x.output.y,width:Math.max(S.width,x.output.x)}}),r=[],o={x:0,y:0},a=-1/0;s.forEach((m,p)=>{let S,v;if(p===0)S=0,v=0;else{S=Math.max(o.x+Ey-m.inX,a+.35);let x=S+m.inX-o.x;v=o.y-Math.max(.14,x*df)-m.inY}r.push({ox:S,oy:v,...m}),o={x:S+m.outX,y:v+m.outY},a=S+m.width});let l={x:o.x+1.3,y:o.y-1.3*df},h=-Math.min(...r.map(m=>m.oy),l.y-.12);for(let m of r)m.oy+=h;l.y+=h;let u=r[0],d=u.ox-1.1,f=u.ox+u.inX-d,g={x:d,y:u.oy+u.inY+Math.max(.3,f*.16)},_=l.x+1.4;return{nodes:r,goal:l,start:g,left:g.x-.6,right:_,top:Math.max(...r.map(m=>m.oy+3.6),g.y+1)}}var Ul=class{constructor({level:e,cargoId:t,configs:n,settings:s,mode:r="run",testIndex:o=0,nodeOptions:a=null,layout:l=null}){this.level=e,this.cargoId=t,this.cargo=zt[t],this.configs=n,this.settings=s,this.mode=r,this.testIndex=o,this.layout=l??Ph(e,n,t),this.world=new Cl,this.statics=[],this.nodes=e.nodes.map((d,f)=>{let g=this.layout.nodes[f],_=Ft[d].build(n[f],s[f],this.cargo,g.ox,g.oy,a?.[f]??{});return _.type=d,_.index=f,_.place=g,this.world.add(..._.colliders),_}),this.buildTrack();let c=this.cargo.weight/9.8,h=r==="test"?this.nodes[o].spawn:{x:this.layout.start.x+.25,y:this.layout.start.y+.12+.01};this.world.cargo=jd({x:h.x,y:h.y,r:.12,mass:c});let u=r==="test"?this.nodes[o]:null;u?.hold&&u.visual?.carrierY!=null&&(this.world.cargo.y=u.visual.carrierY+.12+.002),this.status="ready",this.result=null,this.events=[],this.time=0,this.acc=0,this.still=0,this.after=0,this.activeNode=r==="test"?o:-1,this.world.onContact=(d,f)=>{f>1.2&&this.events.push({type:"impact",speed:f,tag:d.tag,x:this.world.cargo.x,y:this.world.cargo.y})}}addStatic(e,t,n,s,r={}){let o=fn(e,t,n,s,{thick:.03,friction:.7,...r});return this.world.add(o),this.statics.push(o),o}buildTrack(){let e=this.layout,t=this.nodes[0];this.addStatic(e.start.x-.1,e.start.y-.03,t.input.x,t.input.y-.03,{style:"ramp"}),this.addStatic(e.start.x-.08,e.start.y,e.start.x-.08,e.start.y+.35,{thick:.025,style:"post"}),this.startGate=this.addStatic(e.start.x+.42,e.start.y,e.start.x+.42,e.start.y+.32,{thick:.025,style:"gate"});for(let r=1;r<this.nodes.length;r++){let o=this.nodes[r-1].output,a=this.nodes[r].input;this.addStatic(o.x,o.y-.03,a.x,a.y-.03,{style:"ramp"})}let n=this.nodes[this.nodes.length-1].output,s=e.goal;this.addStatic(n.x,n.y-.03,s.x,s.y-.03,{style:"ramp"}),this.addStatic(s.x,s.y-.03,s.x+.9,s.y-.03+.06,{style:"goal",friction:.9}),this.addStatic(s.x+.9,s.y,s.x+.95,s.y+.45,{style:"goal",restitution:.05}),this.goalZone={x0:s.x,x1:s.x+.95,y0:s.y-.05,y1:s.y+.6},this.addStatic(e.left-5,-.03,e.right+5,-.03,{tag:"ground",style:"hidden",restitution:.4});for(let r of this.nodes)r.place.oy>.05&&this.addStatic(r.place.ox-.05,r.place.oy-.03,r.place.ox+r.place.width,r.place.oy-.03,{tag:"ground",style:"hidden",restitution:.4})}start(){this.status==="ready"&&(this.status="running",this.startGate.enabled=!1,this.events.push({type:"start"}),this.mode==="test"&&(this.nodes[this.testIndex].arm(),this.events.push({type:"arm",node:this.testIndex})))}nodeAt(e){let t=this.activeNode;for(let n of this.nodes)e>=n.place.ox-.3&&e<=n.place.ox+n.place.width&&(t=n.index);return t}fail(e,t){if(this.status!=="running")return;this.status="failing";let n=t??this.nodeAt(this.world.cargo.x),s=this.nodes[n];this.result={status:"fail",nodeIndex:n,type:s?.type,code:e.code,text:e.text,time:this.time,measured:s?.measured?.()},this.events.push({type:"fail",...this.result})}succeed(){if(this.status!=="running")return;this.status="succeeding";let e=this.mode==="test"?this.nodes[this.testIndex]:null;this.result={status:"success",nodeIndex:this.mode==="test"?this.testIndex:null,type:e?.type,time:this.time,measured:e?.measured?.()},this.events.push({type:"success",...this.result})}advance(e){for(this.acc+=Math.min(e,.1);this.acc>=gi;)this.acc-=gi,this.substep(gi)}substep(e){let t=this.world.cargo;if(this.status==="ready"){for(let n of this.nodes)n.update(0,t);return}if(this.status!=="done"){this.time+=e;for(let n of this.nodes)this.status==="running"&&(this.mode==="run"||n.index===this.testIndex)&&n.phase==="idle"&&n.readyToArm(t,e)&&(n.arm(),this.activeNode=n.index,this.events.push({type:"arm",node:n.index})),n.update(e,t),n.phase!==n.lastPhase&&(n.lastPhase!==void 0&&this.events.push({type:"phase",node:n.index,phase:n.phase}),n.lastPhase=n.phase);if(this.world.step(e),this.status==="running"){for(let s of this.world.contacts)if(s.collider.tag==="ground"){let r=this.nodeAt(t.x),a=this.nodes[r]?.missReason?.()??{code:"fell",text:"The cargo fell off the track."};this.fail({code:a.code==="stall"?"fell":a.code,text:`${a.text}`},r);break}for(let s of this.nodes)s.failed&&this.status==="running"&&this.fail(s.failed,s.index);if((t.y<-2||t.x<this.layout.left-4||t.x>this.layout.right+4)&&this.fail({code:"flew",text:"The cargo flew right off the contraption!"}),this.mode==="test"&&this.nodes[this.testIndex].passed&&this.succeed(),this.mode==="run"){let s=this.goalZone;t.x>s.x0&&t.x<s.x1&&t.y>s.y0&&t.y<s.y1&&Math.hypot(t.vx,t.vy)<.25&&this.succeed()}let n=this.nodes.some(s=>s.busy?.());if(this.still=!n&&Math.hypot(t.vx,t.vy)<.03?this.still+e:0,this.still>2.5&&this.status==="running"){let s=this.nodeAt(t.x),r=this.nodes[s],o=r&&r.phase!=="idle"?r.missReason():{code:"stuck",text:"The cargo stopped rolling before it reached the next machine."};this.fail(o,s)}this.time>(this.mode==="test"?25:180)&&this.fail({code:"timeout",text:"The machine took too long."})}else(this.status==="failing"||this.status==="succeeding")&&(this.after+=e,this.after>(this.status==="failing"?2.2:.8)&&(this.status="done",this.events.push({type:"done",result:this.result})))}}previewStep(e){for(this.acc+=Math.min(e,.1);this.acc>=gi;){this.acc-=gi;for(let t of this.nodes)t.update(gi,this.world.cargo);this.world.step(gi)}}runToEnd(e=200){for(this.start();this.status!=="done"&&this.time<e;)this.substep(gi);return this.result}};var xo={tutorial:{id:"tutorial",mode:"learn",title:"Getting Started",subtitle:"Tutorial",blurb:"Meet one lever, one pulley, and one gear machine. The coach walks you through each one.",nodes:["seesaw","tackle","rack"]},level1:{id:"level1",mode:"challenge",title:"The Barnyard Express",subtitle:"Level 1",blurb:"Four machines: a lever, a pulley, and two gear puzzles.",nodes:["seesaw","holes","tackle","wheel"]},level2:{id:"level2",mode:"challenge",title:"The Clocktower Climb",subtitle:"Level 2",blurb:"Six machines. Meet second- and third-class levers, a motor hoist, and rack-and-pinion gears.",nodes:["flipper","holes","rack","wheel","wheelbarrow","hoist"]},level3:{id:"level3",mode:"challenge",title:"The Grand Contraption",subtitle:"Level 3",blurb:"Thirteen machines in one long chain reaction. Every kind of lever, pulley, and gear puzzle.",nodes:["seesaw","holes","elevator","wheel","flipper","rack2","holes","hoist","wheel","wheelbarrow","tackle","holes","rack"]}},pr=["level1","level2","level3"];function Ty(i){let e=Ft[i];return{id:`free-${i}`,mode:"free",title:e.title,subtitle:"Free Play",blurb:e.blurb,nodes:[i]}}function ff(i){if(xo[i])return xo[i];if(i.startsWith("free-"))return Ty(i.slice(5));throw new Error(`Unknown level ${i}`)}function pf(i,e,t,n=0){let s=zt[e];return i.nodes.map((r,o)=>{let a=Zd(Jd(`${t}|${i.id}|${e}|${o}|${r}|${n}`));return Ft[r].generate(a,s)})}function mf(i,e,t){let n=zt[e];return i.nodes.map((s,r)=>Qd(Ft[s],t[r],n))}var Ay=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),_o=i=>new TextEncoder().encode(i);function mr(i){let e=typeof i=="string"?_o(i):i,t=e.length,n=t+9+63>>6<<6,s=new Uint8Array(n);s.set(e),s[t]=128;let r=new DataView(s.buffer);r.setUint32(n-4,t*8>>>0),r.setUint32(n-8,Math.floor(t/536870912));let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),a=new Uint32Array(64);for(let h=0;h<n;h+=64){for(let v=0;v<16;v++)a[v]=r.getUint32(h+v*4);for(let v=16;v<64;v++){let x=a[v-15],R=a[v-2],A=(x>>>7|x<<25)^(x>>>18|x<<14)^x>>>3,E=(R>>>17|R<<15)^(R>>>19|R<<13)^R>>>10;a[v]=a[v-16]+A+a[v-7]+E>>>0}let[u,d,f,g,_,m,p,S]=o;for(let v=0;v<64;v++){let x=(_>>>6|_<<26)^(_>>>11|_<<21)^(_>>>25|_<<7),R=S+x+(_&m^~_&p)+Ay[v]+a[v]>>>0,E=((u>>>2|u<<30)^(u>>>13|u<<19)^(u>>>22|u<<10))+(u&d^u&f^d&f)>>>0;S=p,p=m,m=_,_=g+R>>>0,g=f,f=d,d=u,u=R+E>>>0}o[0]+=u,o[1]+=d,o[2]+=f,o[3]+=g,o[4]+=_,o[5]+=m,o[6]+=p,o[7]+=S}let l=new Uint8Array(32),c=new DataView(l.buffer);for(let h=0;h<8;h++)c.setUint32(h*4,o[h]);return l}var gf=i=>Array.from(i,e=>e.toString(16).padStart(2,"0")).join(""),xf=i=>gf(mr(i));function _f(i,e){let t=typeof i=="string"?_o(i):i;t.length>64&&(t=mr(t));let n=new Uint8Array(64);n.set(t);let s=typeof e=="string"?_o(e):e,r=new Uint8Array(64+s.length),o=new Uint8Array(96);for(let a=0;a<64;a++)r[a]=n[a]^54,o[a]=n[a]^92;return r.set(s,64),o.set(mr(r),64),gf(mr(o))}var vf=["gr3at","Contr4ption","\xB7NCHS\xB7","pltw","gears&levers"].join("~"),Mf=".gclog",Ry="-----BEGIN CONTRAPTION LOG-----",Cy="-----END CONTRAPTION LOG-----",yf="ABCDEFGHJKMNPQRSTUVWXYZ23456789";function bf(i){let e=i??crypto.getRandomValues(new Uint8Array(12)),t="";for(let n=0;n<12;n++)t+=yf[e[n]%yf.length],n%4===3&&n<11&&(t+="-");return`GC-${t}`}function Ih(i,e){let{h:t,...n}=e;return xf(`${i}|${JSON.stringify(n)}`).slice(0,20)}function Py(i,e){let t=new Uint8Array(e.length);for(let n=0;n*32<e.length;n++){let s=mr(`${vf}|${i}|${n}`);for(let r=0;r<32&&n*32+r<e.length;r++)t[n*32+r]=e[n*32+r]^s[r]}return t}var Iy=i=>{let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)};async function Ly(i,e){let t=new Response(new Blob([e]).stream().pipeThrough(i));return new Uint8Array(await t.arrayBuffer())}var Dy=i=>typeof CompressionStream=="function"?Ly(new CompressionStream("deflate-raw"),i):Promise.resolve(i);async function Sf(i){let e=_o(JSON.stringify(i)),t=typeof CompressionStream=="function",n=Py(i.id,await Dy(e)),s=`${t?"z":"r"}${Iy(n)}`,r=_f(vf,`${i.id}.${s}`),o=s.match(/.{1,76}/g)??[],a=new Date(i.savedAt).toLocaleString();return["THE GREAT CONTRAPTION \xB7 STUDENT LOG",`Session: ${i.id}`,`Saved: ${a}`,"Turn this file in on Google Classroom. Do not edit it: the Log Reader checks every character.","",Ry,...o,`=${r}`,Cy,""].join(`
`)}var wf="great-contraption/session/v1",Ef=25e3,Fl=class{constructor(e=globalThis.localStorage,t=null){this.storage=e;let n=null;try{n=JSON.parse(e?.getItem(wf)??"null")}catch{n=null}if(!n||!n.id)n={id:bf(),createdAt:new Date().toISOString(),events:[],progress:{},saved:{}},this.data=n,this.log("session-start",{build:t?.fullId??null,userAgent:globalThis.navigator?.userAgent??"node"});else{delete n.name,delete n.period;let s=n.events??[];if(s.some(r=>r.type==="student-name"&&("name"in r||"period"in r))){let r=n.id;for(let o of s)o.type==="student-name"&&(delete o.name,delete o.period),o.h=Ih(r,o),r=o.h}this.data=n,this.log("session-resume",{build:t?.fullId??null})}this.save()}get id(){return this.data.id}get seed(){return this.data.id}log(e,t={}){let n=this.data.events,s=n.length?n[n.length-1].h:this.data.id,r=Date.parse(this.data.createdAt),o=Date.now(),a={n:n.length+1,at:new Date(o).toISOString(),ms:o-r,type:e,...t};return a.h=Ih(s,a),n.push(a),n.length>Ef&&n.splice(1,n.length-Ef),this.dirty=!0,a}progressKey(e,t){return`${e}/${t}`}markComplete(e,t){this.data.progress[this.progressKey(e,t)]={at:new Date().toISOString()},this.save()}isComplete(e,t){return!!this.data.progress[this.progressKey(e,t)]}anyComplete(e){return Object.keys(this.data.progress).some(t=>t.startsWith(`${e}/`))}saveSettings(e,t,n,s){this.data.saved[`${e}/${t}/${n}`]=s,this.save()}loadSettings(e,t,n){return this.data.saved[`${e}/${t}/${n}`]??null}save(){try{this.storage?.setItem(wf,JSON.stringify(this.data)),this.dirty=!1}catch{}}async exportFile(e){this.log("log-download",{events:this.data.events.length+1}),this.save();let t={format:"great-contraption-log",version:1,id:this.data.id,createdAt:this.data.createdAt,savedAt:new Date().toISOString(),build:e??null,progress:this.data.progress,events:this.data.events};return{text:await Sf(t),filename:`GreatContraption_${this.data.id}${Mf}`}}};var Lh={"simple-machine":{term:"Simple Machine",def:"A basic device that changes the size or direction of a force. Levers, pulleys, and gears (wheels and axles) are simple machines.",group:"Big Ideas"},"mechanical-advantage":{term:"Mechanical Advantage (MA)",def:"How many times a machine multiplies your force. MA = [[load-force|load force]] \xF7 [[effort-force|effort force]]. An MA of 3 means you push with \u2153 of the force, but you must move 3 times as far.",group:"Big Ideas"},"ideal-mechanical-advantage":{term:"Ideal Mechanical Advantage (IMA)",def:"The mechanical advantage of a perfect machine with no friction. For a lever, IMA = [[effort-arm|effort arm]] \xF7 [[load-arm|load arm]]. This game uses ideal machines.",group:"Big Ideas"},work:{term:"Work",def:"Force \xD7 distance. A machine cannot create work. If it lowers the force you need, you pay for it by moving a longer distance: [[effort-force|effort force]] \xD7 [[effort-distance|effort distance]] = [[load-force|load force]] \xD7 [[load-distance|load distance]].",group:"Big Ideas"},"trade-off":{term:"Force\u2013Distance Trade-Off",def:"Every simple machine trades force for distance. Less force means more distance. More force means less distance.",group:"Big Ideas"},"effort-force":{term:"Effort Force",def:"The push or pull you put into a machine. In this game it comes from a weight, a winch, a piston, or a motor. Measured in [[newton|newtons]].",group:"Forces And Distances"},"load-force":{term:"Load Force",def:"The weight the machine has to move: here, your passenger. Also called the resistance force. Measured in [[newton|newtons]].",group:"Forces And Distances"},"effort-distance":{term:"Effort Distance",def:"How far the [[effort-force|effort]] moves while the machine works. For a lever it depends on the [[effort-arm|effort arm]].",group:"Forces And Distances"},"load-distance":{term:"Load Distance",def:"How far the load moves. Load distance = [[effort-distance|effort distance]] \xF7 [[mechanical-advantage|MA]].",group:"Forces And Distances"},newton:{term:"Newton (N)",def:"The metric unit of force. An apple weighs about 1 N. The game rounds weights to friendly numbers.",group:"Forces And Distances"},weight:{term:"Weight",def:"The pull of gravity on an object, measured in [[newton|newtons]]. Pip weighs 12 N, Henrietta 24 N, and Cria 96 N in this game.",group:"Forces And Distances"},centimeter:{term:"Centimeter (cm)",def:"One hundredth of a meter. The yellow rulers on each lift are marked every centimeter, with numbers every 10 cm.",group:"Forces And Distances"},lever:{term:"Lever",def:"A rigid bar that turns around a [[fulcrum|fulcrum]]. Where you put the fulcrum, effort, and load decides the [[lever-class|class]].",group:"Levers"},fulcrum:{term:"Fulcrum",def:"The fixed point a [[lever|lever]] turns around (the pivot).",group:"Levers"},"effort-arm":{term:"Effort Arm",def:"The distance from the [[fulcrum|fulcrum]] to where the [[effort-force|effort]] pushes or pulls.",group:"Levers"},"load-arm":{term:"Load Arm",def:"The distance from the [[fulcrum|fulcrum]] to the load. Also called the resistance arm.",group:"Levers"},"lever-class":{term:"Lever Classes",def:"Levers are sorted by what is in the middle. [[first-class|First class]]: fulcrum in the middle. [[second-class|Second class]]: load in the middle. [[third-class|Third class]]: effort in the middle.",group:"Levers"},"first-class":{term:"First-Class Lever",def:"The [[fulcrum|fulcrum]] is between the effort and the load, like a seesaw. The effort and load move in opposite directions.",group:"Levers"},"second-class":{term:"Second-Class Lever",def:"The load is between the [[fulcrum|fulcrum]] and the effort, like a wheelbarrow. MA is always more than 1.",group:"Levers"},"third-class":{term:"Third-Class Lever",def:"The effort is between the [[fulcrum|fulcrum]] and the load, like a broom or your forearm. MA is less than 1: you need more force, but the load moves farther and faster.",group:"Levers"},pulley:{term:"Pulley",def:"A wheel with a groove for a rope. Pulleys can change the direction of a force, and groups of pulleys can multiply it.",group:"Pulleys"},"fixed-pulley":{term:"Fixed Pulley",def:"A [[pulley|pulley]] attached to something that does not move. It only changes the direction of the pull (MA = 1).",group:"Pulleys"},"movable-pulley":{term:"Movable Pulley",def:"A [[pulley|pulley]] that rides up and down with the load. It adds [[supporting-strand|supporting strands]].",group:"Pulleys"},"block-and-tackle":{term:"Block And Tackle",def:"A set of [[fixed-pulley|fixed]] and [[movable-pulley|movable pulleys]] with one rope. Its MA equals the number of [[supporting-strand|supporting strands]].",group:"Pulleys"},"supporting-strand":{term:"Supporting Strand",def:"A section of rope that holds up the moving pulley block. Each one carries an equal share of the load, so MA = number of supporting strands. The strands are numbered in the game.",group:"Pulleys"},counterweight:{term:"Counterweight",def:"A weight hung on the other side of a rope or lever to provide the [[effort-force|effort force]].",group:"Pulleys"},gear:{term:"Gear",def:"A wheel with teeth. When two gears mesh, turning one turns the other the opposite way.",group:"Gears"},"driver-gear":{term:"Driver Gear",def:"The [[gear|gear]] that gets turned by the motor or crank. It drives the other gear.",group:"Gears"},"driven-gear":{term:"Driven Gear",def:"The [[gear|gear]] that is turned by the [[driver-gear|driver gear]]. Driven turns = driver turns \xF7 [[gear-ratio|gear ratio]].",group:"Gears"},"gear-ratio":{term:"Gear Ratio (GR)",def:"GR = [[driven-gear|driven]] teeth \xF7 [[driver-gear|driver]] teeth. A ratio of 2:1 means the driver turns twice for every one turn of the driven gear. A bigger ratio is slower but stronger.",group:"Gears"},teeth:{term:"Teeth",def:"The bumps around a [[gear|gear]]. Meshing gears pass the same number of teeth each second, which is why tooth counts set the [[gear-ratio|gear ratio]].",group:"Gears"},"compound-gear-train":{term:"Compound Gear Train",def:"Two or more gear pairs where two gears share one shaft. Multiply the [[gear-ratio|gear ratios]] of each pair to get the total ratio.",group:"Gears"},"rack-and-pinion":{term:"Rack And Pinion",def:"A small round gear (the pinion) meshed with a straight toothed bar (the rack). It turns [[rotary-motion|rotary motion]] into [[linear-motion|linear motion]].",group:"Gears"},"rotary-motion":{term:"Rotary Motion",def:"Motion in a circle, like a spinning wheel or gear.",group:"Gears"},"linear-motion":{term:"Linear Motion",def:"Motion in a straight line, like a rack sliding up.",group:"Gears"},torque:{term:"Torque",def:"A turning force. A bigger [[gear-ratio|gear ratio]] gives the driven gear more torque but fewer turns.",group:"Gears"},turn:{term:"Turn (Revolution)",def:"One full trip around a circle (360\xB0). Half a turn is 180\xB0; a quarter turn is 90\xB0.",group:"Gears"},"hand-off-parts":{term:"Hand-Off Parts",def:"The yellow-and-black striped parts that pass your passenger from one machine to the next: the [[gate|gates]], [[kicker|kickers]], and [[exit-door|exit doors]]. They are not part of the math.",group:"Machine Parts"},gate:{term:"Gate",def:"A striped wall that holds your passenger in place. The carrier gate drops into the floor when the lift stops. The start gate drops when you press Run.",group:"Machine Parts"},kicker:{term:"Kicker",def:"A striped paddle with a spring. It flips up behind your passenger, then pushes it toward the next machine at the same speed every time.",group:"Machine Parts"},"exit-door":{term:"Exit Door",def:"The striped door on the Sorting Wheel. It slides open only after the crank stops. If the pocket is not lined up with it, your passenger stays stuck.",group:"Machine Parts"},governor:{term:"Overspeed Governor",def:"A safety device on elevators. If the car goes too fast, it grabs the rail and stops the car. In this game it trips at 1 m/s.",group:"Machine Parts"},winch:{term:"Winch",def:"A drum that winds up rope, turned by a motor or crank. Its pull is the [[effort-force|effort force]].",group:"Machine Parts"},piston:{term:"Piston",def:"A rod that pushes straight out of a cylinder. Its push is the [[effort-force|effort force]] and its stroke is the [[effort-distance|effort distance]].",group:"Machine Parts"},"chain-reaction":{term:"Chain Reaction Machine",def:"A machine where each part sets off the next one, so a simple job happens in a long, silly, wonderful way.",group:"Big Ideas"}},Ny=[["Mechanical Advantage","MA = Load Force \xF7 Effort Force"],["Lever MA","MA = Effort Arm \xF7 Load Arm"],["Pulley MA","MA = Number Of Supporting Strands"],["Effort Needed","Effort Force = Load Force \xF7 MA"],["How Far The Load Moves","Load Distance = Effort Distance \xF7 MA"],["Work In = Work Out","Effort Force \xD7 Effort Distance = Load Force \xD7 Load Distance"],["Gear Ratio","GR = Driven Teeth \xF7 Driver Teeth"],["Driven Gear Turns","Driven Turns = Driver Turns \xF7 GR"],["Compound Gear Ratio","GR = GR\u2081 \xD7 GR\u2082"],["Rack And Pinion","Rack Distance = Pinion Turns \xD7 Distance Per Turn"]],bs=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Tf(i){return bs(i).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g,(e,t,n)=>`<button type="button" class="term" data-term="${t}">${n}</button>`)}var Lt=(i,e)=>`<button type="button" class="term" data-term="${i}">${bs(e??Lh[i]?.term??i)}</button>`,Ol=class{constructor(e,{openReference:t,onOpen:n}={}){this.root=e,this.stack=[],this.openReference=t,this.onOpen=n,this.layer=document.createElement("div"),this.layer.className="term-layer",document.body.append(this.layer);let s=null;document.addEventListener("click",r=>{let o=r.target.closest?.(".term");if(o){r.preventDefault(),r.stopPropagation(),this.open(o.dataset.term,o,!0);return}r.target.closest?.(".term-card")||this.closeAll()},!0),document.addEventListener("mouseover",r=>{let o=r.target.closest?.(".term");o&&!o.closest(".term-card")&&(clearTimeout(s),s=setTimeout(()=>this.open(o.dataset.term,o,!1),350))}),document.addEventListener("mouseout",r=>{r.target.closest?.(".term")&&clearTimeout(s)}),document.addEventListener("focusin",r=>{let o=r.target.closest?.(".term");o&&r.target.matches(":focus-visible")&&this.open(o.dataset.term,o,!1)}),document.addEventListener("keydown",r=>{r.key==="Escape"&&this.stack.length&&(this.close(this.stack.length-1),r.stopPropagation())},!0)}open(e,t,n){let s=Lh[e];if(!s)return;let r=t.closest(".term-card"),o=r?Number(r.dataset.depth)+1:0;if(r?this.close(o):this.closeAll(),this.stack[o]?.dataset.term===e)return;let a=document.createElement("div");a.className="term-card",a.dataset.term=e,a.dataset.depth=o,a.setAttribute("role","dialog"),a.setAttribute("aria-label",s.term),a.innerHTML=`<button type="button" class="term-close" aria-label="Close definition">\xD7</button><h3>${bs(s.term)}</h3><p>${Tf(s.def)}</p><button type="button" class="ref-link">Open In Reference \u2192</button><p class="term-note">Move between terms to read nested definitions. Esc closes one card.</p>`,a.querySelector(".term-close").addEventListener("click",()=>this.close(o)),a.querySelector(".ref-link").addEventListener("click",()=>{this.closeAll(),this.openReference?.(e)}),this.layer.append(a);let l=t.getBoundingClientRect(),h=Math.min(window.innerWidth-320-10,Math.max(10,l.left+o*24-20)),u=l.bottom+8;a.style.left=`${h}px`,a.style.top=`${u}px`;let d=a.offsetHeight;u+d>window.innerHeight-10&&(a.style.top=`${Math.max(10,l.top-d-8)}px`),this.stack[o]=a,this.onOpen?.(e)}close(e){for(;this.stack.length>e;)this.stack.pop()?.remove()}closeAll(){this.close(0)}};function Dh(i,e="",t=null){let n=e.trim().toLowerCase(),s={};for(let[a,l]of Object.entries(Lh))n&&!`${l.term} ${l.def}`.toLowerCase().includes(n)||(s[l.group]??=[]).push([a,l]);let r=Ny.filter(([a,l])=>!n||`${a} ${l}`.toLowerCase().includes(n)),o="";r.length&&(o+=`<section><h3>Formulas</h3><dl class="formulas">${r.map(([a,l])=>`<dt>${bs(a)}</dt><dd>${bs(l)}</dd>`).join("")}</dl></section>`);for(let[a,l]of Object.entries(s))o+=`<section><h3>${bs(a)}</h3><dl>${l.map(([c,h])=>`<dt id="ref-${c}" class="${c===t?"focus":""}">${bs(h.term)}</dt><dd>${Tf(h.def)}</dd>`).join("")}</dl></section>`;i.innerHTML=o||"<p>No matches. Try another word.</p>",t&&i.querySelector(`#ref-${t}`)?.scrollIntoView({block:"center"})}var Uy="http://www.w3.org/2000/svg",rt={effort:"#1f8a7d",load:"#c2771c",fulcrum:"#7d52a8",ink:"#163b39",gearA:"#d49a2a",gearB:"#2f7fb5",gearC:"#e0b44c",gearD:"#5b9bd0",rope:"#8b6a3e",beam:"#c9d3d1",good:"#2f8a3e",bad:"#c8432f"},Mi=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Sn=i=>Math.round(i*10)/10;function Ve(i,e={},t){let n=document.createElementNS(Uy,i);for(let[s,r]of Object.entries(e))n.setAttribute(s,r);return t?.append(n),n}function Kt(i,e,t,n,s={}){let r=Ve("text",{x:e,y:t,"font-size":12,fill:rt.ink,"text-anchor":"middle",...s},i);return r.textContent=n,r}function Fy(i,e,t,n,s,r=5){Ve("line",{x1:e,x2:e,y1:t,y2:n,stroke:s,"stroke-width":r,"stroke-linecap":"round"},i);let o=Math.sign(n-t)||1;Ve("path",{d:`M${e-7},${n-o*2} L${e+7},${n-o*2} L${e},${n+o*9} Z`,fill:s},i)}function Oy(i,e){let t=e+3.5,n=e-3.5,s=Math.PI*2/i,r="";for(let o=0;o<i;o++){let a=o*s;for(let[l,c]of[[n,a-s*.5],[n,a-s*.25],[t,a-s*.15],[t,a+s*.15],[n,a+s*.25]])r+=`${r?"L":"M"}${(l*Math.cos(c)).toFixed(1)},${(l*Math.sin(c)).toFixed(1)}`}return r+"Z"}var ky=(i,e)=>{let t=Math.min(i.max,Math.max(i.min,Math.round(e/i.step)*i.step));return Math.round(t*1e3)/1e3},By={seesaw:{effort:25,load:10,xE:0,xF:100,xL:300},wheelbarrow:{effort:12,load:30,xF:0,xL:100,xE:300},flipper:{effort:35,load:10,xF:0,xE:100,xL:300}},zy=[{key:"effort",label:"Effort Force",min:1,max:100,step:1,unit:"N"},{key:"load",label:"Load Force",min:1,max:100,step:1,unit:"N"},{key:"xF",label:"Fulcrum At",min:0,max:300,step:10,unit:"cm"},{key:"xE",label:"Effort At",min:0,max:300,step:10,unit:"cm"},{key:"xL",label:"Load At",min:0,max:300,step:10,unit:"cm"}],Hy=[{key:"strands",label:"Strands",min:1,max:6,step:1,unit:""},{key:"load",label:"Load Force",min:2,max:100,step:1,unit:"N"},{key:"effort",label:"Effort Force",min:1,max:100,step:1,unit:"N"},{key:"pull",label:"Rope Pulled",min:10,max:120,step:5,unit:"cm"}],Vy={pair:[{key:"a",label:"Driver Teeth",min:8,max:48,step:1,unit:""},{key:"b",label:"Driven Teeth",min:8,max:48,step:1,unit:""},{key:"turns",label:"Driver Turns",min:1,max:12,step:1,unit:""}],rack:[{key:"a",label:"Driver Teeth",min:8,max:48,step:1,unit:""},{key:"b",label:"Driven Teeth",min:8,max:48,step:1,unit:""},{key:"turns",label:"Motor Turns",min:1,max:12,step:1,unit:""},{key:"travel",label:"Rack Per Turn",min:10,max:60,step:5,unit:"cm"}],compound:[{key:"a",label:"Gear A Teeth",min:8,max:40,step:1,unit:""},{key:"b",label:"Gear B Teeth",min:8,max:40,step:1,unit:""},{key:"c",label:"Gear C Teeth",min:8,max:40,step:1,unit:""},{key:"d",label:"Gear D Teeth",min:8,max:40,step:1,unit:""},{key:"turns",label:"Motor Turns",min:1,max:12,step:1,unit:""}]};function Oh(i){return["seesaw","wheelbarrow","flipper"].includes(i)?"lever":["tackle","elevator","hoist"].includes(i)?"pulley":i==="rack"?"rack":i==="rack2"?"compound":"pair"}function Gy(i){let e=Oh(i);return e==="lever"?zy:e==="pulley"?Hy:Vy[e]}function Af(i){let e=Oh(i);return e==="lever"?{...By[i]}:e==="pulley"?{strands:2,load:20,effort:12,pull:60}:e==="rack"?{a:12,b:24,turns:2,travel:30}:e==="compound"?{a:12,b:24,c:12,d:36,turns:6}:{a:12,b:24,turns:2}}function Nh(i){let e=Math.abs(i.xE-i.xF),t=Math.abs(i.xL-i.xF),n=(u,d,f)=>(u-d)*(f-d)<0,s=n(i.xE,i.xF,i.xL)?"First-Class Lever":n(i.xF,i.xL,i.xE)?"Second-Class Lever":n(i.xF,i.xE,i.xL)?"Third-Class Lever":null,r=e>0&&t>0,o=r?e/t:null,a=r?i.load*t/e:null,l=i.effort*e,c=i.load*t,h=r?Math.abs(l-c)<=.005*Math.max(l,c)?"balanced":l>c?"effort":"load":"none";return{dE:e,dL:t,cls:s,ma:o,need:a,winner:h,sameSide:r&&Math.sign(i.xE-i.xF)===Math.sign(i.xL-i.xF)}}var Uh=i=>({ma:i.strands,need:i.load/i.strands,each:i.load/i.strands,winner:i.effort*i.strands>i.load*1.0001?"effort":Math.abs(i.effort*i.strands-i.load)<.001?"balanced":"load",rise:i.pull/i.strands});function Fh(i,e){let t=e==="compound"?i.b/i.a*(i.d/i.c):i.b/i.a,n=i.turns/t;return{gr:t,out:n,rack:e==="rack"?n*i.travel:null}}function Rf(i,{type:e,values:t,reveal:n,onChange:s}){let r=Oh(e),o=Gy(e),a=t;i.innerHTML='<div class="ex-picture"></div><p class="ex-result" aria-live="polite"></p><div class="ex-controls"></div>';let l=i.querySelector(".ex-picture"),c=i.querySelector(".ex-result"),h=i.querySelector(".ex-controls"),u=["pair","rack","compound"].includes(r)?232:200,d=Ve("svg",{viewBox:`0 0 340 ${u}`,role:"img","aria-label":"Example diagram. Drag the parts to change them."},l);d.style.fontFamily="inherit",d.style.touchAction="none";let f=Ve("g",{},d),g={tilt:0,lift:0,spin:0,t:0},_=[];h.innerHTML=o.map(I=>`<div class="ex-row" data-key="${I.key}"><label for="ex-${I.key}">${Mi(I.label)}</label>
    <button type="button" data-step="-1" aria-label="Less ${Mi(I.label)}">\u2212</button>
    <span class="numbox small"><input id="ex-${I.key}" class="num" type="text" inputmode="decimal" autocomplete="off" maxlength="5" value="${a[I.key]}">${I.unit?`<span class="unit">${Mi(I.unit)}</span>`:""}</span>
    <button type="button" data-step="1" aria-label="More ${Mi(I.label)}">+</button>
    <input type="range" min="${I.min}" max="${I.max}" step="${I.step}" value="${a[I.key]}" aria-label="${Mi(I.label)} slider"></div>`).join("");let m=(I,U,O)=>{let K=o.find(Z=>Z.key===I),J=ky(K,U);if(r==="lever"&&["xE","xF","xL"].includes(I)){let Z=["xE","xF","xL"].filter(ae=>ae!==I).map(ae=>a[ae]);if(Z.includes(J)&&(J=Z.includes(J+K.step)||J+K.step>K.max?J-K.step:J+K.step),J=Math.min(K.max,Math.max(K.min,J)),Z.includes(J))return}if(a[I]===J){p();return}a[I]=J,p(),R(),s?.(I,J,O)};function p(){for(let I of h.querySelectorAll(".ex-row")){let U=I.dataset.key,O=I.querySelector("input.num"),K=I.querySelector("input[type=range]");document.activeElement!==O&&(O.value=a[U]),K.value=a[U]}}for(let I of h.querySelectorAll(".ex-row")){let U=I.dataset.key,O=o.find(ae=>ae.key===U);I.querySelectorAll("button").forEach(ae=>ae.addEventListener("click",()=>m(U,a[U]+Number(ae.dataset.step)*O.step,"button")));let K=I.querySelector("input[type=range]"),J=I.querySelector("input.num");K.addEventListener("input",()=>m(U,Number(K.value),"slider")),J.addEventListener("input",()=>{let ae=J.value.replace(/[^0-9.]/g,"");ae!==J.value&&(J.value=ae)});let Z=()=>{let ae=parseFloat(J.value);Number.isFinite(ae)&&m(U,ae,"typed"),J.value=a[U]};J.addEventListener("change",Z),J.addEventListener("keydown",ae=>{ae.key==="Enter"&&(ae.preventDefault(),Z())})}let S=I=>{let U=d.createSVGPoint();return U.x=I.clientX,U.y=I.clientY,U.matrixTransform(d.getScreenCTM().inverse())},v=null;d.addEventListener("pointerdown",I=>{let U=I.target.closest("[data-handle]");if(!U)return;let O=_.find(J=>J.id===U.dataset.handle);if(!O)return;I.preventDefault(),d.setPointerCapture(I.pointerId);let K=S(I);v={spec:O,start:K,startVals:{...a},axis:O.axis??null},d.classList.add("dragging")}),d.addEventListener("pointermove",I=>{if(!v){let Z=I.target.closest?.("[data-handle]");d.style.cursor=Z?_.find(ae=>ae.id===Z.dataset.handle)?.cursor??"grab":"default";return}let U=S(I),O=U.x-v.start.x,K=U.y-v.start.y;if(!v.axis){if(Math.hypot(O,K)<5)return;v.axis=v.spec.x&&v.spec.y?Math.abs(O)>Math.abs(K)?"x":"y":v.spec.x?"x":v.spec.y?"y":"r"}if(v.axis==="r"&&v.spec.r){let Z=v.spec.r;m(Z.key,Z.value(U),"drag");return}let J=v.spec[v.axis];J&&m(J.key,v.startVals[J.key]+(v.axis==="x"?O:K)*J.per,"drag")});let x=()=>{v&&(v=null,d.classList.remove("dragging"),s?.(null,null,"drag-end"))};d.addEventListener("pointerup",x),d.addEventListener("pointercancel",x);function R(){f.replaceChildren(),_=[],r==="lever"?y():r==="pulley"?M():T()}let A=30,E=310,P=I=>A+I/300*(E-A);function y(){let I=Nh(a),U=112,O=g.tilt,K=P(a.xF),J=Ve("g",{},f);Ve("line",{x1:10,x2:330,y1:160,y2:160,stroke:"#cfc6ad","stroke-width":2},f);let ae=-(Math.sign(a.xL-a.xF)||1)*O*57.3,Pe=Ve("g",{transform:`rotate(${ae} ${K} ${U})`},J);Ve("rect",{x:A-6,y:U-5,width:E-A+12,height:10,rx:4,fill:rt.beam,stroke:rt.ink,"stroke-width":1.2},Pe);for(let L=0;L<=300;L+=50)Ve("line",{x1:P(L),x2:P(L),y1:U-5,y2:U+5,stroke:"#7f8d8a","stroke-width":1},Pe);I.dE>0&&Ve("rect",{x:Math.min(P(a.xE),K),y:U-9,width:Math.abs(P(a.xE)-K),height:4,fill:rt.effort},Pe),I.dL>0&&Ve("rect",{x:Math.min(P(a.xL),K),y:U+5,width:Math.abs(P(a.xL)-K),height:4,fill:rt.load},Pe);let ve=14+Math.sqrt(a.load)*3.2,Te=P(a.xL),$=Ve("g",{"data-handle":"load"},Pe);Ve("rect",{x:Te-ve/2,y:U-5-ve,width:ve,height:ve,rx:4,fill:rt.load,stroke:"#6e430d","stroke-width":1.5},$),Kt($,Te,U-5-ve/2+4,`${a.load}`,{fill:"#fff","font-weight":700,"font-size":11});let q=P(a.xE),re=14+Math.sqrt(a.effort)*3.2,me=Ve("g",{"data-handle":"effort"},Pe);!I.sameSide?(Ve("line",{x1:q,x2:q,y1:U+5,y2:U+18,stroke:rt.rope,"stroke-width":2},me),Ve("rect",{x:q-re/2,y:U+18,width:re,height:re*.8,rx:5,fill:rt.effort,stroke:"#0f544c","stroke-width":1.5},me),Kt(me,q,U+18+re*.4+4,`${a.effort}`,{fill:"#fff","font-weight":700,"font-size":11})):(Ve("line",{x1:q,x2:q,y1:U-5,y2:U-26,stroke:rt.rope,"stroke-width":2},me),Ve("rect",{x:q-re/2,y:U-26-re*.8,width:re,height:re*.8,rx:5,fill:rt.effort,stroke:"#0f544c","stroke-width":1.5},me),Kt(me,q,U-26-re*.4+4,`${a.effort}`,{fill:"#fff","font-weight":700,"font-size":11}),Fy(me,q+re/2+8,U-18,U-40,rt.effort,3));let $e=Ve("g",{"data-handle":"fulcrum"},J);Ve("path",{d:`M${K},${U+6} l-14,26 h28 z`,fill:rt.fulcrum,stroke:"#4e2d6e","stroke-width":1.2},$e),Ve("rect",{x:K-16,y:U+32,width:32,height:26,fill:"transparent"},$e),Kt(f,170,18,I.cls??"Put the fulcrum, effort, and load in different spots",{"font-weight":700,"font-size":14,fill:rt.fulcrum}),Kt(f,330,194,"Drag the parts. Drag a weight down to make it heavier.",{"font-size":10,"text-anchor":"end",fill:"#5b6f68"});let at=300/(E-A);_.push({id:"fulcrum",x:{key:"xF",per:at},cursor:"ew-resize"},{id:"load",x:{key:"xL",per:at},y:{key:"load",per:.5},cursor:"move"},{id:"effort",x:{key:"xE",per:at},y:{key:"effort",per:.5},cursor:"move"})}function M(){let I=Uh(a),U=a.strands,O=190,K=34;Ve("rect",{x:70,y:14,width:250,height:9,rx:3,fill:"#a8723f"},f);let J=26+15*U;Ve("rect",{x:O-J/2,y:K,width:J,height:15,rx:5,fill:rt.fulcrum},f);let Z=g.lift,ae=112-Z*Math.min(40,I.rise*.6);for(let te=0;te<U;te++){let ee=O-J/2+13+(J-26)*(U===1?.5:te/(U-1));Ve("line",{x1:ee,x2:ee,y1:K+15,y2:ae,stroke:rt.rope,"stroke-width":3},f),Kt(f,ee+7,(K+15+ae)/2+4,String(te+1),{fill:rt.effort,"font-weight":700,"font-size":11})}let Pe=Ve("g",{},f);Ve("rect",{x:O-J/2,y:ae,width:J,height:15,rx:5,fill:rt.load},Pe);let ve=Ve("g",{"data-handle":"strands"},Pe);Ve("rect",{x:O+J/2-2,y:ae-2,width:16,height:19,rx:4,fill:"#fff",stroke:rt.ink,"stroke-width":1.5},ve),Kt(ve,O+J/2+6,ae+12,"\u2194",{"font-size":11});let Te=16+Math.sqrt(a.load)*3.4,$=Ve("g",{"data-handle":"load"},Pe);Ve("line",{x1:O,x2:O,y1:ae+15,y2:ae+22,stroke:rt.rope,"stroke-width":2},$),Ve("rect",{x:O-Te/2,y:ae+22,width:Te,height:Te*.75,rx:5,fill:"#f3e6c8",stroke:rt.load,"stroke-width":2},$),Kt($,O,ae+22+Te*.375+4,`${a.load} N`,{"font-weight":700,"font-size":11});let q=52,re=70+Z*Math.min(70,a.pull*.6);Ve("line",{x1:O-J/2,y1:K+7,x2:q,y2:K+7,stroke:rt.rope,"stroke-width":3},f),Ve("line",{x1:q,x2:q,y1:K+7,y2:re,stroke:rt.rope,"stroke-width":3},f);let me=14+Math.sqrt(a.effort)*3.2,Ee=Ve("g",{"data-handle":"effort"},f);Ve("rect",{x:q-me/2,y:re,width:me,height:me*.8,rx:5,fill:rt.effort,stroke:"#0f544c","stroke-width":1.5},Ee),Kt(Ee,q,re+me*.4+4,`${a.effort}`,{fill:"#fff","font-weight":700,"font-size":11});let $e=16,at=70,L=Math.min(70,a.pull*.6);Ve("line",{x1:$e,x2:$e,y1:at,y2:at+72,stroke:"#c9b77a","stroke-width":6,"stroke-linecap":"round"},f);let se=Ve("g",{"data-handle":"pull"},f);Ve("path",{d:`M${$e+4},${at+L} l10,-6 v12 z`,fill:rt.ink},se),Ve("rect",{x:$e-6,y:at+L-9,width:26,height:18,fill:"transparent"},se),Kt(f,300,194,"Drag weights, the \u2194 handle, or the pull marker.",{"font-size":10,"text-anchor":"end",fill:"#5b6f68"}),_.push({id:"strands",x:{key:"strands",per:1/15},cursor:"ew-resize"},{id:"load",y:{key:"load",per:.5},cursor:"ns-resize"},{id:"effort",y:{key:"effort",per:.5},cursor:"ns-resize"},{id:"pull",y:{key:"pull",per:1/.6},cursor:"ns-resize"})}function T(){let I=Fh(a,r),U=r==="compound"?1.2:1.4,O=92,K=(Z,ae,Pe,ve,Te,$)=>{let q=Z*U,re=Ve("g",{transform:`translate(${ae} ${Pe})`},f),me=Ve("g",{transform:`rotate(${Te*57.3})`},re);return Ve("path",{d:Oy(Z,q),fill:ve,stroke:rt.ink,"stroke-width":1},me),Ve("circle",{cx:q*.62,cy:0,r:3.5,fill:"#fff",stroke:rt.ink},me),Ve("circle",{r:3.5,fill:rt.ink},re),Ve("circle",{r:q+1,fill:"none",stroke:"transparent","stroke-width":16,"data-handle":$,"pointer-events":"stroke"},re),_.push({id:$,r:{key:$,value:Ee=>Math.hypot(Ee.x-ae,Ee.y-Pe)/U},cursor:"nwse-resize"}),q},J=g.spin;if(r==="compound"){let Z=a.a*U,ae=a.b*U,Pe=a.c*U,ve=a.d*U,Te=18+Z,$=Te+Z+ae,q=$+Pe+ve,re=Math.min(0,330-(q+ve)),me=-J*Math.PI*2*a.a/a.b,Ee=-me*a.c/a.d;K(a.a,Te+re,O,rt.gearA,J*Math.PI*2,"a"),K(a.b,$+re,O,rt.gearB,me,"b"),K(a.c,$+re,O,rt.gearC,me,"c"),K(a.d,q+re,O,rt.gearD,Ee,"d"),Kt(f,Te+re,O+Z+18,`A ${a.a}`,{"font-weight":700,fill:"#8a5d0c"}),Kt(f,$+re,O+ae+18,`B ${a.b} + C ${a.c}`,{"font-weight":700,fill:rt.gearB}),Kt(f,q+re,O+ve+18,`D ${a.d}`,{"font-weight":700,fill:rt.gearB})}else{let Z=a.a*U,ae=a.b*U,Pe=Math.max(18+Z,170-(Z+ae)/2),ve=Pe+Z+ae,Te=-J*Math.PI*2*a.a/a.b;if(K(a.a,Pe,O,rt.gearA,J*Math.PI*2,"a"),K(a.b,ve,O,rt.gearB,Te,"b"),Kt(f,Pe,O+Z+18,`Driver ${a.a}`,{"font-weight":700,fill:"#8a5d0c"}),Kt(f,ve,O+ae+18,`Driven ${a.b}`,{"font-weight":700,fill:rt.gearB}),r==="rack"){let $=J*a.a/a.b*a.travel*.4%60,q=192;Ve("rect",{x:20,y:q,width:300,height:8,fill:"#9aa7a5"},f),Ve("rect",{x:150+$-40,y:q-3,width:80,height:14,rx:3,fill:rt.load,opacity:.85},f)}}Kt(f,330,226,"Drag a gear\u2019s edge out for more teeth, in for fewer.",{"font-size":10,"text-anchor":"end",fill:"#5b6f68"})}function N(){if(r==="lever"){let U=Nh(a);if(U.winner==="none")return{cls:"",html:"Move the parts apart so each has its own spot."};let O=U.winner==="effort"?"The effort wins: the load goes up!":U.winner==="balanced"?"Balanced: the beam stays level.":"The load wins: the effort is not strong enough.";return n?{cls:U.winner,html:`MA = effort arm \xF7 load arm = ${U.dE} \xF7 ${U.dL} = <b>${Sn(U.ma)}</b>. Effort needed = ${a.load} \xD7 ${U.dL} \xF7 ${U.dE} = <b>${Sn(U.need)} N</b>. ${Mi(O)} If the effort moves 10 cm, the load moves 10 \xD7 ${U.dL} \xF7 ${U.dE} = <b>${Sn(10/U.ma)} cm</b>.`}:{cls:U.winner,html:Mi(O)}}if(r==="pulley"){let U=Uh(a),O=U.winner==="effort"?"The effort wins: the load goes up!":U.winner==="balanced"?"Balanced: nothing moves.":"Too heavy: the effort cannot lift it.";return n?{cls:U.winner,html:`MA = <b>${a.strands}</b> strands. Each strand holds ${Sn(U.each)} N, so you need more than <b>${Sn(U.need)} N</b>. ${Mi(O)} Pull ${a.pull} cm of rope and the load rises <b>${Sn(U.rise)} cm</b>.`}:{cls:U.winner,html:Mi(O)}}let I=Fh(a,r);return n?r==="compound"?{cls:"effort",html:`Gear ratio = (${a.b} \xF7 ${a.a}) \xD7 (${a.d} \xF7 ${a.c}) = <b>${Sn(I.gr)}</b>. ${a.turns} motor turns \u2192 gear D turns <b>${Sn(I.out)}</b> times.`}:r==="rack"?{cls:"effort",html:`Gear ratio = ${a.b} \xF7 ${a.a} = <b>${Sn(I.gr)}</b>. ${a.turns} motor turns \u2192 the pinion turns ${Sn(I.out)} times \u2192 the rack moves <b>${Sn(I.rack)} cm</b>.`}:{cls:"effort",html:`Gear ratio = ${a.b} \xF7 ${a.a} = <b>${Sn(I.gr)}</b>. ${a.turns} driver turns \u2192 the driven gear turns <b>${Sn(I.out)}</b> times.`}:{cls:"effort",html:"Watch the white dots to count the turns."}}let k="",H="";function B(){let I=N();I.html!==k&&(c.innerHTML=I.html,c.className=`ex-result ${I.cls}`,k=I.html)}return R(),B(),{update(I,U){let O=Math.min(.1,Math.max(0,I-(g.t||I)));if(g.t=I,r==="lever"){let J=Nh(a),Z=J.winner==="effort"?.16:J.winner==="load"?-.16:0;g.tilt+=(Z-g.tilt)*(U?1:Math.min(1,O*5))}else if(r==="pulley"){let J=Uh(a);g.lift=J.winner==="effort"?U?1:(Math.sin(I*1.4)+1)/2:0}else if(!U){let J=Fh(a,r);g.spin=I*.25%a.turns}let K=`${JSON.stringify(a)}|${g.tilt.toFixed(3)}|${g.lift.toFixed(3)}|${g.spin.toFixed(3)}`;K!==H&&(R(),H=K),B()}}}var Gi=[{title:"Welcome To The Workshop",body:()=>`<p>This is a <b>${Lt("chain-reaction","chain reaction machine")}</b>. Each machine passes your passenger to the next one until it reaches the goal.</p><p>Pick a passenger at the top of the screen. Heavier passengers need more ${Lt("effort-force","effort force")}!</p><p>The yellow-and-black striped parts are ${Lt("hand-off-parts","hand-off parts")}. They just pass your passenger along. The math is in the levers, pulleys, and gears.</p>`,next:!0},{title:"Meet Machine 1: A Lever",body:()=>"<p>Click <b>machine 1, the Seesaw Lift</b>. You can click the machine itself or its number tag.</p>",wait:i=>i.type==="select"&&i.node===0},{title:"Read The Lever",body:()=>`<p>A ${Lt("lever")} turns around a ${Lt("fulcrum")}. The teal bar is the ${Lt("effort-arm","effort arm")}. The orange bar is the ${Lt("load-arm","load arm")}.</p><p><b>${Lt("mechanical-advantage","Mechanical advantage")} = effort arm \xF7 load arm.</b></p><p>Move the <b>Effort Arm</b> slider and watch the arms and arrows change.</p>`,wait:i=>i.type==="set"&&i.node===0},{title:"Force Or Distance?",body:()=>`<p>A bigger MA means you need <b>less force</b>, but the load moves a <b>shorter distance</b>. That is the ${Lt("trade-off","force\u2013distance trade-off")}.</p><p>Find the fulcrum spot that lifts the carrier <b>exactly to the doorway</b> (check the yellow ruler) while the effort weight is still strong enough. Then press <b>Test This Part</b>.</p>`,wait:i=>i.type==="test-part"&&i.node===0&&i.result==="success",hint:"Use the math box: the lift must match the doorway height, and the effort weight must be bigger than the effort needed."},{title:"Machine 2: Block And Tackle",body:()=>`<p>Nice lifting! Now click <b>machine 2</b>, a ${Lt("block-and-tackle","block and tackle")}.</p>`,wait:i=>i.type==="select"&&i.node===1},{title:"Count The Strands",body:()=>`<p>Count the numbered ${Lt("supporting-strand","supporting strands")}. For pulleys, <b>MA = the number of supporting strands</b>.</p><p>More strands: the counterweight can be lighter, but the carrier rises <b>effort distance \xF7 strands</b>. Choose strands so the carrier stops at the doorway, then test it.</p>`,wait:i=>i.type==="test-part"&&i.node===1&&i.result==="success",hint:"The counterweight falls a set distance. Divide that distance by the number of strands to find the lift."},{title:"Machine 3: Rack And Pinion",body:()=>`<p>Last one! Click <b>machine 3</b>. Its ${Lt("gear","gears")} turn ${Lt("rotary-motion","rotary motion")} into ${Lt("linear-motion","linear motion")}.</p>`,wait:i=>i.type==="select"&&i.node===2},{title:"Gear Ratio",body:()=>`<p><b>${Lt("gear-ratio","Gear ratio")} = driven teeth \xF7 driver teeth.</b></p><p>The motor turns the ${Lt("driver-gear","driver")} a set number of times. The ${Lt("driven-gear","driven gear")} turns <b>motor turns \xF7 gear ratio</b> times, and every pinion turn lifts the rack a set distance. Pick gears that lift to the doorway, then test.</p>`,wait:i=>i.type==="test-part"&&i.node===2&&i.result==="success",hint:"Lift = (motor turns \xF7 gear ratio) \xD7 distance per pinion turn."},{title:"Run The Whole Contraption!",body:()=>"<p>Every part works by itself. Now press <b>Run The Whole Machine</b> and watch the chain reaction!</p>",wait:i=>i.type==="run"&&i.result==="success"},{title:"Tutorial Complete",body:()=>"<p>You used a <b>lever</b>, a <b>pulley</b>, and <b>gears</b>, and you matched force and distance with math. You are ready for the Challenge levels!</p>",finish:!0}];var kl=class{constructor(){this.muted=!1,this.ctx=null}ensure(){if(this.muted)return null;if(!this.ctx)try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}tone({freq:e=440,to:t=null,dur:n=.12,type:s="sine",vol:r=.12,delay:o=0}){let a=this.ensure();if(!a)return;let l=a.currentTime+o,c=a.createOscillator(),h=a.createGain();c.type=s,c.frequency.setValueAtTime(e,l),t&&c.frequency.exponentialRampToValueAtTime(t,l+n),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+.01),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(a.destination),c.start(l),c.stop(l+n+.02)}play(e){switch(e){case"click":return this.tone({freq:660,dur:.05,type:"triangle",vol:.06});case"test":return this.tone({freq:392,to:523,dur:.15,type:"triangle"});case"bonk":return this.tone({freq:180,to:70,dur:.25,type:"square",vol:.08});case"clank":return this.tone({freq:140,to:120,dur:.12,type:"sawtooth",vol:.05});case"success":[523,659,784].forEach((t,n)=>this.tone({freq:t,dur:.18,type:"triangle",delay:n*.1}));return;case"fanfare":[523,659,784,1047].forEach((t,n)=>this.tone({freq:t,dur:.25,type:"triangle",delay:n*.12,vol:.14}));return;case"fail":return this.tone({freq:330,to:165,dur:.45,type:"sawtooth",vol:.06});case"cluck":[0,.12].forEach(t=>this.tone({freq:900,to:500,dur:.07,type:"square",vol:.05,delay:t}));return;case"hum":return this.tone({freq:220,to:260,dur:.4,type:"sine",vol:.1});case"tock":return this.tone({freq:1200,to:900,dur:.04,type:"triangle",vol:.08});default:return}}};var we=i=>document.querySelector(i),Ss=i=>[...document.querySelectorAll(i)],tt=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),$i=_t??null,Df="great-contraption/prefs/v1",ut=new Fl(globalThis.localStorage,$i),Dn=new kl,vt=(()=>{try{return JSON.parse(localStorage.getItem(Df)??"{}")}catch{return{}}})(),Wi=()=>{try{localStorage.setItem(Df,JSON.stringify(vt))}catch{}},D={mode:vt.mode??"learn",levelId:vt.levelId??"tutorial",cargoId:vt.cargoId??"ball",variant:0,configs:[],settings:[],level:null,selected:null,sim:null,running:null,speed:1,status:[],measured:[],revealed:new Set,coachStep:vt.coachStep??0};window.__contraption=D;var Ye;try{Ye=new Dl(we("#scene"),{onPick:i=>qi(i),reducedMotion:()=>vt.reduced}),we("#scene .loading")?.remove(),window.__view=Ye,Ye.onDragPart=(...i)=>qy(...i),Ye.onHoverPart=(i,e,t)=>{let n=we("#part-tip");if(!i){n.hidden=!0;return}n.textContent=i,n.hidden=!1,n.style.left=`${Math.min(window.innerWidth-300,e+14)}px`,n.style.top=`${t+16}px`}}catch(i){we("#scene").innerHTML='<p class="loading">This computer could not start 3D graphics (WebGL). Try another browser, or ask your teacher.</p>',console.error(i)}var jw=new Ol(document.body,{openReference:i=>zf(i),onOpen:i=>ut.log("term",{term:i})});function zl(){return D.mode==="free"?D.variant:0}function Xi(i,{cargoId:e=D.cargoId,keepCamera:t=!1}={}){D.levelId=i,D.cargoId=e,D.level=ff(i),D.configs=pf(D.level,e,ut.seed,zl());let n=ut.loadSettings(i,e,zl()),s=mf(D.level,e,D.configs);D.settings=s.map((r,o)=>n?.[o]&&Object.keys(r).every(a=>a in n[o])?n[o]:r),D.status=D.level.nodes.map(()=>"untested"),D.measured=D.level.nodes.map(()=>null),D.revealed=new Set,D.examples={},D.selected=null,D.running=null,vt.levelId=i,vt.cargoId=e,vt.mode=D.mode,Wi(),D.layout=Ph(D.level,D.configs,e),D.sim=bo("run"),Ye&&Ye.setContraption(D.sim,e),ut.log("level-start",{level:i,cargo:e,variant:zl(),targets:D.configs.map(r=>r.targetCm??r.exitTurns??r.topTurns??null)}),Zy(),So(),Jy(),Wl(),Ln(),Xl(),Ye&&!t&&(Hf(),Ye.homeView(!0)),bi(D.mode==="challenge"?"Open each machine, do the math, and test it.":"Click a machine to open it.")}function bo(i,e=0,t=D.settings,n=null){return new Ul({level:D.level,cargoId:D.cargoId,configs:D.configs,settings:t,mode:i,testIndex:e,nodeOptions:n,layout:D.layout})}var Wy=new Set(["seesaw","tackle","elevator"]);function Nf(){let i=D.selected;return i==null||D.running||D.mode==="challenge"||!D.level?null:Wy.has(D.level.nodes[i])?i:null}function $y(i,e=D.settings){let t=D.sim?.preview===i?D.sim.nodes[i].drive?.state?.():null,n=bo("test",i,e,{[i]:{hold:!0,init:t}});return n.preview=i,n}function xr(i=null,e=D.settings){let t=Nf();D.sim=t!=null?$y(t,e):bo("run",0,e),D.running=null,Ye?.updateContraption(D.sim,i)}var Dt=null;function Uf(i,e){return Ft[D.level.nodes[i]].variables(D.configs[i]).find(t=>t.key===e)}var Xy=new Set(["strands","bags","driverA","drivenB","driverC","drivenD"]);function Ff(i,e,t){let n=D.settings.map((s,r)=>r===i?{...s,[e]:t}:s);if(xr(i,n),D.selected===i){let s=we(`#t-${e}`),r=Uf(i,e);s&&(s.value=Math.round(t));let o=we(`#v-${e}`);o&&r&&(o.value=r.options.indexOf(Hl(r,t)))}}function qy(i,e,t,n,s){if(i==="start"){if(D.running||e==null)return!1;D.selected!==e&&qi(e,{keepCamera:!0});let u=Uf(e,t.key);return u?(Ln(),Dt={i:e,spec:t,v:u,start:D.settings[e][t.key],value:D.settings[e][t.key],pending:null},!0):!1}if(!Dt)return;if(i==="move"){let u=Math.min(...Dt.v.options),d=Math.max(...Dt.v.options),f=Math.min(d,Math.max(u,t.value(n,s,Dt.start)));Xy.has(t.key)&&(f=Math.round(f)),Dt.pending=f;let g=we("#part-tip"),_=Hl(Dt.v,f);g.textContent=`${Dt.v.label}: ${Math.round(f)}${Dt.v.unit?` ${Dt.v.unit}`:""}${_!==Math.round(f)?` (lets go at ${_})`:""}`,g.hidden=!1;return}let r=Dt;Dt=null,we("#part-tip").hidden=!0;let o=r.value,a=Hl(r.v,r.pending??r.value),l=performance.now(),c=vt.reduced?0:160,h=u=>{let d=c?Math.min(1,(u-l)/c):1;if(d<1){Ff(r.i,r.spec.key,o+(a-o)*(1-(1-d)**3)),requestAnimationFrame(h);return}a!==D.settings[r.i][r.spec.key]?yo(r.i,r.spec.key,a,"drag"):xr(r.i)};requestAnimationFrame(h)}function Yy(){Dt&&Dt.pending!=null&&Dt.pending!==Dt.value&&(Dt.value=Dt.pending,Ff(Dt.i,Dt.spec.key,Dt.value))}function Zy(){we("#level-title").textContent=D.level.title,we("#level-sub").textContent=D.level.subtitle,we("#change-level").textContent=D.mode==="free"?"Choose A Machine":D.mode==="challenge"?"Change Level":"Restart Tutorial",Ss(".cargo-pick button").forEach(i=>i.setAttribute("aria-checked",String(i.dataset.cargo===D.cargoId))),Ss(".modes button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.mode===D.mode))),we("#brand-sub").textContent=`Mechanical Advantage & Gear Ratios \xB7 ${zt[D.cargoId].title}`}function So(){let i=we("#chips");i.innerHTML=D.level.nodes.map((e,t)=>{let n=Ft[e],s=D.level.nodes.length<=4?` ${tt(n.title)}`:"";return`<button class="chip fam-${n.family} ${D.status[t]}" data-node="${t}" aria-current="${D.selected===t}" title="${t+1}. ${tt(n.title)} (${tt(n.subtitle)})" aria-label="Machine ${t+1}: ${tt(n.title)}, ${D.status[t]}"><span class="dot" aria-hidden="true"></span>${t+1}${s}</button>`}).join("")}var zh=[];function Jy(){let i=we("#tags");i.innerHTML="",zh=D.level.nodes.map((e,t)=>{let n=Ft[e],s=document.createElement("button");return s.className=`node-tag fam-${n.family}`,s.dataset.node=t,s.innerHTML=`<b>${t+1}</b><span>${tt(n.title)}</span>`,s.setAttribute("aria-label",`Machine ${t+1}: ${n.title}`),s.addEventListener("click",()=>qi(t)),i.append(s),s}),wo()}function wo(){zh.forEach((i,e)=>{i.classList.toggle("pass",D.status[e]==="pass"),i.classList.toggle("fail",D.status[e]==="fail"),i.setAttribute("aria-current",String(D.selected===e))})}function Ky(){if(!Ye?.sim)return;let i=window.innerWidth,e=window.innerHeight;we("#tags").classList.toggle("compact",(Ye.distance??0)>20&&D.level.nodes.length>4),D.sim.nodes.forEach((t,n)=>{let s=t.place,r=s.oy+Math.max(s.inY,2.4)+.9,o=Ye.screenPoint(s.ox+s.width/2,r,-.3),a=zh[n];if(!a)return;let l=o.behind||o.x<-50||o.x>i+50||o.y<0||o.y>e;a.classList.toggle("offscreen",l),l||(a.style.left=`${o.x}px`,a.style.top=`${o.y}px`)})}function jy(i,e,t){let n=[`Load (${t.name})`,`${t.weight} N`],s=["Doorway Height",`${e.targetCm} cm`];switch(i){case"seesaw":return[n,["Effort Weight",`${e.effortWeight} N`],["Effort Distance",`${e.effortDrop} cm down`],["Beam Length",`${e.beamCm} cm`],s];case"wheelbarrow":return[n,["Winch Strength",`${e.winchForce} N`],["Effort Distance",`winch pulls ${e.pull} cm`],["Carrier To Winch",`${e.loadToEffort} cm`],s];case"flipper":return[n,["Piston Strength",`${e.pistonForce} N`],["Effort Distance",`piston pushes ${e.stroke} cm`],["Load Arm",`${e.loadArm} cm`],s];case"tackle":return[n,["Counterweight",`${e.effortWeight} N`],["Effort Distance",`falls ${e.effortDrop} cm`],s];case"elevator":return[n,["Supporting Strands",`${e.strands}`],["Empty Bucket",`${e.bucketWeight} N`],["Each Sandbag",`${e.bagWeight} N`],["Doorway Height",`${e.targetCm} cm (car always stops here)`],["Safety Brake","trips above 1 m/s"]];case"hoist":return[n,["Motor Strength",`${e.motorForce} N`],s];case"rack":case"rack2":return[n,["Motor Turns",`${e.motorTurns}`],["Rack Per Pinion Turn",`${e.pinionTravel} cm`],["Motor Push (1:1)",`${e.motorForce} N`],s];case"holes":return[["Motor Turns (Top Gear)",`${e.motorTurns}`],["Top Hole Reaches Tube",`after ${it(e.topTurns)} turn`],["Bottom Hole Reaches Tube",`after ${it(e.bottomTurns)} turn of the bottom plate`],["Bottom Plate","spins the other way"]];case"wheel":return[["Crank Turns",`${e.crankTurns}`],["Exit Door",`${it(e.exitTurns)} turn clockwise from the top`],["Pocket Starts","at the top (0)"]];default:return[n]}}var Cf={"Effort Force Needed":"effort-force","Load Distance (Lift)":"load-distance","Effort Distance":"effort-distance","Pinion Turns":"driven-gear","Rack Lift":"rack-and-pinion","Rack Push":"torque","Wheel Turns":"driven-gear","Top Speed":"governor"},Pf=()=>D.mode!=="challenge";function Qy(i,e,t){let n=i.unit?` ${i.unit}`:"",s=i.options,r=s.slice(1).map((l,c)=>Math.round((l-s[c])*1e3)/1e3),a=r.every(l=>l===r[0])?`go from ${s[0]} to ${s[s.length-1]}${n} in steps of ${r[0]}`:`are ${s.slice(0,-1).join(", ")}, or ${s[s.length-1]}${n}`;return`${i.label} choices ${a}, so ${e} became ${t}${n}.`}function Hl(i,e){return i.options.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t,i.options[0])}var Mo=null;function Gl(){let i=D.selected,e=we("#panel");if(i==null){e.hidden=!0,Mo=null;return}let t=D.level.nodes[i],n=Ft[t],s=D.configs[i],r=D.settings[i],o=zt[D.cargoId],a=n.explain(s,r,o),l=Pf()||D.revealed.has(i),c=vt.fold??{},h=n.variables(s).map(m=>{let p=m.options.indexOf(r[m.key]),S=m.unit?`<span class="unit">${tt(m.unit)}</span>`:"",v=D.snapNote?.key===m.key&&D.snapNote.node===i?tt(D.snapNote.text):"";return`<div class="var" data-key="${m.key}"><label for="t-${m.key}">${tt(m.label)}</label><div class="help">${tt(m.help)}</div>
      <div class="stepper" data-key="${m.key}">
        <button type="button" data-step="-1" aria-label="Less ${tt(m.label)}">\u2212</button>
        <span class="numbox"><input id="t-${m.key}" class="num" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" maxlength="6" value="${tt(r[m.key])}" aria-describedby="note-${m.key}">${S}</span>
        <button type="button" data-step="1" aria-label="More ${tt(m.label)}">+</button>
        <input id="v-${m.key}" type="range" min="0" max="${m.options.length-1}" step="1" value="${p}" aria-label="${tt(m.label)} slider" aria-valuetext="${tt(r[m.key])}${m.unit?` ${tt(m.unit)}`:""}">
      </div><p class="snap-note" id="note-${m.key}" aria-live="polite">${v}</p></div>`}).join(""),u=a.ma.label??"Mechanical Advantage",d=u==="Gear Ratio"?"gear-ratio":"mechanical-advantage",f=a.rows.map(m=>`<div class="row"><span class="lbl">${Cf[m.label]?Lt(Cf[m.label],m.label):tt(m.label)}</span><span class="expr">${tt(m.expr)} = ${l?`<span class="val ${m.ok===void 0||!Pf()&&!D.revealed.has(i)?"":m.ok?"ok":"no"}">${tt(m.value)}</span>`:'<span class="hidden-val">?</span>'}</span>${m.given?`<span class="given">${tt(m.given)}</span>`:""}</div>`).join(""),g=D.measured[i];e.innerHTML=`
    <section class="psec psec-machine fam-${n.family}" aria-label="The machine">
      <div class="panel-head"><div><span class="fam-badge" style="background:var(--fam)">${tt(Ch[n.family].title)} \xB7 Machine ${i+1} of ${D.level.nodes.length}</span><h2>${tt(n.title)}</h2><p class="eyebrow">${tt(n.subtitle)}</p></div><button class="close" aria-label="Close machine panel">\xD7</button></div>
      <p class="blurb">${tt(n.blurb)}</p>
      <div class="givens">${jy(t,s,o).map(([m,p])=>`<div><span>${tt(m)}</span>${tt(p)}</div>`).join("")}</div>
      ${h}
      ${g?`<div class="measured"><b>Last test:</b> ${tt(g)}</div>`:""}
      <button class="primary big" id="test-part">\u25B6 Test This Part</button>
    </section>
    <details class="psec psec-example" data-fold="example" ${c.example===!1?"":"open"}>
      <summary><span>Example: How It Works</span></summary>
      <p class="ex-intro">Try your own numbers here. This example does not change your machine.</p>
      <div class="diagram"></div>
    </details>
    <details class="psec math" data-fold="math" ${c.math===!1?"":"open"}>
      <summary><span>The Math</span></summary>
      <div class="ma">${Lt(d,u)} = ${tt(a.ma.expr)} = ${l?`<b>${tt(a.ma.value)}</b>`:'<span class="hidden-val">?</span>'}</div>${f}
      ${l?"":'<button class="small" id="reveal">Show My Math (Hint)</button>'}
      ${["seesaw","wheelbarrow","flipper","tackle","hoist","rack","rack2"].includes(t)?`<p class="given fine">The doorway accepts a lift within about ${Math.floor(jn)} cm.</p>`:""}
    </details>`,e.hidden=!1;let _=`${D.levelId}/${i}`;D.examples[_]??=Af(t),Mo=Rf(e.querySelector(".diagram"),{type:t,values:D.examples[_],reveal:l,onChange:(m,p,S)=>Bh(i,t,m,p,S)}),e.querySelector(".close").addEventListener("click",Wl),e.querySelector("#test-part").addEventListener("click",()=>Of(i)),e.querySelector("#reveal")?.addEventListener("click",()=>{D.revealed.add(i),ut.log("hint",{level:D.levelId,node:i,machine:t}),Gl()}),e.querySelectorAll("details[data-fold]").forEach(m=>m.addEventListener("toggle",()=>{vt.fold={...vt.fold??{},[m.dataset.fold]:m.open},Wi()}));for(let m of e.querySelectorAll(".stepper")){let p=m.dataset.key,S=n.variables(s).find(E=>E.key===p),v=e.querySelector(`#note-${p}`);m.querySelectorAll("button").forEach(E=>E.addEventListener("click",()=>{let P=S.options.indexOf(D.settings[i][p]),y=Math.max(0,Math.min(S.options.length-1,P+Number(E.dataset.step)));yo(i,p,S.options[y],"button")}));let x=m.querySelector("input[type=range]"),R=m.querySelector("input.num");x.addEventListener("input",()=>{R.value=S.options[Number(x.value)]}),x.addEventListener("change",()=>yo(i,p,S.options[Number(x.value)],"slider")),R.addEventListener("input",()=>{let E=R.value.replace(/[^0-9.]/g,"").replace(/(\..*)\./g,"$1");E!==R.value&&(R.value=E)});let A=()=>{let E=parseFloat(R.value);if(!Number.isFinite(E)){R.value=D.settings[i][p],D.snapNote={node:i,key:p,text:"Type a number."},v.textContent="Type a number.";return}let P=Hl(S,E);if(D.snapNote=P!==E?{node:i,key:p,text:Qy(S,E,P)}:null,P===D.settings[i][p]){R.value=P,v.textContent=D.snapNote?.text??"";return}yo(i,p,P,"typed",E)};R.addEventListener("keydown",E=>{E.key==="Enter"?(E.preventDefault(),A()):(E.key==="ArrowUp"||E.key==="ArrowDown")&&(E.preventDefault(),m.querySelector(`button[data-step="${E.key==="ArrowUp"?1:-1}"]`).click())}),R.addEventListener("change",A)}}var Bl=null;function Bh(i,e,t,n,s){let r=()=>{Bl&&(ut.log("example",Bl),Bl=null)};if(s==="drag-end"){r();return}t&&(Bl={level:D.levelId,node:i,machine:e,values:{...D.examples[`${D.levelId}/${i}`]},via:s},clearTimeout(Bh.timer),s==="button"||s==="typed"?r():Bh.timer=setTimeout(r,900))}function yo(i,e,t,n="button",s=null){let r=D.settings[i][e];if(r===t||D.running){D.running&&Gh("Wait for the machine to stop, or press Reset.");return}n!=="typed"&&D.snapNote?.node===i&&D.snapNote.key===e&&(D.snapNote=null),D.settings[i]={...D.settings[i],[e]:t},ut.saveSettings(D.levelId,D.cargoId,zl(),D.settings),ut.log("set",{level:D.levelId,node:i,machine:D.level.nodes[i],key:e,from:r,to:t,via:n,...s!=null&&s!==t?{typed:s}:{}}),vo({type:"set",node:i}),D.status[i]="untested",D.measured[i]=null,Dn.play("click"),xr(i),Gl(),So(),wo();let o=n==="typed"?`#t-${e}`:n==="slider"?`#v-${e}`:null;o&&we(o)?.focus()}function qi(i,{keepCamera:e=!1}={}){if(i==null||i>=D.level.nodes.length)return;let t=D.sim?.preview!=null;D.selected=i,!D.running&&(t||Nf()!=null)&&xr(),ut.log("select",{level:D.levelId,node:i,machine:D.level.nodes[i]}),vo({type:"select",node:i}),Gl(),So(),wo(),!D.running&&!e&&Ye?.focusNode(i),we("#coach").hidden=!0}function Wl(){D.selected=null,we("#panel").hidden=!0,Mo=null,D.sim?.preview!=null&&!D.running&&xr(),So(),wo(),Xl()}function Of(i){D.running||(Ln(),D.sim=bo("test",i),Ye?.updateContraption(D.sim,null),D.sim.start(),D.running={kind:"test",node:i,started:performance.now()},Dn.play("test"),Ye&&(Ye.userMoved=!1,Ye.follow=!1),Ye?.focusNode(i),bi(`Testing machine ${i+1}: ${Ft[D.level.nodes[i]].title}\u2026`),$l())}function Hh(){if(!D.running){if(Ln(),Wl(),D.sim=bo("run"),Ye?.updateContraption(D.sim,null),D.sim.start(),D.running={kind:"run",started:performance.now()},Dn.play("test"),Ye){Ye.userMoved=!1,Ye.follow=we("#cam-follow").getAttribute("aria-pressed")==="true";let i=D.sim.world.cargo;Ye.animateTo(Ye.viewFor(i.x-2.5,i.x+2.5,i.y-1.6,i.y+1.6,{azimuth:.3,polar:.25}))}bi("Here goes\u2026"),$l()}}function gr(){Ln(),xr(),bi("Reset. Ready to run."),$l()}function $l(){let i=!!D.running;we("#run").disabled=i,we("#panel #test-part")&&(we("#panel #test-part").disabled=i)}function kf(){let i=D.sim;if(i)for(let e of i.events.splice(0))if(e.type==="impact")e.tag==="ground"||e.speed>3?(Ye?.puff(e.x,e.y-.1),Dn.play("bonk")):e.speed>1.6&&Dn.play("clank");else if(e.type==="phase"){let t=zt[D.cargoId].name,n=e.node+1,s={arming:`Machine ${n}: the striped gate holds ${t} in, and the kicker flips up behind.`,kicking:`Machine ${n}: the gate drops and the kicker pushes ${t} toward the doorway!`}[e.phase]??(e.phase==="stopped"&&D.level.nodes[e.node]==="wheel"?`Machine ${n}: the crank stopped, so the striped exit door slides open.`:null);s&&bi(s)}else e.type==="arm"&&D.running?.kind==="run"?bi(`Machine ${e.node+1}: ${Ft[D.level.nodes[e.node]].title}`):e.type==="fail"?(Dn.play("fail"),D.cargoId==="chicken"&&setTimeout(()=>Dn.play("cluck"),250)):e.type==="success"?(Dn.play(D.running?.kind==="run"?"fanfare":"success"),D.cargoId==="llama"&&setTimeout(()=>Dn.play("hum"),300),D.running?.kind==="run"&&Ye?.confetti(i.world.cargo.x,i.world.cargo.y)):e.type==="done"&&tv(e.result)}function ev(i,e,t){let n=t?.measured;return n?n.liftCm!=null?`The carrier lifted ${et(n.liftCm,1)} cm. The doorway is ${n.targetCm} cm up.`:n.wheelTurns!=null?`The wheel turned ${it(n.wheelTurns)} turns. The exit door is at ${it(n.exitTurns)} turn.`:n.turns!=null?n.through?"The ball dropped through both holes.":`The top gear turned ${n.turns} times and the holes never lined up.`:"":""}function tv(i){let e=D.running;if(D.running=null,$l(),bi(i?.status==="success"?"":"Press Reset or Try Again to put the passenger back."),!i||!e)return;let t=Math.round((performance.now()-e.started)/100)/10;if(e.kind==="test"){let n=e.node,s=D.level.nodes[n];D.status[n]=i.status==="success"?"pass":"fail",D.measured[n]=ev(s,D.configs[n],i)||(i.status==="success"?"It worked!":i.text),ut.log("test-part",{level:D.levelId,cargo:D.cargoId,node:n,machine:s,settings:D.settings[n],result:i.status,code:i.code??null,reason:i.text??null,measured:i.measured??null,seconds:t}),vo({type:"test-part",node:n,result:i.status}),D.selected===n?Gl():qi(n),kh(i.status==="success"?{good:!0,title:"That Part Works!",text:`Machine ${n+1} passed the ${zt[D.cargoId].kind.toLowerCase()} along. ${D.measured[n]}`,buttons:[["Next Machine",()=>{Ln(),qi(Math.min(n+1,D.level.nodes.length-1))}],["Close",Ln]]}:{good:!1,title:"Not Quite!",text:`${i.text}`,sub:D.mode==="challenge"&&!D.revealed.has(n)?"Check your math, or press Show My Math for a hint.":"Look at the math box and try a different setting.",buttons:[["Try Again",()=>{Ln(),gr()}]]})}else if(i.status==="success"){D.status=D.status.map(()=>"pass"),ut.log("run",{level:D.levelId,cargo:D.cargoId,settings:D.settings,result:"success",seconds:t}),vo({type:"run",result:"success"});let n=!ut.isComplete(D.levelId,D.cargoId);ut.markComplete(D.levelId,D.cargoId),D.mode!=="free"&&ut.log("level-complete",{level:D.levelId,cargo:D.cargoId,first:n});let s=D.mode==="challenge"?pr[pr.indexOf(D.levelId)+1]:D.levelId==="tutorial"?"level1":null,r=Object.keys(zt).find(a=>!ut.isComplete(D.levelId,a)),o=[];s&&o.push([`Go To ${xo[s].subtitle}`,()=>{D.mode!=="challenge"?Eo("challenge",s):Xi(s)}]),r&&D.mode!=="free"&&o.push([`Try The ${zt[r].kind}`,()=>Vh(r)]),o.push(["Watch Again",()=>{Ln(),gr(),Hh()}],["Close",Ln]),kh({good:!0,title:D.mode==="free"?"Delivered!":`${D.level.title} Complete!`,text:`${zt[D.cargoId].title} made it through every machine to the goal!`,buttons:o}),bi("Success! \u{1F389}")}else{let n=i.nodeIndex;n!=null&&(D.status[n]="fail"),ut.log("run",{level:D.levelId,cargo:D.cargoId,settings:D.settings,result:"fail",failedAt:n,code:i.code??null,reason:i.text??null,seconds:t}),vo({type:"run",result:"fail"}),kh({good:!1,title:"Crash! Oh No!",text:n!=null?`Machine ${n+1} (${Ft[D.level.nodes[n]].title}): ${i.text}`:i.text,buttons:[[`Open Machine ${n+1}`,()=>{Ln(),gr(),qi(n)}],["Try Again",()=>{Ln(),gr()}]]}),bi("The chain reaction stopped. Fix that machine and try again.")}So(),wo()}function kh({good:i,title:e,text:t,sub:n,buttons:s}){let r=we("#result");r.className=`glass ${i?"good":"bad"}`,r.innerHTML=`<h2>${tt(e)}</h2><p>${tt(t)}</p>${n?`<p class="fine">${tt(n)}</p>`:""}<div class="buttons"></div>`;let o=r.querySelector(".buttons");s.forEach(([a,l],c)=>{let h=document.createElement("button");h.textContent=a,c===0&&(h.className="primary"),h.addEventListener("click",l),o.append(h)}),r.hidden=!1,o.querySelector("button")?.focus({preventScroll:!0})}function Ln(){we("#result").hidden=!0}function Xl(){let i=we("#coach");if(D.mode!=="learn"||D.levelId!=="tutorial"||D.selected!=null){i.hidden=!0;return}let e=Math.min(D.coachStep,Gi.length-1),t=Gi[e];i.innerHTML=`<p class="eyebrow">Tutorial \xB7 Step ${e+1} of ${Gi.length}</p><div class="coach-progress">${Gi.map((n,s)=>`<i class="${s<e?"done":s===e?"now":""}"></i>`).join("")}</div><h2>${tt(t.title)}</h2>${t.body()}${t.hint?`<p class="coach-hint">\u{1F4A1} ${tt(t.hint)}</p>`:""}
    <div class="coach-nav">${e>0?'<button id="coach-back" class="small">Back</button>':""}${t.next?'<button id="coach-next" class="primary">Next</button>':""}${t.finish?'<button id="coach-done" class="primary">Go To Challenge Level 1</button>':""}</div>`,i.hidden=!1,i.querySelector("#coach-next")?.addEventListener("click",()=>Bf()),i.querySelector("#coach-back")?.addEventListener("click",()=>{D.coachStep=Math.max(0,e-1),vt.coachStep=D.coachStep,Wi(),Xl()}),i.querySelector("#coach-done")?.addEventListener("click",()=>Eo("challenge","level1"))}function Bf(){D.coachStep=Math.min(Gi.length-1,D.coachStep+1),vt.coachStep=D.coachStep,Wi(),ut.log("tutorial-step",{level:"tutorial",step:D.coachStep,title:Gi[D.coachStep].title}),Xl()}function vo(i){if(D.mode!=="learn"||D.levelId!=="tutorial")return;Gi[D.coachStep]?.wait?.(i)&&Bf()}function Eo(i,e){D.mode=i,ut.log("mode",{mode:i}),D.variant=0,Xi(i==="learn"?"tutorial":i==="challenge"?pr.includes(e)?e:pr.find(t=>!ut.anyComplete(t))??"level1":e?.startsWith("free-")&&Ft[e.slice(5)]?e:"free-seesaw"),i==="challenge"&&!e&&Vl(),i==="free"&&!e&&Vl()}function Vh(i){D.running||(ut.log("cargo",{level:D.levelId,cargo:i}),Dn.play(zt[i].sound),Xi(D.levelId,{cargoId:i,keepCamera:!0}),Gh(`${zt[i].title} weighs ${zt[i].weight} N. The numbers changed: redo your math!`))}function Vl(){let i=we("#level-dialog"),e=we("#level-cards"),t=n=>Object.keys(zt).map(s=>`<span title="${tt(zt[s].kind)}${ut.isComplete(n,s)?" complete":""}" style="opacity:${ut.isComplete(n,s)?1:.25}">${{ball:"\u{1F3D3}",chicken:"\u{1F414}",llama:"\u{1F999}"}[s]}</span>`).join(" ");if(D.mode==="free"){we("#level-dialog-eyebrow").textContent="Free Play",we("#level-dialog-title").textContent="Choose A Machine To Explore";let n="";for(let s of["lever","pulley","gear"])n+=`<h3 class="card-group">${Ch[s].title}s</h3>`,n+=uf.filter(r=>Ft[r].family===s).map(r=>`<button class="card fam-${s}" data-level="free-${r}"><strong>${tt(Ft[r].title)}</strong><span>${tt(Ft[r].subtitle)}</span><span>${tt(Ft[r].blurb)}</span></button>`).join("");e.innerHTML=n}else we("#level-dialog-eyebrow").textContent="Challenge",we("#level-dialog-title").textContent="Choose A Level",e.innerHTML=pr.map(n=>{let s=xo[n];return`<button class="card" data-level="${n}"><span class="eyebrow">${tt(s.subtitle)} \xB7 ${s.nodes.length} machines</span><strong>${tt(s.title)}</strong><span>${tt(s.blurb)}</span><span class="badges">${t(n)}</span></button>`}).join("");e.querySelectorAll("[data-level]").forEach(n=>n.addEventListener("click",()=>{i.close(),Xi(n.dataset.level)})),i.showModal()}function zf(i=null){ut.log("reference",{term:i});let e=we("#reference-dialog");we("#ref-search").value="",Dh(we("#ref-body"),"",i),e.open||e.showModal()}var If=null;function Gh(i){let e=we("#toast");e.textContent=i,e.classList.add("show"),clearTimeout(If),If=setTimeout(()=>e.classList.remove("show"),3600)}function bi(i){we("#status").textContent=i}function nv(){we("#session-id").textContent=ut.id}async function iv(){let{text:i,filename:e}=await ut.exportFile($i?{fullId:$i.fullId,version:$i.version}:{fullId:"development"}),t=URL.createObjectURL(new Blob([i],{type:"application/octet-stream"})),n=document.createElement("a");n.href=t,n.download=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3),Gh(`Saved ${e}. Turn it in on Google Classroom.`)}function sv(){Ss(".modes button").forEach(i=>i.addEventListener("click",()=>{!D.running&&i.dataset.mode!==D.mode?Eo(i.dataset.mode):i.dataset.mode===D.mode&&D.mode!=="learn"&&Vl()})),Ss(".cargo-pick button").forEach(i=>i.addEventListener("click",()=>{i.dataset.cargo!==D.cargoId&&Vh(i.dataset.cargo)})),we("#chips").addEventListener("click",i=>{let e=i.target.closest("[data-node]");e&&qi(Number(e.dataset.node))}),we("#change-level").addEventListener("click",()=>{D.mode==="learn"?(D.coachStep=0,vt.coachStep=0,Wi(),Xi("tutorial")):Vl()}),we("#run").addEventListener("click",Hh),we("#reset").addEventListener("click",gr),Ss(".speed button").forEach(i=>i.addEventListener("click",()=>{D.speed=Number(i.dataset.speed),Ss(".speed button").forEach(e=>e.setAttribute("aria-pressed",String(e===i)))})),we("#cam-home").addEventListener("click",()=>{Ye&&(Ye.userMoved=!0,Ye.homeView())}),we("#cam-side").addEventListener("click",()=>{Ye&&(Ye.userMoved=!0,Ye.sideView())}),we("#cam-in").addEventListener("click",()=>Ye?.zoom(.75)),we("#cam-out").addEventListener("click",()=>Ye?.zoom(1.33)),we("#cam-follow").addEventListener("click",i=>{let e=i.currentTarget.getAttribute("aria-pressed")!=="true";i.currentTarget.setAttribute("aria-pressed",String(e)),Ye&&(Ye.follow=e&&!!D.running,Ye.userMoved=!1)}),we("#open-reference").addEventListener("click",()=>zf()),we("#ref-search").addEventListener("input",i=>Dh(we("#ref-body"),i.target.value)),we("#open-help").addEventListener("click",()=>we("#help-dialog").showModal()),we("#fullscreen").addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}),Ss("dialog .dialog-close").forEach(i=>i.addEventListener("click",()=>i.closest("dialog").close())),we("#download-log").addEventListener("click",iv),we("#start-form").addEventListener("submit",()=>{vt.introSeen=!0,Wi(),ut.log("intro-closed")}),we("#reduced").checked=!!vt.reduced,document.body.classList.toggle("reduced",!!vt.reduced),we("#reduced").addEventListener("change",i=>{vt.reduced=i.target.checked,Wi(),document.body.classList.toggle("reduced",vt.reduced)}),we("#mute").checked=!!vt.muted,Dn.muted=!!vt.muted,we("#mute").addEventListener("change",i=>{vt.muted=i.target.checked,Dn.muted=vt.muted,Wi()}),we("#build-details").addEventListener("click",()=>{we("#build-info").textContent=$i?Object.entries($i).map(([i,e])=>`${i}: ${e}`).join(`
`):"Development copy (not a numbered build).",we("#build-dialog").showModal()}),document.addEventListener("keydown",i=>{i.target.closest?.("input, dialog")||i.key==="Escape"&&D.selected!=null&&Wl()}),document.addEventListener("visibilitychange",()=>{ut.log("visibility",{hidden:document.hidden}),ut.save()}),window.addEventListener("pagehide",()=>ut.save()),setInterval(()=>{ut.dirty&&ut.save()},5e3)}function Hf(){if(!Ye)return;let i=we("#panel").hidden?we("#coach").hidden?null:we("#coach"):we("#panel"),e=we("#levelbar").getBoundingClientRect().bottom+14,t=window.innerHeight-we("#actionbar").getBoundingClientRect().top+6,n=!!i&&window.innerWidth>860;document.body.classList.toggle("with-side",n),Ye.setInsets({left:n?i.getBoundingClientRect().right+10:0,top:e,bottom:t})}var Lf=performance.now();function Vf(i){let e=Math.min(.1,(i-Lf)/1e3);Lf=i,Yy(),!D.running&&D.sim?.preview!=null&&D.sim.previewStep(e),D.running&&D.sim&&(D.sim.advance(e*D.speed),kf()),Ye&&(Hf(),Ye.frameSim(e),D.running||(Ye.follow=!1),Ye.render(e),Ky()),Mo&&!we("#panel").hidden&&Mo.update(i/1e3,!!vt.reduced),requestAnimationFrame(Vf)}window.__app={loadLevel:Xi,setMode:Eo,selectNode:qi,setVar:yo,testPart:Of,runAll:Hh,resetRun:gr,switchCargo:Vh,state:D,session:ut};window.__advance=i=>{for(let e=0;e<i&&D.running;e+=.05)D.sim.advance(.05),kf();return D.sim?.result??null};sv();nv();$i&&console.info(`THE GREAT CONTRAPTION ${$i.fullId}`);Eo(D.mode,D.mode==="learn"?"tutorial":D.levelId);vt.introSeen||we("#start-dialog").showModal();requestAnimationFrame(Vf);

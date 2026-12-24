/*!
 * three.js r188 (bundled) - https://threejs.org
 * The MIT License
 * 
 * Copyright © 2010-2026 three.js authors
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
(()=>{var im="188";var sm=0,Zu=1,rm=2;var qo=1,am=2,Ya=3,Za=0,Kn=1,Ln=2,Ps=0,Yo=1,Ut=2,Ju=3,$u=4,om=5;var Ja=100,lm=101,cm=102,hm=103,um=104,dm=200,fm=201,pm=202,mm=203,gm=204,vm=205,_m=206,xm=207,ym=208,Mm=209,Sm=210,bm=211,wm=212,Tm=213,Am=214,Em=0,Cm=1,Rm=2,Ku=3,Pm=4,Im=5,Lm=6,Dm=7,Nm=0,Um=1,Fm=2,ss=0,Zo=1,Jo=2,$o=3,Ko=4,Qo=5,jo=6,Vr=7;var Xr=301,sr=302,el=303,tl=304,Om=1000,Xc=1001,Bm=1002,_i=1003,qc=1004;var Qu=1005;var On=1006,zm=1007;var rr=1008;var zi=1009,km=1010,Gm=1011,nl=1012,ju=1013,ar=1014,rs=1015,An=1016,ed=1017,td=1018,qr=1020,Hm=35902,Wm=35899,Vm=1021,Xm=1022,Is=1023,Yr=1026,Ls=1027,qm=1028,nd=1029,Zr=1030,id=1031;var sd=1033,Yc=33776,Zc=33777,Jc=33778,$c=33779,rd=35840,ad=35841,od=35842,ld=35843,cd=36196,hd=37492,ud=37496,dd=37488,fd=37489,Kc=37490,pd=37491,md=37808,gd=37809,vd=37810,_d=37811,xd=37812,yd=37813,Md=37814,Sd=37815,bd=37816,wd=37817,Td=37818,Ad=37819,Ed=37820,Cd=37821,Rd=36492,Pd=36494,Id=36495,Ld=36283,Dd=36284,Qc=36285,Nd=36286;var Ud=0,Ym=1,Jr="",il="srgb",Fd="srgb-linear",Od="linear",on="srgb";var Zm=512,Jm=513,$m=514,Bd=515,Km=516,Qm=517,zd=518,kd=519;var Ds=35048;var Gd="300 es",Hd=2000;function B0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var z0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")z0.Float16Array=Float16Array;function k0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ho(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function jm(){let e=Ho("canvas");return e.style.display="block",e}var mp={},Xa=null;function Wd(...e){let t="THREE."+e.shift();if(Xa)Xa("log",t,...e);else console.log(t,...e)}function eg(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function xt(...e){e=eg(e);let t="THREE."+e.shift();if(Xa)Xa("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function _t(...e){e=eg(e);let t="THREE."+e.shift();if(Xa)Xa("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function bi(...e){let t=e.join(" ");if(t in mp)return;mp[t]=!0,xt(...e)}function tg(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var ng={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ns{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,kc=180/Math.PI;function $a(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[e&255]+Jn[e>>8&255]+Jn[e>>16&255]+Jn[e>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[n&63|128]+Jn[n>>8&255]+"-"+Jn[n>>16&255]+Jn[n>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function Nt(e,t,n){return Math.max(t,Math.min(n,e))}function G0(e,t){return(e%t+t)%t}function mu(e,t,n){return(1-n)*e+n*t}function jc(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Vd(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function H0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Vd(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function W0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Vd(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class ge{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Us{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],p=s[r+0],u=s[r+1],m=s[r+2],g=s[r+3];if(d!==g||o!==p||l!==u||c!==m){let y=o*p+l*u+c*m+d*g;if(y<0)p=-p,u=-u,m=-m,g=-g,y=-y;let v=1-a;if(y<0.9995){let f=Math.acos(y),E=Math.sin(f);v=Math.sin(v*f)/E,a=Math.sin(a*f)/E,o=o*v+p*a,l=l*v+u*a,c=c*v+m*a,d=d*v+g*a}else{o=o*v+p*a,l=l*v+u*a,c=c*v+m*a,d=d*v+g*a;let f=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=f,l*=f,c*=f,d*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],d=s[r],p=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+c*d+o*u-l*p,e[t+1]=o*m+c*p+l*d-a*u,e[t+2]=l*m+c*u+a*p-o*d,e[t+3]=c*m-a*d-o*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),d=a(s/2),p=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=p*c*d+l*u*m,this._y=l*u*d-p*c*m,this._z=l*c*m+p*u*d,this._w=l*c*d-p*u*m;break;case"YXZ":this._x=p*c*d+l*u*m,this._y=l*u*d-p*c*m,this._z=l*c*m-p*u*d,this._w=l*c*d+p*u*m;break;case"ZXY":this._x=p*c*d-l*u*m,this._y=l*u*d+p*c*m,this._z=l*c*m+p*u*d,this._w=l*c*d-p*u*m;break;case"ZYX":this._x=p*c*d-l*u*m,this._y=l*u*d+p*c*m,this._z=l*c*m-p*u*d,this._w=l*c*d+p*u*m;break;case"YZX":this._x=p*c*d+l*u*m,this._y=l*u*d+p*c*m,this._z=l*c*m-p*u*d,this._w=l*c*d-p*u*m;break;case"XZY":this._x=p*c*d-l*u*m,this._y=l*u*d-p*c*m,this._z=l*c*m+p*u*d,this._w=l*c*d+p*u*m;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10],p=n+a+d;if(p>0){let u=0.5/Math.sqrt(p+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+o*l+r*d-a*c,this.y=n+o*c+a*l-s*d,this.z=i+o*d+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gu.copy(this).projectOnVector(e),this.sub(gu)}reflect(e){return this.sub(gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var gu=new N,gp=new Us;class At{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],d=n[7],p=n[2],u=n[5],m=n[8],g=i[0],y=i[3],v=i[6],f=i[1],E=i[4],A=i[7],w=i[2],R=i[5],P=i[8];return s[0]=r*g+a*f+o*w,s[3]=r*y+a*E+o*R,s[6]=r*v+a*A+o*P,s[1]=l*g+c*f+d*w,s[4]=l*y+c*E+d*R,s[7]=l*v+c*A+d*P,s[2]=p*g+u*f+m*w,s[5]=p*y+u*E+m*R,s[8]=p*v+u*A+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=c*r-a*l,p=a*o-c*s,u=l*s-r*o,m=t*d+n*p+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=d*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*r)*g,e[3]=p*g,e[4]=(c*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=u*g,e[7]=(n*o-l*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vu.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var vu=new At,vp=new At().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),_p=new At().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function V0(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Va(s.r),s.g=Va(s.g),s.b=Va(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:vp,fromXYZ:_p,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:vp,fromXYZ:_p,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var zt=V0();function Cs(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Va(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Pa;class Xd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Pa===void 0)Pa=Ho("canvas");Pa.width=e.width,Pa.height=e.height;let i=Pa.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Cs(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Cs(t[n]/255)*255);else t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var X0=0;class sl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=$a(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(_u(i[r].image));else s.push(_u(i[r]))}else s=_u(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function _u(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Xd.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return xt("Texture: Unable to serialize Texture."),{}}var q0=0,xu=new N;class Un extends Ns{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Un.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=$a(),this.name="",this.source=new sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=300;Un.DEFAULT_ANISOTROPY=1;class an{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],d=o[8],p=o[1],u=o[5],m=o[9],g=o[2],y=o[6],v=o[10];if(Math.abs(c-p)<0.01&&Math.abs(d-g)<0.01&&Math.abs(m-y)<0.01){if(Math.abs(c+p)<0.1&&Math.abs(d+g)<0.1&&Math.abs(m+y)<0.1&&Math.abs(l+u+v-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,A=(u+1)/2,w=(v+1)/2,R=(c+p)/4,P=(d+g)/4,_=(m+y)/4;if(E>A&&E>w)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=R/n,s=P/n;else if(A>w)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=R/i,s=_/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=P/s,i=_/s;return this.set(n,i,s,t),this}let f=Math.sqrt((y-m)*(y-m)+(d-g)*(d-g)+(p-c)*(p-c));if(Math.abs(f)<0.001)f=1;return this.x=(y-m)/f,this.y=(d-g)/f,this.z=(p-c)/f,this.w=Math.acos((l+u+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qd extends Ns{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Un({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new sl(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends qd{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class eh extends Un{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends Un{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Gt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,d,p,u,m,g,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,d,p,u,m,g,y)}set(e,t,n,i,s,r,a,o,l,c,d,p,u,m,g,y){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=r,v[9]=a,v[13]=o,v[2]=l,v[6]=c,v[10]=d,v[14]=p,v[3]=u,v[7]=m,v[11]=g,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ia.setFromMatrixColumn(e,0).length(),s=1/Ia.setFromMatrixColumn(e,1).length(),r=1/Ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=r*c,u=r*d,m=a*c,g=a*d;t[0]=o*c,t[4]=-o*d,t[8]=l,t[1]=u+m*l,t[5]=p-g*l,t[9]=-a*o,t[2]=g-p*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let p=o*c,u=o*d,m=l*c,g=l*d;t[0]=p+g*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*d,t[5]=r*c,t[9]=-a,t[2]=u*a-m,t[6]=g+p*a,t[10]=r*o}else if(e.order==="ZXY"){let p=o*c,u=o*d,m=l*c,g=l*d;t[0]=p-g*a,t[4]=-r*d,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*c,t[9]=g-p*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let p=r*c,u=r*d,m=a*c,g=a*d;t[0]=o*c,t[4]=m*l-u,t[8]=p*l+g,t[1]=o*d,t[5]=g*l+p,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let p=r*o,u=r*l,m=a*o,g=a*l;t[0]=o*c,t[4]=g-p*d,t[8]=m*d+u,t[1]=d,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*d+m,t[10]=p-g*d}else if(e.order==="XZY"){let p=r*o,u=r*l,m=a*o,g=a*l;t[0]=o*c,t[4]=-d,t[8]=l*c,t[1]=p*d+g,t[5]=r*c,t[9]=u*d-m,t[2]=m*d-u,t[6]=a*c,t[10]=g*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,Z0)}lookAt(e,t,n){let i=this.elements;if(gi.subVectors(e,t),gi.lengthSq()===0)gi.z=1;if(gi.normalize(),er.crossVectors(n,gi),er.lengthSq()===0){if(Math.abs(n.z)===1)gi.x+=0.0001;else gi.z+=0.0001;gi.normalize(),er.crossVectors(n,gi)}return er.normalize(),sc.crossVectors(gi,er),i[0]=er.x,i[4]=sc.x,i[8]=gi.x,i[1]=er.y,i[5]=sc.y,i[9]=gi.y,i[2]=er.z,i[6]=sc.z,i[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],d=n[5],p=n[9],u=n[13],m=n[2],g=n[6],y=n[10],v=n[14],f=n[3],E=n[7],A=n[11],w=n[15],R=i[0],P=i[4],_=i[8],S=i[12],L=i[1],G=i[5],F=i[9],q=i[13],H=i[2],k=i[6],J=i[10],ae=i[14],z=i[3],fe=i[7],Z=i[11],oe=i[15];return s[0]=r*R+a*L+o*H+l*z,s[4]=r*P+a*G+o*k+l*fe,s[8]=r*_+a*F+o*J+l*Z,s[12]=r*S+a*q+o*ae+l*oe,s[1]=c*R+d*L+p*H+u*z,s[5]=c*P+d*G+p*k+u*fe,s[9]=c*_+d*F+p*J+u*Z,s[13]=c*S+d*q+p*ae+u*oe,s[2]=m*R+g*L+y*H+v*z,s[6]=m*P+g*G+y*k+v*fe,s[10]=m*_+g*F+y*J+v*Z,s[14]=m*S+g*q+y*ae+v*oe,s[3]=f*R+E*L+A*H+w*z,s[7]=f*P+E*G+A*k+w*fe,s[11]=f*_+E*F+A*J+w*Z,s[15]=f*S+E*q+A*ae+w*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],d=e[6],p=e[10],u=e[14],m=e[3],g=e[7],y=e[11],v=e[15],f=o*u-l*p,E=a*u-l*d,A=a*p-o*d,w=r*u-l*c,R=r*p-o*c,P=r*d-a*c;return t*(g*f-y*E+v*A)-n*(m*f-y*w+v*R)+i*(m*E-g*w+v*P)-s*(m*A-g*R+y*P)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=e[9],p=e[10],u=e[11],m=e[12],g=e[13],y=e[14],v=e[15],f=t*a-n*r,E=t*o-i*r,A=t*l-s*r,w=n*o-i*a,R=n*l-s*a,P=i*l-s*o,_=c*g-d*m,S=c*y-p*m,L=c*v-u*m,G=d*y-p*g,F=d*v-u*g,q=p*v-u*y,H=f*q-E*F+A*G+w*L-R*S+P*_;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/H;return e[0]=(a*q-o*F+l*G)*k,e[1]=(i*F-n*q-s*G)*k,e[2]=(g*P-y*R+v*w)*k,e[3]=(p*R-d*P-u*w)*k,e[4]=(o*L-r*q-l*S)*k,e[5]=(t*q-i*L+s*S)*k,e[6]=(y*A-m*P-v*E)*k,e[7]=(c*P-p*A+u*E)*k,e[8]=(r*F-a*L+l*_)*k,e[9]=(n*L-t*F-s*_)*k,e[10]=(m*R-g*A+v*f)*k,e[11]=(d*A-c*R-u*f)*k,e[12]=(a*S-r*G-o*_)*k,e[13]=(t*G-n*S+i*_)*k,e[14]=(g*E-m*w-y*f)*k,e[15]=(c*w-d*E+p*f)*k,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,d=a+a,p=s*l,u=s*c,m=s*d,g=r*c,y=r*d,v=a*d,f=o*l,E=o*c,A=o*d,{x:w,y:R,z:P}=n;return i[0]=(1-(g+v))*w,i[1]=(u+A)*w,i[2]=(m-E)*w,i[3]=0,i[4]=(u-A)*R,i[5]=(1-(p+v))*R,i[6]=(y+f)*R,i[7]=0,i[8]=(m+E)*P,i[9]=(y-f)*P,i[10]=(1-(p+g))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ia.set(i[0],i[1],i[2]).length(),a=Ia.set(i[4],i[5],i[6]).length(),o=Ia.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Ui.copy(this);let l=1/r,c=1/a,d=1/o;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=c,Ui.elements[5]*=c,Ui.elements[6]*=c,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,t.setFromRotationMatrix(Ui),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),d=2*s/(n-i),p=(t+e)/(t-e),u=(n+i)/(n-i),m,g;if(o)m=s/(r-s),g=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),d=2/(n-i),p=-(t+e)/(t-e),u=-(n+i)/(n-i),m,g;if(o)m=1/(r-s),g=r/(r-s);else if(a===2000)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ia=new N,Ui=new Gt,Y0=new N(0,0,0),Z0=new N(1,1,1),er=new N,sc=new N,gi=new N,xp=new Gt,yp=new Us;class Rs{constructor(e=0,t=0,n=0,i=Rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],d=i[2],p=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(p,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Nt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Nt(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Nt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(p,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Nt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Nt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(p,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yp.setFromEuler(this),this.setFromQuaternion(yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rs.DEFAULT_ORDER="XYZ";class rl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var J0=0,Mp=new N,La=new Us,bs=new Gt,rc=new N,Lo=new N,$0=new N,K0=new Us,Sp=new N(1,0,0),bp=new N(0,1,0),wp=new N(0,0,1),Tp={type:"added"},Q0={type:"removed"},Da={type:"childadded",child:null},yu={type:"childremoved",child:null},Mu=!0,Su=!0;class Fn extends Ns{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=$a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fn.DEFAULT_UP.clone();let e=new N,t=new Rs,n=new Us,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new At}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Mu,this.matrixWorldAutoUpdate=Su,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.multiply(La),this}rotateOnWorldAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.premultiply(La),this}rotateX(e){return this.rotateOnAxis(Sp,e)}rotateY(e){return this.rotateOnAxis(bp,e)}rotateZ(e){return this.rotateOnAxis(wp,e)}translateOnAxis(e,t){return Mp.copy(e).applyQuaternion(this.quaternion),this.position.add(Mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sp,e)}translateY(e){return this.translateOnAxis(bp,e)}translateZ(e){return this.translateOnAxis(wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)rc.copy(e);else rc.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)bs.lookAt(Lo,rc,this.up);else bs.lookAt(rc,Lo,this.up);if(this.quaternion.setFromRotationMatrix(bs),i)bs.extractRotation(i.matrixWorld),La.setFromRotationMatrix(bs),this.quaternion.premultiply(La.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return _t("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tp),Da.child=e,this.dispatchEvent(Da),Da.child=null;else _t("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q0),yu.child=e,this.dispatchEvent(yu),yu.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld);return e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tp),Da.child=e,this.dispatchEvent(Da),Da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let d=o[l];s(e.shapes,d)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),d=r(e.shapes),p=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(p.length>0)n.skeletons=p;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su=e}}Fn.DEFAULT_UP=new N(0,1,0);class Xn extends Fn{constructor(){super();this.isGroup=!0,this.type="Group"}}var j0={type:"move"};class al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let y=t.getJointPose(g,n),v=this._getHandJoint(l,g);if(y!==null)v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius;v.visible=y!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=c.position.distanceTo(d.position),u=0.02,m=0.005;if(l.inputState.pinching&&p>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&p<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(j0)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function bu(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=zt.workingColorSpace){if(e=G0(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=bu(r,s,e+0.3333333333333333),this.g=bu(r,s,e),this.b=bu(r,s,e-0.3333333333333333)}return zt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)xt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ig[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else xt("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return zt.workingToColorSpace($n.copy(this),e),Math.round(Nt($n.r*255,0,255))*65536+Math.round(Nt($n.g*255,0,255))*256+Math.round(Nt($n.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace($n.copy(this),t);let{r:n,g:i,b:s}=$n,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=c<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e="srgb"){zt.workingToColorSpace($n.copy(this),e);let{r:t,g:n,b:i}=$n;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Fi),e.getHSL(Or),Fi.s===0)Fi.h=Or.h;if(Or.s===0)Or.h=Fi.h;let n=mu(Fi.h,Or.h,t),i=mu(Fi.s,Or.s,t),s=mu(Fi.l,Or.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var $n=new it;it.NAMES=ig;class or extends Fn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Oi=new N,ws=new N,wu=new N,Ts=new N,Na=new N,Ua=new N,Ap=new N,Tu=new N,Au=new N,Eu=new N,Cu=new an,Ru=new an,Pu=new an;class ts{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Oi.subVectors(e,t),i.cross(Oi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Oi.subVectors(i,t),ws.subVectors(n,t),wu.subVectors(e,t);let r=Oi.dot(Oi),a=Oi.dot(ws),o=Oi.dot(wu),l=ws.dot(ws),c=ws.dot(wu),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let p=1/d,u=(l*o-a*c)*p,m=(r*c-a*o)*p;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ts)===null)return!1;return Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Ts)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ts.x),o.addScaledVector(r,Ts.y),o.addScaledVector(a,Ts.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Cu.setScalar(0),Ru.setScalar(0),Pu.setScalar(0),Cu.fromBufferAttribute(e,t),Ru.fromBufferAttribute(e,n),Pu.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Cu,s.x),r.addScaledVector(Ru,s.y),r.addScaledVector(Pu,s.z),r}static isFrontFacing(e,t,n,i){return Oi.subVectors(n,t),ws.subVectors(e,t),Oi.cross(ws).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Oi.cross(ws).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ts.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ts.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ts.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ts.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ts.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Na.subVectors(i,n),Ua.subVectors(s,n),Tu.subVectors(e,n);let o=Na.dot(Tu),l=Ua.dot(Tu);if(o<=0&&l<=0)return t.copy(n);Au.subVectors(e,i);let c=Na.dot(Au),d=Ua.dot(Au);if(c>=0&&d<=c)return t.copy(i);let p=o*d-c*l;if(p<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Na,r);Eu.subVectors(e,s);let u=Na.dot(Eu),m=Ua.dot(Eu);if(m>=0&&u<=m)return t.copy(s);let g=u*l-o*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ua,a);let y=c*m-u*d;if(y<=0&&d-c>=0&&u-m>=0)return Ap.subVectors(s,i),a=(d-c)/(d-c+(u-m)),t.copy(i).addScaledVector(Ap,a);let v=1/(y+g+p);return r=g*v,a=p*v,t.copy(n).addScaledVector(Na,r).addScaledVector(Ua,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fs{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bi.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Bi);else Bi.fromBufferAttribute(s,r);Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ac.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ac.copy(n.boundingBox)}ac.applyMatrix4(e.matrixWorld),this.union(ac)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Do),oc.subVectors(this.max,Do),Fa.subVectors(e.a,Do),Oa.subVectors(e.b,Do),Ba.subVectors(e.c,Do),!Iu(ev,Fa,Oa,Ba,oc))return!1;tr.subVectors(Oa,Fa),nr.subVectors(Ba,Oa),Br.subVectors(Fa,Ba);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Br.z,Br.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Br.z,0,-Br.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Br.y,Br.x,0];if(!Iu(t,Fa,Oa,Ba,oc))return!1;return lc.crossVectors(tr,nr),t=[lc.x,lc.y,lc.z],Iu(t,Fa,Oa,Ba,oc)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Bi).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var As=[new N,new N,new N,new N,new N,new N,new N,new N],Bi=new N,ac=new Fs,Fa=new N,Oa=new N,Ba=new N,tr=new N,nr=new N,Br=new N,Do=new N,oc=new N,lc=new N,zr=new N,ev=[1,0,0,0,1,0,0,0,1];function Iu(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){zr.fromArray(e,r);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),l=t.dot(zr),c=n.dot(zr),d=i.dot(zr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var In=new N,cc=new ge,tv=0;class is extends Ns{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Vd(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):H0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):W0(e,this.array)}}class th extends is{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nh extends is{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends is{constructor(e,t,n){super(new Float32Array(e),t,n)}}var nv=new Fs,No=new N,Lu=new N;class Os{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else nv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(No,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Lu)),this.expandByPoint(No.copy(e.center).sub(Lu));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var iv=0,Si=new Gt,Du=new Fn,za=new N,vi=new Fs,Uo=new Fs,Qi=new N,hc=new N,uc=new N;class Jt extends Ns{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=$a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((B0(e))?nh:th)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new At().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return Du.lookAt(e),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Fs;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(vi.setFromBufferAttribute(s),this.morphTargetsRelative)hc.addVectors(this.boundingBox.min,vi.min),uc.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(hc),this.boundingBox.expandByPoint(uc);else this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Os;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Uo.setFromBufferAttribute(a),this.morphTargetsRelative)hc.addVectors(vi.min,Uo.min),uc.addVectors(vi.max,Uo.max),vi.expandByPoint(hc),vi.expandByPoint(uc);else vi.expandByPoint(Uo.min),vi.expandByPoint(Uo.max)}vi.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Qi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Qi));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Qi.fromBufferAttribute(a,l),o)za.fromBufferAttribute(e,l),Qi.add(za);i=Math.max(i,n.distanceToSquared(Qi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new is(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new N,o[S]=new N;let c=new N,d=new N,p=new N,u=new ge,m=new ge,g=new ge,y=new N,v=new N;function f(S,L,G){l[S]=l[L]=l[G]=1,c.fromBufferAttribute(n,S),d.fromBufferAttribute(n,L),p.fromBufferAttribute(n,G),u.fromBufferAttribute(s,S),m.fromBufferAttribute(s,L),g.fromBufferAttribute(s,G),d.sub(c),p.sub(c),m.sub(u),g.sub(u);let F=1/(m.x*g.y-g.x*m.y);if(!isFinite(F))return;y.copy(d).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(F),v.copy(p).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(F),a[S].add(y),a[L].add(y),a[G].add(y),o[S].add(v),o[L].add(v),o[G].add(v)}let E=this.groups;if(E.length===0)E=[{start:0,count:e.count}];for(let S=0,L=E.length;S<L;++S){let G=E[S],{start:F,count:q}=G;for(let H=F,k=Math.min(e.count,F+q);H<k;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let A=new N,w=new N,R=new N,P=new N;function _(S){R.fromBufferAttribute(i,S),P.copy(R);let L=a[S];if(A.copy(L),A.sub(R.multiplyScalar(R.dot(L))).normalize(),A.lengthSq()===0){if(Math.abs(P.x)<0.9)A.set(1,0,0);else A.set(0,1,0);A.crossVectors(P,A).normalize()}w.crossVectors(P,L);let F=w.dot(o[S])<0?-1:1;r.setXYZW(S,A.x,A.y,A.z,F)}for(let S=0,L=n.count;S<L;++S)if(l[S])_(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new is(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new N,s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,d=new N;if(e)for(let p=0,u=e.count;p<u;p+=3){let m=e.getX(p+0),g=e.getX(p+1),y=e.getX(p+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let p=0,u=t.count;p<u;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qi.fromBufferAttribute(e,t),Qi.normalize(),e.setXYZ(t,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:d}=a,p=new l.constructor(o.length*c),u=0,m=0;for(let g=0,y=o.length;g<y;g++){if(a.isInterleavedBufferAttribute)u=o[g]*a.data.stride+a.offset;else u=o[g]*c;for(let v=0;v<c;v++)p[m++]=l[u++]}return new is(p,c,d)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Jt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,d=l.length;c<d;c++){let p=l[c],u=e(p,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let d=0,p=l.length;d<p;d++){let u=l[d];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],d=s[l];for(let p=0,u=d.length;p<u;p++)c.push(d[p].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Nu=new N,sv=new N,rv=new At;class es{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Nu.subVectors(n,t).cross(sv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Nu),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rv.getNormalMatrix(e),i=this.coplanarPoint(Nu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var av=0;class Bs extends Ns{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=$a(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new it().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new es().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ge().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Es=new N,Uu=new N,dc=new N,fc=new N;class Ka{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Es.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Uu.copy(e).add(t).multiplyScalar(0.5),dc.copy(t).sub(e).normalize(),fc.copy(this.origin).sub(Uu);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(dc),a=fc.dot(this.direction),o=-fc.dot(dc),l=fc.lengthSq(),c=Math.abs(1-r*r),d,p,u,m;if(c>0)if(d=r*o-a,p=r*a-o,m=s*c,d>=0)if(p>=-m)if(p<=m){let g=1/c;d*=g,p*=g,u=d*(d+r*p+2*a)+p*(r*d+p+2*o)+l}else p=s,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*o)+l;else p=-s,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*o)+l;else if(p<=-m)d=Math.max(0,-(-r*s+a)),p=d>0?-s:Math.min(Math.max(-s,-o),s),u=-d*d+p*(p+2*o)+l;else if(p<=m)d=0,p=Math.min(Math.max(-s,-o),s),u=p*(p+2*o)+l;else d=Math.max(0,-(r*s+a)),p=d>0?s:Math.min(Math.max(-s,-o),s),u=-d*d+p*(p+2*o)+l;else p=r>0?-s:s,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(Uu).addScaledVector(dc,p);return u}intersectSphere(e,t){if(e.radius<0)return null;Es.subVectors(e.center,this.origin);let n=Es.dot(this.direction),i=Es.dot(Es)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;if(l>=0)n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l;else n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l;if(c>=0)s=(e.min.y-p.y)*c,r=(e.max.y-p.y)*c;else s=(e.max.y-p.y)*c,r=(e.min.y-p.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(e.min.z-p.z)*d,o=(e.max.z-p.z)*d;else a=(e.max.z-p.z)*d,o=(e.min.z-p.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,d=e.x-r.x,p=e.y-r.y,u=e.z-r.z,m=t.x-r.x,g=t.y-r.y,y=t.z-r.z,v=n.x-r.x,f=n.y-r.y,E=n.z-r.z,A=Math.abs(o),w=Math.abs(l),R=Math.abs(c),P,_,S,L,G,F,q,H,k,J,ae,z;if(A>=w&&A>=R)if(S=o,F=d,k=m,z=v,o>=0)P=l,_=c,L=p,G=u,q=g,H=y,J=f,ae=E;else P=c,_=l,L=u,G=p,q=y,H=g,J=E,ae=f;else if(w>=R)if(S=l,F=p,k=g,z=f,l>=0)P=c,_=o,L=u,G=d,q=y,H=m,J=E,ae=v;else P=o,_=c,L=d,G=u,q=m,H=y,J=v,ae=E;else if(S=c,F=u,k=y,z=E,c>=0)P=o,_=l,L=d,G=p,q=m,H=g,J=v,ae=f;else P=l,_=o,L=p,G=d,q=g,H=m,J=f,ae=v;if(S===0)return null;let fe=P/S,Z=_/S,oe=1/S,Oe=L-fe*F,Ae=G-Z*F,he=q-fe*k,ye=H-Z*k,Ee=J-fe*z,Qe=ae-Z*z,ee=Ee*ye-Qe*he,j=Oe*Qe-Ae*Ee,ve=he*Ae-ye*Oe;if(i){if(ee<0||j<0||ve<0)return null}else if((ee<0||j<0||ve<0)&&(ee>0||j>0||ve>0))return null;let ne=ee+j+ve;if(ne===0)return null;let K=oe*(ee*F+j*k+ve*z);if(ne>0?K<0:K>0)return null;return this.at(K/ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht extends Bs{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Ep=new Gt,kr=new Ka,pc=new Os,Cp=new N,mc=new N,gc=new N,vc=new N,Rp=new N,Pp=new N,Ip=new N,_c=new ge,xc=new ge,yc=new ge,Fu=new an,Mc=new an,Lp=new N,Sc=new N;class We extends Fn{constructor(e=new Jt,t=new Ht){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Mc.setScalar(0);for(let l=0,c=r.length;l<c;l++){let d=o[l];if(d===0)continue;if(Fu.fromBufferAttribute(r[l],t),a)Mc.addScaledVector(Fu,d);else Mc.addScaledVector(Fu.sub(n),d)}n.add(Mc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(pc.copy(n.boundingSphere),pc.applyMatrix4(s),kr.copy(e.ray).recast(e.near),pc.containsPoint(kr.origin)===!1){if(kr.intersectSphere(pc,Cp)===null)return;if(kr.origin.distanceToSquared(Cp)>(e.far-e.near)**2)return}if(Ep.copy(s).invert(),kr.copy(e.ray).applyMatrix4(Ep),n.boundingBox!==null){if(kr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,kr)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:p,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,g=p.length;m<g;m++){let y=p[m],v=r[y.materialIndex],f=Math.max(y.start,u.start),E=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let A=f,w=E;A<w;A+=3){let R=a.getX(A),P=a.getX(A+1),_=a.getX(A+2);if(i=bc(this,v,e,n,l,c,d,R,P,_),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let y=m,v=g;y<v;y+=3){let f=a.getX(y),E=a.getX(y+1),A=a.getX(y+2);if(i=bc(this,r,e,n,l,c,d,f,E,A),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=p.length;m<g;m++){let y=p[m],v=r[y.materialIndex],f=Math.max(y.start,u.start),E=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let A=f,w=E;A<w;A+=3){let R=A,P=A+1,_=A+2;if(i=bc(this,v,e,n,l,c,d,R,P,_),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let y=m,v=g;y<v;y+=3){let f=y,E=y+1,A=y+2;if(i=bc(this,r,e,n,l,c,d,f,E,A),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function ov(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Sc.copy(o),Sc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sc);if(c<n.near||c>n.far)return null;return{distance:c,point:Sc.clone(),object:e}}function bc(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,mc),e.getVertexAttribute("position",l,gc),e.getVertexAttribute("position",c,vc);let d=ov(e,t,n,i,mc,gc,vc,Lp);if(d){let p=new N;if(ts.getBarycoord(Lp,mc,gc,vc,p),s)e.getVertexAttribute("uv",o,_c),e.getVertexAttribute("uv",l,xc),e.getVertexAttribute("uv",c,yc),d.uv=new ge().addScaledVector(_c,p.x).addScaledVector(xc,p.y).addScaledVector(yc,p.z);if(r)e.getVertexAttribute("uv1",o,_c),e.getVertexAttribute("uv1",l,xc),e.getVertexAttribute("uv1",c,yc),d.uv1=new ge().addScaledVector(_c,p.x).addScaledVector(xc,p.y).addScaledVector(yc,p.z);if(a){if(e.getVertexAttribute("normal",o,Rp),e.getVertexAttribute("normal",l,Pp),e.getVertexAttribute("normal",c,Ip),d.normal=new N().addScaledVector(Rp,p.x).addScaledVector(Pp,p.y).addScaledVector(Ip,p.z),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new N,materialIndex:0};ts.getNormal(mc,gc,vc,u.normal),d.face=u,d.barycoord=p}return d}class ih extends Un{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,d,p){super(null,r,a,o,l,c,i,s,d,p);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gc extends is{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var ka=new Gt,Dp=new Gt,wc=[],Np=new Fs,lv=new Gt,Fo=new We,Oo=new Os;class lr extends We{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lv)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Fs;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ka),Np.copy(e.boundingBox).applyMatrix4(ka),this.boundingBox.union(Np)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Os;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ka),Oo.copy(e.boundingSphere).applyMatrix4(ka),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),e.ray.intersectsSphere(Oo)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ka),Dp.multiplyMatrices(n,ka),Fo.matrixWorld=Dp,Fo.raycast(e,wc);for(let r=0,a=wc.length;r<a;r++){let o=wc[r];o.instanceId=s,o.object=this,t.push(o)}wc.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ih(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Gr=new Os,cv=new ge(0.5,0.5),Tc=new N;class Hr{constructor(e=new es,t=new es,n=new es,i=new es,s=new es,r=new es){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],p=s[6],u=s[7],m=s[8],g=s[9],y=s[10],v=s[11],f=s[12],E=s[13],A=s[14],w=s[15];if(i[0].setComponents(l-r,u-c,v-m,w-f).normalize(),i[1].setComponents(l+r,u+c,v+m,w+f).normalize(),i[2].setComponents(l+a,u+d,v+g,w+E).normalize(),i[3].setComponents(l-a,u-d,v-g,w-E).normalize(),n)i[4].setComponents(o,p,y,A).normalize(),i[5].setComponents(l-o,u-p,v-y,w-A).normalize();else if(i[4].setComponents(l-o,u-p,v-y,w-A).normalize(),t===2000)i[5].setComponents(l+o,u+p,v+y,w+A).normalize();else if(t===2001)i[5].setComponents(o,p,y,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=cv.distanceTo(e.center);return Gr.radius=0.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Tc.x=i.normal.x>0?e.max.x:e.min.x,Tc.y=i.normal.y>0?e.max.y:e.min.y,Tc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Up=new Gt;class sh{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Up.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Hr;n[i].setFromProjectionMatrix(Up,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Hr;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new sh().copy(this)}}class Qa extends Bs{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Hc=new N,Wc=new N,Fp=new Gt,Bo=new Ka,Ac=new Os,Ou=new N,Op=new N;class Zd extends Fn{constructor(e=new Jt,t=new Qa){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Hc.fromBufferAttribute(t,i-1),Wc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Hc.distanceTo(Wc);e.setAttribute("lineDistance",new je(n,1))}else xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ac.copy(n.boundingSphere),Ac.applyMatrix4(i),Ac.radius+=s,e.ray.intersectsSphere(Ac)===!1)return;Fp.copy(i).invert(),Bo.copy(e.ray).applyMatrix4(Fp);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=u,y=m-1;g<y;g+=l){let v=c.getX(g),f=c.getX(g+1),E=Ec(this,e,Bo,o,v,f,g);if(E)t.push(E)}if(this.isLineLoop){let g=c.getX(m-1),y=c.getX(u),v=Ec(this,e,Bo,o,g,y,m-1);if(v)t.push(v)}}else{let u=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let g=u,y=m-1;g<y;g+=l){let v=Ec(this,e,Bo,o,g,g+1,g);if(v)t.push(v)}if(this.isLineLoop){let g=Ec(this,e,Bo,o,m-1,u,m-1);if(g)t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ec(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(Hc.fromBufferAttribute(o,s),Wc.fromBufferAttribute(o,r),n.distanceSqToSegment(Hc,Wc,Ou,Op)>i)return;Ou.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ou);if(c<t.near||c>t.far)return;return{distance:c,point:Op.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Bp=new N,zp=new N;class ol extends Zd{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Bp.fromBufferAttribute(t,i),zp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bp.distanceTo(zp);e.setAttribute("lineDistance",new je(n,1))}else xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jd extends Bs{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var kp=new Gt,Wu=new Ka,Cc=new Os,Rc=new N;class ki extends Fn{constructor(e=new Jt,t=new Jd){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Cc.copy(n.boundingSphere),Cc.applyMatrix4(i),Cc.radius+=s,e.ray.intersectsSphere(Cc)===!1)return;kp.copy(i).invert(),Wu.copy(e.ray).applyMatrix4(kp);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,d=n.attributes.position;if(l!==null){let p=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let m=p,g=u;m<g;m++){let y=l.getX(m);Rc.fromBufferAttribute(d,y),Gp(Rc,y,o,i,e,t,this)}}else{let p=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let m=p,g=u;m<g;m++)Rc.fromBufferAttribute(d,m),Gp(Rc,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Gp(e,t,n,i,s,r,a){let o=Wu.distanceSqToPoint(e);if(o<n){let l=new N;Wu.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class rh extends Un{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ah extends Un{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class cr extends Un{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class oh extends cr{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lh extends Un{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hi extends Jt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],d=[],p=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(d,2));function m(g,y,v,f,E,A,w,R,P,_,S){let L=A/P,G=w/_,F=A/2,q=w/2,H=R/2,k=P+1,J=_+1,ae=0,z=0,fe=new N;for(let Z=0;Z<J;Z++){let oe=Z*G-q;for(let Oe=0;Oe<k;Oe++){let Ae=Oe*L-F;fe[g]=Ae*f,fe[y]=oe*E,fe[v]=H,l.push(fe.x,fe.y,fe.z),fe[g]=0,fe[y]=0,fe[v]=R>0?1:-1,c.push(fe.x,fe.y,fe.z),d.push(Oe/P),d.push(1-Z/_),ae+=1}}for(let Z=0;Z<_;Z++)for(let oe=0;oe<P;oe++){let Oe=p+oe+k*Z,Ae=p+oe+k*(Z+1),he=p+(oe+1)+k*(Z+1),ye=p+(oe+1)+k*Z;o.push(Oe,Ae,ye),o.push(Ae,he,ye),z+=6}a.addGroup(u,z,S),u+=z,p+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class as extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new N,c=new ge;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let d=0,p=3;d<=t;d++,p+=3){let u=n+d/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[p]/e+1)/2,c.y=(r[p+1]/e+1)/2,o.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gi extends Jt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],p=[],u=[],m=0,g=[],y=n/2,v=0;if(f(),r===!1){if(e>0)E(!0);if(t>0)E(!1)}this.setIndex(c),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(u,2));function f(){let A=new N,w=new N,R=0,P=(t-e)/n;for(let _=0;_<=s;_++){let S=[],L=_/s,G=L*(t-e)+e;for(let F=0;F<=i;F++){let q=F/i,H=q*o+a,k=Math.sin(H),J=Math.cos(H);w.x=G*k,w.y=-L*n+y,w.z=G*J,d.push(w.x,w.y,w.z),A.set(k,P,J).normalize(),p.push(A.x,A.y,A.z),u.push(q,1-L),S.push(m++)}g.push(S)}for(let _=0;_<i;_++)for(let S=0;S<s;S++){let L=g[S][_],G=g[S+1][_],F=g[S+1][_+1],q=g[S][_+1];if(e>0||S!==0)c.push(L,G,q),R+=3;if(t>0||S!==s-1)c.push(G,F,q),R+=3}l.addGroup(v,R,0),v+=R}function E(A){let w=m,R=new ge,P=new N,_=0,S=A===!0?e:t,L=A===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,y*L,0),p.push(0,L,0),u.push(0.5,0.5),m++;let G=m;for(let F=0;F<=i;F++){let H=F/i*o+a,k=Math.cos(H),J=Math.sin(H);P.x=S*J,P.y=y*L,P.z=S*k,d.push(P.x,P.y,P.z),p.push(0,L,0),R.x=k*0.5+0.5,R.y=J*0.5*L+0.5,u.push(R.x,R.y),m++}for(let F=0;F<i;F++){let q=w+F,H=G+F;if(A===!0)c.push(H,H+1,q);else c.push(H+1,H,q);_+=3}l.addGroup(v,_,A===!0?1:2),v+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ll extends Gi{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new ll(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ch extends Jt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let E=new N,A=new N,w=new N;for(let R=0;R<t.length;R+=3)u(t[R+0],E),u(t[R+1],A),u(t[R+2],w),o(E,A,w,f)}function o(f,E,A,w){let R=w+1,P=[];for(let _=0;_<=R;_++){P[_]=[];let S=f.clone().lerp(A,_/R),L=E.clone().lerp(A,_/R),G=R-_;for(let F=0;F<=G;F++)if(F===0&&_===R)P[_][F]=S;else P[_][F]=S.clone().lerp(L,F/G)}for(let _=0;_<R;_++)for(let S=0;S<2*(R-_)-1;S++){let L=Math.floor(S/2);if(S%2===0)p(P[_][L+1]),p(P[_+1][L]),p(P[_][L]);else p(P[_][L+1]),p(P[_+1][L+1]),p(P[_+1][L])}}function l(f){let E=new N;for(let A=0;A<s.length;A+=3)E.x=s[A+0],E.y=s[A+1],E.z=s[A+2],E.normalize().multiplyScalar(f),s[A+0]=E.x,s[A+1]=E.y,s[A+2]=E.z}function c(){let f=new N;for(let E=0;E<s.length;E+=3){f.x=s[E+0],f.y=s[E+1],f.z=s[E+2];let A=y(f)/2/Math.PI+0.5,w=v(f)/Math.PI+0.5;r.push(A,1-w)}m(),d()}function d(){for(let f=0;f<r.length;f+=6){let E=r[f+0],A=r[f+2],w=r[f+4],R=Math.max(E,A,w),P=Math.min(E,A,w);if(R>0.9&&P<0.1){if(E<0.2)r[f+0]+=1;if(A<0.2)r[f+2]+=1;if(w<0.2)r[f+4]+=1}}}function p(f){s.push(f.x,f.y,f.z)}function u(f,E){let A=f*3;E.x=e[A+0],E.y=e[A+1],E.z=e[A+2]}function m(){let f=new N,E=new N,A=new N,w=new N,R=new ge,P=new ge,_=new ge;for(let S=0,L=0;S<s.length;S+=9,L+=6){f.set(s[S+0],s[S+1],s[S+2]),E.set(s[S+3],s[S+4],s[S+5]),A.set(s[S+6],s[S+7],s[S+8]),R.set(r[L+0],r[L+1]),P.set(r[L+2],r[L+3]),_.set(r[L+4],r[L+5]),w.copy(f).add(E).add(A).divideScalar(3);let G=y(w);g(R,L+0,f,G),g(P,L+2,E,G),g(_,L+4,A,G)}}function g(f,E,A,w){if(w<0&&f.x===1)r[E]=f.x-1;if(A.x===0&&A.z===0)r[E]=w/2/Math.PI+0.5}function y(f){return Math.atan2(f.z,-f.x)}function v(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ch(e.vertices,e.indices,e.radius,e.detail)}}var Pc=new N,Ic=new N,Bu=new N,Lc=new ts;class hh extends Jt{constructor(e=null,t=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(zc*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,l=[0,0,0],c=["a","b","c"],d=[,,,],p=new Map,u=[];for(let m=0;m<o;m+=3){if(r)l[0]=r.getX(m),l[1]=r.getX(m+1),l[2]=r.getX(m+2);else l[0]=m,l[1]=m+1,l[2]=m+2;let{a:g,b:y,c:v}=Lc;if(g.fromBufferAttribute(a,l[0]),y.fromBufferAttribute(a,l[1]),v.fromBufferAttribute(a,l[2]),Lc.getNormal(Bu),d[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[1]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]===d[1]||d[1]===d[2]||d[2]===d[0])continue;for(let f=0;f<3;f++){let E=(f+1)%3,A=d[f],w=d[E],R=Lc[c[f]],P=Lc[c[E]],_=`${A}_${w}`,S=`${w}_${A}`,L=p.get(S);if(L){if(Bu.dot(L.normal)<=s)u.push(R.x,R.y,R.z),u.push(P.x,P.y,P.z);p.set(S,null)}else if(!p.has(_))p.set(_,{index0:l[f],index1:l[E],normal:Bu.clone()})}}for(let m of p.values())if(m){let{index0:g,index1:y}=m;Pc.fromBufferAttribute(a,g),Ic.fromBufferAttribute(a,y),u.push(Pc.x,Pc.y,Pc.z),u.push(Ic.x,Ic.y,Ic.z)}this.setAttribute("position",new je(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],p=n[i+1]-c,u=(r-c)/p;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ge:new N);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],s=[],r=[],a=new N,o=new Gt;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new N)}s[0]=new N,r[0]=new N;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(d<=l)l=d,n.set(0,1,0);if(p<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Nt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,m))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Nt(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class cl extends wi{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ge){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=o-this.aX,u=l-this.aY;o=p*c-u*d+this.aX,l=p*d+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $d extends cl{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Kd(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+p)+(l-o)/p;u*=d,m*=d,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Hp=new N,Wp=new N,zu=new Kd,ku=new Kd,Gu=new Kd;class Qd extends wi{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Wp.subVectors(i[0],i[1]).add(i[0]),l=Wp;let d=i[a%s],p=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Hp.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Hp;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(p),u),y=Math.pow(p.distanceToSquared(c),u);if(g<0.0001)g=1;if(m<0.0001)m=g;if(y<0.0001)y=g;zu.initNonuniformCatmullRom(l.x,d.x,p.x,c.x,m,g,y),ku.initNonuniformCatmullRom(l.y,d.y,p.y,c.y,m,g,y),Gu.initNonuniformCatmullRom(l.z,d.z,p.z,c.z,m,g,y)}else if(this.curveType==="catmullrom")zu.initCatmullRom(l.x,d.x,p.x,c.x,this.tension),ku.initCatmullRom(l.y,d.y,p.y,c.y,this.tension),Gu.initCatmullRom(l.z,d.z,p.z,c.z,this.tension);return n.set(zu.calc(o),ku.calc(o),Gu.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vp(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function hv(e,t){let n=1-e;return n*n*t}function uv(e,t){return 2*(1-e)*e*t}function dv(e,t){return e*e*t}function ko(e,t,n,i){return hv(e,t)+uv(e,n)+dv(e,i)}function fv(e,t){let n=1-e;return n*n*n*t}function pv(e,t){let n=1-e;return 3*n*n*e*t}function mv(e,t){return 3*(1-e)*e*e*t}function gv(e,t){return e*e*e*t}function Go(e,t,n,i,s){return fv(e,t)+pv(e,n)+mv(e,i)+gv(e,s)}class uh extends wi{constructor(e=new ge,t=new ge,n=new ge,i=new ge){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ge){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Go(e,i.x,s.x,r.x,a.x),Go(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jd extends wi{constructor(e=new N,t=new N,n=new N,i=new N){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Go(e,i.x,s.x,r.x,a.x),Go(e,i.y,s.y,r.y,a.y),Go(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dh extends wi{constructor(e=new ge,t=new ge){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ef extends wi{constructor(e=new N,t=new N){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fh extends wi{constructor(e=new ge,t=new ge,n=new ge){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ko(e,i.x,s.x,r.x),ko(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tf extends wi{constructor(e=new N,t=new N,n=new N){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ko(e,i.x,s.x,r.x),ko(e,i.y,s.y,r.y),ko(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ph extends wi{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Vp(a,o.x,l.x,c.x,d.x),Vp(a,o.y,l.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ge().fromArray(i))}return this}}var Vu=Object.freeze({__proto__:null,ArcCurve:$d,CatmullRomCurve3:Qd,CubicBezierCurve:uh,CubicBezierCurve3:jd,EllipseCurve:cl,LineCurve:dh,LineCurve3:ef,QuadraticBezierCurve:fh,QuadraticBezierCurve3:tf,SplineCurve:ph});class nf extends wi{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Vu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Vc extends nf{constructor(e){super();if(this.type="Path",this.currentPoint=new ge,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dh(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new fh(this.currentPoint.clone(),new ge(e,t),new ge(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new uh(this.currentPoint.clone(),new ge(e,t),new ge(n,i),new ge(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ph(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new cl(e,t,n,i,s,r,a,o);if(this.curves.length>0){let d=l.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ja extends Vc{constructor(e){super(e);this.uuid=$a(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Vc().fromJSON(i))}return this}}function vv(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=sg(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Sv(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let d=o,p=l;for(let u=n;u<s;u+=n){let m=e[u],g=e[u+1];if(m<o)o=m;if(g<l)l=g;if(m>d)d=m;if(g>p)p=g}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return Wo(r,a,n,o,l,c,0),a}function sg(e,t,n,i,s){let r;if(s===Dv(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Xp(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Xp(a/i|0,e[a],e[a+1],r);if(r&&qa(r,r.next))Xo(r),r=r.next;return r}function Wr(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(qa(n,n.next)||Sn(n.prev,n,n.next)===0)){if(Xo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Wo(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Ev(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?xv(e,i,s,r):_v(e)){t.push(l.i,e.i,c.i),Xo(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Wo(Wr(e),t,n,i,s,r,1);else if(a===1)e=yv(Wr(e),t),Wo(e,t,n,i,s,r,2);else if(a===2)Mv(e,t,n,i,s,r);break}}}function _v(e){let t=e.prev,n=e,i=e.next;if(Sn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,d=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),g=i.next;while(g!==t){if(g.x>=d&&g.x<=u&&g.y>=p&&g.y<=m&&zo(s,o,r,l,a,c,g.x,g.y)&&Sn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xv(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,p=r.y,u=a.y,m=Math.min(o,l,c),g=Math.min(d,p,u),y=Math.max(o,l,c),v=Math.max(d,p,u),f=Xu(m,g,t,n,i),E=Xu(y,v,t,n,i),{prevZ:A,nextZ:w}=e;while(A&&A.z>=f&&w&&w.z<=E){if(A.x>=m&&A.x<=y&&A.y>=g&&A.y<=v&&A!==s&&A!==a&&zo(o,d,l,p,c,u,A.x,A.y)&&Sn(A.prev,A,A.next)>=0)return!1;if(A=A.prevZ,w.x>=m&&w.x<=y&&w.y>=g&&w.y<=v&&w!==s&&w!==a&&zo(o,d,l,p,c,u,w.x,w.y)&&Sn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(A&&A.z>=f){if(A.x>=m&&A.x<=y&&A.y>=g&&A.y<=v&&A!==s&&A!==a&&zo(o,d,l,p,c,u,A.x,A.y)&&Sn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}while(w&&w.z<=E){if(w.x>=m&&w.x<=y&&w.y>=g&&w.y<=v&&w!==s&&w!==a&&zo(o,d,l,p,c,u,w.x,w.y)&&Sn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function yv(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!qa(i,s)&&ag(i,n,n.next,s)&&Vo(i,s)&&Vo(s,i))t.push(i.i,n.i,s.i),Xo(n),Xo(n.next),n=e=s;n=n.next}while(n!==e);return Wr(n)}function Mv(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Pv(a,o)){let l=og(a,o);a=Wr(a,a.next),l=Wr(l,l.next),Wo(a,t,n,i,s,r,0),Wo(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Sv(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=sg(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Rv(c))}s.sort(bv);for(let r=0;r<s.length;r++)n=wv(s[r],n);return n}function bv(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function wv(e,t){let n=Tv(e,t);if(!n)return t;let i=og(n,e);return Wr(i,i.next),Wr(n,n.next)}function Tv(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(qa(e,n))return n;do{if(qa(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>r){if(r=p,a=n.x<n.next.x?n:n.next,p===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&rg(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);if(Vo(n,e)&&(p<d||p===d&&(n.x>a.x||n.x===a.x&&Av(a,n))))a=n,d=p}n=n.next}while(n!==o);return a}function Av(e,t){return Sn(e.prev,e,t.prev)<0&&Sn(t.next,e,e.next)<0}function Ev(e,t,n,i){let s=e;do{if(s.z===0)s.z=Xu(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Cv(s)}function Cv(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Xu(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Rv(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function rg(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function zo(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&rg(e,t,n,i,s,r,a,o)}function Pv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Iv(e,t)&&(Vo(e,t)&&Vo(t,e)&&Lv(e,t)&&(Sn(e.prev,e,t.prev)||Sn(e,t.prev,t))||qa(e,t)&&Sn(e.prev,e,e.next)>0&&Sn(t.prev,t,t.next)>0)}function Sn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function qa(e,t){return e.x===t.x&&e.y===t.y}function ag(e,t,n,i){let s=Nc(Sn(e,t,n)),r=Nc(Sn(e,t,i)),a=Nc(Sn(n,i,e)),o=Nc(Sn(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Dc(e,n,t))return!0;if(r===0&&Dc(e,i,t))return!0;if(a===0&&Dc(n,e,i))return!0;if(o===0&&Dc(n,t,i))return!0;return!1}function Dc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Nc(e){return e>0?1:e<0?-1:0}function Iv(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ag(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Vo(e,t){return Sn(e.prev,e,e.next)<0?Sn(e,t,e.next)>=0&&Sn(e,e.prev,t)>=0:Sn(e,t,e.prev)<0||Sn(e,e.next,t)<0}function Lv(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function og(e,t){let n=qu(e.i,e.x,e.y),i=qu(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Xp(e,t,n,i){let s=qu(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Xo(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function qu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dv(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class lg{static triangulate(e,t,n=2){return vv(e,t,n)}}class ns{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return ns.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];qp(e),Yp(n,e);let r=e.length;t.forEach(qp);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Yp(n,t[o]);let a=lg.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function qp(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Yp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class $r extends Jt{constructor(e=new ja([new ge(0.5,0.5),new ge(-0.5,0.5),new ge(-0.5,-0.5),new ge(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new je(i,3)),this.setAttribute("uv",new je(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,m=t.bevelSize!==void 0?t.bevelSize:u-0.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:Nv,E,A=!1,w,R,P,_;if(v){E=v.getSpacedPoints(c),A=!0,p=!1;let W=v.isCatmullRomCurve3?v.closed:!1;w=v.computeFrenetFrames(c,W),R=new N,P=new N,_=new N}if(!p)y=0,u=0,m=0,g=0;let S=a.extractPoints(l),{shape:L,holes:G}=S;if(!ns.isClockWise(L))L=L.reverse();for(let W=0,de=G.length;W<de;W++){let I=G[W];if(ns.isClockWise(I))G[W]=I.reverse()}function q(W){let le=W[0];for(let Me=1;Me<=W.length;Me++){let Ce=Me%W.length,Ye=W[Ce],pt=Ye.x-le.x,$e=Ye.y-le.y,et=pt*pt+$e*$e,O=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(le.x),Math.abs(le.y)),It=0.000000000000000000010000000000000001*O*O;if(et<=It){W.splice(Ce,1),Me--;continue}le=Ye}}q(L),G.forEach(q);let H=G.length,k=L;for(let W=0;W<H;W++){let de=G[W];L=L.concat(de)}function J(W,de,I){if(!de)_t("ExtrudeGeometry: vec does not exist");return W.clone().addScaledVector(de,I)}let ae=L.length;function z(W,de,I){let le,Me,Ce,Ye=W.x-de.x,pt=W.y-de.y,$e=I.x-W.x,et=I.y-W.y,O=Ye*Ye+pt*pt,It=Ye*et-pt*$e;if(Math.abs(It)>Number.EPSILON){let yt=Math.sqrt(O),st=Math.sqrt($e*$e+et*et),Se=de.x-pt/yt,Wt=de.y+Ye/yt,mt=I.x-et/st,lt=I.y+$e/st,Lt=((mt-Se)*et-(lt-Wt)*$e)/(Ye*et-pt*$e);le=Se+Ye*Lt-W.x,Me=Wt+pt*Lt-W.y;let C=le*le+Me*Me;if(C<=2)return new ge(le,Me);else Ce=Math.sqrt(C/2)}else{let yt=!1;if(Ye>Number.EPSILON){if($e>Number.EPSILON)yt=!0}else if(Ye<-Number.EPSILON){if($e<-Number.EPSILON)yt=!0}else if(Math.sign(pt)===Math.sign(et))yt=!0;if(yt)le=-pt,Me=Ye,Ce=Math.sqrt(O);else le=Ye,Me=pt,Ce=Math.sqrt(O/2)}return new ge(le/Ce,Me/Ce)}let fe=[];for(let W=0,de=k.length,I=de-1,le=W+1;W<de;W++,I++,le++){if(I===de)I=0;if(le===de)le=0;fe[W]=z(k[W],k[I],k[le])}let Z=[],oe,Oe=fe.concat();for(let W=0,de=H;W<de;W++){let I=G[W];oe=[];for(let le=0,Me=I.length,Ce=Me-1,Ye=le+1;le<Me;le++,Ce++,Ye++){if(Ce===Me)Ce=0;if(Ye===Me)Ye=0;oe[le]=z(I[le],I[Ce],I[Ye])}Z.push(oe),Oe=Oe.concat(oe)}let Ae;if(y===0)Ae=ns.triangulateShape(k,G);else{let W=[],de=[];for(let I=0;I<y;I++){let le=I/y,Me=u*Math.cos(le*Math.PI/2),Ce=m*Math.sin(le*Math.PI/2)+g;for(let Ye=0,pt=k.length;Ye<pt;Ye++){let $e=J(k[Ye],fe[Ye],Ce);if(j($e.x,$e.y,-Me),le===0)W.push($e)}for(let Ye=0,pt=H;Ye<pt;Ye++){let $e=G[Ye];oe=Z[Ye];let et=[];for(let O=0,It=$e.length;O<It;O++){let yt=J($e[O],oe[O],Ce);if(j(yt.x,yt.y,-Me),le===0)et.push(yt)}if(le===0)de.push(et)}}Ae=ns.triangulateShape(W,de)}let he=Ae.length,ye=m+g;for(let W=0;W<ae;W++){let de=p?J(L[W],Oe[W],ye):L[W];if(!A)j(de.x,de.y,0);else P.copy(w.normals[0]).multiplyScalar(de.x),R.copy(w.binormals[0]).multiplyScalar(de.y),_.copy(E[0]).add(P).add(R),j(_.x,_.y,_.z)}for(let W=1;W<=c;W++)for(let de=0;de<ae;de++){let I=p?J(L[de],Oe[de],ye):L[de];if(!A)j(I.x,I.y,d/c*W);else P.copy(w.normals[W]).multiplyScalar(I.x),R.copy(w.binormals[W]).multiplyScalar(I.y),_.copy(E[W]).add(P).add(R),j(_.x,_.y,_.z)}for(let W=y-1;W>=0;W--){let de=W/y,I=u*Math.cos(de*Math.PI/2),le=m*Math.sin(de*Math.PI/2)+g;for(let Me=0,Ce=k.length;Me<Ce;Me++){let Ye=J(k[Me],fe[Me],le);j(Ye.x,Ye.y,d+I)}for(let Me=0,Ce=G.length;Me<Ce;Me++){let Ye=G[Me];oe=Z[Me];for(let pt=0,$e=Ye.length;pt<$e;pt++){let et=J(Ye[pt],oe[pt],le);if(!A)j(et.x,et.y,d+I);else j(et.x,et.y+E[c-1].y,E[c-1].x+I)}}}Ee(),Qe();function Ee(){let W=i.length/3;if(p){let de=0,I=ae*de;for(let le=0;le<he;le++){let Me=Ae[le];ve(Me[2]+I,Me[1]+I,Me[0]+I)}de=c+y*2,I=ae*de;for(let le=0;le<he;le++){let Me=Ae[le];ve(Me[0]+I,Me[1]+I,Me[2]+I)}}else{for(let de=0;de<he;de++){let I=Ae[de];ve(I[2],I[1],I[0])}for(let de=0;de<he;de++){let I=Ae[de];ve(I[0]+ae*c,I[1]+ae*c,I[2]+ae*c)}}n.addGroup(W,i.length/3-W,0)}function Qe(){let W=i.length/3,de=0;ee(k,de),de+=k.length;for(let I=0,le=G.length;I<le;I++){let Me=G[I];ee(Me,de),de+=Me.length}n.addGroup(W,i.length/3-W,1)}function ee(W,de){let I=W.length;while(--I>=0){let le=I,Me=I-1;if(Me<0)Me=W.length-1;for(let Ce=0,Ye=c+y*2;Ce<Ye;Ce++){let pt=ae*Ce,$e=ae*(Ce+1),et=de+le+pt,O=de+Me+pt,It=de+Me+$e,yt=de+le+$e;ne(et,O,It,yt)}}}function j(W,de,I){o.push(W),o.push(de),o.push(I)}function ve(W,de,I){K(W),K(de),K(I);let le=i.length/3,Me=f.generateTopUV(n,i,le-3,le-2,le-1);se(Me[0]),se(Me[1]),se(Me[2])}function ne(W,de,I,le){K(W),K(de),K(le),K(de),K(I),K(le);let Me=i.length/3,Ce=f.generateSideWallUV(n,i,Me-6,Me-3,Me-2,Me-1);se(Ce[0]),se(Ce[1]),se(Ce[3]),se(Ce[1]),se(Ce[2]),se(Ce[3])}function K(W){i.push(o[W*3+0]),i.push(o[W*3+1]),i.push(o[W*3+2])}function se(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Uv(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Vu[i.type]().fromJSON(i);return new $r(n,e.options)}}var Nv={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new ge(r,a),new ge(o,l),new ge(c,d)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],d=t[i*3+1],p=t[i*3+2],u=t[s*3],m=t[s*3+1],g=t[s*3+2],y=t[r*3],v=t[r*3+1],f=t[r*3+2];if(Math.abs(o-d)<Math.abs(a-c))return[new ge(a,1-l),new ge(c,1-p),new ge(u,1-g),new ge(y,1-f)];else return[new ge(o,1-l),new ge(d,1-p),new ge(m,1-g),new ge(v,1-f)]}};function Uv(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class hl extends ch{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hl(e.radius,e.detail)}}class ul extends Jt{constructor(e=[new ge(0,-0.5),new ge(0.5,0),new ge(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Nt(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,d=new N,p=new ge,u=new N,m=new N,g=new N,y=0,v=0;for(let f=0;f<=e.length-1;f++)switch(f){case 0:y=e[f+1].x-e[f].x,v=e[f+1].y-e[f].y,u.x=v*1,u.y=-y,u.z=v*0,g.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:g.normalize(),o.push(g.x,g.y,g.z);break;default:y=e[f+1].x-e[f].x,v=e[f+1].y-e[f].y,u.x=v*1,u.y=-y,u.z=v*0,m.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),o.push(u.x,u.y,u.z),g.copy(m)}for(let f=0;f<=t;f++){let E=n+f*c*i,A=Math.sin(E),w=Math.cos(E);for(let R=0;R<=e.length-1;R++){d.x=e[R].x*A,d.y=e[R].y,d.z=e[R].x*w,r.push(d.x,d.y,d.z),p.x=f/t,p.y=R/(e.length-1),a.push(p.x,p.y);let P=o[3*R+0]*A,_=o[3*R+1],S=o[3*R+0]*w;l.push(P,_,S)}}for(let f=0;f<t;f++)for(let E=0;E<e.length-1;E++){let A=E+f*e.length,w=A,R=A+e.length,P=A+e.length+1,_=A+1;s.push(w,R,_),s.push(P,_,R)}this.setIndex(s),this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.points,e.segments,e.phiStart,e.phiLength)}}class $t extends Jt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,d=e/a,p=t/o,u=[],m=[],g=[],y=[];for(let v=0;v<c;v++){let f=v*p-r;for(let E=0;E<l;E++){let A=E*d-s;m.push(A,-f,0),g.push(0,0,1),y.push(E/a),y.push(1-v/o)}}for(let v=0;v<o;v++)for(let f=0;f<a;f++){let E=f+l*v,A=f+l*(v+1),w=f+1+l*(v+1),R=f+1+l*v;u.push(E,A,R),u.push(A,w,R)}this.setIndex(u),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.widthSegments,e.heightSegments)}}class dl extends Jt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],d=e,p=(t-e)/i,u=new N,m=new ge;for(let g=0;g<=i;g++){for(let y=0;y<=n;y++){let v=s+y/n*r;u.x=d*Math.cos(v),u.y=d*Math.sin(v),o.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,c.push(m.x,m.y)}d+=p}for(let g=0;g<i;g++){let y=g*(n+1);for(let v=0;v<n;v++){let f=v+y,E=f,A=f+n+1,w=f+n+2,R=f+1;a.push(E,A,R),a.push(A,w,R)}}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class fl extends Jt{constructor(e=new ja([new ge(0,0.5),new ge(-0.5,-0.5),new ge(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,o,c),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new je(i,3)),this.setAttribute("normal",new je(s,3)),this.setAttribute("uv",new je(r,2));function l(c){let d=i.length/3,p=c.extractPoints(t),{shape:u,holes:m}=p;if(ns.isClockWise(u)===!1)u=u.reverse();for(let y=0,v=m.length;y<v;y++){let f=m[y];if(ns.isClockWise(f)===!0)m[y]=f.reverse()}let g=ns.triangulateShape(u,m);for(let y=0,v=m.length;y<v;y++){let f=m[y];u=u.concat(f)}for(let y=0,v=u.length;y<v;y++){let f=u[y];i.push(f.x,f.y,0),s.push(0,0,1),r.push(f.x,f.y)}for(let y=0,v=g.length;y<v;y++){let f=g[y],E=f[0]+d,A=f[1]+d,w=f[2]+d;n.push(E,A,w),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fv(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new fl(n,e.curveSegments)}}function Fv(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class pl extends Jt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],d=new N,p=new N,u=[],m=[],g=[],y=[];for(let v=0;v<=n;v++){let f=[],E=v/n,A=r+E*a,w=e*Math.cos(A),R=Math.sqrt(e*e-w*w),P=0;if(v===0&&r===0)P=0.5/t;else if(v===n&&o===Math.PI)P=-0.5/t;for(let _=0;_<=t;_++){let S=_/t,L=i+S*s;d.x=-R*Math.cos(L),d.y=w,d.z=R*Math.sin(L),m.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),y.push(S+P,1-E),f.push(l++)}c.push(f)}for(let v=0;v<n;v++)for(let f=0;f<t;f++){let E=c[v][f+1],A=c[v][f],w=c[v+1][f],R=c[v+1][f+1];if(v!==0||r>0)u.push(E,A,R);if(v!==n-1||o<Math.PI)u.push(A,w,R)}this.setIndex(u),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class eo extends Jt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],d=[],p=new N,u=new N,m=new N;for(let g=0;g<=n;g++){let y=r+g/n*a;for(let v=0;v<=i;v++){let f=v/i*s;u.x=(e+t*Math.cos(y))*Math.cos(f),u.y=(e+t*Math.cos(y))*Math.sin(f),u.z=t*Math.sin(y),l.push(u.x,u.y,u.z),p.x=e*Math.cos(f),p.y=e*Math.sin(f),m.subVectors(u,p).normalize(),c.push(m.x,m.y,m.z),d.push(v/i),d.push(g/n)}}for(let g=1;g<=n;g++)for(let y=1;y<=i;y++){let v=(i+1)*g+y-1,f=(i+1)*(g-1)+y-1,E=(i+1)*(g-1)+y,A=(i+1)*g+y;o.push(v,f,A),o.push(f,E,A)}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Kr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Zp(s))if(s.isRenderTargetTexture)xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Zp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Qn(e){let t={};for(let n=0;n<e.length;n++){let i=Kr(e[n]);for(let s in i)t[s]=i[s]}return t}function Zp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ov(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function sf(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return zt.workingColorSpace}var zs={clone:Kr,merge:Qn},Bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pt extends Bs{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bv,this.fragmentShader=zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=Ov(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(i.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new an().fromArray(i.value);break;case"m3":this.uniforms[n].value=new At().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class ml extends Pt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jn extends Bs{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qr extends jn{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class rf extends Bs{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class af extends Bs{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ga(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Uc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class jr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class of extends jr{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),g=m*m,y=g*m,v=-p*y+2*p*g-p*m,f=(1+p)*y+(-1.5-2*p)*g+(-0.5+p)*m+1,E=(-1-u)*y+(1.5+u)*g+0.5*m,A=u*y-u*g;for(let w=0;w!==a;++w)s[w]=v*r[c+w]+f*r[l+w]+E*r[o+w]+A*r[d+w];return s}}class lf extends jr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),d=1-c;for(let p=0;p!==a;++p)s[p]=r[l+p]*d+r[o+p]*c;return s}}class cf extends jr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class hf extends jr{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let m=(n-t)/(i-t),g=1-m;for(let y=0;y!==a;++y)s[y]=r[l+y]*g+r[o+y]*m;return s}let p=a*2,u=e-1;for(let m=0;m!==a;++m){let g=r[l+m],y=r[o+m],v=u*p+m*2,f=d[v],E=d[v+1],A=e*p+m*2,w=c[A],R=c[A+1],P=Gv(n,t,f,w,i);s[m]=cg(P,g,E,R,y)}return s}}function cg(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function kv(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Gv(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=cg(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=kv(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Ti{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ga(t,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ga(e.times,Array),values:Ga(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Uc(e.settings))n.settings={inTangents:Ga(e.settings.inTangents,Array),outTangents:Ga(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hf(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Uc(this.settings))Jp(this.settings.inTangents,e),Jp(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Uc(this.settings))$p(this.settings.inTangents,e),$p(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)_t("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)_t("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){_t("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){_t("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(k0(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){_t("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let d=a*n,p=d-n,u=d+n;for(let m=0;m!==n;++m){let g=t[d+m];if(g!==t[p+m]||g!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let d=a*n,p=r*n;for(let u=0;u!==n;++u)t[p+u]=t[d+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Uc(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Jp(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function $p(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=2301;class ea extends Ti{constructor(e,t,n){super(e,t,n)}}ea.prototype.ValueTypeName="bool";ea.prototype.ValueBufferType=Array;ea.prototype.DefaultInterpolation=2300;ea.prototype.InterpolantFactoryMethodLinear=void 0;ea.prototype.InterpolantFactoryMethodSmooth=void 0;class uf extends Ti{constructor(e,t,n,i){super(e,t,n,i)}}uf.prototype.ValueTypeName="color";class df extends Ti{constructor(e,t,n,i){super(e,t,n,i)}}df.prototype.ValueTypeName="number";class ff extends jr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Us.slerpFlat(s,0,r,l-a,r,l,o);return s}}class mh extends Ti{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}}mh.prototype.ValueTypeName="quaternion";mh.prototype.InterpolantFactoryMethodSmooth=void 0;class ta extends Ti{constructor(e,t,n){super(e,t,n)}}ta.prototype.ValueTypeName="string";ta.prototype.ValueBufferType=Array;ta.prototype.DefaultInterpolation=2300;ta.prototype.InterpolantFactoryMethodLinear=void 0;ta.prototype.InterpolantFactoryMethodSmooth=void 0;class pf extends Ti{constructor(e,t,n,i){super(e,t,n,i)}}pf.prototype.ValueTypeName="vector";class mf{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(c){for(let d=0,p=l.length;d<p;d+=2){let u=l[d],m=l[d+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var hg=new mf;class gf{constructor(e){if(this.manager=e!==void 0?e:hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}gf.DEFAULT_MATERIAL_NAME="__DEFAULT";class gl extends Fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Hu=new Gt,Kp=new N,Qp=new N;class gh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kp),Qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Fc=new N,Oc=new Us,ji=new N;class vh extends Fn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Fc,Oc,ji),ji.x===1&&ji.y===1&&ji.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fc,Oc,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Fc,Oc,ji),ji.x===1&&ji.y===1&&ji.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fc,Oc,ji.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ir=new N,jp=new ge,em=new ge;class li extends vh{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=kc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return kc*2*Math.atan(Math.tan(zc*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,jp,em),t.subVectors(em,jp)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ug extends gh{constructor(){super(new li(90,1,0.5,500));this.isPointLightShadow=!0}}class na extends gl{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ug}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class hr extends vh{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class dg extends gh{constructor(){super(new hr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class _h extends gl{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new dg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class xh extends gl{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var Ha=-90,Wa=1;class vl extends Fn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new li(Ha,Wa,e,t);i.layers=this.layers,this.add(i);let s=new li(Ha,Wa,e,t);s.layers=this.layers,this.add(s);let r=new li(Ha,Wa,e,t);r.layers=this.layers,this.add(r);let a=new li(Ha,Wa,e,t);a.layers=this.layers,this.add(a);let o=new li(Ha,Wa,e,t);o.layers=this.layers,this.add(o);let l=new li(Ha,Wa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(d,p,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class vf extends li{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class yh{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=Hv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function Hv(){if(this._document.hidden===!1)this.reset()}var _f="\\[\\]\\.:\\/",Wv=new RegExp("["+_f+"]","g"),xf="[^"+_f+"]",Vv="[^"+_f.replace("\\.","")+"]",Xv=/((?:WC+[\/:])*)/.source.replace("WC",xf),qv=/(WCOD+)?/.source.replace("WCOD",Vv),Yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),Zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),Jv=new RegExp("^"+Xv+qv+Yv+Zv+"$"),$v=["material","materials","bones","map"],Bc=["__proto__","constructor","prototype"];class fg{constructor(e,t,n){let i=n||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class rn{constructor(e,t,n){this.path=t,this.parsedPath=n||rn.parseTrackName(t),this.node=rn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new rn(e,t,n);else return new rn.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wv,"")}static parseTrackName(e){let t=Jv.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if($v.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=rn.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bc.includes(n)||Bc.includes(t.objectIndex)||Bc.includes(i)||Bc.includes(s)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}rn.Composite=fg;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var tm=new Gt;class Mh{constructor(e,t,n=0,i=1/0){this.ray=new Ka(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else _t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tm),this}intersectObject(e,t=!0,n=[]){return Yu(e,this,n,t),n.sort(nm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Yu(e[i],this,n,t);return n.sort(nm),n}}function nm(e,t){return e.distance-t.distance}function Yu(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Yu(r[a],t,n,!0)}}class pg{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function yf(e,t,n,i){let s=Kv(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Kv(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)xt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Fg(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Qv(e){let t=new WeakMap;function n(l,c){let{array:d,usage:p}=l,u=d.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,d,p),l.onUploadCallback();let g;if(d instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=e.HALF_FLOAT;else if(d instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=e.SHORT;else if(d instanceof Uint32Array)g=e.UNSIGNED_INT;else if(d instanceof Int32Array)g=e.INT;else if(d instanceof Int8Array)g=e.BYTE;else if(d instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){let{array:p,updateRanges:u}=c;if(e.bindBuffer(d,l),u.length===0)e.bufferSubData(d,0,p);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let y=u[m],v=u[g];if(v.start<=y.start+y.count+1)y.count=Math.max(y.count,v.start+v.count-y.start);else++m,u[m]=v}u.length=m+1;for(let g=0,y=u.length;g<y;g++){let v=u[g];e.bufferSubData(d,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let p=t.get(l);if(!p||p.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var jv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e_=`#ifdef USE_ALPHAHASH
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
#endif`,t_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r_=`#ifdef USE_AOMAP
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
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o_=`#ifdef USE_BATCHING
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
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d_=`#ifdef USE_IRIDESCENCE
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S_=`#define PI 3.141592653589793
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
} // validated`,b_=`vec3 transformedNormal = objectNormal;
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
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z_=`#ifdef USE_GRADIENTMAP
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
}`,k_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V_=`#ifdef USE_ANISOTROPY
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
#endif`,X_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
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
#endif`,$_=`uniform sampler2D dfgLUT;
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
}`,K_=`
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
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var $x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform float backgroundBlurriness;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`#include <common>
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
}`,ry=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,oy=`#define DISTANCE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#define LAMBERT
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
}`,my=`#define LAMBERT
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
}`,gy=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,_y=`#define NORMAL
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
}`,xy=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,My=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,by=`#define STANDARD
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
}`,wy=`#define TOON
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
}`,Ty=`#define TOON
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
}`,Ay=`uniform float size;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Ry=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:jv,alphahash_pars_fragment:e_,alphamap_fragment:t_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:r_,aomap_pars_fragment:a_,batching_pars_vertex:o_,batching_vertex:l_,begin_vertex:c_,beginnormal_vertex:h_,bsdfs:u_,iridescence_fragment:d_,bumpmap_pars_fragment:f_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:v_,color_fragment:__,color_pars_fragment:x_,color_pars_vertex:y_,color_vertex:M_,common:S_,defaultnormal_vertex:b_,displacementmap_pars_vertex:w_,displacementmap_vertex:T_,emissivemap_fragment:A_,emissivemap_pars_fragment:E_,colorspace_fragment:C_,colorspace_pars_fragment:R_,envmap_fragment:P_,envmap_common_pars_fragment:I_,envmap_pars_fragment:L_,envmap_pars_vertex:D_,envmap_physical_pars_fragment:V_,envmap_vertex:N_,fog_vertex:U_,fog_pars_vertex:F_,fog_fragment:O_,fog_pars_fragment:B_,gradientmap_pars_fragment:z_,lightmap_pars_fragment:k_,lights_lambert_fragment:G_,lights_lambert_pars_fragment:H_,lights_pars_begin:W_,lights_toon_fragment:X_,lights_toon_pars_fragment:q_,lights_phong_fragment:Y_,lights_phong_pars_fragment:Z_,lights_physical_fragment:J_,lights_physical_pars_fragment:$_,lights_fragment_begin:K_,lights_fragment_maps:Q_,lights_fragment_end:j_,lightprobes_pars_fragment:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:ox,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:dx,morphnormal_vertex:fx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:vx,normal_pars_fragment:_x,normal_pars_vertex:xx,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:bx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Tx,opaque_fragment:Ax,packing:Ex,premultiplied_alpha_fragment:Cx,project_vertex:Rx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:kx,skinnormal_vertex:Gx,specularmap_fragment:Hx,specularmap_pars_fragment:Wx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:Yx,uv_pars_fragment:Zx,uv_pars_vertex:Jx,uv_vertex:$x,worldpos_vertex:Kx,background_vert:Qx,background_frag:jx,backgroundCube_vert:ey,backgroundCube_frag:ty,cube_vert:ny,cube_frag:iy,depth_vert:sy,depth_frag:ry,distance_vert:ay,distance_frag:oy,equirect_vert:ly,equirect_frag:cy,linedashed_vert:hy,linedashed_frag:uy,meshbasic_vert:dy,meshbasic_frag:fy,meshlambert_vert:py,meshlambert_frag:my,meshmatcap_vert:gy,meshmatcap_frag:vy,meshnormal_vert:_y,meshnormal_frag:xy,meshphong_vert:yy,meshphong_frag:My,meshphysical_vert:Sy,meshphysical_frag:by,meshtoon_vert:wy,meshtoon_frag:Ty,points_vert:Ay,points_frag:Ey,shadow_vert:Cy,shadow_frag:Ry,sprite_vert:Py,sprite_frag:Iy};class Th extends xn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new rh(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hi(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:Ps});s.uniforms.tEquirect.value=t;let r=new We(i,s),a=t.minFilter;if(t.minFilter===rr)t.minFilter=On;return new vl(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class wf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vl(1,10,null),this._boxMesh=new We(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Xr||e.mapping===sr){if(this._cubemapMaterial===null)this._cubemapMaterial=gg(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=mg(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gg(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=mg(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function wh(e,t,n){return new Th(e,{minFilter:rr,generateMipmaps:t,type:An,colorSpace:Fd,depthBuffer:n})}function no(e,t,n){return new Pt({name:e,uniforms:t,vertexShader:Ft.cube_vert,fragmentShader:n,side:Kn,blending:Ps,depthTest:!1,depthWrite:!1})}function mg(e){return no(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gg(e){return no(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ly=256,vg=256,Dy=512;class Og{constructor(e){this._cubeMapGenerator=new wf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(jc(6/s),16),Ly),a=Math.min(2*r,vg),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=wh(r,!1,!1),n.texture.minFilter=On;let d=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Ny();let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-0.5/(c*c),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Xr||e.mapping===sr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(jc(i),vg),Dy);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=wh(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ny(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Je={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ge(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ls={basic:{uniforms:Qn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Qn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Qn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Qn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Qn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new it(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Qn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Qn([Je.points,Je.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Qn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Qn([Je.common,Je.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Qn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Qn([Je.sprite,Je.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distance:{uniforms:Qn([Je.common,Je.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ft.distance_vert,fragmentShader:Ft.distance_frag},shadow:{uniforms:Qn([Je.lights,Je.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};ls.physical={uniforms:Qn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Sh={r:0,b:0,g:0},Uy=new Gt,Bg=new At;Bg.set(-1,0,0,0,1,0,0,0,1);function Fy(e,t,n,i,s,r){let a=new it(0),o=s===!0?0:1,l,c,d=null,p=0,u=null,m=new WeakMap,g=null;function y(R){let P=R.isScene===!0?R.background:null;if(P&&P.isTexture){let _=P.mapping;if((_===Xr||_===sr||_===el||_===tl)&&R.backgroundBlurriness>0&&P.isPMREMTexture===!1)P=v(R);else P=t.get(P)}return P}function v(R){let P=R.background,_=m.get(R);if(_===void 0)_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(R,_);let S=R.backgroundBlurriness;if(_.texture!==P||_.version!==P.pmremVersion||_.blurriness!==S){let L=P.image;if(!(L&&(P.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;if(g===null)g=new Og(e);if(_.renderTarget=g.fromTexture(P,S,_.renderTarget),_.texture!==P){if(_.texture!==null)_.texture.removeEventListener("dispose",_.onTextureDispose);P.addEventListener("dispose",_.onTextureDispose),_.texture=P}_.version=P.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function f(R){let P=!1,_=y(R);if(_===null)A(a,o);else if(_&&_.isColor)A(_,1),P=!0;let S=e.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||P)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function E(R,P){let _=y(P);if(_&&_.isCubeTexture){if(c===void 0)c=new We(new hi(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Kr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(P.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Bg);if(c.material.toneMapped=zt.getTransfer(_.colorSpace)!==on,d!==_||p!==_.version||u!==e.toneMapping)c.material.needsUpdate=!0,d=_,p=_.version,u=e.toneMapping;c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)}else if(_&&_.isTexture){if(l===void 0)l=new We(new $t(2,2),new Pt({name:"BackgroundMaterial",uniforms:Kr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Za,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=zt.getTransfer(_.colorSpace)!==on,_.matrixAutoUpdate===!0)_.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(_.matrix),d!==_||p!==_.version||u!==e.toneMapping)l.material.needsUpdate=!0,d=_,p=_.version,u=e.toneMapping;l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)}}function A(R,P){R.getRGB(Sh,sf(e)),n.buffers.color.setClear(Sh.r,Sh.g,Sh.b,P,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(R,P=1){a.set(R),o=P,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:f,addToRenderList:E,dispose:w}}function Oy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(F,q,H,k,J){let ae=!1,z=p(F,k,H,q);if(r!==z)r=z,c(r.object);if(ae=m(F,k,H,J),ae)g(F,k,H,J);if(J!==null)t.update(J,e.ELEMENT_ARRAY_BUFFER);if(ae||a){if(a=!1,w(F,q,H,k),J!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(J).buffer)}}function l(){return e.createVertexArray()}function c(F){return e.bindVertexArray(F)}function d(F){return e.deleteVertexArray(F)}function p(F,q,H,k){let J=k.wireframe===!0,ae=i[q.id];if(ae===void 0)ae={},i[q.id]=ae;let z=F.isInstancedMesh===!0?F.id:0,fe=ae[z];if(fe===void 0)fe={},ae[z]=fe;let Z=fe[H.id];if(Z===void 0)Z={},fe[H.id]=Z;let oe=Z[J];if(oe===void 0)oe=u(l()),Z[J]=oe;return oe}function u(F){let q=[],H=[],k=[];for(let J=0;J<n;J++)q[J]=0,H[J]=0,k[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:H,attributeDivisors:k,object:F,attributes:{},index:null}}function m(F,q,H,k){let J=r.attributes,ae=q.attributes,z=0,fe=H.getAttributes();for(let Z in fe)if(fe[Z].location>=0){let Oe=J[Z],Ae=ae[Z];if(Ae===void 0){if(Z==="instanceMatrix"&&F.instanceMatrix)Ae=F.instanceMatrix;if(Z==="instanceColor"&&F.instanceColor)Ae=F.instanceColor}if(Oe===void 0)return!0;if(Oe.attribute!==Ae)return!0;if(Ae&&Oe.data!==Ae.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==k)return!0;return!1}function g(F,q,H,k){let J={},ae=q.attributes,z=0,fe=H.getAttributes();for(let Z in fe)if(fe[Z].location>=0){let Oe=ae[Z];if(Oe===void 0){if(Z==="instanceMatrix"&&F.instanceMatrix)Oe=F.instanceMatrix;if(Z==="instanceColor"&&F.instanceColor)Oe=F.instanceColor}let Ae={};if(Ae.attribute=Oe,Oe&&Oe.data)Ae.data=Oe.data;J[Z]=Ae,z++}r.attributes=J,r.attributesNum=z,r.index=k}function y(){let F=r.newAttributes;for(let q=0,H=F.length;q<H;q++)F[q]=0}function v(F){f(F,0)}function f(F,q){let H=r.newAttributes,k=r.enabledAttributes,J=r.attributeDivisors;if(H[F]=1,k[F]===0)e.enableVertexAttribArray(F),k[F]=1;if(J[F]!==q)e.vertexAttribDivisor(F,q),J[F]=q}function E(){let F=r.newAttributes,q=r.enabledAttributes;for(let H=0,k=q.length;H<k;H++)if(q[H]!==F[H])e.disableVertexAttribArray(H),q[H]=0}function A(F,q,H,k,J,ae,z){if(z===!0)e.vertexAttribIPointer(F,q,H,J,ae);else e.vertexAttribPointer(F,q,H,k,J,ae)}function w(F,q,H,k){y();let J=k.attributes,ae=H.getAttributes(),z=q.defaultAttributeValues;for(let fe in ae){let Z=ae[fe];if(Z.location>=0){let oe=J[fe];if(oe===void 0){if(fe==="instanceMatrix"&&F.instanceMatrix)oe=F.instanceMatrix;if(fe==="instanceColor"&&F.instanceColor)oe=F.instanceColor}if(oe!==void 0){let Oe=oe.normalized,Ae=oe.itemSize,he=t.get(oe);if(he===void 0)continue;let{buffer:ye,type:Ee,bytesPerElement:Qe}=he,ee=Ee===e.INT||Ee===e.UNSIGNED_INT||oe.gpuType===ju;if(oe.isInterleavedBufferAttribute){let j=oe.data,ve=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ne=oe.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let K=0;K<Z.locationSize;K++)f(Z.location+K,j.meshPerAttribute);if(F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=j.meshPerAttribute*j.count}else for(let K=0;K<Z.locationSize;K++)v(Z.location+K);e.bindBuffer(e.ARRAY_BUFFER,ye);for(let K=0;K<Z.locationSize;K++)A(Z.location+K,Ae/Z.locationSize,Ee,Oe,ve*Qe,(ne+Ae/Z.locationSize*K)*Qe,ee)}else{if(oe.isInstancedBufferAttribute){for(let j=0;j<Z.locationSize;j++)f(Z.location+j,oe.meshPerAttribute);if(F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=oe.meshPerAttribute*oe.count}else for(let j=0;j<Z.locationSize;j++)v(Z.location+j);e.bindBuffer(e.ARRAY_BUFFER,ye);for(let j=0;j<Z.locationSize;j++)A(Z.location+j,Ae/Z.locationSize,Ee,Oe,Ae*Qe,Ae/Z.locationSize*j*Qe,ee)}}else if(z!==void 0){let Oe=z[fe];if(Oe!==void 0)switch(Oe.length){case 2:e.vertexAttrib2fv(Z.location,Oe);break;case 3:e.vertexAttrib3fv(Z.location,Oe);break;case 4:e.vertexAttrib4fv(Z.location,Oe);break;default:e.vertexAttrib1fv(Z.location,Oe)}}}}E()}function R(){L();for(let F in i){let q=i[F];for(let H in q){let k=q[H];for(let J in k){let ae=k[J];for(let z in ae)d(ae[z].object),delete ae[z];delete k[J]}}delete i[F]}}function P(F){if(i[F.id]===void 0)return;let q=i[F.id];for(let H in q){let k=q[H];for(let J in k){let ae=k[J];for(let z in ae)d(ae[z].object),delete ae[z];delete k[J]}}delete i[F.id]}function _(F){for(let q in i){let H=i[q];for(let k in H){let J=H[k];if(J[F.id]===void 0)continue;let ae=J[F.id];for(let z in ae)d(ae[z].object),delete ae[z];delete J[F.id]}}}function S(F){for(let q in i){let H=i[q],k=F.isInstancedMesh===!0?F.id:0,J=H[k];if(J===void 0)continue;for(let ae in J){let z=J[ae];for(let fe in z)d(z[fe].object),delete z[fe];delete J[ae]}if(delete H[k],Object.keys(H).length===0)delete i[q]}}function L(){if(G(),a=!0,r===s)return;r=s,c(r.object)}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:G,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:E}}function By(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,d){if(d===0)return;e.drawArraysInstanced(i,l,c,d),n.update(c,i,d)}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let m=0;m<d;m++)u+=c[m];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zy(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){if(_!==Is&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(_){let S=_===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(_!==zi&&_!==rs&&!S&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}if(_==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);if(d!==c)xt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;if(n.reversedDepthBuffer===!0&&p===!1)xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&p===!0)xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:P}}function ky(e){let t=this,n=null,i=0,s=!1,r=!1,a=new es,o=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||i!==0||s;return s=u,i=p.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){n=d(p,u,0)},this.setState=function(p,u,m){let{clippingPlanes:g,clipIntersection:y,clipShadows:v}=p,f=e.get(p);if(!s||g===null||g.length===0||r&&!v)if(r)d(null);else c();else{let E=r?0:i,A=E*4,w=f.clippingState||null;l.value=w,w=d(g,u,A,m);for(let R=0;R!==A;++R)w[R]=n[R];f.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(p,u,m,g){let y=p!==null?p.length:0,v=null;if(y!==0){if(v=l.value,g!==!0||v===null){let f=m+y*4,E=u.matrixWorldInverse;if(o.getNormalMatrix(E),v===null||v.length<f)v=new Float32Array(f);for(let A=0,w=m;A!==y;++A,w+=4)a.copy(p[A]).applyMatrix4(E,o),a.normal.toArray(v,w),v[w+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,v}}var _g=256,Gy=3,Hy=20,zg=256,kg=16,Wy=3,Vy=new N,Xy=new it;class to{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Vy}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:d,autoClearColor:p,autoClearDepth:u,autoClearStencil:m}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(Xy);let y=new vl(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=d,o.autoClearColor=p,o.autoClearDepth=u,o.autoClearStencil=m,e.background=g,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_g,jc(e))}_fromTexture(e,t){if(e.mapping===Xr||e.mapping===sr)this._setSize(e.image.length===0?_g:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wh(e,!1,!1),n=Math.log2(e)-Gy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=wh(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=qy(),this._integrationMaterial=Yy();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/kg);for(let r=0;r<=n;r++){let a=to.lodToRoughness(r,n);if(r>n-Wy)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(zg*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Zy();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function qy(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zg}u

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
	`)}function Yy(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kg}},`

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
	`)}function Zy(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hy}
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
	`)}function Jy(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,m=!1){if(u===null||u===void 0)return null;if(m)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===el||m===tl)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Th(g.height);return y.fromEquirectangularTexture(e,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===el||m===tl,y=m===Xr||m===sr;if(g||y){let v=n.get(u),f=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f){if(i===null)i=new to(e);return v=g?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,n.set(u,v),v.texture}else if(v!==void 0)return v.texture;else{let E=u.image;if(g&&E&&E.height>0||y&&E&&l(E)){if(i===null)i=new to(e);return v=g?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,n.set(u,v),u.addEventListener("dispose",d),v.texture}else return null}}}return u}function o(u,m){if(m===el)u.mapping=Xr;else if(m===tl)u.mapping=sr;return u}function l(u){let m=0,g=6;for(let y=0;y<g;y++)if(u[y]!==void 0)m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);if(g!==void 0)t.delete(m),g.dispose()}function d(u){let m=u.target;m.removeEventListener("dispose",d);let g=n.get(m);if(g!==void 0)n.delete(m),g.dispose()}function p(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:p}}function $y(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)bi("WebGLRenderer: "+i+" extension not supported.");return s}}}function Ky(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)t.remove(g.index);for(let v in g.attributes)t.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);if(y)t.remove(y),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function d(g){let y=g.attributes;for(let v in y)t.update(y[v],e.ARRAY_BUFFER)}function p(g){let y=g.index,v=g.attributes.position,f=0;if(v===void 0)return;let E=y!==null?y.count:v.count-1,w=new(v.count>=65535?nh:th)(Math.ceil(E/3)*6,1),R=w.array;if(y!==null){let _=y.array;f=y.version;for(let S=0,L=0;S<E;S+=3){let G=_[S+0],F=_[S+1],q=_[S+2];R[L++]=G,R[L++]=F,R[L++]=F,R[L++]=q,R[L++]=q,R[L++]=G}}else{f=v.version;for(let _=0,S=0;_<E;_+=3){let L=_+0,G=_+1,F=_+2;R[S++]=L,R[S++]=G,R[S++]=G,R[S++]=F,R[S++]=F,R[S++]=L}}w.version=f;let P=r.get(g);if(P)t.remove(P);r.set(g,w)}function u(g){let y=r.get(g);if(y){let v=g.index;if(v!==null){if(y.version<v.version)p(g)}}else p(g);return r.get(g)}function m(){for(let g in s){let y=s[g].deref();if(y!==void 0)l(y)}}return{get:c,update:d,getWireframeAttribute:u,dispose:m}}function Qy(e,t,n){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){e.drawElements(i,u,r,p*a),n.update(u,i,1)}function c(p,u,m){if(m===0)return;e.drawElementsInstanced(i,u,r,p*a,m),n.update(u,i,m)}function d(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,m);let y=0;for(let v=0;v<m;v++)y+=u[v];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function jy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function e1(e,t,n){let i=new WeakMap,s=new an;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==p){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],A=0;if(m===!0)A=1;if(g===!0)A=2;if(y===!0)A=3;let w=o.attributes.position.count*A,R=1;if(w>t.maxTextureSize)R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let P=new Float32Array(w*R*4*p),_=new eh(P,w,R,p);_.type=rs,_.needsUpdate=!0;let S=A*4;for(let G=0;G<p;G++){let F=v[G],q=f[G],H=E[G],k=w*R*4*G;for(let J=0;J<F.count;J++){let ae=J*S;if(m===!0)s.fromBufferAttribute(F,J),P[k+ae+0]=s.x,P[k+ae+1]=s.y,P[k+ae+2]=s.z,P[k+ae+3]=0;if(g===!0)s.fromBufferAttribute(q,J),P[k+ae+4]=s.x,P[k+ae+5]=s.y,P[k+ae+6]=s.z,P[k+ae+7]=0;if(y===!0)s.fromBufferAttribute(H,J),P[k+ae+8]=s.x,P[k+ae+9]=s.y,P[k+ae+10]=s.z,P[k+ae+11]=H.itemSize===4?s.w:1}}u={count:p,texture:_,size:new ge(w,R)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function t1(e,t,n,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==d)t.update(u),r.set(u,d);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==d){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,d)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==d)m.update(),r.set(m,d)}return u}function o(){r=new WeakMap}function l(c){let d=c.target;if(d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null)n.remove(d.instanceColor)}return{update:a,dispose:o}}var n1={[Zo]:"LINEAR_TONE_MAPPING",[Jo]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[jo]:"AGX_TONE_MAPPING",[Vr]:"NEUTRAL_TONE_MAPPING",[Qo]:"CUSTOM_TONE_MAPPING"};function i1(e,t,n,i,s,r){let a=new xn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Jt;d.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new je([0,2,0,0,2,0],2));let p=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new We(d,p),m=new hr(-1,1,1,-1,0,1),g=null,y=null,v=!1,f,E=null,A=[],w=!1,R=performance.now();this.setSize=function(P,_){if(a.setSize(P,_),o!==null)o.setSize(P,_);if(l!==null)l.setSize(P,_);for(let S=0;S<A.length;S++){let L=A[S];if(L.setSize)L.setSize(P,_)}},this.setEffects=function(P){A=P,w=A.length>0&&A[0].isRenderPass===!0;let{width:_,height:S}=a;if(A.length>0&&o===null)o=new xn(_,S,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new xn(_,S,{type:An,depthBuffer:!1,stencilBuffer:!1});let L=s===!0&&A.some((G)=>G.needsDepthTexture===!0);if(L!==(a.depthTexture!==null)){if(L===!0&&c===null){if(c=new cr(_,S),r===!0)c.format=Ls,c.type=qr}a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L}for(let G=0;G<A.length;G++){let F=A[G];if(F.setSize)F.setSize(_,S);if(L&&F.needsDepthTexture===!0&&F.setDepthTexture)F.setDepthTexture(c)}},this.begin=function(P,_){if(v)return!1;if(P.toneMapping===ss&&A.length===0)return!1;if(E=_,_!==null){let{width:S,height:L}=_;if(a.width!==S||a.height!==L)this.setSize(S,L)}if(w===!1)P.setRenderTarget(a);return f=P.toneMapping,P.toneMapping=ss,!0},this.hasRenderPass=function(){return w},this.end=function(P){P.toneMapping=f,v=!0;let _=performance.now(),S=(_-R)/1000;R=_;let L=a,G=o;for(let F=0;F<A.length;F++){let q=A[F];if(q.enabled===!1)continue;if(q.render(P,G,L,S),q.needsSwap!==!1)L=G,G=G===o?l:o}if(g!==P.outputColorSpace||y!==P.toneMapping){if(g=P.outputColorSpace,y=P.toneMapping,p.defines={},zt.getTransfer(g)===on)p.defines.SRGB_TRANSFER="";let F=n1[y];if(F)p.defines[F]="";p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,P.setRenderTarget(E),P.render(u,m),E=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();d.dispose(),p.dispose()}}var Gg=new Un,Hg=new cr(1,1),Wg=new oh(1),Vg=new eh,Xg=new Yd,qg=new rh,xg=[],yg=[],Mg=new Float32Array(16),Sg=new Float32Array(9),bg=new Float32Array(4);function io(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=xg[s];if(r===void 0)r=new Float32Array(s),xg[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Bn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function zn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ah(e,t){let n=yg[t];if(n===void 0)n=new Int32Array(t),yg[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function s1(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function r1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Bn(n,t))return;e.uniform2fv(this.addr,t),zn(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Bn(n,t))return;e.uniform3fv(this.addr,t),zn(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Bn(n,t))return;e.uniform4fv(this.addr,t),zn(n,t)}}function l1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Bn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),zn(n,t)}else{if(Bn(n,i))return;bg.set(i),e.uniformMatrix2fv(this.addr,!1,bg),zn(n,i)}}function c1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Bn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),zn(n,t)}else{if(Bn(n,i))return;Sg.set(i),e.uniformMatrix3fv(this.addr,!1,Sg),zn(n,i)}}function h1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Bn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),zn(n,t)}else{if(Bn(n,i))return;Mg.set(i),e.uniformMatrix4fv(this.addr,!1,Mg),zn(n,i)}}function u1(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function d1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Bn(n,t))return;e.uniform2iv(this.addr,t),zn(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Bn(n,t))return;e.uniform3iv(this.addr,t),zn(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Bn(n,t))return;e.uniform4iv(this.addr,t),zn(n,t)}}function m1(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function g1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Bn(n,t))return;e.uniform2uiv(this.addr,t),zn(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Bn(n,t))return;e.uniform3uiv(this.addr,t),zn(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Bn(n,t))return;e.uniform4uiv(this.addr,t),zn(n,t)}}function Eh(e){if(e.version===0)e.compareFunction=kd,e.needsUpdate=!0;return e}function x1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Eh(Hg);else r=Gg;n.setTexture2D(t||r,s)}function y1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Xg,s)}function M1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Eh(Wg);else r=qg;n.setTextureCube(t||r,s)}function S1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Vg,s)}function b1(e){switch(e){case 5126:return s1;case 35664:return r1;case 35665:return a1;case 35666:return o1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return v1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}function w1(e,t){e.uniform1fv(this.addr,t)}function T1(e,t){let n=io(t,this.size,2);e.uniform2fv(this.addr,n)}function A1(e,t){let n=io(t,this.size,3);e.uniform3fv(this.addr,n)}function E1(e,t){let n=io(t,this.size,4);e.uniform4fv(this.addr,n)}function C1(e,t){let n=io(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function R1(e,t){let n=io(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function P1(e,t){let n=io(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function I1(e,t){e.uniform1iv(this.addr,t)}function L1(e,t){e.uniform2iv(this.addr,t)}function D1(e,t){e.uniform3iv(this.addr,t)}function N1(e,t){e.uniform4iv(this.addr,t)}function U1(e,t){e.uniform1uiv(this.addr,t)}function F1(e,t){e.uniform2uiv(this.addr,t)}function O1(e,t){e.uniform3uiv(this.addr,t)}function B1(e,t){e.uniform4uiv(this.addr,t)}function z1(e,t,n){let i=this.cache,s=t.length,r=Ah(n,s);if(!Bn(i,r))e.uniform1iv(this.addr,r),zn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Eh(Hg);else a=Gg;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function k1(e,t,n){let i=this.cache,s=t.length,r=Ah(n,s);if(!Bn(i,r))e.uniform1iv(this.addr,r),zn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Xg,r[a])}function G1(e,t,n){let i=this.cache,s=t.length,r=Ah(n,s);if(!Bn(i,r))e.uniform1iv(this.addr,r),zn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Eh(Wg);else a=qg;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function H1(e,t,n){let i=this.cache,s=t.length,r=Ah(n,s);if(!Bn(i,r))e.uniform1iv(this.addr,r),zn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Vg,r[a])}function W1(e){switch(e){case 5126:return w1;case 35664:return T1;case 35665:return A1;case 35666:return E1;case 35674:return C1;case 35675:return R1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return U1;case 36294:return F1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return H1}}class Yg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b1(t.type)}}class Zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W1(t.type)}}class Jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Mf=/(\w+)(\])?(\[|\.)?/g;function wg(e,t){e.seq.push(t),e.map[t.id]=t}function V1(e,t,n){let i=e.name,s=i.length;Mf.lastIndex=0;while(!0){let r=Mf.exec(i),a=Mf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){wg(n,c===void 0?new Yg(o,e,t):new Zg(o,e,t));break}else{let p=n.map[o];if(p===void 0)p=new Jg(o),wg(n,p);n=p}}}class yl{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);V1(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Tg(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var X1=37297,q1=0;function Y1(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Ag=new At;function Z1(e){zt._getMatrix(Ag,zt.workingColorSpace,e);let t=`mat3( ${Ag.elements.map((n)=>n.toFixed(4))} )`;switch(zt.getTransfer(e)){case Od:return[t,"LinearTransferOETF"];case on:return[t,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Eg(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Y1(e.getShaderSource(t),o)}else return r}function J1(e,t){let n=Z1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $1={[Zo]:"Linear",[Jo]:"Reinhard",[$o]:"Cineon",[Ko]:"ACESFilmic",[jo]:"AgX",[Vr]:"Neutral",[Qo]:"Custom"};function K1(e,t){let n=$1[t];if(n===void 0)return xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var bh=new N;function Q1(){zt.getLuminanceCoefficients(bh);let e=bh.x.toFixed(4),t=bh.y.toFixed(4),n=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function j1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function eM(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function tM(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xl(e){return e!==""}function Cg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(e){return e.replace(nM,iM)}function iM(e,t){let n=Ft[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bf(n)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pg(e){return e.replace(sM,rM)}function rM(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ig(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var aM={[qo]:"SHADOWMAP_TYPE_PCF",[Ya]:"SHADOWMAP_TYPE_VSM"};function oM(e){return aM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lM={[sr]:"ENVMAP_MODE_REFRACTION"};function cM(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return lM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hM={[Nm]:"ENVMAP_BLENDING_MULTIPLY",[Um]:"ENVMAP_BLENDING_MIX",[Fm]:"ENVMAP_BLENDING_ADD"};function uM(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return hM[e.combine]||"ENVMAP_BLENDING_NONE"}function dM(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=oM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=cM(n),p=uM(n),u=j1(n),m=eM(r),g=s.createProgram(),y,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(xl).join(`
`),y.length>0)y+=`
`;if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(xl).join(`
`),v.length>0)v+=`
`}else y=[Ig(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),v=[Ig(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ss?"#define TONE_MAPPING":"",n.toneMapping!==ss?Ft.tonemapping_pars_fragment:"",n.toneMapping!==ss?K1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,J1("linearToOutputTexel",n.outputColorSpace),Q1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xl).join(`
`);if(a=bf(a),a=Cg(a,n),a=Rg(a,n),o=bf(o),o=Cg(o,n),o=Rg(o,n),a=Pg(a),o=Pg(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",n.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v;let E=f+y+a,A=f+v+o,w=Tg(s,s.VERTEX_SHADER,E),R=Tg(s,s.FRAGMENT_SHADER,A);if(s.attachShader(g,w),s.attachShader(g,R),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function P(G){if(e.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",q=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(R)||"",k=F.trim(),J=q.trim(),ae=H.trim(),z=!0,fe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,w,R);else{let Z=Eg(s,w,"vertex"),oe=Eg(s,R,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+k+`
`+Z+`
`+oe)}else if(k!=="")xt("WebGLProgram: Program Info Log:",k);else if(J===""||ae==="")fe=!1;if(fe)G.diagnostics={runnable:z,programLog:k,vertexShader:{log:J,prefix:y},fragmentShader:{log:ae,prefix:v}}}s.deleteShader(w),s.deleteShader(R),_=new yl(s,g),S=tM(s,g)}let _;this.getUniforms=function(){if(_===void 0)P(this);return _};let S;this.getAttributes=function(){if(S===void 0)P(this);return S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=s.getProgramParameter(g,X1);return L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=q1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=R,this}var fM=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Kg(e),t.set(e,n);return n}}class Kg{constructor(e){this.id=fM++,this.code=e,this.usedTimes=0}}function pM(e){return e===Zr||e===Kc||e===Qc}function mM(e,t,n,i,s,r){let a=new rl,o=new $g,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){if(l.add(_),_===0)return"uv";return`uv${_}`}function g(_,S,L,G,F,q){let H=G.fog,k=F.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?G.environment:null,ae=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||J,ae),fe=u[_.type],Z=i.precision;if(_.precision!==null){if(Z=i.getMaxPrecision(_.precision),Z!==_.precision)xt("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead.")}let oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Oe=oe!==void 0?oe.length:0,Ae=0;if(k.morphAttributes.position!==void 0)Ae=1;if(k.morphAttributes.normal!==void 0)Ae=2;if(k.morphAttributes.color!==void 0)Ae=3;let he,ye,Ee,Qe;if(fe){let Ve=ls[fe];he=Ve.vertexShader,ye=Ve.fragmentShader}else{he=_.vertexShader,ye=_.fragmentShader;let Ve=o.getVertexShaderStage(_),Et=o.getFragmentShaderStage(_);o.update(_,Ve,Et),Ee=Ve.id,Qe=Et.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ve=F.isInstancedMesh===!0,ne=F.isBatchedMesh===!0,K=!!_.map,se=!!_.matcap,W=!!z,de=W&&z.isPMREMTexture===!0,I=!!_.aoMap,le=!!_.lightMap,Me=!!_.bumpMap&&_.wireframe===!1,Ce=!!_.normalMap,Ye=!!_.displacementMap,pt=!!_.emissiveMap,$e=!!_.metalnessMap,et=!!_.roughnessMap,O=_.anisotropy>0,It=_.clearcoat>0,yt=_.diffuseRoughness>0,st=_.dispersion>0,Se=_.retroreflectivity>0,Wt=_.iridescence>0,mt=_.sheen>0,lt=_.transmission>0,Lt=O&&!!_.anisotropyMap,C=It&&!!_.clearcoatMap,M=It&&!!_.clearcoatNormalMap,X=It&&!!_.clearcoatRoughnessMap,_e=yt&&!!_.diffuseRoughnessMap,ce=Wt&&!!_.iridescenceMap,Ne=Wt&&!!_.iridescenceThicknessMap,Le=mt&&!!_.sheenColorMap,re=mt&&!!_.sheenRoughnessMap,pe=!!_.specularMap,Be=!!_.specularColorMap,ct=!!_.specularIntensityMap,U=lt&&!!_.transmissionMap,ue=lt&&!!_.thicknessMap,xe=!!_.gradientMap,Pe=!!_.alphaMap,Xe=_.alphaTest>0,De=!!_.alphaHash,Ue=!!_.extensions,Fe=ss;if(_.toneMapped){if(ee===null||ee.isXRRenderTarget===!0)Fe=e.toneMapping}let ht=de?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qe={shaderID:fe,shaderType:_.type,shaderName:_.name,vertexShader:he,fragmentShader:ye,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:Qe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:ne,batchingColor:ne&&F._colorsTexture!==null,instancing:ve,instancingColor:ve&&F.instanceColor!==null,instancingMorph:ve&&F.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:K,matcap:se,envMap:W,envMapMode:W&&z.mapping,envMapPMREM:de,envMapMaxLod:de?ht.length-1:null,envMapSize:de?ht[0].width:null,aoMap:I,lightMap:le,bumpMap:Me,normalMap:Ce,displacementMap:Ye,emissiveMap:pt,normalMapObjectSpace:Ce&&_.normalMapType===Ym,normalMapTangentSpace:Ce&&_.normalMapType===Ud,packedNormalMap:Ce&&_.normalMapType===Ud&&pM(_.normalMap.format),metalnessMap:$e,roughnessMap:et,anisotropy:O,anisotropyMap:Lt,clearcoat:It,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:yt,diffuseRoughnessMap:_e,dispersion:st,retroreflection:Se,iridescence:Wt,iridescenceMap:ce,iridescenceThicknessMap:Ne,sheen:mt,sheenColorMap:Le,sheenRoughnessMap:re,specularMap:pe,specularColorMap:Be,specularIntensityMap:ct,transmission:lt,transmissionMap:U,thicknessMap:ue,gradientMap:xe,opaque:_.transparent===!1&&_.blending===Yo&&_.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Xe,alphaHash:De,combine:_.combine,mapUv:K&&m(_.map.channel),aoMapUv:I&&m(_.aoMap.channel),lightMapUv:le&&m(_.lightMap.channel),bumpMapUv:Me&&m(_.bumpMap.channel),normalMapUv:Ce&&m(_.normalMap.channel),displacementMapUv:Ye&&m(_.displacementMap.channel),emissiveMapUv:pt&&m(_.emissiveMap.channel),metalnessMapUv:$e&&m(_.metalnessMap.channel),roughnessMapUv:et&&m(_.roughnessMap.channel),anisotropyMapUv:Lt&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(_.sheenRoughnessMap.channel),specularMapUv:pe&&m(_.specularMap.channel),specularColorMapUv:Be&&m(_.specularColorMap.channel),specularIntensityMapUv:ct&&m(_.specularIntensityMap.channel),transmissionMapUv:U&&m(_.transmissionMap.channel),thicknessMapUv:ue&&m(_.thicknessMap.channel),alphaMapUv:Pe&&m(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ce||O),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(K||Pe),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&Ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:j,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:Ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter((Ve)=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:K&&_.map.isVideoTexture===!0&&zt.getTransfer(_.map.colorSpace)===on,decodeVideoTextureEmissive:pt&&_.emissiveMap.isVideoTexture===!0&&zt.getTransfer(_.emissiveMap.colorSpace)===on,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ln,flipSided:_.side===Kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ue&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&_.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function y(_){let S=[];if(_.shaderID)S.push(_.shaderID);else S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);if(_.isRawShaderMaterial===!1)v(S,_),f(S,_);return S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){if(a.disableAll(),S.instancing)a.enable(0);if(S.instancingColor)a.enable(1);if(S.instancingMorph)a.enable(2);if(S.matcap)a.enable(3);if(S.envMap)a.enable(4);if(S.normalMapObjectSpace)a.enable(5);if(S.normalMapTangentSpace)a.enable(6);if(S.clearcoat)a.enable(7);if(S.iridescence)a.enable(8);if(S.alphaTest)a.enable(9);if(S.vertexColors)a.enable(10);if(S.vertexAlphas)a.enable(11);if(S.vertexUv1s)a.enable(12);if(S.vertexUv2s)a.enable(13);if(S.vertexUv3s)a.enable(14);if(S.vertexTangents)a.enable(15);if(S.anisotropy)a.enable(16);if(S.alphaHash)a.enable(17);if(S.batching)a.enable(18);if(S.dispersion)a.enable(19);if(S.retroreflection)a.enable(24);if(S.diffuseRoughness)a.enable(25);if(S.batchingColor)a.enable(20);if(S.gradientMap)a.enable(21);if(S.packedNormalMap)a.enable(22);if(S.vertexNormals)a.enable(23);if(_.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reversedDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);if(S.numLightProbeGrids>0)a.enable(22);if(S.hasPositionAttribute)a.enable(23);_.push(a.mask)}function E(_){let S=u[_.type],L;if(S){let G=ls[S];L=zs.clone(G.uniforms)}else L=_.uniforms;return L}function A(_,S){let L=d.get(S);if(L!==void 0)++L.usedTimes;else L=new dM(e,S,_,s),c.push(L),d.set(S,L);return L}function w(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function P(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:E,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:P}}function gM(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function vM(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Lg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Dg(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let m=0;if(u.isInstancedMesh)m+=2;if(u.isSkinnedMesh)m+=1;return m}function o(u,m,g,y,v,f){let E=e[t];if(E===void 0)E={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:v,group:f},e[t]=E;else E.id=u.id,E.object=u,E.geometry=m,E.material=g,E.materialVariant=a(u),E.groupOrder=y,E.renderOrder=u.renderOrder,E.z=v,E.group=f;return t++,E}function l(u,m,g,y,v,f,E){if(E.reversedDepth===!0)v=-v;let A=o(u,m,g,y,v,f);if(g.transmission>0)i.push(A);else if(g.transparent===!0)s.push(A);else n.push(A)}function c(u,m,g,y,v,f){let E=o(u,m,g,y,v,f);if(g.transmission>0)i.unshift(E);else if(g.transparent===!0)s.unshift(E);else n.unshift(E)}function d(u,m){if(n.length>1)n.sort(u||vM);if(i.length>1)i.sort(m||Lg);if(s.length>1)s.sort(m||Lg)}function p(){for(let u=t,m=e.length;u<m;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function _M(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Dg,e.set(i,[a]);else if(s>=r.length)a=new Dg,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function xM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new it};break;case"SpotLight":n={position:new N,direction:new N,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new it,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new it,groundColor:new it};break;case"RectAreaLight":n={color:new it,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=n,n}}}function yM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var MM=0;function SM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function bM(e){let t=new xM,n=yM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Gt,a=new Gt;function o(c){let d=0,p=0,u=0,m=0,g=0,y=0,v=0,f=0,E=0,A=0,w=0,R=0,P=0,_=0,S=0,L=0;c.sort(SM);for(let F=0,q=c.length;F<q;F++){let H=c[F],{color:k,intensity:J,distance:ae}=H,z=null;if(H.shadow&&H.shadow.map)if(H.shadow.map.texture.format===Zr)z=H.shadow.map.texture;else z=H.shadow.map.depthTexture||H.shadow.map.texture;if(H.isAmbientLight)d+=k.r*J,p+=k.g*J,u+=k.b*J;else if(H.isSunLight){let fe=t.get(H);if(fe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Z=H.shadow,oe=n.get(H);oe.shadowIntensity=Z.intensity,oe.shadowBias=Z.bias,oe.shadowNormalBias=Z.normalBias,oe.shadowRadius=Z.radius,oe.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=oe,i.sunShadowMap[g]=z;let Oe=Z.getViewportCount();for(let Ae=0;Ae<Oe;Ae++)i.sunShadowMatrix[y+Ae]=Z.getMatrix(Ae),i.sunShadowCascade[y+Ae]=Z._cascadeData[Ae];y+=Oe,g++}i.sun[m]=fe,m++}else if(H.isDirectionalLight){let fe=t.get(H);if(fe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Z=H.shadow,oe=n.get(H);oe.shadowIntensity=Z.intensity,oe.shadowBias=Z.bias,oe.shadowNormalBias=Z.normalBias,oe.shadowRadius=Z.radius,oe.shadowMapSize=Z.mapSize,i.directionalShadow[v]=oe,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=H.shadow.matrix,R++}i.directional[v]=fe,v++}else if(H.isSpotLight){let fe=t.get(H);fe.position.setFromMatrixPosition(H.matrixWorld),fe.color.copy(k).multiplyScalar(J),fe.distance=ae,fe.coneCos=Math.cos(H.angle),fe.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),fe.decay=H.decay,i.spot[E]=fe;let Z=H.shadow;if(H.map){if(i.spotLightMap[S]=H.map,S++,Z.updateMatrices(H),H.castShadow)L++}if(i.spotLightMatrix[E]=Z.matrix,H.castShadow){let oe=n.get(H);oe.shadowIntensity=Z.intensity,oe.shadowBias=Z.bias,oe.shadowNormalBias=Z.normalBias,oe.shadowRadius=Z.radius,oe.shadowMapSize=Z.mapSize,i.spotShadow[E]=oe,i.spotShadowMap[E]=z,_++}E++}else if(H.isRectAreaLight){let fe=t.get(H);fe.color.copy(k).multiplyScalar(J),fe.halfWidth.set(H.width*0.5,0,0),fe.halfHeight.set(0,H.height*0.5,0),i.rectArea[A]=fe,A++}else if(H.isPointLight){let fe=t.get(H);if(fe.color.copy(H.color).multiplyScalar(H.intensity),fe.distance=H.distance,fe.decay=H.decay,H.castShadow){let Z=H.shadow,oe=n.get(H);oe.shadowIntensity=Z.intensity,oe.shadowBias=Z.bias,oe.shadowNormalBias=Z.normalBias,oe.shadowRadius=Z.radius,oe.shadowMapSize=Z.mapSize,oe.shadowCameraNear=Z.camera.near,oe.shadowCameraFar=Z.camera.far,i.pointShadow[f]=oe,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=H.shadow.matrix,P++}i.point[f]=fe,f++}else if(H.isHemisphereLight){let fe=t.get(H);fe.skyColor.copy(H.color).multiplyScalar(J),fe.groundColor.copy(H.groundColor).multiplyScalar(J),i.hemi[w]=fe,w++}}if(A>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Je.LTC_FLOAT_1,i.rectAreaLTC2=Je.LTC_FLOAT_2;else i.rectAreaLTC1=Je.LTC_HALF_1,i.rectAreaLTC2=Je.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=u;let G=i.hash;if(G.sunLength!==m||G.directionalLength!==v||G.pointLength!==f||G.spotLength!==E||G.rectAreaLength!==A||G.hemiLength!==w||G.numSunShadows!==g||G.numDirectionalShadows!==R||G.numPointShadows!==P||G.numSpotShadows!==_||G.numSpotMaps!==S)i.sun.length=m,i.directional.length=v,i.spot.length=E,i.rectArea.length=A,i.point.length=f,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,G.sunLength=m,G.directionalLength=v,G.pointLength=f,G.spotLength=E,G.rectAreaLength=A,G.hemiLength=w,G.numSunShadows=g,G.numDirectionalShadows=R,G.numPointShadows=P,G.numSpotShadows=_,G.numSpotMaps=S,i.version=MM++}function l(c,d){let p=0,u=0,m=0,g=0,y=0,v=0,f=d.matrixWorldInverse;for(let E=0,A=c.length;E<A;E++){let w=c[E];if(w.isSunLight){let R=i.sun[p];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),p++}else if(w.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),u++}else if(w.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),g++}else if(w.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(w.width*0.5,0,0),R.halfHeight.set(0,w.height*0.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let R=i.point[m];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let R=i.hemi[v];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:i}}function Ng(e){let t=new bM(e),n=[],i=[],s=[];function r(p){d.camera=p,n.length=0,i.length=0,s.length=0}function a(p){if(p.isLightProbeGrid)s.push(p);else n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wM(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Ng(e),t.set(s,[o]);else if(r>=a.length)o=new Ng(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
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
}`,EM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],CM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ug=new Gt,_l=new N,Sf=new N;function RM(e,t,n){let i=new Hr,s=new ge,r=new ge,a=new an,o=new rf,l=new af,c={},d=n.maxTextureSize,p={[Za]:Kn,[Kn]:Za,[Ln]:Ln},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:TM,fragmentShader:AM}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new is(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new We(g,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let f=this.type;this.render=function(P,_,S){if(v.enabled===!1)return;if(v.autoUpdate===!1&&v.needsUpdate===!1)return;if(P.length===0)return;if(this.type===am)xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo;let L=e.getRenderTarget(),G=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),q=e.state;if(q.setBlending(Ps),q.buffers.depth.getReversed()===!0)q.buffers.color.setClear(0,0,0,0);else q.buffers.color.setClear(1,1,1,1);q.buffers.depth.setTest(!0),q.setScissorTest(!1);let H=f!==this.type;if(H)_.traverse(function(k){if(k.material)if(Array.isArray(k.material))k.material.forEach((J)=>J.needsUpdate=!0);else k.material.needsUpdate=!0});for(let k=0,J=P.length;k<J;k++){let ae=P[k],z=ae.shadow;if(z===void 0){xt("WebGLShadowMap:",ae,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let fe=z.getFrameExtents();if(s.multiply(fe),r.copy(z.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/fe.x),s.x=r.x*fe.x,z.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/fe.y),s.y=r.y*fe.y,z.mapSize.y=r.y}let Z=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||H===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===Ya){if(ae.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new xn(s.x,s.y,{format:Zr,type:An,minFilter:On,magFilter:On,generateMipmaps:!1}),z.map.texture.name=ae.name+".shadowMap",z.map.depthTexture=new cr(s.x,s.y,rs),z.map.depthTexture.name=ae.name+".shadowMapDepth",z.map.depthTexture.format=Yr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_i,z.map.depthTexture.magFilter=_i}else{if(ae.isPointLight)z.map=new Th(s.x),z.map.depthTexture=new oh(s.x,ar);else z.map=new xn(s.x,s.y),z.map.depthTexture=new cr(s.x,s.y,ar);if(z.map.depthTexture.name=ae.name+".shadowMap",z.map.depthTexture.format=Yr,this.type===qo)z.map.depthTexture.compareFunction=Z?zd:Bd,z.map.depthTexture.minFilter=On,z.map.depthTexture.magFilter=On;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_i,z.map.depthTexture.magFilter=_i}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let oe=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(ae.isPointLight!==!0)z.updateMatrices(ae,S);let Oe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Ae=0;Ae<oe;Ae++){let he=z.getCamera(Ae);if(ae.isPointLight){let{camera:ye,matrix:Ee}=z,Qe=ae.distance||ye.far;if(Qe!==ye.far)ye.far=Qe,ye.updateProjectionMatrix();_l.setFromMatrixPosition(ae.matrixWorld),ye.position.copy(_l),Sf.copy(ye.position),Sf.add(EM[Ae]),ye.up.copy(CM[Ae]),ye.lookAt(Sf),ye.updateMatrixWorld(),Ee.makeTranslation(-_l.x,-_l.y,-_l.z),Ug.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ug,ye.coordinateSystem,ye.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Ae),e.clear();else{if(Ae===0)e.setRenderTarget(z.map),e.clear();let ye=z.getViewport(Ae);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),q.viewport(a)}i=z.getFrustum(Ae),w(_,S,he,ae,Oe,this.type)}if(z.isPointLightShadow!==!0&&this.type===Ya)E(z,S);z.needsUpdate=!1}f=this.type,v.needsUpdate=!1,e.setRenderTarget(L,G,F)};function E(P,_){let S=t.update(y);if(u.defines.VSM_SAMPLES!==P.blurSamples)u.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new xn(s.x,s.y,{format:Zr,type:An});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(_,null,S,u,y,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value.set(P.map.width,P.map.height),m.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(_,null,S,m,y,null)}function A(P,_,S,L){let G=null,F=S.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(F!==void 0)G=F;else if(G=S.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let q=G.uuid,H=_.uuid,k=c[q];if(k===void 0)k={},c[q]=k;let J=k[H];if(J===void 0)J=G.clone(),k[H]=J,_.addEventListener("dispose",R);G=J}if(G.visible=_.visible,G.wireframe=_.wireframe,L===Ya)G.side=_.shadowSide!==null?_.shadowSide:_.side;else G.side=_.shadowSide!==null?_.shadowSide:p[_.side];if(G.alphaMap=_.alphaMap,G.alphaTest=_.alphaToCoverage===!0?0.5:_.alphaTest,G.map=_.map,G.clipShadows=_.clipShadows,G.clippingPlanes=_.clippingPlanes,G.clipIntersection=_.clipIntersection,G.displacementMap=_.displacementMap,G.displacementScale=_.displacementScale,G.displacementBias=_.displacementBias,G.wireframeLinewidth=_.wireframeLinewidth,G.linewidth=_.linewidth,S.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let q=e.properties.get(G);q.light=S}return G}function w(P,_,S,L,G,F){if(P.visible===!1)return;if(P.layers.test(G)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&F===Ya)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,P.matrixWorld);let k=t.update(P),J=P.material;if(Array.isArray(J)){let ae=k.groups;for(let z=0,fe=ae.length;z<fe;z++){let Z=ae[z],oe=J[Z.materialIndex];if(oe&&oe.visible){let Oe=A(P,oe,L,F);P.onBeforeShadow(e,P,_,S,k,Oe,Z),e.renderBufferDirect(S,null,k,Oe,P,Z),P.onAfterShadow(e,P,_,S,k,Oe,Z)}}}else if(J.visible){let ae=A(P,J,L,F);P.onBeforeShadow(e,P,_,S,k,ae,null),e.renderBufferDirect(S,null,k,ae,P,null),P.onAfterShadow(e,P,_,S,k,ae,null)}}}let H=P.children;for(let k=0,J=H.length;k<J;k++)w(H[k],_,S,L,G,F)}function R(P){P.target.removeEventListener("dispose",R);for(let S in c){let L=c[S],G=P.target.uuid;if(G in L)L[G].dispose(),delete L[G]}}}function PM(e,t){function n(){let U=!1,ue=new an,xe=null,Pe=new an(0,0,0,0);return{setMask:function(Xe){if(xe!==Xe&&!U)e.colorMask(Xe,Xe,Xe,Xe),xe=Xe},setLocked:function(Xe){U=Xe},setClear:function(Xe,De,Ue,Fe,ht){if(ht===!0)Xe*=Fe,De*=Fe,Ue*=Fe;if(ue.set(Xe,De,Ue,Fe),Pe.equals(ue)===!1)e.clearColor(Xe,De,Ue,Fe),Pe.copy(ue)},reset:function(){U=!1,xe=null,Pe.set(-1,0,0,0)}}}function i(){let U=!1,ue=!1,xe=null,Pe=null,Xe=null;return{setReversed:function(De){if(ue!==De){let Ue=t.get("EXT_clip_control");if(De)Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT);else Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);ue=De;let Fe=Xe;Xe=null,this.setClear(Fe)}},getReversed:function(){return ue},setTest:function(De){if(De)j(e.DEPTH_TEST);else ve(e.DEPTH_TEST)},setMask:function(De){if(xe!==De&&!U)e.depthMask(De),xe=De},setFunc:function(De){if(ue)De=ng[De];if(Pe!==De){switch(De){case Em:e.depthFunc(e.NEVER);break;case Cm:e.depthFunc(e.ALWAYS);break;case Rm:e.depthFunc(e.LESS);break;case Ku:e.depthFunc(e.LEQUAL);break;case Pm:e.depthFunc(e.EQUAL);break;case Im:e.depthFunc(e.GEQUAL);break;case Lm:e.depthFunc(e.GREATER);break;case Dm:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Pe=De}},setLocked:function(De){U=De},setClear:function(De){if(Xe!==De){if(Xe=De,ue)De=1-De;e.clearDepth(De)}},reset:function(){U=!1,xe=null,Pe=null,Xe=null,ue=!1}}}function s(){let U=!1,ue=null,xe=null,Pe=null,Xe=null,De=null,Ue=null,Fe=null,ht=null;return{setTest:function(qe){if(!U)if(qe)j(e.STENCIL_TEST);else ve(e.STENCIL_TEST)},setMask:function(qe){if(ue!==qe&&!U)e.stencilMask(qe),ue=qe},setFunc:function(qe,Ve,Et){if(xe!==qe||Pe!==Ve||Xe!==Et)e.stencilFunc(qe,Ve,Et),xe=qe,Pe=Ve,Xe=Et},setOp:function(qe,Ve,Et){if(De!==qe||Ue!==Ve||Fe!==Et)e.stencilOp(qe,Ve,Et),De=qe,Ue=Ve,Fe=Et},setLocked:function(qe){U=qe},setClear:function(qe){if(ht!==qe)e.clearStencil(qe),ht=qe},reset:function(){U=!1,ue=null,xe=null,Pe=null,Xe=null,De=null,Ue=null,Fe=null,ht=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,d={},p={},u={},m=new WeakMap,g=[],y=null,v=!1,f=null,E=null,A=null,w=null,R=null,P=null,_=null,S=new it(0,0,0),L=0,G=!1,F=null,q=null,H=null,k=null,J=null,ae=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,fe=0,Z=e.getParameter(e.VERSION);if(Z.indexOf("WebGL")!==-1)fe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=fe>=1;else if(Z.indexOf("OpenGL ES")!==-1)fe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=fe>=2;let oe=null,Oe={},Ae=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),ye=new an().fromArray(Ae),Ee=new an().fromArray(he);function Qe(U,ue,xe,Pe){let Xe=new Uint8Array(4),De=e.createTexture();e.bindTexture(U,De),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ue=0;Ue<xe;Ue++)if(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)e.texImage3D(ue,0,e.RGBA,1,1,Pe,0,e.RGBA,e.UNSIGNED_BYTE,Xe);else e.texImage2D(ue+Ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Xe);return De}let ee={};ee[e.TEXTURE_2D]=Qe(e.TEXTURE_2D,e.TEXTURE_2D,1),ee[e.TEXTURE_CUBE_MAP]=Qe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[e.TEXTURE_2D_ARRAY]=Qe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ee[e.TEXTURE_3D]=Qe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(e.DEPTH_TEST),a.setFunc(Ku),Ce(!1),Ye(Zu),j(e.CULL_FACE),le(Ps);function j(U){if(d[U]!==!0)e.enable(U),d[U]=!0}function ve(U){if(d[U]!==!1)e.disable(U),d[U]=!1}function ne(U,ue){if(U===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===ue&&u[e.READ_FRAMEBUFFER]===ue)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ue),u[e.DRAW_FRAMEBUFFER]=ue,u[e.READ_FRAMEBUFFER]=ue,!0}if(u[U]===ue)return!1;return e.bindFramebuffer(U,ue),u[U]=ue,!0}function K(U){if(U===e.FRAMEBUFFER)U=e.DRAW_FRAMEBUFFER;return u[U]||null}function se(U,ue){let xe=g,Pe=!1;if(U){if(xe=m.get(ue),xe===void 0)xe=[],m.set(ue,xe);let Xe=U.textures;if(xe.length!==Xe.length||xe[0]!==e.COLOR_ATTACHMENT0){for(let De=0,Ue=Xe.length;De<Ue;De++)xe[De]=e.COLOR_ATTACHMENT0+De;xe.length=Xe.length,Pe=!0}}else if(xe[0]!==e.BACK)xe[0]=e.BACK,Pe=!0;if(Pe)e.drawBuffers(xe)}function W(U){if(y!==U)return e.useProgram(U),y=U,!0;return!1}let de={[Ja]:e.FUNC_ADD,[lm]:e.FUNC_SUBTRACT,[cm]:e.FUNC_REVERSE_SUBTRACT};de[hm]=e.MIN,de[um]=e.MAX;let I={[dm]:e.ZERO,[fm]:e.ONE,[pm]:e.SRC_COLOR,[gm]:e.SRC_ALPHA,[Sm]:e.SRC_ALPHA_SATURATE,[ym]:e.DST_COLOR,[_m]:e.DST_ALPHA,[mm]:e.ONE_MINUS_SRC_COLOR,[vm]:e.ONE_MINUS_SRC_ALPHA,[Mm]:e.ONE_MINUS_DST_COLOR,[xm]:e.ONE_MINUS_DST_ALPHA,[bm]:e.CONSTANT_COLOR,[wm]:e.ONE_MINUS_CONSTANT_COLOR,[Tm]:e.CONSTANT_ALPHA,[Am]:e.ONE_MINUS_CONSTANT_ALPHA};function le(U,ue,xe,Pe,Xe,De,Ue,Fe,ht,qe){if(U===Ps){if(v===!0)ve(e.BLEND),v=!1;return}if(v===!1)j(e.BLEND),v=!0;if(U!==om){if(U!==f||qe!==G){if(E!==Ja||R!==Ja)e.blendEquation(e.FUNC_ADD),E=Ja,R=Ja;if(qe)switch(U){case Yo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ut:e.blendFunc(e.ONE,e.ONE);break;case Ju:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $u:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_t("WebGLState: Invalid blending: ",U);break}else switch(U){case Yo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ut:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ju:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $u:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",U);break}A=null,w=null,P=null,_=null,S.set(0,0,0),L=0,f=U,G=qe}return}if(Xe=Xe||ue,De=De||xe,Ue=Ue||Pe,ue!==E||Xe!==R)e.blendEquationSeparate(de[ue],de[Xe]),E=ue,R=Xe;if(xe!==A||Pe!==w||De!==P||Ue!==_)e.blendFuncSeparate(I[xe],I[Pe],I[De],I[Ue]),A=xe,w=Pe,P=De,_=Ue;if(Fe.equals(S)===!1||ht!==L)e.blendColor(Fe.r,Fe.g,Fe.b,ht),S.copy(Fe),L=ht;f=U,G=!1}function Me(U,ue){U.side===Ln?ve(e.CULL_FACE):j(e.CULL_FACE);let xe=U.side===Kn;if(ue)xe=!xe;Ce(xe),U.blending===Yo&&U.transparent===!1?le(Ps):le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Pe=U.stencilWrite;if(o.setTest(Pe),Pe)o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass);$e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(U){if(F!==U){if(U)e.frontFace(e.CW);else e.frontFace(e.CCW);F=U}}function Ye(U){if(U!==sm){if(j(e.CULL_FACE),U!==q)if(U===Zu)e.cullFace(e.BACK);else if(U===rm)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ve(e.CULL_FACE);q=U}function pt(U){if(U!==H){if(z)e.lineWidth(U);H=U}}function $e(U,ue,xe){if(U){if(j(e.POLYGON_OFFSET_FILL),k!==ue||J!==xe){if(k=ue,J=xe,a.getReversed())ue=-ue,xe=-xe;e.polygonOffset(ue,xe)}}else ve(e.POLYGON_OFFSET_FILL)}function et(U){if(U)j(e.SCISSOR_TEST);else ve(e.SCISSOR_TEST)}function O(U){if(U===void 0)U=e.TEXTURE0+ae-1;if(oe!==U)e.activeTexture(U),oe=U}function It(U,ue,xe){if(xe===void 0)if(oe===null)xe=e.TEXTURE0+ae-1;else xe=oe;let Pe=Oe[xe];if(Pe===void 0)Pe={type:void 0,texture:void 0},Oe[xe]=Pe;if(Pe.type!==U||Pe.texture!==ue){if(oe!==xe)e.activeTexture(xe),oe=xe;e.bindTexture(U,ue||ee[U]),Pe.type=U,Pe.texture=ue}}function yt(){let U=Oe[oe];if(U!==void 0&&U.type!==void 0)e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0}function st(){try{e.compressedTexImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function Wt(){try{e.texSubImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function mt(){try{e.texSubImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function lt(){try{e.compressedTexSubImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function C(){try{e.texStorage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function M(){try{e.texStorage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function X(){try{e.texImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function _e(){try{e.texImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function ce(U){if(p[U]!==void 0)return p[U];else return e.getParameter(U)}function Ne(U,ue){if(p[U]!==ue)e.pixelStorei(U,ue),p[U]=ue}function Le(U){if(ye.equals(U)===!1)e.scissor(U.x,U.y,U.z,U.w),ye.copy(U)}function re(U){if(Ee.equals(U)===!1)e.viewport(U.x,U.y,U.z,U.w),Ee.copy(U)}function pe(U,ue){let xe=c.get(ue);if(xe===void 0)xe=new WeakMap,c.set(ue,xe);let Pe=xe.get(U);if(Pe===void 0)Pe=e.getUniformBlockIndex(ue,U.name),e.uniformBlockBinding(ue,Pe,Pe),xe.set(U,Pe)}function Be(U,ue,xe){let Xe=c.get(ue).get(U);if(l[Xe]!==xe)e.bindBufferBase(e.UNIFORM_BUFFER,Xe,xe),l[Xe]=xe}function ct(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},p={},oe=null,Oe={},u={},l={},m=new WeakMap,g=[],y=null,v=!1,f=null,E=null,A=null,w=null,R=null,P=null,_=null,S=new it(0,0,0),L=0,G=!1,F=null,q=null,H=null,k=null,J=null,ye.set(0,0,e.canvas.width,e.canvas.height),Ee.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ve,bindFramebuffer:ne,getBoundFramebuffer:K,drawBuffers:se,useProgram:W,setBlending:le,setMaterial:Me,setFlipSided:Ce,setCullFace:Ye,setLineWidth:pt,setPolygonOffset:$e,setScissorTest:et,activeTexture:O,bindTexture:It,unbindTexture:yt,compressedTexImage2D:st,compressedTexImage3D:Se,texImage2D:X,texImage3D:_e,pixelStorei:Ne,getParameter:ce,updateUBOMapping:pe,uniformBlockBinding:Be,texStorage2D:C,texStorage3D:M,texSubImage2D:Wt,texSubImage3D:mt,compressedTexSubImage2D:lt,compressedTexSubImage3D:Lt,scissor:Le,viewport:re,reset:ct}}function IM(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,d=new WeakMap,p=new Set,u,m=new WeakMap,g=new Set,y=new FinalizationRegistry((C)=>g.delete(C)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function f(C,M){return v?new OffscreenCanvas(C,M):Ho("canvas")}function E(C,M,X){let _e=1,ce=Lt(C);if(ce.width>X||ce.height>X)_e=X/Math.max(ce.width,ce.height);if(_e<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ne=Math.floor(_e*ce.width),Le=Math.floor(_e*ce.height);if(u===void 0)u=f(Ne,Le);let re=M?f(Ne,Le):u;return re.width=Ne,re.height=Le,re.getContext("2d").drawImage(C,0,0,Ne,Le),xt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Ne+"x"+Le+")."),re}else{if("data"in C)xt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+").");return C}return C}function A(C){if(C.type===rs&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function w(C){e.generateMipmap(C)}function R(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function P(C,M,X,_e,ce,Ne=!1){if(C!==null){if(e[C]!==void 0)return e[C];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Le;if(_e){if(Le=t.get("EXT_texture_norm16"),!Le)xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let re=M;if(M===e.RED){if(X===e.FLOAT)re=e.R32F;if(X===e.HALF_FLOAT)re=e.R16F;if(X===e.UNSIGNED_BYTE)re=e.R8;if(X===e.UNSIGNED_SHORT&&Le)re=Le.R16_EXT;if(X===e.SHORT&&Le)re=Le.R16_SNORM_EXT}if(M===e.RED_INTEGER){if(X===e.UNSIGNED_BYTE)re=e.R8UI;if(X===e.UNSIGNED_SHORT)re=e.R16UI;if(X===e.UNSIGNED_INT)re=e.R32UI;if(X===e.BYTE)re=e.R8I;if(X===e.SHORT)re=e.R16I;if(X===e.INT)re=e.R32I}if(M===e.RG){if(X===e.FLOAT)re=e.RG32F;if(X===e.HALF_FLOAT)re=e.RG16F;if(X===e.UNSIGNED_BYTE)re=e.RG8;if(X===e.UNSIGNED_SHORT&&Le)re=Le.RG16_EXT;if(X===e.SHORT&&Le)re=Le.RG16_SNORM_EXT}if(M===e.RG_INTEGER){if(X===e.UNSIGNED_BYTE)re=e.RG8UI;if(X===e.UNSIGNED_SHORT)re=e.RG16UI;if(X===e.UNSIGNED_INT)re=e.RG32UI;if(X===e.BYTE)re=e.RG8I;if(X===e.SHORT)re=e.RG16I;if(X===e.INT)re=e.RG32I}if(M===e.RGB_INTEGER){if(X===e.UNSIGNED_BYTE)re=e.RGB8UI;if(X===e.UNSIGNED_SHORT)re=e.RGB16UI;if(X===e.UNSIGNED_INT)re=e.RGB32UI;if(X===e.BYTE)re=e.RGB8I;if(X===e.SHORT)re=e.RGB16I;if(X===e.INT)re=e.RGB32I}if(M===e.RGBA_INTEGER){if(X===e.UNSIGNED_BYTE)re=e.RGBA8UI;if(X===e.UNSIGNED_SHORT)re=e.RGBA16UI;if(X===e.UNSIGNED_INT)re=e.RGBA32UI;if(X===e.BYTE)re=e.RGBA8I;if(X===e.SHORT)re=e.RGBA16I;if(X===e.INT)re=e.RGBA32I}if(M===e.RGB){if(X===e.UNSIGNED_SHORT&&Le)re=Le.RGB16_EXT;if(X===e.SHORT&&Le)re=Le.RGB16_SNORM_EXT;if(X===e.UNSIGNED_INT_5_9_9_9_REV)re=e.RGB9_E5;if(X===e.UNSIGNED_INT_10F_11F_11F_REV)re=e.R11F_G11F_B10F}if(M===e.RGBA){let pe=Ne?Od:zt.getTransfer(ce);if(X===e.FLOAT)re=e.RGBA32F;if(X===e.HALF_FLOAT)re=e.RGBA16F;if(X===e.UNSIGNED_BYTE)re=pe===on?e.SRGB8_ALPHA8:e.RGBA8;if(X===e.UNSIGNED_SHORT&&Le)re=Le.RGBA16_EXT;if(X===e.SHORT&&Le)re=Le.RGBA16_SNORM_EXT;if(X===e.UNSIGNED_SHORT_4_4_4_4)re=e.RGBA4;if(X===e.UNSIGNED_SHORT_5_5_5_1)re=e.RGB5_A1}if(re===e.R16F||re===e.R32F||re===e.RG16F||re===e.RG32F||re===e.RGBA16F||re===e.RGBA32F)t.get("EXT_color_buffer_float");return re}function _(C,M){let X;if(C){if(M===null||M===ar||M===qr)X=e.DEPTH24_STENCIL8;else if(M===rs)X=e.DEPTH32F_STENCIL8;else if(M===nl)X=e.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===ar||M===qr)X=e.DEPTH_COMPONENT24;else if(M===rs)X=e.DEPTH_COMPONENT32F;else if(M===nl)X=e.DEPTH_COMPONENT16;return X}function S(C,M){if(A(C)===!0||C.isFramebufferTexture&&C.minFilter!==_i&&C.minFilter!==On)return Math.log2(Math.max(M.width,M.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return M.mipmaps.length;else return 1}function L(C){let M=new WeakRef(C);i.get(C).__ref=M,g.add(M),y.register(C,M,M)}function G(C){let M=i.get(C).__ref;if(M===void 0)return;g.delete(M),y.unregister(M)}function F(C){H(C.target)}function q(C){k(C.target)}function H(C){if(C.removeEventListener("dispose",F),G(C),ae(C),C.isVideoTexture)d.delete(C);if(C.isHTMLTexture)p.delete(C)}function k(C){C.removeEventListener("dispose",q),G(C),fe(C)}function J(){for(let C of g){let M=C.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)k(M);else H(M)}g.clear(),p.clear()}function ae(C){let M=i.get(C);if(M.__webglInit===void 0)return;let X=C.source,_e=m.get(X);if(_e){let ce=_e[M.__cacheKey];if(ce.usedTimes--,ce.usedTimes===0)z(C);if(Object.keys(_e).length===0)m.delete(X)}i.remove(C)}function z(C){let M=i.get(C);e.deleteTexture(M.__webglTexture);let X=C.source,_e=m.get(X);delete _e[M.__cacheKey],a.memory.textures--}function fe(C){let M=i.get(C);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C)H(X);if(C.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(M.__webglFramebuffer[ce]))for(let Ne=0;Ne<M.__webglFramebuffer[ce].length;Ne++)e.deleteFramebuffer(M.__webglFramebuffer[ce][Ne]);else e.deleteFramebuffer(M.__webglFramebuffer[ce]);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer[ce])}else{if(Array.isArray(M.__webglFramebuffer))for(let ce=0;ce<M.__webglFramebuffer.length;ce++)e.deleteFramebuffer(M.__webglFramebuffer[ce]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)e.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let ce=0;ce<M.__webglColorRenderbuffer.length;ce++)if(M.__webglColorRenderbuffer[ce])e.deleteRenderbuffer(M.__webglColorRenderbuffer[ce])}if(M.__webglDepthRenderbuffer)e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let _e=C.textures;for(let ce=0,Ne=_e.length;ce<Ne;ce++){let Le=i.get(_e[ce]);if(Le.__webglTexture)e.deleteTexture(Le.__webglTexture),a.memory.textures--;i.remove(_e[ce])}i.remove(C)}let Z=0;function oe(){Z=0}function Oe(){return Z}function Ae(C){Z=C}function he(){let C=Z;if(C>=s.maxTextures)xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,C}function ye(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Ee(C,M){let X=i.get(C);if(C.isVideoTexture)mt(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let _e=C.image;if(_e===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(X,C,M);return}}else if(C.isExternalTexture)X.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+M)}function Qe(C,M){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){le(X,C,M);return}else if(C.isExternalTexture)X.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+M)}function ee(C,M){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){le(X,C,M);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+M)}function j(C,M){let X=i.get(C);if(C.version>0&&X.__version!==C.version){Me(X,C,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+M)}let ve={[Om]:e.REPEAT,[Xc]:e.CLAMP_TO_EDGE,[Bm]:e.MIRRORED_REPEAT},ne={[_i]:e.NEAREST,[qc]:e.NEAREST_MIPMAP_NEAREST,[Qu]:e.NEAREST_MIPMAP_LINEAR,[On]:e.LINEAR,[zm]:e.LINEAR_MIPMAP_NEAREST,[rr]:e.LINEAR_MIPMAP_LINEAR},K={[Zm]:e.NEVER,[kd]:e.ALWAYS,[Jm]:e.LESS,[Bd]:e.LEQUAL,[$m]:e.EQUAL,[zd]:e.GEQUAL,[Km]:e.GREATER,[Qm]:e.NOTEQUAL};function se(C,M){let{magFilter:X,minFilter:_e}=M;if(M.type===rs&&M.format!==Yr&&M.format!==Ls&&t.has("OES_texture_float_linear")===!1){if(X!==_i||_e!==_i&&_e!==qc)bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");X=_i,_e=_e!==_i&&_e!==On&&M.mipmaps.length>0?qc:_i}if(e.texParameteri(C,e.TEXTURE_WRAP_S,ve[M.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ve[M.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,ve[M.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,ne[X]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,ne[_e]),M.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,K[M.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_i)return;if(M.minFilter!==Qu&&M.minFilter!==rr)return;if(M.type===rs&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ce=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function W(C,M){let X=!1;if(C.__webglInit===void 0)C.__webglInit=!0,M.addEventListener("dispose",F),L(M);let _e=M.source,ce=m.get(_e);if(ce===void 0)ce={},m.set(_e,ce);let Ne=ye(M);if(Ne!==C.__cacheKey){if(ce[Ne]===void 0)ce[Ne]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,X=!0;ce[Ne].usedTimes++;let Le=ce[C.__cacheKey];if(Le!==void 0){if(ce[C.__cacheKey].usedTimes--,Le.usedTimes===0)z(M)}C.__cacheKey=Ne,C.__webglTexture=ce[Ne].texture}return X}function de(C,M,X){return Math.floor(Math.floor(C/X)/M)}function I(C,M,X,_e){let Ne=C.updateRanges;if(Ne.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,X,_e,M.data);else{Ne.sort((ct,U)=>ct.start-U.start);let Le=0;for(let ct=1;ct<Ne.length;ct++){let U=Ne[Le],ue=Ne[ct],xe=U.start+U.count,Pe=de(ue.start,M.width,4),Xe=de(U.start,M.width,4);if(ue.start<=xe+1&&Pe===Xe&&de(ue.start+ue.count-1,M.width,4)===Pe)U.count=Math.max(U.count,ue.start+ue.count-U.start);else++Le,Ne[Le]=ue}Ne.length=Le+1;let re=n.getParameter(e.UNPACK_ROW_LENGTH),pe=n.getParameter(e.UNPACK_SKIP_PIXELS),Be=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let ct=0,U=Ne.length;ct<U;ct++){let ue=Ne[ct],xe=Math.floor(ue.start/4),Pe=Math.ceil(ue.count/4),Xe=xe%M.width,De=Math.floor(xe/M.width),Ue=Pe,Fe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,De),n.texSubImage2D(e.TEXTURE_2D,0,Xe,De,Ue,1,X,_e,M.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,re),n.pixelStorei(e.UNPACK_SKIP_PIXELS,pe),n.pixelStorei(e.UNPACK_SKIP_ROWS,Be)}}function le(C,M,X){let _e=e.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)_e=e.TEXTURE_2D_ARRAY;if(M.isData3DTexture)_e=e.TEXTURE_3D;let ce=W(C,M),Ne=M.source;n.bindTexture(_e,C.__webglTexture,e.TEXTURE0+X);let Le=i.get(Ne);if(Ne.version!==Le.__version||ce===!0){if(n.activeTexture(e.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Fe=zt.getPrimaries(zt.workingColorSpace),ht=M.colorSpace===Jr?null:zt.getPrimaries(M.colorSpace),qe=M.colorSpace===Jr||Fe===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let pe=E(M.image,!1,s.maxTextureSize);pe=lt(M,pe);let Be=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),U=P(M.internalFormat,Be,ct,M.normalized,M.colorSpace,M.isVideoTexture);se(_e,M);let ue,xe=M.mipmaps,Pe=M.isVideoTexture!==!0,Xe=Le.__version===void 0||ce===!0,De=Ne.dataReady,Ue=S(M,pe);if(M.isDepthTexture){if(U=_(M.format===Ls,M.type),Xe)if(Pe)n.texStorage2D(e.TEXTURE_2D,1,U,pe.width,pe.height);else n.texImage2D(e.TEXTURE_2D,0,U,pe.width,pe.height,0,Be,ct,null)}else if(M.isDataTexture)if(xe.length>0){if(Pe&&Xe)n.texStorage2D(e.TEXTURE_2D,Ue,U,xe[0].width,xe[0].height);for(let Fe=0,ht=xe.length;Fe<ht;Fe++)if(ue=xe[Fe],Pe){if(De)n.texSubImage2D(e.TEXTURE_2D,Fe,0,0,ue.width,ue.height,Be,ct,ue.data)}else n.texImage2D(e.TEXTURE_2D,Fe,U,ue.width,ue.height,0,Be,ct,ue.data);M.generateMipmaps=!1}else if(Pe){if(Xe)n.texStorage2D(e.TEXTURE_2D,Ue,U,pe.width,pe.height);if(De)I(M,pe,Be,ct)}else n.texImage2D(e.TEXTURE_2D,0,U,pe.width,pe.height,0,Be,ct,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(Pe&&Xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,U,xe[0].width,xe[0].height,pe.depth);for(let Fe=0,ht=xe.length;Fe<ht;Fe++)if(ue=xe[Fe],M.format!==Is)if(Be!==null)if(Pe){if(De)if(M.layerUpdates.size>0){let qe=yf(ue.width,ue.height,M.format,M.type);for(let Ve of M.layerUpdates){let Et=ue.data.subarray(Ve*qe/ue.data.BYTES_PER_ELEMENT,(Ve+1)*qe/ue.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Fe,0,0,Ve,ue.width,ue.height,1,Be,Et)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Fe,0,0,0,ue.width,ue.height,pe.depth,Be,ue.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Fe,U,ue.width,ue.height,pe.depth,0,ue.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Pe){if(De)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Fe,0,0,0,ue.width,ue.height,pe.depth,Be,ct,ue.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Fe,U,ue.width,ue.height,pe.depth,0,Be,ct,ue.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(Pe&&Xe)n.texStorage2D(e.TEXTURE_2D,Ue,U,xe[0].width,xe[0].height);for(let Fe=0,ht=xe.length;Fe<ht;Fe++)if(ue=xe[Fe],M.format!==Is)if(Be!==null)if(Pe){if(De)n.compressedTexSubImage2D(e.TEXTURE_2D,Fe,0,0,ue.width,ue.height,Be,ue.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Fe,U,ue.width,ue.height,0,ue.data);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Pe){if(De)n.texSubImage2D(e.TEXTURE_2D,Fe,0,0,ue.width,ue.height,Be,ct,ue.data)}else n.texImage2D(e.TEXTURE_2D,Fe,U,ue.width,ue.height,0,Be,ct,ue.data)}else if(M.isDataArrayTexture)if(Pe){if(Xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,U,pe.width,pe.height,pe.depth);if(De)if(M.layerUpdates.size>0){let Fe=yf(pe.width,pe.height,M.format,M.type);for(let ht of M.layerUpdates){let qe=pe.data.subarray(ht*Fe/pe.data.BYTES_PER_ELEMENT,(ht+1)*Fe/pe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ht,pe.width,pe.height,1,Be,ct,qe)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Be,ct,pe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,U,pe.width,pe.height,pe.depth,0,Be,ct,pe.data);else if(M.isData3DTexture)if(Pe){if(Xe)n.texStorage3D(e.TEXTURE_3D,Ue,U,pe.width,pe.height,pe.depth);if(De)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Be,ct,pe.data)}else n.texImage3D(e.TEXTURE_3D,0,U,pe.width,pe.height,pe.depth,0,Be,ct,pe.data);else if(M.isFramebufferTexture){if(Xe)if(Pe)n.texStorage2D(e.TEXTURE_2D,Ue,U,pe.width,pe.height);else{let Fe=pe.width,ht=pe.height;for(let qe=0;qe<Ue;qe++)n.texImage2D(e.TEXTURE_2D,qe,U,Fe,ht,0,Be,ct,null),Fe>>=1,ht>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Fe=e.canvas;if(Fe.getAttribute("content")!=="drawable")Fe.setAttribute("content","drawable");if(!pe.hasAttribute("drawable"))pe.setAttribute("drawable","");if(pe.parentNode!==Fe){Fe.appendChild(pe),p.add(M),Fe.onpaint=(Et)=>{let bn=Et.changedElements;for(let ei of p)if(bn.includes(ei.image))ei.needsUpdate=!0},Fe.requestPaint();return}let ht;try{ht=Fe.getElementImageDefaultSize(pe)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;Fe.requestPaint();return}let qe=Math.ceil(ht.width),Ve=Math.ceil(ht.height);if(qe===0||Ve===0)return;if(Xe||C.__width!==qe||C.__height!==Ve)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,qe,Ve,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=qe,C.__height=Ve;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,pe,{width:qe,height:Ve}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Pe&&Xe){let Fe=Lt(xe[0]);n.texStorage2D(e.TEXTURE_2D,Ue,U,Fe.width,Fe.height)}for(let Fe=0,ht=xe.length;Fe<ht;Fe++)if(ue=xe[Fe],Pe){if(De)n.texSubImage2D(e.TEXTURE_2D,Fe,0,0,Be,ct,ue)}else n.texImage2D(e.TEXTURE_2D,Fe,U,Be,ct,ue);M.generateMipmaps=!1}else if(Pe){if(Xe){let Fe=Lt(pe);n.texStorage2D(e.TEXTURE_2D,Ue,U,Fe.width,Fe.height)}if(De)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Be,ct,pe)}else n.texImage2D(e.TEXTURE_2D,0,U,Be,ct,pe);if(A(M)&&M.mipmapsAutoUpdate===!0)w(_e);if(Le.__version=Ne.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function Me(C,M,X){if(M.image.length!==6)return;let _e=W(C,M),ce=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+X);let Ne=i.get(ce);if(ce.version!==Ne.__version||_e===!0){n.activeTexture(e.TEXTURE0+X);let Le=zt.getPrimaries(zt.workingColorSpace),re=M.colorSpace===Jr?null:zt.getPrimaries(M.colorSpace),pe=M.colorSpace===Jr||Le===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Be=M.isCompressedTexture||M.image[0].isCompressedTexture,ct=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Ve=0;Ve<6;Ve++){if(!Be&&!ct)U[Ve]=E(M.image[Ve],!0,s.maxCubemapSize);else U[Ve]=ct?M.image[Ve].image:M.image[Ve];U[Ve]=lt(M,U[Ve])}let ue=U[0],xe=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),Xe=P(M.internalFormat,xe,Pe,M.normalized,M.colorSpace),De=M.isVideoTexture!==!0,Ue=Ne.__version===void 0||_e===!0,Fe=ce.dataReady,ht=S(M,ue);se(e.TEXTURE_CUBE_MAP,M);let qe;if(M.isDepthTexture){if(Xe=_(M.format===Ls,M.type),Ue)if(De)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Xe,ue.width,ue.height);else for(let Ve=0;Ve<6;Ve++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Xe,ue.width,ue.height,0,xe,Pe,null)}else if(Be){if(De&&Ue)n.texStorage2D(e.TEXTURE_CUBE_MAP,ht,Xe,ue.width,ue.height);for(let Ve=0;Ve<6;Ve++){qe=U[Ve].mipmaps;for(let Et=0;Et<qe.length;Et++){let bn=qe[Et];if(M.format!==Is)if(xe!==null)if(De){if(Fe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et,0,0,bn.width,bn.height,xe,bn.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et,Xe,bn.width,bn.height,0,bn.data);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(De){if(Fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et,0,0,bn.width,bn.height,xe,Pe,bn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et,Xe,bn.width,bn.height,0,xe,Pe,bn.data)}}}else{if(qe=M.mipmaps,De&&Ue){if(qe.length>0)ht++;let Ve=Lt(U[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ht,Xe,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(ct){if(De){if(Fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,U[Ve].width,U[Ve].height,xe,Pe,U[Ve].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Xe,U[Ve].width,U[Ve].height,0,xe,Pe,U[Ve].data);for(let Et=0;Et<qe.length;Et++){let ei=qe[Et].image[Ve].image;if(De){if(Fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et+1,0,0,ei.width,ei.height,xe,Pe,ei.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et+1,Xe,ei.width,ei.height,0,xe,Pe,ei.data)}}else{if(De){if(Fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,xe,Pe,U[Ve])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Xe,xe,Pe,U[Ve]);for(let Et=0;Et<qe.length;Et++){let bn=qe[Et];if(De){if(Fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et+1,0,0,xe,Pe,bn.image[Ve])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Et+1,Xe,xe,Pe,bn.image[Ve])}}}if(A(M)&&M.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(Ne.__version=ce.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function Ce(C,M,X,_e,ce,Ne){let Le=r.convert(X.format,X.colorSpace),re=r.convert(X.type),pe=P(X.internalFormat,Le,re,X.normalized,X.colorSpace),Be=i.get(M),ct=i.get(X);if(ct.__renderTarget=M,!Be.__hasExternalTextures){let U=Math.max(1,M.width>>Ne),ue=Math.max(1,M.height>>Ne);if(ce===e.TEXTURE_3D||ce===e.TEXTURE_2D_ARRAY)n.texImage3D(ce,Ne,pe,U,ue,M.depth,0,Le,re,null);else n.texImage2D(ce,Ne,pe,U,ue,0,Le,re,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),Wt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,ce,ct.__webglTexture,0,Se(M));else if(ce===e.TEXTURE_2D||ce>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,_e,ce,ct.__webglTexture,Ne);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ye(C,M,X){if(e.bindRenderbuffer(e.RENDERBUFFER,C),M.depthBuffer){let _e=M.depthTexture,ce=_e&&_e.isDepthTexture?_e.type:null,Ne=_(M.stencilBuffer,ce),Le=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Wt(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(M),Ne,M.width,M.height);else if(X)e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(M),Ne,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,Ne,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Le,e.RENDERBUFFER,C)}else{let _e=M.textures;for(let ce=0;ce<_e.length;ce++){let Ne=_e[ce],Le=r.convert(Ne.format,Ne.colorSpace),re=r.convert(Ne.type),pe=P(Ne.internalFormat,Le,re,Ne.normalized,Ne.colorSpace);if(Wt(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(M),pe,M.width,M.height);else if(X)e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(M),pe,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,pe,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pt(C,M,X){let _e=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(M.depthTexture);ce.__renderTarget=M;let Ne=_e?M.depthTexture.image[0]:M.depthTexture.image;if(!ce.__webglTexture||Ne.width!==M.width||Ne.height!==M.height)Ne.width=M.width,Ne.height=M.height,M.depthTexture.needsUpdate=!0;if(_e)j(M.depthTexture,0);else Ee(M.depthTexture,0);let Le=ce.__webglTexture,re=Se(M),pe=_e?e.TEXTURE_CUBE_MAP_POSITIVE_X+X:e.TEXTURE_2D,Be=M.depthTexture.format===Ls?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Yr)if(Wt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Be,pe,Le,0,re);else e.framebufferTexture2D(e.FRAMEBUFFER,Be,pe,Le,0);else if(M.depthTexture.format===Ls)if(Wt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Be,pe,Le,0,re);else e.framebufferTexture2D(e.FRAMEBUFFER,Be,pe,Le,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(C){let M=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let _e=C.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(_e){let ce=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,_e.removeEventListener("dispose",ce)};_e.addEventListener("dispose",ce),M.__depthDisposeCallback=ce}M.__boundDepthTexture=_e}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let _e=0;_e<6;_e++)pt(M.__webglFramebuffer[_e],C,_e);else if(C.texture.mipmaps.length>0)pt(M.__webglFramebuffer[0],C,0);else pt(M.__webglFramebuffer,C,0);else if(X){M.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[_e]),M.__webglDepthbuffer[_e]===void 0)M.__webglDepthbuffer[_e]=e.createRenderbuffer(),Ye(M.__webglDepthbuffer[_e],C,!1);else{let ce=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ne=M.__webglDepthbuffer[_e];e.bindRenderbuffer(e.RENDERBUFFER,Ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,Ne)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Ye(M.__webglDepthbuffer,C,!1);else{let ce=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ne=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,Ne)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function et(C,M,X){let _e=i.get(C);if(M!==void 0)Ce(_e.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(X!==void 0)$e(C)}function O(C){let M=C.texture,X=i.get(C),_e=i.get(M);C.addEventListener("dispose",q),L(C);let ce=C.textures,Ne=C.isWebGLCubeRenderTarget===!0,Le=ce.length>1;if(!Le){if(_e.__webglTexture===void 0)_e.__webglTexture=e.createTexture();_e.__version=M.version,a.memory.textures++}if(Ne){X.__webglFramebuffer=[];for(let re=0;re<6;re++)if(M.mipmaps.length>0){X.__webglFramebuffer[re]=[];for(let pe=0;pe<M.mipmaps.length;pe++)X.__webglFramebuffer[re][pe]=e.createFramebuffer()}else X.__webglFramebuffer[re]=e.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let re=0;re<M.mipmaps.length;re++)X.__webglFramebuffer[re]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(Le)for(let re=0,pe=ce.length;re<pe;re++){let Be=i.get(ce[re]);if(Be.__webglTexture===void 0)Be.__webglTexture=e.createTexture(),a.memory.textures++}if(C.samples>0&&Wt(C)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let re=0;re<ce.length;re++){let pe=ce[re];X.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[re]);let Be=r.convert(pe.format,pe.colorSpace),ct=r.convert(pe.type),U=P(pe.internalFormat,Be,ct,pe.normalized,pe.colorSpace,C.isXRRenderTarget===!0),ue=Se(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,U,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,X.__webglColorRenderbuffer[re])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)X.__webglDepthRenderbuffer=e.createRenderbuffer(),Ye(X.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ne){n.bindTexture(e.TEXTURE_CUBE_MAP,_e.__webglTexture),se(e.TEXTURE_CUBE_MAP,M);for(let re=0;re<6;re++)if(M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)Ce(X.__webglFramebuffer[re][pe],C,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,pe);else Ce(X.__webglFramebuffer[re],C,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);if(A(M))w(e.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}else if(Le){for(let re=0,pe=ce.length;re<pe;re++){let Be=ce[re],ct=i.get(Be),U=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)U=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(U,ct.__webglTexture),se(U,Be),Ce(X.__webglFramebuffer,C,Be,e.COLOR_ATTACHMENT0+re,U,0),A(Be))w(U)}n.unbindTexture()}else{let re=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)re=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(re,_e.__webglTexture),se(re,M),M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)Ce(X.__webglFramebuffer[pe],C,M,e.COLOR_ATTACHMENT0,re,pe);else Ce(X.__webglFramebuffer,C,M,e.COLOR_ATTACHMENT0,re,0);if(A(M))w(re);else if(M.mipmaps.length>0)e.texParameteri(re,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)$e(C)}function It(C){let M=C.textures;for(let X=0,_e=M.length;X<_e;X++){let ce=M[X];if(A(ce)&&ce.mipmapsAutoUpdate===!0){let Ne=R(C),Le=i.get(ce).__webglTexture;n.bindTexture(Ne,Le),w(Ne),n.unbindTexture()}}}let yt=[];function st(C){if(C.samples>0){if(Wt(C)===!1){let{textures:M,width:X,height:_e}=C,ce=e.COLOR_BUFFER_BIT,Ne=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=i.get(C),re=M.length>1;if(re)for(let Be=0;Be<M.length;Be++)n.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Be,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Be,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Be=0;Be<M.length;Be++){if(C.resolveDepthBuffer){if(C.depthBuffer)ce|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)ce|=e.STENCIL_BUFFER_BIT}if(re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Le.__webglColorRenderbuffer[Be]);let ct=i.get(M[Be]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ct,0)}if(e.blitFramebuffer(0,0,X,_e,0,0,X,_e,ce,e.NEAREST),l===!0){if(yt.length=0,yt.push(e.COLOR_ATTACHMENT0+Be),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)yt.push(Ne);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,yt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let Be=0;Be<M.length;Be++){n.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Be,e.RENDERBUFFER,Le.__webglColorRenderbuffer[Be]);let ct=i.get(M[Be]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Be,e.TEXTURE_2D,ct,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Se(C){return Math.min(s.maxSamples,C.samples)}function Wt(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function mt(C){let M=a.render.frame;if(d.get(C)!==M)d.set(C,M),C.update()}function lt(C,M){let{colorSpace:X,format:_e,type:ce}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return M;if(X!==Fd&&X!==Jr)if(zt.getTransfer(X)===on){if(_e!==Is||ce!==zi)xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else _t("WebGLTextures: Unsupported texture color space:",X);return M}function Lt(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=he,this.resetTextureUnits=oe,this.getTextureUnits=Oe,this.setTextureUnits=Ae,this.setTexture2D=Ee,this.setTexture2DArray=Qe,this.setTexture3D=ee,this.setTextureCube=j,this.rebindTextures=et,this.setupRenderTarget=O,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Wt,this.dispose=J}function LM(e,t){function n(i,s=Jr){let r,a=zt.getTransfer(s);if(i===zi)return e.UNSIGNED_BYTE;if(i===ed)return e.UNSIGNED_SHORT_4_4_4_4;if(i===td)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Hm)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Wm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===km)return e.BYTE;if(i===Gm)return e.SHORT;if(i===nl)return e.UNSIGNED_SHORT;if(i===ju)return e.INT;if(i===ar)return e.UNSIGNED_INT;if(i===rs)return e.FLOAT;if(i===An)return e.HALF_FLOAT;if(i===Vm)return e.ALPHA;if(i===Xm)return e.RGB;if(i===Is)return e.RGBA;if(i===Yr)return e.DEPTH_COMPONENT;if(i===Ls)return e.DEPTH_STENCIL;if(i===qm)return e.RED;if(i===nd)return e.RED_INTEGER;if(i===Zr)return e.RG;if(i===id)return e.RG_INTEGER;if(i===sd)return e.RGBA_INTEGER;if(i===Yc||i===Zc||i===Jc||i===$c)if(a===on)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$c)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rd||i===ad||i===od||i===ld)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ad)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===od)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ld)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cd||i===hd||i===ud||i===dd||i===fd||i===Kc||i===pd)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cd||i===hd)return a===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ud)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dd)return r.COMPRESSED_R11_EAC;if(i===fd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Kc)return r.COMPRESSED_RG11_EAC;if(i===pd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===md||i===gd||i===vd||i===_d||i===xd||i===yd||i===Md||i===Sd||i===bd||i===wd||i===Td||i===Ad||i===Ed||i===Cd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===md)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gd)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vd)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_d)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xd)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yd)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Md)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sd)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bd)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wd)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Td)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ad)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ed)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cd)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rd||i===Pd||i===Id)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rd)return a===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Id)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ld||i===Dd||i===Qc||i===Nd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ld)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===qr)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var DM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NM=`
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

}`;class Qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lh(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:DM,fragmentShader:NM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new $t(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jg extends Ns{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,d=null,p=null,u=null,m=null,g=typeof XRWebGLBinding<"u",y=new Qg,v={},f=t.getContextAttributes(),E=null,A=null,w=[],R=[],P=new ge,_=null,S=null,L=new li;L.viewport=new an;let G=new li;G.viewport=new an;let F=[L,G],q=new vf,H=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let ye=w[he];if(ye===void 0)ye=new al,w[he]=ye;return ye.getTargetRaySpace()},this.getControllerGrip=function(he){let ye=w[he];if(ye===void 0)ye=new al,w[he]=ye;return ye.getGripSpace()},this.getHand=function(he){let ye=w[he];if(ye===void 0)ye=new al,w[he]=ye;return ye.getHandSpace()};function J(he){let ye=R.indexOf(he.inputSource);if(ye===-1)return;let Ee=w[ye];if(Ee!==void 0)Ee.update(he.inputSource,he.frame,l||r),Ee.dispatchEvent({type:he.type,data:he.inputSource})}function ae(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",ae),i.removeEventListener("inputsourceschange",z);for(let he=0;he<w.length;he++){let ye=R[he];if(ye===null)continue;R[he]=null,w[he].disconnect(ye)}H=null,k=null,y.reset();for(let he in v)delete v[he];if(e.setRenderTarget(E),u=null,p=null,d=null,i=null,A=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(P.width,P.height,!1),S!==null){let he=S.camera;he.fov=S.fov,he.zoom=S.zoom,he.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){if(s=he,n.isPresenting===!0)xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){if(a=he,n.isPresenting===!0)xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(he){l=he},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){if(d===null&&g)d=new XRWebGLBinding(i,t);return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(he){if(i=he,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",ae),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await t.makeXRCompatible();if(_=e.getPixelRatio(),e.getSize(P),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Ee={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new xn(u.framebufferWidth,u.framebufferHeight,{format:Is,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee=null,Qe=null,ee=null;if(f.depth)ee=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=f.stencil?Ls:Yr,Qe=f.stencil?qr:ar;let j={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(j),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),A=new xn(p.textureWidth,p.textureHeight,{format:Is,type:zi,depthTexture:new cr(p.textureWidth,p.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(he){for(let ye=0;ye<he.removed.length;ye++){let Ee=he.removed[ye],Qe=R.indexOf(Ee);if(Qe>=0)R[Qe]=null,w[Qe].disconnect(Ee)}for(let ye=0;ye<he.added.length;ye++){let Ee=he.added[ye],Qe=R.indexOf(Ee);if(Qe===-1){for(let j=0;j<w.length;j++)if(j>=R.length){R.push(Ee),Qe=j;break}else if(R[j]===null){R[j]=Ee,Qe=j;break}if(Qe===-1)break}let ee=w[Qe];if(ee)ee.connect(Ee)}}function fe(he,ye){if(ye===null)he.matrixWorld.copy(he.matrix);else he.matrixWorld.multiplyMatrices(ye.matrixWorld,he.matrix);he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(i===null)return;let{near:ye,far:Ee}=he;if(y.texture!==null){if(y.depthNear>0)ye=y.depthNear;if(y.depthFar>0)Ee=y.depthFar}if(q.near=G.near=L.near=ye,q.far=G.far=L.far=Ee,H!==q.near||k!==q.far)i.updateRenderState({depthNear:q.near,depthFar:q.far}),H=q.near,k=q.far;q.layers.mask=he.layers.mask|6,L.layers.mask=q.layers.mask&-5,G.layers.mask=q.layers.mask&-3;let Qe=he.parent,ee=q.cameras;fe(q,Qe);for(let j=0;j<ee.length;j++)fe(ee[j],Qe);if(q.projectionMatrix.copy(L.projectionMatrix),q.projectionMatrixInverse.copy(L.projectionMatrixInverse),S===null&&he.isPerspectiveCamera)S={camera:he,fov:he.fov,zoom:he.zoom};Z(he,q,Qe)};function Z(he,ye,Ee){if(Ee===null)he.matrix.copy(ye.matrixWorld);else he.matrix.copy(Ee.matrixWorld),he.matrix.invert(),he.matrix.multiply(ye.matrixWorld);if(he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(ye.projectionMatrix),he.projectionMatrixInverse.copy(ye.projectionMatrixInverse),he.isPerspectiveCamera)he.fov=kc*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1}this.getCamera=function(){return q},this.getFoveation=function(){if(p===null&&u===null)return;return o},this.setFoveation=function(he){if(o=he,p!==null)p.fixedFoveation=he;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=he},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(q)},this.getCameraTexture=function(he){return v[he]};let oe=null;function Oe(he,ye){if(c=ye.getViewerPose(l||r),m=ye,c!==null){let Ee=c.views;if(u!==null)e.setRenderTargetFramebuffer(A,u.framebuffer),e.setRenderTarget(A);let Qe=!1;if(Ee.length!==q.cameras.length)q.cameras.length=0,Qe=!0;for(let ne=0;ne<Ee.length;ne++){let K=Ee[ne],se=null;if(u!==null)se=u.getViewport(K);else{let de=d.getViewSubImage(p,K);if(se=de.viewport,ne===0)e.setRenderTargetTextures(A,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(A)}let W=F[ne];if(W===void 0)W=new li,W.layers.enable(ne),W.viewport=new an,F[ne]=W;if(W.matrix.fromArray(K.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(K.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(se.x,se.y,se.width,se.height),ne===0)q.matrix.copy(W.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale);if(Qe===!0)q.cameras.push(W)}let ee=i.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let ne=d.getDepthInformation(Ee[0]);if(ne&&ne.isValid&&ne.texture)y.init(ne,i.renderState)}if(ee&&ee.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let ne=0;ne<Ee.length;ne++){let K=Ee[ne].camera;if(K){let se=v[K];if(!se)se=new lh,v[K]=se;let W=d.getCameraImage(K);se.sourceTexture=W}}}}for(let Ee=0;Ee<w.length;Ee++){let Qe=R[Ee],ee=w[Ee];if(Qe!==null&&ee!==void 0)ee.update(Qe,ye,l||r)}if(oe)oe(he,ye);if(ye.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ye});m=null}let Ae=new Fg;Ae.setAnimationLoop(Oe),this.setAnimationLoop=function(he){oe=he},this.dispose=function(){}}}var UM=new Gt,e0=new At;e0.set(-1,0,0,0,1,0,0,0,1);function FM(e,t){function n(v,f){if(v.matrixAutoUpdate===!0)v.updateMatrix();f.value.copy(v.matrix)}function i(v,f){if(f.color.getRGB(v.fogColor.value,sf(e)),f.isFog)v.fogNear.value=f.near,v.fogFar.value=f.far;else if(f.isFogExp2)v.fogDensity.value=f.density}function s(v,f,E,A,w){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(v,f);else if(f.isMeshLambertMaterial){if(r(v,f),f.envMap)v.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(v,f),p(v,f);else if(f.isMeshPhongMaterial){if(r(v,f),d(v,f),f.envMap)v.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(v,f),u(v,f),f.isMeshPhysicalMaterial)m(v,f,w)}else if(f.isMeshMatcapMaterial)r(v,f),g(v,f);else if(f.isMeshDepthMaterial)r(v,f);else if(f.isMeshDistanceMaterial)r(v,f),y(v,f);else if(f.isMeshNormalMaterial)r(v,f);else if(f.isLineBasicMaterial){if(a(v,f),f.isLineDashedMaterial)o(v,f)}else if(f.isPointsMaterial)l(v,f,E,A);else if(f.isSpriteMaterial)c(v,f);else if(f.isShadowMaterial)v.color.value.copy(f.color),v.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(v,f){if(v.opacity.value=f.opacity,f.color)v.diffuse.value.copy(f.color);if(f.emissive)v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)v.map.value=f.map,n(f.map,v.mapTransform);if(f.alphaMap)v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform);if(f.bumpMap){if(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===Kn)v.bumpScale.value*=-1}if(f.normalMap){if(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===Kn)v.normalScale.value.negate()}if(f.displacementMap)v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias;if(f.emissiveMap)v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform);if(f.specularMap)v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform);if(f.alphaTest>0)v.alphaTest.value=f.alphaTest;let E=t.get(f),{envMap:A,envMapRotation:w}=E;if(A){if(v.envMap.value=A,v.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)v.envMapRotation.value.premultiply(e0);v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio}if(f.lightMap)v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform);if(f.aoMap)v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform)}function a(v,f){if(v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map)v.map.value=f.map,n(f.map,v.mapTransform)}function o(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,E,A){if(v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*E,v.scale.value=A*0.5,f.map)v.map.value=f.map,n(f.map,v.uvTransform);if(f.alphaMap)v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform);if(f.alphaTest>0)v.alphaTest.value=f.alphaTest}function c(v,f){if(v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map)v.map.value=f.map,n(f.map,v.mapTransform);if(f.alphaMap)v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform);if(f.alphaTest>0)v.alphaTest.value=f.alphaTest}function d(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,0.0001)}function p(v,f){if(f.gradientMap)v.gradientMap.value=f.gradientMap}function u(v,f){if(v.metalness.value=f.metalness,f.metalnessMap)v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform);if(v.roughness.value=f.roughness,f.roughnessMap)v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform);if(f.envMap)v.envMapIntensity.value=f.envMapIntensity}function m(v,f,E){if(v.ior.value=f.ior,f.diffuseRoughness>0){if(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform)}if(f.sheen>0){if(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform);if(f.sheenRoughnessMap)v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform);if(f.clearcoatRoughnessMap)v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kn)v.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)v.dispersion.value=f.dispersion;if(f.retroreflectivity>0)v.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform);if(f.iridescenceThicknessMap)v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform)}if(f.transmission>0){if(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap)v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform);if(v.thickness.value=f.thickness,f.thicknessMap)v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform);v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform)}if(v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap)v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform);if(f.specularIntensityMap)v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform)}function g(v,f){if(f.matcap)v.matcap.value=f.matcap}function y(v,f){let E=t.get(f).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OM(e,t,n,i){let s={},r={};function a(E,A){let w=A.program;i.uniformBlockBinding(E,w,s[E.id])}function o(E,A){let w=s[E.id];if(w===void 0)g(E),w=l(E),s[E.id]=w,E.addEventListener("dispose",v);let R=A.program;i.updateUBOMapping(E,R);let P=t.render.frame;if(r[E.id]!==P)c(E),r[E.id]=P}function l(E){let A=e.createBuffer(),{__size:w,usage:R}=E;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,w,R),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function c(E){let A=s[E.id],{uniforms:w,__cache:R}=E;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let P=0,_=w.length;P<_;P++){let S=w[P];if(Array.isArray(S))for(let L=0,G=S.length;L<G;L++)d(S[L],P,L,R);else d(S,P,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(E,A,w,R){if(u(E,A,w,R)===!0){let{__offset:P,value:_}=E;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let G=_[L],F=y(G,!0);p(G,E.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,P,E.__data)}}function p(E,A,w){if(typeof E==="number"||typeof E==="boolean")A[w]=E;else if(E.isMatrix3)A[w]=E.elements[0],A[w+1]=E.elements[1],A[w+2]=E.elements[2],A[w+3]=0,A[w+4]=E.elements[3],A[w+5]=E.elements[4],A[w+6]=E.elements[5],A[w+7]=0,A[w+8]=E.elements[6],A[w+9]=E.elements[7],A[w+10]=E.elements[8],A[w+11]=0;else if(ArrayBuffer.isView(E))A.set(E.subarray(0,A.length-w),w);else E.toArray(A,w)}function u(E,A,w,R){let P=E.value,_=A+"_"+w;if(Array.isArray(P)){if(R[_]===void 0)R[_]=[];let S=R[_],L=!1;for(let G=0;G<P.length;G++)if(m(P[G],S,G)===!0)L=!0;return L}return m(P,R,_)}function m(E,A,w){if(A[w]===void 0){if(typeof E==="number"||typeof E==="boolean")A[w]=E;else if(ArrayBuffer.isView(E))A[w]=E.slice();else A[w]=E.clone();return!0}else{let R=A[w];if(typeof E==="number"||typeof E==="boolean"){if(R!==E)return A[w]=E,!0}else if(ArrayBuffer.isView(E))return!0;else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(E){let A=E.uniforms,w=0,R=16;for(let _=0,S=A.length;_<S;_++){let L=Array.isArray(A[_])?A[_]:[A[_]];for(let G=0,F=L.length;G<F;G++){let q=L[G],H=Array.isArray(q.value)?q.value:[q.value],k=Array.isArray(A[_])||Array.isArray(q.value),J=w;for(let z=0,fe=H.length;z<fe;z++){let Z=H[z],oe=y(Z,k),Oe=w%R,Ae=Oe%oe.boundary,he=Oe+Ae;if(w+=Ae,he!==0&&R-he<oe.storage)w+=R-he;if(z===0)J=w;w+=oe.storage}let ae=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ae((w-J)/Float32Array.BYTES_PER_ELEMENT),q.__offset=J}}let P=w%R;if(P>0)w+=R-P;return E.__size=w,E.__cache={},this}function y(E,A){let w={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")w.boundary=4,w.storage=4;else if(E.isVector2)w.boundary=8,w.storage=8;else if(E.isVector3||E.isColor)w.boundary=16,w.storage=12;else if(E.isVector4)w.boundary=16,w.storage=16;else if(E.isMatrix3)w.boundary=16,w.storage=48;else if(E.isMatrix4)w.boundary=16,w.storage=64;else if(E.isTexture)xt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(E))w.boundary=16,w.storage=E.byteLength;else xt("WebGLRenderer: Unsupported uniform value type.",E);if(A===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function v(E){let A=E.target;A.removeEventListener("dispose",v),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let E in s)e.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:f}}var BM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function zM(){if(os===null)os=new ih(BM,16,16,Zr,An),os.name="DFG_LUT",os.minFilter=On,os.magFilter=On,os.wrapS=Xc,os.wrapT=Xc,os.generateMipmaps=!1,os.needsUpdate=!0;return os}class Tf{constructor(e={}){let{canvas:t=jm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=zi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let g=u,y=new Set([sd,id,nd]),v=new Set([zi,ar,nl,qr,ed,td]),f=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,R=null,P=[],_=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,G=!1,F=null,q=null,H=null,k=null;this._outputColorSpace=il;let J=0,ae=0,z=null,fe=-1,Z=null,oe=new an,Oe=new an,Ae=null,he=new it(0),ye=0,{width:Ee,height:Qe}=t,ee=1,j=null,ve=null,ne=new an(0,0,Ee,Qe),K=new an(0,0,Ee,Qe),se=!1,W=new Hr,de=new sh,I=!1,le=!1,Me=new Gt,Ce=new N,Ye=new an,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function et(){return z===null?ee:1}let O=n;function It(b,B){return t.getContext(b,B)}let yt,st,Se,Wt,mt,lt,Lt,C,M,X,_e,ce,Ne,Le,re,pe,Be,ct,U,ue,xe,Pe,Xe;try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${im}`);if(t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",qe,!1),O===null){if(O=It("webgl2",b),O===null)if(It("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(b){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),_t("WebGLRenderer: "+b.message),b}function De(){if(yt=new $y(O),yt.init(),xe=new LM(O,yt),st=new zy(O,yt,e,xe),Se=new PM(O,yt),st.reversedDepthBuffer&&p)Se.buffers.depth.setReversed(!0);q=O.createFramebuffer(),H=O.createFramebuffer(),k=O.createFramebuffer(),Wt=new jy(O),mt=new gM,lt=new IM(O,yt,Se,mt,st,xe,Wt),Lt=new Jy(L),C=new Qv(O),Pe=new Oy(O,C),M=new Ky(O,C,Wt,Pe),X=new t1(O,M,C,Pe,Wt),ct=new e1(O,st,lt),re=new ky(mt),_e=new mM(L,Lt,yt,st,Pe,re),ce=new FM(L,mt),Ne=new _M,Le=new wM(yt),Be=new Fy(L,Lt,Se,X,m,o),pe=new RM(L,X,st),Xe=new OM(O,Wt,st,Se),U=new By(O,yt,Wt),ue=new Qy(O,yt,Wt),Wt.programs=_e.programs,L.capabilities=st,L.extensions=yt,L.properties=mt,L.renderLists=Ne,L.shadowMap=pe,L.state=Se,L.info=Wt}if(g!==zi)S=new i1(g,t.width,t.height,a,i,s);let Ue=new jg(L,O);this.xr=Ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=yt.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=yt.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(b){if(b===void 0||b===ee)return;ee=b,this.setSize(Ee,Qe,!1)},this.getSize=function(b){return b.set(Ee,Qe)},this.setSize=function(b,B,te=!0){if(Ue.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ee=b,Qe=B,t.width=Math.floor(b*ee),t.height=Math.floor(B*ee),te===!0)t.style.width=b+"px",t.style.height=B+"px";if(S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(Ee*ee,Qe*ee).floor()},this.setDrawingBufferSize=function(b,B,te){if(Ee=b,Qe=B,ee=te,t.width=Math.floor(b*te),t.height=Math.floor(B*te),S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,b,B)},this.setEffects=function(b){if(g===zi){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(oe)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,B,te,Y){if(b.isVector4)ne.set(b.x,b.y,b.z,b.w);else ne.set(b,B,te,Y);Se.viewport(oe.copy(ne).multiplyScalar(et()).round())},this.getScissor=function(b){return b.copy(K)},this.setScissor=function(b,B,te,Y){if(b.isVector4)K.set(b.x,b.y,b.z,b.w);else K.set(b,B,te,Y);Se.scissor(Oe.copy(K).multiplyScalar(et()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){Se.setScissorTest(se=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,te=!0){let Y=0;if(b){let Q=!1;if(z!==null){let ze=z.texture.format;Q=y.has(ze)}if(Q){let ze=z.texture.type,tt=v.has(ze),ke=Be.getClearColor(),Ze=Be.getClearAlpha(),{r:dt,g:vt,b:Ot}=ke;if(tt)f[0]=dt,f[1]=vt,f[2]=Ot,f[3]=Ze,O.clearBufferuiv(O.COLOR,0,f);else E[0]=dt,E[1]=vt,E[2]=Ot,E[3]=Ze,O.clearBufferiv(O.COLOR,0,E)}else Y|=O.COLOR_BUFFER_BIT}if(B)Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(te)Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Y!==0)O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),S!==null)S.dispose();Be.dispose(),Ne.dispose(),Le.dispose(),lt.dispose(),mt.dispose(),Lt.dispose(),X.dispose(),M.dispose(),Pe.dispose(),Xe.dispose(),_e.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",ao),Ue.removeEventListener("sessionend",ti),xi.stop()};function Fe(b){b.preventDefault(),Wd("WebGLRenderer: Context Lost."),G=!0}function ht(){Wd("WebGLRenderer: Context Restored."),G=!1;let b=Wt.autoReset,B=pe.enabled,te=pe.autoUpdate,Y=pe.needsUpdate,Q=pe.type;De(),Wt.autoReset=b,pe.enabled=B,pe.autoUpdate=te,pe.needsUpdate=Y,pe.type=Q}function qe(b){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ve(b){let B=b.target;B.removeEventListener("dispose",Ve),Et(B)}function Et(b){bn(b),mt.remove(b)}function bn(b){let B=mt.get(b).programs;if(B!==void 0){if(B.forEach(function(te){_e.releaseProgram(te)}),b.isShaderMaterial||b.isNodeMaterial)_e.releaseShaderCache(b)}}this.renderBufferDirect=function(b,B,te,Y,Q,ze){if(B===null)B=pt;let tt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,ke=Ph(b,B,te,Y,Q);Se.setMaterial(Y,tt);let Ze=te.index,dt=1;if(Y.wireframe===!0){if(Ze=M.getWireframeAttribute(te),Ze===void 0)return;dt=2}let vt=te.drawRange,Ot=te.attributes.position,rt=vt.start*dt,Ct=(vt.start+vt.count)*dt;if(ze!==null)rt=Math.max(rt,ze.start*dt),Ct=Math.min(Ct,(ze.start+ze.count)*dt);if(Ze!==null)rt=Math.max(rt,0),Ct=Math.min(Ct,Ze.count);else if(Ot!==void 0&&Ot!==null)rt=Math.max(rt,0),Ct=Math.min(Ct,Ot.count);let vn=Ct-rt;if(vn<0||vn===1/0)return;Pe.setup(Q,Y,ke,te,Ze);let ln,tn=U;if(Ze!==null)ln=C.get(Ze),tn=ue,tn.setIndex(ln);if(Q.isMesh)if(Y.wireframe===!0)Se.setLineWidth(Y.wireframeLinewidth*et()),tn.setMode(O.LINES);else tn.setMode(O.TRIANGLES);else if(Q.isLine){let Kt=Y.linewidth;if(Kt===void 0)Kt=1;if(Se.setLineWidth(Kt*et()),Q.isLineSegments)tn.setMode(O.LINES);else if(Q.isLineLoop)tn.setMode(O.LINE_LOOP);else tn.setMode(O.LINE_STRIP)}else if(Q.isPoints)tn.setMode(O.POINTS);else if(Q.isSprite)tn.setMode(O.TRIANGLES);if(Q.isBatchedMesh)if(!yt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Kt,_multiDrawCounts:nt,_multiDrawCount:Hn}=Q,Qt=Ze?C.get(Ze).bytesPerElement:1,Ci=mt.get(Y).currentProgram.getUniforms();for(let Dn=0;Dn<Hn;Dn++)Ci.setValue(O,"_gl_DrawID",Dn),tn.render(Kt[Dn]/Qt,nt[Dn])}else tn.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)tn.renderInstances(rt,vn,Q.count);else if(te.isInstancedBufferGeometry){let Kt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,nt=Math.min(te.instanceCount,Kt);tn.renderInstances(rt,vn,nt)}else tn.render(rt,vn)};function ei(b,B,te,Y){if(F!==null&&b.isNodeMaterial)F.setObject(Y,b);if(I===!0)re.setState(b,te,!1);if(b.transparent===!0&&b.side===Ln&&b.forceSinglePass===!1)b.side=Kn,b.needsUpdate=!0,ur(b,B,Y),b.side=Za,b.needsUpdate=!0,ur(b,B,Y),b.side=Ln;else ur(b,B,Y)}this.compile=function(b,B,te=null){if(te===null)te=b;if(F!==null)F.renderStart(b,B,te);if(R=Le.get(te),R.init(B),_.push(R),te.traverseVisible(function(Q){if(Q.isLight&&Q.layers.test(B.layers)){if(R.pushLight(Q),Q.castShadow)R.pushShadow(Q)}}),b!==te)b.traverseVisible(function(Q){if(Q.isLight&&Q.layers.test(B.layers)){if(R.pushLight(Q),Q.castShadow)R.pushShadow(Q)}});if(R.setupLights(),F!==null)F.updateLights(R.state.lightsArray);if(le=this.localClippingEnabled,I=re.init(this.clippingPlanes,le),I===!0)re.setGlobalState(this.clippingPlanes,B);if(F!==null)pe.render(R.state.shadowsArray,te,B);let Y=new Set;if(b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ze=Q.material;if(ze)if(Array.isArray(ze))for(let tt=0;tt<ze.length;tt++){let ke=ze[tt];ei(ke,te,B,Q),Y.add(ke)}else ei(ze,te,B,Q),Y.add(ze)}),R=_.pop(),F!==null)F.renderEnd();return Y},this.compileAsync=function(b,B,te=null){let Y=this.compile(b,B,te);return new Promise((Q)=>{function ze(){if(Y.forEach(function(tt){let Ze=mt.get(tt).currentProgram;if(Ze===void 0||Ze.isReady())Y.delete(tt)}),Y.size===0){Q(b);return}setTimeout(ze,10)}if(yt.get("KHR_parallel_shader_compile")!==null)ze();else setTimeout(ze,10)})};let Hi=null;function ro(b){if(Hi)Hi(b)}function ao(){xi.stop()}function ti(){xi.start()}let xi=new Fg;if(xi.setAnimationLoop(ro),typeof self<"u")xi.setContext(self);this.setAnimationLoop=function(b){Hi=b,Ue.setAnimationLoop(b),b===null?xi.stop():xi.start()},Ue.addEventListener("sessionstart",ao),Ue.addEventListener("sessionend",ti),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(F!==null)F.renderStart(b,B);let te=Ue.enabled===!0&&Ue.isPresenting===!0,Y=S!==null&&(z===null||te)&&S.begin(L,z);if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Ue.enabled===!0&&Ue.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ue.cameraAutoUpdate===!0)Ue.updateCamera(B);B=Ue.getCamera()}if(b.isScene===!0)b.onBeforeRender(L,b,B,z);if(R=Le.get(b,_.length),R.init(B),R.state.textureUnits=lt.getTextureUnits(),_.push(R),Me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)de.setFromArrayCamera(B);else W.setFromProjectionMatrix(Me,Hd,B.reversedDepth);if(le=this.localClippingEnabled,I=re.init(this.clippingPlanes,le),w=Ne.get(b,P.length),w.init(),P.push(w),this.info.render.frame++,Ue.enabled===!0&&Ue.isPresenting===!0){let tt=L.xr.getDepthSensingMesh();if(tt!==null)ra(tt,B,-1/0,L.sortObjects)}if(ra(b,B,0,L.sortObjects),w.finish(),F!==null)F.updateLights(R.state.lightsArray);if(L.sortObjects===!0)w.sort(j,ve);if($e=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,$e)Be.addToRenderList(w,b);if(this.info.autoReset===!0)this.info.reset();if(I===!0)re.beginShadows();let Q=R.state.shadowsArray;if(pe.render(Q,b,B),I===!0)re.endShadows();if((Y&&S.hasRenderPass())===!1){let tt=w.opaque,ke=w.transmissive;if(R.setupLights(),B.isArrayCamera){let Ze=B.cameras;if(ke.length>0)for(let dt=0,vt=Ze.length;dt<vt;dt++){let Ot=Ze[dt];El(tt,ke,b,Ot)}if($e)Be.render(b);for(let dt=0,vt=Ze.length;dt<vt;dt++){let Ot=Ze[dt];Al(w,b,Ot,Ot.viewport)}}else{if(ke.length>0)El(tt,ke,b,B);if($e)Be.render(b);Al(w,b,B)}}if(z!==null&&ae===0)lt.updateMultisampleRenderTarget(z),lt.updateRenderTargetMipmap(z);if(Y)S.end(L);if(b.isScene===!0)b.onAfterRender(L,b,B);if(Pe.resetDefaultState(),fe=-1,Z=null,_.pop(),_.length>0){if(R=_[_.length-1],lt.setTextureUnits(R.state.textureUnits),I===!0)re.setGlobalState(L.clippingPlanes,R.state.camera)}else R=null;if(P.pop(),P.length>0)w=P[P.length-1];else w=null;if(F!==null)F.renderEnd()};function ra(b,B,te,Y){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)te=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(B)}else if(b.isLight){if(R.pushLight(b),b.castShadow)R.pushShadow(b)}else if(b.isSprite){let tt=B.isArrayCamera?de:W;if(!b.frustumCulled||b.intersectsFrustum(tt)){if(Y)Ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Me);let ke=X.update(b),Ze=b.material;if(Ze.visible)w.push(b,ke,Ze,te,Ye.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let tt=B.isArrayCamera?de:W;if(!b.frustumCulled||b.intersectsFrustum(tt)){let ke=X.update(b),Ze=b.material;if(Y){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Ye.copy(b.boundingSphere.center)}else{if(ke.boundingSphere===null)ke.computeBoundingSphere();Ye.copy(ke.boundingSphere.center)}Ye.applyMatrix4(b.matrixWorld).applyMatrix4(Me)}if(Array.isArray(Ze)){let dt=ke.groups;for(let vt=0,Ot=dt.length;vt<Ot;vt++){let rt=dt[vt],Ct=Ze[rt.materialIndex];if(Ct&&Ct.visible)w.push(b,ke,Ct,te,Ye.z,rt,B)}}else if(Ze.visible)w.push(b,ke,Ze,te,Ye.z,null,B)}}}let ze=b.children;for(let tt=0,ke=ze.length;tt<ke;tt++)ra(ze[tt],B,te,Y)}function Al(b,B,te,Y){let{opaque:Q,transmissive:ze,transparent:tt}=b;if(R.setupLightsView(te),I===!0)re.setGlobalState(L.clippingPlanes,te);if(Y)Se.viewport(oe.copy(Y));if(Q.length>0)ks(Q,B,te);if(ze.length>0)ks(ze,B,te);if(tt.length>0)ks(tt,B,te);Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function El(b,B,te,Y){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Y.id]===void 0){let rt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Y.id]=new xn(1,1,{generateMipmaps:!0,type:rt?An:zi,minFilter:rr,samples:Math.max(4,st.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let ze=R.state.transmissionRenderTarget[Y.id],tt=Y.viewport||oe;ze.setSize(tt.z*L.transmissionResolutionScale,tt.w*L.transmissionResolutionScale);let ke=L.getRenderTarget(),Ze=L.getActiveCubeFace(),dt=L.getActiveMipmapLevel();if(L.setRenderTarget(ze),L.getClearColor(he),ye=L.getClearAlpha(),ye<1)L.setClearColor(16777215,0.5);if(L.clear(),$e)Be.render(te);let vt=L.toneMapping;L.toneMapping=ss;let Ot=Y.viewport;if(Y.viewport!==void 0)Y.viewport=void 0;if(R.setupLightsView(Y),I===!0)re.setGlobalState(L.clippingPlanes,Y);if(ks(b,te,Y),lt.updateMultisampleRenderTarget(ze),lt.updateRenderTargetMipmap(ze),yt.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Ct=0,vn=B.length;Ct<vn;Ct++){let ln=B[Ct],{object:tn,geometry:Kt,material:nt,group:Hn}=ln;if(nt.side===Ln&&tn.layers.test(Y.layers)){let Qt=nt.side;nt.side=Kn,nt.needsUpdate=!0,oo(tn,te,Y,Kt,nt,Hn),nt.side=Qt,nt.needsUpdate=!0,rt=!0}}if(rt===!0)lt.updateMultisampleRenderTarget(ze),lt.updateRenderTargetMipmap(ze)}if(L.setRenderTarget(ke,Ze,dt),L.setClearColor(he,ye),Ot!==void 0)Y.viewport=Ot;L.toneMapping=vt}function ks(b,B,te){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Q=0,ze=b.length;Q<ze;Q++){let tt=b[Q],{object:ke,geometry:Ze,group:dt}=tt,vt=tt.material;if(vt.allowOverride===!0&&Y!==null)vt=Y;if(ke.layers.test(te.layers))oo(ke,B,te,Ze,vt,dt)}}function oo(b,B,te,Y,Q,ze){if(F!==null&&Q.isNodeMaterial)F.setObject(b,Q);if(b.onBeforeRender(L,B,te,Y,Q,ze),b.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(L,B,te,Y,b,ze),Q.transparent===!0&&Q.side===Ln&&Q.forceSinglePass===!1)Q.side=Kn,Q.needsUpdate=!0,L.renderBufferDirect(te,B,Y,Q,b,ze),Q.side=Za,Q.needsUpdate=!0,L.renderBufferDirect(te,B,Y,Q,b,ze),Q.side=Ln;else L.renderBufferDirect(te,B,Y,Q,b,ze);b.onAfterRender(L,B,te,Y,Q,ze)}function Cl(b){let B=0;for(let te of b)if(te.texture!==null)B++;return B}function ur(b,B,te){if(B.isScene!==!0)B=pt;let Y=mt.get(b),Q=R.state.lights,ze=R.state.shadowsArray,tt=Q.state.version,ke=_e.getParameters(b,Q.state,ze,B,te,R.state.lightProbeGridArray),Ze=_e.getProgramCacheKey(ke),dt=Y.programs;Y.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let vt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;if(Y.envMap=Lt.get(b.envMap||Y.environment,vt),Y.envMapRotation=Y.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,dt===void 0)b.addEventListener("dispose",Ve),dt=new Map,Y.programs=dt,Y.programVariants=new Map;let Ot=dt.get(Ze);if(Ot!==void 0){if(Y.currentProgram===Ot&&Y.lightsStateVersion===tt)return Pl(b,ke),Ot}else{if(ke.uniforms=_e.getUniforms(b),F!==null&&b.isNodeMaterial)F.build(b,te,ke);b.onBeforeCompile(ke,L),Ot=_e.acquireProgram(ke,Ze),dt.set(Ze,Ot),Y.uniforms=ke.uniforms}let rt=Y.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)rt.clippingPlanes=re.uniform;if(Pl(b,ke),Y.needsLights=dr(b),Y.lightsStateVersion=tt,Y.needsLights)rt.ambientLightColor.value=Q.state.ambient,rt.sunLights.value=Q.state.sun,rt.sunLightShadows.value=Q.state.sunShadow,rt.directionalLights.value=Q.state.directional,rt.directionalLightShadows.value=Q.state.directionalShadow,rt.spotLights.value=Q.state.spot,rt.spotLightShadows.value=Q.state.spotShadow,rt.rectAreaLights.value=Q.state.rectArea,rt.ltc_1.value=Q.state.rectAreaLTC1,rt.ltc_2.value=Q.state.rectAreaLTC2,rt.pointLights.value=Q.state.point,rt.pointLightShadows.value=Q.state.pointShadow,rt.hemisphereLights.value=Q.state.hemi,rt.sunShadowMatrix.value=Q.state.sunShadowMatrix,rt.sunShadowCascade.value=Q.state.sunShadowCascade,rt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,rt.spotLightMatrix.value=Q.state.spotLightMatrix,rt.spotLightMap.value=Q.state.spotLightMap,rt.pointShadowMatrix.value=Q.state.pointShadowMatrix;return Y.numLightProbeGrids=Cl(R.state.lightProbeGridArray),Y.currentProgram=Ot,Y.uniformsList=null,Ot}function lo(b,B,te,Y,Q){let ze=mt.get(b),tt=ze.currentProgram.id+","+Y+","+Q,ke=ze.programVariants.get(tt);if(ke===void 0)ke=ur(b,B,te),ze.programVariants.set(tt,ke);else ze.currentProgram=ke,ze.uniformsList=null,ze.outputColorSpace=Y,ze.toneMapping=Q;return ke}function Rl(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=yl.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Pl(b,B){let te=mt.get(b);te.outputColorSpace=B.outputColorSpace,te.batching=B.batching,te.batchingColor=B.batchingColor,te.instancing=B.instancing,te.instancingColor=B.instancingColor,te.instancingMorph=B.instancingMorph,te.skinning=B.skinning,te.morphTargets=B.morphTargets,te.morphNormals=B.morphNormals,te.morphColors=B.morphColors,te.morphTargetsCount=B.morphTargetsCount,te.numClippingPlanes=B.numClippingPlanes,te.numIntersection=B.numClipIntersection,te.vertexAlphas=B.vertexAlphas,te.vertexTangents=B.vertexTangents,te.toneMapping=B.toneMapping}function Ph(b,B,te,Y,Q){if(B.isScene!==!0)B=pt;lt.resetTextureUnits();let ze=B.fog,tt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,ke=z===null?L.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:zt.workingColorSpace,Ze=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,dt=Lt.get(Y.envMap||tt,Ze),vt=Y.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ot=!!te.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),rt=!!te.morphAttributes.position,Ct=!!te.morphAttributes.normal,vn=!!te.morphAttributes.color,ln=ss;if(Y.toneMapped){if(z===null||z.isXRRenderTarget===!0)ln=L.toneMapping}let tn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Kt=tn!==void 0?tn.length:0,nt=mt.get(Y),Hn=R.state.lights;if(I===!0){if(le===!0||b!==Z){let hn=b===Z&&Y.id===fe;re.setState(Y,b,hn)}}let Qt=!1,Ci=!1;if(Y.version===nt.__version){if(nt.needsLights&&nt.lightsStateVersion!==Hn.state.version)Qt=!0;else if(Q.isBatchedMesh&&nt.batching===!1)Qt=!0;else if(!Q.isBatchedMesh&&nt.batching===!0)Qt=!0;else if(Q.isBatchedMesh&&nt.batchingColor===!0&&Q._colorsTexture===null)Qt=!0;else if(Q.isBatchedMesh&&nt.batchingColor===!1&&Q._colorsTexture!==null)Qt=!0;else if(Q.isInstancedMesh&&nt.instancing===!1)Qt=!0;else if(!Q.isInstancedMesh&&nt.instancing===!0)Qt=!0;else if(Q.isSkinnedMesh&&nt.skinning===!1)Qt=!0;else if(!Q.isSkinnedMesh&&nt.skinning===!0)Qt=!0;else if(Q.isInstancedMesh&&nt.instancingColor===!0&&Q.instanceColor===null)Qt=!0;else if(Q.isInstancedMesh&&nt.instancingColor===!1&&Q.instanceColor!==null)Qt=!0;else if(Q.isInstancedMesh&&nt.instancingMorph===!0&&Q.morphTexture===null)Qt=!0;else if(Q.isInstancedMesh&&nt.instancingMorph===!1&&Q.morphTexture!==null)Qt=!0;else if(nt.envMap!==dt)Qt=!0;else if(Y.fog===!0&&nt.fog!==ze)Qt=!0;else if(nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==re.numPlanes||nt.numIntersection!==re.numIntersection))Qt=!0;else if(nt.vertexAlphas!==vt)Qt=!0;else if(nt.vertexTangents!==Ot)Qt=!0;else if(nt.morphTargets!==rt)Qt=!0;else if(nt.morphNormals!==Ct)Qt=!0;else if(nt.morphColors!==vn)Qt=!0;else if(nt.morphTargetsCount!==Kt)Qt=!0;else if(nt.numLightProbeGrids!==Cl(R.state.lightProbeGridArray))Qt=!0;else if(nt.outputColorSpace!==ke||nt.toneMapping!==ln)Ci=!0}else Qt=!0,nt.__version=Y.version;let Dn=nt.currentProgram;if(Qt===!0||Ci===!0){if(Dn=Ci===!0?lo(Y,B,Q,ke,ln):ur(Y,B,Q),F&&Y.isNodeMaterial)F.onUpdateProgram(Y,Dn,nt)}let fr=!1,Wi=!1,cs=!1,kt=Dn.getUniforms(),Cn=nt.uniforms;if(Se.useProgram(Dn.program))fr=!0,Wi=!0,cs=!0;if(Y.id!==fe)fe=Y.id,Wi=!0;if(fr||Z!==b){if(Se.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();kt.setValue(O,"projectionMatrix",b.projectionMatrix),kt.setValue(O,"viewMatrix",b.matrixWorldInverse);let yn=kt.map.cameraPosition;if(yn!==void 0)yn.setValue(O,Ce.setFromMatrixPosition(b.matrixWorld));if(st.logarithmicDepthBuffer)kt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)kt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0);if(Z!==b)Z=b,Wi=!0,cs=!0}if(nt.needsLights){if(Hn.state.sunShadowMap.length>0)kt.setValue(O,"sunShadowMap",Hn.state.sunShadowMap,lt);if(Hn.state.directionalShadowMap.length>0)kt.setValue(O,"directionalShadowMap",Hn.state.directionalShadowMap,lt);if(Hn.state.spotShadowMap.length>0)kt.setValue(O,"spotShadowMap",Hn.state.spotShadowMap,lt);if(Hn.state.pointShadowMap.length>0)kt.setValue(O,"pointShadowMap",Hn.state.pointShadowMap,lt)}if(Q.isSkinnedMesh){kt.setOptional(O,Q,"bindMatrix"),kt.setOptional(O,Q,"bindMatrixInverse");let hn=Q.skeleton;if(hn){if(hn.boneTexture===null)hn.computeBoneTexture();kt.setValue(O,"boneTexture",hn.boneTexture,lt)}}if(Q.isBatchedMesh){if(kt.setOptional(O,Q,"batchingTexture"),kt.setValue(O,"batchingTexture",Q._matricesTexture,lt),kt.setOptional(O,Q,"batchingIdTexture"),kt.setValue(O,"batchingIdTexture",Q._indirectTexture,lt),kt.setOptional(O,Q,"batchingColorTexture"),Q._colorsTexture!==null)kt.setValue(O,"batchingColorTexture",Q._colorsTexture,lt)}let ui=te.morphAttributes;if(ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)ct.update(Q,te,Dn);if(Wi||nt.receiveShadow!==Q.receiveShadow)nt.receiveShadow=Q.receiveShadow,kt.setValue(O,"receiveShadow",Q.receiveShadow);if((Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null)Cn.envMapIntensity.value=B.environmentIntensity;if(Cn.dfgLUT!==void 0)Cn.dfgLUT.value=zM();if(Wi){if(kt.setValue(O,"toneMappingExposure",L.toneMappingExposure),nt.needsLights)co(Cn,cs);if(ze&&Y.fog===!0)ce.refreshFogUniforms(Cn,ze);if(ce.refreshMaterialUniforms(Cn,Y,ee,Qe,R.state.transmissionRenderTarget[b.id]),nt.needsLights&&nt.numLightProbeGrids>0){let hn=A,yn=0;for(let qn of R.state.lightProbeGridArray){if(qn.texture===null)continue;hn.textures[yn]=qn.texture,hn.min[yn]=qn.boundingBox.min,hn.max[yn]=qn.boundingBox.max,hn.resolution[yn]=qn.resolution,hn.intensity[yn]=qn.intensity,yn++}for(let qn in hn)hn[qn].length=yn;Cn.probesSH.value=hn.textures,Cn.probesMin.value=hn.min,Cn.probesMax.value=hn.max,Cn.probesResolution.value=hn.resolution,Cn.probesIntensity.value=hn.intensity}yl.upload(O,Rl(nt),Cn,lt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0)yl.upload(O,Rl(nt),Cn,lt),Y.uniformsNeedUpdate=!1;if(Y.isSpriteMaterial)kt.setValue(O,"center",Q.center);if(kt.setValue(O,"modelViewMatrix",Q.modelViewMatrix),kt.setValue(O,"normalMatrix",Q.normalMatrix),kt.setValue(O,"modelMatrix",Q.matrixWorld),Y.uniformsGroups!==void 0){let hn=Y.uniformsGroups;for(let yn=0,qn=hn.length;yn<qn;yn++){let hs=hn[yn];Xe.update(hs,Dn),Xe.bind(hs,Dn)}}return Dn}function co(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function dr(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(b,B,te){let Y=mt.get(b);if(Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1)Y.__useRenderToTexture=!1;mt.get(b.texture).__webglTexture=B,mt.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:te,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let te=mt.get(b);te.__webglFramebuffer=B,te.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,te=0){z=b,J=B,ae=te;let Y=null,Q=!1,ze=!1;if(b){let ke=mt.get(b);if(ke.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(O.FRAMEBUFFER,ke.__webglFramebuffer),oe.copy(b.viewport),Oe.copy(b.scissor),Ae=b.scissorTest,Se.viewport(oe),Se.scissor(Oe),Se.setScissorTest(Ae),fe=-1;return}else if(ke.__webglFramebuffer===void 0)lt.setupRenderTarget(b);else if(ke.__hasExternalTextures)lt.rebindTextures(b,mt.get(b.texture).__webglTexture,mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let vt=b.depthTexture;if(ke.__boundDepthTexture!==vt){if(vt!==null&&mt.has(vt)&&(b.width!==vt.image.width||b.height!==vt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(b)}}let Ze=b.texture;if(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)ze=!0;let dt=mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(dt[B]))Y=dt[B][te];else Y=dt[B];Q=!0}else if(b.samples>0&&lt.useMultisampledRTT(b)===!1)Y=mt.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(dt))Y=dt[te];else Y=dt;oe.copy(b.viewport),Oe.copy(b.scissor),Ae=b.scissorTest}else oe.copy(ne).multiplyScalar(ee).round(),Oe.copy(K).multiplyScalar(ee).round(),Ae=se;if(te!==0)Y=q;if(Se.bindFramebuffer(O.FRAMEBUFFER,Y))Se.drawBuffers(b,Y);if(Se.viewport(oe),Se.scissor(Oe),Se.setScissorTest(Ae),Q){let ke=mt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,ke.__webglTexture,te)}else if(ze){let ke=B;for(let Ze=0;Ze<b.textures.length;Ze++){let dt=mt.get(b.textures[Ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ze,dt.__webglTexture,te,ke)}}else if(b!==null&&te!==0){let ke=mt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,te)}fe=-1};function aa(b){let B=mt.get(b);if(B.__readFormat!==b.format||B.__readType!==b.type)B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=st.textureFormatReadable(b.format),B.__typeReadable=st.textureTypeReadable(b.type);return B}if(this.readRenderTargetPixels=function(b,B,te,Y,Q,ze,tt,ke=0){if(!(b&&b.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&tt!==void 0)Ze=Ze[tt];if(Array.isArray(Ze))Ze=Ze[0];if(Ze){let dt=Se.getBoundFramebuffer(O.READ_FRAMEBUFFER);Se.bindFramebuffer(O.READ_FRAMEBUFFER,Ze);try{let vt=b.textures[ke],{format:Ot,type:rt}=vt;if(b.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+ke);let Ct=aa(vt);if(Ct.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=b.width-Y&&(te>=0&&te<=b.height-Q))O.readPixels(B,te,Y,Q,xe.convert(Ot),xe.convert(rt),ze)}finally{Se.bindFramebuffer(O.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(b,B,te,Y,Q,ze,tt,ke=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&tt!==void 0)Ze=Ze[tt];if(Array.isArray(Ze))Ze=Ze[0];if(Ze)if(B>=0&&B<=b.width-Y&&(te>=0&&te<=b.height-Q)){let dt=Se.getBoundFramebuffer(O.READ_FRAMEBUFFER);Se.bindFramebuffer(O.READ_FRAMEBUFFER,Ze);let vt=b.textures[ke],{format:Ot,type:rt}=vt;if(b.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+ke);let Ct=aa(vt);if(Ct.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,vn),O.bufferData(O.PIXEL_PACK_BUFFER,ze.byteLength,O.STREAM_READ),O.readPixels(B,te,Y,Q,xe.convert(Ot),xe.convert(rt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(O.READ_FRAMEBUFFER,dt);let ln=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await tg(O,ln,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,vn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ze),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(vn),O.deleteSync(ln),ze}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,te=0){let Y=Math.pow(2,-te),Q=Math.floor(b.image.width*Y),ze=Math.floor(b.image.height*Y),tt=B!==null?B.x:0,ke=B!==null?B.y:0;lt.setTexture2D(b,0),Se.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,tt,ke,Q,ze),Se.unbindTexture()},this.copyTextureToTexture=function(b,B,te=null,Y=null,Q=0,ze=0){let tt,ke,Ze,dt,vt,Ot,rt,Ct,vn,ln=b.isCompressedTexture?b.mipmaps[ze]:b.image;if(te!==null)tt=te.max.x-te.min.x,ke=te.max.y-te.min.y,Ze=te.isBox3?te.max.z-te.min.z:1,dt=te.min.x,vt=te.min.y,Ot=te.isBox3?te.min.z:0;else{let kt=Math.pow(2,-Q);if(tt=Math.floor(b.width*kt),ke=Math.floor(b.height*kt),b.isDataArrayTexture)Ze=ln.depth;else if(b.isData3DTexture)Ze=Math.floor(ln.depth*kt);else Ze=1;dt=0,vt=0,Ot=0}if(Y!==null)rt=Y.x,Ct=Y.y,vn=Y.z;else rt=0,Ct=0,vn=0;let tn=xe.convert(B.format),Kt=xe.convert(B.type),nt;if(B.isData3DTexture)lt.setTexture3D(B,0),nt=O.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)lt.setTexture2DArray(B,0),nt=O.TEXTURE_2D_ARRAY;else lt.setTexture2D(B,0),nt=O.TEXTURE_2D;Se.activeTexture(O.TEXTURE0),Se.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),Se.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Se.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Hn=Se.getParameter(O.UNPACK_ROW_LENGTH),Qt=Se.getParameter(O.UNPACK_IMAGE_HEIGHT),Ci=Se.getParameter(O.UNPACK_SKIP_PIXELS),Dn=Se.getParameter(O.UNPACK_SKIP_ROWS),fr=Se.getParameter(O.UNPACK_SKIP_IMAGES);Se.pixelStorei(O.UNPACK_ROW_LENGTH,ln.width),Se.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ln.height),Se.pixelStorei(O.UNPACK_SKIP_PIXELS,dt),Se.pixelStorei(O.UNPACK_SKIP_ROWS,vt),Se.pixelStorei(O.UNPACK_SKIP_IMAGES,Ot);let Wi=b.isDataArrayTexture||b.isData3DTexture,cs=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let kt=mt.get(b),Cn=mt.get(B),ui=mt.get(kt.__renderTarget),hn=mt.get(Cn.__renderTarget);Se.bindFramebuffer(O.READ_FRAMEBUFFER,ui.__webglFramebuffer),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let yn=0;yn<Ze;yn++){if(Wi)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.get(b).__webglTexture,Q,Ot+yn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.get(B).__webglTexture,ze,vn+yn);O.blitFramebuffer(dt,vt,dt+tt,vt+ke,rt,Ct,rt+tt,Ct+ke,O.DEPTH_BUFFER_BIT,O.NEAREST)}Se.bindFramebuffer(O.READ_FRAMEBUFFER,null),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||mt.has(b)){let kt=mt.get(b),Cn=mt.get(B);Se.bindFramebuffer(O.READ_FRAMEBUFFER,H),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let ui=0;ui<Ze;ui++){if(Wi)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.__webglTexture,Q,Ot+ui);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,kt.__webglTexture,Q);if(cs)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Cn.__webglTexture,ze,vn+ui);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Cn.__webglTexture,ze);if(Q!==0)O.blitFramebuffer(dt,vt,dt+tt,vt+ke,rt,Ct,rt+tt,Ct+ke,O.COLOR_BUFFER_BIT,O.NEAREST);else if(cs)O.copyTexSubImage3D(nt,ze,rt,Ct,vn+ui,dt,vt,tt,ke);else O.copyTexSubImage2D(nt,ze,rt,Ct,dt,vt,tt,ke)}Se.bindFramebuffer(O.READ_FRAMEBUFFER,null),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(cs)if(b.isDataTexture||b.isData3DTexture)O.texSubImage3D(nt,ze,rt,Ct,vn,tt,ke,Ze,tn,Kt,ln.data);else if(B.isCompressedArrayTexture)O.compressedTexSubImage3D(nt,ze,rt,Ct,vn,ln.width,ln.height,Ze,tn,ln.data);else O.texSubImage3D(nt,ze,rt,Ct,vn,tt,ke,Ze,tn,Kt,ln);else if(b.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,ze,rt,Ct,tt,ke,tn,Kt,ln.data);else if(b.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,ze,rt,Ct,ln.width,ln.height,tn,ln.data);else O.texSubImage2D(O.TEXTURE_2D,ze,rt,Ct,tt,ke,tn,Kt,ln);if(Se.pixelStorei(O.UNPACK_ROW_LENGTH,Hn),Se.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),Se.pixelStorei(O.UNPACK_SKIP_PIXELS,Ci),Se.pixelStorei(O.UNPACK_SKIP_ROWS,Dn),Se.pixelStorei(O.UNPACK_SKIP_IMAGES,fr),ze===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)O.generateMipmap(nt);Se.unbindTexture()},this.initRenderTarget=function(b){if(mt.get(b).__webglFramebuffer===void 0)lt.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)lt.setTextureCube(b,0);else if(b.isData3DTexture)lt.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)lt.setTexture2DArray(b,0);else lt.setTexture2D(b,0);Se.unbindTexture()},this.resetState=function(){J=0,ae=0,z=null,Se.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}}var so={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ai{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var kM=new hr(-1,1,1,-1,0,1);class t0 extends Jt{constructor(){super();this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}var GM=new t0;class ia{constructor(e){this._mesh=new We(GM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,kM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ml extends Ai{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=zs.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new ia(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ch extends Ai{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Af extends Ai{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ef{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ge);this._width=n.width,this._height=n.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ml(so),this.copyPass.material.blending=Ps,this.timer=new yh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(Ch!==void 0){if(r instanceof Ch)n=!0;else if(r instanceof Af)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Rh extends Ai{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new it}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var n0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class sa extends Ai{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new it(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(s,r,{type:An,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new xn(s,r,{type:An,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new xn(s,r,{type:An,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),r=Math.round(r/2)}let a=n0;this.highPassUniforms=zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ge(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zs.clone(so.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,premultipliedAlpha:!0,blending:Ut,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new it,this._oldClearAlpha=1,this._basic=new Ht,this._fsQuad=new ia(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ge(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=sa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=sa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new Pt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ge(0.5,0.5)},direction:{value:new ge(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}sa.BlurDirectionX=new ge(1,0);sa.BlurDirectionY=new ge(0,1);var Sl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Cf extends Ai{constructor(){super();this.isOutputPass=!0,this.uniforms=zs.clone(Sl.uniforms),this.material=new ml({name:Sl.name,uniforms:this.uniforms,vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader}),this._fsQuad=new ia(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},zt.getTransfer(this._outputColorSpace)===on)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Zo)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Jo)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===$o)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===Ko)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===jo)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Vr)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Qo)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var bl=new N;function Ei(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;bl.copy(t),bl[i]=0,bl.normalize();let c=0.5*a/(a+o),d=1-bl.angleTo(e)/l;if(Math.sign(bl[n])===1)return d*c;else return o/(a+o)+c+c*(1-d)}class wl extends hi{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,g=new N,y=0.5/r;for(let v=0,f=0;v<d.length;v+=3,f+=2)switch(o.fromArray(d,v),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),d[v+0]=c.x*Math.sign(o.x)+l.x*s,d[v+1]=c.y*Math.sign(o.y)+l.y*s,d[v+2]=c.z*Math.sign(o.z)+l.z*s,p[v+0]=l.x,p[v+1]=l.y,p[v+2]=l.z,Math.floor(v/m)){case 0:g.set(1,0,0),u[f+0]=Ei(g,l,"z","y",s,n),u[f+1]=1-Ei(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),u[f+0]=1-Ei(g,l,"z","y",s,n),u[f+1]=1-Ei(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),u[f+0]=1-Ei(g,l,"x","z",s,e),u[f+1]=Ei(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),u[f+0]=1-Ei(g,l,"x","z",s,e),u[f+1]=1-Ei(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),u[f+0]=1-Ei(g,l,"x","y",s,e),u[f+1]=1-Ei(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),u[f+0]=Ei(g,l,"x","y",s,e),u[f+1]=1-Ei(g,l,"y","x",s,t);break}}static fromJSON(e){return new wl(e.width,e.height,e.depth,e.segments,e.radius)}}var Tl=Math.PI*2,i0=[["#7a5cff","#22d3ee","#ff5fc4"],["#2f7bff","#35f0ff","#8f6bff"],["#d445ff","#6a5cff","#37d6ff"],["#0fd6b0","#2f8bff","#7dffcf"],["#ffb02e","#ff6a3d","#ffe08a"],["#3d6bff","#ffc45a","#5ee7ff"],["#58d8ff","#9a8cff","#eaf8ff"]].map((e)=>e.map((t)=>new it(t))),s0=[{R:1,h:0,n:1,x:1,w:0.05,o:0.9,y:0},{R:0.82,h:0.62,n:2.6,x:0,w:0,o:1.1,y:0},{R:1.05,h:0.1,n:1,x:0.35,w:0.2,o:0.55,y:-0.12},{R:1.2,h:0.55,n:1.4,x:0.1,w:0.06,o:0.5,y:0},{R:1.15,h:0.05,n:1,x:0.08,w:0.05,o:0.8,y:-0.3},{R:1.45,h:0.3,n:1.2,x:0.2,w:0.08,o:0.5,y:0.05},{R:1.05,h:0.7,n:2,x:0,w:0.04,o:0.9,y:0.04}],HM=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`,r0=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;uniform sampler2D tSky;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform float uP;uniform float uH;uniform vec2 uSun;
  float hash(float n){return fract(sin(n)*43758.5453);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  float stars(vec2 p,float sc,float dens,float t){vec2 g=p*sc,i=floor(g),f=fract(g)-.5;float r=h2(i);if(r>dens)return 0.;vec2 o=vec2(h2(i+3.1),h2(i+7.7))-.5;float d=length(f-o*.7);
    float tw=.55+.45*sin(t*(.6+2.*h2(i+1.7))+r*400.);return smoothstep(.075,0.,d)*tw*(.35+.65*h2(i+5.));}
  void main(){vec2 uv=gl_FragCoord.xy/uV;if(uH>=0.)uv.y=2.*uH-uv.y;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
    vec3 col=texture2D(tSky,uv).rgb;float up=smoothstep(.42,.62,uv.y);
    vec2 pc=vec2(a*.5,-.02);float R=.72,d=length(p-pc)-R;                       // the planet behind the phone
    float inside=smoothstep(.002,-.004,d);
    vec2 sp=p+vec2(uT*.0025,0.);
    float st=stars(sp,26.,.16,uT)+stars(sp*1.0+3.,44.,.14,uT)*.7+stars(p+vec2(uT*.006,uT*.001)+9.,15.,.1,uT)*1.3;
    col+=mix(vec3(.8,.88,1.),uC2,.25)*st*up*(1.-inside)*.9;
    col*=mix(1.,.3,inside*up);
    if(inside>0.&&uv.y>.4){vec2 q=(p-pc)/R;float z=sqrt(max(0.,1.-dot(q,q)));vec2 ll=vec2(atan(q.x,z)+uT*.012,asin(clamp(q.y,-1.,1.)))*vec2(1.,1.25);          // the night side: cities, roads and thin clouds, slowly turning
      float land=smoothstep(.42,.6,vn(ll*4.+3.)*.7+vn(ll*11.)*.3);float cl=smoothstep(.5,.85,vn(ll*13.+7.))*land;
      float dots=pow(vn(ll*150.),5.)*1.8+pow(vn(ll*70.+9.),7.)*1.2;float road=smoothstep(.03,0.,abs(vn(ll*17.+2.)-.5))*.16*land;
      float fade=smoothstep(.02,.35,z)*inside;col+=vec3(1.,.72,.36)*(dots*cl*1.15+road*(.5+cl))*fade*up;
      col+=mix(uC1,vec3(.7,.8,1.),.4)*smoothstep(.5,.9,vn(ll*vec2(6.,15.)+uT*.01)*.65+vn(ll*vec2(14.,34.))*.35)*.09*fade*up;}
    float sx=mix(-.32,.32,uP)*a*1.5;vec2 sun=pc+R*normalize(vec2(sx,1.));float sd=length(p-sun);   // sunrise that travels along the edge as you scroll
    float rim=exp(-abs(d)*(d>0.?16.:85.));float line=exp(-abs(d)*420.);
    float sg=exp(-sd*sd*26.);
    col+=mix(uC1,uC2,.5+.5*sin(p.x*7.+uT*.15))*rim*up*(.16+.3*sg);
    col+=mix(uC2,vec3(1.),.6)*line*up*(.12+.75*sg);
    col+=mix(uC3,vec3(1.),.35)*exp(-sd*sd*420.)*.45*up+vec3(1.,.97,.92)*exp(-sd*sd*5200.)*1.1*up*smoothstep(-.012,.004,d);
    for(int i=0;i<3;i++){float fi=float(i);float per=3.6+fi*2.1;float cyc=floor((uT+fi*1.9)/per);float ph=fract((uT+fi*1.9)/per);
      if(ph<.24){float q=ph/.24;vec2 s0=vec2((-.1+.8*hash(cyc*7.1+fi))*a,.72+.27*hash(cyc*3.7+fi));vec2 dir=normalize(vec2(1.,-.35-.35*hash(cyc*1.3+fi)));
        vec2 head=s0+dir*q*.62*a;vec2 rel=p-head;float along=dot(rel,-dir);float perp=length(rel+dir*along);
        col+=mix(vec3(.9,.95,1.),uC2,.3)*step(0.,along)*exp(-along*10.)*exp(-perp*perp*420000.)*sin(3.1416*q)*1.3*(1.-inside);}}
    if(uK.z<1.4){vec2 tp=vec2(uK.x*a,uK.y);float dr=length(p-tp);float w=exp(-pow((dr-uK.z*.6)*24.,2.))+.5*exp(-pow((dr-uK.z*.42)*30.,2.));col+=uC2*w*(1.-uK.z/1.4)*.4;}
    gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`,WM=`uniform vec2 uV;uniform float uT;uniform float uA;uniform float uE;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;${HM}
  void main(){vec2 uv=gl_FragCoord.xy/uV;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
    vec3 col=mix(vec3(.012,.013,.03),vec3(.02,.018,.05),uv.y);
    vec2 q=vec2(fbm(p*2.2+uT*.02),fbm(p*2.2+vec2(5.2,1.3)-uT*.017));
    vec2 r=vec2(fbm(p*2.4+q*2.+vec2(1.7,9.2)+uT*.03),fbm(p*2.4+q*2.+vec2(8.3,2.8)-uT*.025));
    float f=fbm(p*2.3+r*2.2);
    float neb=smoothstep(.36,.86,f);
    col+=mix(uC1,uC2,clamp(r.x*1.7-.35,0.,1.))*neb*(.34+.12*uA);
    col+=uC3*pow(smoothstep(.45,.95,r.y*f*2.),2.)*.26;
    for(int i=0;i<2;i++){float fi=float(i);                                     // aurora curtains
      float bx=p.x*(2.6+fi)+uT*(.05+.03*fi)+fi*4.;float base=.7+.07*fi+.11*(vn(vec2(bx,uT*.06+fi*3.))-.5)*2.;
      float y=uv.y-base;float ray=.45+.55*vn(vec2(p.x*(26.+fi*12.)+vn(vec2(bx*2.,uT*.1))*5.,uT*.35+fi));
      float cur=smoothstep(-.012,.03,y)*exp(-max(y,0.)*(6.5+2.*fi))*ray;
      col+=mix(uC2,uC1,clamp(y*5.,0.,1.))*cur*(.36-.1*fi)*(.75+.25*sin(uT*.3+p.x*4.));}
    vec2 c=p-vec2(a*.5,.55);col+=uC1*exp(-dot(c,c)*6.)*(.1+uA*.1);
    col*=smoothstep(-.1,.55,uv.y)*.85+.15;
    gl_FragColor=vec4(col*uE,1.);}`;function a0({renderer:e,bgCam:t,still:n}){let i=new it,s=new it,r=new it,a={uC1:{value:i},uC2:{value:s},uC3:{value:r}},o=new xn(8,8,{type:An,minFilter:On,magFilter:On,depthBuffer:!1}),l={uV:{value:new ge(8,8)},uT:{value:0},uA:{value:0},uE:{value:1},...a},c=new or;c.add(new We(new $t(2,2),new Pt({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:WM})));let d={tSky:{value:o.texture},uP:{value:0},uH:{value:-1},uSun:{value:new ge},...a},p=null,u=[],m=null,g=[],y=-1,v=0,f=0,E=null,A=0,w=`attribute vec3 pA;attribute vec3 pB;attribute vec4 rnd;uniform float uF;uniform float uT;uniform float uD;uniform vec4 uRA;uniform vec4 uRB;uniform float uI;uniform float uO;uniform vec3 uFg;uniform float uFS;uniform float uAt;uniform float uK;uniform float uCy;
    uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec3 vC;varying float vA;
    vec3 rot(vec3 p,vec4 r){float c=cos(r.x),s=sin(r.x);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(r.y);s=sin(r.y);p.xy=mat2(c,-s,s,c)*p.xy;c=cos(r.z);s=sin(r.z);p.yz=mat2(c,-s,s,c)*p.yz;
      p.y+=r.w*(sin(p.x*.02/uK+uT*1.6)+sin(p.z*.026/uK-uT*1.2)+.6*sin((p.x+p.z)*.045/uK+uT*2.1))*13.*uK;return p;}
    void main(){float u=clamp((uF-rnd.x*.4)/.6,0.,1.);u=u*u*u*(u*(u*6.-15.)+10.);
      vec3 a=rot(pA,uRA),b=rot(pB,uRB);float m=sin(3.14159*u);
      vec3 p=mix(a,b,u);float an=rnd.y*6.283+u*4.;p+=vec3(cos(an),sin(an*1.3),sin(an))*m*(30.+70.*rnd.z)*uK;    // on the way, each one takes its own curved path
      p+=vec3(sin(uT*.7+rnd.y*40.),cos(uT*.6+rnd.z*40.),sin(uT*.5+rnd.w*40.))*2.6*uK;
      p*=uI;p.y+=uCy;
      vec4 w=modelMatrix*vec4(p,1.);vec3 d=w.xyz-uFg;float dl=length(d);w.xyz+=normalize(d+.001)*exp(-dl*dl/(5200.*uK*uK))*46.*uK*uFS;
      if(uAt>0.){float at=uAt*exp(-dl/(210.*uK));float g=at*3.4,c=cos(g),s=sin(g);d.xy=mat2(c,-s,s,c)*d.xy;w.xyz=uFg+d*(1.-at*.9);}
      vec4 mv=viewMatrix*w;gl_Position=projectionMatrix*mv;
      float tw=.6+.4*sin(uT*(1.+3.*rnd.z)+rnd.w*50.);
      float sz=(2.6+5.2*rnd.w*rnd.w*rnd.w)*uK*uD*(1000./-mv.z)*(1.+m*.4);gl_PointSize=clamp(sz,2.,30.);
      vC=mix(mix(uC1,uC2,rnd.z),mix(uC3,vec3(1.),.5),step(.86,rnd.y));vC*=1.5+m*.8;
      vA=uO*tw*mix(1.,.4,smoothstep(20.*uK,90.*uK,w.z))*(.45+.55*rnd.w);}`,R="varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float g=max(0.,1.-r);g=g*g;gl_FragColor=vec4(vC*(g*1.3+smoothstep(.55,0.,r)*.9)*vA,g*vA);}",P=`attribute vec2 st;uniform float uT;uniform float uPh;uniform float uW;uniform float uR;uniform float uH;uniform float uN;uniform float uX;uniform float uWv;uniform float uCy;uniform float uG;varying vec2 vS;varying float vZ;
    vec3 path(float s){float th=(s-.5)*6.28318*uN*uG+uPh+uT;vec3 p=vec3(sin(th)*uR,(s-.5)*2.*uH+uWv*sin(th*3.+uT*1.7),cos(th)*uR*.85);
      float tx=uX*(.42+.16*sin(uPh*1.7)),tz=uX*(uPh-2.1)*.42;float c=cos(tx),q=sin(tx);p.yz=mat2(c,-q,q,c)*p.yz;c=cos(tz);q=sin(tz);p.xy=mat2(c,-q,q,c)*p.xy;p.y+=uCy;return p;}
    void main(){float s=st.x;vec4 a=modelViewMatrix*vec4(path(s),1.),b=modelViewMatrix*vec4(path(s+.004),1.);vec2 d=b.xy/-b.z-a.xy/-a.z;d/=max(length(d),1e-6);
      a.xy+=vec2(-d.y,d.x)*st.y*uW*(.3+.7*sin(3.14159*s));vS=st;vZ=a.z;gl_Position=projectionMatrix*a;}`,_=`uniform float uO;uniform float uT2;uniform float uPh;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vS;
    void main(){float e=abs(vS.y),s=vS.x;float ends=smoothstep(0.,.14,s)*smoothstep(1.,.86,s);
      float run=pow(fract(s*1.5-uT2*.3+uPh*.37),5.);float core=exp(-e*e*60.),soft=pow(max(0.,1.-e),3.);
      vec3 c=mix(uC1,uC2,.5+.5*sin(s*7.+uT2*.6+uPh*2.));c=mix(c,uC3,run*.5);
      vec3 col=c*soft*(.16+run*.5)+mix(c,vec3(1.),.55)*core*(.22+run*1.7);gl_FragColor=vec4(col*ends*uO,1.);}`,S=`uniform float uT;uniform float uO;uniform vec2 uB;uniform float uR;uniform float uK;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vP;
    void main(){vec2 q=abs(vP)-uB+uR;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uR;if(d<-6.*uK)discard;float a=atan(vP.y*.62,vP.x);
      float w=.5+.5*sin(a*2.-uT*1.5),v=.5+.5*sin(a*3.+uT*1.1+1.);float br=.4+.6*pow(.5+.5*sin(a-uT*1.9),2.);
      vec3 c=mix(mix(uC1,uC2,w),uC3,v*.6);float dd=max(d,0.)/uK;
      float g=exp(-dd*.42)*.9+exp(-dd*.085)*.3*(.7+.3*sin(a*5.+uT*2.));g*=smoothstep(66.,30.,dd);gl_FragColor=vec4(c*g*br*uO,1.);}`;function L(k,{PW:J,PH:ae,k:z,floorY:fe}){let Z=Math.random,oe=[],Oe=(ee)=>{let j=new Float32Array(k*3);for(let ve=0;ve<k;ve++){let ne=ee(ve,ve/k);j[ve*3]=ne[0],j[ve*3+1]=ne[1],j[ve*3+2]=ne[2]}oe.push(new je(j,3))},Ae=()=>(Z()+Z()+Z()-1.5)/1.5;Oe(()=>{let ee=J*(0.7+1.7*Math.pow(Z(),0.8)),j=(Z()*3|0)*Tl/3+ee/J*1.9+Ae()*0.55;return[Math.cos(j)*ee,Ae()*26*z*(2.4-ee/J),Math.sin(j)*ee]}),Oe((ee,j)=>{let ve=ee%2,ne=(j-0.5)*ae*1.7,K=j*Tl*3+ve*Math.PI,se=J*0.95;if(ee%9===0){let W=Z()*2-1;return[Math.cos(K)*se*W,ne,Math.sin(K)*se*W]}return[Math.cos(K)*se+Ae()*7*z,ne+Ae()*7*z,Math.sin(K)*se+Ae()*7*z]}),Oe((ee,j)=>{let ve=1-2*j,ne=Math.sqrt(1-ve*ve),K=ee*2.39996,se=J*(ee%4?1.18:1.5);return[Math.cos(K)*ne*se,ve*se*1.25,Math.sin(K)*ne*se]}),Oe(()=>{let ee=J*1.25,j=ae*0.72,ve=J*1.1,ne=(W)=>Math.round((Z()*2-1)*3)/3*W,K=(W)=>(Z()*2-1)*W,se=Z()*3|0;return se===0?[K(ee),ne(j),Z()<0.5?-ve:ne(ve)]:se===1?[ne(ee),K(j),-ve+(Z()<0.7?0:Z()*ve)]:[ne(ee),ne(j),K(ve)]});let he=Math.ceil(Math.sqrt(k));Oe((ee)=>[(ee%he/he-0.5)*J*4.4,fe+26*z,((ee/he|0)/he-0.62)*J*4.2]),Oe((ee)=>{let j=Z()*Tl,ve=J*(ee%3===0?1.32:ee%3===1?1.62:1.9)+Ae()*9*z;return[Math.cos(j)*ve,Ae()*5*z,Math.sin(j)*ve]});let ye=[];for(let ee=0;ee<6;ee++){let j=Math.cos(ee*Tl/6+Math.PI/6),ve=Math.sin(ee*Tl/6+Math.PI/6),ne=(se,W)=>[j*se-ve*W,ve*se+j*W],K=(se,W,de,I)=>ye.push([ne(se,W),ne(de,I),Math.hypot(de-se,I-W)]);K(0.06,0,1,0),[[0.36,0.2],[0.58,0.24],[0.78,0.16]].forEach(([se,W])=>{K(se,0,se+W*0.72,W),K(se,0,se+W*0.72,-W)}),K(0.2,-0.115,0.2,0.115)}let Ee=ye.reduce((ee,j)=>ee+j[2],0),Qe=J*1.1;return Oe(()=>{let ee=Z()*Ee,j=ye[0];for(j of ye)if(ee-=j[2],ee<=0)break;let ve=Z();return[(j[0][0]+(j[1][0]-j[0][0])*ve)*Qe+Ae()*2.4*z,(j[0][1]+(j[1][1]-j[0][1])*ve)*Qe+Ae()*3.4*z*1,-95*z+Ae()*10*z]}),oe}function G(k){E=k;let{add:J,G:ae,M:z,root:fe,phoneRoot:Z,PW:oe,PH:Oe,k:Ae,RAD:he,D:ye}=k;v=n?1800:5200,y=-1,g=L(v,k);let Ee=ae(new Jt),Qe=new Float32Array(v*4);for(let K=0;K<v*4;K++)Qe[K]=Math.random();Ee.setAttribute("position",g[0]),Ee.setAttribute("pA",g[0]),Ee.setAttribute("pB",g[1]),Ee.setAttribute("rnd",new je(Qe,4)),p=J(fe,new ki(Ee,z(new Pt({transparent:!0,depthWrite:!1,blending:Ut,vertexShader:w,fragmentShader:R,uniforms:{uF:{value:0},uT:{value:0},uD:{value:1},uRA:{value:[0,0,0,0]},uRB:{value:[0,0,0,0]},uI:{value:1},uO:{value:0},uFg:{value:new N},uFS:{value:0},uAt:{value:0},uK:{value:Ae},uCy:{value:0},...a}})))),p.frustumCulled=!1,p.renderOrder=3;let ee=150,j=ae(new Jt),ve=new Float32Array((ee+1)*4),ne=[];for(let K=0;K<=ee;K++)if(ve.set([K/ee,-1,K/ee,1],K*4),K<ee)ne.push(K*2,K*2+1,K*2+2,K*2+1,K*2+3,K*2+2);j.setAttribute("st",new je(ve,2)),j.setAttribute("position",new je(new Float32Array((ee+1)*6),3)),j.setIndex(ne),u=[0,1,2].map((K)=>{let se=J(fe,new We(j,z(new Pt({transparent:!0,depthWrite:!1,blending:Ut,side:Ln,vertexShader:P,fragmentShader:_,uniforms:{uT:{value:0},uT2:{value:0},uPh:{value:K*2.094},uW:{value:9*Ae},uR:{value:oe},uH:{value:0},uN:{value:1},uX:{value:0},uWv:{value:0},uCy:{value:0},uG:{value:1},uO:{value:0},...a}}))));return se.frustumCulled=!1,se.renderOrder=14,se}),m=new We(ae(new $t(oe+150*Ae,Oe+150*Ae)),z(new Pt({transparent:!0,depthWrite:!1,blending:Ut,side:Ln,vertexShader:"varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:S,uniforms:{uT:{value:0},uO:{value:0},uB:{value:new ge(oe/2,Oe/2)},uR:{value:he},uK:{value:Ae},...a}}))),m.renderOrder=2,Z.add(m)}function F(k,J){o.setSize(Math.max(2,Math.round(k*0.36)),Math.max(2,Math.round(J*0.36))),l.uV.value.set(o.width,o.height)}function q({t:k,dt:J,stage:ae,P:z,vel:fe,born:Z,vis:oe,py:Oe,glow:Ae,finger:he,fingerS:ye,lite:Ee,dpr:Qe,bodyO:ee,charge:j=0}){let ve=Math.min(5.9999,Math.max(0,ae)),ne=Math.floor(ve),K=ve-ne;if([i,s,r].forEach((et,O)=>et.copy(i0[ne][O]).lerp(i0[ne+1][O],K)),f+=J*(1+Math.min(3,Math.abs(fe)*9)),l.uT.value=k,l.uA.value=Ae,l.uE.value=1-0.42*Math.max(0,1-Math.abs(ve-4)),d.uP.value=z,A++%(Ee?4:2)===0){let et=e.getRenderTarget();e.setRenderTarget(o),e.render(c,t),e.setRenderTarget(et)}if(ne!==y)y=ne,p.geometry.setAttribute("pA",g[ne]),p.geometry.setAttribute("pB",g[ne+1]);p.geometry.setDrawRange(0,Ee?Math.min(v,1800):v);let se=p.material.uniforms,W=n?0:f,de=(et)=>[[W*0.16,0.16,0.42,0],[W*0.5,0,0,0],[W*0.14,0.1,0.1,0],[Math.sin(W*0.12)*0.25,0,0.12,0],[0,0,0,1],[W*0.22,0.22,0.3,0],[0,W*0.07,0,0]][et];se.uRA.value=de(ne),se.uRB.value=de(ne+1),se.uF.value=K,se.uT.value=n?0:k,se.uD.value=Qe,se.uI.value=Z,se.uO.value=oe*(0.8+0.5*Math.max(0,ve-5)),se.uCy.value=-Oe*Math.max(0,ve-5),se.uFg.value.copy(he),se.uFS.value=ye*(1-Math.min(1,j*3)),se.uAt.value=j;let I=s0[ne],le=s0[ne+1],Me=K*K*(3-2*K),Ce=(et)=>I[et]+(le[et]-I[et])*Me,{PW:Ye,PH:pt,k:$e}=E;u.forEach((et,O)=>{let It=et.material.uniforms;et.visible=oe>0.01&&(!Ee||O<2),It.uT.value=W*(0.5+O*0.06),It.uT2.value=n?1:k,It.uR.value=Ye*Ce("R")*(1+O*0.07)*Math.max(0.05,Z),It.uH.value=pt*Ce("h"),It.uN.value=Ce("n"),It.uX.value=Ce("x"),It.uWv.value=Ye*Ce("w"),It.uG.value=0.72+0.1*O,It.uCy.value=-Oe+pt*Ce("y"),It.uW.value=10*$e*(1+Math.min(0.8,Math.abs(fe)*3)),It.uO.value=Ce("o")*oe}),m.material.uniforms.uT.value=n?0:k,m.material.uniforms.uO.value=ee}function H(k,J){let ae=(-0.32+0.64*J)*k*1.5,z=Math.hypot(ae,1);return[(k*0.5+0.72*ae/z)/k,-0.02+0.72/z]}return{build:G,resize:F,frame:q,sun:H,bgExtra:d,c1:i,c2:s,c3:r}}var o0="varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",l0=`uniform float uT;uniform vec4 uW;uniform vec3 uC1;uniform vec3 uC2;uniform vec4 uRp[8];uniform sampler2D tR;uniform vec2 uRS;uniform float uRO;varying vec3 vW;
  float fh(float n){return fract(sin(n*91.7)*4375.85);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  void main(){vec2 P=vW.xz;float d=length(P);float far=1./(1.+d/650.);vec2 n=vec2(0.);float fo=0.;
    n+=.5*cos(dot(P,vec2(.021,.013))+uT*1.1)*vec2(.85,.53);n+=.42*cos(dot(P,vec2(-.017,.034))+uT*1.5)*vec2(-.45,.89);
    n+=.3*cos(dot(P,vec2(.052,-.041))-uT*2.)*vec2(.79,-.62);n+=.1*cos(dot(P,vec2(.09,.11))+uT*2.7)*vec2(.63,.77);n*=far;
    float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){float x=(d-age*620.)/60.,e=exp(-x*x)*(1.-age/2.4);n+=P/max(d,1.)*sin(x*3.)*e*3.2;wave+=e;}}
    for(int i=0;i<8;i++){float age=uT-uRp[i].z;if(age>0.&&age<2.4){vec2 q=P-uRp[i].xy;float l=length(q),x=(l-age*170.)/17.,e=exp(-x*x*.4)*(1.-age/2.4)*uRp[i].w/(1.+l*.006);n+=q/max(l,1.)*sin(x*2.2)*e*3.;fo+=e;}}
    vec2 c=P/95.,id=floor(c);float hh=h2(id),tt=uT*.4+hh*9.,cy=floor(tt),ph=tt-cy;                                  // small drops, now and then
    if(h2(id+cy*.37)>.72){vec2 q=fract(c)-.5-.28*(vec2(h2(id+cy+1.7),h2(id+cy+4.1))-.5);float l=length(q),x=(l-ph*.33)/.03;n+=q/max(l,.01)*sin(x*2.)*exp(-x*x*.5)*(1.-ph)*1.6*far;}
    vec3 V=normalize(cameraPosition-vW);float fr=.03+.97*pow(1.-clamp(V.y,0.,1.),5.);
    vec2 uv=gl_FragCoord.xy/uRS,o=n*vec2(.011,.02)*(.35+far);
    float bl=mix(1.9,.7,smoothstep(0.,900.,d));vec3 r=min(texture2D(tR,uv+o,bl).rgb,3.)*.44+min(texture2D(tR,uv+o*1.35-vec2(0.,.009),bl+.6).rgb,3.)*.32+min(texture2D(tR,uv+o*.7+vec2(0.,.014),bl+.6).rgb,3.)*.24;
    vec2 g=(P+n*9.)/46.;vec2 fw=max(fwidth(P/46.),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
    vec2 li=floor(g+.5);float rz=pow(fract(vW.z/760.-uT*(.16+.2*fh(li.x))+fh(li.x+3.)),14.)*step(q.x,1.6)*step(.55,fh(li.x+8.));
    float rx=pow(fract(vW.x/760.+uT*(.14+.16*fh(li.y+5.))+fh(li.y)),14.)*step(q.y,1.6)*step(.7,fh(li.y+2.));float run=rz+rx;
    float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));vec3 lc=mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003));
    vec3 col=vec3(.0025,.003,.008)+uC1*.014*exp(-d*d/140000.)+r*mix(.4,1.,fr)*uRO;
    col+=lc*line*fl*(mix(.2,.075,uRO)+wave*1.5+run*2.)+lc*(wave*fl*.1+fo*.05*far);
    gl_FragColor=vec4(col,mix(max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45),1.-smoothstep(3000.,11000.,d),uRO));}`,VM=`uniform float uF;uniform vec3 uCr;uniform float uT;uniform vec3 uC2;varying vec2 vUv;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  vec2 h22(vec2 p){return vec2(h2(p),h2(p+17.3));}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  float vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),r=g+h22(i+g)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
  void main(){vec2 q=vUv*vec2(1.,2.07);vec4 o=vec4(0.);
    if(uF>.001){float e=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y)*2.07)*2.;float n=vn(q*6.)*.6+vn(q*15.)*.4;
      float g=uF*1.75-e-n*.55;float a=smoothstep(0.,.4,g);
      if(a>0.){vec2 w=q+vec2(vn(q*7.),vn(q*7.+4.))*.12;float v1=vor(w*vec2(5.,3.));float fa=0.;                                     // long ice feathers: thin ridges at six angles, each with finer ones on it
        for(int i=0;i<3;i++){float an=float(i)*1.0472+vn(q*2.6+float(i)*7.)*1.7;vec2 r=mat2(cos(an),-sin(an),sin(an),cos(an))*w;float k=1.-abs(2.*vn(r*vec2(46.,5.)+float(i)*9.)-1.);float k2=1.-abs(2.*vn(r*vec2(95.,16.)+float(i)*5.)-1.);fa=max(fa,pow(k,7.)+.45*pow(k2,8.));}
        float cr=fa*.95+.4*smoothstep(.07,0.,v1);float gl=step(.985,h2(floor(q*170.)))*(.5+.5*sin(uT*3.+h2(floor(q*170.)+2.)*60.));
        float al=a*(.3+.5*cr+.26*n);vec3 c=mix(vec3(.2,.42,.78),vec3(.88,.96,1.),clamp(cr*.75+n*.2,0.,1.))+gl*a;
        float fr=smoothstep(.14,0.,abs(g-.05));c+=vec3(.6,.9,1.)*fr*.5;o=vec4(c,clamp(al+fr*.25,0.,.93));}}
    if(uCr.z<1.7){vec2 d=(vUv-uCr.xy)*vec2(1.,2.07);float r=length(d),an=atan(d.y,d.x)/6.28318+.5;float reach=min(1.,uCr.z*10.)*.62;
      float a2=an*13.+(vn(vec2(r*22.,1.7))-.5)*1.3*smoothstep(0.,.1,r)+vn(vec2(an*40.,2.))*.4;float l1=smoothstep(.0055,.001,abs(fract(a2)-.5)*r*.48);
      float r2=r*10.+(vn(vec2(an*26.,r*3.))-.5)*1.4;float l2=smoothstep(.0055,.001,abs(fract(r2)-.5)*.1)*step(.42,h2(vec2(floor(r2),floor(a2+.5))));
      float k=clamp(l1*step(r,reach)+l2*step(r,reach*.72),0.,1.)*smoothstep(.66,.2,r);float hub=smoothstep(.03,.0,r);
      float heal=1.-smoothstep(.75,1.6,uCr.z);k=(k+hub*.7)*heal;vec3 c=mix(vec3(1.),uC2*2.2,smoothstep(.5,1.1,uCr.z));
      o.rgb=mix(o.rgb,c,k);o.a=max(o.a,k*.95);}
    if(o.a<.004)discard;gl_FragColor=o;}`,XM="varying vec3 vV;varying float vI;varying float vM;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);vV=m.xyz;vI=fract(float(gl_InstanceID)*.618);vM=position.y;gl_Position=projectionMatrix*m;}",qM=`uniform sampler2D tSky;uniform vec2 uRS;uniform float uT;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vV;varying float vI;varying float vM;
  void main(){vec3 N=normalize(cross(dFdx(vV),dFdy(vV)));vec3 V=normalize(-vV);if(dot(N,V)<0.)N=-N;float f=pow(1.-clamp(dot(N,V),0.,1.),2.5);
    vec2 uv=gl_FragCoord.xy/uRS;vec3 b=vec3(texture2D(tSky,uv+N.xy*.10).r,texture2D(tSky,uv+N.xy*.125).g,texture2D(tSky,uv+N.xy*.15).b);
    vec3 R=reflect(-V,N);float s=pow(max(dot(R,normalize(vec3(-.4,.75,.55))),0.),48.)*2.4+pow(max(dot(R,normalize(vec3(.8,.2,.5))),0.),30.)*1.1+pow(max(dot(R,normalize(vec3(-.8,-.1,.4))),0.),24.)*.7;
    vec3 c=b*b*1.5+mix(uC2,vec3(.85,.96,1.),.6)*(.05+f*.6)+texture2D(tSky,uv-N.xy*.4).rgb*f*.5+vec3(.95,.98,1.)*s+uC1*.06*(.5+.5*sin(vM*.3+vI*20.));
    gl_FragColor=vec4(c,clamp(.32+f*.6+s*.5,0.,.97));}`,YM=`attribute vec2 st;uniform vec3 uA;uniform vec3 uB;uniform float uSeed;uniform float uW;varying vec2 vS;
  float h(float n){return fract(sin(n*127.1+uSeed*311.7)*43758.5453)-.5;}
  float j(float s,float k,float q){float x=s*k,i=floor(x);return mix(h(i+q),h(i+1.+q),fract(x));}
  vec3 P(float s){float L=length(uB-uA)*sin(3.14159*min(s*1.04,1.))*.26;return mix(uA,uB,s)+(vec3(j(s,9.,0.),j(s,9.,40.),j(s,9.,80.))+.45*vec3(j(s,27.,120.),j(s,27.,160.),j(s,27.,200.)))*L;}
  void main(){vec4 a=modelViewMatrix*vec4(P(st.x),1.),b=modelViewMatrix*vec4(P(st.x+.012),1.);vec2 d=b.xy-a.xy;d/=max(length(d),1e-5);a.xy+=vec2(-d.y,d.x)*st.y*uW*(1.15-st.x*.8);vS=st;gl_Position=projectionMatrix*a;}`,ZM="uniform float uO;uniform vec3 uC2;varying vec2 vS;void main(){float e=abs(vS.y);float k=smoothstep(.2,.02,e)*2.6+pow(1.-e,3.)*.55;gl_FragColor=vec4(mix(uC2*1.6,vec3(1.),smoothstep(.35,.0,e))*k*uO,1.);}",c0=`uniform sampler2D tDiffuse;uniform sampler2D tB;uniform sampler2D tH;uniform float uT;uniform vec3 uSun;uniform float uL;uniform float uAsp;varying vec2 vUv;
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);
    if(uL>0.){vec2 st=(uSun.xy-vUv)*.075,p=vUv+st*n;float w=1.;vec3 s=vec3(0.);for(int i=0;i<11;i++){s+=min(texture2D(tB,p).rgb,1.6)*w;p+=st;w*=.9;}
      vec2 dd=(uSun.xy-vUv)*vec2(uAsp,1.);s*=exp(-dot(dd,dd)*3.2)*uSun.z*.036;
      vec3 h=vec3(0.);for(int i=-3;i<=3;i++){float x=float(i)*.055;h+=min(texture2D(tH,vUv+vec2(x,0.)).rgb,1.2)*exp(-x*x*50.);}h=max(h-.16,0.)*vec3(.55,.8,1.15)*.05;
      vec3 a=(s+h)*uL;c=1.-(1.-c)*(1.-clamp(a,0.,.85));}
    vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;c+=(n-.5)*.014;gl_FragColor=vec4(c,1.);}`,JM=`uniform float uT;uniform float uO;uniform vec3 uC1;uniform vec3 uC2;varying vec2 vUv;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);float R=.12+.2*uO;vec2 w=vec2(cos(a+r*7.-uT*5.),sin(a+r*7.-uT*5.));float n=vn(w*2.6+r*5.-uT*2.)*.6+vn(w*6.-uT*3.)*.4;
    float core=exp(-pow(r/(R*.75),2.)*1.4)*2.4;float shell=exp(-pow((r-R*(.95+.35*n))/.035,2.))*1.5;float arms=pow(n,3.)*smoothstep(1.,.15,r)*smoothstep(0.,.25,r)*1.7;
    float ring=exp(-pow((r-(1.-fract(uT*1.4))*.9)/.03,2.))*smoothstep(1.,.5,r)*.6;vec3 c=vec3(1.)*core+mix(uC2,vec3(1.),.35)*shell+mix(uC1,uC2,n)*arms*1.4+uC2*ring;gl_FragColor=vec4(c*uO*smoothstep(1.,.8,r),1.);}`;function h0({renderer:e,scene:t,camera:n,bgScene:i,bgCam:s,bgU:r,sky:a,floorU:o,RM:l,still:c}){let d={uC1:{value:a.c1},uC2:{value:a.c2}},p=new ge(8,8),u={value:p},m=new xn(8,8,{type:An,minFilter:rr,magFilter:On,generateMipmaps:!0});Object.assign(o,{uRp:{value:Array.from({length:8},()=>new an(0,0,-9,0))},tR:{value:m.texture},uRS:u,uRO:{value:0}});let g={on:!c,q:0.5,every:2,n:0,w:8,h:8,ts:1},y=new N,v=new Gt;function f(ee,j){g.w=ee,g.h=j,p.set(ee,j),m.setSize(Math.max(2,Math.round(ee*g.q)),Math.max(2,Math.round(j*g.q)))}function E(ee){if(o.uRO.value=g.on?1:0,!g.on||g.n++%g.every)return;y.copy(n.position),y.z-=1e5,y.project(n);let j=y.y*0.5+0.5,ve=ee.map((I)=>I&&I.visible);ee.forEach((I)=>{if(I)I.visible=!1});let ne=e.getRenderTarget(),K=e.autoClear,se=r.uV.value,{x:W,y:de}=se;m.scissorTest=!0,m.scissor.set(0,0,m.width,Math.min(m.height,Math.ceil(m.height*(j+0.03)))),e.autoClear=!1,e.setRenderTarget(m),e.clear(),se.set(m.width,m.height),p.set(m.width,m.height),r.uH.value=j,e.render(i,s),t.matrixAutoUpdate=!1,t.matrix.copy(l),t.matrixWorldNeedsUpdate=!0,e.render(t,n),t.matrix.copy(v),t.matrixWorldNeedsUpdate=!0,t.updateMatrixWorld(),se.set(W,de),p.set(g.w,g.h),r.uH.value=-1,e.setRenderTarget(ne),e.autoClear=K,ee.forEach((I,le)=>{if(I)I.visible=ve[le]})}let A=0,w=0;function R(ee,j,ve=1){let ne=performance.now()/1000;if(ve<1&&ne-w<0.07)return;w=ne,o.uRp.value[A++%8].set(ee,j,ne,ve)}let P=130,_=Array.from({length:P},()=>({p:new N,v:new N,r:new N,w:new N,s:new N,age:9,life:0,m:0,hit:!1})),S=null,L=null,G=[],F=null,q=[],H=0,k=0,J=null,ae=null,z=new Fn;function fe(ee){J=ee;let{add:j,G:ve,M:ne,shell:K,scrGeo:se,PH:W,D:de,zS:I,k:le}=ee,Me=ve(new hl(1,0)),Ce=Me.attributes.position,Ye={};for(let st=0;st<Ce.count;st++){let Se=[Ce.getX(st),Ce.getY(st),Ce.getZ(st)].map((mt)=>mt.toFixed(2)).join(),Wt=Ye[Se]||(Ye[Se]=[0.6+Math.random()*0.7,0.75+Math.random()*0.6,0.55+Math.random()*0.7]);Ce.setXYZ(st,Ce.getX(st)*Wt[0],Ce.getY(st)*Wt[1],Ce.getZ(st)*Wt[2])}L=j(t,new lr(Me,ne(new Pt({transparent:!0,depthWrite:!1,vertexShader:XM,fragmentShader:qM,uniforms:{tSky:a.bgExtra.tSky,uRS:u,uT:{value:0},...d}})),P)),L.instanceMatrix.setUsage(Ds),L.frustumCulled=!1,L.renderOrder=30,L.visible=!1,_.forEach((st)=>st.age=st.life+9),z.scale.setScalar(0.0001),z.updateMatrix();for(let st=0;st<P;st++)L.setMatrixAt(st,z.matrix);L.instanceMatrix.needsUpdate=!0,F=ne(new Pt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:VM,uniforms:{uF:{value:0},uCr:{value:new N(0,0,9)},uT:{value:0},uC2:d.uC2}}));let pt=new We(se,F);pt.position.z=I+2.2*le,pt.renderOrder=17,K.add(pt);let $e=new We(se,F);$e.position.z=-de/2-0.5*le,$e.rotation.y=Math.PI,$e.renderOrder=17,K.add($e),G=[pt,$e],S=j(t,new We(ve(new $t(300*le,300*le)),ne(new Pt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ut,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:JM,uniforms:{uT:{value:0},uO:{value:0},...d}})))),S.renderOrder=45,S.visible=!1;let et=60,O=ve(new Jt),It=new Float32Array((et+1)*4),yt=[];for(let st=0;st<=et;st++)if(It.set([st/et,-1,st/et,1],st*4),st<et)yt.push(st*2,st*2+1,st*2+2,st*2+1,st*2+3,st*2+2);O.setAttribute("st",new je(It,2)),O.setAttribute("position",new je(new Float32Array((et+1)*6),3)),O.setIndex(yt),q=Array.from({length:7},()=>{let st=j(t,new We(O,ne(new Pt({transparent:!0,depthWrite:!1,blending:Ut,side:Ln,vertexShader:YM,fragmentShader:ZM,uniforms:{uA:{value:new N},uB:{value:new N},uSeed:{value:0},uW:{value:7*le},uO:{value:0},uC2:d.uC2}}))));return st.frustumCulled=!1,st.renderOrder=31,st.visible=!1,st.userData={t:9,n:0,d:0.3,wait:0},st})}function Z(ee,j,{w:ve=0,h:ne=0,speed:K=600,size:se=[5,17],up:W=120,out:de=0.7,lite:I=!1}={}){if(c||!L)return;let{k:le}=J;if(I)j=Math.ceil(j*0.35);for(let Me=0;Me<j;Me++){let Ce=_[H++%P],Ye=Math.random()*Math.PI*2,pt=Math.random()*2-1,$e=Math.sqrt(1-pt*pt);Ce.p.set(ee.x+(Math.random()-0.5)*ve,ee.y+(Math.random()-0.5)*ne,ee.z+(Math.random()-0.5)*20*le),Ce.v.set($e*Math.cos(Ye)+(ve?(Ce.p.x-ee.x)/ve:0),pt*0.8+(ne?(Ce.p.y-ee.y)/ne:0),$e*Math.sin(Ye)*de+0.25).normalize().multiplyScalar(K*le*(0.35+0.75*Math.random())),Ce.v.y+=W*le;let et=(se[0]+(se[1]-se[0])*Math.pow(Math.random(),2.2))*le;Ce.s.set(et*(0.35+Math.random()*0.5),et*(0.8+Math.random()*0.9),et*(0.2+Math.random()*0.35)),Ce.r.set(Math.random()*6.3,Math.random()*6.3,Math.random()*6.3),Ce.w.set((Math.random()-0.5)*16,(Math.random()-0.5)*16,(Math.random()-0.5)*16),Ce.age=0,Ce.life=3.2+Math.random()*2,Ce.hit=!1,Ce.rest=!1}L.visible=!0}function oe(ee,j){if(!L||!L.visible)return;let{k:ve}=J;k=0;let ne=Math.exp(-ee*0.55);for(let K=0;K<P;K++){let se=_[K];if(se.age>se.life+1.2){if(se.m)z.scale.setScalar(0.0001),z.position.set(0,-90000,0),z.updateMatrix(),L.setMatrixAt(K,z.matrix),se.m=0;continue}if(k++,se.m=1,se.age+=ee,!se.rest){se.v.y-=1250*ve*ee,se.v.x*=ne,se.v.z*=ne,se.p.addScaledVector(se.v,ee),se.r.addScaledVector(se.w,ee);let I=j+se.s.z*0.8;if(se.p.y<I&&se.v.y<0){se.p.y=I;let le=-se.v.y;if(!se.hit){if(se.hit=!0,R(se.p.x,se.p.z,Math.min(0.9,0.25+le/1600)),ae)ae(le)}if(le>90*ve)se.v.y=le*0.32,se.v.x*=0.7,se.v.z*=0.7,se.w.multiplyScalar(0.55);else if(se.v.y=0,se.v.x*=0.9,se.v.z*=0.9,se.w.multiplyScalar(0.8),Math.abs(se.v.x)+Math.abs(se.v.z)<5)se.rest=!0;se.r.x+=(Math.round(se.r.x/Math.PI-0.5)*Math.PI+Math.PI/2-se.r.x)*0.3}}let W=Math.min(1,Math.max(0,(se.age-se.life)/1.2)),de=1-W*W;z.position.copy(se.p),z.rotation.set(se.r.x,se.r.y,se.r.z),z.scale.set(se.s.x*de,se.s.y*de,se.s.z*de*de+0.001),z.updateMatrix(),L.setMatrixAt(K,z.matrix)}if(L.instanceMatrix.needsUpdate=!0,!k)L.visible=!1}function Oe(ee,j,ve=0.32,ne=0){let K=q.find((W)=>W.userData.t>=W.userData.d);if(!K||c)return;let se=K.material.uniforms;se.uA.value.copy(ee),se.uB.value.copy(j),K.userData.t=-ne,K.userData.d=ve}function Ae(ee){q.forEach((j)=>{let ve=j.userData;if(ve.t>=ve.d){j.visible=!1;return}if(ve.t+=ee,ve.t<0)return;if(j.visible=ve.t<ve.d,ve.n+=ee,ve.n>0.045)ve.n=0,j.material.uniforms.uSeed.value=Math.random();j.material.uniforms.uO.value=(1-ve.t/ve.d)*(0.55+0.45*Math.random())*1.5})}function he(ee,j){if(!F)return;F.uniforms.uF.value=ee,F.uniforms.uT.value=j;let ve=ee>0.001||F.uniforms.uCr.value.z<1.7;G[0].visible=ve,G[1].visible=ee>0.001}function ye(ee,j){if(F&&!c)F.uniforms.uCr.value.set(ee,j,0)}function Ee(ee,j,ve,ne){if(F&&F.uniforms.uCr.value.z<9)F.uniforms.uCr.value.z+=ee*Math.max(g.ts,0.3);he(ve,j),oe(ee*g.ts,ne),Ae(ee)}function Qe(ee,j,ve){if(!S)return;if(S.visible=ee>0.01,ee>0.01)S.position.copy(j),S.material.uniforms.uO.value=ee,S.material.uniforms.uT.value=ve}return{st:g,ball:Qe,resize:f,reflect:E,ripple:R,build:fe,shatter:Z,arc:Oe,crack:ye,frame:Ee,set onHit(ee){ae=ee},S:_}}function u0(){let e=null,t=null,n=null,i=!1,s=null,r={},a=(m)=>{let g=e.createBuffer(1,e.sampleRate*m,e.sampleRate),y=g.getChannelData(0);for(let v=0;v<y.length;v++)y[v]=Math.random()*2-1;return g},o=null;function l(){e=new(window.AudioContext||window.webkitAudioContext);let m=e.createDynamicsCompressor();t=e.createGain(),t.gain.value=0.0001,t.connect(m),m.connect(e.destination);let g=2.6,y=e.createBuffer(2,e.sampleRate*g,e.sampleRate);for(let E=0;E<2;E++){let A=y.getChannelData(E);for(let w=0;w<A.length;w++)A[w]=(Math.random()*2-1)*Math.pow(1-w/A.length,3.2)}let v=e.createConvolver();v.buffer=y,n=e.createGain(),n.gain.value=0.3,n.connect(v),v.connect(t),o=a(2),s=e.createGain(),s.gain.value=0.035;let f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=520,s.connect(f),f.connect(t),f.connect(n),[55,82.5,110.4,164.6].forEach((E,A)=>{let w=e.createOscillator();w.type=A%2?"sine":"sawtooth",w.frequency.value=E;let R=e.createGain();R.gain.value=A%2?0.8:0.22;let P=e.createOscillator(),_=e.createGain();P.frequency.value=0.05+A*0.031,_.gain.value=0.15,P.connect(_),_.connect(R.gain),w.connect(R),R.connect(s),w.start(),P.start()})}let c=(m,g,y,v,f)=>{m.gain.setValueAtTime(0.0001,g),m.gain.exponentialRampToValueAtTime(f,g+y),m.gain.exponentialRampToValueAtTime(0.0001,g+y+v)};function d(m,g,y,v,f,E,A,w=0.5){let R=e.currentTime,P=e.createBufferSource(),_=e.createBiquadFilter(),S=e.createGain();if(P.buffer=o,_.type=m,_.Q.value=v,_.frequency.setValueAtTime(g,R),_.frequency.exponentialRampToValueAtTime(y,R+f+E),c(S,R,f,E,A),P.connect(_),_.connect(S),S.connect(t),w)S.connect(n);P.start(R,Math.random()),P.stop(R+f+E+0.05)}function p(m,g,y,v,f,E="sine",A=0){let w=e.currentTime+A,R=e.createOscillator(),P=e.createGain();R.type=E,R.frequency.setValueAtTime(m,w),R.frequency.exponentialRampToValueAtTime(g,w+y+v),c(P,w,y,v,f),R.connect(P),P.connect(t),P.connect(n),R.start(w),R.stop(w+y+v+0.05)}let u={boom(){p(120,32,0.005,1.1,0.8),d("lowpass",900,90,0.6,0.005,0.9,0.5)},whoosh(){d("bandpass",260,1500,1.1,0.22,0.42,0.28)},ding(){[880,1318.5,1760].forEach((m,g)=>p(m,m*0.998,0.004,0.7-g*0.15,0.1/(g+1),"sine",g*0.05))},crack(){d("highpass",2600,5200,0.8,0.001,0.09,0.5),d("bandpass",3400,1400,4,0.001,0.16,0.4),[2300,3100,4300].forEach((m,g)=>p(m,m*0.97,0.001,0.22,0.05,"triangle",0.02+g*0.03))},tinkle(){let m=2200+Math.random()*2600;p(m,m*0.985,0.001,0.16+Math.random()*0.2,0.035,"sine")},zap(){d("bandpass",1800,5200,2.5,0.002,0.2,0.3),p(90,60,0.002,0.18,0.16,"sawtooth")},charge(){p(70,420,0.5,0.5,0.16,"sawtooth")}};return{toggle(){if(!e)l();return i=!i,e.resume(),t.gain.cancelScheduledValues(e.currentTime),t.gain.setTargetAtTime(i?0.8:0.0001,e.currentTime,0.12),i},hide(m){if(e)m||!i?e.suspend():e.resume()},play(m,g=0.05){if(!i||!e)return;let y=e.currentTime;if(y-(r[m]||-9)<g)return;r[m]=y;try{u[m]()}catch(v){}}}}(()=>{let e=window.P;if(!e)return;let{ease:t,lerp:n,seg:i,clamp:s,$:r,win:a,ptr:o,still:l}=e,c=Math.PI/180,d=(h)=>(h=s(h,0,1),h*h*h*(h*(h*6-15)+10)),p=(h,x=1.2)=>(h=s(h,0,1),1+(x+1)*(h-1)**3+x*(h-1)**2),u=r("gl"),m=null;try{m=new Tf({canvas:u,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(h){m=null}let g=window.ICE_MODE==="coin",y=(h)=>h<0.8?0.025:h<0.92?0.62+(h-0.8)/0.12*0.28:0.9+(h-0.92)/0.08*0.1,v=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
    void main(){vec2 uv=(gl_FragCoord.xy-.5*uV)/uV.y;
      vec2 q=vec2(fbm(uv*2.+uT*.05),fbm(uv*2.+vec2(5.2,1.3)-uT*.04));float f=fbm(uv*2.4+q*2.2+uT*.03);
      vec3 col=mix(vec3(.018,.01,.004),vec3(.3,.17,.04),f*f*1.3);col+=vec3(1.,.68,.22)*pow(f,5.)*1.2;
      col+=vec3(1.,.72,.3)*exp(-dot(uv,uv)*7.)*(.14+uA*.22);
      float tr=uK.z;if(tr>0.&&tr<1.5){vec2 tp=(uK.xy*uV-.5*uV)/uV.y;col+=vec3(1.,.75,.35)*exp(-pow((length(uv-tp)-tr*.6)/.03,2.))*(1.-tr/1.5)*.3;}
      col*=1.-.5*smoothstep(.4,1.,length(uv));gl_FragColor=vec4(pow(col,vec3(2.2)),1.);}`;if(!m||!m.capabilities.isWebGL2){if(window.ICE_FALLBACK)location.replace(window.ICE_FALLBACK);else document.documentElement.classList.add("nogl");return}let f=e.smooth();e.band();let E=window.ICE_LOGOS??"logos/",A=window.ICE_BEAR??"",w=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],R=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","“Why did gold go up today?”","5m"]],P=(h)=>`${E}${h}.jpg`;r("bgrid").innerHTML=w.map(([h,x,T])=>`<a href="${T}" target="_blank" rel="noopener sponsored" aria-label="${h}"><img src="${P(x)}" alt="${h}" loading="lazy"></a>`).join("");let _=0.5,S=0.7,L=0.615,G=(h)=>h<_?h*L/_:h<S?L:L+(h-S)*(1-L)/(1-S),F=(h)=>h<=L?h*_/L:S+(h-L)*(1-S)/(1-L),q=[["Start",0],["Spin",F(0.045)],["Alerts",F(0.17)],["Inside",F(0.33)],["3D",_+0.015],["Brokers",F(0.665)],["Join",F(0.935)]],H=e.goldDays(),k=[{k:"instagram",name:"Instagram",bg:"linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)",fg:"#ffffff",color:"#e1306c",full:!1,svg:'<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',url:"https://www.instagram.com/nanayawasmahannan/"},{k:"facebook",name:"Facebook",bg:"#ffffff",fg:"#1877f2",color:"#1877f2",full:!0,svg:'<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',url:"https://www.facebook.com/profile.php?id=61595902044097"},{k:"youtube",name:"YouTube",bg:"#ff0000",fg:"#ffffff",color:"#ff3b3b",full:!1,svg:'<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor"/><path fill="#ff0000" d="M10 9.2v5.6l5-2.8z"/>',url:"https://www.youtube.com/@nanayawasmahannan"},{k:"whatsapp",name:"WhatsApp",bg:"#25d366",fg:"#ffffff",color:"#25d366",full:!1,svg:'<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',url:"https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P"},{k:"telegram",name:"Telegram",bg:"#ffffff",fg:"#26a5e4",color:"#26a5e4",full:!0,svg:'<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',url:"https://t.me/iceupdate100"}],J=(h)=>{let x=h.b.slice(-16);return Math.max(...x.map((T)=>T[1]))-Math.min(...x.map((T)=>T[2]))},ae=H.length?H.slice().sort((h,x)=>J(x)-J(h))[0]:null,z=0,fe=6,Z=1,oe=null,Oe=0,Ae={},he=(h)=>Ae[h]||(Ae[h]=r(h)),ye={};function Ee(h,x,T=16){if(x=Math.round(s(x,0,1)*400)/400,ye[h]===x)return;ye[h]=x;let D=he(h);D.style.opacity=x,D.style.transform=x>=1?"none":`translateY(${(1-x)*T}px)`}let Qe=(h,x)=>{if(x=Math.round(s(x,0,1)*400)/400,ye[h]===x)return;ye[h]=x,he(h).style.opacity=x},ee=r("stage"),j=r("view"),ve=r("chap"),ne=j.clientWidth||innerWidth,K=j.clientHeight||innerHeight,se=Math.min(devicePixelRatio||1,2),W=Math.min(se,1.5),de=!1,I=1,le=172,Me=356,Ce=15,Ye=3.5,pt=30,$e=-300,et=140,O=116,It=70,yt=330,st=190,Se=7.5,Wt=40,mt=()=>K/(2*Math.tan(Wt/2*c));m.setPixelRatio(W),m.setSize(ne,K,!1),m.toneMapping=Vr,m.toneMappingExposure=l?0.95:0.1;let lt=new Ef(m,new xn(ne*W,K*W,{type:An,samples:2}));lt.setPixelRatio(W),lt.setSize(ne,K);let Lt=new li(Wt,ne/K,5,20000);Lt.position.set(0,0,mt());let C=new or,M=new or,X=new hr(-1,1,1,-1,0,1),_e={uV:{value:new ge(ne*W,K*W)},uT:{value:0},uA:{value:0},uK:{value:new N(0,0,9)}},ce=g?null:a0({renderer:m,bgCam:X,still:l});if(ce)Object.assign(_e,ce.bgExtra),ce.resize(ne*W,K*W);M.add(new We(new $t(2,2),new Pt({uniforms:_e,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:g?v:r0})));let Ne=new Rh(C,Lt);Ne.clear=!1,Ne.clearDepth=!0;let Le=new sa(new ge(ne,K),0.55,0.5,0.92),re=Le.setSize.bind(Le);Le.setSize=(h,x)=>re(Math.round(h*0.6),Math.round(x*0.6));let pe=new Ml({uniforms:{tDiffuse:{value:null},uT:{value:0},tB:{value:null},tH:{value:null},uSun:{value:new N},uL:{value:0},uAsp:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:g?`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`:c0});lt.addPass(new Rh(M,X)),lt.addPass(Ne),lt.addPass(Le),lt.addPass(new Cf),lt.addPass(pe);let Be=new to(m),ct=new or;ct.add(new We(new pl(100,48,24),new Pt({side:Kn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let U=(h,x,T,D,ie,me,Ie)=>{let Ke=new We(new $t(h,x),new Ht({color:new it(me).multiplyScalar(Ie),side:Ln}));Ke.position.set(T,D,ie),Ke.lookAt(0,0,0),ct.add(Ke)};U(80,18,0,78,20,16777215,4),U(14,80,88,5,15,14085375,2.2),U(14,80,-88,5,25,15130879,1.6),U(60,30,10,25,-88,16777215,0.8),C.environment=Be.fromScene(ct,0.02,0.1,1000).texture,C.add(new xh(9476280,0.18));let ue=new _h(16777215,1.1);ue.position.set(-300,600,800),C.add(ue);let xe=new na(12101887,0.75,0,0),Pe=new na(11070719,0.75,0,0);if(C.add(xe,Pe),g){let h=new na(16766362,0.55,0,0),x=new na(16760944,0.3,0,0);h.position.set(-300,460,760),x.position.set(340,-120,520),C.add(h,x)}let Xe=Math.min(8,m.capabilities.getMaxAnisotropy()),De=(h,x)=>{let T=document.createElement("canvas");return T.width=h,T.height=x,[T,T.getContext("2d")]},Ue=(h,x=!0,T=!0)=>{let D=new ah(h);if(x)D.colorSpace=il;if(D.anisotropy=Xe,!T)D.generateMipmaps=!1,D.minFilter=On;return D},Fe="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",ht=(h,x)=>`${h} ${x}px ${Fe}`,qe=(h,x,T,D,ie,me)=>{h.beginPath(),h.roundRect(x,T,D,ie,me)};function Ve(h,x,T,D,ie,me){h.save(),h.strokeStyle=ie,h.lineWidth=me,h.lineCap="round";for(let Ie=0;Ie<6;Ie++)h.save(),h.translate(x,T),h.rotate(Ie*Math.PI/3),h.beginPath(),h.moveTo(0,0),h.lineTo(0,-D),h.moveTo(-D*0.3,-D*0.72),h.lineTo(0,-D*0.48),h.lineTo(D*0.3,-D*0.72),h.stroke(),h.restore();h.restore()}let Et=(h,x,T,D,ie)=>{h.fillStyle=ie,h.beginPath(),h.moveTo(x-D*0.35,T-D*0.45),h.lineTo(x+D*0.5,T),h.lineTo(x-D*0.35,T+D*0.45),h.closePath(),h.fill()},bn=(h,x,T,D,ie)=>{h.fillStyle=ie,h.beginPath(),h.moveTo(x,T-D*0.55),h.lineTo(x+D*0.45,T),h.lineTo(x,T+D*0.55),h.lineTo(x-D*0.45,T),h.closePath(),h.fill()};function ei(h,x=256){let[T,D]=De(x,x),ie=D.createRadialGradient(x/2,x/2,0,x/2,x/2,x/2);return h.forEach(([me,Ie])=>ie.addColorStop(me,Ie)),D.fillStyle=ie,D.fillRect(0,0,x,x),Ue(T,!1)}let Hi=ei([[0,"rgba(255,255,255,1)"],[0.25,"rgba(255,255,255,.45)"],[0.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),ro=ei([[0,"rgba(0,0,0,.9)"],[0.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function ao(h,x,T,D){let[ie,me]=De(h,x);return me.shadowColor="#ffffff",me.shadowBlur=T*0.8,me.strokeStyle="#ffffff",me.lineWidth=3,qe(me,T,T,h-T*2,x-T*2,D),me.stroke(),me.stroke(),Ue(ie,!1)}let ti={cardFrame:ao(256,160,16,30),phoneFrame:ao(256,530,12,40),holoFrame:(()=>{let[h,x]=De(256,512);return x.fillStyle="rgba(255,255,255,.08)",qe(x,4,4,248,504,20),x.fill(),x.strokeStyle="#fff",x.lineWidth=3,x.stroke(),Ue(h,!1)})(),roundA:(()=>{let[h,x]=De(256,154);return x.fillStyle="#000",x.fillRect(0,0,256,154),x.fillStyle="#fff",qe(x,0,0,256,154,30),x.fill(),Ue(h,!1)})(),snowMask:(()=>{let[h,x]=De(256,256);return x.fillStyle="#000",x.fillRect(0,0,256,256),Ve(x,128,128,92,"#ffffff",15),Ue(h,!1)})(),bar:(()=>{let[h,x]=De(256,8),T=x.createLinearGradient(0,0,256,0);return T.addColorStop(0,"#8f7dff"),T.addColorStop(1,"#5ee7ff"),x.fillStyle=T,x.fillRect(0,0,256,8),Ue(h)})()},xi=3.103030303030303;function ra(h){let x=h.createLinearGradient(0,0,204.8,1083);x.addColorStop(0,"#141a33"),x.addColorStop(0.6,"#0a0d1a"),x.addColorStop(1,"#121a33"),h.fillStyle=x,h.fillRect(0,0,512,1083);let T=xi;h.fillStyle="#e9edff",h.textBaseline="middle",h.font=ht(600,10*T),h.fillText("9:41",20*T,17*T);for(let D=0;D<4;D++)qe(h,(118+D*4)*T,(18-D*1.4)*T,2.6*T,(2+D*1.4)*T,0.6*T),h.fill();h.strokeStyle="rgba(233,237,255,.7)",h.lineWidth=0.8*T,qe(h,138*T,13.5*T,15*T,7*T,2*T),h.stroke(),qe(h,139.4*T,14.9*T,9.5*T,4.2*T,1.2*T),h.fill(),qe(h,153.6*T,15.8*T,1.2*T,2.4*T,0.5*T),h.fill()}let[Al,El]=De(512,1083),ks=Ue(Al);function oo(){let h=El,x=xi;ra(h),h.textBaseline="top",h.fillStyle="rgba(233,237,255,.8)",h.font=ht(600,10*x),h.fillText("Ice Update",16*x,31*x),Ve(h,512-18*x,36*x,5*x,"rgba(233,237,255,.8)",1.2*x),h.fillStyle="rgba(233,237,255,.66)",h.fillText("Gold · XAUUSD",16*x,47*x);let T=H[z];if(h.textBaseline="bottom",h.font=ht(600,8*x),h.fillStyle="rgba(233,237,255,.5)",T)h.fillText("Replay of real gold · "+e.dateOf(T.t),16*x,1083-9*x);ks.needsUpdate=!0}let[Cl,ur]=De(512,1083),lo=Ue(Cl);function Rl(){let h=ur,x=xi;ra(h),h.textBaseline="top",h.fillStyle="#e9edff",h.font=ht(800,20*x),h.fillText("Brokers",16*x,36*x),h.fillStyle="rgba(233,237,255,.66)",h.font=ht(600,10*x),h.fillText("8 trusted brokers",16*x,62*x),lo.needsUpdate=!0}let[Pl,Ph]=De(512,133),co=Ue(Pl,!0,!1),dr="—",aa="",b="#3ee6a4",B=!0,te=0,[Y,Q]=De(512,512),ze=Ue(Y,!0,!0);function tt(){let h=Q;h.clearRect(0,0,512,512),h.textAlign="center",h.textBaseline="middle",h.shadowColor="rgba(255,190,100,.7)",h.shadowBlur=16,h.font="700 25px Inter, system-ui, sans-serif",h.fillStyle="rgba(255,236,200,.9)",h.fillText("GOLD · XAUUSD",256,168),h.font="800 88px Inter, system-ui, sans-serif",h.fillStyle="#fff8ea",h.fillText(dr,256,246),h.font="700 30px Inter, system-ui, sans-serif",h.fillStyle=b,h.fillText(aa,256,312);let x=H[z].b.slice(0,Math.max(2,fe)),T=Math.min(...x.map((me)=>me[2])),D=Math.max(...x.map((me)=>me[1])),ie=x.length;h.shadowBlur=12,h.shadowColor=b,h.strokeStyle=b,h.lineWidth=4,h.lineJoin="round",h.beginPath(),x.forEach((me,Ie)=>{let Ke=166+Ie/Math.max(1,H[z].b.length-1)*180,Ge=392-(me[3]-T)/Math.max(0.01,D-T)*46;Ie?h.lineTo(Ke,Ge):h.moveTo(Ke,Ge)}),h.stroke(),h.shadowBlur=0,ze.needsUpdate=!0}function ke(){let h=Ph,x=xi;if(h.clearRect(0,0,512,133),h.textBaseline="top",h.font=ht(800,22*x),h.fillStyle="#ffffff",h.fillText(dr,16*x,2*x),h.font=ht(600,10*x),h.fillStyle=b,h.fillText(aa,16*x,29*x),co.needsUpdate=!0,B=!1,g)tt()}let[Ze,dt]=De(512,680),vt=Ue(Ze),Ot=[],rt=w.map(([h,x],T)=>{let D=new Image,ie=new Un(D);return ie.colorSpace=il,ie.anisotropy=Xe,D.onload=()=>{ie.needsUpdate=!0;try{m.initTexture(ie)}catch(me){}Ct()},D.src=P(x),Ot[T]=D,ie});function Ct(){let h=dt;h.clearRect(0,0,512,680),Ot.forEach((me,Ie)=>{if(!me||!me.complete||!me.naturalWidth)return;let Ke=Ie%2*274.432,Ge=Math.floor(Ie/2)*179.15306666666666;h.save(),qe(h,Ke,Ge,237.568,142.5408,26),h.clip(),h.drawImage(me,Ke,Ge,237.568,142.5408),h.restore()}),vt.needsUpdate=!0}let[vn,ln]=De(512,123),tn=Ue(vn,!0,!1),Kt={e:0,msg:"",dirty:!0};function nt(h=0){let x=ln,D=s(Kt.e,0,1.2),ie=n(53,148,D)*3.4133333333333336,me=n(15.5,30,Math.min(1,D))*3.4133333333333336;if(x.clearRect(0,0,512,123),qe(x,256-ie/2,61.5-me/2,ie,me,me/2),x.fillStyle="#000",x.fill(),D>0.55){let Ie=s((D-0.55)/0.4,0,1);x.globalAlpha=Ie,x.textBaseline="middle";let Ke=256-ie/2+47.78666666666667;x.fillStyle="#f3c969",x.beginPath(),x.arc(Ke,61.5,(2.2+0.6*Math.sin(h*6))*3.4133333333333336,0,Math.PI*2),x.fill(),x.font=ht(700,29.013333333333335),x.fillText(Kt.msg.startsWith("Gold")?"LIVE":"ICE",Ke+20.48,62),x.fillStyle="#ffffff",x.font=ht(600,30.720000000000002),x.textAlign="right",x.fillText(Kt.msg,256+ie/2-40.96,62),x.textAlign="left",x.globalAlpha=1}tn.needsUpdate=!0,Kt.dirty=!1}let[Hn,Qt]=De(384,288),Ci=Ue(Hn,!0,!1);function Dn(h){let x=H[z];if(!x)return;let T=Qt,D=384,ie=288,me=x.b.slice(0,fe),Ie=x.b.length,Ke=2.526315789473684,Ge=1/0,be=-1/0;x.b.forEach((nn)=>{Ge=Math.min(Ge,nn[2]),be=Math.max(be,nn[1])});let Mt=(nn)=>6*Ke+(be-nn)/(be-Ge)*(ie-12*Ke),ot=D/Ie;T.clearRect(0,0,D,ie),T.strokeStyle="rgba(255,255,255,.07)",T.lineWidth=2;for(let nn=1;nn<4;nn++)T.beginPath(),T.moveTo(0,ie*nn/4),T.lineTo(D,ie*nn/4),T.stroke();me.forEach(([nn,Ji,en,fn],pn)=>{let mn=pn===me.length-1,sn=mn?h:1,Rn=ot*pn+ot/2,vs=fn>=nn?"#3ee6a4":"#ff6a86",_s=Mt(Math.min(nn,fn)),Zn=Mt(Math.max(nn,fn)),Nn=Mt(en),ci=Mt(Ji);T.globalAlpha=mn?0.4+0.6*sn:1,T.strokeStyle=T.fillStyle=vs,T.lineWidth=2,T.beginPath(),T.moveTo(Rn,Nn),T.lineTo(Rn,Nn-(Nn-ci)*sn),T.stroke();let wn=Math.max(3,_s-Zn)*sn;T.fillRect(Rn-ot*0.32,_s-wn,ot*0.64,wn),T.globalAlpha=1});let Dt=me[me.length-1][3],Bt=x.b[0][0],cn=Dt-Bt;T.setLineDash([6,6]),T.strokeStyle="rgba(255,255,255,.3)",T.lineWidth=2,T.beginPath(),T.moveTo(0,Mt(Dt)),T.lineTo(D,Mt(Dt)),T.stroke(),T.setLineDash([]),Ci.needsUpdate=!0;let dn=oe==null?Dt:oe;if(dr="$"+(dn+(Dt-dn)*t(h)).toFixed(2),h>=1)oe=Dt;if(aa=(cn>=0?"▲ +":"▼ ")+cn.toFixed(2)+" today",b=cn>=0?"#3ee6a4":"#ff6a86",B=!0,Kt.e>0.5&&Kt.msg.startsWith("Gold"))Kt.msg="Gold "+dr,Kt.dirty=!0}let fr=3.4594594594594597,[Wi,cs]=De(512,173),kt=Ue(Wi);function Cn(){let h=cs,x=fr;h.clearRect(0,0,512,173),qe(h,0,0,512,173,14*x),h.fillStyle="rgba(246,246,250,.96)",h.fill(),qe(h,12*x,10*x,30*x,30*x,10*x),h.fillStyle="#6a4cff",h.fill(),Et(h,27*x,25*x,13*x,"#fff"),h.textBaseline="top",h.fillStyle="#17132a",h.font=ht(600,10.5*x),h.fillText("Lesson 12",52*x,9*x),h.fillStyle="#6a6480",h.font=ht(500,10*x),h.fillText("Support and resistance",52*x,22*x),qe(h,52*x,37*x,84*x,4*x,2*x),h.fillStyle="#e4e1f2",h.fill(),kt.needsUpdate=!0}let[ui,hn]=De(512,173),yn=Ue(ui,!0,!1),qn="",hs=!1,Rf=-1;function oa(h=0){let x=hn,T=fr;if(x.clearRect(0,0,512,173),qe(x,0,0,512,173,14*T),x.fillStyle="rgba(246,246,250,.96)",x.fill(),qe(x,12*T,10*T,30*T,30*T,10*T),x.fillStyle="#17132a",x.fill(),Ve(x,27*T,25*T,8*T,"#fff",1.8*T),x.textBaseline="top",x.fillStyle="#17132a",x.font=ht(600,10.5*T),x.fillText("Ask Ice",52*T,11*T),x.fillStyle="#6a6480",x.font=ht(500,10*T),hs){x.fillText("Ice is typing",52*T,25*T);let D=52*T+x.measureText("Ice is typing ").width;for(let ie=0;ie<3;ie++){let me=Math.max(0,Math.sin(h*7-ie*0.9));x.globalAlpha=0.4+0.6*me,x.beginPath(),x.arc(D+ie*7*T,31*T-me*2*T,1.7*T,0,Math.PI*2),x.fill()}x.globalAlpha=1}else{let D=qn;while(D.length>1&&x.measureText(D).width>90*T)D=D.slice(0,-1);x.fillText(D,52*T,25*T)}yn.needsUpdate=!0}function Pf([h,x,T,D,ie]){let[Ge,be]=De(660,120);qe(be,2,2,656,116,36),be.fillStyle="rgba(24,26,40,.95)",be.fill(),be.strokeStyle="rgba(255,255,255,.12)",be.lineWidth=2,be.stroke(),qe(be,24,28,64,64,20),be.fillStyle=h,be.fill();let Mt=56,ot=60;if(x==="play")Et(be,Mt,ot,26,"#fff");else if(x==="diamond")bn(be,Mt,ot,28,"#fff");else Ve(be,Mt,ot,16,"#fff",4.4);return be.textBaseline="alphabetic",be.fillStyle="#f1f2ff",be.font=ht(600,24),be.fillText(T,108,54),be.fillStyle="#9aa0c2",be.font=ht(500,22),be.fillText(D,108,86),be.fillStyle="#8a85a0",be.font=ht(500,20),be.textAlign="right",be.fillText(ie,636,44),be.textAlign="left",Ue(Ge)}let Il=R.map(Pf);function If(){oo(),Rl(),Cn(),oa(),Dn(1),ke(),Ct(),nt(),R.forEach((h,x)=>{let T=Pf(h);Il[x].image=T.image,Il[x].needsUpdate=!0,T.dispose()})}if(If(),document.fonts&&document.fonts.ready)document.fonts.ready.then(If);let Ri=(h)=>new it(6219775).multiplyScalar(h),Ll=(h)=>new it(16761946).multiplyScalar(h),Rt={titanium:new jn({color:9211802,metalness:1,roughness:0.3,envMapIntensity:1}),band:new jn({color:1842466,metalness:0.1,roughness:0.6}),backGlass:new jn({color:3882571,metalness:0,roughness:0.48,envMapIntensity:1.05}),bump:new jn({color:3816777,metalness:0,roughness:0.14,envMapIntensity:1.15}),lensRing:new jn({color:10790834,metalness:1,roughness:0.14,envMapIntensity:1.1}),lensGlass:new Qr({color:329224,metalness:0,roughness:0.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new jn({color:131587,roughness:0.1,metalness:0,emissive:1120836,emissiveIntensity:0.5}),dark:new jn({color:328967,roughness:0.4,metalness:0}),flash:new Ht({color:new it(16774108)}),logo:new jn({color:13948896,metalness:1,roughness:0.1,envMapIntensity:1.3,alphaMap:ti.snowMask,alphaTest:0.45}),scrA:new Ht({map:ks}),scrB:new Ht({map:lo,transparent:!0,opacity:0,depthWrite:!1}),price:new Ht({map:co,transparent:!0,depthWrite:!1}),island:new Ht({map:tn,transparent:!0,depthWrite:!1}),mini:new Ht({map:vt,transparent:!0,opacity:0,depthWrite:!1}),chart:new Ht({map:Ci,transparent:!0,depthWrite:!1}),lesson:new Ht({map:kt,transparent:!0,depthWrite:!1}),ask:new Ht({map:yn,transparent:!0,depthWrite:!1}),bar:new Ht({map:ti.bar,transparent:!0,depthWrite:!1}),glow:new Ht({color:new it(13221119),transparent:!0,opacity:0,blending:Ut,depthWrite:!1}),glass:new jn({color:0,metalness:0,roughness:0.05,envMapIntensity:1.2,transparent:!0,blending:Ut,depthWrite:!1}),scan:new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new jn({color:15317321,metalness:1,roughness:0.24,envMapIntensity:1.25}),sweep:new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uS:{value:-1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}"})},d0=new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uT:{value:0},uO:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=${g?"mix(vec3(1.,.6,.2),vec3(1.,.86,.5),.5+.5*sin(a*2.+uT*.1))":"mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1))"};
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`}),Ih={};[["up",6219775],["dn",16738984]].forEach(([h,x])=>{let T=new it(x);Ih[h]={fill:new Ht({color:T.clone().multiplyScalar(0.9),transparent:!0,opacity:0.22,blending:Ut,depthWrite:!1}),edge:new Qa({color:T.clone().multiplyScalar(1.6),transparent:!0,opacity:0.9,blending:Ut,depthWrite:!1}),wick:new Ht({color:T.clone().multiplyScalar(1.3),transparent:!0,opacity:0.85,blending:Ut,depthWrite:!1})}});let Dl={up:new jn({color:3136668,emissive:3136668,emissiveIntensity:0.45,roughness:0.35,metalness:0.25}),dn:new jn({color:15751039,emissive:15751039,emissiveIntensity:0.45,roughness:0.35,metalness:0.25})},di=1600,at={pos:new Float32Array(di*3),vel:new Float32Array(di*3),col:new Float32Array(di*3),size:new Float32Array(di),alpha:new Float32Array(di),life:new Float32Array(di),max:new Float32Array(di),drag:new Float32Array(di),grav:new Float32Array(di),s0:new Float32Array(di),kind:new Float32Array(di),head:0,dirtyCol:!1},pr=new Jt,Yn={v:new je(at.vel,3),p:new je(at.pos,3),c:new je(at.col,3),s:new je(at.size,1),a:new je(at.alpha,1)};Object.values(Yn).forEach((h)=>h.setUsage(Ds)),at.vel=Yn.v.array,at.pos=Yn.p.array,at.col=Yn.c.array,at.size=Yn.s.array,at.alpha=Yn.a.array,pr.setAttribute("position",Yn.p),pr.setAttribute("color",Yn.c),pr.setAttribute("size",Yn.s),pr.setAttribute("alpha",Yn.a),pr.setAttribute("vel",Yn.v);let Lh=`attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;uniform float uRef;uniform float uFY;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;if(uRef>.5){float hh=position.y-uFY;vA*=hh>0.?exp(-hh/240.)*.4:0.;}if(vA<.015){gl_PointSize=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(90.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,Dh=`varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`,mr=new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uD:{value:W},uRes:{value:new ge(800,1600)},uSt:{value:0.055},uRef:{value:0},uFY:{value:0}},vertexShader:Lh,fragmentShader:Dh}),Lf=new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uD:mr.uniforms.uD,uRes:mr.uniforms.uRes,uSt:mr.uniforms.uSt,uRef:{value:1},uFY:{value:0}},vertexShader:Lh,fragmentShader:Dh}),ho=new ki(pr,mr);ho.frustumCulled=!1,ho.renderOrder=50,ho.visible=!1,C.add(ho);let Vi=new ki(pr,Lf);Vi.frustumCulled=!1,Vi.renderOrder=49,Vi.matrixAutoUpdate=!1,Vi.visible=!1,C.add(Vi);let ni={gold:[1,0.78,0.35],cyan:[0.37,0.9,1],violet:[0.62,0.52,1],pink:[1,0.42,0.66],white:[1,1,1],green:[0.2,0.95,0.6],amber:[1,0.58,0.18],instagram:[1,0.3,0.55],facebook:[0.2,0.55,1],youtube:[1,0.25,0.25],whatsapp:[0.2,0.9,0.45],telegram:[0.25,0.7,1]};function gr(h,x,T,D,ie,me,Ie,Ke,Ge,be=2,Mt=0,ot=1.5,Dt=0){if(g&&(Ge===ni.cyan||Ge===ni.violet||Ge===ni.green||Ge===ni.pink))Ge=Math.random()<0.55?ni.gold:ni.amber;let Bt=at.head;at.head=(at.head+1)%di;let cn=Bt*3;at.pos[cn]=h,at.pos[cn+1]=x,at.pos[cn+2]=T,at.vel[cn]=D,at.vel[cn+1]=ie,at.vel[cn+2]=me,at.col[cn]=Ge[0]*ot,at.col[cn+1]=Ge[1]*ot,at.col[cn+2]=Ge[2]*ot,at.life[Bt]=0,at.max[Bt]=Ie,at.drag[Bt]=be,at.grav[Bt]=Mt,at.s0[Bt]=Ke,at.size[Bt]=Ke,at.alpha[Bt]=0,at.kind[Bt]=Dt,at.dirtyCol=!0}function ii(h,x,T={}){if(l)return;let{speed:D=320,life:ie=[0.6,1.3],size:me=[2.5,6],pal:Ie=["gold","cyan","violet"],drag:Ke=2.4,grav:Ge=160,hdr:be=1.5}=T,Mt=de?Math.ceil(x*0.4):x;for(let ot=0;ot<Mt;ot++){let Dt=Math.random()*2-1,Bt=Math.random()*Math.PI*2,cn=Math.sqrt(1-Dt*Dt),dn=D*(0.35+Math.random()*0.65);gr(h.x,h.y,h.z,cn*Math.cos(Bt)*dn,Dt*dn,cn*Math.sin(Bt)*dn,n(ie[0],ie[1],Math.random()),n(me[0],me[1],Math.random())*I,ni[Ie[Math.random()*Ie.length|0]],Ke,Ge,be)}}function f0(h){let x=0;for(let T=0;T<di;T++){if(at.max[T]<=0)continue;x++,at.life[T]+=h;let D=at.life[T]/at.max[T],ie=T*3;if(D>=1){at.max[T]=0,at.alpha[T]=0,at.size[T]=0,at.vel[ie]=at.vel[ie+1]=at.vel[ie+2]=0;continue}let me=Math.exp(-at.drag[T]*h);if(at.vel[ie]*=me,at.vel[ie+1]=at.vel[ie+1]*me-at.grav[T]*h,at.vel[ie+2]*=me,at.pos[ie]+=at.vel[ie]*h,at.pos[ie+1]+=at.vel[ie+1]*h,at.pos[ie+2]+=at.vel[ie+2]*h,at.kind[T]===1)at.alpha[T]=Math.min(1,D*5)*(0.45+0.45*D)*Math.min(1,(1-D)*7),at.size[T]=at.s0[T]*(1+D*0.5);else at.alpha[T]=Math.min(1,D*12)*Math.pow(1-D,1.4),at.size[T]=at.s0[T]*(1-D*0.45)}if(x)Yn.v.needsUpdate=!0,Yn.p.needsUpdate=!0,Yn.s.needsUpdate=!0,Yn.a.needsUpdate=!0;if(at.dirtyCol)Yn.c.needsUpdate=!0,at.dirtyCol=!1;if(ho.visible=x>0,Vi.visible=x>0&&!de&&!(ut&&ut.st.on),Vi.visible)Vi.matrix.copy(vr),Vi.matrixWorldNeedsUpdate=!0,Lf.uniforms.uFY.value=$e}let Nl={uT:{value:0},uW:{value:new an(-9,-9,-9,-9)},uC1:{value:ce?ce.c1:new it},uC2:{value:ce?ce.c2:new it}},la=new We(new $t(7000,7000),new Pt({transparent:!0,depthWrite:!1,uniforms:Nl,vertexShader:o0,fragmentShader:!g?l0:`uniform float uT;uniform vec4 uW;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vW;float fh(float n){return fract(sin(n*91.7)*4375.85);}void main(){float d=length(vW.xz);
      vec2 g=vW.xz/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));
      float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){wave+=exp(-pow((d-age*620.)/55.,2.))*(1.-age/2.4);}}
      vec2 li=floor(g+.5);float rz=pow(fract(vW.z/760.-uT*(.16+.2*fh(li.x))+fh(li.x+3.)),14.)*step(q.x,1.6)*step(.55,fh(li.x+8.));float rx=pow(fract(vW.x/760.+uT*(.14+.16*fh(li.y+5.))+fh(li.y)),14.)*step(q.y,1.6)*step(.7,fh(li.y+2.));float run=rz+rx;
      vec3 lc=${g?"vec3(1.,.68,.26)":"mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003))"};
      vec3 col=${g?"vec3(.007,.004,.002)+vec3(.1,.065,.025)*exp(-d*d/90000.)+lc*line*fl*(.045+wave*1.5)+lc*wave*fl*.12":"vec3(.005,.005,.012)+vec3(.05,.047,.09)*exp(-d*d/90000.)+lc*line*fl*(.2+wave*1.8+run*2.2)+lc*wave*fl*.1"};
      gl_FragColor=vec4(col,max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}`}));if(la.rotation.x=-Math.PI/2,la.renderOrder=1,C.add(la),!g)la.scale.setScalar(3.6);let vr=new Gt,Df=new it(16777215),ut=ce?h0({renderer:m,scene:C,camera:Lt,bgScene:M,bgCam:X,bgU:_e,sky:ce,floorU:Nl,RM:vr,still:l}):null,uo=g?null:u0(),Wn=(h,x)=>{if(uo)uo.play(h,x)},Ul=(h)=>{try{if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(h)}catch(x){}};if(ut)ut.resize(ne*W,K*W),ut.onHit=()=>Wn("tinkle",0.035);let Vt=new Xn;C.add(Vt);let Nh=[],Fl=[],ft=(h)=>(Fl.push(h),h),Xt=(h)=>(Fl.push(h),h);function fo(h,x,T,D){let ie=document.createElement("canvas");ie.width=h,ie.height=x;let me=ie.getContext("2d");T(me,h,x);let Ie=me.getImageData(0,0,h,x).data,Ke=me.createImageData(h,x),Ge=Ke.data,be=(Mt,ot)=>Ie[(Math.min(x-1,Math.max(0,ot))*h+(Mt+h)%h)*4]/255;for(let Mt=0;Mt<x;Mt++)for(let ot=0;ot<h;ot++){let Dt=(be(ot+1,Mt)-be(ot-1,Mt))*D,Bt=(be(ot,Mt+1)-be(ot,Mt-1))*D,cn=Math.hypot(Dt,Bt,1),dn=(Mt*h+ot)*4;Ge[dn]=(-Dt/cn*0.5+0.5)*255,Ge[dn+1]=(Bt/cn*0.5+0.5)*255,Ge[dn+2]=(1/cn*0.5+0.5)*255,Ge[dn+3]=255}return me.putImageData(Ke,0,0),Ue(ie,!1)}function Nf(h,x,T,D,ie){h.save(),h.translate(x,x),h.fillStyle="#dcdcdc",h.font=`800 ${ie}px Arial, sans-serif`,h.textAlign="center",h.textBaseline="middle";for(let me=0;me<D.length;me++)h.save(),h.rotate(me/D.length*Math.PI*2),h.translate(0,-T),h.fillText(D[me],0,0),h.restore();h.restore()}function Uf(h,x,T,D,ie){for(let me=0;me<D;me++){let Ie=me/D*Math.PI*2;h.fillStyle="#b4b4b4",h.beginPath(),h.arc(x+Math.cos(Ie)*T,x+Math.sin(Ie)*T,ie,0,7),h.fill()}}let Ff=null,p0=()=>Ff||(Ff={front:fo(640,640,(h,x)=>{let T=x/2;h.fillStyle="#000",h.fillRect(0,0,x,x),h.save(),h.translate(T,T);for(let D=0;D<200;D++)h.rotate(Math.PI/100),h.fillStyle=D%2?"#161616":"#030303",h.fillRect(0,-1.3,T*0.7,2.6);h.restore(),h.filter="blur(1px)",h.strokeStyle="#a0a0a0",h.lineWidth=5,h.beginPath(),h.arc(T,T,T*0.71,0,7),h.stroke(),Uf(h,T,T*0.955,90,4),Nf(h,T,T*0.835,"ICE UPDATE • FREE TRADING LESSONS • REAL GOLD • ",33)},6),back:fo(640,640,(h,x)=>{let T=x/2;h.fillStyle="#000",h.fillRect(0,0,x,x),h.save(),h.translate(T,T);for(let D=0;D<48;D++)h.rotate(Math.PI/24),h.fillStyle="#121212",h.beginPath(),h.moveTo(0,0),h.lineTo(T*0.7,-6),h.lineTo(T*0.7,6),h.fill();h.restore(),h.filter="blur(1.2px)",h.fillStyle="#e6e6e6",h.textAlign="center",h.textBaseline="middle",h.font="700 270px Georgia, serif",h.fillText("❄",T,T*0.96),h.strokeStyle="#a0a0a0",h.lineWidth=5,h.beginPath(),h.arc(T,T,T*0.71,0,7),h.stroke(),Uf(h,T,T*0.955,90,4),Nf(h,T,T*0.835,"LEARN • PRACTISE • GROW • ICE UPDATE • ",33)},6),edge:fo(1024,8,(h,x,T)=>{for(let D=0;D<x;D++){let ie=128+127*Math.sin(D/x*Math.PI*2*150);h.fillStyle=`rgb(${ie},${ie},${ie})`,h.fillRect(D,0,1,T)}},3)}),Of=null,Bf=()=>Of||(Of={face:fo(256,256,(h,x)=>{h.fillStyle="#000",h.fillRect(0,0,x,x),h.filter="blur(1.5px)",h.fillStyle="#fff",h.beginPath(),h.arc(128,128,126,0,7),h.fill(),h.fillStyle="#1a1a1a",h.beginPath(),h.arc(128,128,110,0,7),h.fill(),h.strokeStyle="#707070",h.lineWidth=3,h.beginPath(),h.arc(128,128,101,0,7),h.stroke();for(let T=0;T<48;T++){let D=T/48*Math.PI*2;h.fillStyle="#888",h.beginPath(),h.arc(128+Math.cos(D)*93,128+Math.sin(D)*93,2.2,0,7),h.fill()}h.fillStyle="#f0f0f0",h.textAlign="center",h.textBaseline="middle",h.font="700 88px Georgia, serif",h.fillText("❄",128,112),h.font="800 34px Arial, sans-serif",h.fillText("ICE",128,178)},5),edge:fo(512,8,(h,x,T)=>{for(let D=0;D<x;D++){let ie=128+127*Math.sin(D/x*Math.PI*2*90);h.fillStyle=`rgb(${ie},${ie},${ie})`,h.fillRect(D,0,1,T)}},3)}),un=(h,x)=>(h.add(x),Nh.push(x),x);function Ol(h,x,T){let D=new ja,ie=-h/2,me=-x/2;return D.moveTo(ie+T,me),D.lineTo(ie+h-T,me),D.absarc(ie+h-T,me+T,T,-Math.PI/2,0,!1),D.lineTo(ie+h,me+x-T),D.absarc(ie+h-T,me+x-T,T,0,Math.PI/2,!1),D.lineTo(ie+T,me+x),D.absarc(ie+T,me+x-T,T,Math.PI/2,Math.PI,!1),D.lineTo(ie,me+T),D.absarc(ie+T,me+T,T,Math.PI,Math.PI*1.5,!1),D}function m0(h,x,T){let D=new fl(Ol(h,x,T),14),ie=D.attributes.position,me=D.attributes.uv;for(let Ie=0;Ie<ie.count;Ie++)me.setXY(Ie,ie.getX(Ie)/h+0.5,ie.getY(Ie)/x+0.5);return me.needsUpdate=!0,D}let Mn,gn,si,po,Gs=[],qt={},mo,Bl=[],ca=null,_r,xr,Pi,ha=[],Uh=[],$M=[],yr=[],Mr=null,Xi=null,zl=[],fi=null,ua=null,Ii=null,us=null,da=[],Fh=[],kl=0,fa=10,Oh=140,zf=24,go=[],vo=!1,Sr=null,Hs=null,br=null,kf=[],wr,_o,pa,xo,Tr,ma,yo,pi,Ws,ds,Ar=20,Gf=60,Hf=Array.from({length:Gf},()=>({p:new N,v:new N,r:new N,w:new N,age:9,life:0,fy:0}));function Wf(){Nh.forEach((Re)=>Re.parent&&Re.parent.remove(Re)),Nh=[],Fl.forEach((Re)=>Re.dispose&&Re.dispose()),Fl=[],I=Math.min(ne/390,K/800,1.6),le=172*I,Me=356*I,Ce=15*I,Ye=3.5*I,pt=30*I,Se=Ce/2,Vt.position.y=K*0.03,$e=Vt.position.y-Me/2-80*I,vr.makeTranslation(0,$e,0).multiply(new Gt().makeScale(1,-1,1)).multiply(new Gt().makeTranslation(0,-$e,0)),la.position.y=$e,Mn=un(Vt,new Xn),Mn.rotation.order="XZY",gn=new Xn,Mn.add(gn);let h=4*I,x=ft(new $r(Ol(le,Me,pt),{depth:Ce-2*h,bevelEnabled:!0,bevelThickness:h,bevelSize:Ye,bevelOffset:-Ye,bevelSegments:5,curveSegments:14}));x.translate(0,0,-(Ce-2*h)/2),po=new We(x,[Rt.backGlass,Rt.titanium]),gn.add(po);let T=ft(new hi(1.4*I,1.3*I,Ce*0.62)),D=ft(new hi(1.3*I,1.4*I,Ce*0.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([Re,bt])=>{let wt=new We(T,Rt.band);wt.position.set(Re*(le/2+0.05*I),bt*(Me/2-46*I),0),gn.add(wt)}),[[-1,-1],[1,-1]].forEach(([Re,bt])=>{let wt=new We(D,Rt.band);wt.position.set(Re*(le/2-34*I),bt*(Me/2+0.05*I),0),gn.add(wt)});let ie=(Re,bt,wt)=>{let Yt=new We(ft(new wl(2.4*I,Re*I,5.5*I,2,1*I)),Rt.titanium);Yt.position.set(bt,wt,0),gn.add(Yt)};ie(32,le/2+0.5*I,Me*0.16),ie(22,-le/2-0.5*I,Me*0.26),ie(22,-le/2-0.5*I,Me*0.14),ie(12,-le/2-0.5*I,Me*0.36);let me=new We(ft(new wl(14*I,1.2*I,4*I,2,0.5*I)),Rt.dark);me.position.set(0,-Me/2+0.2*I,0),gn.add(me);let Ie=ft(new Gi(0.9*I,0.9*I,1.2*I,10));for(let Re=0;Re<6;Re++){let bt=new We(Ie,Rt.dark);bt.position.set((18+Re*3.4)*I,-Me/2+0.2*I,0),gn.add(bt);let wt=bt.clone();wt.position.x*=-1,gn.add(wt)}let Ke=le-2*Ye,Ge=Me-2*Ye,be=pt-Ye,Mt=ft(m0(Ke,Ge,be)),ot=(Re)=>Me/2-Ye-Re*I;qt.A=new We(Mt,Rt.scrA),qt.A.position.z=Se+0.2*I,gn.add(qt.A),qt.B=new We(Mt,Rt.scrB),qt.B.position.z=Se+0.3*I,qt.B.renderOrder=2,gn.add(qt.B);let Dt=Ke*133/512;qt.price=new We(ft(new $t(Ke,Dt)),Rt.price),qt.price.position.set(0,ot(60)-Dt/2,Se+0.35*I),qt.price.renderOrder=2,gn.add(qt.price);let Bt=Ke*0.84*680/512;qt.mini=new We(ft(new $t(Ke*0.84,Bt)),Rt.mini),qt.mini.position.set(0,ot(84)-Bt/2,Se+0.4*I),qt.mini.renderOrder=3,gn.add(qt.mini),qt.island=new We(ft(new $t(150*I,36*I)),Rt.island),qt.island.position.set(0,ot(17),Se+0.45*I),qt.island.renderOrder=4,gn.add(qt.island),qt.scan=new We(Mt,Rt.scan),qt.scan.position.z=Se+0.5*I,qt.scan.renderOrder=5,gn.add(qt.scan),qt.glow=new We(Mt,Rt.glow),qt.glow.position.z=Se+0.55*I,qt.glow.renderOrder=5,gn.add(qt.glow),qt.glass=new We(Mt,Rt.glass),qt.glass.position.z=Se+1.9*I,qt.glass.renderOrder=12,gn.add(qt.glass),qt.sweep=new We(Mt,Rt.sweep),qt.sweep.position.z=Se+2*I,qt.sweep.renderOrder=13,gn.add(qt.sweep),Gs=[["chart",152,114,161,Rt.chart],["lesson",148,50,253.5,Rt.lesson],["ask",148,50,311.5,Rt.ask]].map(([Re,bt,wt,Yt,Zt],_n)=>{let V=bt*I,Te=wt*I,we=new Xn;we.position.set(0,ot(Yt),Se+(0.8+_n*0.25)*I);let He=new We(ft(new $t(V,Te)),Zt);He.renderOrder=6+_n,we.add(He),Mn.add(we);let gt=null;if(_n)gt=new We(ft(new $t(V*1.15,Te*1.5)),Xt(new Ht({map:ro,transparent:!0,opacity:0,depthWrite:!1}))),gt.position.set(0,ot(Yt)-4*I,Se+0.42*I),gt.renderOrder=3,Mn.add(gt);return{grp:we,mesh:He,w:V,h:Te,shadow:gt,i:_n}});let cn=84*I,dn=ft(new $t(cn,4*I));dn.translate(cn/2,0,0),mo=new We(dn,Rt.bar),mo.position.set(-74*I+52*I,25*I-39*I,0.3*I),mo.renderOrder=10,Gs[1].grp.add(mo);let $s=-Ce/2,nn=new Xn;nn.position.set(le/2-47*I,Me/2-47*I,$s),gn.add(nn);let Ji=ft(new $r(Ol(70*I,70*I,22*I),{depth:1.2*I,bevelEnabled:!0,bevelThickness:1.4*I,bevelSize:1.4*I,bevelOffset:-1.4*I,bevelSegments:4,curveSegments:12}));Ji.translate(0,0,-2.6*I),nn.add(new We(Ji,Rt.bump));let en=-4*I,fn=ft(new Gi(10.5*I,10.5*I,2.4*I,40));fn.rotateX(Math.PI/2);let pn=ft(new as(8.3*I,40)),mn=ft(new as(3.4*I,28)),sn=ft(new as(3*I,24)),Rn=ft(new as(1*I,12));[[12,12],[-14,12],[12,-14]].forEach(([Re,bt])=>{let wt=new We(fn,Rt.lensRing);wt.position.set(Re*I,bt*I,en-1.2*I),nn.add(wt);let Yt=new We(pn,Rt.lensGlass);Yt.position.set(Re*I,bt*I,en-2.45*I),Yt.rotation.y=Math.PI,nn.add(Yt);let Zt=new We(mn,Rt.pupil);Zt.position.set(Re*I,bt*I,en-2.5*I),Zt.rotation.y=Math.PI,nn.add(Zt)});let vs=new We(ft(new as(3.6*I,24)),Rt.flash);vs.position.set(-14*I,-6*I,en-0.1*I),vs.rotation.y=Math.PI,nn.add(vs);let _s=new We(sn,Rt.dark);_s.position.set(-14*I,-18*I,en-0.1*I),_s.rotation.y=Math.PI,nn.add(_s);let Zn=new We(Rn,Rt.dark);Zn.position.set(-1*I,-1*I,en-0.1*I),Zn.rotation.y=Math.PI,nn.add(Zn);let Nn=new We(ft(new $t(42*I,42*I)),Rt.logo);Nn.position.set(0,-14*I,$s-0.15*I),Nn.rotation.y=Math.PI,gn.add(Nn),si=un(C,gn.clone(!0)),si.matrixAutoUpdate=!1,si.visible=!de,Tr=un(C,new We(ft(new $t(le*2.2,le*0.9)),Xt(new Ht({map:ro,transparent:!0,opacity:0.6,depthWrite:!1})))),Tr.rotation.x=-Math.PI/2,Tr.position.set(0,$e+0.5,0),Tr.renderOrder=3,ma=un(C,new We(ft(new $t(le*3.4,le*1.4)),Xt(new Ht({map:Hi,color:new it(10463487).multiplyScalar(0.35),transparent:!0,opacity:0.8,blending:Ut,depthWrite:!1})))),ma.rotation.x=-Math.PI/2,ma.position.set(0,$e+0.8,0),ma.renderOrder=4;let ci=K*1.5,wn=le*1.9;yo=un(C,new We(ft(new ll(wn,ci,48,1,!0)),Xt(new Pt({transparent:!0,depthWrite:!1,blending:Ut,side:Ln,uniforms:{uO:{value:1},uH:{value:ci}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),yo.position.set(0,$e+ci/2,-40*I),yo.renderOrder=8;let Tn=300,Di=new Float32Array(Tn*3),ba=new Float32Array(Tn);for(let Re=0;Re<Tn;Re++)Di[Re*3]=(Math.random()-0.5)*ne*1.2,Di[Re*3+1]=$e+Math.random()*K*1.4,Di[Re*3+2]=(Math.random()-0.5)*900,ba[Re]=Math.random();let Ir=ft(new Jt);Ir.setAttribute("position",new je(Di,3)),Ir.setAttribute("seed",new je(ba,1)),pi=un(C,new ki(Ir,Xt(new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uT:{value:0},uF:{value:new N(0,0,0)},uFS:{value:0},uS:{value:1.6*W},uFY:{value:$e},uHt:{value:K*1.4},uR:{value:wn},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),pi.frustumCulled=!1,pi.renderOrder=9;let wa=9,$i=new Float32Array(wa*3),Ks=new Float32Array(wa);for(let Re=0;Re<wa;Re++)$i[Re*3]=(Re%2?1:-1)*ne*(0.25+Math.random()*0.35),$i[Re*3+1]=(Math.random()-0.3)*K*0.9,$i[Re*3+2]=450+Math.random()*350,Ks[Re]=Math.random();let xs=ft(new Jt);xs.setAttribute("position",new je($i,3)),xs.setAttribute("seed",new je(Ks,1)),Ws=un(C,new ki(xs,Xt(new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uT:{value:0},uS:{value:70*W},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),Ws.frustumCulled=!1,Ws.renderOrder=40;let Lr=Math.max(ne,K)*1.1;if(pa=un(Vt,new We(ft(new $t(Lr,Lr)),Xt(new Ht({map:Hi,color:new it(6969560).multiplyScalar(0.42),transparent:!0,opacity:0.8,blending:Ut,depthWrite:!1})))),pa.position.z=-320*I,xo=un(Vt,new We(ft(new $t(le/0.906,Me/0.955)),Xt(new Ht({map:ti.phoneFrame,color:Ri(1.3),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})))),xo.position.z=30*I,Bl=[],ca=null,_r=xr=Pi=null,ae){let Re=ae.b.slice(-16),bt=Re.length,wt=1/0,Yt=-1/0;Re.forEach((Vn)=>{wt=Math.min(wt,Vn[2]),Yt=Math.max(Yt,Vn[1])}),st=190*I;let Zt=st/(Yt-wt),_n=Me-50*I,V=_n/bt,Te=Math.min(15*I,V*0.7),we=8*I;_r=new We(Mt,Xt(new Ht({map:Hi,color:Ri(0.8),transparent:!0,opacity:0,blending:Ut,depthWrite:!1}))),_r.position.z=Se+1*I,_r.renderOrder=13,Mn.add(_r),xr=new We(ft(new $t(le-26*I,_n)),Xt(new Ht({map:ti.holoFrame,color:Ri(0.8),transparent:!0,opacity:0,blending:Ut,depthWrite:!1,side:Ln}))),xr.renderOrder=14,Mn.add(xr);let He=ft(new hi(1,1,1)),gt=ft(new hh(He));Re.forEach(([Vn,Qs,Ca,Mi],Co)=>{let Ro=Mi>=Vn?Ih.up:Ih.dn,ic=(Math.min(Vn,Mi)-wt)*Zt,Ra=Math.max(3*I,Math.abs(Mi-Vn)*Zt),Po=Math.max(2,(Qs-Ca)*Zt),Ms=new Xn;Ms.position.set(0,V*(Co+0.5)-_n/2,Se+1*I),Ms.scale.z=0.001,Ms.visible=!1;let js=new We(He,Ro.fill);js.scale.set(Te,Te,Ra),js.position.z=we+ic+Ra/2,js.renderOrder=15;let Nr=new ol(gt,Ro.edge);Nr.scale.copy(js.scale),Nr.position.copy(js.position),Nr.renderOrder=16;let Ur=new We(He,Ro.wick);Ur.scale.set(1.6*I,1.6*I,Po),Ur.position.z=we+((Qs+Ca)/2-wt)*Zt,Ur.renderOrder=15,Ms.add(js,Nr,Ur),Mn.add(Ms);let Fr={grp:Ms,i:Co,top:we+(Qs-wt)*Zt,up:Mi>=Vn,g:0,popped:!1};if(Bl.push(Fr),Qs===Yt)ca=Fr});let Tt=120,jt=new Float32Array(Tt*3),Pn=new Float32Array(Tt);for(let Vn=0;Vn<Tt;Vn++)jt[Vn*3]=(Math.random()-0.5)*(Ke-20*I),jt[Vn*3+1]=(Math.random()-0.5)*(Me-60*I),Pn[Vn]=Math.random();let Ni=ft(new Jt);Ni.setAttribute("position",new je(jt,3)),Ni.setAttribute("seed",new je(Pn,1)),Pi=new ki(Ni,Xt(new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uT:{value:0},uH:{value:st},uZ0:{value:Se+2*I},uOp:{value:0},uS:{value:2.6*I*W},uC:{value:Ri(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),Pi.frustumCulled=!1,Pi.visible=!1,Pi.renderOrder=17,Mn.add(Pi),r("hiv").textContent="$"+Yt.toFixed(2),r("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${e.dateOf(ae.t)}.`}yt=Math.min(330,ne*0.86);let fu=yt*120/660;Uh=Il.map((Re,bt)=>{let wt=un(Vt,new We(ft(new $t(yt,fu)),Xt(new Ht({map:Re,transparent:!0,opacity:0,depthWrite:!1}))));return wt.renderOrder=30+bt,wt.visible=!1,{m:wt,i:bt}}),O=116*I,It=O*0.6,et=Math.min(140*I,ne*0.33),ha=w.map(([Re,bt,wt],Yt)=>{let Zt=un(Vt,new Xn);Zt.visible=!1,Zt.rotation.order="YXZ";let _n=new We(ft(new $t(O/0.875,It/0.8)),Xt(new Ht({map:ti.cardFrame,color:Ri(1.2),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})));_n.position.z=-0.6*I,Zt.add(_n);let V=new We(ft(new $t(O,It)),Xt(new Ht({map:rt[Yt],alphaMap:ti.roundA,transparent:!0})));return V.userData.url=wt,Zt.add(V),{grp:Zt,card:V,glow:_n,i:Yt,n:Re,u:wt}}),wr=un(Vt,new We(ft(new eo(et*1.2,0.8*I,8,200)),Xt(new Ht({color:Ri(1.3),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})))),wr.rotation.x=Math.PI/2,_o=un(Vt,new We(ft(new $t(et*3.4,et*3.4)),Xt(new Ht({map:Hi,color:Ri(0.3),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})))),_o.rotation.x=-Math.PI/2,yr=[];for(let Re=0;Re<8;Re++){let bt=Re%3!==1,wt=(16+Re*7%20)*I,Yt=9*I,Zt=un(Vt,new Xn);Zt.add(new We(ft(new hi(Yt,wt,Yt)),bt?Dl.up:Dl.dn),new We(ft(new hi(1.5*I,wt+14*I,1.5*I)),bt?Dl.up:Dl.dn)),yr.push({grp:Zt,i:Re,col:bt?ni.green:ni.pink,sp:0.7+Re%3*0.15,yo:(Re*37%60-30)*I,hist:[]})}let ys=8*Ar,Ki=ft(new Jt);Xi={p:new je(new Float32Array(ys*3),3),c:new je(new Float32Array(ys*3),3),s:new je(new Float32Array(ys),1),a:new je(new Float32Array(ys),1)},Object.values(Xi).forEach((Re)=>Re.setUsage(Ds)),yr.forEach((Re)=>{for(let bt=0;bt<Ar;bt++){let wt=(Re.i*Ar+bt)*3;Xi.c.array[wt]=Re.col[0]*1.3,Xi.c.array[wt+1]=Re.col[1]*1.3,Xi.c.array[wt+2]=Re.col[2]*1.3}}),Ki.setAttribute("position",Xi.p),Ki.setAttribute("color",Xi.c),Ki.setAttribute("size",Xi.s),Ki.setAttribute("alpha",Xi.a),Mr=un(C,new ki(Ki,Xt(new Pt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uD:{value:W}},vertexShader:Lh,fragmentShader:Dh})))),Mr.frustumCulled=!1,Mr.renderOrder=45,zl=[0,1,2].map(()=>{let Re=un(Vt,new We(ft(new eo(1,0.012,8,96)),Xt(new Ht({color:Ri(2),transparent:!0,opacity:0,blending:Ut,depthWrite:!1}))));return Re.visible=!1,Re}),Sr=un(Vt,new We(ft(new $t(1,1)),Xt(new Ht({map:Hi,color:new it(1,0.96,1).multiplyScalar(1.2),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})))),Sr.position.z=60*I,Sr.renderOrder=60;let tc=Math.min(ne,K)*1.9;Hs=un(Vt,new We(ft(new $t(tc,tc)),d0)),Hs.position.z=-140*I,Hs.renderOrder=-2;let Ta=ft(new Jt);Ta.setAttribute("position",new je(new Float32Array(72),3)),Ta.attributes.position.setUsage(Ds),br=new ol(Ta,Xt(new Qa({color:Ri(1.6),transparent:!0,opacity:0,blending:Ut,depthWrite:!1}))),br.frustumCulled=!1,br.renderOrder=11,Mn.add(br),kf=[0,1,2].map(()=>{let Re=new We(ft(new dl(le*0.47,le*0.5,72)),Xt(new Ht({color:Ri(1.3),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})));return Re.position.z=Se+1.5*I,Re.renderOrder=14,Re.visible=!1,Mn.add(Re),Re});let Aa=Bf(),nc=Xt(Rt.coin.clone()),Dr=Xt(Rt.coin.clone());if(nc.normalMap=Aa.edge,Dr.normalMap=Aa.face,Dr.roughness=0.2,ds=un(Vt,new lr(ft(new Gi(1,1,0.16,48)),[nc,Dr,Dr],Gf)),ds.instanceMatrix.setUsage(Ds),ds.visible=!1,ds.frustumCulled=!1,g){if(gn.traverse((En)=>En.layers.set(1)),si)si.traverse((En)=>En.layers.set(1));let Re=Math.min(ne*0.32,136*I),bt=Re*0.17;Oh=Re,zf=bt,fi=un(Mn,new Xn);let wt=p0(),Yt=Xt(new Qr({color:14921029,metalness:1,roughness:0.26,envMapIntensity:0.95,clearcoat:0.15,clearcoatRoughness:0.35})),Zt=Xt(Yt.clone());Zt.side=Ln,Zt.roughness=0.2;let _n=Xt(Yt.clone());_n.normalMap=wt.front,_n.roughness=0.32;let V=Xt(Yt.clone());V.normalMap=wt.back,V.roughness=0.32;let Te=Xt(Yt.clone());Te.normalMap=wt.edge,Te.roughness=0.22;let we=new We(ft(new Gi(Re,Re,bt*0.7,180,1,!0)),Te);we.rotation.x=Math.PI/2,fi.add(we);let He=ft(new ul([[Re*0.85,0],[Re*0.872,bt*0.12],[Re*0.93,bt*0.165],[Re*0.985,bt*0.13],[Re,bt*0.05],[Re,0]].map(([En,oi])=>new ge(En,oi)),180)),gt=new We(He,Zt);gt.rotation.x=Math.PI/2,gt.position.z=bt*0.35,fi.add(gt);let Tt=new We(He,Zt);Tt.rotation.x=-Math.PI/2,Tt.position.z=-bt*0.35,fi.add(Tt);let jt=ft(new as(Re*0.86,160)),Pn=new We(jt,_n);Pn.position.z=bt*0.35,fi.add(Pn);let Ni=new We(jt,V);Ni.position.z=-bt*0.35,Ni.rotation.y=Math.PI,fi.add(Ni);let Vn=new We(ft(new $t(Re*1.3,Re*1.3)),Xt(new Ht({map:ze,transparent:!0,depthWrite:!1,toneMapped:!1})));Vn.position.z=bt*0.35+0.7*I,Vn.renderOrder=6,fi.add(Vn);let Qs=new We(ft(new Gi(Re,Re,bt,32)),Xt(new Ht({visible:!1})));Qs.rotation.x=Math.PI/2,fi.add(Qs),po=Qs,ua=un(C,fi.clone(!0)),ua.matrixAutoUpdate=!1,ua.visible=!de;let Ca=H[0],Mi=Ca.b.map((En,oi)=>({c:En[3],t:Ca.t+oi*300000})).filter((En,oi)=>oi%4===0),Co=Math.min(...Mi.map((En)=>En.c)),Ro=Math.max(...Mi.map((En)=>En.c)),ic=Mi.length,Ra=Math.min(ne*0.9,620*I),Po=Ra/ic;fa=Po*0.4;let Ms=fa*0.56,js=$e-Vt.position.y;kl=60*I,da=[],Mi.forEach((En,oi)=>{let Ss=3+Math.round((En.c-Co)/(Ro-Co||1)*14);for(let Io=0;Io<Ss;Io++)da.push({i:oi,j:Io,x:-Ra/2+Po*(oi+0.5),y:js+Ms*(Io+0.5),top:Io===Ss-1,landed:!1,rot:Math.random()*6.28})}),da.slice().sort((En,oi)=>En.j-oi.j||En.i-oi.i).forEach((En,oi,Ss)=>En.k=oi/Ss.length);let Nr=Bf(),Ur=Xt(Yt.clone()),Fr=Xt(Yt.clone());Ur.normalMap=Nr.edge,Fr.normalMap=Nr.face,Fr.roughness=0.3,Ii=un(Vt,new lr(ft(new Gi(fa,fa,Ms*0.92,40)),[Ur,Fr,Fr],da.length)),Ii.instanceMatrix.setUsage(Ds),Ii.frustumCulled=!1,Ii.visible=!1,us=un(C,new lr(Ii.geometry,Ii.material,da.length)),us.instanceMatrix=Ii.instanceMatrix,us.matrixAutoUpdate=!1,us.frustumCulled=!1,us.visible=!1;let pu=document.getElementById("stacks");if(Fh=[],pu)pu.innerHTML="",Fh=Mi.map((En,oi)=>{let Ss=document.createElement("div");return Ss.className="tm",Ss.textContent=new Date(En.t).toISOString().slice(11,16),pu.appendChild(Ss),{el:Ss,x:-Ra/2+Po*(oi+0.5)}});let pp=document.getElementById("src");if(pp)pp.textContent=`Real gold price · ${e.dateOf(Ca.t)} · ${new Date(Mi[0].t).toISOString().slice(11,16)}–${new Date(Mi[ic-1].t).toISOString().slice(11,16)} GMT`;tt()}let mi=46*I,Eo=ft(new $r(Ol(mi,mi,mi*0.24),{depth:6*I,bevelEnabled:!0,bevelThickness:2*I,bevelSize:2*I,bevelSegments:4,curveSegments:10})),Ea=ft(new $t(mi,mi));if(Eo.translate(0,0,-3*I),go=k.map((Re,bt)=>{let wt=un(Vt,new Xn);wt.visible=!1;let Yt=new We(Eo,Xt(new Qr({color:new it(Re.color).multiplyScalar(0.6),metalness:0.25,roughness:0.3,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.15}))),Zt=new We(Ea,Xt(new Qr({map:g0(Re),roughness:0.2,metalness:0,clearcoat:1,clearcoatRoughness:0.03,transparent:!0,envMapIntensity:0.9})));Zt.position.z=5.3*I,Yt.userData.url=Zt.userData.url=Re.url,wt.add(Yt,Zt);let _n=un(C,wt.clone(!0));return _n.matrixAutoUpdate=!1,_n.visible=!1,{k:Re.k,url:Re.url,grp:wt,side:Yt,face:Zt,mir:_n,a:0,t0:0,popped:!1}}),ce)ce.build({add:un,G:ft,M:Xt,root:Vt,phoneRoot:Mn,PW:le,PH:Me,k:I,RAD:pt,D:Ce,floorY:$e-Vt.position.y});if(ut)ut.build({add:un,G:ft,M:Xt,shell:gn,scrGeo:Mt,PH:Me,D:Ce,zS:Se,k:I});jf()}function g0(h){let x=document.createElement("canvas");x.width=x.height=256;let T=x.getContext("2d"),D=Ue(x),ie=(Ie)=>{if(T.clearRect(0,0,256,256),T.save(),qe(T,0,0,256,256,60),T.clip(),h.bg.indexOf("gradient")>=0){let Ge=T.createLinearGradient(0,256,256,0);[["#feda75",0],["#fa7e1e",0.25],["#d62976",0.5],["#962fbf",0.75],["#4f5bd5",1]].forEach(([be,Mt])=>Ge.addColorStop(Mt,be)),T.fillStyle=Ge}else T.fillStyle=h.bg;T.fillRect(0,0,256,256);let Ke=T.createLinearGradient(0,0,0,256);if(Ke.addColorStop(0,"rgba(255,255,255,.2)"),Ke.addColorStop(0.45,"rgba(255,255,255,0)"),Ke.addColorStop(1,"rgba(0,0,0,.12)"),T.fillStyle=Ke,T.fillRect(0,0,256,256),Ie){let Ge=h.full?22:58;T.drawImage(Ie,Ge,Ge,256-2*Ge,256-2*Ge)}T.restore(),D.needsUpdate=!0};ie(null);let me=new Image;return me.onload=()=>ie(me),me.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256" color="'+h.fg+'">'+h.svg+"</svg>"),D}let v0=0,Gl=0,qi=0,Bh=0;function Vs(h=0.55,x=3.1,T=null){if(l||!zl.length)return;let D=zl[v0++%zl.length];if(D.visible=!0,D.position.set(0,-Gl,30*I),T)D.material.color.copy(T);else D.material.color.copy(g?Ll(2.1):Ri(2));gsap.fromTo(D.scale,{x:le*h,y:le*h,z:le*h},{x:le*x,y:le*x,z:le*x,duration:1.15,ease:"power2.out",overwrite:!0}),gsap.fromTo(D.material,{opacity:0.85},{opacity:0,duration:1.15,ease:"power2.out",overwrite:!0,onComplete:()=>D.visible=!1})}function Er(){let h=Nl.uW.value;h.set(performance.now()/1000,h.x,h.y,h.z)}function Hl(h=3){if(l||!Sr)return;Sr.position.y=-Gl,gsap.fromTo(Sr.scale,{x:1,y:1},{x:le*h,y:le*h,duration:0.6,ease:"power2.out",overwrite:!0}),gsap.fromTo(Sr.material,{opacity:0.7},{opacity:0,duration:0.75,ease:"power2.out",overwrite:!0})}let Mo=()=>{if(!l)gsap.fromTo(Rt.sweep.uniforms.uS,{value:-0.25},{value:1.25,duration:0.9,ease:"power2.inOut",overwrite:!0})},St=new N,Xs=new N,fs=new N,zh=(h=0.07,x=0.38,T=0.7,D=0.12)=>{if(ut&&!l)gsap.killTweensOf(ut.st),ut.st.ts=1,gsap.timeline().to(ut.st,{ts:h,duration:0.09,delay:D}).to(ut.st,{ts:1,duration:T,delay:x,ease:"power2.in"})},Yi=new N,qs=new N;function Wl(h,x=1.7,T=0.34){if(!ut||l)return;Mn.updateMatrixWorld();for(let D=0;D<h;D++){let ie=Math.random()<0.5?-1:1;if(Yi.set(ie*le/2,(Math.random()-0.5)*Me*0.9,0),Mn.localToWorld(Yi),D%3===2)qs.set(Yi.x+ie*le*(0.2+Math.random()*0.7),$e,Yi.z+(Math.random()-0.4)*le),ut.ripple(qs.x,qs.z,1);else qs.set(Yi.x+ie*le*(0.35+Math.random()*0.6)*x*0.8,Yi.y+(Math.random()-0.4)*Me*0.5,Yi.z+(Math.random()-0.5)*le);ut.arc(Yi,qs,T*(0.7+Math.random()*0.6),D*0.045),ii(qs,8,{speed:150,life:[0.25,0.6],size:[1.6,3.4],pal:["cyan","white"],grav:60})}Wn("zap",0.1)}let yi={x:null,v:[0,0,0,0,0]},ps=(h,x)=>{if(!l)yi.v[h]+=x};function _0(h){if(ut)Wl(4),Wn("whoosh"),Wn("boom",0.4),ps(0,(Math.random()<0.5?-1:1)*70),ps(4,0.9);qi=Math.max(qi,0.9),Vs(),Er(),Mo(),ii(h,150,{speed:420,life:[0.55,1.3],size:[2.2,5.8],pal:["gold","cyan","violet","white"],drag:2.5,grav:90})}function x0(h){if(l)return;let x=de?80:200,T=Math.max(ne,K);for(let D=0;D<x;D++){let ie=Math.random()*2-1,me=Math.random()*Math.PI*2,Ie=Math.sqrt(1-ie*ie),Ke=T*(0.55+Math.random()*0.35),Ge=Ie*Math.cos(me),be=ie,Mt=Ie*Math.sin(me)*0.5;gr(h.x+Ge*Ke,h.y+be*Ke,h.z+Mt*Ke,-Ge*Ke/0.62,-be*Ke/0.62,-Mt*Ke/0.62,0.62,(2+Math.random()*2.6)*I,ni[["cyan","violet","white","gold"][D%4]],0,0,1.6,1)}}function y0(h){if(ut)zh(0.055,0.42,0.8,0.13),ut.shatter(h,100,{w:le,h:Me,speed:760,size:[5,21],up:170,lite:de}),Wn("boom"),Wn("crack"),gsap.delayedCall(0.1,()=>Wl(5,2)),ps(4,1.6);Hl(3.2),Vs(0.4,3.6),qi=1.6,gsap.delayedCall(0.14,()=>Vs(0.3,2.7,Ll(2.2))),Er(),Mo(),ii(h,320,{speed:560,life:[0.8,1.8],size:[2.2,6.5],pal:["gold","cyan","violet","white","pink"],drag:1.9,grav:110,hdr:1.6})}function M0(){[[0,["gold","white"]],[0.45,["cyan","violet"]],[0.9,["pink","gold"]],[1.35,["violet","cyan","white"]]].forEach(([h,x])=>gsap.delayedCall(h,()=>{fs.set((Math.random()-0.5)*ne*0.6,Vt.position.y+K*(0.1+Math.random()*0.22),(Math.random()-0.5)*200),ii(fs,150,{speed:430,life:[1.1,2.1],size:[2.2,5.5],pal:x,drag:1.5,grav:170,hdr:1.6})}))}function kh(h,x){for(let T=0;T<h;T++){if(g){let ie=Math.random()*Math.PI*2;St.set(Math.cos(ie)*Oh,Math.sin(ie)*Oh,(Math.random()-0.5)*zf)}else if(Math.random()<0.5)St.set((Math.random()<0.5?-1:1)*le/2,(Math.random()-0.5)*Me,(Math.random()-0.5)*Ce);else St.set((Math.random()-0.5)*le,(Math.random()<0.5?-1:1)*Me/2,(Math.random()-0.5)*Ce);Mn.localToWorld(St),Xs.copy(St).sub(fs.set(0,Vt.position.y-Gl,0)).normalize();let D=90+Math.random()*140;gr(St.x,St.y,St.z,Xs.x*D,Xs.y*D+30,Xs.z*D,0.5+Math.random()*0.5,(1.8+Math.random()*2.6)*I,ni[x[Math.random()*x.length|0]],2.5,60,1.5)}}setInterval(()=>{let h=z;if(++fe>H[z].b.length)z=(z+1)%H.length,fe=6,oe=null;if(z!==h)oo();Oe=performance.now(),Z=0;let x=H[z].b,T=x[fe-1][3]>=(x[fe-2]||x[fe-1])[3];if(!l)gsap.fromTo(Rt.price.color,T?{r:0.55,g:1,b:0.8}:{r:1,g:0.55,b:0.65},{r:1,g:1,b:1,duration:0.9,overwrite:!0})},l?4000:700);let Vl="“Why did gold go up today?”",Gh=0,So=0,bo=0;function S0(h){if(l){if(qn!==Vl)qn=Vl,hs=!1,oa();return}if(h<So){if(hs&&Math.floor(h*10)!==Rf)Rf=Math.floor(h*10),oa(h);return}if(bo===0){if(qn=Vl.slice(0,++Gh),hs=!1,oa(h),So=h+0.06,Gh>=Vl.length)bo=1,So=h+1.3}else if(bo===1)hs=!0,oa(h),bo=2,So=h+2.2;else hs=!1,Gh=0,bo=0,qn="",oa(h),So=h+0.3}let Vf={f:0.62};if(!l)gsap.fromTo(Vf,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function Xf(h){if(l)return;Kt.msg=h,gsap.killTweensOf(Kt),gsap.timeline().to(Kt,{e:1,duration:0.6,ease:"back.out(1.7)",onUpdate:()=>Kt.dirty=!0}).to(Kt,{e:0,duration:0.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>Kt.dirty=!0})}if(!l)setInterval(()=>{if(!document.hidden)Xf("Gold "+dr)},8000);let kn=(()=>{let h=r("bearc"),x=h.getContext("2d"),T=Math.min(2,devicePixelRatio||1);if(h.width=96*T,h.height=136*T,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let D=BD.atlas.map((en,fn)=>{if(fn>1&&fn!==5)return{ok:!1};let pn={img:new Image,ok:!1};return pn.img.onload=()=>pn.ok=!0,pn.img.src=A+en,pn}),ie=(en)=>{let fn=0;while(BD.f[en+fn])fn++;return fn},me={idle:ie("idle"),happy:ie("happy"),hello:ie("hello"),rw:ie("rw")},Ie=l||!me.rw?"hello":"rw",Ke=0,Ge=0,be="idle",Mt=null,ot=null,Dt=0,Bt="";if(Ie==="rw")gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:0.9,onComplete:()=>{Ie="hello",Ke=0}});function cn(en){Ge+=en;let fn=Ie==="idle"?10:12;while(Ge>1/fn)if(Ge-=1/fn,++Ke>=me[Ie]){if(Ke=0,Ie!=="rw")Ie=be}let pn=Ie+Ke;if(pn===Bt)return;let mn=BD.f[pn]||BD.f.idle0,sn=D[mn[0]];if(!sn||!sn.ok)return;Bt=pn,x.setTransform(1,0,0,1,0,0),x.clearRect(0,0,h.width,h.height);let Rn=h.height*0.92/160/(mn[0]===5?BD.rwq||1:1);x.translate(h.width/2,h.height-2*T),x.drawImage(sn.img,mn[1],mn[2],mn[3],mn[4],-mn[5]*Rn,-mn[6]*Rn,mn[3]*Rn,mn[4]*Rn)}function dn(en){if(en===Mt)return;Mt=en;let fn=r("bub");if(ot)ot.kill();if(!en){gsap.to(fn,{opacity:0,scale:0.7,duration:0.3});return}fn.textContent="",gsap.fromTo(fn,{opacity:0,scale:0.7,y:6},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(1.8)"});let pn={n:0};ot=gsap.to(pn,{n:en.length,duration:l?0:Math.min(0.9,en.length*0.03),ease:"none",onUpdate:()=>fn.textContent=en.slice(0,Math.round(pn.n))})}function $s(en,fn){if(performance.now()<Dt)return;if(en!==be){if(be=en,Ie==="idle")Ie=en,Ke=0}dn(fn)}function nn(en){if(Ie!=="rw")Ie="happy",Ke=0;if(en)dn(en),Dt=performance.now()+1800}function Ji(){if(!l)gsap.fromTo(h,{y:0},{y:-12,duration:0.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return h.addEventListener("pointerdown",()=>{nn("Hehe! Tap Join free"),Ji()}),{frame:cn,set:$s,poke:nn,hop:Ji}})(),Hh=r("fx"),ms=Hh.getContext("2d"),ga=[],Wh=[0,0],qf=-9,va=0,Yf=()=>{let h=Math.min(2,devicePixelRatio||1);Hh.width=innerWidth*h,Hh.height=innerHeight*h,ms.setTransform(h,0,0,h,0,0)};Yf(),addEventListener("resize",Yf);function b0(){if(!ga.length)return;ms.clearRect(0,0,innerWidth,innerHeight);let h=performance.now();for(let x=ga.length-1;x>=0;x--){let T=ga[x],D=(h-T.t)/500;if(D>=1){ga.splice(x,1);continue}let ie=1-(1-D)**3,me=ie*30,Ie=10*(1-D);ms.strokeStyle=`rgba(190,230,255,${(1-D)*0.8})`,ms.lineWidth=1.6,ms.beginPath(),ms.moveTo(T.x+Math.cos(T.a)*me,T.y+Math.sin(T.a)*me),ms.lineTo(T.x+Math.cos(T.a)*(me+Ie),T.y+Math.sin(T.a)*(me+Ie)),ms.stroke()}if(!ga.length)ms.clearRect(0,0,innerWidth,innerHeight)}let Xl=new Mh,wo=new ge,Vh={s:1},_a=!1,gs=0,Gn=0,ql=0,Yl=0,Xh=0,qh=0,Zf=0,ri={x:0,y:0,t:-9,s:0},Ys=0,Cr=-1,Li=!1,ai=0,Yh=!1;function w0(){let h=ai;if(Li=!1,Cr=-1,h<0.25||!ut)return;let x=pi.material.uniforms.uF.value;St.copy(x),ii(St,Math.round(120+260*h),{speed:380+420*h,life:[0.6,1.7],size:[2.2,6.5],pal:["cyan","gold","violet","white"],drag:1.9,grav:110,hdr:1.7}),ut.shatter(St,Math.round(20+60*h),{w:40*I,h:40*I,speed:420+380*h,size:[4,15],up:160,lite:de}),Vs(0.3,2+2*h),Er(),Mo(),Hl(1.4+1.6*h),qi=1+h,zh(0.08,0.16+0.22*h,0.5,0.1),Wl(3+Math.round(3*h),2),ps(0,(ri.y/K-0.5)*260*h),ps(1,(ri.x/ne-0.5)*-420*h),ps(4,1.8*h),Wn("boom"),Wn("crack"),Ul(Math.round(20+40*h)),kn.hop()}if(u.addEventListener("contextmenu",(h)=>h.preventDefault()),!l)addEventListener("pointerdown",(h)=>{for(let D=0;D<8;D++)ga.push({x:h.clientX,y:h.clientY,a:D/8*Math.PI*2,t:performance.now()});Wh=[h.clientX/ne,1-(h.clientY-va)/K],qf=performance.now()/1000;let x=new N(h.clientX/ne*2-1,-((h.clientY-va)/K)*2+1,0.5).unproject(Lt).sub(Lt.position).normalize(),T=-Lt.position.z/x.z;ii(x.multiplyScalar(T).add(Lt.position),26,{speed:240,life:[0.35,0.8],size:[1.8,4],pal:["cyan","violet","white"],grav:60})},{passive:!0});u.addEventListener("pointerdown",(h)=>{if(_a=!0,ql=Xh=h.clientX,qh=h.clientY,Zf=Yl=performance.now(),Gn=0,gs=((gs+180)%360+360)%360-180,Ys=0,ut&&!l)Cr=performance.now(),ri.x=h.clientX,ri.y=h.clientY-va}),addEventListener("pointermove",(h)=>{if(ri.x=h.clientX,ri.y=h.clientY-va,ri.t=performance.now()/1000,!_a)return;let x=performance.now(),T=h.clientX-ql;if(!Li&&Math.hypot(h.clientX-Xh,h.clientY-qh)>10)Cr=-1;if(Li){ql=h.clientX;return}gs=s(gs+T*0.45,-160,160),Gn=T*0.45/Math.max(0.008,(x-Yl)/1000),ql=h.clientX,Yl=x},{passive:!0}),addEventListener("pointercancel",()=>{_a=!1,Cr=-1,Li=!1}),addEventListener("pointerup",(h)=>{if(!_a)return;if(_a=!1,Li){w0(),Gn=0;return}if(Cr=-1,performance.now()-Yl>90)Gn=0;if(ut&&Math.abs(Gn)>420)Ys=Math.sign(Gn)*360*s(Math.round(Math.abs(Gn)/1100),1,3),Gn=s(Gn,-1500,1500),Wn("whoosh",0.2);else Gn=s(Gn,-500,500);if(Math.hypot(h.clientX-Xh,h.clientY-qh)<8&&performance.now()-Zf<450){wo.set(h.clientX/ne*2-1,-((h.clientY-va)/K)*2+1),Xl.setFromCamera(wo,Lt);let x=go.filter((Ie)=>Ie.grp.visible&&Ie.a>0.6).flatMap((Ie)=>[Ie.side,Ie.face]),T=x.length?Xl.intersectObjects(x,!1)[0]:null;if(T){window.open(T.object.userData.url,"_blank","noopener");return}let D=ha.filter((Ie)=>Ie.grp.visible).map((Ie)=>Ie.card),ie=D.length?Xl.intersectObjects(D,!1)[0]:null;if(ie){window.open(ie.object.userData.url,"_blank","noopener");return}let me=po?Xl.intersectObject(po,!1)[0]:null;if(me&&ut&&!l){let Ie=gn.worldToLocal(me.point.clone()),Ke=s(Ie.x/(le/2),-1,1),Ge=s(Ie.y/(Me/2),-1,1);if(Ie.z>0)ut.crack(Ie.x/(le-2*Ye)+0.5,Ie.y/(Me-2*Ye)+0.5);ps(1,Ke*260),ps(0,Ge*170),ps(4,-0.9),ut.shatter(me.point,16,{w:14*I,h:14*I,speed:330,size:[3,9],up:90,out:1,lite:de}),Wn("crack"),Ul(14)}if(me&&!l)gsap.fromTo(Vh,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),Xf("Join Ice Update · free"),Vs(0.5,2.2),Mo(),ii(me.point,40,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80})}});let Zi=new Fn,Zh=!1;function T0(){if(l||!ds)return;Zh=!0,ds.visible=!0;let h=$e-Vt.position.y;Hf.forEach((x)=>{x.p.set((Math.random()-0.5)*ne*0.95,K*0.55+Math.random()*K*0.45,-380+Math.random()*520),x.v.set((Math.random()-0.5)*70,-Math.random()*180,(Math.random()-0.5)*50),x.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),x.w.set((Math.random()-0.5)*9,(Math.random()-0.5)*5,(Math.random()-0.5)*9),x.age=-Math.random()*1.1,x.life=4.2+Math.random()*1.2,x.fy=h})}function A0(h){if(!Zh)return;let x=9*I,T=0;if(Hf.forEach((D,ie)=>{let me=0;if(D.age<D.life){if(T++,D.age+=h,D.age>0){D.v.y-=1350*h,D.p.addScaledVector(D.v,h),D.r.x+=D.w.x*h,D.r.y+=D.w.y*h,D.r.z+=D.w.z*h;let Ie=D.fy+x*0.16;if(D.p.y<Ie){if(D.p.y=Ie,Math.abs(D.v.y)>60){if(ut)ut.ripple(D.p.x,D.p.z,0.55),Wn("tinkle",0.05);D.v.y=-D.v.y*0.3,D.w.multiplyScalar(0.55)}else D.v.y=0;D.v.x*=0.8,D.v.z*=0.8,D.r.x=n(D.r.x,Math.round(D.r.x/Math.PI)*Math.PI,0.2),D.r.z=n(D.r.z,Math.round(D.r.z/Math.PI)*Math.PI,0.2),D.w.x*=0.8,D.w.z*=0.8}me=x*s((D.life-D.age)/0.6,0,1)}}Zi.position.copy(D.p),Zi.rotation.set(D.r.x,D.r.y,D.r.z),Zi.scale.setScalar(Math.max(me,0.0001)),Zi.updateMatrix(),ds.setMatrixAt(ie,Zi.matrix)}),ds.instanceMatrix.needsUpdate=!0,!T)Zh=!1,ds.visible=!1}let E0=["h-a","h-b","h-n","h-h","h-d","h-c"].map((h)=>{let x=r(h).querySelector("h1,h2"),T=[];if(window.SplitText&&!l)try{T=new SplitText(x,{type:"words,chars"}).chars}catch(D){}return{id:h,chars:T,on:!1}}),C0=(h)=>h.chars.length&&gsap.fromTo(h.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.02,ease:"power3.out",overwrite:!0}),Jf=["gold.","lessons.","answers.","brokers."],Jh=0;if(!l)setInterval(()=>{let h=r("rot");if(!h||(ye["h-a"]??1)<0.5)return;Jh=(Jh+1)%Jf.length,gsap.to(h.children,{yPercent:-60,opacity:0,duration:0.3,stagger:0.015,ease:"power2.in",onComplete:()=>{h.innerHTML=Jf[Jh].split("").map((x)=>`<span>${x}</span>`).join(""),gsap.from(h.children,{yPercent:60,opacity:0,duration:0.55,stagger:0.03,ease:"power3.out"})}})},3000);let $f="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function Kf(h,x,T=0.6){if(l){h.textContent=x;return}let D=performance.now();cancelAnimationFrame(h._sr);let ie=()=>{let me=Math.min(1,(performance.now()-D)/(T*1000)),Ie=Math.floor(me*x.length),Ke=x.slice(0,Ie);for(let Ge=Ie;Ge<x.length;Ge++)Ke+=x[Ge]===" "?" ":$f[Math.random()*$f.length|0];if(h.textContent=Ke,me<1)h._sr=requestAnimationFrame(ie)};ie()}let R0=["c1","c2","c3"].map((h)=>{let x=r(h).querySelector("b");return{id:h,b:x,text:x.textContent,on:!1}}),Qf=[...document.querySelectorAll(".mag,.cta a,.endcta a")];if(Qf.forEach((h)=>h.classList.add("mag")),!l)addEventListener("pointermove",(h)=>Qf.forEach((x)=>{let T=x.getBoundingClientRect(),D=h.clientX-(T.left+T.width/2),ie=h.clientY-(T.top+T.height/2),me=Math.hypot(D,ie)<100;if(me||x._mag)x._mag=me,gsap.to(x,{x:me?D*0.25:0,y:me?ie*0.25:0,duration:0.6,ease:"power3.out"})}),{passive:!0});let P0=r("lines"),$h="http://www.w3.org/2000/svg",To=()=>{let h=document.createElementNS($h,"g"),x=document.createElementNS($h,"line"),T=document.createElementNS($h,"circle");return T.setAttribute("r",3.5),h.append(x,T),P0.appendChild(h),{g:h,l:x,c:T,o:-1}},xa=[To(),To(),To(),To(),To()];function ya(h,x,T,D){if(D=Math.round(D*200)/200,D!==h.o)h.o=D,h.g.style.opacity=D;if(D<0.01)return;h.l.setAttribute("x1",x[0].toFixed(1)),h.l.setAttribute("y1",x[1].toFixed(1)),h.l.setAttribute("x2",T[0].toFixed(1)),h.l.setAttribute("y2",T[1].toFixed(1)),h.c.setAttribute("cx",T[0].toFixed(1)),h.c.setAttribute("cy",T[1].toFixed(1))}let I0=(h,x,T)=>[s(x,h.left+8,h.right-8),s(T,h.top+6,h.bottom-6)],Ma={};function jf(){["c1","c2","c3","bk","hi"].forEach((h)=>{let x=he(h);Ma[h]={l:x.offsetLeft,t:x.offsetTop,w:x.offsetWidth}})}let Zs=new N;function Kh(h,x=0,T=0,D=0){return Zs.set(x,T,D),h.localToWorld(Zs),Zs.project(Lt),[(Zs.x+1)*0.5*ne,(1-Zs.y)*0.5*K]}function L0(h,x,T){let D=1e9,ie=-1e9,me=1e9,Ie=-1e9;return[[-x/2,-T/2],[x/2,-T/2],[x/2,T/2],[-x/2,T/2]].forEach(([Ke,Ge])=>{let be=Kh(h,Ke,Ge);D=Math.min(D,be[0]),ie=Math.max(ie,be[0]),me=Math.min(me,be[1]),Ie=Math.max(Ie,be[1])}),{left:D,right:ie,top:me,bottom:Ie}}addEventListener("deviceorientation",(h)=>{if(h.gamma==null||l)return;o.tx=s(h.gamma/50,-0.4,0.4),o.ty=s((h.beta-50)/60,-0.4,0.4)},{passive:!0});let ep=r("band").querySelector("p");if(ep)ep.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([h,x,T])=>`<div class="stat"><b data-n="${h}" data-pre="${x}">${x}${h}</b><span>${T}</span></div>`).join("")}</div>`);if(!l&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach((T)=>{let D=+T.dataset.n,ie=T.dataset.pre,me={v:D===0?100:0};T.textContent=ie+me.v,ScrollTrigger.create({trigger:T,start:"top 90%",once:!0,onEnter:()=>gsap.to(me,{v:D,duration:1.8,ease:"power2.out",onUpdate:()=>T.textContent=ie+Math.round(me.v)})})}),document.querySelectorAll(".band h2").forEach((T)=>{let D=[T];try{D=new SplitText(T,{type:"words"}).words}catch(ie){}gsap.from(D,{yPercent:60,opacity:0,stagger:0.06,duration:0.9,ease:"power3.out",scrollTrigger:{trigger:T,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach((T)=>{let D=[];try{D=new SplitText(T,{type:"words"}).words}catch(ie){}if(D.length)gsap.fromTo(D,{opacity:0.2},{opacity:1,stagger:0.05,ease:"none",scrollTrigger:{trigger:T,start:"top 90%",end:"bottom 55%",scrub:!0}})});let h=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(h,{opacity:0,y:40}),ScrollTrigger.batch(h,{start:"top 92%",onEnter:(T)=>gsap.to(T,{opacity:1,y:0,stagger:0.08,duration:0.9,ease:"power3.out"})});let x=null;addEventListener("pointermove",(T)=>{let D=T.target.closest?T.target.closest(".item,.step,.stat"):null;if(D){let ie=D.getBoundingClientRect(),me=(T.clientX-ie.left)/ie.width,Ie=(T.clientY-ie.top)/ie.height;D.style.setProperty("--mx",me*100+"%"),D.style.setProperty("--my",Ie*100+"%"),gsap.to(D,{rotateY:(me-0.5)*6,rotateX:-(Ie-0.5)*6,duration:0.5,ease:"power2.out",transformPerspective:800})}if(x&&x!==D)gsap.to(x,{rotateY:0,rotateX:0,duration:0.7}),x.style.setProperty("--my","-60%");x=D},{passive:!0})}let tp=(h)=>`<div class="tr">${h.concat(h).map(([x,T,D])=>`<a href="${D}" target="_blank" rel="noopener sponsored" aria-label="${x}"><img src="${P(T)}" alt="${x}" loading="lazy"></a>`).join("")}</div>`;r("mq1").innerHTML=tp(w),r("mq2").innerHTML=tp([...w].reverse());let np=r("mq1").firstChild,D0=r("mq2").firstChild,Zl=0,Rr=null,Jl=0;addEventListener("resize",()=>{Jl=0,Rr=null});function N0(h){if(!Jl)Jl=np.scrollWidth/2;let x=Jl;if(!x)return;let T=0.45*h*60;if(Rr===null)Rr=-x;if(Zl-=T,Zl<-x)Zl+=x;if(Rr+=T,Rr>0)Rr-=x;np.style.transform=`translate3d(${Zl.toFixed(1)}px,0,0)`,D0.style.transform=`translate3d(${Rr.toFixed(1)}px,0,0)`}ve.innerHTML=q.map(([h],x)=>`<button type="button" aria-label="${h}" data-i="${x}"><span>${h}</span></button>`).join(""),ve.addEventListener("click",(h)=>{let x=h.target.closest("button");if(!x)return;let T=ee.offsetTop+(q[+x.dataset.i][1]+0.004)*(ee.offsetHeight-innerHeight);if(f)f.scrollTo(T,{duration:2});else scrollTo({top:T,behavior:l?"auto":"smooth"})});let ip=0,sp=null;if(uo){let h=document.createElement("button"),x=(D)=>`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.5z" fill="currentColor"/>${D?'<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`;h.type="button",h.id="snd",h.setAttribute("aria-label","Turn sound on"),h.setAttribute("aria-pressed","false"),h.innerHTML=x(!1),h.addEventListener("click",()=>{let D=uo.toggle();if(h.innerHTML=x(D),h.setAttribute("aria-pressed",D),h.setAttribute("aria-label",D?"Turn sound off":"Turn sound on"),D)Wn("ding")}),document.addEventListener("visibilitychange",()=>uo.hide(document.hidden));let T=document.querySelector("nav");T.insertBefore(h,T.lastElementChild)}Wf();function rp(){let h=[];C.traverse((x)=>{if(!x.visible)h.push(x),x.visible=!0});try{m.compile(C,Lt),m.compile(M,X)}catch(x){}h.forEach((x)=>x.visible=!1),[ks,lo,co,vt,tn,Ci,kt,yn,...Il,Hi,ro,ti.roundA,ti.snowMask,ti.cardFrame,ti.phoneFrame,ti.holoFrame,ti.bar].forEach((x)=>{try{m.initTexture(x)}catch(T){}})}rp();let ap=ne,Qh=K,op=0;addEventListener("resize",()=>{if(ne=j.clientWidth||innerWidth,K=j.clientHeight||innerHeight,m.setSize(ne,K,!1),lt.setSize(ne,K),Lt.aspect=ne/K,Lt.updateProjectionMatrix(),_e.uV.value.set(ne*W,K*W),ce)ce.resize(ne*W,K*W);if(ut)ut.resize(ne*W,K*W);clearTimeout(op),op=setTimeout(()=>{if(Math.abs(ne-ap)>2||Math.abs(K-Qh)/Qh>0.15)ap=ne,Qh=K,Wf(),rp();else jf()},250)});function jh(h){if(ce)ce.resize(ne*h,K*h);if(ut)ut.resize(ne*h,K*h);if(W=h,m.setPixelRatio(h),lt.setPixelRatio(h),lt.setSize(ne,K),_e.uV.value.set(ne*h,K*h),mr.uniforms.uD.value=h,mr.uniforms.uRes.value.set(ne*h,K*h),Mr)Mr.material.uniforms.uD.value=h;if(pi)pi.material.uniforms.uS.value=1.6*h;if(Ws)Ws.material.uniforms.uS.value=70*h;if(Pi)Pi.material.uniforms.uS.value=2.6*I*h}function U0(){if(de=!0,ut)ut.st.on=!1;if(Le.enabled=!1,si)si.visible=!1;jh(1)}let eu=!1,tu=0,nu=0,$l=0,lp=0;function F0(h){if(/[?&]full\b/.test(location.search))return;if(tu+=h,++nu<36)return;let x=tu/nu;if(tu=0,nu=0,x>0.022222222222222223){if($l=0,ut&&ut.st.on&&W<1.3)if(eu=!0,ut.st.q>0.4)ut.st.q=0.34,ut.st.every=3,ut.resize(ne*W,K*W);else ut.st.on=!1;else if(W>1.01)eu=!0,jh(Math.max(1,W-0.25));else if(!de&&++lp>=2)U0()}else if(x<0.017543859649122806){if(++$l>=4&&Math.abs(Pr)<0.002&&!lp&&!eu&&W<Math.min(se,1.75)-0.01)$l=0,jh(Math.min(se,1.75,W+0.125))}else $l=0}let iu=-1,cp=0,su=0,ru=!1,au=!1,ou=!1,lu=!1,cu=0,hu=-1,Ao=!1,hp=0,uu=-1,O0=0,Sa=0,Pr=0,Kl=0,Js=0,up=0,Ql=l?0:1,KM=!1,dp=!1,jl=0,du=!1,ec=-1,fp=0;e.loop((h)=>{let x=Math.min(0.05,h-(hp||h));if(hp=h,iu<0)iu=h;let T=ee.getBoundingClientRect(),D=K,ie=T.bottom>0;va=Math.min(0,T.bottom-K),b0(),kn.frame(x);let me=T.bottom>innerHeight*0.5;if(me!==sp)sp=me,ve.style.opacity=me?1:0,ve.style.pointerEvents=me?"auto":"none";if(T.bottom<innerHeight)N0(x);if(!ie){kn.set("idle","");return}if(dp)F0(x);dp=!0;let Ie=e.prog(ee);if(l)Sa=Ie;else{let Te=Math.exp(-10.5*x),we=Sa-Ie,He=(Pr+10.5*we)*x;if(Pr=(Pr-10.5*He)*Te,Sa=Ie+(we+He)*Te,Math.abs(Ie-Sa)<0.000001&&Math.abs(Pr)<0.00001)Sa=Ie,Pr=0}let Ke=Sa,Ge=Ke,be=g?y(Ke):G(Ke),Mt=g?0:i(Ke,_,S),ot=t(i(Mt,0,0.14))*(1-t(i(Mt,0.86,1)));if(Z<1){if(Z=s((performance.now()-Oe)/380,0,1),O0++%3===0||Z>=1)Dn(Z)}if(B&&(++te%2===0||Z>=1))ke();if(Kt.dirty||Kt.e>0.55&&h-up>0.05)up=h,nt(h);S0(h),mo.scale.x=Math.max(0.001,Vf.f);let Dt=h-iu,Bt=l?1:t(s(Dt/1.5,0,1));m.toneMappingExposure=l?0.95:0.12+0.83*t(s(Dt/0.5,0,1));let cn=l?1:g?p(i(Dt,0.1,1.1),1.15):p(i(Dt,0.62,1.3),1.5),dn=l?1:i(Dt,0.75,1.15);Rt.glow.opacity=l?0:Math.sin(Math.PI*i(Dt,0.75,1.5))*0.35;let $s=d(i(be,0.035,0.09)),nn=d(i(be,0.1,0.145)),Ji=g&&be<0.145?180*$s+180*nn:0,en=g?0:180*$s+180*nn+360*(d(i(be,0.275,0.35))+d(i(be,0.618,0.69))+d(i(be,0.862,0.935))),fn=Ji+en,pn=t(i(be,0.155,0.19))*(1-t(i(be,0.27,0.3))),mn=t(i(be,0.3,0.36))*(1-t(i(be,0.55,0.61))),sn=t(i(be,0.62,0.67))*(1-t(i(be,0.86,0.9))),Rn=t(i(be,0.9,0.95)),vs=l?0:g?Math.sin(h*0.9)*4:(Math.sin(h*0.8)*4.5+Math.sin(h*1.27+1)*2)*I,_s=l||g?0:(Math.sin(h*0.53)*4+Math.sin(h*0.91+2)*1.5)*I,Zn=-18+(l?0:Math.sin(h*0.45)*6)+Ji+(l?0:(1-t(i(Dt,0.62,1.6)))*120);Zn=n(Zn,0,Math.max(mn,sn,Rn,pn)),Zn+=o.x*20*(1-sn)+en;let Nn=n(6,54,mn)-o.y*8;Nn=n(Nn,4,Math.max(sn,pn));let ci=n(0,-30,mn),wn=n(1,0.9,mn)*n(1,0.6,sn)*n(1,0.82,pn)*n(1,0.86,Rn)*Math.max(0.001,cn)*Vh.s,Tn=vs+mn*10-sn*D*0.05+pn*D*0.1-Rn*D*0.14+(1-Bt)*20;if(ot>0){let V=t(i(Mt,0.25,0.82));Nn=n(Nn,56-o.y*6,ot),Zn=n(Zn,o.x*10+en,ot),ci=n(ci,V*35,ot),wn=n(wn,1.06,ot),Tn=n(Tn,D*0.14+vs*0.5,ot)}if(!_a){if(Gn+=(-24*(gs-Ys)-(Ys?1.45:2)*Math.sqrt(24)*Gn)*x,gs+=Gn*x,Ys&&Math.abs(gs-Ys)<0.6&&Math.abs(Gn)<6)gs-=Ys,Ys=0}if(ut){if(Cr>0&&!Li&&performance.now()-Cr>260)Li=!0,Yh=!1;if(ai=Li?Math.min(1,ai+x/1.5):Math.max(0,ai-x*5),Li)ri.t=h;if(Li&&!Yh&&ai>0.1)Yh=!0,Wn("charge",0.5),Ul(10);if(Li&&ai>0.15&&!de){let V=pi.material.uniforms.uF.value;for(let Te=0;Te<Math.floor(x*260*ai+Math.random());Te++){let we=Math.random()*6.283,He=(150+Math.random()*170)*I;gr(V.x+Math.cos(we)*He,V.y+Math.sin(we)*He,V.z+(Math.random()-0.5)*120,-Math.cos(we)*He/0.5,-Math.sin(we)*He/0.5,0,0.5,(1.8+Math.random()*2.6)*I,ni[["cyan","white","gold"][Math.random()*3|0]],0,0,1.7,1)}if(Math.random()<x*5*ai){Yi.copy(V);let Te=Math.random()*6.283,we=110*I*(1+ai);qs.set(V.x+Math.cos(Te)*we,V.y+Math.sin(Te)*we,V.z),ut.arc(Yi,qs,0.16)}}}if(g){if(Ge<0.8){let V=i(Ge,0.14,0.42),Te=t(i(Ge,0.4,0.5)),we=t(i(Ge,0.55,0.64));Nn=-8+t(V)*1440-o.y*14,Zn=n(l?25:Math.sin(h*0.7)*38,180+(l?0:Math.sin(h*0.6)*12),Te)+o.x*26+(l?0:(1-t(i(Dt,0.1,1.7)))*220),ci=0,Tn=-Math.sin(Math.PI*V)*D*0.24+vs*1.6+(1-Bt)*20,wn=n(1,1.12,Te)*Math.max(0.001,1-we)*Math.max(0.001,cn)*Vh.s,cu=Te*(1-we);let He=Math.abs(Nn-cp)/Math.max(x,0.001);if(!l&&!de&&He>150&&wn>0.3)su+=x*Math.min(70,He/16);if(Ge>0.45&&!ru)ru=!0,ou=!0;else if(Ge<0.4)ru=!1;if(Ge>0.565&&!au)au=!0,lu=!0;else if(Ge<0.5)au=!1}else wn*=p(i(Ge,0.8,0.835),1.4),cu=0;cp=Nn}if(ut&&!l){let V=[Nn,Zn,ci,Tn,wn],Te=[[11,0.5],[10,0.58],[10,0.55],[10,0.62],[15,0.5]];if(!yi.x||Math.abs(yi.x[1]-Zn)>900)yi.x=V.slice(),yi.v=[0,0,0,0,0];for(let we=0;we<2;we++)for(let He=0;He<5;He++){let gt=x/2;yi.v[He]+=((V[He]-yi.x[He])*Te[He][0]*Te[He][0]-2*Te[He][1]*Te[He][0]*yi.v[He])*gt,yi.x[He]+=yi.v[He]*gt}if([Nn,Zn,ci,Tn,wn]=yi.x,wn=Math.max(0.001,wn),ci-=s((yi.v[1]+Gn)*0.011,-9,9),ai>0.05)Nn+=(Math.random()-0.5)*ai*1.3,ci+=(Math.random()-0.5)*ai*1.1,wn*=1-ai*0.05}Gl=Tn,Mn.position.set(_s*(1-sn),-Tn,0),Mn.rotation.set(-Nn*c,(Zn+gs)*c,-ci*c-_s*0.004),Mn.scale.setScalar(wn),Rt.scan.uniforms.uY.value=1.3-h*0.22%1.3,Rt.scan.uniforms.uO.value=dn;let Di=h*0.18,ba=l?0:Math.sin(h*1.2)*0.5+0.5;xe.position.set(Math.cos(Di)*420,160+Math.sin(Di*0.7)*100,260+Math.sin(Di)*180),Pe.position.set(-Math.cos(Di*0.8)*420,-60+Math.cos(Di*0.5)*100,240-Math.sin(Di*0.8)*180);let Ir=be>0.35&&be<0.57?1:0;pa.material.opacity=(0.5+0.15*ba+Math.max(Ir,sn,ot)*0.2)*Bt,pa.position.y=-Tn,pa.scale.setScalar(wn);let wa=Vt.position.y-Tn-Me/2*wn-$e;Tr.material.opacity=0.65*s(1-wa/260,0.15,1)*Bt,Tr.scale.set(wn*(1+wa/400),1,1),ma.material.opacity=(0.8-mn*0.3-ot*0.25)*dn,yo.material.uniforms.uO.value=Bt*(1-ot*0.5),wr.material.opacity=sn*(0.55+0.25*ba),wr.position.y=-(et*0.42+It*0.7),wr.scale.setScalar(n(0.4,1,sn)),_o.material.opacity=sn*0.6,_o.position.y=wr.position.y-0.5,_o.scale.setScalar(n(0.4,1,sn));let $i=0;for(let V=0;V<q.length;V++)if(Ke+0.001>=q[V][1])$i=V;if($i!==uu){if(uu>=0&&!l)kn.hop(),du=!0;[...ve.children].forEach((V,Te)=>{V.classList.toggle("on",Te===$i),V.classList.toggle("show",Te===$i)}),clearTimeout(ip),ip=setTimeout(()=>ve.querySelectorAll(".show").forEach((V)=>V.classList.remove("show")),1600),uu=$i}let Ks=(g?s(1-t(i(Ge,0.52,0.58))+t(i(Ge,0.92,0.97)),0,1):s(1-t(i(be,0.02,0.07))+t(i(be,0.92,0.97)),0,1))*Bt;yr.forEach((V)=>{if(V.grp.visible=Ks>0.01,!V.grp.visible)return;let Te=V.i/yr.length*Math.PI*2+(l?0:h*0.32*V.sp)+Ke*6,we=le*0.98*n(0.45,1,Ks),He=Math.sin(Te)*we,gt=Math.cos(Te)*we*0.8,Tt=V.yo+Math.cos(Te)*we*0.22+Math.sin(h*1.2+V.i)*7*I;V.grp.position.set(He,-Tt,gt),V.grp.rotation.set(0,(l?20:h*50+V.i*40)*c,-Math.sin(h+V.i)*12*c),V.grp.scale.setScalar(Ks)}),Uh.forEach((V)=>{let Te=l?pn>0.5?1:0:p(i(be,0.18+V.i*0.02,0.215+V.i*0.02)),we=t(i(be,0.265+V.i*0.006,0.295+V.i*0.006)),He=s(Te*2,0,1)*(1-we);if(V.a=Te,V.m.visible=He>0.001,!V.m.visible)return;V.m.material.opacity=He;let gt=n(-Me*0.3,-D*0.3+V.i*66*I,Te)-we*D*0.25,Tt=n(-40,40+(2-V.i)*14,Te)+we*80;V.m.position.set((V.i-1)*we*100,-gt,Tt),V.m.rotation.x=-((1-Te)*-40+we*12)*c,V.m.scale.setScalar(n(0.35,1,Te))});let xs=0,Lr=t(i(be,0.62,0.65))*(1-t(i(be,0.88,0.91)));Mn.updateMatrixWorld();let fu=Math.abs(Mn.matrixWorld.elements[10])/Math.max(0.001,wn),ys=dn*(1-Lr)*(1-ot)*s((fu-0.12)/0.25,0,1);Gs.forEach((V)=>{let Te=be<0.48?p(i(be,0.35+(V.i+1)*0.014,0.41+(V.i+1)*0.014)):1-t(i(be,0.53,0.57));if(V.i===2)xs=Te;if(V.grp.position.z=Se+(0.8+V.i*0.25)*I+Math.max(0,Te)*(V.i+1)*62*I,V.mesh.material.opacity=ys*(g?s(Te*4,0,1):1),V.shadow)V.shadow.material.opacity=s(Te,0,1)*0.5*ys,V.shadow.scale.setScalar(1+Math.max(0,Te)*0.3)}),Rt.bar.opacity=ys*(g?s(xs*4,0,1):1);let Ki=i(be,0.57,0.61);xo.material.opacity=Ki>0&&Ki<1?(1-Ki)*0.5:0,xo.scale.setScalar((1+Ki*0.35)*wn),xo.position.y=-Tn,Rt.scrA.color.setScalar(dn),Rt.price.opacity=dn*(1-Lr),Rt.island.opacity=dn,Rt.scrB.opacity=Lr*dn;let tc=i(be,0.66,0.73),Ta=t(i(be,0.85,0.89));if(Rt.mini.opacity=Lr*s(1-t(i(be,0.66,0.7))+Ta,0,1),_r)_r.material.opacity=ot*0.7,xr.material.opacity=ot*0.3,xr.visible=ot>0.01,xr.position.z=Se+8*I+h*0.3%1*st,Pi.visible=ot>0.01&&!de,Pi.material.uniforms.uOp.value=ot,Pi.material.uniforms.uT.value=h,Bl.forEach((V)=>{let Te=l?ot>0.5?1:0:p(i(Mt,0.12+V.i*0.018,0.24+V.i*0.018),1.1)*(1-t(i(Mt,0.84,0.95)));if(V.g=Te,V.grp.visible=Te>0.003,V.grp.visible)V.grp.scale.z=Math.max(0.001,Te)});let Aa=a(Mt,0.42,0.84,0.04);Qe("hi",Aa);let nc=t(i(be,0.73,0.85))*315,Dr=be>0.655&&be<0.895,mi=-1,Eo=-1e9;ha.forEach((V)=>{if(V.grp.visible=Dr,!Dr)return;let Te=(V.i*45-nc)*Math.PI/180,we=(l?1:p(i(tc,V.i*0.06,V.i*0.06+0.5)))*(1-Ta),He=Math.sin(Te)*et,gt=Math.cos(Te)*et,Tt=Math.cos(Te)*et*0.42+10*I+(l?0:Math.sin(h*1.2+V.i)*2.5*I),jt=Math.max(0,Math.cos(Te))**4;if(V.grp.position.set(He*we,-(Tt*we-(1-we)*D*0.02)+jt*6*I,gt*we),V.grp.rotation.set(-(1-we)*50*c,-Math.sin(Te)*22*we*c,0),V.grp.scale.setScalar(n(0.25,1+jt*0.16,we)),V.card.material.opacity=n(0.2,0.6+0.4*jt,s(we,0,1)),!g)V.card.material.color.setScalar(0.8);if(V.pulse=(V.pulse||0)*Math.exp(-x*3),V.glow.material.opacity=jt*s(we,0,1)*(g?0.55:0.4)+V.pulse*(g?0.7:0.35),gt*we>Eo)Eo=gt*we,mi=V.i});let Ea=a(be,0.72,0.86,0.02);if(Qe("bk",Ea),Ea>0&&mi!==hu){if(hu>=0)ec=mi;if(hu=mi,Kf(r("bkn"),ha[mi].n,0.5),!l)gsap.fromTo("#bkn",{y:8,opacity:0.4},{y:0,opacity:1,duration:0.5,ease:"power3.out",overwrite:!0})}if(be>0.935&&!Ao){if(Ao=!0,T0(),kn.poke(),kn.hop(),ut)zh(0.1,0.3,0.6,0.16),ut.shatter(fs.set(0,Vt.position.y-Tn,0),80,{w:le*0.8,h:Me*0.8,speed:640,size:[5,18],up:200,lite:de}),gsap.delayedCall(0.08,()=>Wl(5,2)),Wn("crack"),Wn("boom"),Ul([18,40,30]);Vs(0.5,3.6),Er(),Hl(2.4),M0()}else if(be<0.9)Ao=!1;if(A0(x),Lt.position.set(0,ot*90+sn*30,mt()*n(1,1.05,Rn)*n(1,0.97,ot)),Lt.lookAt(0,-ot*20+sn*8,0),Lt.updateMatrixWorld(),C.updateMatrixWorld(),si&&ut)si.visible=!de&&!ut.st.on;if(si&&si.visible)si.matrix.multiplyMatrices(vr,gn.matrixWorld),si.updateMatrixWorld(!0);if(fi){if(Le.strength>0.4)Le.strength=0.36;if(fi.scale.setScalar(1-0.3*sn-0.2*Rn+(l?0:Math.sin(h*1.7)*0.006)),fi.updateMatrixWorld(!0),ua.visible=!de,!de)ua.matrix.multiplyMatrices(vr,fi.matrixWorld),ua.updateMatrixWorld(!0)}if(mr.uniforms.uRes.value.set(ne*W,K*W),fs.set(0,Vt.position.y-Tn,0),g){while(su>=1)su-=1,kh(1,["gold","white","amber"]);if(fs.set(0,Vt.position.y-Tn,0),ou)ou=!1,Vs(0.5,3.4,Ll(2.2)),Er(),Mo(),qi=1.3,ii(fs,150,{speed:420,life:[0.5,1.3],size:[2.2,5.6],pal:["gold","amber","white"],drag:2.3,grav:120});if(lu)lu=!1,Hl(2.2),Vs(0.3,3.8,Ll(2.4)),Er(),qi=1.6,ii(fs,320,{speed:600,life:[0.7,1.7],size:[2.2,6.2],pal:["gold","amber","white"],drag:1.8,grav:160,hdr:1.6});if(Ii){let V=Ge>0.57&&Ge<0.83;if(Ii.visible=V,us.visible=V&&!de,V){let we=t(i(Ge,0.785,0.81));if(da.forEach((He,gt)=>{let Tt=0.58+He.k*0.14,jt=Ge>Tt,Pn=l?1:p(i(Ge,Tt,Tt+0.035),1.25);if(Zi.position.set(He.x,He.y+(1-Pn)*D*0.6,kl),Zi.rotation.set(0,He.rot,0),Zi.scale.setScalar(jt?Math.max(0.001,1-we):0.001),Zi.updateMatrix(),Ii.setMatrixAt(gt,Zi.matrix),jt&&Pn>=0.999&&!He.landed){if(He.landed=!0,He.top&&!l){if(St.set(He.x,He.y+fa*0.3,kl),Vt.localToWorld(St),ii(St,22,{speed:200,life:[0.35,0.8],size:[1.8,4],pal:["gold","white"],grav:80,drag:2.6}),He.i===0)Er()}}else if(!jt)He.landed=!1}),Ii.instanceMatrix.needsUpdate=!0,us.visible)us.matrix.multiplyMatrices(vr,Vt.matrixWorld),us.matrixWorldNeedsUpdate=!0}let Te=t(i(Ge,0.6,0.66))*(1-t(i(Ge,0.78,0.8)));Fh.forEach((we)=>{if(Te>0.01)St.set(we.x,$e-Vt.position.y,kl+fa*1.2),Vt.localToWorld(St),St.project(Lt),we.el.style.left=((St.x*0.5+0.5)*ne).toFixed(1)+"px",we.el.style.top=((-St.y*0.5+0.5)*K+8).toFixed(1)+"px";we.el.style.opacity=Te.toFixed(3)})}}if(!l&&!g){if(jl===0)jl=1,x0(St.set(0,Vt.position.y,0));if(jl===1&&Dt>0.62)jl=2,y0(St.set(0,Vt.position.y,0))}if(du)du=!1,_0(fs.set(0,Vt.position.y-Tn,0));Uh.forEach((V)=>{if((V.a||0)>0.55&&!V.popped&&V.m.visible)V.popped=!0,V.m.getWorldPosition(St),ii(St,26,{speed:220,life:[0.4,0.9],size:[2,4.5],pal:["cyan","violet","white"],grav:40}),Wn("ding",0.1);else if((V.a||0)<0.1)V.popped=!1});let Re=Math.abs(fn-fp)/Math.max(x,0.001);if(fp=fn,!l&&!de&&Bt>0.9){if(Re>70)kh(Math.min(5,Math.floor(Re/110*x*60+Math.random())),["cyan","violet","gold"]);if(Math.abs(Gn)>140)kh(Math.min(4,Math.floor(Math.abs(Gn)/160*x*60+Math.random())),["cyan","white"])}if(!l&&Bt>0.5){Bh+=x*(de?6:16);while(Bh>=1){Bh-=1;let V=(Math.random()-0.5)*le*2.4,Te=(Math.random()-0.5)*le*1.4-20*I;gr(V,$e+2,Te,(Math.random()-0.5)*18,38+Math.random()*62,(Math.random()-0.5)*18,1.8+Math.random()*1.4,(1.3+Math.random()*1.9)*I,ni[["cyan","violet","gold","cyan"][Math.random()*4|0]],0.25,-14,1.3)}}let bt=s(xs,0,1)*ys;if(br.material.opacity=bt*0.85,bt>0.01){let V=br.geometry.attributes.position.array,Te=0;if(Gs.forEach((we)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([He,gt])=>{let Tt=He*we.w/2,jt=we.grp.position.y+gt*we.h/2;V[Te++]=Tt,V[Te++]=jt,V[Te++]=Se+0.5*I,V[Te++]=Tt,V[Te++]=jt,V[Te++]=we.grp.position.z})}),br.geometry.attributes.position.needsUpdate=!0,!de&&bt>0.4){Xs.set(0,0,1).transformDirection(Mn.matrixWorld),Js=Math.min(6,Js+x*110);while(Js>=1){Js-=1;let we=Gs[1+(Math.random()*2|0)],He=Math.random()<0.5?-1:1,gt=Math.random()<0.5?-1:1;St.set(He*we.w/2,we.grp.position.y+gt*we.h/2,Se+0.5*I),Mn.localToWorld(St);let Tt=110+Math.random()*80;gr(St.x,St.y,St.z,Xs.x*Tt,Xs.y*Tt,Xs.z*Tt,0.55+Math.random()*0.4,(1.6+Math.random()*1.8)*I,ni.cyan,0,0,1.6)}}}if(kf.forEach((V,Te)=>{let we=(h*0.45+Te/3)%1;V.visible=ot>0.01,V.scale.setScalar(0.12+we*0.95),V.material.opacity=(1-we)*ot*0.55}),Bl.forEach((V)=>{if(V.g>0.85&&!V.popped&&V.grp.visible)V.popped=!0,St.set(0,0,V.top),V.grp.localToWorld(St),ii(St,10,{speed:150,life:[0.35,0.7],size:[1.8,3.6],pal:[V.up?"cyan":"pink","white"],grav:30,drag:2.6});else if(V.g<0.1)V.popped=!1}),ec>=0){Wn("tinkle");let V=ha[ec];V.card.getWorldPosition(St),ii(St,34,{speed:260,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:50}),V.pulse=1,ec=-1}if(sn>0.5&&!de&&!l)for(Js=Math.min(6,Js+x*110);Js>=1;Js--){let V=Math.random()*Math.PI*2;St.set(Math.cos(V)*et*1.2,wr.position.y,Math.sin(V)*et*1.2),Vt.localToWorld(St),gr(St.x,St.y,St.z,0,50+Math.random()*60,0,1.2+Math.random()*0.6,(1.8+Math.random()*2)*I,ni[Math.random()<0.7?"cyan":"violet"],0.4,-10,1.4)}if(go.length){if(Rn>0.5&&Bt>0.9&&!vo){if(vo=!0,go.forEach((we,He)=>{we.t0=h+0.2+He*0.13,we.popped=!1}),!l)ii(St.set(0,Vt.position.y-Tn,40*I),60,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["instagram","facebook","youtube","whatsapp","telegram"],grav:40})}else if(Rn<0.2&&vo)vo=!1;let Te=le*0.98;go.forEach((we,He)=>{we.a=vo?l?1:s((h-we.t0)/0.75,0,1):Math.max(0,we.a-x*3);let gt=we.a,Tt=l?gt>0?1:0:p(gt,1.6),jt=l?1:t(gt);if(we.grp.visible=Tt>0.01,!we.grp.visible){we.mir.visible=!1;return}let Pn=(l?0:h*0.3)+He*Math.PI*2/5+0.35,Ni=Te*jt;if(we.grp.position.set(Math.sin(Pn)*Ni,-Tn+Me*0.05-Math.cos(Pn)*Ni*0.1+(l?0:Math.sin(h*1.2+He*1.7)*4*I),Math.cos(Pn)*Ni*0.9+12*I),we.grp.rotation.set(l?0:Math.sin(h*0.8+He)*0.08,-Math.sin(Pn)*0.5+(1-jt)*3.2,l?0:Math.sin(h*0.6+He*2)*0.05),we.grp.scale.setScalar(Math.max(Tt,0.001)),gt>=1&&!we.popped)we.popped=!0,we.grp.getWorldPosition(St),ii(St,36,{speed:220,life:[0.45,1],size:[2,4.4],pal:[we.k,we.k,"white"],grav:50});if(we.grp.updateMatrixWorld(!0),!de&&si&&!(ut&&ut.st.on))we.mir.visible=!0,we.mir.matrix.multiplyMatrices(vr,we.grp.matrixWorld),we.mir.updateMatrixWorld(!0);else we.mir.visible=!1})}if(Mr){let V=Ks>0.01&&!l&&!de,Te=Xi;Kl+=x;let we=Kl>=0.016129032258064516;if(we)Kl=Math.min(Kl-0.016129032258064516,0.016129032258064516);yr.forEach((He)=>{if(V)if(He.grp.getWorldPosition(St),we||!He.hist.length){let gt=He.hist.length>=Ar?He.hist.pop():[0,0,0];gt[0]=St.x,gt[1]=St.y,gt[2]=St.z,He.hist.unshift(gt)}else{let gt=He.hist[0];gt[0]=St.x,gt[1]=St.y,gt[2]=St.z}else if(He.hist.length)He.hist.pop();for(let gt=0;gt<Ar;gt++){let Tt=He.i*Ar+gt,jt=He.hist[gt];if(jt){Te.p.array[Tt*3]=jt[0],Te.p.array[Tt*3+1]=jt[1],Te.p.array[Tt*3+2]=jt[2];let Pn=1-gt/Ar;Te.s.array[Tt]=(1.5+5*Pn)*I,Te.a.array[Tt]=Pn*Pn*0.55*Math.max(Ks,0.25)}else Te.a.array[Tt]=0,Te.s.array[Tt]=0}}),Te.p.needsUpdate=!0,Te.s.needsUpdate=!0,Te.a.needsUpdate=!0,Mr.visible=yr.some((He)=>He.hist.length)}f0(ut?x*ut.st.ts:x),Hs.material.uniforms.uT.value=h,qi=Math.max(0,qi-x*1.4),Hs.material.uniforms.uO.value=(g?Bt*(0.65+0.35*Math.max(sn,Rn,ot,pn))*(1-mn*0.5):0)+qi*Bt,Hs.visible=Hs.material.uniforms.uO.value>0.004,Hs.position.y=-Tn,Nl.uT.value=h;let wt=h-ri.t<0.5;ri.s=n(ri.s,wt?1:0,1-Math.exp(-x*6)),wo.set(ri.x/ne*2-1,-(ri.y/K)*2+1),Zs.set(wo.x,wo.y,0.5).unproject(Lt).sub(Lt.position).normalize();let Yt=-Lt.position.z/Zs.z;if(pi.material.uniforms.uF.value.copy(Lt.position).addScaledVector(Zs,Yt),pi.material.uniforms.uFS.value=ri.s,pi.material.uniforms.uT.value=h,pi.material.uniforms.uO.value=Bt,Ws.material.uniforms.uT.value=h,Ws.material.uniforms.uO.value=Bt,ce){let V=(jt,Pn=0.03)=>d(i(Ke,jt-Pn*0.45,jt+Pn)),Te=V(q[1][1])+V(q[2][1])+V(q[3][1],0.04)+V(_,0.035)+V(q[5][1]-0.02,0.035)+V(q[6][1]-0.012,0.035),we=l?1:1-Math.pow(1-i(Dt,0.62,2.3),4);ce.frame({t:h,dt:x,stage:Te,P:Ke,vel:Pr,born:Math.max(0.02,we),vis:l?1:t(i(Dt,0.6,1.1)),py:Tn,glow:Math.max(xs*Ir,sn,pn*0.6,ot),finger:pi.material.uniforms.uF.value,fingerS:ri.s,lite:de,dpr:W,charge:ai,bodyO:dn*(1-mn*0.55)*(1-ot*0.6)*(0.8+0.2*ba)});let He=l?0:Math.max((1-t(i(Dt,1.15,3.1)))*1.05,t(i(be,0.79,0.9))*(Ao?0:1)*(be<0.935?1:0));Ql+=(He-Ql)*(1-Math.exp(-x*(Ao?26:9))),ut.ball(ai,pi.material.uniforms.uF.value,h),ut.frame(x,h,Ql<0.004?0:Ql,$e);let gt=ce.sun(ne/K,Ke),Tt=pe.uniforms;Tt.uSun.value.set(gt[0],gt[1],(0.8+0.5*Rn+qi*0.5)*(1-mn*0.3)),Tt.uAsp.value=ne/K,Tt.uL.value=de||l?0:Bt,Tt.tB.value=Le.renderTargetsVertical[2].texture,Tt.tH.value=Le.renderTargetsHorizontal[3].texture,C.environmentRotation.set(0,(l?0:Math.sin(h*0.22)*0.7)+Ke*5+o.x*1.2,0),pa.material.color.copy(ce.c1).multiplyScalar(0.36),xe.color.copy(ce.c1).lerp(Df,0.45),Pe.color.copy(ce.c2).lerp(Df,0.45)}if(g)Ee("h-a",1-t(i(Ge,0.06,0.16)),-30),Ee("h-b",a(Ge,0.43,0.57)),Ee("h-n",a(Ge,0.64,0.79),-16),Ee("h-h",0),Ee("c1",a(Ge,0.17,0.42)),Ee("c2",a(Ge,0.21,0.42)),Ee("c3",a(Ge,0.27,0.43)),Ee("src",t(i(Ge,0.64,0.7))*(1-t(i(Ge,0.78,0.8))));else Ee("h-a",1-t(i(be,0.02,0.06)),-30),Ee("h-b",a(be,0.05,0.15)),Ee("h-n",a(be,0.19,0.3)),Ee("c1",a(be,0.4,0.54)),Ee("c2",a(be,0.42,0.54)),Ee("c3",a(be,0.44,0.55)),Ee("h-h",a(Mt,0.06,0.92),-16);Ee("h-d",a(be,0.64,0.88),-16),Ee("h-c",t(i(be,0.93,0.97)));let Zt=be>0.95;if(he("h-c")._cta!==Zt)he("h-c")._cta=Zt,r("h-c").querySelectorAll(".endcta,.follow").forEach((V)=>V.style.pointerEvents=Zt?"auto":"none");if(E0.forEach((V)=>{let Te=ye[V.id]??0;if(Te>0.05&&!V.on)V.on=!0,C0(V);else if(Te<0.01)V.on=!1}),R0.forEach((V)=>{let Te=ye[V.id]??0;if(Te>0.05&&!V.on)V.on=!0,Kf(V.b,V.text,0.7);else if(Te<0.01)V.on=!1}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([V,Te,we],He)=>{let gt=ye[V]??0;if(gt<0.01)return ya(xa[He],0,0,0);let Tt=Ma[V],jt=[we?Tt.l+Tt.w-34:Tt.l+34,Tt.t+(1-gt)*16];ya(xa[He],jt,I0(L0(Gs[Te].mesh,Gs[Te].w,Gs[Te].h),jt[0],jt[1]),gt)}),Ea>0.01&&mi>=0){let V=Kh(ha[mi].card,0,-It/2);ya(xa[3],[ne/2,Ma.bk.t-6],[V[0],V[1]+4],Ea)}else ya(xa[3],0,0,0);if(Aa>0.01&&ca&&ca.grp.visible)ya(xa[4],[Ma.hi.l+Ma.hi.w-12,Ma.hi.t-4],Kh(ca.grp,0,0,ca.top),Aa);else ya(xa[4],0,0,0);if(g&&Ge<0.8)if(Ge<0.06)kn.set("idle",l||Dt>3.3?"Heads or tails? Scroll!":"");else if(Ge<0.43)kn.set("happy","Don't guess. Learn!");else if(Ge<0.6)kn.set("idle","");else kn.set("happy","Real gold prices!");else if(T.bottom<innerHeight*0.6)kn.set("idle","");else if(ot>0.3)kn.set("happy","Real gold candles, in 3D!");else if(be<0.04)kn.set("idle",l?"Hi, I'm Ice! Scroll down":Dt<3.3?"":ut&&Dt>7&&Dt%12>6?"Hold your finger on the sky!":ut&&Dt>7?"Tap the phone, it's ice!":"Hi, I'm Ice! Scroll down");else if(pn>0.3)kn.set("happy","Lessons come to your phone");else if(mn>0.3)kn.set("idle","Real prices, real lessons");else if(sn>0.3)kn.set("happy","Practise on demo first!");else if(be>0.92)kn.set("hello","");else kn.set("idle","");Qe("hint",be<0.02&&Dt>1.6?1:0);let _n=(Ke*100).toFixed(1)+"%";if(he("prog")._w!==_n)he("prog")._w=_n,he("prog").style.width=_n;if(_e.uT.value=h,_e.uA.value=g?cu:Math.max(xs*Ir,sn,pn*0.6,ot),_e.uK.value.set(Wh[0],Wh[1],h-qf),pe.uniforms.uT.value=h,ut)ut.reflect([la,Tr,ma,si,Ws,Vi,yo]);lt.render(x)})})();})();

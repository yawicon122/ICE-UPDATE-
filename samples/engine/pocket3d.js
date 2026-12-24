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
(()=>{var Cp="188";var Ip=0,Su=1,Pp=2;var Io=1,Lp=2,Ea=3,Ra=0,kn=1,qn=2,ds=0,Po=1,Yt=2,bu=3,wu=4,Dp=5;var Ca=100,Np=101,Up=102,Fp=103,Op=104,Bp=200,zp=201,kp=202,Gp=203,Hp=204,Wp=205,Vp=206,Xp=207,qp=208,Yp=209,Zp=210,Jp=211,$p=212,Kp=213,Qp=214,jp=0,em=1,tm=2,Tu=3,nm=4,im=5,sm=6,rm=7,am=0,om=1,lm=2,Bi=0,Lo=1,Do=2,No=3,Uo=4,Fo=5,Oo=6,yr=7;var Mr=301,Bs=302,Bo=303,zo=304,cm=1000,vc=1001,hm=1002,ri=1003,yc=1004;var Au=1005;var $n=1006,um=1007;var Ia=1008;var Ai=1009,dm=1010,fm=1011,ko=1012,Eu=1013,zs=1014,zi=1015,In=1016,Ru=1017,Cu=1018,Sr=1020,pm=35902,mm=35899,gm=1021,_m=1022,fs=1023,br=1026,ps=1027,xm=1028,Iu=1029,wr=1030,Pu=1031;var Lu=1033,Mc=33776,Sc=33777,bc=33778,wc=33779,Du=35840,Nu=35841,Uu=35842,Fu=35843,Ou=36196,Bu=37492,zu=37496,ku=37488,Gu=37489,Tc=37490,Hu=37491,Wu=37808,Vu=37809,Xu=37810,qu=37811,Yu=37812,Zu=37813,Ju=37814,$u=37815,Ku=37816,Qu=37817,ju=37818,ed=37819,td=37820,nd=37821,id=36492,sd=36494,rd=36495,ad=36283,od=36284,Ac=36285,ld=36286;var cd=0,vm=1,Tr="",Go="srgb",hd="srgb-linear",ud="linear",en="srgb";var ym=512,Mm=513,Sm=514,dd=515,bm=516,wm=517,fd=518,pd=519;var Ar=35048;var md="300 es",gd=2000;function t0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var n0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")n0.Float16Array=Float16Array;function i0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ao(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Tm(){let e=Ao("canvas");return e.style.display="block",e}var Gf={},Ta=null;function _d(...e){let t="THREE."+e.shift();if(Ta)Ta("log",t,...e);else console.log(t,...e)}function Am(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function dt(...e){e=Am(e);let t="THREE."+e.shift();if(Ta)Ta("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ut(...e){e=Am(e);let t="THREE."+e.shift();if(Ta)Ta("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ui(...e){let t=e.join(" ");if(t in Gf)return;Gf[t]=!0,dt(...e)}function Em(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Rm={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ms{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,pc=180/Math.PI;function Pa(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[e&255]+Bn[e>>8&255]+Bn[e>>16&255]+Bn[e>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[n&63|128]+Bn[n>>8&255]+"-"+Bn[n>>16&255]+Bn[n>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Ct(e,t,n){return Math.max(t,Math.min(n,e))}function s0(e,t){return(e%t+t)%t}function Wh(e,t,n){return(1-n)*e+n*t}function Ec(e){return Math.pow(2,Math.floor(Math.log2(e)))}function xd(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function r0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=xd(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function a0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=xd(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class fe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gs{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],f=s[r+0],u=s[r+1],m=s[r+2],x=s[r+3];if(d!==x||o!==f||l!==u||c!==m){let S=o*f+l*u+c*m+d*x;if(S<0)f=-f,u=-u,m=-m,x=-x,S=-S;let p=1-a;if(S<0.9995){let g=Math.acos(S),R=Math.sin(g);p=Math.sin(p*g)/R,a=Math.sin(a*g)/R,o=o*p+f*a,l=l*p+u*a,c=c*p+m*a,d=d*p+x*a}else{o=o*p+f*a,l=l*p+u*a,c=c*p+m*a,d=d*p+x*a;let g=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=g,l*=g,c*=g,d*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],d=s[r],f=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+c*d+o*u-l*f,e[t+1]=o*m+c*f+l*d-a*u,e[t+2]=l*m+c*u+a*f-o*d,e[t+3]=c*m-a*d-o*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),d=a(s/2),f=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=f*c*d+l*u*m,this._y=l*u*d-f*c*m,this._z=l*c*m+f*u*d,this._w=l*c*d-f*u*m;break;case"YXZ":this._x=f*c*d+l*u*m,this._y=l*u*d-f*c*m,this._z=l*c*m-f*u*d,this._w=l*c*d+f*u*m;break;case"ZXY":this._x=f*c*d-l*u*m,this._y=l*u*d+f*c*m,this._z=l*c*m+f*u*d,this._w=l*c*d-f*u*m;break;case"ZYX":this._x=f*c*d-l*u*m,this._y=l*u*d+f*c*m,this._z=l*c*m-f*u*d,this._w=l*c*d+f*u*m;break;case"YZX":this._x=f*c*d+l*u*m,this._y=l*u*d+f*c*m,this._z=l*c*m-f*u*d,this._w=l*c*d-f*u*m;break;case"XZY":this._x=f*c*d-l*u*m,this._y=l*u*d-f*c*m,this._z=l*c*m+f*u*d,this._w=l*c*d+f*u*m;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10],f=n+a+d;if(f>0){let u=0.5/Math.sqrt(f+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+o*l+r*d-a*c,this.y=n+o*c+a*l-s*d,this.z=i+o*d+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vh.copy(this).projectOnVector(e),this.sub(Vh)}reflect(e){return this.sub(Vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Vh=new U,Hf=new gs;class yt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],d=n[7],f=n[2],u=n[5],m=n[8],x=i[0],S=i[3],p=i[6],g=i[1],R=i[4],A=i[7],T=i[2],C=i[5],I=i[8];return s[0]=r*x+a*g+o*T,s[3]=r*S+a*R+o*C,s[6]=r*p+a*A+o*I,s[1]=l*x+c*g+d*T,s[4]=l*S+c*R+d*C,s[7]=l*p+c*A+d*I,s[2]=f*x+u*g+m*T,s[5]=f*S+u*R+m*C,s[8]=f*p+u*A+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=c*r-a*l,f=a*o-c*s,u=l*s-r*o,m=t*d+n*f+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=f*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=u*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(e,t)),this}rotate(e){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-e)),this}translate(e,t){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Xh=new yt,Wf=new yt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Vf=new yt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function o0(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=wa(s.r),s.g=wa(s.g),s.b=wa(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Wf,fromXYZ:Vf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Wf,fromXYZ:Vf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Dt=o0();function hs(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function wa(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var ha;class vd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(ha===void 0)ha=Ao("canvas");ha.width=e.width,ha.height=e.height;let i=ha.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=ha}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=hs(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(hs(t[n]/255)*255);else t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var l0=0;class Ho{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Pa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(qh(i[r].image));else s.push(qh(i[r]))}else s=qh(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function qh(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return vd.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return dt("Texture: Unable to serialize Texture."),{}}var c0=0,Yh=new U;class wn extends ms{constructor(e=wn.DEFAULT_IMAGE,t=wn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=wn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Pa(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=300;wn.DEFAULT_ANISOTROPY=1;class on{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],d=o[8],f=o[1],u=o[5],m=o[9],x=o[2],S=o[6],p=o[10];if(Math.abs(c-f)<0.01&&Math.abs(d-x)<0.01&&Math.abs(m-S)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(d+x)<0.1&&Math.abs(m+S)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,A=(u+1)/2,T=(p+1)/2,C=(c+f)/4,I=(d+x)/4,_=(m+S)/4;if(R>A&&R>T)if(R<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(R),i=C/n,s=I/n;else if(A>T)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=C/i,s=_/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=I/s,i=_/s;return this.set(n,i,s,t),this}let g=Math.sqrt((S-m)*(S-m)+(d-x)*(d-x)+(f-c)*(f-c));if(Math.abs(g)<0.001)g=1;return this.x=(S-m)/g,this.y=(d-x)/g,this.z=(f-c)/g,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yd extends ms{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new wn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends yd{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Rc extends wn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Md extends wn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Gt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,d,f,u,m,x,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,d,f,u,m,x,S)}set(e,t,n,i,s,r,a,o,l,c,d,f,u,m,x,S){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=x,p[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ua.setFromMatrixColumn(e,0).length(),s=1/ua.setFromMatrixColumn(e,1).length(),r=1/ua.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=r*c,u=r*d,m=a*c,x=a*d;t[0]=o*c,t[4]=-o*d,t[8]=l,t[1]=u+m*l,t[5]=f-x*l,t[9]=-a*o,t[2]=x-f*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let f=o*c,u=o*d,m=l*c,x=l*d;t[0]=f+x*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*d,t[5]=r*c,t[9]=-a,t[2]=u*a-m,t[6]=x+f*a,t[10]=r*o}else if(e.order==="ZXY"){let f=o*c,u=o*d,m=l*c,x=l*d;t[0]=f-x*a,t[4]=-r*d,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*c,t[9]=x-f*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let f=r*c,u=r*d,m=a*c,x=a*d;t[0]=o*c,t[4]=m*l-u,t[8]=f*l+x,t[1]=o*d,t[5]=x*l+f,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let f=r*o,u=r*l,m=a*o,x=a*l;t[0]=o*c,t[4]=x-f*d,t[8]=m*d+u,t[1]=d,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*d+m,t[10]=f-x*d}else if(e.order==="XZY"){let f=r*o,u=r*l,m=a*o,x=a*l;t[0]=o*c,t[4]=-d,t[8]=l*c,t[1]=f*d+x,t[5]=r*c,t[9]=u*d-m,t[2]=m*d-u,t[6]=a*c,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h0,e,u0)}lookAt(e,t,n){let i=this.elements;if(ii.subVectors(e,t),ii.lengthSq()===0)ii.z=1;if(ii.normalize(),Ns.crossVectors(n,ii),Ns.lengthSq()===0){if(Math.abs(n.z)===1)ii.x+=0.0001;else ii.z+=0.0001;ii.normalize(),Ns.crossVectors(n,ii)}return Ns.normalize(),Ll.crossVectors(ii,Ns),i[0]=Ns.x,i[4]=Ll.x,i[8]=ii.x,i[1]=Ns.y,i[5]=Ll.y,i[9]=ii.y,i[2]=Ns.z,i[6]=Ll.z,i[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],d=n[5],f=n[9],u=n[13],m=n[2],x=n[6],S=n[10],p=n[14],g=n[3],R=n[7],A=n[11],T=n[15],C=i[0],I=i[4],_=i[8],b=i[12],N=i[1],z=i[5],B=i[9],q=i[13],G=i[2],k=i[6],K=i[10],ne=i[14],V=i[3],ce=i[7],Q=i[11],oe=i[15];return s[0]=r*C+a*N+o*G+l*V,s[4]=r*I+a*z+o*k+l*ce,s[8]=r*_+a*B+o*K+l*Q,s[12]=r*b+a*q+o*ne+l*oe,s[1]=c*C+d*N+f*G+u*V,s[5]=c*I+d*z+f*k+u*ce,s[9]=c*_+d*B+f*K+u*Q,s[13]=c*b+d*q+f*ne+u*oe,s[2]=m*C+x*N+S*G+p*V,s[6]=m*I+x*z+S*k+p*ce,s[10]=m*_+x*B+S*K+p*Q,s[14]=m*b+x*q+S*ne+p*oe,s[3]=g*C+R*N+A*G+T*V,s[7]=g*I+R*z+A*k+T*ce,s[11]=g*_+R*B+A*K+T*Q,s[15]=g*b+R*q+A*ne+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],d=e[6],f=e[10],u=e[14],m=e[3],x=e[7],S=e[11],p=e[15],g=o*u-l*f,R=a*u-l*d,A=a*f-o*d,T=r*u-l*c,C=r*f-o*c,I=r*d-a*c;return t*(x*g-S*R+p*A)-n*(m*g-S*T+p*C)+i*(m*R-x*T+p*I)-s*(m*A-x*C+S*I)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=e[9],f=e[10],u=e[11],m=e[12],x=e[13],S=e[14],p=e[15],g=t*a-n*r,R=t*o-i*r,A=t*l-s*r,T=n*o-i*a,C=n*l-s*a,I=i*l-s*o,_=c*x-d*m,b=c*S-f*m,N=c*p-u*m,z=d*S-f*x,B=d*p-u*x,q=f*p-u*S,G=g*q-R*B+A*z+T*N-C*b+I*_;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return e[0]=(a*q-o*B+l*z)*k,e[1]=(i*B-n*q-s*z)*k,e[2]=(x*I-S*C+p*T)*k,e[3]=(f*C-d*I-u*T)*k,e[4]=(o*N-r*q-l*b)*k,e[5]=(t*q-i*N+s*b)*k,e[6]=(S*A-m*I-p*R)*k,e[7]=(c*I-f*A+u*R)*k,e[8]=(r*B-a*N+l*_)*k,e[9]=(n*N-t*B-s*_)*k,e[10]=(m*C-x*A+p*g)*k,e[11]=(d*A-c*C-u*g)*k,e[12]=(a*b-r*z-o*_)*k,e[13]=(t*z-n*b+i*_)*k,e[14]=(x*R-m*T-S*g)*k,e[15]=(c*T-d*R+f*g)*k,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,d=a+a,f=s*l,u=s*c,m=s*d,x=r*c,S=r*d,p=a*d,g=o*l,R=o*c,A=o*d,{x:T,y:C,z:I}=n;return i[0]=(1-(x+p))*T,i[1]=(u+A)*T,i[2]=(m-R)*T,i[3]=0,i[4]=(u-A)*C,i[5]=(1-(f+p))*C,i[6]=(S+g)*C,i[7]=0,i[8]=(m+R)*I,i[9]=(S-g)*I,i[10]=(1-(f+x))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ua.set(i[0],i[1],i[2]).length(),a=ua.set(i[4],i[5],i[6]).length(),o=ua.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Si.copy(this);let l=1/r,c=1/a,d=1/o;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=c,Si.elements[5]*=c,Si.elements[6]*=c,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),m,x;if(o)m=s/(r-s),x=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),m,x;if(o)m=1/(r-s),x=r/(r-s);else if(a===2000)m=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ua=new U,Si=new Gt,h0=new U(0,0,0),u0=new U(1,1,1),Ns=new U,Ll=new U,ii=new U,Xf=new Gt,qf=new gs;class us{constructor(e=0,t=0,n=0,i=us.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ct(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(f,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ct(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Ct(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}us.DEFAULT_ORDER="XYZ";class Wo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var d0=0,Yf=new U,da=new gs,rs=new Gt,Dl=new U,go=new U,f0=new U,p0=new gs,Zf=new U(1,0,0),Jf=new U(0,1,0),$f=new U(0,0,1),Kf={type:"added"},m0={type:"removed"},fa={type:"childadded",child:null},Zh={type:"childremoved",child:null},Jh=!0,$h=!0;class Un extends ms{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();let e=new U,t=new us,n=new gs,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new yt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Jh,this.matrixWorldAutoUpdate=$h,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.multiply(da),this}rotateOnWorldAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.premultiply(da),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis(Jf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis(Jf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Dl.copy(e);else Dl.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)rs.lookAt(go,Dl,this.up);else rs.lookAt(Dl,go,this.up);if(this.quaternion.setFromRotationMatrix(rs),i)rs.extractRotation(i.matrixWorld),da.setFromRotationMatrix(rs),this.quaternion.premultiply(da.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ut("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),fa.child=e,this.dispatchEvent(fa),fa.child=null;else ut("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(m0),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld);return e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,f0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,p0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let d=o[l];s(e.shapes,d)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),d=r(e.shapes),f=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(f.length>0)n.skeletons=f;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h=e}}Un.DEFAULT_UP=new U(0,1,0);class Nn extends Un{constructor(){super();this.isGroup=!0,this.type="Group"}}var g0={type:"move"};class Vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let S=t.getJointPose(x,n),p=this._getHandJoint(l,x);if(S!==null)p.matrix.fromArray(S.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=S.radius;p.visible=S!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=c.position.distanceTo(d.position),u=0.02,m=0.005;if(l.inputState.pinching&&f>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(g0)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Kh(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Dt.workingColorSpace){if(e=s0(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Kh(r,s,e+0.3333333333333333),this.g=Kh(r,s,e),this.b=Kh(r,s,e-0.3333333333333333)}return Dt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)dt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Cm[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else dt("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Dt.workingToColorSpace(zn.copy(this),e),Math.round(Ct(zn.r*255,0,255))*65536+Math.round(Ct(zn.g*255,0,255))*256+Math.round(Ct(zn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(zn.copy(this),t);let{r:n,g:i,b:s}=zn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=c<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e="srgb"){Dt.workingToColorSpace(zn.copy(this),e);let{r:t,g:n,b:i}=zn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(bi),e.getHSL(fr),bi.s===0)bi.h=fr.h;if(fr.s===0)fr.h=bi.h;let n=Wh(bi.h,fr.h,t),i=Wh(bi.s,fr.s,t),s=Wh(bi.l,fr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var zn=new it;it.NAMES=Cm;class La extends Un{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var wi=new U,as=new U,Qh=new U,os=new U,pa=new U,ma=new U,Qf=new U,jh=new U,eu=new U,tu=new U,nu=new on,iu=new on,su=new on;class Ui{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wi.subVectors(e,t),i.cross(wi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){wi.subVectors(i,t),as.subVectors(n,t),Qh.subVectors(e,t);let r=wi.dot(wi),a=wi.dot(as),o=wi.dot(Qh),l=as.dot(as),c=as.dot(Qh),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(l*o-a*c)*f,m=(r*c-a*o)*f;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,os)===null)return!1;return os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,os)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,os.x),o.addScaledVector(r,os.y),o.addScaledVector(a,os.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),su.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(nu,s.x),r.addScaledVector(iu,s.y),r.addScaledVector(su,s.z),r}static isFrontFacing(e,t,n,i){return wi.subVectors(n,t),as.subVectors(e,t),wi.cross(as).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),wi.cross(as).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ui.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;pa.subVectors(i,n),ma.subVectors(s,n),jh.subVectors(e,n);let o=pa.dot(jh),l=ma.dot(jh);if(o<=0&&l<=0)return t.copy(n);eu.subVectors(e,i);let c=pa.dot(eu),d=ma.dot(eu);if(c>=0&&d<=c)return t.copy(i);let f=o*d-c*l;if(f<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(pa,r);tu.subVectors(e,s);let u=pa.dot(tu),m=ma.dot(tu);if(m>=0&&u<=m)return t.copy(s);let x=u*l-o*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(ma,a);let S=c*m-u*d;if(S<=0&&d-c>=0&&u-m>=0)return Qf.subVectors(s,i),a=(d-c)/(d-c+(u-m)),t.copy(i).addScaledVector(Qf,a);let p=1/(S+x+f);return r=x*p,a=f*p,t.copy(n).addScaledVector(pa,r).addScaledVector(ma,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _s{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Ti);else Ti.fromBufferAttribute(s,r);Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Nl.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Nl.copy(n.boundingBox)}Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(_o),Ul.subVectors(this.max,_o),ga.subVectors(e.a,_o),_a.subVectors(e.b,_o),xa.subVectors(e.c,_o),!ru(_0,ga,_a,xa,Ul))return!1;Us.subVectors(_a,ga),Fs.subVectors(xa,_a),pr.subVectors(ga,xa);let t=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-pr.z,pr.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,pr.z,0,-pr.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-pr.y,pr.x,0];if(!ru(t,ga,_a,xa,Ul))return!1;return Fl.crossVectors(Us,Fs),t=[Fl.x,Fl.y,Fl.z],ru(t,ga,_a,xa,Ul)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Ti).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ls=[new U,new U,new U,new U,new U,new U,new U,new U],Ti=new U,Nl=new _s,ga=new U,_a=new U,xa=new U,Us=new U,Fs=new U,pr=new U,_o=new U,Ul=new U,Fl=new U,mr=new U,_0=[1,0,0,0,1,0,0,0,1];function ru(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){mr.fromArray(e,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=t.dot(mr),c=n.dot(mr),d=i.dot(mr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var yn=new U,Ol=new fe,x0=0;class Oi extends ms{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?xd(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):r0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):a0(e,this.array)}}class Cc extends Oi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ic extends Oi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Oi{constructor(e,t,n){super(new Float32Array(e),t,n)}}var v0=new _s,xo=new U,au=new U;class xs{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else v0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(au)),this.expandByPoint(xo.copy(e.center).sub(au));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var y0=0,hi=new Gt,ou=new Un,va=new U,si=new _s,vo=new _s,Li=new U,Bl=new U,zl=new U;class rn extends ms{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((t0(e))?Ic:Cc)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(va).negate(),this.translate(va.x,va.y,va.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new _s;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(si.setFromBufferAttribute(s),this.morphTargetsRelative)Bl.addVectors(this.boundingBox.min,si.min),zl.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(zl);else this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new xs;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(vo.setFromBufferAttribute(a),this.morphTargetsRelative)Bl.addVectors(si.min,vo.min),zl.addVectors(si.max,vo.max),si.expandByPoint(Bl),si.expandByPoint(zl);else si.expandByPoint(vo.min),si.expandByPoint(vo.max)}si.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Li.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Li));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Li.fromBufferAttribute(a,l),o)va.fromBufferAttribute(e,l),Li.add(va);i=Math.max(i,n.distanceToSquared(Li))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new U,o[b]=new U;let c=new U,d=new U,f=new U,u=new fe,m=new fe,x=new fe,S=new U,p=new U;function g(b,N,z){l[b]=l[N]=l[z]=1,c.fromBufferAttribute(n,b),d.fromBufferAttribute(n,N),f.fromBufferAttribute(n,z),u.fromBufferAttribute(s,b),m.fromBufferAttribute(s,N),x.fromBufferAttribute(s,z),d.sub(c),f.sub(c),m.sub(u),x.sub(u);let B=1/(m.x*x.y-x.x*m.y);if(!isFinite(B))return;S.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(B),p.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(B),a[b].add(S),a[N].add(S),a[z].add(S),o[b].add(p),o[N].add(p),o[z].add(p)}let R=this.groups;if(R.length===0)R=[{start:0,count:e.count}];for(let b=0,N=R.length;b<N;++b){let z=R[b],{start:B,count:q}=z;for(let G=B,k=Math.min(e.count,B+q);G<k;G+=3)g(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let A=new U,T=new U,C=new U,I=new U;function _(b){C.fromBufferAttribute(i,b),I.copy(C);let N=a[b];if(A.copy(N),A.sub(C.multiplyScalar(C.dot(N))).normalize(),A.lengthSq()===0){if(Math.abs(I.x)<0.9)A.set(1,0,0);else A.set(0,1,0);A.crossVectors(I,A).normalize()}T.crossVectors(I,N);let B=T.dot(o[b])<0?-1:1;r.setXYZW(b,A.x,A.y,A.z,B)}for(let b=0,N=n.count;b<N;++b)if(l[b])_(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Oi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new U,s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,d=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),x=e.getX(f+1),S=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:d}=a,f=new l.constructor(o.length*c),u=0,m=0;for(let x=0,S=o.length;x<S;x++){if(a.isInterleavedBufferAttribute)u=o[x]*a.data.stride+a.offset;else u=o[x]*c;for(let p=0;p<c;p++)f[m++]=l[u++]}return new Oi(f,c,d)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new rn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,d=l.length;c<d;c++){let f=l[c],u=e(f,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],d=s[l];for(let f=0,u=d.length;f<u;f++)c.push(d[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var lu=new U,M0=new U,S0=new yt;class Ni{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=lu.subVectors(n,t).cross(M0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(lu),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||S0.getNormalMatrix(e),i=this.coplanarPoint(lu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var b0=0;class vs extends ms{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Pa(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new it().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Ni().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new fe().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var cs=new U,cu=new U,kl=new U,Gl=new U;class Da{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){cu.copy(e).add(t).multiplyScalar(0.5),kl.copy(t).sub(e).normalize(),Gl.copy(this.origin).sub(cu);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(kl),a=Gl.dot(this.direction),o=-Gl.dot(kl),l=Gl.lengthSq(),c=Math.abs(1-r*r),d,f,u,m;if(c>0)if(d=r*o-a,f=r*a-o,m=s*c,d>=0)if(f>=-m)if(f<=m){let x=1/c;d*=x,f*=x,u=d*(d+r*f+2*a)+f*(r*d+f+2*o)+l}else f=s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;else f=-s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;else if(f<=-m)d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-o),s),u=-d*d+f*(f+2*o)+l;else if(f<=m)d=0,f=Math.min(Math.max(-s,-o),s),u=f*(f+2*o)+l;else d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-o),s),u=-d*d+f*(f+2*o)+l;else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(cu).addScaledVector(kl,f);return u}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),i=cs.dot(cs)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d;else a=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,d=e.x-r.x,f=e.y-r.y,u=e.z-r.z,m=t.x-r.x,x=t.y-r.y,S=t.z-r.z,p=n.x-r.x,g=n.y-r.y,R=n.z-r.z,A=Math.abs(o),T=Math.abs(l),C=Math.abs(c),I,_,b,N,z,B,q,G,k,K,ne,V;if(A>=T&&A>=C)if(b=o,B=d,k=m,V=p,o>=0)I=l,_=c,N=f,z=u,q=x,G=S,K=g,ne=R;else I=c,_=l,N=u,z=f,q=S,G=x,K=R,ne=g;else if(T>=C)if(b=l,B=f,k=x,V=g,l>=0)I=c,_=o,N=u,z=d,q=S,G=m,K=R,ne=p;else I=o,_=c,N=d,z=u,q=m,G=S,K=p,ne=R;else if(b=c,B=u,k=S,V=R,c>=0)I=o,_=l,N=d,z=f,q=m,G=x,K=p,ne=g;else I=l,_=o,N=f,z=d,q=x,G=m,K=g,ne=p;if(b===0)return null;let ce=I/b,Q=_/b,oe=1/b,Ge=N-ce*B,Ie=z-Q*B,re=q-ce*k,ue=G-Q*k,He=K-ce*V,tt=ne-Q*V,je=He*ue-tt*re,De=Ge*tt-Ie*He,ke=re*Ie-ue*Ge;if(i){if(je<0||De<0||ke<0)return null}else if((je<0||De<0||ke<0)&&(je>0||De>0||ke>0))return null;let Le=je+De+ke;if(Le===0)return null;let lt=oe*(je*B+De*k+ke*V);if(Le>0?lt<0:lt>0)return null;return this.at(lt/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot extends vs{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var jf=new Gt,gr=new Da,Hl=new xs,ep=new U,Wl=new U,Vl=new U,Xl=new U,tp=new U,np=new U,ip=new U,ql=new fe,Yl=new fe,Zl=new fe,hu=new on,Jl=new on,sp=new U,$l=new U;class ze extends Un{constructor(e=new rn,t=new Ot){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Jl.setScalar(0);for(let l=0,c=r.length;l<c;l++){let d=o[l];if(d===0)continue;if(hu.fromBufferAttribute(r[l],t),a)Jl.addScaledVector(hu,d);else Jl.addScaledVector(hu.sub(n),d)}n.add(Jl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),gr.copy(e.ray).recast(e.near),Hl.containsPoint(gr.origin)===!1){if(gr.intersectSphere(Hl,ep)===null)return;if(gr.origin.distanceToSquared(ep)>(e.far-e.near)**2)return}if(jf.copy(s).invert(),gr.copy(e.ray).applyMatrix4(jf),n.boundingBox!==null){if(gr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,gr)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:f,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){let S=f[m],p=r[S.materialIndex],g=Math.max(S.start,u.start),R=Math.min(a.count,Math.min(S.start+S.count,u.start+u.count));for(let A=g,T=R;A<T;A+=3){let C=a.getX(A),I=a.getX(A+1),_=a.getX(A+2);if(i=Kl(this,p,e,n,l,c,d,C,I,_),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let S=m,p=x;S<p;S+=3){let g=a.getX(S),R=a.getX(S+1),A=a.getX(S+2);if(i=Kl(this,r,e,n,l,c,d,g,R,A),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){let S=f[m],p=r[S.materialIndex],g=Math.max(S.start,u.start),R=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let A=g,T=R;A<T;A+=3){let C=A,I=A+1,_=A+2;if(i=Kl(this,p,e,n,l,c,d,C,I,_),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let S=m,p=x;S<p;S+=3){let g=S,R=S+1,A=S+2;if(i=Kl(this,r,e,n,l,c,d,g,R,A),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function w0(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;$l.copy(o),$l.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo($l);if(c<n.near||c>n.far)return null;return{distance:c,point:$l.clone(),object:e}}function Kl(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Wl),e.getVertexAttribute("position",l,Vl),e.getVertexAttribute("position",c,Xl);let d=w0(e,t,n,i,Wl,Vl,Xl,sp);if(d){let f=new U;if(Ui.getBarycoord(sp,Wl,Vl,Xl,f),s)e.getVertexAttribute("uv",o,ql),e.getVertexAttribute("uv",l,Yl),e.getVertexAttribute("uv",c,Zl),d.uv=new fe().addScaledVector(ql,f.x).addScaledVector(Yl,f.y).addScaledVector(Zl,f.z);if(r)e.getVertexAttribute("uv1",o,ql),e.getVertexAttribute("uv1",l,Yl),e.getVertexAttribute("uv1",c,Zl),d.uv1=new fe().addScaledVector(ql,f.x).addScaledVector(Yl,f.y).addScaledVector(Zl,f.z);if(a){if(e.getVertexAttribute("normal",o,tp),e.getVertexAttribute("normal",l,np),e.getVertexAttribute("normal",c,ip),d.normal=new U().addScaledVector(tp,f.x).addScaledVector(np,f.y).addScaledVector(ip,f.z),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new U,materialIndex:0};Ui.getNormal(Wl,Vl,Xl,u.normal),d.face=u,d.barycoord=f}return d}class Pc extends wn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,d,f){super(null,r,a,o,l,c,i,s,d,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mc extends Oi{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var ya=new Gt,rp=new Gt,Ql=[],ap=new _s,T0=new Gt,yo=new ze,Mo=new xs;class Na extends ze{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T0)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new _s;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),ap.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new xs;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Mo.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),e.ray.intersectsSphere(Mo)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ya),rp.multiplyMatrices(n,ya),yo.matrixWorld=rp,yo.raycast(e,Ql);for(let r=0,a=Ql.length;r<a;r++){let o=Ql[r];o.instanceId=s,o.object=this,t.push(o)}Ql.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Pc(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var _r=new xs,A0=new fe(0.5,0.5),jl=new U;class xr{constructor(e=new Ni,t=new Ni,n=new Ni,i=new Ni,s=new Ni,r=new Ni){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],f=s[6],u=s[7],m=s[8],x=s[9],S=s[10],p=s[11],g=s[12],R=s[13],A=s[14],T=s[15];if(i[0].setComponents(l-r,u-c,p-m,T-g).normalize(),i[1].setComponents(l+r,u+c,p+m,T+g).normalize(),i[2].setComponents(l+a,u+d,p+x,T+R).normalize(),i[3].setComponents(l-a,u-d,p-x,T-R).normalize(),n)i[4].setComponents(o,f,S,A).normalize(),i[5].setComponents(l-o,u-f,p-S,T-A).normalize();else if(i[4].setComponents(l-o,u-f,p-S,T-A).normalize(),t===2000)i[5].setComponents(l+o,u+f,p+S,T+A).normalize();else if(t===2001)i[5].setComponents(o,f,S,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=A0.distanceTo(e.center);return _r.radius=0.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(jl.x=i.normal.x>0?e.max.x:e.min.x,jl.y=i.normal.y>0?e.max.y:e.min.y,jl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var op=new Gt;class Lc{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(op.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new xr;n[i].setFromProjectionMatrix(op,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new xr;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Lc().copy(this)}}class Ua extends vs{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var gc=new U,_c=new U,lp=new Gt,So=new Da,ec=new xs,uu=new U,cp=new U;class Sd extends Un{constructor(e=new rn,t=new Ua){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)gc.fromBufferAttribute(t,i-1),_c.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gc.distanceTo(_c);e.setAttribute("lineDistance",new at(n,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ec.copy(n.boundingSphere),ec.applyMatrix4(i),ec.radius+=s,e.ray.intersectsSphere(ec)===!1)return;lp.copy(i).invert(),So.copy(e.ray).applyMatrix4(lp);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let x=u,S=m-1;x<S;x+=l){let p=c.getX(x),g=c.getX(x+1),R=tc(this,e,So,o,p,g,x);if(R)t.push(R)}if(this.isLineLoop){let x=c.getX(m-1),S=c.getX(u),p=tc(this,e,So,o,x,S,m-1);if(p)t.push(p)}}else{let u=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let x=u,S=m-1;x<S;x+=l){let p=tc(this,e,So,o,x,x+1,x);if(p)t.push(p)}if(this.isLineLoop){let x=tc(this,e,So,o,m-1,u,m-1);if(x)t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function tc(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(gc.fromBufferAttribute(o,s),_c.fromBufferAttribute(o,r),n.distanceSqToSegment(gc,_c,uu,cp)>i)return;uu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(uu);if(c<t.near||c>t.far)return;return{distance:c,point:cp.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var hp=new U,up=new U;class Xo extends Sd{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)hp.fromBufferAttribute(t,i),up.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hp.distanceTo(up);e.setAttribute("lineDistance",new at(n,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bd extends vs{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var dp=new Gt,_u=new Da,nc=new xs,ic=new U;class ys extends Un{constructor(e=new rn,t=new bd){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(nc.copy(n.boundingSphere),nc.applyMatrix4(i),nc.radius+=s,e.ray.intersectsSphere(nc)===!1)return;dp.copy(i).invert(),_u.copy(e.ray).applyMatrix4(dp);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let m=f,x=u;m<x;m++){let S=l.getX(m);ic.fromBufferAttribute(d,S),fp(ic,S,o,i,e,t,this)}}else{let f=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let m=f,x=u;m<x;m++)ic.fromBufferAttribute(d,m),fp(ic,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fp(e,t,n,i,s,r,a){let o=_u.distanceSqToPoint(e);if(o<n){let l=new U;_u.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Dc extends wn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nc extends wn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ks extends wn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Uc extends ks{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Fc extends wn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Kn extends rn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(d,2));function m(x,S,p,g,R,A,T,C,I,_,b){let N=A/I,z=T/_,B=A/2,q=T/2,G=C/2,k=I+1,K=_+1,ne=0,V=0,ce=new U;for(let Q=0;Q<K;Q++){let oe=Q*z-q;for(let Ge=0;Ge<k;Ge++){let Ie=Ge*N-B;ce[x]=Ie*g,ce[S]=oe*R,ce[p]=G,l.push(ce.x,ce.y,ce.z),ce[x]=0,ce[S]=0,ce[p]=C>0?1:-1,c.push(ce.x,ce.y,ce.z),d.push(Ge/I),d.push(1-Q/_),ne+=1}}for(let Q=0;Q<_;Q++)for(let oe=0;oe<I;oe++){let Ge=f+oe+k*Q,Ie=f+oe+k*(Q+1),re=f+(oe+1)+k*(Q+1),ue=f+(oe+1)+k*Q;o.push(Ge,Ie,ue),o.push(Ie,re,ue),V+=6}a.addGroup(u,V,b),u+=V,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ki extends rn{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new U,c=new fe;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[f]/e+1)/2,c.y=(r[f+1]/e+1)/2,o.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ei extends rn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],f=[],u=[],m=0,x=[],S=n/2,p=0;if(g(),r===!1){if(e>0)R(!0);if(t>0)R(!1)}this.setIndex(c),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(u,2));function g(){let A=new U,T=new U,C=0,I=(t-e)/n;for(let _=0;_<=s;_++){let b=[],N=_/s,z=N*(t-e)+e;for(let B=0;B<=i;B++){let q=B/i,G=q*o+a,k=Math.sin(G),K=Math.cos(G);T.x=z*k,T.y=-N*n+S,T.z=z*K,d.push(T.x,T.y,T.z),A.set(k,I,K).normalize(),f.push(A.x,A.y,A.z),u.push(q,1-N),b.push(m++)}x.push(b)}for(let _=0;_<i;_++)for(let b=0;b<s;b++){let N=x[b][_],z=x[b+1][_],B=x[b+1][_+1],q=x[b][_+1];if(e>0||b!==0)c.push(N,z,q),C+=3;if(t>0||b!==s-1)c.push(z,B,q),C+=3}l.addGroup(p,C,0),p+=C}function R(A){let T=m,C=new fe,I=new U,_=0,b=A===!0?e:t,N=A===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,S*N,0),f.push(0,N,0),u.push(0.5,0.5),m++;let z=m;for(let B=0;B<=i;B++){let G=B/i*o+a,k=Math.cos(G),K=Math.sin(G);I.x=b*K,I.y=S*N,I.z=b*k,d.push(I.x,I.y,I.z),f.push(0,N,0),C.x=k*0.5+0.5,C.y=K*0.5*N+0.5,u.push(C.x,C.y),m++}for(let B=0;B<i;B++){let q=T+B,G=z+B;if(A===!0)c.push(G,G+1,q);else c.push(G+1,G,q);_+=3}l.addGroup(p,_,A===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qo extends Ei{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new qo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}var sc=new U,rc=new U,du=new U,ac=new Ui;class Oc extends rn{constructor(e=null,t=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(fc*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,l=[0,0,0],c=["a","b","c"],d=[,,,],f=new Map,u=[];for(let m=0;m<o;m+=3){if(r)l[0]=r.getX(m),l[1]=r.getX(m+1),l[2]=r.getX(m+2);else l[0]=m,l[1]=m+1,l[2]=m+2;let{a:x,b:S,c:p}=ac;if(x.fromBufferAttribute(a,l[0]),S.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),ac.getNormal(du),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,d[0]===d[1]||d[1]===d[2]||d[2]===d[0])continue;for(let g=0;g<3;g++){let R=(g+1)%3,A=d[g],T=d[R],C=ac[c[g]],I=ac[c[R]],_=`${A}_${T}`,b=`${T}_${A}`,N=f.get(b);if(N){if(du.dot(N.normal)<=s)u.push(C.x,C.y,C.z),u.push(I.x,I.y,I.z);f.set(b,null)}else if(!f.has(_))f.set(_,{index0:l[g],index1:l[R],normal:du.clone()})}}for(let m of f.values())if(m){let{index0:x,index1:S}=m;sc.fromBufferAttribute(a,x),rc.fromBufferAttribute(a,S),u.push(sc.x,sc.y,sc.z),u.push(rc.x,rc.y,rc.z)}this.setAttribute("position",new at(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class di{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,u=(r-c)/f;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new fe:new U);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],r=[],a=new U,o=new Gt;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new U)}s[0]=new U,r[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(d<=l)l=d,n.set(0,1,0);if(f<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ct(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,m))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Ct(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Yo extends di{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new fe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=o-this.aX,u=l-this.aY;o=f*c-u*d+this.aX,l=f*d+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wd extends Yo{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Td(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+f)+(l-o)/f;u*=d,m*=d,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var pp=new U,mp=new U,fu=new Td,pu=new Td,mu=new Td;class Ad extends di{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else mp.subVectors(i[0],i[1]).add(i[0]),l=mp;let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else pp.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=pp;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),S=Math.pow(f.distanceToSquared(c),u);if(x<0.0001)x=1;if(m<0.0001)m=x;if(S<0.0001)S=x;fu.initNonuniformCatmullRom(l.x,d.x,f.x,c.x,m,x,S),pu.initNonuniformCatmullRom(l.y,d.y,f.y,c.y,m,x,S),mu.initNonuniformCatmullRom(l.z,d.z,f.z,c.z,m,x,S)}else if(this.curveType==="catmullrom")fu.initCatmullRom(l.x,d.x,f.x,c.x,this.tension),pu.initCatmullRom(l.y,d.y,f.y,c.y,this.tension),mu.initCatmullRom(l.z,d.z,f.z,c.z,this.tension);return n.set(fu.calc(o),pu.calc(o),mu.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gp(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function E0(e,t){let n=1-e;return n*n*t}function R0(e,t){return 2*(1-e)*e*t}function C0(e,t){return e*e*t}function wo(e,t,n,i){return E0(e,t)+R0(e,n)+C0(e,i)}function I0(e,t){let n=1-e;return n*n*n*t}function P0(e,t){let n=1-e;return 3*n*n*e*t}function L0(e,t){return 3*(1-e)*e*e*t}function D0(e,t){return e*e*e*t}function To(e,t,n,i,s){return I0(e,t)+P0(e,n)+L0(e,i)+D0(e,s)}class Bc extends di{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(To(e,i.x,s.x,r.x,a.x),To(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ed extends di{constructor(e=new U,t=new U,n=new U,i=new U){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(To(e,i.x,s.x,r.x,a.x),To(e,i.y,s.y,r.y,a.y),To(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zc extends di{constructor(e=new fe,t=new fe){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rd extends di{constructor(e=new U,t=new U){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kc extends di{constructor(e=new fe,t=new fe,n=new fe){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(wo(e,i.x,s.x,r.x),wo(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cd extends di{constructor(e=new U,t=new U,n=new U){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(wo(e,i.x,s.x,r.x),wo(e,i.y,s.y,r.y),wo(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gc extends di{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(gp(a,o.x,l.x,c.x,d.x),gp(a,o.y,l.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}}var xu=Object.freeze({__proto__:null,ArcCurve:wd,CatmullRomCurve3:Ad,CubicBezierCurve:Bc,CubicBezierCurve3:Ed,EllipseCurve:Yo,LineCurve:zc,LineCurve3:Rd,QuadraticBezierCurve:kc,QuadraticBezierCurve3:Cd,SplineCurve:Gc});class Id extends di{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new xu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class xc extends Id{constructor(e){super();if(this.type="Path",this.currentPoint=new fe,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zc(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new kc(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Bc(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new Yo(e,t,n,i,s,r,a,o);if(this.curves.length>0){let d=l.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fa extends xc{constructor(e){super(e);this.uuid=Pa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new xc().fromJSON(i))}return this}}function N0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Im(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=z0(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let d=o,f=l;for(let u=n;u<s;u+=n){let m=e[u],x=e[u+1];if(m<o)o=m;if(x<l)l=x;if(m>d)d=m;if(x>f)f=x}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return Eo(r,a,n,o,l,c,0),a}function Im(e,t,n,i,s){let r;if(s===$0(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=_p(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=_p(a/i|0,e[a],e[a+1],r);if(r&&Aa(r,r.next))Co(r),r=r.next;return r}function vr(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Aa(n,n.next)||mn(n.prev,n,n.next)===0)){if(Co(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Eo(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)V0(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?F0(e,i,s,r):U0(e)){t.push(l.i,e.i,c.i),Co(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Eo(vr(e),t,n,i,s,r,1);else if(a===1)e=O0(vr(e),t),Eo(e,t,n,i,s,r,2);else if(a===2)B0(e,t,n,i,s,r);break}}}function U0(e){let t=e.prev,n=e,i=e.next;if(mn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,d=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),x=i.next;while(x!==t){if(x.x>=d&&x.x<=u&&x.y>=f&&x.y<=m&&bo(s,o,r,l,a,c,x.x,x.y)&&mn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function F0(e,t,n,i){let s=e.prev,r=e,a=e.next;if(mn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,f=r.y,u=a.y,m=Math.min(o,l,c),x=Math.min(d,f,u),S=Math.max(o,l,c),p=Math.max(d,f,u),g=vu(m,x,t,n,i),R=vu(S,p,t,n,i),{prevZ:A,nextZ:T}=e;while(A&&A.z>=g&&T&&T.z<=R){if(A.x>=m&&A.x<=S&&A.y>=x&&A.y<=p&&A!==s&&A!==a&&bo(o,d,l,f,c,u,A.x,A.y)&&mn(A.prev,A,A.next)>=0)return!1;if(A=A.prevZ,T.x>=m&&T.x<=S&&T.y>=x&&T.y<=p&&T!==s&&T!==a&&bo(o,d,l,f,c,u,T.x,T.y)&&mn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}while(A&&A.z>=g){if(A.x>=m&&A.x<=S&&A.y>=x&&A.y<=p&&A!==s&&A!==a&&bo(o,d,l,f,c,u,A.x,A.y)&&mn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}while(T&&T.z<=R){if(T.x>=m&&T.x<=S&&T.y>=x&&T.y<=p&&T!==s&&T!==a&&bo(o,d,l,f,c,u,T.x,T.y)&&mn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function O0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Aa(i,s)&&Lm(i,n,n.next,s)&&Ro(i,s)&&Ro(s,i))t.push(i.i,n.i,s.i),Co(n),Co(n.next),n=e=s;n=n.next}while(n!==e);return vr(n)}function B0(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Y0(a,o)){let l=Dm(a,o);a=vr(a,a.next),l=vr(l,l.next),Eo(a,t,n,i,s,r,0),Eo(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function z0(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Im(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(q0(c))}s.sort(k0);for(let r=0;r<s.length;r++)n=G0(s[r],n);return n}function k0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function G0(e,t){let n=H0(e,t);if(!n)return t;let i=Dm(n,e);return vr(i,i.next),vr(n,n.next)}function H0(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Aa(e,n))return n;do{if(Aa(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r){if(r=f,a=n.x<n.next.x?n:n.next,f===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Pm(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);if(Ro(n,e)&&(f<d||f===d&&(n.x>a.x||n.x===a.x&&W0(a,n))))a=n,d=f}n=n.next}while(n!==o);return a}function W0(e,t){return mn(e.prev,e,t.prev)<0&&mn(t.next,e,e.next)<0}function V0(e,t,n,i){let s=e;do{if(s.z===0)s.z=vu(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,X0(s)}function X0(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function vu(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function q0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Pm(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function bo(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Pm(e,t,n,i,s,r,a,o)}function Y0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Z0(e,t)&&(Ro(e,t)&&Ro(t,e)&&J0(e,t)&&(mn(e.prev,e,t.prev)||mn(e,t.prev,t))||Aa(e,t)&&mn(e.prev,e,e.next)>0&&mn(t.prev,t,t.next)>0)}function mn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Aa(e,t){return e.x===t.x&&e.y===t.y}function Lm(e,t,n,i){let s=lc(mn(e,t,n)),r=lc(mn(e,t,i)),a=lc(mn(n,i,e)),o=lc(mn(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&oc(e,n,t))return!0;if(r===0&&oc(e,i,t))return!0;if(a===0&&oc(n,e,i))return!0;if(o===0&&oc(n,t,i))return!0;return!1}function oc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function lc(e){return e>0?1:e<0?-1:0}function Z0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Lm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ro(e,t){return mn(e.prev,e,e.next)<0?mn(e,t,e.next)>=0&&mn(e,e.prev,t)>=0:mn(e,t,e.prev)<0||mn(e,e.next,t)<0}function J0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Dm(e,t){let n=yu(e.i,e.x,e.y),i=yu(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function _p(e,t,n,i){let s=yu(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Co(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function yu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $0(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Nm{static triangulate(e,t,n=2){return N0(e,t,n)}}class Fi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Fi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];xp(e),vp(n,e);let r=e.length;t.forEach(xp);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,vp(n,t[o]);let a=Nm.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function xp(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function vp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Er extends rn{constructor(e=new Fa([new fe(0.5,0.5),new fe(-0.5,0.5),new fe(-0.5,-0.5),new fe(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,m=t.bevelSize!==void 0?t.bevelSize:u-0.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:K0,R,A=!1,T,C,I,_;if(p){R=p.getSpacedPoints(c),A=!0,f=!1;let te=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(c,te),C=new U,I=new U,_=new U}if(!f)S=0,u=0,m=0,x=0;let b=a.extractPoints(l),{shape:N,holes:z}=b;if(!Fi.isClockWise(N))N=N.reverse();for(let te=0,P=z.length;te<P;te++){let le=z[te];if(Fi.isClockWise(le))z[te]=le.reverse()}function q(te){let ve=te[0];for(let Ne=1;Ne<=te.length;Ne++){let Ye=Ne%te.length,Qe=te[Ye],ct=Qe.x-ve.x,ft=Qe.y-ve.y,Bt=ct*ct+ft*ft,F=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(ve.x),Math.abs(ve.y)),fn=0.000000000000000000010000000000000001*F*F;if(Bt<=fn){te.splice(Ye,1),Ne--;continue}ve=Qe}}q(N),z.forEach(q);let G=z.length,k=N;for(let te=0;te<G;te++){let P=z[te];N=N.concat(P)}function K(te,P,le){if(!P)ut("ExtrudeGeometry: vec does not exist");return te.clone().addScaledVector(P,le)}let ne=N.length;function V(te,P,le){let ve,Ne,Ye,Qe=te.x-P.x,ct=te.y-P.y,ft=le.x-te.x,Bt=le.y-te.y,F=Qe*Qe+ct*ct,fn=Qe*Bt-ct*ft;if(Math.abs(fn)>Number.EPSILON){let _t=Math.sqrt(F),bt=Math.sqrt(ft*ft+Bt*Bt),we=P.x-ct/_t,Zt=P.y+Qe/_t,Ze=le.x-Bt/bt,We=le.y+ft/bt,Mt=((Ze-we)*Bt-(We-Zt)*ft)/(Qe*Bt-ct*ft);ve=we+Qe*Mt-te.x,Ne=Zt+ct*Mt-te.y;let E=ve*ve+Ne*Ne;if(E<=2)return new fe(ve,Ne);else Ye=Math.sqrt(E/2)}else{let _t=!1;if(Qe>Number.EPSILON){if(ft>Number.EPSILON)_t=!0}else if(Qe<-Number.EPSILON){if(ft<-Number.EPSILON)_t=!0}else if(Math.sign(ct)===Math.sign(Bt))_t=!0;if(_t)ve=-ct,Ne=Qe,Ye=Math.sqrt(F);else ve=Qe,Ne=ct,Ye=Math.sqrt(F/2)}return new fe(ve/Ye,Ne/Ye)}let ce=[];for(let te=0,P=k.length,le=P-1,ve=te+1;te<P;te++,le++,ve++){if(le===P)le=0;if(ve===P)ve=0;ce[te]=V(k[te],k[le],k[ve])}let Q=[],oe,Ge=ce.concat();for(let te=0,P=G;te<P;te++){let le=z[te];oe=[];for(let ve=0,Ne=le.length,Ye=Ne-1,Qe=ve+1;ve<Ne;ve++,Ye++,Qe++){if(Ye===Ne)Ye=0;if(Qe===Ne)Qe=0;oe[ve]=V(le[ve],le[Ye],le[Qe])}Q.push(oe),Ge=Ge.concat(oe)}let Ie;if(S===0)Ie=Fi.triangulateShape(k,z);else{let te=[],P=[];for(let le=0;le<S;le++){let ve=le/S,Ne=u*Math.cos(ve*Math.PI/2),Ye=m*Math.sin(ve*Math.PI/2)+x;for(let Qe=0,ct=k.length;Qe<ct;Qe++){let ft=K(k[Qe],ce[Qe],Ye);if(De(ft.x,ft.y,-Ne),ve===0)te.push(ft)}for(let Qe=0,ct=G;Qe<ct;Qe++){let ft=z[Qe];oe=Q[Qe];let Bt=[];for(let F=0,fn=ft.length;F<fn;F++){let _t=K(ft[F],oe[F],Ye);if(De(_t.x,_t.y,-Ne),ve===0)Bt.push(_t)}if(ve===0)P.push(Bt)}}Ie=Fi.triangulateShape(te,P)}let re=Ie.length,ue=m+x;for(let te=0;te<ne;te++){let P=f?K(N[te],Ge[te],ue):N[te];if(!A)De(P.x,P.y,0);else I.copy(T.normals[0]).multiplyScalar(P.x),C.copy(T.binormals[0]).multiplyScalar(P.y),_.copy(R[0]).add(I).add(C),De(_.x,_.y,_.z)}for(let te=1;te<=c;te++)for(let P=0;P<ne;P++){let le=f?K(N[P],Ge[P],ue):N[P];if(!A)De(le.x,le.y,d/c*te);else I.copy(T.normals[te]).multiplyScalar(le.x),C.copy(T.binormals[te]).multiplyScalar(le.y),_.copy(R[te]).add(I).add(C),De(_.x,_.y,_.z)}for(let te=S-1;te>=0;te--){let P=te/S,le=u*Math.cos(P*Math.PI/2),ve=m*Math.sin(P*Math.PI/2)+x;for(let Ne=0,Ye=k.length;Ne<Ye;Ne++){let Qe=K(k[Ne],ce[Ne],ve);De(Qe.x,Qe.y,d+le)}for(let Ne=0,Ye=z.length;Ne<Ye;Ne++){let Qe=z[Ne];oe=Q[Ne];for(let ct=0,ft=Qe.length;ct<ft;ct++){let Bt=K(Qe[ct],oe[ct],ve);if(!A)De(Bt.x,Bt.y,d+le);else De(Bt.x,Bt.y+R[c-1].y,R[c-1].x+le)}}}He(),tt();function He(){let te=i.length/3;if(f){let P=0,le=ne*P;for(let ve=0;ve<re;ve++){let Ne=Ie[ve];ke(Ne[2]+le,Ne[1]+le,Ne[0]+le)}P=c+S*2,le=ne*P;for(let ve=0;ve<re;ve++){let Ne=Ie[ve];ke(Ne[0]+le,Ne[1]+le,Ne[2]+le)}}else{for(let P=0;P<re;P++){let le=Ie[P];ke(le[2],le[1],le[0])}for(let P=0;P<re;P++){let le=Ie[P];ke(le[0]+ne*c,le[1]+ne*c,le[2]+ne*c)}}n.addGroup(te,i.length/3-te,0)}function tt(){let te=i.length/3,P=0;je(k,P),P+=k.length;for(let le=0,ve=z.length;le<ve;le++){let Ne=z[le];je(Ne,P),P+=Ne.length}n.addGroup(te,i.length/3-te,1)}function je(te,P){let le=te.length;while(--le>=0){let ve=le,Ne=le-1;if(Ne<0)Ne=te.length-1;for(let Ye=0,Qe=c+S*2;Ye<Qe;Ye++){let ct=ne*Ye,ft=ne*(Ye+1),Bt=P+ve+ct,F=P+Ne+ct,fn=P+Ne+ft,_t=P+ve+ft;Le(Bt,F,fn,_t)}}}function De(te,P,le){o.push(te),o.push(P),o.push(le)}function ke(te,P,le){lt(te),lt(P),lt(le);let ve=i.length/3,Ne=g.generateTopUV(n,i,ve-3,ve-2,ve-1);ot(Ne[0]),ot(Ne[1]),ot(Ne[2])}function Le(te,P,le,ve){lt(te),lt(P),lt(ve),lt(P),lt(le),lt(ve);let Ne=i.length/3,Ye=g.generateSideWallUV(n,i,Ne-6,Ne-3,Ne-2,Ne-1);ot(Ye[0]),ot(Ye[1]),ot(Ye[3]),ot(Ye[1]),ot(Ye[2]),ot(Ye[3])}function lt(te){i.push(o[te*3+0]),i.push(o[te*3+1]),i.push(o[te*3+2])}function ot(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Q0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new xu[i.type]().fromJSON(i);return new Er(n,e.options)}}var K0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new fe(r,a),new fe(o,l),new fe(c,d)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],d=t[i*3+1],f=t[i*3+2],u=t[s*3],m=t[s*3+1],x=t[s*3+2],S=t[r*3],p=t[r*3+1],g=t[r*3+2];if(Math.abs(o-d)<Math.abs(a-c))return[new fe(a,1-l),new fe(c,1-f),new fe(u,1-x),new fe(S,1-g)];else return[new fe(o,1-l),new fe(d,1-f),new fe(m,1-x),new fe(p,1-g)]}};function Q0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Zo extends rn{constructor(e=[new fe(0,-0.5),new fe(0.5,0),new fe(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,d=new U,f=new fe,u=new U,m=new U,x=new U,S=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:S=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,u.x=p*1,u.y=-S,u.z=p*0,x.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:S=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,u.x=p*1,u.y=-S,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),o.push(u.x,u.y,u.z),x.copy(m)}for(let g=0;g<=t;g++){let R=n+g*c*i,A=Math.sin(R),T=Math.cos(R);for(let C=0;C<=e.length-1;C++){d.x=e[C].x*A,d.y=e[C].y,d.z=e[C].x*T,r.push(d.x,d.y,d.z),f.x=g/t,f.y=C/(e.length-1),a.push(f.x,f.y);let I=o[3*C+0]*A,_=o[3*C+1],b=o[3*C+0]*T;l.push(I,_,b)}}for(let g=0;g<t;g++)for(let R=0;R<e.length-1;R++){let A=R+g*e.length,T=A,C=A+e.length,I=A+e.length+1,_=A+1;s.push(T,C,_),s.push(I,_,C)}this.setIndex(s),this.setAttribute("position",new at(r,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.points,e.segments,e.phiStart,e.phiLength)}}class tn extends rn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,d=e/a,f=t/o,u=[],m=[],x=[],S=[];for(let p=0;p<c;p++){let g=p*f-r;for(let R=0;R<l;R++){let A=R*d-s;m.push(A,-g,0),x.push(0,0,1),S.push(R/a),S.push(1-p/o)}}for(let p=0;p<o;p++)for(let g=0;g<a;g++){let R=g+l*p,A=g+l*(p+1),T=g+1+l*(p+1),C=g+1+l*p;u.push(R,A,C),u.push(A,T,C)}this.setIndex(u),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jo extends rn{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],d=e,f=(t-e)/i,u=new U,m=new fe;for(let x=0;x<=i;x++){for(let S=0;S<=n;S++){let p=s+S/n*r;u.x=d*Math.cos(p),u.y=d*Math.sin(p),o.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,c.push(m.x,m.y)}d+=f}for(let x=0;x<i;x++){let S=x*(n+1);for(let p=0;p<n;p++){let g=p+S,R=g,A=g+n+1,T=g+n+2,C=g+1;a.push(R,A,C),a.push(A,T,C)}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $o extends rn{constructor(e=new Fa([new fe(0,0.5),new fe(-0.5,-0.5),new fe(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,o,c),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new at(i,3)),this.setAttribute("normal",new at(s,3)),this.setAttribute("uv",new at(r,2));function l(c){let d=i.length/3,f=c.extractPoints(t),{shape:u,holes:m}=f;if(Fi.isClockWise(u)===!1)u=u.reverse();for(let S=0,p=m.length;S<p;S++){let g=m[S];if(Fi.isClockWise(g)===!0)m[S]=g.reverse()}let x=Fi.triangulateShape(u,m);for(let S=0,p=m.length;S<p;S++){let g=m[S];u=u.concat(g)}for(let S=0,p=u.length;S<p;S++){let g=u[S];i.push(g.x,g.y,0),s.push(0,0,1),r.push(g.x,g.y)}for(let S=0,p=x.length;S<p;S++){let g=x[S],R=g[0]+d,A=g[1]+d,T=g[2]+d;n.push(R,A,T),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return j0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new $o(n,e.curveSegments)}}function j0(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class Ko extends rn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],d=new U,f=new U,u=[],m=[],x=[],S=[];for(let p=0;p<=n;p++){let g=[],R=p/n,A=r+R*a,T=e*Math.cos(A),C=Math.sqrt(e*e-T*T),I=0;if(p===0&&r===0)I=0.5/t;else if(p===n&&o===Math.PI)I=-0.5/t;for(let _=0;_<=t;_++){let b=_/t,N=i+b*s;d.x=-C*Math.cos(N),d.y=T,d.z=C*Math.sin(N),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),S.push(b+I,1-R),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let R=c[p][g+1],A=c[p][g],T=c[p+1][g],C=c[p+1][g+1];if(p!==0||r>0)u.push(R,A,C);if(p!==n-1||o<Math.PI)u.push(A,T,C)}this.setIndex(u),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oa extends rn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],d=[],f=new U,u=new U,m=new U;for(let x=0;x<=n;x++){let S=r+x/n*a;for(let p=0;p<=i;p++){let g=p/i*s;u.x=(e+t*Math.cos(S))*Math.cos(g),u.y=(e+t*Math.cos(S))*Math.sin(g),u.z=t*Math.sin(S),l.push(u.x,u.y,u.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(u,f).normalize(),c.push(m.x,m.y,m.z),d.push(p/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let S=1;S<=i;S++){let p=(i+1)*x+S-1,g=(i+1)*(x-1)+S-1,R=(i+1)*(x-1)+S,A=(i+1)*x+S;o.push(p,g,A),o.push(g,R,A)}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Rr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(yp(s))if(s.isRenderTargetTexture)dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(yp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Gn(e){let t={};for(let n=0;n<e.length;n++){let i=Rr(e[n]);for(let s in i)t[s]=i[s]}return t}function yp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function e_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Pd(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Dt.workingColorSpace}var Ms={clone:Rr,merge:Gn},t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends vs{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=e_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(i.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new on().fromArray(i.value);break;case"m3":this.uniforms[n].value=new yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Qo extends Kt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hn extends vs{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cr extends Hn{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ld extends vs{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Dd extends vs{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ma(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function cc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ir{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Nd extends Ir{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),x=m*m,S=x*m,p=-f*S+2*f*x-f*m,g=(1+f)*S+(-1.5-2*f)*x+(-0.5+f)*m+1,R=(-1-u)*S+(1.5+u)*x+0.5*m,A=u*S-u*x;for(let T=0;T!==a;++T)s[T]=p*r[c+T]+g*r[l+T]+R*r[o+T]+A*r[d+T];return s}}class Ud extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),d=1-c;for(let f=0;f!==a;++f)s[f]=r[l+f]*d+r[o+f]*c;return s}}class Fd extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Od extends Ir{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let m=(n-t)/(i-t),x=1-m;for(let S=0;S!==a;++S)s[S]=r[l+S]*x+r[o+S]*m;return s}let f=a*2,u=e-1;for(let m=0;m!==a;++m){let x=r[l+m],S=r[o+m],p=u*f+m*2,g=d[p],R=d[p+1],A=e*f+m*2,T=c[A],C=c[A+1],I=s_(n,t,g,T,i);s[m]=Um(I,x,R,C,S)}return s}}function Um(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function i_(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function s_(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Um(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=i_(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class fi{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(cc(e.settings))n.settings={inTangents:Ma(e.settings.inTangents,Array),outTangents:Ma(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Od(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(cc(this.settings))Mp(this.settings.inTangents,e),Mp(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(cc(this.settings))Sp(this.settings.inTangents,e),Sp(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ut("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ut("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ut("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ut("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(i0(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){ut("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let d=a*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[f+m]||x!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let d=a*n,f=r*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,cc(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Mp(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Sp(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=2301;class Pr extends fi{constructor(e,t,n){super(e,t,n)}}Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=2300;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Bd extends fi{constructor(e,t,n,i){super(e,t,n,i)}}Bd.prototype.ValueTypeName="color";class zd extends fi{constructor(e,t,n,i){super(e,t,n,i)}}zd.prototype.ValueTypeName="number";class kd extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)gs.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Hc extends fi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new kd(this.times,this.values,this.getValueSize(),e)}}Hc.prototype.ValueTypeName="quaternion";Hc.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends fi{constructor(e,t,n){super(e,t,n)}}Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=2300;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;class Gd extends fi{constructor(e,t,n,i){super(e,t,n,i)}}Gd.prototype.ValueTypeName="vector";class Hd{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(c){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],m=l[d+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Fm=new Hd;class Wd{constructor(e){if(this.manager=e!==void 0?e:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Wd.DEFAULT_MATERIAL_NAME="__DEFAULT";class jo extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var gu=new Gt,bp=new U,wp=new U;class Wc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var hc=new U,uc=new gs,Di=new U;class Vc extends Un{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(hc,uc,Di),Di.x===1&&Di.y===1&&Di.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(hc,uc,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(hc,uc,Di),Di.x===1&&Di.y===1&&Di.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(hc,uc,Di.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Os=new U,Tp=new fe,Ap=new fe;class Xn extends Vc{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=pc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return pc*2*Math.atan(Math.tan(fc*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Tp,Ap),t.subVectors(Ap,Tp)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Om extends Wc{constructor(){super(new Xn(90,1,0.5,500));this.isPointLightShadow=!0}}class Dr extends jo{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Om}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Gs extends Vc{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Bm extends Wc{constructor(){super(new Gs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Xc extends jo{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new Bm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class qc extends jo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var Sa=-90,ba=1;class el extends Un{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xn(Sa,ba,e,t);i.layers=this.layers,this.add(i);let s=new Xn(Sa,ba,e,t);s.layers=this.layers,this.add(s);let r=new Xn(Sa,ba,e,t);r.layers=this.layers,this.add(r);let a=new Xn(Sa,ba,e,t);a.layers=this.layers,this.add(a);let o=new Xn(Sa,ba,e,t);o.layers=this.layers,this.add(o);let l=new Xn(Sa,ba,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(d,f,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Vd extends Xn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Yc{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=r_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function r_(){if(this._document.hidden===!1)this.reset()}var Xd="\\[\\]\\.:\\/",a_=new RegExp("["+Xd+"]","g"),qd="[^"+Xd+"]",o_="[^"+Xd.replace("\\.","")+"]",l_=/((?:WC+[\/:])*)/.source.replace("WC",qd),c_=/(WCOD+)?/.source.replace("WCOD",o_),h_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),u_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),d_=new RegExp("^"+l_+c_+h_+u_+"$"),f_=["material","materials","bones","map"],dc=["__proto__","constructor","prototype"];class zm{constructor(e,t,n){let i=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class jt{constructor(e,t,n){this.path=t,this.parsedPath=n||jt.parseTrackName(t),this.node=jt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new jt(e,t,n);else return new jt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(e){let t=d_.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(f_.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=jt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(dc.includes(n)||dc.includes(t.objectIndex)||dc.includes(i)||dc.includes(s)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}jt.Composite=zm;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aS=new Float32Array(1);var Ep=new Gt;class Zc{constructor(e,t,n=0,i=1/0){this.ray=new Da(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ep.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ep),this}intersectObject(e,t=!0,n=[]){return Mu(e,this,n,t),n.sort(Rp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Mu(e[i],this,n,t);return n.sort(Rp),n}}function Rp(e,t){return e.distance-t.distance}function Mu(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Mu(r[a],t,n,!0)}}class km{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Yd(e,t,n,i){let s=p_(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function p_(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)dt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function lg(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function m_(e){let t=new WeakMap;function n(l,c){let{array:d,usage:f}=l,u=d.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=e.HALF_FLOAT;else if(d instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=e.SHORT;else if(d instanceof Uint32Array)x=e.UNSIGNED_INT;else if(d instanceof Int32Array)x=e.INT;else if(d instanceof Int8Array)x=e.BYTE;else if(d instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){let{array:f,updateRanges:u}=c;if(e.bindBuffer(d,l),u.length===0)e.bufferSubData(d,0,f);else{u.sort(s);let m=0;for(let x=1;x<u.length;x++){let S=u[m],p=u[x];if(p.start<=S.start+S.count+1)S.count=Math.max(S.count,p.start+p.count-S.start);else++m,u[m]=p}u.length=m+1;for(let x=0,S=u.length;x<S;x++){let p=u[x];e.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var g_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,__=`#ifdef USE_ALPHAHASH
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
#endif`,x_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S_=`#ifdef USE_AOMAP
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
#endif`,b_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w_=`#ifdef USE_BATCHING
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
#endif`,T_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C_=`#ifdef USE_IRIDESCENCE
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
#endif`,I_=`#ifdef USE_BUMPMAP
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z_=`#define PI 3.141592653589793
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
} // validated`,k_=`vec3 transformedNormal = objectNormal;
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
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ox=`#ifdef USE_ANISOTROPY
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dx=`PhysicalMaterial material;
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
#endif`,fx=`uniform sampler2D dfgLUT;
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,bv=`#define DISTANCE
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
}`,wv=`#define DISTANCE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Pv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Uv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,Bv=`#define PHONG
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
}`,zv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
}`,Gv=`#define TOON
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
}`,Hv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,Yv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:g_,alphahash_pars_fragment:__,alphamap_fragment:x_,alphamap_pars_fragment:v_,alphatest_fragment:y_,alphatest_pars_fragment:M_,aomap_fragment:S_,aomap_pars_fragment:b_,batching_pars_vertex:w_,batching_vertex:T_,begin_vertex:A_,beginnormal_vertex:E_,bsdfs:R_,iridescence_fragment:C_,bumpmap_pars_fragment:I_,clipping_planes_fragment:P_,clipping_planes_pars_fragment:L_,clipping_planes_pars_vertex:D_,clipping_planes_vertex:N_,color_fragment:U_,color_pars_fragment:F_,color_pars_vertex:O_,color_vertex:B_,common:z_,defaultnormal_vertex:k_,displacementmap_pars_vertex:G_,displacementmap_vertex:H_,emissivemap_fragment:W_,emissivemap_pars_fragment:V_,colorspace_fragment:X_,colorspace_pars_fragment:q_,envmap_fragment:Y_,envmap_common_pars_fragment:Z_,envmap_pars_fragment:J_,envmap_pars_vertex:$_,envmap_physical_pars_fragment:ox,envmap_vertex:K_,fog_vertex:Q_,fog_pars_vertex:j_,fog_fragment:ex,fog_pars_fragment:tx,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ax,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:hx,lights_phong_pars_fragment:ux,lights_physical_fragment:dx,lights_physical_pars_fragment:fx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,lightprobes_pars_fragment:_x,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:Mx,map_fragment:Sx,map_pars_fragment:bx,map_particle_fragment:wx,map_particle_pars_fragment:Tx,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Ex,morphinstance_vertex:Rx,morphcolor_vertex:Cx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Px,morphtarget_vertex:Lx,normal_fragment_begin:Dx,normal_fragment_maps:Nx,normal_pars_fragment:Ux,normal_pars_vertex:Fx,normal_vertex:Ox,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:kx,clearcoat_pars_fragment:Gx,iridescence_pars_fragment:Hx,opaque_fragment:Wx,packing:Vx,premultiplied_alpha_fragment:Xx,project_vertex:qx,dithering_fragment:Yx,dithering_pars_fragment:Zx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Kx,shadowmap_pars_vertex:Qx,shadowmap_vertex:jx,shadowmask_pars_fragment:ev,skinbase_vertex:tv,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:av,tonemapping_fragment:ov,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:dv,uv_vertex:fv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:_v,backgroundCube_frag:xv,cube_vert:vv,cube_frag:yv,depth_vert:Mv,depth_frag:Sv,distance_vert:bv,distance_frag:wv,equirect_vert:Tv,equirect_frag:Av,linedashed_vert:Ev,linedashed_frag:Rv,meshbasic_vert:Cv,meshbasic_frag:Iv,meshlambert_vert:Pv,meshlambert_frag:Lv,meshmatcap_vert:Dv,meshmatcap_frag:Nv,meshnormal_vert:Uv,meshnormal_frag:Fv,meshphong_vert:Ov,meshphong_frag:Bv,meshphysical_vert:zv,meshphysical_frag:kv,meshtoon_vert:Gv,meshtoon_frag:Hv,points_vert:Wv,points_frag:Vv,shadow_vert:Xv,shadow_frag:qv,sprite_vert:Yv,sprite_frag:Zv};class Qc extends Mn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Dc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Kn(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:ds});s.uniforms.tEquirect.value=t;let r=new ze(i,s),a=t.minFilter;if(t.minFilter===Ia)t.minFilter=$n;return new el(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Kd{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new el(1,10,null),this._boxMesh=new ze(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Mr||e.mapping===Bs){if(this._cubemapMaterial===null)this._cubemapMaterial=Hm(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Gm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Hm(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Gm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Kc(e,t,n){return new Qc(e,{minFilter:Ia,generateMipmaps:t,type:In,colorSpace:hd,depthBuffer:n})}function za(e,t,n){return new Kt({name:e,uniforms:t,vertexShader:It.cube_vert,fragmentShader:n,side:kn,blending:ds,depthTest:!1,depthWrite:!1})}function Gm(e){return za(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hm(e){return za(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jv=256,Wm=256,$v=512;class cg{constructor(e){this._cubeMapGenerator=new Kd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Ec(6/s),16),Jv),a=Math.min(2*r,Wm),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Kc(r,!1,!1),n.texture.minFilter=$n;let d=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Kv();let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Mr||e.mapping===Bs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ec(i),Wm),$v);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Kc(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Kv(){return za("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new fe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Hi={basic:{uniforms:Gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Gn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Gn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new it(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Gn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Gn([Be.points,Be.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Gn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Gn([Be.common,Be.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Gn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Gn([Be.sprite,Be.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:Gn([Be.common,Be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:Gn([Be.lights,Be.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Hi.physical={uniforms:Gn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var Jc={r:0,b:0,g:0},Qv=new Gt,hg=new yt;hg.set(-1,0,0,0,1,0,0,0,1);function jv(e,t,n,i,s,r){let a=new it(0),o=s===!0?0:1,l,c,d=null,f=0,u=null,m=new WeakMap,x=null;function S(C){let I=C.isScene===!0?C.background:null;if(I&&I.isTexture){let _=I.mapping;if((_===Mr||_===Bs||_===Bo||_===zo)&&C.backgroundBlurriness>0&&I.isPMREMTexture===!1)I=p(C);else I=t.get(I)}return I}function p(C){let I=C.background,_=m.get(C);if(_===void 0)_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(C,_);let b=C.backgroundBlurriness;if(_.texture!==I||_.version!==I.pmremVersion||_.blurriness!==b){let N=I.image;if(!(N&&(I.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;if(x===null)x=new cg(e);if(_.renderTarget=x.fromTexture(I,b,_.renderTarget),_.texture!==I){if(_.texture!==null)_.texture.removeEventListener("dispose",_.onTextureDispose);I.addEventListener("dispose",_.onTextureDispose),_.texture=I}_.version=I.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(C){let I=!1,_=S(C);if(_===null)A(a,o);else if(_&&_.isColor)A(_,1),I=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||I)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function R(C,I){let _=S(I);if(_&&_.isCubeTexture){if(c===void 0)c=new ze(new Kn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Rr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(I.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(hg);if(c.material.toneMapped=Dt.getTransfer(_.colorSpace)!==en,d!==_||f!==_.version||u!==e.toneMapping)c.material.needsUpdate=!0,d=_,f=_.version,u=e.toneMapping;c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)}else if(_&&_.isTexture){if(l===void 0)l=new ze(new tn(2,2),new Kt({name:"BackgroundMaterial",uniforms:Rr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ra,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(_.colorSpace)!==en,_.matrixAutoUpdate===!0)_.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(_.matrix),d!==_||f!==_.version||u!==e.toneMapping)l.material.needsUpdate=!0,d=_,f=_.version,u=e.toneMapping;l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)}}function A(C,I){C.getRGB(Jc,Pd(e)),n.buffers.color.setClear(Jc.r,Jc.g,Jc.b,I,r)}function T(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(C,I=1){a.set(C),o=I,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:g,addToRenderList:R,dispose:T}}function ey(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(B,q,G,k,K){let ne=!1,V=f(B,k,G,q);if(r!==V)r=V,c(r.object);if(ne=m(B,k,G,K),ne)x(B,k,G,K);if(K!==null)t.update(K,e.ELEMENT_ARRAY_BUFFER);if(ne||a){if(a=!1,T(B,q,G,k),K!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer)}}function l(){return e.createVertexArray()}function c(B){return e.bindVertexArray(B)}function d(B){return e.deleteVertexArray(B)}function f(B,q,G,k){let K=k.wireframe===!0,ne=i[q.id];if(ne===void 0)ne={},i[q.id]=ne;let V=B.isInstancedMesh===!0?B.id:0,ce=ne[V];if(ce===void 0)ce={},ne[V]=ce;let Q=ce[G.id];if(Q===void 0)Q={},ce[G.id]=Q;let oe=Q[K];if(oe===void 0)oe=u(l()),Q[K]=oe;return oe}function u(B){let q=[],G=[],k=[];for(let K=0;K<n;K++)q[K]=0,G[K]=0,k[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:G,attributeDivisors:k,object:B,attributes:{},index:null}}function m(B,q,G,k){let K=r.attributes,ne=q.attributes,V=0,ce=G.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let Ge=K[Q],Ie=ne[Q];if(Ie===void 0){if(Q==="instanceMatrix"&&B.instanceMatrix)Ie=B.instanceMatrix;if(Q==="instanceColor"&&B.instanceColor)Ie=B.instanceColor}if(Ge===void 0)return!0;if(Ge.attribute!==Ie)return!0;if(Ie&&Ge.data!==Ie.data)return!0;V++}if(r.attributesNum!==V)return!0;if(r.index!==k)return!0;return!1}function x(B,q,G,k){let K={},ne=q.attributes,V=0,ce=G.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let Ge=ne[Q];if(Ge===void 0){if(Q==="instanceMatrix"&&B.instanceMatrix)Ge=B.instanceMatrix;if(Q==="instanceColor"&&B.instanceColor)Ge=B.instanceColor}let Ie={};if(Ie.attribute=Ge,Ge&&Ge.data)Ie.data=Ge.data;K[Q]=Ie,V++}r.attributes=K,r.attributesNum=V,r.index=k}function S(){let B=r.newAttributes;for(let q=0,G=B.length;q<G;q++)B[q]=0}function p(B){g(B,0)}function g(B,q){let G=r.newAttributes,k=r.enabledAttributes,K=r.attributeDivisors;if(G[B]=1,k[B]===0)e.enableVertexAttribArray(B),k[B]=1;if(K[B]!==q)e.vertexAttribDivisor(B,q),K[B]=q}function R(){let B=r.newAttributes,q=r.enabledAttributes;for(let G=0,k=q.length;G<k;G++)if(q[G]!==B[G])e.disableVertexAttribArray(G),q[G]=0}function A(B,q,G,k,K,ne,V){if(V===!0)e.vertexAttribIPointer(B,q,G,K,ne);else e.vertexAttribPointer(B,q,G,k,K,ne)}function T(B,q,G,k){S();let K=k.attributes,ne=G.getAttributes(),V=q.defaultAttributeValues;for(let ce in ne){let Q=ne[ce];if(Q.location>=0){let oe=K[ce];if(oe===void 0){if(ce==="instanceMatrix"&&B.instanceMatrix)oe=B.instanceMatrix;if(ce==="instanceColor"&&B.instanceColor)oe=B.instanceColor}if(oe!==void 0){let Ge=oe.normalized,Ie=oe.itemSize,re=t.get(oe);if(re===void 0)continue;let{buffer:ue,type:He,bytesPerElement:tt}=re,je=He===e.INT||He===e.UNSIGNED_INT||oe.gpuType===Eu;if(oe.isInterleavedBufferAttribute){let De=oe.data,ke=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Le=oe.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)g(Q.location+lt,De.meshPerAttribute);if(B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=De.meshPerAttribute*De.count}else for(let lt=0;lt<Q.locationSize;lt++)p(Q.location+lt);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let lt=0;lt<Q.locationSize;lt++)A(Q.location+lt,Ie/Q.locationSize,He,Ge,ke*tt,(Le+Ie/Q.locationSize*lt)*tt,je)}else{if(oe.isInstancedBufferAttribute){for(let De=0;De<Q.locationSize;De++)g(Q.location+De,oe.meshPerAttribute);if(B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=oe.meshPerAttribute*oe.count}else for(let De=0;De<Q.locationSize;De++)p(Q.location+De);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let De=0;De<Q.locationSize;De++)A(Q.location+De,Ie/Q.locationSize,He,Ge,Ie*tt,Ie/Q.locationSize*De*tt,je)}}else if(V!==void 0){let Ge=V[ce];if(Ge!==void 0)switch(Ge.length){case 2:e.vertexAttrib2fv(Q.location,Ge);break;case 3:e.vertexAttrib3fv(Q.location,Ge);break;case 4:e.vertexAttrib4fv(Q.location,Ge);break;default:e.vertexAttrib1fv(Q.location,Ge)}}}}R()}function C(){N();for(let B in i){let q=i[B];for(let G in q){let k=q[G];for(let K in k){let ne=k[K];for(let V in ne)d(ne[V].object),delete ne[V];delete k[K]}}delete i[B]}}function I(B){if(i[B.id]===void 0)return;let q=i[B.id];for(let G in q){let k=q[G];for(let K in k){let ne=k[K];for(let V in ne)d(ne[V].object),delete ne[V];delete k[K]}}delete i[B.id]}function _(B){for(let q in i){let G=i[q];for(let k in G){let K=G[k];if(K[B.id]===void 0)continue;let ne=K[B.id];for(let V in ne)d(ne[V].object),delete ne[V];delete K[B.id]}}}function b(B){for(let q in i){let G=i[q],k=B.isInstancedMesh===!0?B.id:0,K=G[k];if(K===void 0)continue;for(let ne in K){let V=K[ne];for(let ce in V)d(V[ce].object),delete V[ce];delete K[ne]}if(delete G[k],Object.keys(G).length===0)delete i[q]}}function N(){if(z(),a=!0,r===s)return;r=s,c(r.object)}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:z,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:p,disableUnusedAttributes:R}}function ty(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,d){if(d===0)return;e.drawArraysInstanced(i,l,c,d),n.update(c,i,d)}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let m=0;m<d;m++)u+=c[m];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ny(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){if(_!==fs&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(_){let b=_===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(_!==Ai&&_!==zi&&!b&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}if(_==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);if(d!==c)dt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),I=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:T,maxSamples:C,samples:I}}function iy(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Ni,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=d(f,u,0)},this.setState=function(f,u,m){let{clippingPlanes:x,clipIntersection:S,clipShadows:p}=f,g=e.get(f);if(!s||x===null||x.length===0||r&&!p)if(r)d(null);else c();else{let R=r?0:i,A=R*4,T=g.clippingState||null;l.value=T,T=d(x,u,A,m);for(let C=0;C!==A;++C)T[C]=n[C];g.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(f,u,m,x){let S=f!==null?f.length:0,p=null;if(S!==0){if(p=l.value,x!==!0||p===null){let g=m+S*4,R=u.matrixWorldInverse;if(o.getNormalMatrix(R),p===null||p.length<g)p=new Float32Array(g);for(let A=0,T=m;A!==S;++A,T+=4)a.copy(f[A]).applyMatrix4(R,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var Vm=256,sy=3,ry=20,ug=256,dg=16,ay=3,oy=new U,ly=new it;class Ba{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=oy}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:d,autoClearColor:f,autoClearDepth:u,autoClearStencil:m}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(ly);let S=new el(n,i,c);if(S.position.copy(a),S.update(o,e),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=u,o.autoClearStencil=m,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vm,Ec(e))}_fromTexture(e,t){if(e.mapping===Mr||e.mapping===Bs)this._setSize(e.image.length===0?Vm:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kc(e,!1,!1),n=Math.log2(e)-sy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Kc(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=cy(),this._integrationMaterial=hy();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/dg);for(let r=0;r<=n;r++){let a=Ba.lodToRoughness(r,n);if(r>n-ay)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(ug*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=uy();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function cy(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function hy(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dg}},`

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
	`)}function uy(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ry}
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
	`)}function dy(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,m=!1){if(u===null||u===void 0)return null;if(m)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Bo||m===zo)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new Qc(x.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===Bo||m===zo,S=m===Mr||m===Bs;if(x||S){let p=n.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g){if(i===null)i=new Ba(e);return p=x?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let R=u.image;if(x&&R&&R.height>0||S&&R&&l(R)){if(i===null)i=new Ba(e);return p=x?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",d),p.texture}else return null}}}return u}function o(u,m){if(m===Bo)u.mapping=Mr;else if(m===zo)u.mapping=Bs;return u}function l(u){let m=0,x=6;for(let S=0;S<x;S++)if(u[S]!==void 0)m++;return m===x}function c(u){let m=u.target;m.removeEventListener("dispose",c);let x=t.get(m);if(x!==void 0)t.delete(m),x.dispose()}function d(u){let m=u.target;m.removeEventListener("dispose",d);let x=n.get(m);if(x!==void 0)n.delete(m),x.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function fy(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ui("WebGLRenderer: "+i+" extension not supported.");return s}}}function py(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);if(S)t.remove(S),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++,S}function d(x){let S=x.attributes;for(let p in S)t.update(S[p],e.ARRAY_BUFFER)}function f(x){let S=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let R=S!==null?S.count:p.count-1,T=new(p.count>=65535?Ic:Cc)(Math.ceil(R/3)*6,1),C=T.array;if(S!==null){let _=S.array;g=S.version;for(let b=0,N=0;b<R;b+=3){let z=_[b+0],B=_[b+1],q=_[b+2];C[N++]=z,C[N++]=B,C[N++]=B,C[N++]=q,C[N++]=q,C[N++]=z}}else{g=p.version;for(let _=0,b=0;_<R;_+=3){let N=_+0,z=_+1,B=_+2;C[b++]=N,C[b++]=z,C[b++]=z,C[b++]=B,C[b++]=B,C[b++]=N}}T.version=g;let I=r.get(x);if(I)t.remove(I);r.set(x,T)}function u(x){let S=r.get(x);if(S){let p=x.index;if(p!==null){if(S.version<p.version)f(x)}}else f(x);return r.get(x)}function m(){for(let x in s){let S=s[x].deref();if(S!==void 0)l(S)}}return{get:c,update:d,getWireframeAttribute:u,dispose:m}}function my(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){e.drawElements(i,u,r,f*a),n.update(u,i,1)}function c(f,u,m){if(m===0)return;e.drawElementsInstanced(i,u,r,f*a,m),n.update(u,i,m)}function d(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let S=0;for(let p=0;p<m;p++)S+=u[p];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function gy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function _y(e,t,n){let i=new WeakMap,s=new on;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==f){let N=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",N)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],A=0;if(m===!0)A=1;if(x===!0)A=2;if(S===!0)A=3;let T=o.attributes.position.count*A,C=1;if(T>t.maxTextureSize)C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let I=new Float32Array(T*C*4*f),_=new Rc(I,T,C,f);_.type=zi,_.needsUpdate=!0;let b=A*4;for(let z=0;z<f;z++){let B=p[z],q=g[z],G=R[z],k=T*C*4*z;for(let K=0;K<B.count;K++){let ne=K*b;if(m===!0)s.fromBufferAttribute(B,K),I[k+ne+0]=s.x,I[k+ne+1]=s.y,I[k+ne+2]=s.z,I[k+ne+3]=0;if(x===!0)s.fromBufferAttribute(q,K),I[k+ne+4]=s.x,I[k+ne+5]=s.y,I[k+ne+6]=s.z,I[k+ne+7]=0;if(S===!0)s.fromBufferAttribute(G,K),I[k+ne+8]=s.x,I[k+ne+9]=s.y,I[k+ne+10]=s.z,I[k+ne+11]=G.itemSize===4?s.w:1}}u={count:f,texture:_,size:new fe(T,C)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function xy(e,t,n,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==d)t.update(u),r.set(u,d);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==d){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,d)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==d)m.update(),r.set(m,d)}return u}function o(){r=new WeakMap}function l(c){let d=c.target;if(d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null)n.remove(d.instanceColor)}return{update:a,dispose:o}}var vy={[Lo]:"LINEAR_TONE_MAPPING",[Do]:"REINHARD_TONE_MAPPING",[No]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[Oo]:"AGX_TONE_MAPPING",[yr]:"NEUTRAL_TONE_MAPPING",[Fo]:"CUSTOM_TONE_MAPPING"};function yy(e,t,n,i,s,r){let a=new Mn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new rn;d.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new at([0,2,0,0,2,0],2));let f=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ze(d,f),m=new Gs(-1,1,1,-1,0,1),x=null,S=null,p=!1,g,R=null,A=[],T=!1,C=performance.now();this.setSize=function(I,_){if(a.setSize(I,_),o!==null)o.setSize(I,_);if(l!==null)l.setSize(I,_);for(let b=0;b<A.length;b++){let N=A[b];if(N.setSize)N.setSize(I,_)}},this.setEffects=function(I){A=I,T=A.length>0&&A[0].isRenderPass===!0;let{width:_,height:b}=a;if(A.length>0&&o===null)o=new Mn(_,b,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(_,b,{type:In,depthBuffer:!1,stencilBuffer:!1});let N=s===!0&&A.some((z)=>z.needsDepthTexture===!0);if(N!==(a.depthTexture!==null)){if(N===!0&&c===null){if(c=new ks(_,b),r===!0)c.format=ps,c.type=Sr}a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N}for(let z=0;z<A.length;z++){let B=A[z];if(B.setSize)B.setSize(_,b);if(N&&B.needsDepthTexture===!0&&B.setDepthTexture)B.setDepthTexture(c)}},this.begin=function(I,_){if(p)return!1;if(I.toneMapping===Bi&&A.length===0)return!1;if(R=_,_!==null){let{width:b,height:N}=_;if(a.width!==b||a.height!==N)this.setSize(b,N)}if(T===!1)I.setRenderTarget(a);return g=I.toneMapping,I.toneMapping=Bi,!0},this.hasRenderPass=function(){return T},this.end=function(I){I.toneMapping=g,p=!0;let _=performance.now(),b=(_-C)/1000;C=_;let N=a,z=o;for(let B=0;B<A.length;B++){let q=A[B];if(q.enabled===!1)continue;if(q.render(I,z,N,b),q.needsSwap!==!1)N=z,z=z===o?l:o}if(x!==I.outputColorSpace||S!==I.toneMapping){if(x=I.outputColorSpace,S=I.toneMapping,f.defines={},Dt.getTransfer(x)===en)f.defines.SRGB_TRANSFER="";let B=vy[S];if(B)f.defines[B]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,I.setRenderTarget(R),I.render(u,m),R=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();d.dispose(),f.dispose()}}var fg=new wn,pg=new ks(1,1),mg=new Uc(1),gg=new Rc,_g=new Md,xg=new Dc,Xm=[],qm=[],Ym=new Float32Array(16),Zm=new Float32Array(9),Jm=new Float32Array(4);function ka(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Xm[s];if(r===void 0)r=new Float32Array(s),Xm[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Tn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function An(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function jc(e,t){let n=qm[t];if(n===void 0)n=new Int32Array(t),qm[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function My(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Sy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Tn(n,t))return;e.uniform2fv(this.addr,t),An(n,t)}}function by(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Tn(n,t))return;e.uniform3fv(this.addr,t),An(n,t)}}function wy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Tn(n,t))return;e.uniform4fv(this.addr,t),An(n,t)}}function Ty(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Tn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),An(n,t)}else{if(Tn(n,i))return;Jm.set(i),e.uniformMatrix2fv(this.addr,!1,Jm),An(n,i)}}function Ay(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Tn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),An(n,t)}else{if(Tn(n,i))return;Zm.set(i),e.uniformMatrix3fv(this.addr,!1,Zm),An(n,i)}}function Ey(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Tn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),An(n,t)}else{if(Tn(n,i))return;Ym.set(i),e.uniformMatrix4fv(this.addr,!1,Ym),An(n,i)}}function Ry(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Cy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Tn(n,t))return;e.uniform2iv(this.addr,t),An(n,t)}}function Iy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Tn(n,t))return;e.uniform3iv(this.addr,t),An(n,t)}}function Py(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Tn(n,t))return;e.uniform4iv(this.addr,t),An(n,t)}}function Ly(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Dy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Tn(n,t))return;e.uniform2uiv(this.addr,t),An(n,t)}}function Ny(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Tn(n,t))return;e.uniform3uiv(this.addr,t),An(n,t)}}function Uy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Tn(n,t))return;e.uniform4uiv(this.addr,t),An(n,t)}}function eh(e){if(e.version===0)e.compareFunction=pd,e.needsUpdate=!0;return e}function Fy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=eh(pg);else r=fg;n.setTexture2D(t||r,s)}function Oy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||_g,s)}function By(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=eh(mg);else r=xg;n.setTextureCube(t||r,s)}function zy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||gg,s)}function ky(e){switch(e){case 5126:return My;case 35664:return Sy;case 35665:return by;case 35666:return wy;case 35674:return Ty;case 35675:return Ay;case 35676:return Ey;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Iy;case 35669:case 35673:return Py;case 5125:return Ly;case 36294:return Dy;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}function Gy(e,t){e.uniform1fv(this.addr,t)}function Hy(e,t){let n=ka(t,this.size,2);e.uniform2fv(this.addr,n)}function Wy(e,t){let n=ka(t,this.size,3);e.uniform3fv(this.addr,n)}function Vy(e,t){let n=ka(t,this.size,4);e.uniform4fv(this.addr,n)}function Xy(e,t){let n=ka(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function qy(e,t){let n=ka(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Yy(e,t){let n=ka(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Zy(e,t){e.uniform1iv(this.addr,t)}function Jy(e,t){e.uniform2iv(this.addr,t)}function $y(e,t){e.uniform3iv(this.addr,t)}function Ky(e,t){e.uniform4iv(this.addr,t)}function Qy(e,t){e.uniform1uiv(this.addr,t)}function jy(e,t){e.uniform2uiv(this.addr,t)}function eM(e,t){e.uniform3uiv(this.addr,t)}function tM(e,t){e.uniform4uiv(this.addr,t)}function nM(e,t,n){let i=this.cache,s=t.length,r=jc(n,s);if(!Tn(i,r))e.uniform1iv(this.addr,r),An(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=eh(pg);else a=fg;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function iM(e,t,n){let i=this.cache,s=t.length,r=jc(n,s);if(!Tn(i,r))e.uniform1iv(this.addr,r),An(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||_g,r[a])}function sM(e,t,n){let i=this.cache,s=t.length,r=jc(n,s);if(!Tn(i,r))e.uniform1iv(this.addr,r),An(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=eh(mg);else a=xg;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function rM(e,t,n){let i=this.cache,s=t.length,r=jc(n,s);if(!Tn(i,r))e.uniform1iv(this.addr,r),An(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||gg,r[a])}function aM(e){switch(e){case 5126:return Gy;case 35664:return Hy;case 35665:return Wy;case 35666:return Vy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Zy;case 35667:case 35671:return Jy;case 35668:case 35672:return $y;case 35669:case 35673:return Ky;case 5125:return Qy;case 36294:return jy;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}class vg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ky(t.type)}}class yg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aM(t.type)}}class Mg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Zd=/(\w+)(\])?(\[|\.)?/g;function $m(e,t){e.seq.push(t),e.map[t.id]=t}function oM(e,t,n){let i=e.name,s=i.length;Zd.lastIndex=0;while(!0){let r=Zd.exec(i),a=Zd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){$m(n,c===void 0?new vg(o,e,t):new yg(o,e,t));break}else{let f=n.map[o];if(f===void 0)f=new Mg(o),$m(n,f);n=f}}}class il{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);oM(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Km(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var lM=37297,cM=0;function hM(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Qm=new yt;function uM(e){Dt._getMatrix(Qm,Dt.workingColorSpace,e);let t=`mat3( ${Qm.elements.map((n)=>n.toFixed(4))} )`;switch(Dt.getTransfer(e)){case ud:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function jm(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+hM(e.getShaderSource(t),o)}else return r}function dM(e,t){let n=uM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fM={[Lo]:"Linear",[Do]:"Reinhard",[No]:"Cineon",[Uo]:"ACESFilmic",[Oo]:"AgX",[yr]:"Neutral",[Fo]:"Custom"};function pM(e,t){let n=fM[t];if(n===void 0)return dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var $c=new U;function mM(){Dt.getLuminanceCoefficients($c);let e=$c.x.toFixed(4),t=$c.y.toFixed(4),n=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function gM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function _M(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function xM(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function nl(e){return e!==""}function eg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $d(e){return e.replace(vM,yM)}function yM(e,t){let n=It[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $d(n)}var MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ng(e){return e.replace(MM,SM)}function SM(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ig(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var bM={[Io]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function wM(e){return bM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[Bs]:"ENVMAP_MODE_REFRACTION"};function AM(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return TM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var EM={[am]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function RM(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return EM[e.combine]||"ENVMAP_BLENDING_NONE"}function CM(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=wM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=AM(n),f=RM(n),u=gM(n),m=_M(r),x=s.createProgram(),S,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(nl).join(`
`),S.length>0)S+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(nl).join(`
`),p.length>0)p+=`
`}else S=[ig(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),p=[ig(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Bi?"#define TONE_MAPPING":"",n.toneMapping!==Bi?It.tonemapping_pars_fragment:"",n.toneMapping!==Bi?pM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,dM("linearToOutputTexel",n.outputColorSpace),mM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(nl).join(`
`);if(a=$d(a),a=eg(a,n),a=tg(a,n),o=$d(o),o=eg(o,n),o=tg(o,n),a=ng(a),o=ng(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",n.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let R=g+S+a,A=g+p+o,T=Km(s,s.VERTEX_SHADER,R),C=Km(s,s.FRAGMENT_SHADER,A);if(s.attachShader(x,T),s.attachShader(x,C),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function I(z){if(e.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(C)||"",k=B.trim(),K=q.trim(),ne=G.trim(),V=!0,ce=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,T,C);else{let Q=jm(s,T,"vertex"),oe=jm(s,C,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+k+`
`+Q+`
`+oe)}else if(k!=="")dt("WebGLProgram: Program Info Log:",k);else if(K===""||ne==="")ce=!1;if(ce)z.diagnostics={runnable:V,programLog:k,vertexShader:{log:K,prefix:S},fragmentShader:{log:ne,prefix:p}}}s.deleteShader(T),s.deleteShader(C),_=new il(s,x),b=xM(s,x)}let _;this.getUniforms=function(){if(_===void 0)I(this);return _};let b;this.getAttributes=function(){if(b===void 0)I(this);return b};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(N===!1)N=s.getProgramParameter(x,lM);return N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=C,this}var IM=0;class Sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new bg(e),t.set(e,n);return n}}class bg{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}}function PM(e){return e===wr||e===Tc||e===Ac}function LM(e,t,n,i,s,r){let a=new Wo,o=new Sg,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){if(l.add(_),_===0)return"uv";return`uv${_}`}function x(_,b,N,z,B,q){let G=z.fog,k=B.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?z.environment:null,ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||K,ne),ce=u[_.type],Q=i.precision;if(_.precision!==null){if(Q=i.getMaxPrecision(_.precision),Q!==_.precision)dt("WebGLProgram.getParameters:",_.precision,"not supported, using",Q,"instead.")}let oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ge=oe!==void 0?oe.length:0,Ie=0;if(k.morphAttributes.position!==void 0)Ie=1;if(k.morphAttributes.normal!==void 0)Ie=2;if(k.morphAttributes.color!==void 0)Ie=3;let re,ue,He,tt;if(ce){let Ue=Hi[ce];re=Ue.vertexShader,ue=Ue.fragmentShader}else{re=_.vertexShader,ue=_.fragmentShader;let Ue=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,Ue,wt),He=Ue.id,tt=wt.id}let je=e.getRenderTarget(),De=e.state.buffers.depth.getReversed(),ke=B.isInstancedMesh===!0,Le=B.isBatchedMesh===!0,lt=!!_.map,ot=!!_.matcap,te=!!V,P=te&&V.isPMREMTexture===!0,le=!!_.aoMap,ve=!!_.lightMap,Ne=!!_.bumpMap&&_.wireframe===!1,Ye=!!_.normalMap,Qe=!!_.displacementMap,ct=!!_.emissiveMap,ft=!!_.metalnessMap,Bt=!!_.roughnessMap,F=_.anisotropy>0,fn=_.clearcoat>0,_t=_.diffuseRoughness>0,bt=_.dispersion>0,we=_.retroreflectivity>0,Zt=_.iridescence>0,Ze=_.sheen>0,We=_.transmission>0,Mt=F&&!!_.anisotropyMap,E=fn&&!!_.clearcoatMap,y=fn&&!!_.clearcoatNormalMap,H=fn&&!!_.clearcoatRoughnessMap,de=_t&&!!_.diffuseRoughnessMap,ae=Zt&&!!_.iridescenceMap,be=Zt&&!!_.iridescenceThicknessMap,Te=Ze&&!!_.sheenColorMap,J=Ze&&!!_.sheenRoughnessMap,ie=!!_.specularMap,Se=!!_.specularColorMap,st=!!_.specularIntensityMap,D=We&&!!_.transmissionMap,ee=We&&!!_.thicknessMap,he=!!_.gradientMap,pe=!!_.alphaMap,ye=_.alphaTest>0,Oe=!!_.alphaHash,Ae=!!_.extensions,ge=Bi;if(_.toneMapped){if(je===null||je.isXRRenderTarget===!0)ge=e.toneMapping}let vt=P?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Je={shaderID:ce,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:ue,defines:_.defines,customVertexShaderID:He,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Q,batching:Le,batchingColor:Le&&B._colorsTexture!==null,instancing:ke,instancingColor:ke&&B.instanceColor!==null,instancingMorph:ke&&B.morphTexture!==null,outputColorSpace:je===null?e.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:lt,matcap:ot,envMap:te,envMapMode:te&&V.mapping,envMapPMREM:P,envMapMaxLod:P?vt.length-1:null,envMapSize:P?vt[0].width:null,aoMap:le,lightMap:ve,bumpMap:Ne,normalMap:Ye,displacementMap:Qe,emissiveMap:ct,normalMapObjectSpace:Ye&&_.normalMapType===vm,normalMapTangentSpace:Ye&&_.normalMapType===cd,packedNormalMap:Ye&&_.normalMapType===cd&&PM(_.normalMap.format),metalnessMap:ft,roughnessMap:Bt,anisotropy:F,anisotropyMap:Mt,clearcoat:fn,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:_t,diffuseRoughnessMap:de,dispersion:bt,retroreflection:we,iridescence:Zt,iridescenceMap:ae,iridescenceThicknessMap:be,sheen:Ze,sheenColorMap:Te,sheenRoughnessMap:J,specularMap:ie,specularColorMap:Se,specularIntensityMap:st,transmission:We,transmissionMap:D,thicknessMap:ee,gradientMap:he,opaque:_.transparent===!1&&_.blending===Po&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:ye,alphaHash:Oe,combine:_.combine,mapUv:lt&&m(_.map.channel),aoMapUv:le&&m(_.aoMap.channel),lightMapUv:ve&&m(_.lightMap.channel),bumpMapUv:Ne&&m(_.bumpMap.channel),normalMapUv:Ye&&m(_.normalMap.channel),displacementMapUv:Qe&&m(_.displacementMap.channel),emissiveMapUv:ct&&m(_.emissiveMap.channel),metalnessMapUv:ft&&m(_.metalnessMap.channel),roughnessMapUv:Bt&&m(_.roughnessMap.channel),anisotropyMapUv:Mt&&m(_.anisotropyMap.channel),clearcoatMapUv:E&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(_.sheenRoughnessMap.channel),specularMapUv:ie&&m(_.specularMap.channel),specularColorMapUv:Se&&m(_.specularColorMap.channel),specularIntensityMapUv:st&&m(_.specularIntensityMap.channel),transmissionMapUv:D&&m(_.transmissionMap.channel),thicknessMapUv:ee&&m(_.thicknessMap.channel),alphaMapUv:pe&&m(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ye||F),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(lt||pe),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&Ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:De,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ge,morphTextureStride:Ie,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter((Ue)=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:ge,decodeVideoTexture:lt&&_.map.isVideoTexture===!0&&Dt.getTransfer(_.map.colorSpace)===en,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(_.emissiveMap.colorSpace)===en,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qn,flipSided:_.side===kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function S(_){let b=[];if(_.shaderID)b.push(_.shaderID);else b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let N in _.defines)b.push(N),b.push(_.defines[N]);if(_.isRawShaderMaterial===!1)p(b,_),g(b,_);return b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(_.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);_.push(a.mask)}function R(_){let b=u[_.type],N;if(b){let z=Hi[b];N=Ms.clone(z.uniforms)}else N=_.uniforms;return N}function A(_,b){let N=d.get(b);if(N!==void 0)++N.usedTimes;else N=new CM(e,b,_,s),c.push(N),d.set(b,N);return N}function T(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function I(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:R,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:I}}function DM(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function NM(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function sg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function rg(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let m=0;if(u.isInstancedMesh)m+=2;if(u.isSkinnedMesh)m+=1;return m}function o(u,m,x,S,p,g){let R=e[t];if(R===void 0)R={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:g},e[t]=R;else R.id=u.id,R.object=u,R.geometry=m,R.material=x,R.materialVariant=a(u),R.groupOrder=S,R.renderOrder=u.renderOrder,R.z=p,R.group=g;return t++,R}function l(u,m,x,S,p,g,R){if(R.reversedDepth===!0)p=-p;let A=o(u,m,x,S,p,g);if(x.transmission>0)i.push(A);else if(x.transparent===!0)s.push(A);else n.push(A)}function c(u,m,x,S,p,g){let R=o(u,m,x,S,p,g);if(x.transmission>0)i.unshift(R);else if(x.transparent===!0)s.unshift(R);else n.unshift(R)}function d(u,m){if(n.length>1)n.sort(u||NM);if(i.length>1)i.sort(m||sg);if(s.length>1)s.sort(m||sg)}function f(){for(let u=t,m=e.length;u<m;u++){let x=e[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function UM(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new rg,e.set(i,[a]);else if(s>=r.length)a=new rg,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function FM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new it};break;case"SpotLight":n={position:new U,direction:new U,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new it,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new it,groundColor:new it};break;case"RectAreaLight":n={color:new it,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function OM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var BM=0;function zM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function kM(e){let t=new FM,n=OM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Gt,a=new Gt;function o(c){let d=0,f=0,u=0,m=0,x=0,S=0,p=0,g=0,R=0,A=0,T=0,C=0,I=0,_=0,b=0,N=0;c.sort(zM);for(let B=0,q=c.length;B<q;B++){let G=c[B],{color:k,intensity:K,distance:ne}=G,V=null;if(G.shadow&&G.shadow.map)if(G.shadow.map.texture.format===wr)V=G.shadow.map.texture;else V=G.shadow.map.depthTexture||G.shadow.map.texture;if(G.isAmbientLight)d+=k.r*K,f+=k.g*K,u+=k.b*K;else if(G.isSunLight){let ce=t.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Q=G.shadow,oe=n.get(G);oe.shadowIntensity=Q.intensity,oe.shadowBias=Q.bias,oe.shadowNormalBias=Q.normalBias,oe.shadowRadius=Q.radius,oe.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[x]=oe,i.sunShadowMap[x]=V;let Ge=Q.getViewportCount();for(let Ie=0;Ie<Ge;Ie++)i.sunShadowMatrix[S+Ie]=Q.getMatrix(Ie),i.sunShadowCascade[S+Ie]=Q._cascadeData[Ie];S+=Ge,x++}i.sun[m]=ce,m++}else if(G.isDirectionalLight){let ce=t.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Q=G.shadow,oe=n.get(G);oe.shadowIntensity=Q.intensity,oe.shadowBias=Q.bias,oe.shadowNormalBias=Q.normalBias,oe.shadowRadius=Q.radius,oe.shadowMapSize=Q.mapSize,i.directionalShadow[p]=oe,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=G.shadow.matrix,C++}i.directional[p]=ce,p++}else if(G.isSpotLight){let ce=t.get(G);ce.position.setFromMatrixPosition(G.matrixWorld),ce.color.copy(k).multiplyScalar(K),ce.distance=ne,ce.coneCos=Math.cos(G.angle),ce.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ce.decay=G.decay,i.spot[R]=ce;let Q=G.shadow;if(G.map){if(i.spotLightMap[b]=G.map,b++,Q.updateMatrices(G),G.castShadow)N++}if(i.spotLightMatrix[R]=Q.matrix,G.castShadow){let oe=n.get(G);oe.shadowIntensity=Q.intensity,oe.shadowBias=Q.bias,oe.shadowNormalBias=Q.normalBias,oe.shadowRadius=Q.radius,oe.shadowMapSize=Q.mapSize,i.spotShadow[R]=oe,i.spotShadowMap[R]=V,_++}R++}else if(G.isRectAreaLight){let ce=t.get(G);ce.color.copy(k).multiplyScalar(K),ce.halfWidth.set(G.width*0.5,0,0),ce.halfHeight.set(0,G.height*0.5,0),i.rectArea[A]=ce,A++}else if(G.isPointLight){let ce=t.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),ce.distance=G.distance,ce.decay=G.decay,G.castShadow){let Q=G.shadow,oe=n.get(G);oe.shadowIntensity=Q.intensity,oe.shadowBias=Q.bias,oe.shadowNormalBias=Q.normalBias,oe.shadowRadius=Q.radius,oe.shadowMapSize=Q.mapSize,oe.shadowCameraNear=Q.camera.near,oe.shadowCameraFar=Q.camera.far,i.pointShadow[g]=oe,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=G.shadow.matrix,I++}i.point[g]=ce,g++}else if(G.isHemisphereLight){let ce=t.get(G);ce.skyColor.copy(G.color).multiplyScalar(K),ce.groundColor.copy(G.groundColor).multiplyScalar(K),i.hemi[T]=ce,T++}}if(A>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2;else i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;let z=i.hash;if(z.sunLength!==m||z.directionalLength!==p||z.pointLength!==g||z.spotLength!==R||z.rectAreaLength!==A||z.hemiLength!==T||z.numSunShadows!==x||z.numDirectionalShadows!==C||z.numPointShadows!==I||z.numSpotShadows!==_||z.numSpotMaps!==b)i.sun.length=m,i.directional.length=p,i.spot.length=R,i.rectArea.length=A,i.point.length=g,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,z.sunLength=m,z.directionalLength=p,z.pointLength=g,z.spotLength=R,z.rectAreaLength=A,z.hemiLength=T,z.numSunShadows=x,z.numDirectionalShadows=C,z.numPointShadows=I,z.numSpotShadows=_,z.numSpotMaps=b,i.version=BM++}function l(c,d){let f=0,u=0,m=0,x=0,S=0,p=0,g=d.matrixWorldInverse;for(let R=0,A=c.length;R<A;R++){let T=c[R];if(T.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),f++}else if(T.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(T.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),x++}else if(T.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(T.width*0.5,0,0),C.halfHeight.set(0,T.height*0.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),m++}else if(T.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function ag(e){let t=new kM(e),n=[],i=[],s=[];function r(f){d.camera=f,n.length=0,i.length=0,s.length=0}function a(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(n,f)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function GM(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new ag(e),t.set(s,[o]);else if(r>=a.length)o=new ag(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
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
}`,VM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],XM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],og=new Gt,tl=new U,Jd=new U;function qM(e,t,n){let i=new xr,s=new fe,r=new fe,a=new on,o=new Ld,l=new Dd,c={},d=n.maxTextureSize,f={[Ra]:kn,[kn]:Ra,[qn]:qn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:HM,fragmentShader:WM}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new rn;x.setAttribute("position",new Oi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new ze(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let g=this.type;this.render=function(I,_,b){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(I.length===0)return;if(this.type===Lp)dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Io;let N=e.getRenderTarget(),z=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),q=e.state;if(q.setBlending(ds),q.buffers.depth.getReversed()===!0)q.buffers.color.setClear(0,0,0,0);else q.buffers.color.setClear(1,1,1,1);q.buffers.depth.setTest(!0),q.setScissorTest(!1);let G=g!==this.type;if(G)_.traverse(function(k){if(k.material)if(Array.isArray(k.material))k.material.forEach((K)=>K.needsUpdate=!0);else k.material.needsUpdate=!0});for(let k=0,K=I.length;k<K;k++){let ne=I[k],V=ne.shadow;if(V===void 0){dt("WebGLShadowMap:",ne,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ce=V.getFrameExtents();if(s.multiply(ce),r.copy(V.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/ce.x),s.x=r.x*ce.x,V.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/ce.y),s.y=r.y*ce.y,V.mapSize.y=r.y}let Q=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||G===!0){if(V.map!==null){if(V.map.depthTexture!==null)V.map.depthTexture.dispose(),V.map.depthTexture=null;V.map.dispose()}if(this.type===Ea){if(ne.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Mn(s.x,s.y,{format:wr,type:In,minFilter:$n,magFilter:$n,generateMipmaps:!1}),V.map.texture.name=ne.name+".shadowMap",V.map.depthTexture=new ks(s.x,s.y,zi),V.map.depthTexture.name=ne.name+".shadowMapDepth",V.map.depthTexture.format=br,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ri,V.map.depthTexture.magFilter=ri}else{if(ne.isPointLight)V.map=new Qc(s.x),V.map.depthTexture=new Uc(s.x,zs);else V.map=new Mn(s.x,s.y),V.map.depthTexture=new ks(s.x,s.y,zs);if(V.map.depthTexture.name=ne.name+".shadowMap",V.map.depthTexture.format=br,this.type===Io)V.map.depthTexture.compareFunction=Q?fd:dd,V.map.depthTexture.minFilter=$n,V.map.depthTexture.magFilter=$n;else V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ri,V.map.depthTexture.magFilter=ri}V.camera.updateProjectionMatrix()}if(V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y))V.map.setSize(s.x,s.y);let oe=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();if(ne.isPointLight!==!0)V.updateMatrices(ne,b);let Ge=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Ie=0;Ie<oe;Ie++){let re=V.getCamera(Ie);if(ne.isPointLight){let{camera:ue,matrix:He}=V,tt=ne.distance||ue.far;if(tt!==ue.far)ue.far=tt,ue.updateProjectionMatrix();tl.setFromMatrixPosition(ne.matrixWorld),ue.position.copy(tl),Jd.copy(ue.position),Jd.add(VM[Ie]),ue.up.copy(XM[Ie]),ue.lookAt(Jd),ue.updateMatrixWorld(),He.makeTranslation(-tl.x,-tl.y,-tl.z),og.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),V._frustum.setFromProjectionMatrix(og,ue.coordinateSystem,ue.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ie),e.clear();else{if(Ie===0)e.setRenderTarget(V.map),e.clear();let ue=V.getViewport(Ie);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),q.viewport(a)}i=V.getFrustum(Ie),T(_,b,re,ne,Ge,this.type)}if(V.isPointLightShadow!==!0&&this.type===Ea)R(V,b);V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,e.setRenderTarget(N,z,B)};function R(I,_){let b=t.update(S);if(u.defines.VSM_SAMPLES!==I.blurSamples)u.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new Mn(s.x,s.y,{format:wr,type:In});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);u.uniforms.shadow_pass.value=I.map.depthTexture,u.uniforms.resolution.value.set(I.map.width,I.map.height),u.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(_,null,b,u,S,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(_,null,b,m,S,null)}function A(I,_,b,N){let z=null,B=b.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(B!==void 0)z=B;else if(z=b.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let q=z.uuid,G=_.uuid,k=c[q];if(k===void 0)k={},c[q]=k;let K=k[G];if(K===void 0)K=z.clone(),k[G]=K,_.addEventListener("dispose",C);z=K}if(z.visible=_.visible,z.wireframe=_.wireframe,N===Ea)z.side=_.shadowSide!==null?_.shadowSide:_.side;else z.side=_.shadowSide!==null?_.shadowSide:f[_.side];if(z.alphaMap=_.alphaMap,z.alphaTest=_.alphaToCoverage===!0?0.5:_.alphaTest,z.map=_.map,z.clipShadows=_.clipShadows,z.clippingPlanes=_.clippingPlanes,z.clipIntersection=_.clipIntersection,z.displacementMap=_.displacementMap,z.displacementScale=_.displacementScale,z.displacementBias=_.displacementBias,z.wireframeLinewidth=_.wireframeLinewidth,z.linewidth=_.linewidth,b.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let q=e.properties.get(z);q.light=b}return z}function T(I,_,b,N,z,B){if(I.visible===!1)return;if(I.layers.test(z)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&B===Ea)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,I.matrixWorld);let k=t.update(I),K=I.material;if(Array.isArray(K)){let ne=k.groups;for(let V=0,ce=ne.length;V<ce;V++){let Q=ne[V],oe=K[Q.materialIndex];if(oe&&oe.visible){let Ge=A(I,oe,N,B);I.onBeforeShadow(e,I,_,b,k,Ge,Q),e.renderBufferDirect(b,null,k,Ge,I,Q),I.onAfterShadow(e,I,_,b,k,Ge,Q)}}}else if(K.visible){let ne=A(I,K,N,B);I.onBeforeShadow(e,I,_,b,k,ne,null),e.renderBufferDirect(b,null,k,ne,I,null),I.onAfterShadow(e,I,_,b,k,ne,null)}}}let G=I.children;for(let k=0,K=G.length;k<K;k++)T(G[k],_,b,N,z,B)}function C(I){I.target.removeEventListener("dispose",C);for(let b in c){let N=c[b],z=I.target.uuid;if(z in N)N[z].dispose(),delete N[z]}}}function YM(e,t){function n(){let D=!1,ee=new on,he=null,pe=new on(0,0,0,0);return{setMask:function(ye){if(he!==ye&&!D)e.colorMask(ye,ye,ye,ye),he=ye},setLocked:function(ye){D=ye},setClear:function(ye,Oe,Ae,ge,vt){if(vt===!0)ye*=ge,Oe*=ge,Ae*=ge;if(ee.set(ye,Oe,Ae,ge),pe.equals(ee)===!1)e.clearColor(ye,Oe,Ae,ge),pe.copy(ee)},reset:function(){D=!1,he=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,he=null,pe=null,ye=null;return{setReversed:function(Oe){if(ee!==Oe){let Ae=t.get("EXT_clip_control");if(Oe)Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT);else Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT);ee=Oe;let ge=ye;ye=null,this.setClear(ge)}},getReversed:function(){return ee},setTest:function(Oe){if(Oe)De(e.DEPTH_TEST);else ke(e.DEPTH_TEST)},setMask:function(Oe){if(he!==Oe&&!D)e.depthMask(Oe),he=Oe},setFunc:function(Oe){if(ee)Oe=Rm[Oe];if(pe!==Oe){switch(Oe){case jp:e.depthFunc(e.NEVER);break;case em:e.depthFunc(e.ALWAYS);break;case tm:e.depthFunc(e.LESS);break;case Tu:e.depthFunc(e.LEQUAL);break;case nm:e.depthFunc(e.EQUAL);break;case im:e.depthFunc(e.GEQUAL);break;case sm:e.depthFunc(e.GREATER);break;case rm:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=Oe}},setLocked:function(Oe){D=Oe},setClear:function(Oe){if(ye!==Oe){if(ye=Oe,ee)Oe=1-Oe;e.clearDepth(Oe)}},reset:function(){D=!1,he=null,pe=null,ye=null,ee=!1}}}function s(){let D=!1,ee=null,he=null,pe=null,ye=null,Oe=null,Ae=null,ge=null,vt=null;return{setTest:function(Je){if(!D)if(Je)De(e.STENCIL_TEST);else ke(e.STENCIL_TEST)},setMask:function(Je){if(ee!==Je&&!D)e.stencilMask(Je),ee=Je},setFunc:function(Je,Ue,wt){if(he!==Je||pe!==Ue||ye!==wt)e.stencilFunc(Je,Ue,wt),he=Je,pe=Ue,ye=wt},setOp:function(Je,Ue,wt){if(Oe!==Je||Ae!==Ue||ge!==wt)e.stencilOp(Je,Ue,wt),Oe=Je,Ae=Ue,ge=wt},setLocked:function(Je){D=Je},setClear:function(Je){if(vt!==Je)e.clearStencil(Je),vt=Je},reset:function(){D=!1,ee=null,he=null,pe=null,ye=null,Oe=null,Ae=null,ge=null,vt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,d={},f={},u={},m=new WeakMap,x=[],S=null,p=!1,g=null,R=null,A=null,T=null,C=null,I=null,_=null,b=new it(0,0,0),N=0,z=!1,B=null,q=null,G=null,k=null,K=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ce=0,Q=e.getParameter(e.VERSION);if(Q.indexOf("WebGL")!==-1)ce=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=ce>=1;else if(Q.indexOf("OpenGL ES")!==-1)ce=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=ce>=2;let oe=null,Ge={},Ie=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ue=new on().fromArray(Ie),He=new on().fromArray(re);function tt(D,ee,he,pe){let ye=new Uint8Array(4),Oe=e.createTexture();e.bindTexture(D,Oe),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<he;Ae++)if(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texImage3D(ee,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,ye);else e.texImage2D(ee+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ye);return Oe}let je={};je[e.TEXTURE_2D]=tt(e.TEXTURE_2D,e.TEXTURE_2D,1),je[e.TEXTURE_CUBE_MAP]=tt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[e.TEXTURE_2D_ARRAY]=tt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),je[e.TEXTURE_3D]=tt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(e.DEPTH_TEST),a.setFunc(Tu),Ye(!1),Qe(Su),De(e.CULL_FACE),ve(ds);function De(D){if(d[D]!==!0)e.enable(D),d[D]=!0}function ke(D){if(d[D]!==!1)e.disable(D),d[D]=!1}function Le(D,ee){if(D===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===ee&&u[e.READ_FRAMEBUFFER]===ee)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ee),u[e.DRAW_FRAMEBUFFER]=ee,u[e.READ_FRAMEBUFFER]=ee,!0}if(u[D]===ee)return!1;return e.bindFramebuffer(D,ee),u[D]=ee,!0}function lt(D){if(D===e.FRAMEBUFFER)D=e.DRAW_FRAMEBUFFER;return u[D]||null}function ot(D,ee){let he=x,pe=!1;if(D){if(he=m.get(ee),he===void 0)he=[],m.set(ee,he);let ye=D.textures;if(he.length!==ye.length||he[0]!==e.COLOR_ATTACHMENT0){for(let Oe=0,Ae=ye.length;Oe<Ae;Oe++)he[Oe]=e.COLOR_ATTACHMENT0+Oe;he.length=ye.length,pe=!0}}else if(he[0]!==e.BACK)he[0]=e.BACK,pe=!0;if(pe)e.drawBuffers(he)}function te(D){if(S!==D)return e.useProgram(D),S=D,!0;return!1}let P={[Ca]:e.FUNC_ADD,[Np]:e.FUNC_SUBTRACT,[Up]:e.FUNC_REVERSE_SUBTRACT};P[Fp]=e.MIN,P[Op]=e.MAX;let le={[Bp]:e.ZERO,[zp]:e.ONE,[kp]:e.SRC_COLOR,[Hp]:e.SRC_ALPHA,[Zp]:e.SRC_ALPHA_SATURATE,[qp]:e.DST_COLOR,[Vp]:e.DST_ALPHA,[Gp]:e.ONE_MINUS_SRC_COLOR,[Wp]:e.ONE_MINUS_SRC_ALPHA,[Yp]:e.ONE_MINUS_DST_COLOR,[Xp]:e.ONE_MINUS_DST_ALPHA,[Jp]:e.CONSTANT_COLOR,[$p]:e.ONE_MINUS_CONSTANT_COLOR,[Kp]:e.CONSTANT_ALPHA,[Qp]:e.ONE_MINUS_CONSTANT_ALPHA};function ve(D,ee,he,pe,ye,Oe,Ae,ge,vt,Je){if(D===ds){if(p===!0)ke(e.BLEND),p=!1;return}if(p===!1)De(e.BLEND),p=!0;if(D!==Dp){if(D!==g||Je!==z){if(R!==Ca||C!==Ca)e.blendEquation(e.FUNC_ADD),R=Ca,C=Ca;if(Je)switch(D){case Po:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yt:e.blendFunc(e.ONE,e.ONE);break;case bu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case wu:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ut("WebGLState: Invalid blending: ",D);break}else switch(D){case Po:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case bu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",D);break}A=null,T=null,I=null,_=null,b.set(0,0,0),N=0,g=D,z=Je}return}if(ye=ye||ee,Oe=Oe||he,Ae=Ae||pe,ee!==R||ye!==C)e.blendEquationSeparate(P[ee],P[ye]),R=ee,C=ye;if(he!==A||pe!==T||Oe!==I||Ae!==_)e.blendFuncSeparate(le[he],le[pe],le[Oe],le[Ae]),A=he,T=pe,I=Oe,_=Ae;if(ge.equals(b)===!1||vt!==N)e.blendColor(ge.r,ge.g,ge.b,vt),b.copy(ge),N=vt;g=D,z=!1}function Ne(D,ee){D.side===qn?ke(e.CULL_FACE):De(e.CULL_FACE);let he=D.side===kn;if(ee)he=!he;Ye(he),D.blending===Po&&D.transparent===!1?ve(ds):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;if(o.setTest(pe),pe)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?De(e.SAMPLE_ALPHA_TO_COVERAGE):ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(D){if(B!==D){if(D)e.frontFace(e.CW);else e.frontFace(e.CCW);B=D}}function Qe(D){if(D!==Ip){if(De(e.CULL_FACE),D!==q)if(D===Su)e.cullFace(e.BACK);else if(D===Pp)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ke(e.CULL_FACE);q=D}function ct(D){if(D!==G){if(V)e.lineWidth(D);G=D}}function ft(D,ee,he){if(D){if(De(e.POLYGON_OFFSET_FILL),k!==ee||K!==he){if(k=ee,K=he,a.getReversed())ee=-ee,he=-he;e.polygonOffset(ee,he)}}else ke(e.POLYGON_OFFSET_FILL)}function Bt(D){if(D)De(e.SCISSOR_TEST);else ke(e.SCISSOR_TEST)}function F(D){if(D===void 0)D=e.TEXTURE0+ne-1;if(oe!==D)e.activeTexture(D),oe=D}function fn(D,ee,he){if(he===void 0)if(oe===null)he=e.TEXTURE0+ne-1;else he=oe;let pe=Ge[he];if(pe===void 0)pe={type:void 0,texture:void 0},Ge[he]=pe;if(pe.type!==D||pe.texture!==ee){if(oe!==he)e.activeTexture(he),oe=he;e.bindTexture(D,ee||je[D]),pe.type=D,pe.texture=ee}}function _t(){let D=Ge[oe];if(D!==void 0&&D.type!==void 0)e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function bt(){try{e.compressedTexImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function Zt(){try{e.texSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function Ze(){try{e.texSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function We(){try{e.compressedTexSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function Mt(){try{e.compressedTexSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function E(){try{e.texStorage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function y(){try{e.texStorage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function H(){try{e.texImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function de(){try{e.texImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function ae(D){if(f[D]!==void 0)return f[D];else return e.getParameter(D)}function be(D,ee){if(f[D]!==ee)e.pixelStorei(D,ee),f[D]=ee}function Te(D){if(ue.equals(D)===!1)e.scissor(D.x,D.y,D.z,D.w),ue.copy(D)}function J(D){if(He.equals(D)===!1)e.viewport(D.x,D.y,D.z,D.w),He.copy(D)}function ie(D,ee){let he=c.get(ee);if(he===void 0)he=new WeakMap,c.set(ee,he);let pe=he.get(D);if(pe===void 0)pe=e.getUniformBlockIndex(ee,D.name),e.uniformBlockBinding(ee,pe,pe),he.set(D,pe)}function Se(D,ee,he){let ye=c.get(ee).get(D);if(l[ye]!==he)e.bindBufferBase(e.UNIFORM_BUFFER,ye,he),l[ye]=he}function st(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},oe=null,Ge={},u={},l={},m=new WeakMap,x=[],S=null,p=!1,g=null,R=null,A=null,T=null,C=null,I=null,_=null,b=new it(0,0,0),N=0,z=!1,B=null,q=null,G=null,k=null,K=null,ue.set(0,0,e.canvas.width,e.canvas.height),He.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:ke,bindFramebuffer:Le,getBoundFramebuffer:lt,drawBuffers:ot,useProgram:te,setBlending:ve,setMaterial:Ne,setFlipSided:Ye,setCullFace:Qe,setLineWidth:ct,setPolygonOffset:ft,setScissorTest:Bt,activeTexture:F,bindTexture:fn,unbindTexture:_t,compressedTexImage2D:bt,compressedTexImage3D:we,texImage2D:H,texImage3D:de,pixelStorei:be,getParameter:ae,updateUBOMapping:ie,uniformBlockBinding:Se,texStorage2D:E,texStorage3D:y,texSubImage2D:Zt,texSubImage3D:Ze,compressedTexSubImage2D:We,compressedTexSubImage3D:Mt,scissor:Te,viewport:J,reset:st}}function ZM(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,d=new WeakMap,f=new Set,u,m=new WeakMap,x=new Set,S=new FinalizationRegistry((E)=>x.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function g(E,y){return p?new OffscreenCanvas(E,y):Ao("canvas")}function R(E,y,H){let de=1,ae=Mt(E);if(ae.width>H||ae.height>H)de=H/Math.max(ae.width,ae.height);if(de<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let be=Math.floor(de*ae.width),Te=Math.floor(de*ae.height);if(u===void 0)u=g(be,Te);let J=y?g(be,Te):u;return J.width=be,J.height=Te,J.getContext("2d").drawImage(E,0,0,be,Te),dt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+be+"x"+Te+")."),J}else{if("data"in E)dt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return E}return E}function A(E){if(E.type===zi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function T(E){e.generateMipmap(E)}function C(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function I(E,y,H,de,ae,be=!1){if(E!==null){if(e[E]!==void 0)return e[E];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Te;if(de){if(Te=t.get("EXT_texture_norm16"),!Te)dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J=y;if(y===e.RED){if(H===e.FLOAT)J=e.R32F;if(H===e.HALF_FLOAT)J=e.R16F;if(H===e.UNSIGNED_BYTE)J=e.R8;if(H===e.UNSIGNED_SHORT&&Te)J=Te.R16_EXT;if(H===e.SHORT&&Te)J=Te.R16_SNORM_EXT}if(y===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.R8UI;if(H===e.UNSIGNED_SHORT)J=e.R16UI;if(H===e.UNSIGNED_INT)J=e.R32UI;if(H===e.BYTE)J=e.R8I;if(H===e.SHORT)J=e.R16I;if(H===e.INT)J=e.R32I}if(y===e.RG){if(H===e.FLOAT)J=e.RG32F;if(H===e.HALF_FLOAT)J=e.RG16F;if(H===e.UNSIGNED_BYTE)J=e.RG8;if(H===e.UNSIGNED_SHORT&&Te)J=Te.RG16_EXT;if(H===e.SHORT&&Te)J=Te.RG16_SNORM_EXT}if(y===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RG8UI;if(H===e.UNSIGNED_SHORT)J=e.RG16UI;if(H===e.UNSIGNED_INT)J=e.RG32UI;if(H===e.BYTE)J=e.RG8I;if(H===e.SHORT)J=e.RG16I;if(H===e.INT)J=e.RG32I}if(y===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RGB8UI;if(H===e.UNSIGNED_SHORT)J=e.RGB16UI;if(H===e.UNSIGNED_INT)J=e.RGB32UI;if(H===e.BYTE)J=e.RGB8I;if(H===e.SHORT)J=e.RGB16I;if(H===e.INT)J=e.RGB32I}if(y===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(H===e.UNSIGNED_INT)J=e.RGBA32UI;if(H===e.BYTE)J=e.RGBA8I;if(H===e.SHORT)J=e.RGBA16I;if(H===e.INT)J=e.RGBA32I}if(y===e.RGB){if(H===e.UNSIGNED_SHORT&&Te)J=Te.RGB16_EXT;if(H===e.SHORT&&Te)J=Te.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(y===e.RGBA){let ie=be?ud:Dt.getTransfer(ae);if(H===e.FLOAT)J=e.RGBA32F;if(H===e.HALF_FLOAT)J=e.RGBA16F;if(H===e.UNSIGNED_BYTE)J=ie===en?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&Te)J=Te.RGBA16_EXT;if(H===e.SHORT&&Te)J=Te.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function _(E,y){let H;if(E){if(y===null||y===zs||y===Sr)H=e.DEPTH24_STENCIL8;else if(y===zi)H=e.DEPTH32F_STENCIL8;else if(y===ko)H=e.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===zs||y===Sr)H=e.DEPTH_COMPONENT24;else if(y===zi)H=e.DEPTH_COMPONENT32F;else if(y===ko)H=e.DEPTH_COMPONENT16;return H}function b(E,y){if(A(E)===!0||E.isFramebufferTexture&&E.minFilter!==ri&&E.minFilter!==$n)return Math.log2(Math.max(y.width,y.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return y.mipmaps.length;else return 1}function N(E){let y=new WeakRef(E);i.get(E).__ref=y,x.add(y),S.register(E,y,y)}function z(E){let y=i.get(E).__ref;if(y===void 0)return;x.delete(y),S.unregister(y)}function B(E){G(E.target)}function q(E){k(E.target)}function G(E){if(E.removeEventListener("dispose",B),z(E),ne(E),E.isVideoTexture)d.delete(E);if(E.isHTMLTexture)f.delete(E)}function k(E){E.removeEventListener("dispose",q),z(E),ce(E)}function K(){for(let E of x){let y=E.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)k(y);else G(y)}x.clear(),f.clear()}function ne(E){let y=i.get(E);if(y.__webglInit===void 0)return;let H=E.source,de=m.get(H);if(de){let ae=de[y.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)V(E);if(Object.keys(de).length===0)m.delete(H)}i.remove(E)}function V(E){let y=i.get(E);e.deleteTexture(y.__webglTexture);let H=E.source,de=m.get(H);delete de[y.__cacheKey],a.memory.textures--}function ce(E){let y=i.get(E);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E)G(H);if(E.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(y.__webglFramebuffer[ae]))for(let be=0;be<y.__webglFramebuffer[ae].length;be++)e.deleteFramebuffer(y.__webglFramebuffer[ae][be]);else e.deleteFramebuffer(y.__webglFramebuffer[ae]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[ae])}else{if(Array.isArray(y.__webglFramebuffer))for(let ae=0;ae<y.__webglFramebuffer.length;ae++)e.deleteFramebuffer(y.__webglFramebuffer[ae]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let ae=0;ae<y.__webglColorRenderbuffer.length;ae++)if(y.__webglColorRenderbuffer[ae])e.deleteRenderbuffer(y.__webglColorRenderbuffer[ae])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let de=E.textures;for(let ae=0,be=de.length;ae<be;ae++){let Te=i.get(de[ae]);if(Te.__webglTexture)e.deleteTexture(Te.__webglTexture),a.memory.textures--;i.remove(de[ae])}i.remove(E)}let Q=0;function oe(){Q=0}function Ge(){return Q}function Ie(E){Q=E}function re(){let E=Q;if(E>=s.maxTextures)dt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return Q+=1,E}function ue(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function He(E,y){let H=i.get(E);if(E.isVideoTexture)Ze(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let de=E.image;if(de===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(H,E,y);return}}else if(E.isExternalTexture)H.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+y)}function tt(E,y){let H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){ve(H,E,y);return}else if(E.isExternalTexture)H.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+y)}function je(E,y){let H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){ve(H,E,y);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+y)}function De(E,y){let H=i.get(E);if(E.version>0&&H.__version!==E.version){Ne(H,E,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+y)}let ke={[cm]:e.REPEAT,[vc]:e.CLAMP_TO_EDGE,[hm]:e.MIRRORED_REPEAT},Le={[ri]:e.NEAREST,[yc]:e.NEAREST_MIPMAP_NEAREST,[Au]:e.NEAREST_MIPMAP_LINEAR,[$n]:e.LINEAR,[um]:e.LINEAR_MIPMAP_NEAREST,[Ia]:e.LINEAR_MIPMAP_LINEAR},lt={[ym]:e.NEVER,[pd]:e.ALWAYS,[Mm]:e.LESS,[dd]:e.LEQUAL,[Sm]:e.EQUAL,[fd]:e.GEQUAL,[bm]:e.GREATER,[wm]:e.NOTEQUAL};function ot(E,y){let{magFilter:H,minFilter:de}=y;if(y.type===zi&&y.format!==br&&y.format!==ps&&t.has("OES_texture_float_linear")===!1){if(H!==ri||de!==ri&&de!==yc)ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");H=ri,de=de!==ri&&de!==$n&&y.mipmaps.length>0?yc:ri}if(e.texParameteri(E,e.TEXTURE_WRAP_S,ke[y.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,ke[y.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,ke[y.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,Le[H]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,Le[de]),y.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,lt[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ri)return;if(y.minFilter!==Au&&y.minFilter!==Ia)return;if(y.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function te(E,y){let H=!1;if(E.__webglInit===void 0)E.__webglInit=!0,y.addEventListener("dispose",B),N(y);let de=y.source,ae=m.get(de);if(ae===void 0)ae={},m.set(de,ae);let be=ue(y);if(be!==E.__cacheKey){if(ae[be]===void 0)ae[be]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0;ae[be].usedTimes++;let Te=ae[E.__cacheKey];if(Te!==void 0){if(ae[E.__cacheKey].usedTimes--,Te.usedTimes===0)V(y)}E.__cacheKey=be,E.__webglTexture=ae[be].texture}return H}function P(E,y,H){return Math.floor(Math.floor(E/H)/y)}function le(E,y,H,de){let be=E.updateRanges;if(be.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,H,de,y.data);else{be.sort((st,D)=>st.start-D.start);let Te=0;for(let st=1;st<be.length;st++){let D=be[Te],ee=be[st],he=D.start+D.count,pe=P(ee.start,y.width,4),ye=P(D.start,y.width,4);if(ee.start<=he+1&&pe===ye&&P(ee.start+ee.count-1,y.width,4)===pe)D.count=Math.max(D.count,ee.start+ee.count-D.start);else++Te,be[Te]=ee}be.length=Te+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),ie=n.getParameter(e.UNPACK_SKIP_PIXELS),Se=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let st=0,D=be.length;st<D;st++){let ee=be[st],he=Math.floor(ee.start/4),pe=Math.ceil(ee.count/4),ye=he%y.width,Oe=Math.floor(he/y.width),Ae=pe,ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(e.UNPACK_SKIP_ROWS,Oe),n.texSubImage2D(e.TEXTURE_2D,0,ye,Oe,Ae,1,H,de,y.data)}E.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(e.UNPACK_SKIP_ROWS,Se)}}function ve(E,y,H){let de=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)de=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)de=e.TEXTURE_3D;let ae=te(E,y),be=y.source;n.bindTexture(de,E.__webglTexture,e.TEXTURE0+H);let Te=i.get(be);if(be.version!==Te.__version||ae===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ge=Dt.getPrimaries(Dt.workingColorSpace),vt=y.colorSpace===Tr?null:Dt.getPrimaries(y.colorSpace),Je=y.colorSpace===Tr||ge===vt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let ie=R(y.image,!1,s.maxTextureSize);ie=We(y,ie);let Se=r.convert(y.format,y.colorSpace),st=r.convert(y.type),D=I(y.internalFormat,Se,st,y.normalized,y.colorSpace,y.isVideoTexture);ot(de,y);let ee,he=y.mipmaps,pe=y.isVideoTexture!==!0,ye=Te.__version===void 0||ae===!0,Oe=be.dataReady,Ae=b(y,ie);if(y.isDepthTexture){if(D=_(y.format===ps,y.type),ye)if(pe)n.texStorage2D(e.TEXTURE_2D,1,D,ie.width,ie.height);else n.texImage2D(e.TEXTURE_2D,0,D,ie.width,ie.height,0,Se,st,null)}else if(y.isDataTexture)if(he.length>0){if(pe&&ye)n.texStorage2D(e.TEXTURE_2D,Ae,D,he[0].width,he[0].height);for(let ge=0,vt=he.length;ge<vt;ge++)if(ee=he[ge],pe){if(Oe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,ee.width,ee.height,Se,st,ee.data)}else n.texImage2D(e.TEXTURE_2D,ge,D,ee.width,ee.height,0,Se,st,ee.data);y.generateMipmaps=!1}else if(pe){if(ye)n.texStorage2D(e.TEXTURE_2D,Ae,D,ie.width,ie.height);if(Oe)le(y,ie,Se,st)}else n.texImage2D(e.TEXTURE_2D,0,D,ie.width,ie.height,0,Se,st,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(pe&&ye)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,D,he[0].width,he[0].height,ie.depth);for(let ge=0,vt=he.length;ge<vt;ge++)if(ee=he[ge],y.format!==fs)if(Se!==null)if(pe){if(Oe)if(y.layerUpdates.size>0){let Je=Yd(ee.width,ee.height,y.format,y.type);for(let Ue of y.layerUpdates){let wt=ee.data.subarray(Ue*Je/ee.data.BYTES_PER_ELEMENT,(Ue+1)*Je/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,Ue,ee.width,ee.height,1,Se,wt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,ee.width,ee.height,ie.depth,Se,ee.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,D,ee.width,ee.height,ie.depth,0,ee.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Oe)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,ee.width,ee.height,ie.depth,Se,st,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ge,D,ee.width,ee.height,ie.depth,0,Se,st,ee.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(pe&&ye)n.texStorage2D(e.TEXTURE_2D,Ae,D,he[0].width,he[0].height);for(let ge=0,vt=he.length;ge<vt;ge++)if(ee=he[ge],y.format!==fs)if(Se!==null)if(pe){if(Oe)n.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,ee.width,ee.height,Se,ee.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ge,D,ee.width,ee.height,0,ee.data);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Oe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,ee.width,ee.height,Se,st,ee.data)}else n.texImage2D(e.TEXTURE_2D,ge,D,ee.width,ee.height,0,Se,st,ee.data)}else if(y.isDataArrayTexture)if(pe){if(ye)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,D,ie.width,ie.height,ie.depth);if(Oe)if(y.layerUpdates.size>0){let ge=Yd(ie.width,ie.height,y.format,y.type);for(let vt of y.layerUpdates){let Je=ie.data.subarray(vt*ge/ie.data.BYTES_PER_ELEMENT,(vt+1)*ge/ie.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,vt,ie.width,ie.height,1,Se,st,Je)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,st,ie.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,D,ie.width,ie.height,ie.depth,0,Se,st,ie.data);else if(y.isData3DTexture)if(pe){if(ye)n.texStorage3D(e.TEXTURE_3D,Ae,D,ie.width,ie.height,ie.depth);if(Oe)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,st,ie.data)}else n.texImage3D(e.TEXTURE_3D,0,D,ie.width,ie.height,ie.depth,0,Se,st,ie.data);else if(y.isFramebufferTexture){if(ye)if(pe)n.texStorage2D(e.TEXTURE_2D,Ae,D,ie.width,ie.height);else{let ge=ie.width,vt=ie.height;for(let Je=0;Je<Ae;Je++)n.texImage2D(e.TEXTURE_2D,Je,D,ge,vt,0,Se,st,null),ge>>=1,vt>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ge=e.canvas;if(ge.getAttribute("content")!=="drawable")ge.setAttribute("content","drawable");if(!ie.hasAttribute("drawable"))ie.setAttribute("drawable","");if(ie.parentNode!==ge){ge.appendChild(ie),f.add(y),ge.onpaint=(wt)=>{let an=wt.changedElements;for(let Fn of f)if(an.includes(Fn.image))Fn.needsUpdate=!0},ge.requestPaint();return}let vt;try{vt=ge.getElementImageDefaultSize(ie)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;ge.requestPaint();return}let Je=Math.ceil(vt.width),Ue=Math.ceil(vt.height);if(Je===0||Ue===0)return;if(ye||E.__width!==Je||E.__height!==Ue)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Je,Ue,0,e.RGBA,e.UNSIGNED_BYTE,null),E.__width=Je,E.__height=Ue;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ie,{width:Je,height:Ue}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(he.length>0){if(pe&&ye){let ge=Mt(he[0]);n.texStorage2D(e.TEXTURE_2D,Ae,D,ge.width,ge.height)}for(let ge=0,vt=he.length;ge<vt;ge++)if(ee=he[ge],pe){if(Oe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,Se,st,ee)}else n.texImage2D(e.TEXTURE_2D,ge,D,Se,st,ee);y.generateMipmaps=!1}else if(pe){if(ye){let ge=Mt(ie);n.texStorage2D(e.TEXTURE_2D,Ae,D,ge.width,ge.height)}if(Oe)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Se,st,ie)}else n.texImage2D(e.TEXTURE_2D,0,D,Se,st,ie);if(A(y)&&y.mipmapsAutoUpdate===!0)T(de);if(Te.__version=be.version,y.onUpdate)y.onUpdate(y)}E.__version=y.version}function Ne(E,y,H){if(y.image.length!==6)return;let de=te(E,y),ae=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+H);let be=i.get(ae);if(ae.version!==be.__version||de===!0){n.activeTexture(e.TEXTURE0+H);let Te=Dt.getPrimaries(Dt.workingColorSpace),J=y.colorSpace===Tr?null:Dt.getPrimaries(y.colorSpace),ie=y.colorSpace===Tr||Te===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Se=y.isCompressedTexture||y.image[0].isCompressedTexture,st=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Ue=0;Ue<6;Ue++){if(!Se&&!st)D[Ue]=R(y.image[Ue],!0,s.maxCubemapSize);else D[Ue]=st?y.image[Ue].image:y.image[Ue];D[Ue]=We(y,D[Ue])}let ee=D[0],he=r.convert(y.format,y.colorSpace),pe=r.convert(y.type),ye=I(y.internalFormat,he,pe,y.normalized,y.colorSpace),Oe=y.isVideoTexture!==!0,Ae=be.__version===void 0||de===!0,ge=ae.dataReady,vt=b(y,ee);ot(e.TEXTURE_CUBE_MAP,y);let Je;if(y.isDepthTexture){if(ye=_(y.format===ps,y.type),Ae)if(Oe)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ye,ee.width,ee.height);else for(let Ue=0;Ue<6;Ue++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,ye,ee.width,ee.height,0,he,pe,null)}else if(Se){if(Oe&&Ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,ye,ee.width,ee.height);for(let Ue=0;Ue<6;Ue++){Je=D[Ue].mipmaps;for(let wt=0;wt<Je.length;wt++){let an=Je[wt];if(y.format!==fs)if(he!==null)if(Oe){if(ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,0,0,an.width,an.height,he,an.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,ye,an.width,an.height,0,an.data);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Oe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,0,0,an.width,an.height,he,pe,an.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,ye,an.width,an.height,0,he,pe,an.data)}}}else{if(Je=y.mipmaps,Oe&&Ae){if(Je.length>0)vt++;let Ue=Mt(D[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,ye,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(st){if(Oe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,D[Ue].width,D[Ue].height,he,pe,D[Ue].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,ye,D[Ue].width,D[Ue].height,0,he,pe,D[Ue].data);for(let wt=0;wt<Je.length;wt++){let Fn=Je[wt].image[Ue].image;if(Oe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,0,0,Fn.width,Fn.height,he,pe,Fn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,ye,Fn.width,Fn.height,0,he,pe,Fn.data)}}else{if(Oe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,he,pe,D[Ue])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,ye,he,pe,D[Ue]);for(let wt=0;wt<Je.length;wt++){let an=Je[wt];if(Oe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,0,0,he,pe,an.image[Ue])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,ye,he,pe,an.image[Ue])}}}if(A(y)&&y.mipmapsAutoUpdate===!0)T(e.TEXTURE_CUBE_MAP);if(be.__version=ae.version,y.onUpdate)y.onUpdate(y)}E.__version=y.version}function Ye(E,y,H,de,ae,be){let Te=r.convert(H.format,H.colorSpace),J=r.convert(H.type),ie=I(H.internalFormat,Te,J,H.normalized,H.colorSpace),Se=i.get(y),st=i.get(H);if(st.__renderTarget=y,!Se.__hasExternalTextures){let D=Math.max(1,y.width>>be),ee=Math.max(1,y.height>>be);if(ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY)n.texImage3D(ae,be,ie,D,ee,y.depth,0,Te,J,null);else n.texImage2D(ae,be,ie,D,ee,0,Te,J,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),Zt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,ae,st.__webglTexture,0,we(y));else if(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,de,ae,st.__webglTexture,be);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Qe(E,y,H){if(e.bindRenderbuffer(e.RENDERBUFFER,E),y.depthBuffer){let de=y.depthTexture,ae=de&&de.isDepthTexture?de.type:null,be=_(y.stencilBuffer,ae),Te=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Zt(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(y),be,y.width,y.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,we(y),be,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,be,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,E)}else{let de=y.textures;for(let ae=0;ae<de.length;ae++){let be=de[ae],Te=r.convert(be.format,be.colorSpace),J=r.convert(be.type),ie=I(be.internalFormat,Te,J,be.normalized,be.colorSpace);if(Zt(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(y),ie,y.width,y.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,we(y),ie,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,ie,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ct(E,y,H){let de=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(y.depthTexture);ae.__renderTarget=y;let be=de?y.depthTexture.image[0]:y.depthTexture.image;if(!ae.__webglTexture||be.width!==y.width||be.height!==y.height)be.width=y.width,be.height=y.height,y.depthTexture.needsUpdate=!0;if(de)De(y.depthTexture,0);else He(y.depthTexture,0);let Te=ae.__webglTexture,J=we(y),ie=de?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,Se=y.depthTexture.format===ps?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===br)if(Zt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ie,Te,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,Se,ie,Te,0);else if(y.depthTexture.format===ps)if(Zt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ie,Te,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,Se,ie,Te,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(E){let y=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let de=E.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(de){let ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,de.removeEventListener("dispose",ae)};de.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=de}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let de=0;de<6;de++)ct(y.__webglFramebuffer[de],E,de);else if(E.texture.mipmaps.length>0)ct(y.__webglFramebuffer[0],E,0);else ct(y.__webglFramebuffer,E,0);else if(H){y.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[de]),y.__webglDepthbuffer[de]===void 0)y.__webglDepthbuffer[de]=e.createRenderbuffer(),Qe(y.__webglDepthbuffer[de],E,!1);else{let ae=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=y.__webglDepthbuffer[de];e.bindRenderbuffer(e.RENDERBUFFER,be),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,be)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Qe(y.__webglDepthbuffer,E,!1);else{let ae=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,be),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,be)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(E,y,H){let de=i.get(E);if(y!==void 0)Ye(de.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)ft(E)}function F(E){let y=E.texture,H=i.get(E),de=i.get(y);E.addEventListener("dispose",q),N(E);let ae=E.textures,be=E.isWebGLCubeRenderTarget===!0,Te=ae.length>1;if(!Te){if(de.__webglTexture===void 0)de.__webglTexture=e.createTexture();de.__version=y.version,a.memory.textures++}if(be){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let ie=0;ie<y.mipmaps.length;ie++)H.__webglFramebuffer[J][ie]=e.createFramebuffer()}else H.__webglFramebuffer[J]=e.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)H.__webglFramebuffer[J]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(Te)for(let J=0,ie=ae.length;J<ie;J++){let Se=i.get(ae[J]);if(Se.__webglTexture===void 0)Se.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&Zt(E)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ae.length;J++){let ie=ae[J];H.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let Se=r.convert(ie.format,ie.colorSpace),st=r.convert(ie.type),D=I(ie.internalFormat,Se,st,ie.normalized,ie.colorSpace,E.isXRRenderTarget===!0),ee=we(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,D,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,H.__webglColorRenderbuffer[J])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),Qe(H.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(be){n.bindTexture(e.TEXTURE_CUBE_MAP,de.__webglTexture),ot(e.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)Ye(H.__webglFramebuffer[J][ie],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,ie);else Ye(H.__webglFramebuffer[J],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);if(A(y))T(e.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(Te){for(let J=0,ie=ae.length;J<ie;J++){let Se=ae[J],st=i.get(Se),D=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)D=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(D,st.__webglTexture),ot(D,Se),Ye(H.__webglFramebuffer,E,Se,e.COLOR_ATTACHMENT0+J,D,0),A(Se))T(D)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)J=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(J,de.__webglTexture),ot(J,y),y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)Ye(H.__webglFramebuffer[ie],E,y,e.COLOR_ATTACHMENT0,J,ie);else Ye(H.__webglFramebuffer,E,y,e.COLOR_ATTACHMENT0,J,0);if(A(y))T(J);else if(y.mipmaps.length>0)e.texParameteri(J,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)ft(E)}function fn(E){let y=E.textures;for(let H=0,de=y.length;H<de;H++){let ae=y[H];if(A(ae)&&ae.mipmapsAutoUpdate===!0){let be=C(E),Te=i.get(ae).__webglTexture;n.bindTexture(be,Te),T(be),n.unbindTexture()}}}let _t=[];function bt(E){if(E.samples>0){if(Zt(E)===!1){let{textures:y,width:H,height:de}=E,ae=e.COLOR_BUFFER_BIT,be=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(E),J=y.length>1;if(J)for(let Se=0;Se<y.length;Se++)n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<y.length;Se++){if(E.resolveDepthBuffer){if(E.depthBuffer)ae|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)ae|=e.STENCIL_BUFFER_BIT}if(J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let st=i.get(y[Se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,st,0)}if(e.blitFramebuffer(0,0,H,de,0,0,H,de,ae,e.NEAREST),l===!0){if(_t.length=0,_t.push(e.COLOR_ATTACHMENT0+Se),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)_t.push(be);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_t)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let Se=0;Se<y.length;Se++){n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let st=i.get(y[Se]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,st,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function we(E){return Math.min(s.maxSamples,E.samples)}function Zt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ze(E){let y=a.render.frame;if(d.get(E)!==y)d.set(E,y),E.update()}function We(E,y){let{colorSpace:H,format:de,type:ae}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return y;if(H!==hd&&H!==Tr)if(Dt.getTransfer(H)===en){if(de!==fs||ae!==Ai)dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ut("WebGLTextures: Unsupported texture color space:",H);return y}function Mt(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=re,this.resetTextureUnits=oe,this.getTextureUnits=Ge,this.setTextureUnits=Ie,this.setTexture2D=He,this.setTexture2DArray=tt,this.setTexture3D=je,this.setTextureCube=De,this.rebindTextures=Bt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=fn,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=Zt,this.dispose=K}function JM(e,t){function n(i,s=Tr){let r,a=Dt.getTransfer(s);if(i===Ai)return e.UNSIGNED_BYTE;if(i===Ru)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Cu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===pm)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===mm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===dm)return e.BYTE;if(i===fm)return e.SHORT;if(i===ko)return e.UNSIGNED_SHORT;if(i===Eu)return e.INT;if(i===zs)return e.UNSIGNED_INT;if(i===zi)return e.FLOAT;if(i===In)return e.HALF_FLOAT;if(i===gm)return e.ALPHA;if(i===_m)return e.RGB;if(i===fs)return e.RGBA;if(i===br)return e.DEPTH_COMPONENT;if(i===ps)return e.DEPTH_STENCIL;if(i===xm)return e.RED;if(i===Iu)return e.RED_INTEGER;if(i===wr)return e.RG;if(i===Pu)return e.RG_INTEGER;if(i===Lu)return e.RGBA_INTEGER;if(i===Mc||i===Sc||i===bc||i===wc)if(a===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Du||i===Nu||i===Uu||i===Fu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Du)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ou||i===Bu||i===zu||i===ku||i===Gu||i===Tc||i===Hu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ou||i===Bu)return a===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ku)return r.COMPRESSED_R11_EAC;if(i===Gu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Tc)return r.COMPRESSED_RG11_EAC;if(i===Hu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wu||i===Vu||i===Xu||i===qu||i===Yu||i===Zu||i===Ju||i===$u||i===Ku||i===Qu||i===ju||i===ed||i===td||i===nd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ju)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ku)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qu)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ju)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ed)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===td)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nd)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===id||i===sd||i===rd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===id)return a===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ad||i===od||i===Ac||i===ld)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ad)return r.COMPRESSED_RED_RGTC1_EXT;if(i===od)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ld)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Sr)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var $M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KM=`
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

}`;class wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fc(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:$M,fragmentShader:KM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new tn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tg extends ms{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,d=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",S=new wg,p={},g=t.getContextAttributes(),R=null,A=null,T=[],C=[],I=new fe,_=null,b=null,N=new Xn;N.viewport=new on;let z=new Xn;z.viewport=new on;let B=[N,z],q=new Vd,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ue=T[re];if(ue===void 0)ue=new Vo,T[re]=ue;return ue.getTargetRaySpace()},this.getControllerGrip=function(re){let ue=T[re];if(ue===void 0)ue=new Vo,T[re]=ue;return ue.getGripSpace()},this.getHand=function(re){let ue=T[re];if(ue===void 0)ue=new Vo,T[re]=ue;return ue.getHandSpace()};function K(re){let ue=C.indexOf(re.inputSource);if(ue===-1)return;let He=T[ue];if(He!==void 0)He.update(re.inputSource,re.frame,l||r),He.dispatchEvent({type:re.type,data:re.inputSource})}function ne(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",V);for(let re=0;re<T.length;re++){let ue=C[re];if(ue===null)continue;C[re]=null,T[re].disconnect(ue)}G=null,k=null,S.reset();for(let re in p)delete p[re];if(e.setRenderTarget(R),u=null,f=null,d=null,i=null,A=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(I.width,I.height,!1),b!==null){let re=b.camera;re.fov=b.fov,re.zoom=b.zoom,re.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){if(s=re,n.isPresenting===!0)dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){if(a=re,n.isPresenting===!0)dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){if(d===null&&x)d=new XRWebGLBinding(i,t);return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0)await t.makeXRCompatible();if(_=e.getPixelRatio(),e.getSize(I),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let He={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,He),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new Mn(u.framebufferWidth,u.framebufferHeight,{format:fs,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let He=null,tt=null,je=null;if(g.depth)je=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=g.stencil?ps:br,tt=g.stencil?Sr:zs;let De={colorFormat:t.RGBA8,depthFormat:je,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(De),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new Mn(f.textureWidth,f.textureHeight,{format:fs,type:Ai,depthTexture:new ks(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Ie.setContext(i),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function V(re){for(let ue=0;ue<re.removed.length;ue++){let He=re.removed[ue],tt=C.indexOf(He);if(tt>=0)C[tt]=null,T[tt].disconnect(He)}for(let ue=0;ue<re.added.length;ue++){let He=re.added[ue],tt=C.indexOf(He);if(tt===-1){for(let De=0;De<T.length;De++)if(De>=C.length){C.push(He),tt=De;break}else if(C[De]===null){C[De]=He,tt=De;break}if(tt===-1)break}let je=T[tt];if(je)je.connect(He)}}function ce(re,ue){if(ue===null)re.matrixWorld.copy(re.matrix);else re.matrixWorld.multiplyMatrices(ue.matrixWorld,re.matrix);re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let{near:ue,far:He}=re;if(S.texture!==null){if(S.depthNear>0)ue=S.depthNear;if(S.depthFar>0)He=S.depthFar}if(q.near=z.near=N.near=ue,q.far=z.far=N.far=He,G!==q.near||k!==q.far)i.updateRenderState({depthNear:q.near,depthFar:q.far}),G=q.near,k=q.far;q.layers.mask=re.layers.mask|6,N.layers.mask=q.layers.mask&-5,z.layers.mask=q.layers.mask&-3;let tt=re.parent,je=q.cameras;ce(q,tt);for(let De=0;De<je.length;De++)ce(je[De],tt);if(q.projectionMatrix.copy(N.projectionMatrix),q.projectionMatrixInverse.copy(N.projectionMatrixInverse),b===null&&re.isPerspectiveCamera)b={camera:re,fov:re.fov,zoom:re.zoom};Q(re,q,tt)};function Q(re,ue,He){if(He===null)re.matrix.copy(ue.matrixWorld);else re.matrix.copy(He.matrixWorld),re.matrix.invert(),re.matrix.multiply(ue.matrixWorld);if(re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ue.projectionMatrix),re.projectionMatrixInverse.copy(ue.projectionMatrixInverse),re.isPerspectiveCamera)re.fov=pc*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1}this.getCamera=function(){return q},this.getFoveation=function(){if(f===null&&u===null)return;return o},this.setFoveation=function(re){if(o=re,f!==null)f.fixedFoveation=re;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=re},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(q)},this.getCameraTexture=function(re){return p[re]};let oe=null;function Ge(re,ue){if(c=ue.getViewerPose(l||r),m=ue,c!==null){let He=c.views;if(u!==null)e.setRenderTargetFramebuffer(A,u.framebuffer),e.setRenderTarget(A);let tt=!1;if(He.length!==q.cameras.length)q.cameras.length=0,tt=!0;for(let Le=0;Le<He.length;Le++){let lt=He[Le],ot=null;if(u!==null)ot=u.getViewport(lt);else{let P=d.getViewSubImage(f,lt);if(ot=P.viewport,Le===0)e.setRenderTargetTextures(A,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(A)}let te=B[Le];if(te===void 0)te=new Xn,te.layers.enable(Le),te.viewport=new on,B[Le]=te;if(te.matrix.fromArray(lt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(lt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ot.x,ot.y,ot.width,ot.height),Le===0)q.matrix.copy(te.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale);if(tt===!0)q.cameras.push(te)}let je=i.enabledFeatures;if(je&&je.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Le=d.getDepthInformation(He[0]);if(Le&&Le.isValid&&Le.texture)S.init(Le,i.renderState)}if(je&&je.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Le=0;Le<He.length;Le++){let lt=He[Le].camera;if(lt){let ot=p[lt];if(!ot)ot=new Fc,p[lt]=ot;let te=d.getCameraImage(lt);ot.sourceTexture=te}}}}for(let He=0;He<T.length;He++){let tt=C[He],je=T[He];if(tt!==null&&je!==void 0)je.update(tt,ue,l||r)}if(oe)oe(re,ue);if(ue.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ue});m=null}let Ie=new lg;Ie.setAnimationLoop(Ge),this.setAnimationLoop=function(re){oe=re},this.dispose=function(){}}}var QM=new Gt,Ag=new yt;Ag.set(-1,0,0,0,1,0,0,0,1);function jM(e,t){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,Pd(e)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,R,A,T){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),f(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),d(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),u(p,g),g.isMeshPhysicalMaterial)m(p,g,T)}else if(g.isMeshMatcapMaterial)r(p,g),x(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),S(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(a(p,g),g.isLineDashedMaterial)o(p,g)}else if(g.isPointsMaterial)l(p,g,R,A);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===kn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===kn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let R=t.get(g),{envMap:A,envMapRotation:T}=R;if(A){if(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Ag);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function a(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,R,A){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*R,p.scale.value=A*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function f(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function u(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function m(p,g,R){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,g){if(g.matcap)p.matcap.value=g.matcap}function S(p,g){let R=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eS(e,t,n,i){let s={},r={};function a(R,A){let T=A.program;i.uniformBlockBinding(R,T,s[R.id])}function o(R,A){let T=s[R.id];if(T===void 0)x(R),T=l(R),s[R.id]=T,R.addEventListener("dispose",p);let C=A.program;i.updateUBOMapping(R,C);let I=t.render.frame;if(r[R.id]!==I)c(R),r[R.id]=I}function l(R){let A=e.createBuffer(),{__size:T,usage:C}=R;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,T,C),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function c(R){let A=s[R.id],{uniforms:T,__cache:C}=R;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let I=0,_=T.length;I<_;I++){let b=T[I];if(Array.isArray(b))for(let N=0,z=b.length;N<z;N++)d(b[N],I,N,C);else d(b,I,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(R,A,T,C){if(u(R,A,T,C)===!0){let{__offset:I,value:_}=R;if(Array.isArray(_)){let b=0;for(let N=0;N<_.length;N++){let z=_[N],B=S(z,!0);f(z,R.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,R.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,I,R.__data)}}function f(R,A,T){if(typeof R==="number"||typeof R==="boolean")A[T]=R;else if(R.isMatrix3)A[T]=R.elements[0],A[T+1]=R.elements[1],A[T+2]=R.elements[2],A[T+3]=0,A[T+4]=R.elements[3],A[T+5]=R.elements[4],A[T+6]=R.elements[5],A[T+7]=0,A[T+8]=R.elements[6],A[T+9]=R.elements[7],A[T+10]=R.elements[8],A[T+11]=0;else if(ArrayBuffer.isView(R))A.set(R.subarray(0,A.length-T),T);else R.toArray(A,T)}function u(R,A,T,C){let I=R.value,_=A+"_"+T;if(Array.isArray(I)){if(C[_]===void 0)C[_]=[];let b=C[_],N=!1;for(let z=0;z<I.length;z++)if(m(I[z],b,z)===!0)N=!0;return N}return m(I,C,_)}function m(R,A,T){if(A[T]===void 0){if(typeof R==="number"||typeof R==="boolean")A[T]=R;else if(ArrayBuffer.isView(R))A[T]=R.slice();else A[T]=R.clone();return!0}else{let C=A[T];if(typeof R==="number"||typeof R==="boolean"){if(C!==R)return A[T]=R,!0}else if(ArrayBuffer.isView(R))return!0;else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function x(R){let A=R.uniforms,T=0,C=16;for(let _=0,b=A.length;_<b;_++){let N=Array.isArray(A[_])?A[_]:[A[_]];for(let z=0,B=N.length;z<B;z++){let q=N[z],G=Array.isArray(q.value)?q.value:[q.value],k=Array.isArray(A[_])||Array.isArray(q.value),K=T;for(let V=0,ce=G.length;V<ce;V++){let Q=G[V],oe=S(Q,k),Ge=T%C,Ie=Ge%oe.boundary,re=Ge+Ie;if(T+=Ie,re!==0&&C-re<oe.storage)T+=C-re;if(V===0)K=T;T+=oe.storage}let ne=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ne((T-K)/Float32Array.BYTES_PER_ELEMENT),q.__offset=K}}let I=T%C;if(I>0)T+=C-I;return R.__size=T,R.__cache={},this}function S(R,A){let T={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")T.boundary=4,T.storage=4;else if(R.isVector2)T.boundary=8,T.storage=8;else if(R.isVector3||R.isColor)T.boundary=16,T.storage=12;else if(R.isVector4)T.boundary=16,T.storage=16;else if(R.isMatrix3)T.boundary=16,T.storage=48;else if(R.isMatrix4)T.boundary=16,T.storage=64;else if(R.isTexture)dt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(R))T.boundary=16,T.storage=R.byteLength;else dt("WebGLRenderer: Unsupported uniform value type.",R);if(A===!0)T.boundary=16,T.storage=Math.ceil(T.storage/16)*16;return T}function p(R){let A=R.target;A.removeEventListener("dispose",p),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let R in s)e.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:o,dispose:g}}var tS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function nS(){if(Gi===null)Gi=new Pc(tS,16,16,wr,In),Gi.name="DFG_LUT",Gi.minFilter=$n,Gi.magFilter=$n,Gi.wrapS=vc,Gi.wrapT=vc,Gi.generateMipmaps=!1,Gi.needsUpdate=!0;return Gi}class Qd{constructor(e={}){let{canvas:t=Tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ai}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let x=u,S=new Set([Lu,Pu,Iu]),p=new Set([Ai,zs,ko,Sr,Ru,Cu]),g=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,C=null,I=[],_=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,z=!1,B=null,q=null,G=null,k=null;this._outputColorSpace=Go;let K=0,ne=0,V=null,ce=-1,Q=null,oe=new on,Ge=new on,Ie=null,re=new it(0),ue=0,{width:He,height:tt}=t,je=1,De=null,ke=null,Le=new on(0,0,He,tt),lt=new on(0,0,He,tt),ot=!1,te=new xr,P=new Lc,le=!1,ve=!1,Ne=new Gt,Ye=new U,Qe=new on,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Bt(){return V===null?je:1}let F=n;function fn(M,O){return t.getContext(M,O)}let _t,bt,we,Zt,Ze,We,Mt,E,y,H,de,ae,be,Te,J,ie,Se,st,D,ee,he,pe,ye;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Cp}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",Je,!1),F===null){if(F=fn("webgl2",M),F===null)if(fn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(M){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),ut("WebGLRenderer: "+M.message),M}function Oe(){if(_t=new fy(F),_t.init(),he=new JM(F,_t),bt=new ny(F,_t,e,he),we=new YM(F,_t),bt.reversedDepthBuffer&&f)we.buffers.depth.setReversed(!0);q=F.createFramebuffer(),G=F.createFramebuffer(),k=F.createFramebuffer(),Zt=new gy(F),Ze=new DM,We=new ZM(F,_t,we,Ze,bt,he,Zt),Mt=new dy(N),E=new m_(F),pe=new ey(F,E),y=new py(F,E,Zt,pe),H=new xy(F,y,E,pe,Zt),st=new _y(F,bt,We),J=new iy(Ze),de=new LM(N,Mt,_t,bt,pe,J),ae=new jM(N,Ze),be=new UM,Te=new GM(_t),Se=new jv(N,Mt,we,H,m,o),ie=new qM(N,H,bt),ye=new eS(F,Zt,bt,we),D=new ty(F,_t,Zt),ee=new my(F,_t,Zt),Zt.programs=de.programs,N.capabilities=bt,N.extensions=_t,N.properties=Ze,N.renderLists=be,N.shadowMap=ie,N.state=we,N.info=Zt}if(x!==Ai)b=new yy(x,t.width,t.height,a,i,s);let Ae=new Tg(N,F);this.xr=Ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=_t.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=_t.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return je},this.setPixelRatio=function(M){if(M===void 0||M===je)return;je=M,this.setSize(He,tt,!1)},this.getSize=function(M){return M.set(He,tt)},this.setSize=function(M,O,Z=!0){if(Ae.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(He=M,tt=O,t.width=Math.floor(M*je),t.height=Math.floor(O*je),Z===!0)t.style.width=M+"px",t.style.height=O+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(He*je,tt*je).floor()},this.setDrawingBufferSize=function(M,O,Z){if(He=M,tt=O,je=Z,t.width=Math.floor(M*Z),t.height=Math.floor(O*Z),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,M,O)},this.setEffects=function(M){if(x===Ai){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(oe)},this.getViewport=function(M){return M.copy(Le)},this.setViewport=function(M,O,Z,X){if(M.isVector4)Le.set(M.x,M.y,M.z,M.w);else Le.set(M,O,Z,X);we.viewport(oe.copy(Le).multiplyScalar(Bt()).round())},this.getScissor=function(M){return M.copy(lt)},this.setScissor=function(M,O,Z,X){if(M.isVector4)lt.set(M.x,M.y,M.z,M.w);else lt.set(M,O,Z,X);we.scissor(Ge.copy(lt).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(M){we.setScissorTest(ot=M)},this.setOpaqueSort=function(M){De=M},this.setTransparentSort=function(M){ke=M},this.getClearColor=function(M){return M.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,Z=!0){let X=0;if(M){let Y=!1;if(V!==null){let Ee=V.texture.format;Y=S.has(Ee)}if(Y){let Ee=V.texture.type,Ve=p.has(Ee),Ce=Se.getClearColor(),Fe=Se.getClearAlpha(),{r:rt,g:pt,b:Pt}=Ce;if(Ve)g[0]=rt,g[1]=pt,g[2]=Pt,g[3]=Fe,F.clearBufferuiv(F.COLOR,0,g);else R[0]=rt,R[1]=pt,R[2]=Pt,R[3]=Fe,F.clearBufferiv(F.COLOR,0,R)}else X|=F.COLOR_BUFFER_BIT}if(O)X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Z)X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),b!==null)b.dispose();Se.dispose(),be.dispose(),Te.dispose(),We.dispose(),Ze.dispose(),Mt.dispose(),H.dispose(),y.dispose(),pe.dispose(),ye.dispose(),de.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Hs),Ae.removeEventListener("sessionend",Ha),Wi.stop()};function ge(M){M.preventDefault(),_d("WebGLRenderer: Context Lost."),z=!0}function vt(){_d("WebGLRenderer: Context Restored."),z=!1;let M=Zt.autoReset,O=ie.enabled,Z=ie.autoUpdate,X=ie.needsUpdate,Y=ie.type;Oe(),Zt.autoReset=M,ie.enabled=O,ie.autoUpdate=Z,ie.needsUpdate=X,ie.type=Y}function Je(M){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ue(M){let O=M.target;O.removeEventListener("dispose",Ue),wt(O)}function wt(M){an(M),Ze.remove(M)}function an(M){let O=Ze.get(M).programs;if(O!==void 0){if(O.forEach(function(Z){de.releaseProgram(Z)}),M.isShaderMaterial||M.isNodeMaterial)de.releaseShaderCache(M)}}this.renderBufferDirect=function(M,O,Z,X,Y,Ee){if(O===null)O=ct;let Ve=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ce=Vs(M,O,Z,X,Y);we.setMaterial(X,Ve);let Fe=Z.index,rt=1;if(X.wireframe===!0){if(Fe=y.getWireframeAttribute(Z),Fe===void 0)return;rt=2}let pt=Z.drawRange,Pt=Z.attributes.position,$e=pt.start*rt,Rt=(pt.start+pt.count)*rt;if(Ee!==null)$e=Math.max($e,Ee.start*rt),Rt=Math.min(Rt,(Ee.start+Ee.count)*rt);if(Fe!==null)$e=Math.max($e,0),Rt=Math.min(Rt,Fe.count);else if(Pt!==void 0&&Pt!==null)$e=Math.max($e,0),Rt=Math.min(Rt,Pt.count);let ln=Rt-$e;if(ln<0||ln===1/0)return;pe.setup(Y,X,Ce,Z,Fe);let St,Qt=D;if(Fe!==null)St=E.get(Fe),Qt=ee,Qt.setIndex(St);if(Y.isMesh)if(X.wireframe===!0)we.setLineWidth(X.wireframeLinewidth*Bt()),Qt.setMode(F.LINES);else Qt.setMode(F.TRIANGLES);else if(Y.isLine){let En=X.linewidth;if(En===void 0)En=1;if(we.setLineWidth(En*Bt()),Y.isLineSegments)Qt.setMode(F.LINES);else if(Y.isLineLoop)Qt.setMode(F.LINE_LOOP);else Qt.setMode(F.LINE_STRIP)}else if(Y.isPoints)Qt.setMode(F.POINTS);else if(Y.isSprite)Qt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(!_t.get("WEBGL_multi_draw")){let{_multiDrawStarts:En,_multiDrawCounts:Xe,_multiDrawCount:Sn}=Y,Ht=Fe?E.get(Fe).bytesPerElement:1,Ri=Ze.get(X).currentProgram.getUniforms();for(let Rn=0;Rn<Sn;Rn++)Ri.setValue(F,"_gl_DrawID",Rn),Qt.render(En[Rn]/Ht,Xe[Rn])}else Qt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Qt.renderInstances($e,ln,Y.count);else if(Z.isInstancedBufferGeometry){let En=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Xe=Math.min(Z.instanceCount,En);Qt.renderInstances($e,ln,Xe)}else Qt.render($e,ln)};function Fn(M,O,Z,X){if(B!==null&&M.isNodeMaterial)B.setObject(X,M);if(le===!0)J.setState(M,Z,!1);if(M.transparent===!0&&M.side===qn&&M.forceSinglePass===!1)M.side=kn,M.needsUpdate=!0,Ws(M,O,X),M.side=Ra,M.needsUpdate=!0,Ws(M,O,X),M.side=qn;else Ws(M,O,X)}this.compile=function(M,O,Z=null){if(Z===null)Z=M;if(B!==null)B.renderStart(M,O,Z);if(C=Te.get(Z),C.init(O),_.push(C),Z.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(O.layers)){if(C.pushLight(Y),Y.castShadow)C.pushShadow(Y)}}),M!==Z)M.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(O.layers)){if(C.pushLight(Y),Y.castShadow)C.pushShadow(Y)}});if(C.setupLights(),B!==null)B.updateLights(C.state.lightsArray);if(ve=this.localClippingEnabled,le=J.init(this.clippingPlanes,ve),le===!0)J.setGlobalState(this.clippingPlanes,O);if(B!==null)ie.render(C.state.shadowsArray,Z,O);let X=new Set;if(M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ee=Y.material;if(Ee)if(Array.isArray(Ee))for(let Ve=0;Ve<Ee.length;Ve++){let Ce=Ee[Ve];Fn(Ce,Z,O,Y),X.add(Ce)}else Fn(Ee,Z,O,Y),X.add(Ee)}),C=_.pop(),B!==null)B.renderEnd();return X},this.compileAsync=function(M,O,Z=null){let X=this.compile(M,O,Z);return new Promise((Y)=>{function Ee(){if(X.forEach(function(Ve){let Fe=Ze.get(Ve).currentProgram;if(Fe===void 0||Fe.isReady())X.delete(Ve)}),X.size===0){Y(M);return}setTimeout(Ee,10)}if(_t.get("KHR_parallel_shader_compile")!==null)Ee();else setTimeout(Ee,10)})};let Fr=null;function Yn(M){if(Fr)Fr(M)}function Hs(){Wi.stop()}function Ha(){Wi.start()}let Wi=new lg;if(Wi.setAnimationLoop(Yn),typeof self<"u")Wi.setContext(self);this.setAnimationLoop=function(M){Fr=M,Ae.setAnimationLoop(M),M===null?Wi.stop():Wi.start()},Ae.addEventListener("sessionstart",Hs),Ae.addEventListener("sessionend",Ha),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(B!==null)B.renderStart(M,O);let Z=Ae.enabled===!0&&Ae.isPresenting===!0,X=b!==null&&(V===null||Z)&&b.begin(N,V);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Ae.enabled===!0&&Ae.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Ae.cameraAutoUpdate===!0)Ae.updateCamera(O);O=Ae.getCamera()}if(M.isScene===!0)M.onBeforeRender(N,M,O,V);if(C=Te.get(M,_.length),C.init(O),C.state.textureUnits=We.getTextureUnits(),_.push(C),Ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)P.setFromArrayCamera(O);else te.setFromProjectionMatrix(Ne,gd,O.reversedDepth);if(ve=this.localClippingEnabled,le=J.init(this.clippingPlanes,ve),T=be.get(M,I.length),T.init(),I.push(T),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Ve=N.xr.getDepthSensingMesh();if(Ve!==null)Wa(Ve,O,-1/0,N.sortObjects)}if(Wa(M,O,0,N.sortObjects),T.finish(),B!==null)B.updateLights(C.state.lightsArray);if(N.sortObjects===!0)T.sort(De,ke);if(ft=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,ft)Se.addToRenderList(T,M);if(this.info.autoReset===!0)this.info.reset();if(le===!0)J.beginShadows();let Y=C.state.shadowsArray;if(ie.render(Y,M,O),le===!0)J.endShadows();if((X&&b.hasRenderPass())===!1){let Ve=T.opaque,Ce=T.transmissive;if(C.setupLights(),O.isArrayCamera){let Fe=O.cameras;if(Ce.length>0)for(let rt=0,pt=Fe.length;rt<pt;rt++){let Pt=Fe[rt];Va(Ve,Ce,M,Pt)}if(ft)Se.render(M);for(let rt=0,pt=Fe.length;rt<pt;rt++){let Pt=Fe[rt];Or(T,M,Pt,Pt.viewport)}}else{if(Ce.length>0)Va(Ve,Ce,M,O);if(ft)Se.render(M);Or(T,M,O)}}if(V!==null&&ne===0)We.updateMultisampleRenderTarget(V),We.updateRenderTargetMipmap(V);if(X)b.end(N);if(M.isScene===!0)M.onAfterRender(N,M,O);if(pe.resetDefaultState(),ce=-1,Q=null,_.pop(),_.length>0){if(C=_[_.length-1],We.setTextureUnits(C.state.textureUnits),le===!0)J.setGlobalState(N.clippingPlanes,C.state.camera)}else C=null;if(I.pop(),I.length>0)T=I[I.length-1];else T=null;if(B!==null)B.renderEnd()};function Wa(M,O,Z,X){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(O)}else if(M.isLight){if(C.pushLight(M),M.castShadow)C.pushShadow(M)}else if(M.isSprite){let Ve=O.isArrayCamera?P:te;if(!M.frustumCulled||M.intersectsFrustum(Ve)){if(X)Qe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ne);let Ce=H.update(M),Fe=M.material;if(Fe.visible)T.push(M,Ce,Fe,Z,Qe.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let Ve=O.isArrayCamera?P:te;if(!M.frustumCulled||M.intersectsFrustum(Ve)){let Ce=H.update(M),Fe=M.material;if(X){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();Qe.copy(M.boundingSphere.center)}else{if(Ce.boundingSphere===null)Ce.computeBoundingSphere();Qe.copy(Ce.boundingSphere.center)}Qe.applyMatrix4(M.matrixWorld).applyMatrix4(Ne)}if(Array.isArray(Fe)){let rt=Ce.groups;for(let pt=0,Pt=rt.length;pt<Pt;pt++){let $e=rt[pt],Rt=Fe[$e.materialIndex];if(Rt&&Rt.visible)T.push(M,Ce,Rt,Z,Qe.z,$e,O)}}else if(Fe.visible)T.push(M,Ce,Fe,Z,Qe.z,null,O)}}}let Ee=M.children;for(let Ve=0,Ce=Ee.length;Ve<Ce;Ve++)Wa(Ee[Ve],O,Z,X)}function Or(M,O,Z,X){let{opaque:Y,transmissive:Ee,transparent:Ve}=M;if(C.setupLightsView(Z),le===!0)J.setGlobalState(N.clippingPlanes,Z);if(X)we.viewport(oe.copy(X));if(Y.length>0)Br(Y,O,Z);if(Ee.length>0)Br(Ee,O,Z);if(Ve.length>0)Br(Ve,O,Z);we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Va(M,O,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[X.id]===void 0){let $e=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[X.id]=new Mn(1,1,{generateMipmaps:!0,type:$e?In:Ai,minFilter:Ia,samples:Math.max(4,bt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let Ee=C.state.transmissionRenderTarget[X.id],Ve=X.viewport||oe;Ee.setSize(Ve.z*N.transmissionResolutionScale,Ve.w*N.transmissionResolutionScale);let Ce=N.getRenderTarget(),Fe=N.getActiveCubeFace(),rt=N.getActiveMipmapLevel();if(N.setRenderTarget(Ee),N.getClearColor(re),ue=N.getClearAlpha(),ue<1)N.setClearColor(16777215,0.5);if(N.clear(),ft)Se.render(Z);let pt=N.toneMapping;N.toneMapping=Bi;let Pt=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(C.setupLightsView(X),le===!0)J.setGlobalState(N.clippingPlanes,X);if(Br(M,Z,X),We.updateMultisampleRenderTarget(Ee),We.updateRenderTargetMipmap(Ee),_t.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Rt=0,ln=O.length;Rt<ln;Rt++){let St=O[Rt],{object:Qt,geometry:En,material:Xe,group:Sn}=St;if(Xe.side===qn&&Qt.layers.test(X.layers)){let Ht=Xe.side;Xe.side=kn,Xe.needsUpdate=!0,ll(Qt,Z,X,En,Xe,Sn),Xe.side=Ht,Xe.needsUpdate=!0,$e=!0}}if($e===!0)We.updateMultisampleRenderTarget(Ee),We.updateRenderTargetMipmap(Ee)}if(N.setRenderTarget(Ce,Fe,rt),N.setClearColor(re,ue),Pt!==void 0)X.viewport=Pt;N.toneMapping=pt}function Br(M,O,Z){let X=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Ee=M.length;Y<Ee;Y++){let Ve=M[Y],{object:Ce,geometry:Fe,group:rt}=Ve,pt=Ve.material;if(pt.allowOverride===!0&&X!==null)pt=X;if(Ce.layers.test(Z.layers))ll(Ce,O,Z,Fe,pt,rt)}}function ll(M,O,Z,X,Y,Ee){if(B!==null&&Y.isNodeMaterial)B.setObject(M,Y);if(M.onBeforeRender(N,O,Z,X,Y,Ee),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(N,O,Z,X,M,Ee),Y.transparent===!0&&Y.side===qn&&Y.forceSinglePass===!1)Y.side=kn,Y.needsUpdate=!0,N.renderBufferDirect(Z,O,X,Y,M,Ee),Y.side=Ra,Y.needsUpdate=!0,N.renderBufferDirect(Z,O,X,Y,M,Ee),Y.side=qn;else N.renderBufferDirect(Z,O,X,Y,M,Ee);M.onAfterRender(N,O,Z,X,Y,Ee)}function zr(M){let O=0;for(let Z of M)if(Z.texture!==null)O++;return O}function Ws(M,O,Z){if(O.isScene!==!0)O=ct;let X=Ze.get(M),Y=C.state.lights,Ee=C.state.shadowsArray,Ve=Y.state.version,Ce=de.getParameters(M,Y.state,Ee,O,Z,C.state.lightProbeGridArray),Fe=de.getProgramCacheKey(Ce),rt=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let pt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(X.envMap=Mt.get(M.envMap||X.environment,pt),X.envMapRotation=X.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,rt===void 0)M.addEventListener("dispose",Ue),rt=new Map,X.programs=rt,X.programVariants=new Map;let Pt=rt.get(Fe);if(Pt!==void 0){if(X.currentProgram===Pt&&X.lightsStateVersion===Ve)return kr(M,Ce),Pt}else{if(Ce.uniforms=de.getUniforms(M),B!==null&&M.isNodeMaterial)B.build(M,Z,Ce);M.onBeforeCompile(Ce,N),Pt=de.acquireProgram(Ce,Fe),rt.set(Fe,Pt),X.uniforms=Ce.uniforms}let $e=X.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)$e.clippingPlanes=J.uniform;if(kr(M,Ce),X.needsLights=Xs(M),X.lightsStateVersion=Ve,X.needsLights)$e.ambientLightColor.value=Y.state.ambient,$e.sunLights.value=Y.state.sun,$e.sunLightShadows.value=Y.state.sunShadow,$e.directionalLights.value=Y.state.directional,$e.directionalLightShadows.value=Y.state.directionalShadow,$e.spotLights.value=Y.state.spot,$e.spotLightShadows.value=Y.state.spotShadow,$e.rectAreaLights.value=Y.state.rectArea,$e.ltc_1.value=Y.state.rectAreaLTC1,$e.ltc_2.value=Y.state.rectAreaLTC2,$e.pointLights.value=Y.state.point,$e.pointLightShadows.value=Y.state.pointShadow,$e.hemisphereLights.value=Y.state.hemi,$e.sunShadowMatrix.value=Y.state.sunShadowMatrix,$e.sunShadowCascade.value=Y.state.sunShadowCascade,$e.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$e.spotLightMatrix.value=Y.state.spotLightMatrix,$e.spotLightMap.value=Y.state.spotLightMap,$e.pointShadowMatrix.value=Y.state.pointShadowMatrix;return X.numLightProbeGrids=zr(C.state.lightProbeGridArray),X.currentProgram=Pt,X.uniformsList=null,Pt}function ih(M,O,Z,X,Y){let Ee=Ze.get(M),Ve=Ee.currentProgram.id+","+X+","+Y,Ce=Ee.programVariants.get(Ve);if(Ce===void 0)Ce=Ws(M,O,Z),Ee.programVariants.set(Ve,Ce);else Ee.currentProgram=Ce,Ee.uniformsList=null,Ee.outputColorSpace=X,Ee.toneMapping=Y;return Ce}function cl(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=il.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function kr(M,O){let Z=Ze.get(M);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Vs(M,O,Z,X,Y){if(O.isScene!==!0)O=ct;We.resetTextureUnits();let Ee=O.fog,Ve=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Ce=V===null?N.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Dt.workingColorSpace,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,rt=Mt.get(X.envMap||Ve,Fe),pt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Pt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),$e=!!Z.morphAttributes.position,Rt=!!Z.morphAttributes.normal,ln=!!Z.morphAttributes.color,St=Bi;if(X.toneMapped){if(V===null||V.isXRRenderTarget===!0)St=N.toneMapping}let Qt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,En=Qt!==void 0?Qt.length:0,Xe=Ze.get(X),Sn=C.state.lights;if(le===!0){if(ve===!0||M!==Q){let $t=M===Q&&X.id===ce;J.setState(X,M,$t)}}let Ht=!1,Ri=!1;if(X.version===Xe.__version){if(Xe.needsLights&&Xe.lightsStateVersion!==Sn.state.version)Ht=!0;else if(Y.isBatchedMesh&&Xe.batching===!1)Ht=!0;else if(!Y.isBatchedMesh&&Xe.batching===!0)Ht=!0;else if(Y.isBatchedMesh&&Xe.batchingColor===!0&&Y._colorsTexture===null)Ht=!0;else if(Y.isBatchedMesh&&Xe.batchingColor===!1&&Y._colorsTexture!==null)Ht=!0;else if(Y.isInstancedMesh&&Xe.instancing===!1)Ht=!0;else if(!Y.isInstancedMesh&&Xe.instancing===!0)Ht=!0;else if(Y.isSkinnedMesh&&Xe.skinning===!1)Ht=!0;else if(!Y.isSkinnedMesh&&Xe.skinning===!0)Ht=!0;else if(Y.isInstancedMesh&&Xe.instancingColor===!0&&Y.instanceColor===null)Ht=!0;else if(Y.isInstancedMesh&&Xe.instancingColor===!1&&Y.instanceColor!==null)Ht=!0;else if(Y.isInstancedMesh&&Xe.instancingMorph===!0&&Y.morphTexture===null)Ht=!0;else if(Y.isInstancedMesh&&Xe.instancingMorph===!1&&Y.morphTexture!==null)Ht=!0;else if(Xe.envMap!==rt)Ht=!0;else if(X.fog===!0&&Xe.fog!==Ee)Ht=!0;else if(Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==J.numPlanes||Xe.numIntersection!==J.numIntersection))Ht=!0;else if(Xe.vertexAlphas!==pt)Ht=!0;else if(Xe.vertexTangents!==Pt)Ht=!0;else if(Xe.morphTargets!==$e)Ht=!0;else if(Xe.morphNormals!==Rt)Ht=!0;else if(Xe.morphColors!==ln)Ht=!0;else if(Xe.morphTargetsCount!==En)Ht=!0;else if(Xe.numLightProbeGrids!==zr(C.state.lightProbeGridArray))Ht=!0;else if(Xe.outputColorSpace!==Ce||Xe.toneMapping!==St)Ri=!0}else Ht=!0,Xe.__version=X.version;let Rn=Xe.currentProgram;if(Ht===!0||Ri===!0){if(Rn=Ri===!0?ih(X,O,Y,Ce,St):Ws(X,O,Y),B&&X.isNodeMaterial)B.onUpdateProgram(X,Rn,Xe)}let Hr=!1,ai=!1,Vi=!1,zt=Rn.getUniforms(),xn=Xe.uniforms;if(we.useProgram(Rn.program))Hr=!0,ai=!0,Vi=!0;if(X.id!==ce)ce=X.id,ai=!0;if(Hr||Q!==M){if(we.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();zt.setValue(F,"projectionMatrix",M.projectionMatrix),zt.setValue(F,"viewMatrix",M.matrixWorldInverse);let cn=zt.map.cameraPosition;if(cn!==void 0)cn.setValue(F,Ye.setFromMatrixPosition(M.matrixWorld));if(bt.logarithmicDepthBuffer)zt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)zt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0);if(Q!==M)Q=M,ai=!0,Vi=!0}if(Xe.needsLights){if(Sn.state.sunShadowMap.length>0)zt.setValue(F,"sunShadowMap",Sn.state.sunShadowMap,We);if(Sn.state.directionalShadowMap.length>0)zt.setValue(F,"directionalShadowMap",Sn.state.directionalShadowMap,We);if(Sn.state.spotShadowMap.length>0)zt.setValue(F,"spotShadowMap",Sn.state.spotShadowMap,We);if(Sn.state.pointShadowMap.length>0)zt.setValue(F,"pointShadowMap",Sn.state.pointShadowMap,We)}if(Y.isSkinnedMesh){zt.setOptional(F,Y,"bindMatrix"),zt.setOptional(F,Y,"bindMatrixInverse");let $t=Y.skeleton;if($t){if($t.boneTexture===null)$t.computeBoneTexture();zt.setValue(F,"boneTexture",$t.boneTexture,We)}}if(Y.isBatchedMesh){if(zt.setOptional(F,Y,"batchingTexture"),zt.setValue(F,"batchingTexture",Y._matricesTexture,We),zt.setOptional(F,Y,"batchingIdTexture"),zt.setValue(F,"batchingIdTexture",Y._indirectTexture,We),zt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null)zt.setValue(F,"batchingColorTexture",Y._colorsTexture,We)}let Wn=Z.morphAttributes;if(Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)st.update(Y,Z,Rn);if(ai||Xe.receiveShadow!==Y.receiveShadow)Xe.receiveShadow=Y.receiveShadow,zt.setValue(F,"receiveShadow",Y.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null)xn.envMapIntensity.value=O.environmentIntensity;if(xn.dfgLUT!==void 0)xn.dfgLUT.value=nS();if(ai){if(zt.setValue(F,"toneMappingExposure",N.toneMappingExposure),Xe.needsLights)Xa(xn,Vi);if(Ee&&X.fog===!0)ae.refreshFogUniforms(xn,Ee);if(ae.refreshMaterialUniforms(xn,X,je,tt,C.state.transmissionRenderTarget[M.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let $t=A,cn=0;for(let Qn of C.state.lightProbeGridArray){if(Qn.texture===null)continue;$t.textures[cn]=Qn.texture,$t.min[cn]=Qn.boundingBox.min,$t.max[cn]=Qn.boundingBox.max,$t.resolution[cn]=Qn.resolution,$t.intensity[cn]=Qn.intensity,cn++}for(let Qn in $t)$t[Qn].length=cn;xn.probesSH.value=$t.textures,xn.probesMin.value=$t.min,xn.probesMax.value=$t.max,xn.probesResolution.value=$t.resolution,xn.probesIntensity.value=$t.intensity}il.upload(F,cl(Xe),xn,We)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)il.upload(F,cl(Xe),xn,We),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)zt.setValue(F,"center",Y.center);if(zt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),zt.setValue(F,"normalMatrix",Y.normalMatrix),zt.setValue(F,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let $t=X.uniformsGroups;for(let cn=0,Qn=$t.length;cn<Qn;cn++){let Xi=$t[cn];ye.update(Xi,Rn),ye.bind(Xi,Rn)}}return Rn}function Xa(M,O){M.ambientLightColor.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function Xs(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,O,Z){let X=Ze.get(M);if(X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;Ze.get(M.texture).__webglTexture=O,Ze.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let Z=Ze.get(M);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,Z=0){V=M,K=O,ne=Z;let X=null,Y=!1,Ee=!1;if(M){let Ce=Ze.get(M);if(Ce.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(F.FRAMEBUFFER,Ce.__webglFramebuffer),oe.copy(M.viewport),Ge.copy(M.scissor),Ie=M.scissorTest,we.viewport(oe),we.scissor(Ge),we.setScissorTest(Ie),ce=-1;return}else if(Ce.__webglFramebuffer===void 0)We.setupRenderTarget(M);else if(Ce.__hasExternalTextures)We.rebindTextures(M,Ze.get(M.texture).__webglTexture,Ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let pt=M.depthTexture;if(Ce.__boundDepthTexture!==pt){if(pt!==null&&Ze.has(pt)&&(M.width!==pt.image.width||M.height!==pt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(M)}}let Fe=M.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)Ee=!0;let rt=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(rt[O]))X=rt[O][Z];else X=rt[O];Y=!0}else if(M.samples>0&&We.useMultisampledRTT(M)===!1)X=Ze.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(rt))X=rt[Z];else X=rt;oe.copy(M.viewport),Ge.copy(M.scissor),Ie=M.scissorTest}else oe.copy(Le).multiplyScalar(je).round(),Ge.copy(lt).multiplyScalar(je).round(),Ie=ot;if(Z!==0)X=q;if(we.bindFramebuffer(F.FRAMEBUFFER,X))we.drawBuffers(M,X);if(we.viewport(oe),we.scissor(Ge),we.setScissorTest(Ie),Y){let Ce=Ze.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,Z)}else if(Ee){let Ce=O;for(let Fe=0;Fe<M.textures.length;Fe++){let rt=Ze.get(M.textures[Fe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Fe,rt.__webglTexture,Z,Ce)}}else if(M!==null&&Z!==0){let Ce=Ze.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,Z)}ce=-1};function Gr(M){let O=Ze.get(M);if(O.__readFormat!==M.format||O.__readType!==M.type)O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=bt.textureFormatReadable(M.format),O.__typeReadable=bt.textureTypeReadable(M.type);return O}if(this.readRenderTargetPixels=function(M,O,Z,X,Y,Ee,Ve,Ce=0){if(!(M&&M.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ve!==void 0)Fe=Fe[Ve];if(Array.isArray(Fe))Fe=Fe[0];if(Fe){let rt=we.getBoundFramebuffer(F.READ_FRAMEBUFFER);we.bindFramebuffer(F.READ_FRAMEBUFFER,Fe);try{let pt=M.textures[Ce],{format:Pt,type:$e}=pt;if(M.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let Rt=Gr(pt);if(Rt.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=M.width-X&&(Z>=0&&Z<=M.height-Y))F.readPixels(O,Z,X,Y,he.convert(Pt),he.convert($e),Ee)}finally{we.bindFramebuffer(F.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(M,O,Z,X,Y,Ee,Ve,Ce=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ve!==void 0)Fe=Fe[Ve];if(Array.isArray(Fe))Fe=Fe[0];if(Fe)if(O>=0&&O<=M.width-X&&(Z>=0&&Z<=M.height-Y)){let rt=we.getBoundFramebuffer(F.READ_FRAMEBUFFER);we.bindFramebuffer(F.READ_FRAMEBUFFER,Fe);let pt=M.textures[Ce],{format:Pt,type:$e}=pt;if(M.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let Rt=Gr(pt);if(Rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ln),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(O,Z,X,Y,he.convert(Pt),he.convert($e),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(F.READ_FRAMEBUFFER,rt);let St=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Em(F,St,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ln),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ln),F.deleteSync(St),Ee}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(M.image.width*X),Ee=Math.floor(M.image.height*X),Ve=O!==null?O.x:0,Ce=O!==null?O.y:0;We.setTexture2D(M,0),we.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Ve,Ce,Y,Ee),we.unbindTexture()},this.copyTextureToTexture=function(M,O,Z=null,X=null,Y=0,Ee=0){let Ve,Ce,Fe,rt,pt,Pt,$e,Rt,ln,St=M.isCompressedTexture?M.mipmaps[Ee]:M.image;if(Z!==null)Ve=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,Fe=Z.isBox3?Z.max.z-Z.min.z:1,rt=Z.min.x,pt=Z.min.y,Pt=Z.isBox3?Z.min.z:0;else{let zt=Math.pow(2,-Y);if(Ve=Math.floor(M.width*zt),Ce=Math.floor(M.height*zt),M.isDataArrayTexture)Fe=St.depth;else if(M.isData3DTexture)Fe=Math.floor(St.depth*zt);else Fe=1;rt=0,pt=0,Pt=0}if(X!==null)$e=X.x,Rt=X.y,ln=X.z;else $e=0,Rt=0,ln=0;let Qt=he.convert(O.format),En=he.convert(O.type),Xe;if(O.isData3DTexture)We.setTexture3D(O,0),Xe=F.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)We.setTexture2DArray(O,0),Xe=F.TEXTURE_2D_ARRAY;else We.setTexture2D(O,0),Xe=F.TEXTURE_2D;we.activeTexture(F.TEXTURE0),we.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),we.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),we.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Sn=we.getParameter(F.UNPACK_ROW_LENGTH),Ht=we.getParameter(F.UNPACK_IMAGE_HEIGHT),Ri=we.getParameter(F.UNPACK_SKIP_PIXELS),Rn=we.getParameter(F.UNPACK_SKIP_ROWS),Hr=we.getParameter(F.UNPACK_SKIP_IMAGES);we.pixelStorei(F.UNPACK_ROW_LENGTH,St.width),we.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St.height),we.pixelStorei(F.UNPACK_SKIP_PIXELS,rt),we.pixelStorei(F.UNPACK_SKIP_ROWS,pt),we.pixelStorei(F.UNPACK_SKIP_IMAGES,Pt);let ai=M.isDataArrayTexture||M.isData3DTexture,Vi=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let zt=Ze.get(M),xn=Ze.get(O),Wn=Ze.get(zt.__renderTarget),$t=Ze.get(xn.__renderTarget);we.bindFramebuffer(F.READ_FRAMEBUFFER,Wn.__webglFramebuffer),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let cn=0;cn<Fe;cn++){if(ai)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.get(M).__webglTexture,Y,Pt+cn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.get(O).__webglTexture,Ee,ln+cn);F.blitFramebuffer(rt,pt,rt+Ve,pt+Ce,$e,Rt,$e+Ve,Rt+Ce,F.DEPTH_BUFFER_BIT,F.NEAREST)}we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||Ze.has(M)){let zt=Ze.get(M),xn=Ze.get(O);we.bindFramebuffer(F.READ_FRAMEBUFFER,G),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Wn=0;Wn<Fe;Wn++){if(ai)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.__webglTexture,Y,Pt+Wn);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zt.__webglTexture,Y);if(Vi)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xn.__webglTexture,Ee,ln+Wn);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xn.__webglTexture,Ee);if(Y!==0)F.blitFramebuffer(rt,pt,rt+Ve,pt+Ce,$e,Rt,$e+Ve,Rt+Ce,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Vi)F.copyTexSubImage3D(Xe,Ee,$e,Rt,ln+Wn,rt,pt,Ve,Ce);else F.copyTexSubImage2D(Xe,Ee,$e,Rt,rt,pt,Ve,Ce)}we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Vi)if(M.isDataTexture||M.isData3DTexture)F.texSubImage3D(Xe,Ee,$e,Rt,ln,Ve,Ce,Fe,Qt,En,St.data);else if(O.isCompressedArrayTexture)F.compressedTexSubImage3D(Xe,Ee,$e,Rt,ln,St.width,St.height,Fe,Qt,St.data);else F.texSubImage3D(Xe,Ee,$e,Rt,ln,Ve,Ce,Fe,Qt,En,St);else if(M.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,Ee,$e,Rt,Ve,Ce,Qt,En,St.data);else if(M.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,$e,Rt,St.width,St.height,Qt,St.data);else F.texSubImage2D(F.TEXTURE_2D,Ee,$e,Rt,Ve,Ce,Qt,En,St);if(we.pixelStorei(F.UNPACK_ROW_LENGTH,Sn),we.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht),we.pixelStorei(F.UNPACK_SKIP_PIXELS,Ri),we.pixelStorei(F.UNPACK_SKIP_ROWS,Rn),we.pixelStorei(F.UNPACK_SKIP_IMAGES,Hr),Ee===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)F.generateMipmap(Xe);we.unbindTexture()},this.initRenderTarget=function(M){if(Ze.get(M).__webglFramebuffer===void 0)We.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)We.setTextureCube(M,0);else if(M.isData3DTexture)We.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)We.setTexture2DArray(M,0);else We.setTexture2D(M,0);we.unbindTexture()},this.resetState=function(){K=0,ne=0,V=null,we.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}var Ga={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class pi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var iS=new Gs(-1,1,1,-1,0,1);class Eg extends rn{constructor(){super();this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}var sS=new Eg;class Nr{constructor(e){this._mesh=new ze(sS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class sl extends pi{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof Kt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=Ms.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new Nr(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class th extends pi{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class jd extends pi{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ef{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sl(Ga),this.copyPass.material.blending=ds,this.timer=new Yc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(th!==void 0){if(r instanceof th)n=!0;else if(r instanceof jd)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class nh extends pi{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new it}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var Rg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ur extends pi{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new it(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(s,r,{type:In,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new Mn(s,r,{type:In,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Mn(s,r,{type:In,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}let a=Rg;this.highPassUniforms=Ms.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new fe(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ms.clone(Ga.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:Ga.vertexShader,fragmentShader:Ga.fragmentShader,premultipliedAlpha:!0,blending:Yt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new it,this._oldClearAlpha=1,this._basic=new Ot,this._fsQuad=new Nr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new fe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=Ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=Ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new Kt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new fe(0.5,0.5)},direction:{value:new fe(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ur.BlurDirectionX=new fe(1,0);Ur.BlurDirectionY=new fe(0,1);var rl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class tf extends pi{constructor(){super();this.isOutputPass=!0,this.uniforms=Ms.clone(rl.uniforms),this.material=new Qo({name:rl.name,uniforms:this.uniforms,vertexShader:rl.vertexShader,fragmentShader:rl.fragmentShader}),this._fsQuad=new Nr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===en)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Lo)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Do)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===No)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===Uo)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Oo)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===yr)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Fo)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var al=new U;function mi(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;al.copy(t),al[i]=0,al.normalize();let c=0.5*a/(a+o),d=1-al.angleTo(e)/l;if(Math.sign(al[n])===1)return d*c;else return o/(a+o)+c+c*(1-d)}class ol extends Kn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,x=new U,S=0.5/r;for(let p=0,g=0;p<d.length;p+=3,g+=2)switch(o.fromArray(d,p),l.copy(o),l.x-=Math.sign(l.x)*S,l.y-=Math.sign(l.y)*S,l.z-=Math.sign(l.z)*S,l.normalize(),d[p+0]=c.x*Math.sign(o.x)+l.x*s,d[p+1]=c.y*Math.sign(o.y)+l.y*s,d[p+2]=c.z*Math.sign(o.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),u[g+0]=mi(x,l,"z","y",s,n),u[g+1]=1-mi(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),u[g+0]=1-mi(x,l,"z","y",s,n),u[g+1]=1-mi(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),u[g+0]=1-mi(x,l,"x","z",s,e),u[g+1]=mi(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),u[g+0]=1-mi(x,l,"x","z",s,e),u[g+1]=1-mi(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),u[g+0]=1-mi(x,l,"x","y",s,e),u[g+1]=1-mi(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),u[g+0]=mi(x,l,"x","y",s,e),u[g+1]=1-mi(x,l,"y","x",s,t);break}}static fromJSON(e){return new ol(e.width,e.height,e.depth,e.segments,e.radius)}}(()=>{let e=window.P;if(!e)return;let{ease:t,lerp:n,seg:i,clamp:s,$:r,win:a,ptr:o,still:l}=e,c=Math.PI/180,d=(h,v=1.2)=>(h=s(h,0,1),1+(v+1)*(h-1)**3+v*(h-1)**2),f=r("gl"),u=null;try{u=new Qd({canvas:f,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(h){u=null}let m=window.ICE_MODE==="coin",x=(h)=>h<0.8?0.025:h<0.92?0.62+(h-0.8)/0.12*0.28:0.9+(h-0.92)/0.08*0.1,S=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
    void main(){vec2 uv=(gl_FragCoord.xy-.5*uV)/uV.y;
      vec2 q=vec2(fbm(uv*2.+uT*.05),fbm(uv*2.+vec2(5.2,1.3)-uT*.04));float f=fbm(uv*2.4+q*2.2+uT*.03);
      vec3 col=mix(vec3(.018,.01,.004),vec3(.3,.17,.04),f*f*1.3);col+=vec3(1.,.68,.22)*pow(f,5.)*1.2;
      col+=vec3(1.,.72,.3)*exp(-dot(uv,uv)*7.)*(.14+uA*.22);
      float tr=uK.z;if(tr>0.&&tr<1.5){vec2 tp=(uK.xy*uV-.5*uV)/uV.y;col+=vec3(1.,.75,.35)*exp(-pow((length(uv-tp)-tr*.6)/.03,2.))*(1.-tr/1.5)*.3;}
      col*=1.-.5*smoothstep(.4,1.,length(uv));gl_FragColor=vec4(pow(col,vec3(2.2)),1.);}`;if(!u||!u.capabilities.isWebGL2){if(window.ICE_FALLBACK)location.replace(window.ICE_FALLBACK);else document.documentElement.classList.add("nogl");return}let p=e.smooth();e.band();let g=window.ICE_LOGOS??"logos/",R=window.ICE_BEAR??"",A=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],T=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","“Why did gold go up today?”","5m"]],C=(h)=>`${g}${h}.jpg`;r("bgrid").innerHTML=A.map(([h,v,w])=>`<a href="${w}" target="_blank" rel="noopener sponsored" aria-label="${h}"><img src="${C(v)}" alt="${h}" loading="lazy"></a>`).join("");let I=0.5,_=0.7,b=0.615,N=(h)=>h<I?h*b/I:h<_?b:b+(h-_)*(1-b)/(1-_),z=(h)=>h<=b?h*I/b:_+(h-b)*(1-_)/(1-b),B=[["Start",0],["Spin",z(0.045)],["Alerts",z(0.17)],["Inside",z(0.33)],["3D",I+0.015],["Brokers",z(0.665)],["Join",z(0.935)]],q=e.goldDays(),G=[{k:"instagram",name:"Instagram",bg:"linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)",fg:"#ffffff",color:"#e1306c",full:!1,svg:'<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',url:"https://www.instagram.com/nanayawasmahannan/"},{k:"facebook",name:"Facebook",bg:"#ffffff",fg:"#1877f2",color:"#1877f2",full:!0,svg:'<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',url:"https://www.facebook.com/profile.php?id=61595902044097"},{k:"youtube",name:"YouTube",bg:"#ff0000",fg:"#ffffff",color:"#ff3b3b",full:!1,svg:'<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor"/><path fill="#ff0000" d="M10 9.2v5.6l5-2.8z"/>',url:"https://www.youtube.com/@nanayawasmahannan"},{k:"whatsapp",name:"WhatsApp",bg:"#25d366",fg:"#ffffff",color:"#25d366",full:!1,svg:'<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',url:"https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P"},{k:"telegram",name:"Telegram",bg:"#ffffff",fg:"#26a5e4",color:"#26a5e4",full:!0,svg:'<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',url:"https://t.me/iceupdate100"}],k=(h)=>{let v=h.b.slice(-16);return Math.max(...v.map((w)=>w[1]))-Math.min(...v.map((w)=>w[2]))},K=q.length?q.slice().sort((h,v)=>k(v)-k(h))[0]:null,ne=0,V=6,ce=1,Q=null,oe=0,Ge={},Ie=(h)=>Ge[h]||(Ge[h]=r(h)),re={};function ue(h,v,w=16){if(v=Math.round(s(v,0,1)*400)/400,re[h]===v)return;re[h]=v;let L=Ie(h);L.style.opacity=v,L.style.transform=v>=1?"none":`translateY(${(1-v)*w}px)`}let He=(h,v)=>{if(v=Math.round(s(v,0,1)*400)/400,re[h]===v)return;re[h]=v,Ie(h).style.opacity=v},tt=r("stage"),je=r("view"),De=r("chap"),ke=je.clientWidth||innerWidth,Le=je.clientHeight||innerHeight,lt=Math.min(devicePixelRatio||1,2),ot=Math.min(lt,1.5),te=!1,P=1,le=172,ve=356,Ne=15,Ye=3.5,Qe=30,ct=-300,ft=140,Bt=116,F=70,fn=330,_t=190,bt=7.5,we=40,Zt=()=>Le/(2*Math.tan(we/2*c));u.setPixelRatio(ot),u.setSize(ke,Le,!1),u.toneMapping=yr,u.toneMappingExposure=l?0.95:0.1;let Ze=new ef(u,new Mn(ke*ot,Le*ot,{type:In,samples:2}));Ze.setPixelRatio(ot),Ze.setSize(ke,Le);let We=new Xn(we,ke/Le,5,20000);We.position.set(0,0,Zt());let Mt=new La,E=new La,y=new Gs(-1,1,1,-1,0,1),H={uV:{value:new fe(ke*ot,Le*ot)},uT:{value:0},uA:{value:0},uK:{value:new U(0,0,9)}};E.add(new ze(new tn(2,2),new Kt({uniforms:H,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:m?S:`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
    float hash(float n){return fract(sin(n)*43758.5453);}
    void main(){vec2 uv=gl_FragCoord.xy/uV;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
      vec3 col=mix(vec3(.006,.007,.018),vec3(.026,.024,.06),smoothstep(.15,1.,uv.y));
      for(int i=0;i<3;i++){float fi=float(i);float x=a*(.2+.3*fi)+sin(uT*.08+fi*2.1)*.12*a;float d=p.x-x-(p.y-.6)*(.5-.45*fi);
        float beam=exp(-d*d*(22.+fi*10.))*smoothstep(.1,1.,uv.y);
        vec3 c=fi<.5?vec3(.5,.35,1.):fi<1.5?vec3(.15,.8,1.):vec3(.95,.35,.85);
        col+=c*beam*(.11+.04*sin(uT*.5+fi*1.7));}
      vec2 c=p-vec2(a*.5,.57);col+=vec3(.36,.3,.8)*exp(-dot(c,c)*4.)*(.07+uA*.12);
      vec2 g=floor(gl_FragCoord.xy/2.5);float h=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453);
      col+=vec3(.75,.8,1.)*step(.9986,h)*(.35+.45*sin(uT*1.3+h*80.))*smoothstep(.3,.9,uv.y);
      for(int i=0;i<2;i++){float fi=float(i);float per=4.5+fi*2.3;float cyc=floor((uT+fi*1.9)/per);float ph=fract((uT+fi*1.9)/per);
        if(ph<.18){float q=ph/.18;vec2 s0=vec2((.1+.6*hash(cyc*7.1+fi))*a,.62+.33*hash(cyc*3.7+fi));vec2 dir=normalize(vec2(1.,-.38-.3*hash(cyc*1.3+fi)));
          vec2 head=s0+dir*q*.55*a;vec2 rel=p-head;float along=dot(rel,-dir);float perp=length(rel+dir*along);
          col+=vec3(.8,.9,1.)*step(0.,along)*exp(-along*9.)*exp(-perp*perp*60000.)*(1.-q)*1.2;}}
      if(uK.z<1.2){vec2 tp=vec2(uK.x*a,uK.y);float dr=length(p-tp);col+=vec3(.35,.8,1.)*exp(-pow((dr-uK.z*.7)*26.,2.))*(1.-uK.z/1.2)*.4;}
      gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`})));let de=new nh(Mt,We);de.clear=!1,de.clearDepth=!0;let ae=new Ur(new fe(ke,Le),0.55,0.5,0.92),be=ae.setSize.bind(ae);ae.setSize=(h,v)=>be(Math.round(h*0.6),Math.round(v*0.6));let Te=new sl({uniforms:{tDiffuse:{value:null},uT:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`});Ze.addPass(new nh(E,y)),Ze.addPass(de),Ze.addPass(ae),Ze.addPass(new tf),Ze.addPass(Te);let J=new Ba(u),ie=new La;ie.add(new ze(new Ko(100,48,24),new Kt({side:kn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let Se=(h,v,w,L,j,se,Re)=>{let qe=new ze(new tn(h,v),new Ot({color:new it(se).multiplyScalar(Re),side:qn}));qe.position.set(w,L,j),qe.lookAt(0,0,0),ie.add(qe)};Se(80,18,0,78,20,16777215,4),Se(14,80,88,5,15,14085375,2.2),Se(14,80,-88,5,25,15130879,1.6),Se(60,30,10,25,-88,16777215,0.8),Mt.environment=J.fromScene(ie,0.02,0.1,1000).texture,Mt.add(new qc(9476280,0.18));let st=new Xc(16777215,1.1);st.position.set(-300,600,800),Mt.add(st);let D=new Dr(12101887,0.75,0,0),ee=new Dr(11070719,0.75,0,0);if(Mt.add(D,ee),m){let h=new Dr(16766362,0.55,0,0),v=new Dr(16760944,0.3,0,0);h.position.set(-300,460,760),v.position.set(340,-120,520),Mt.add(h,v)}let he=Math.min(8,u.capabilities.getMaxAnisotropy()),pe=(h,v)=>{let w=document.createElement("canvas");return w.width=h,w.height=v,[w,w.getContext("2d")]},ye=(h,v=!0,w=!0)=>{let L=new Nc(h);if(v)L.colorSpace=Go;if(L.anisotropy=he,!w)L.generateMipmaps=!1,L.minFilter=$n;return L},Oe="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",Ae=(h,v)=>`${h} ${v}px ${Oe}`,ge=(h,v,w,L,j,se)=>{h.beginPath(),h.roundRect(v,w,L,j,se)};function vt(h,v,w,L,j,se){h.save(),h.strokeStyle=j,h.lineWidth=se,h.lineCap="round";for(let Re=0;Re<6;Re++)h.save(),h.translate(v,w),h.rotate(Re*Math.PI/3),h.beginPath(),h.moveTo(0,0),h.lineTo(0,-L),h.moveTo(-L*0.3,-L*0.72),h.lineTo(0,-L*0.48),h.lineTo(L*0.3,-L*0.72),h.stroke(),h.restore();h.restore()}let Je=(h,v,w,L,j)=>{h.fillStyle=j,h.beginPath(),h.moveTo(v-L*0.35,w-L*0.45),h.lineTo(v+L*0.5,w),h.lineTo(v-L*0.35,w+L*0.45),h.closePath(),h.fill()},Ue=(h,v,w,L,j)=>{h.fillStyle=j,h.beginPath(),h.moveTo(v,w-L*0.55),h.lineTo(v+L*0.45,w),h.lineTo(v,w+L*0.55),h.lineTo(v-L*0.45,w),h.closePath(),h.fill()};function wt(h,v=256){let[w,L]=pe(v,v),j=L.createRadialGradient(v/2,v/2,0,v/2,v/2,v/2);return h.forEach(([se,Re])=>j.addColorStop(se,Re)),L.fillStyle=j,L.fillRect(0,0,v,v),ye(w,!1)}let an=wt([[0,"rgba(255,255,255,1)"],[0.25,"rgba(255,255,255,.45)"],[0.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),Fn=wt([[0,"rgba(0,0,0,.9)"],[0.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function Fr(h,v,w,L){let[j,se]=pe(h,v);return se.shadowColor="#ffffff",se.shadowBlur=w*0.8,se.strokeStyle="#ffffff",se.lineWidth=3,ge(se,w,w,h-w*2,v-w*2,L),se.stroke(),se.stroke(),ye(j,!1)}let Yn={cardFrame:Fr(256,160,16,30),phoneFrame:Fr(256,530,12,40),holoFrame:(()=>{let[h,v]=pe(256,512);return v.fillStyle="rgba(255,255,255,.08)",ge(v,4,4,248,504,20),v.fill(),v.strokeStyle="#fff",v.lineWidth=3,v.stroke(),ye(h,!1)})(),roundA:(()=>{let[h,v]=pe(256,154);return v.fillStyle="#000",v.fillRect(0,0,256,154),v.fillStyle="#fff",ge(v,0,0,256,154,30),v.fill(),ye(h,!1)})(),snowMask:(()=>{let[h,v]=pe(256,256);return v.fillStyle="#000",v.fillRect(0,0,256,256),vt(v,128,128,92,"#ffffff",15),ye(h,!1)})(),bar:(()=>{let[h,v]=pe(256,8),w=v.createLinearGradient(0,0,256,0);return w.addColorStop(0,"#8f7dff"),w.addColorStop(1,"#5ee7ff"),v.fillStyle=w,v.fillRect(0,0,256,8),ye(h)})()},Hs=3.103030303030303;function Ha(h){let v=h.createLinearGradient(0,0,204.8,1083);v.addColorStop(0,"#141a33"),v.addColorStop(0.6,"#0a0d1a"),v.addColorStop(1,"#121a33"),h.fillStyle=v,h.fillRect(0,0,512,1083);let w=Hs;h.fillStyle="#e9edff",h.textBaseline="middle",h.font=Ae(600,10*w),h.fillText("9:41",20*w,17*w);for(let L=0;L<4;L++)ge(h,(118+L*4)*w,(18-L*1.4)*w,2.6*w,(2+L*1.4)*w,0.6*w),h.fill();h.strokeStyle="rgba(233,237,255,.7)",h.lineWidth=0.8*w,ge(h,138*w,13.5*w,15*w,7*w,2*w),h.stroke(),ge(h,139.4*w,14.9*w,9.5*w,4.2*w,1.2*w),h.fill(),ge(h,153.6*w,15.8*w,1.2*w,2.4*w,0.5*w),h.fill()}let[Wi,Wa]=pe(512,1083),Or=ye(Wi);function Va(){let h=Wa,v=Hs;Ha(h),h.textBaseline="top",h.fillStyle="rgba(233,237,255,.8)",h.font=Ae(600,10*v),h.fillText("Ice Update",16*v,31*v),vt(h,512-18*v,36*v,5*v,"rgba(233,237,255,.8)",1.2*v),h.fillStyle="rgba(233,237,255,.66)",h.fillText("Gold · XAUUSD",16*v,47*v);let w=q[ne];if(h.textBaseline="bottom",h.font=Ae(600,8*v),h.fillStyle="rgba(233,237,255,.5)",w)h.fillText("Replay of real gold · "+e.dateOf(w.t),16*v,1083-9*v);Or.needsUpdate=!0}let[Br,ll]=pe(512,1083),zr=ye(Br);function Ws(){let h=ll,v=Hs;Ha(h),h.textBaseline="top",h.fillStyle="#e9edff",h.font=Ae(800,20*v),h.fillText("Brokers",16*v,36*v),h.fillStyle="rgba(233,237,255,.66)",h.font=Ae(600,10*v),h.fillText("8 trusted brokers",16*v,62*v),zr.needsUpdate=!0}let[ih,cl]=pe(512,133),kr=ye(ih,!0,!1),Vs="—",Xa="",Xs="#3ee6a4",Gr=!0,M=0,[O,Z]=pe(512,512),X=ye(O,!0,!0);function Y(){let h=Z;h.clearRect(0,0,512,512),h.textAlign="center",h.textBaseline="middle",h.shadowColor="rgba(255,190,100,.7)",h.shadowBlur=16,h.font="700 25px Inter, system-ui, sans-serif",h.fillStyle="rgba(255,236,200,.9)",h.fillText("GOLD · XAUUSD",256,168),h.font="800 88px Inter, system-ui, sans-serif",h.fillStyle="#fff8ea",h.fillText(Vs,256,246),h.font="700 30px Inter, system-ui, sans-serif",h.fillStyle=Xs,h.fillText(Xa,256,312);let v=q[ne].b.slice(0,Math.max(2,V)),w=Math.min(...v.map((se)=>se[2])),L=Math.max(...v.map((se)=>se[1])),j=v.length;h.shadowBlur=12,h.shadowColor=Xs,h.strokeStyle=Xs,h.lineWidth=4,h.lineJoin="round",h.beginPath(),v.forEach((se,Re)=>{let qe=166+Re/Math.max(1,q[ne].b.length-1)*180,Pe=392-(se[3]-w)/Math.max(0.01,L-w)*46;Re?h.lineTo(qe,Pe):h.moveTo(qe,Pe)}),h.stroke(),h.shadowBlur=0,X.needsUpdate=!0}function Ee(){let h=cl,v=Hs;if(h.clearRect(0,0,512,133),h.textBaseline="top",h.font=Ae(800,22*v),h.fillStyle="#ffffff",h.fillText(Vs,16*v,2*v),h.font=Ae(600,10*v),h.fillStyle=Xs,h.fillText(Xa,16*v,29*v),kr.needsUpdate=!0,Gr=!1,m)Y()}let[Ve,Ce]=pe(512,680),Fe=ye(Ve),rt=[],pt=A.map(([h,v],w)=>{let L=new Image,j=new wn(L);return j.colorSpace=Go,j.anisotropy=he,L.onload=()=>{j.needsUpdate=!0;try{u.initTexture(j)}catch(se){}Pt()},L.src=C(v),rt[w]=L,j});function Pt(){let h=Ce;h.clearRect(0,0,512,680),rt.forEach((se,Re)=>{if(!se||!se.complete||!se.naturalWidth)return;let qe=Re%2*274.432,Pe=Math.floor(Re/2)*179.15306666666666;h.save(),ge(h,qe,Pe,237.568,142.5408,26),h.clip(),h.drawImage(se,qe,Pe,237.568,142.5408),h.restore()}),Fe.needsUpdate=!0}let[$e,Rt]=pe(512,123),ln=ye($e,!0,!1),St={e:0,msg:"",dirty:!0};function Qt(h=0){let v=Rt,L=s(St.e,0,1.2),j=n(53,148,L)*3.4133333333333336,se=n(15.5,30,Math.min(1,L))*3.4133333333333336;if(v.clearRect(0,0,512,123),ge(v,256-j/2,61.5-se/2,j,se,se/2),v.fillStyle="#000",v.fill(),L>0.55){let Re=s((L-0.55)/0.4,0,1);v.globalAlpha=Re,v.textBaseline="middle";let qe=256-j/2+47.78666666666667;v.fillStyle="#f3c969",v.beginPath(),v.arc(qe,61.5,(2.2+0.6*Math.sin(h*6))*3.4133333333333336,0,Math.PI*2),v.fill(),v.font=Ae(700,29.013333333333335),v.fillText(St.msg.startsWith("Gold")?"LIVE":"ICE",qe+20.48,62),v.fillStyle="#ffffff",v.font=Ae(600,30.720000000000002),v.textAlign="right",v.fillText(St.msg,256+j/2-40.96,62),v.textAlign="left",v.globalAlpha=1}ln.needsUpdate=!0,St.dirty=!1}let[En,Xe]=pe(384,288),Sn=ye(En,!0,!1);function Ht(h){let v=q[ne];if(!v)return;let w=Xe,L=384,j=288,se=v.b.slice(0,V),Re=v.b.length,qe=2.526315789473684,Pe=1/0,xe=-1/0;v.b.forEach((sn)=>{Pe=Math.min(Pe,sn[2]),xe=Math.max(xe,sn[1])});let gt=(sn)=>6*qe+(xe-sn)/(xe-Pe)*(j-12*qe),et=L/Re;w.clearRect(0,0,L,j),w.strokeStyle="rgba(255,255,255,.07)",w.lineWidth=2;for(let sn=1;sn<4;sn++)w.beginPath(),w.moveTo(0,j*sn/4),w.lineTo(L,j*sn/4),w.stroke();se.forEach(([sn,vi,Ut,Jt],Xt)=>{let dn=Xt===se.length-1,ni=dn?h:1,Cn=et*Xt+et/2,Jn=Jt>=sn?"#3ee6a4":"#ff6a86",yi=gt(Math.min(sn,Jt)),Ln=gt(Math.max(sn,Jt)),gn=gt(Ut),li=gt(vi);w.globalAlpha=dn?0.4+0.6*ni:1,w.strokeStyle=w.fillStyle=Jn,w.lineWidth=2,w.beginPath(),w.moveTo(Cn,gn),w.lineTo(Cn,gn-(gn-li)*ni),w.stroke();let Es=Math.max(3,yi-Ln)*ni;w.fillRect(Cn-et*0.32,yi-Es,et*0.64,Es),w.globalAlpha=1});let Vt=se[se.length-1][3],Nt=v.b[0][0],nn=Vt-Nt;w.setLineDash([6,6]),w.strokeStyle="rgba(255,255,255,.3)",w.lineWidth=2,w.beginPath(),w.moveTo(0,gt(Vt)),w.lineTo(L,gt(Vt)),w.stroke(),w.setLineDash([]),Sn.needsUpdate=!0;let un=Q==null?Vt:Q;if(Vs="$"+(un+(Vt-un)*t(h)).toFixed(2),h>=1)Q=Vt;if(Xa=(nn>=0?"▲ +":"▼ ")+nn.toFixed(2)+" today",Xs=nn>=0?"#3ee6a4":"#ff6a86",Gr=!0,St.e>0.5&&St.msg.startsWith("Gold"))St.msg="Gold "+Vs,St.dirty=!0}let Ri=3.4594594594594597,[Rn,Hr]=pe(512,173),ai=ye(Rn);function Vi(){let h=Hr,v=Ri;h.clearRect(0,0,512,173),ge(h,0,0,512,173,14*v),h.fillStyle="rgba(246,246,250,.96)",h.fill(),ge(h,12*v,10*v,30*v,30*v,10*v),h.fillStyle="#6a4cff",h.fill(),Je(h,27*v,25*v,13*v,"#fff"),h.textBaseline="top",h.fillStyle="#17132a",h.font=Ae(600,10.5*v),h.fillText("Lesson 12",52*v,9*v),h.fillStyle="#6a6480",h.font=Ae(500,10*v),h.fillText("Support and resistance",52*v,22*v),ge(h,52*v,37*v,84*v,4*v,2*v),h.fillStyle="#e4e1f2",h.fill(),ai.needsUpdate=!0}let[zt,xn]=pe(512,173),Wn=ye(zt,!0,!1),$t="",cn=!1,Qn=-1;function Xi(h=0){let v=xn,w=Ri;if(v.clearRect(0,0,512,173),ge(v,0,0,512,173,14*w),v.fillStyle="rgba(246,246,250,.96)",v.fill(),ge(v,12*w,10*w,30*w,30*w,10*w),v.fillStyle="#17132a",v.fill(),vt(v,27*w,25*w,8*w,"#fff",1.8*w),v.textBaseline="top",v.fillStyle="#17132a",v.font=Ae(600,10.5*w),v.fillText("Ask Ice",52*w,11*w),v.fillStyle="#6a6480",v.font=Ae(500,10*w),cn){v.fillText("Ice is typing",52*w,25*w);let L=52*w+v.measureText("Ice is typing ").width;for(let j=0;j<3;j++){let se=Math.max(0,Math.sin(h*7-j*0.9));v.globalAlpha=0.4+0.6*se,v.beginPath(),v.arc(L+j*7*w,31*w-se*2*w,1.7*w,0,Math.PI*2),v.fill()}v.globalAlpha=1}else{let L=$t;while(L.length>1&&v.measureText(L).width>90*w)L=L.slice(0,-1);v.fillText(L,52*w,25*w)}Wn.needsUpdate=!0}function nf([h,v,w,L,j]){let[Pe,xe]=pe(660,120);ge(xe,2,2,656,116,36),xe.fillStyle="rgba(24,26,40,.95)",xe.fill(),xe.strokeStyle="rgba(255,255,255,.12)",xe.lineWidth=2,xe.stroke(),ge(xe,24,28,64,64,20),xe.fillStyle=h,xe.fill();let gt=56,et=60;if(v==="play")Je(xe,gt,et,26,"#fff");else if(v==="diamond")Ue(xe,gt,et,28,"#fff");else vt(xe,gt,et,16,"#fff",4.4);return xe.textBaseline="alphabetic",xe.fillStyle="#f1f2ff",xe.font=Ae(600,24),xe.fillText(w,108,54),xe.fillStyle="#9aa0c2",xe.font=Ae(500,22),xe.fillText(L,108,86),xe.fillStyle="#8a85a0",xe.font=Ae(500,20),xe.textAlign="right",xe.fillText(j,636,44),xe.textAlign="left",ye(Pe)}let hl=T.map(nf);function sf(){Va(),Ws(),Vi(),Xi(),Ht(1),Ee(),Pt(),Qt(),T.forEach((h,v)=>{let w=nf(h);hl[v].image=w.image,hl[v].needsUpdate=!0,w.dispose()})}if(sf(),document.fonts&&document.fonts.ready)document.fonts.ready.then(sf);let gi=(h)=>new it(6219775).multiplyScalar(h),ul=(h)=>new it(16761946).multiplyScalar(h),At={titanium:new Hn({color:9211802,metalness:1,roughness:0.3,envMapIntensity:1}),band:new Hn({color:1842466,metalness:0.1,roughness:0.6}),backGlass:new Hn({color:3882571,metalness:0,roughness:0.48,envMapIntensity:1.05}),bump:new Hn({color:3816777,metalness:0,roughness:0.14,envMapIntensity:1.15}),lensRing:new Hn({color:10790834,metalness:1,roughness:0.14,envMapIntensity:1.1}),lensGlass:new Cr({color:329224,metalness:0,roughness:0.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new Hn({color:131587,roughness:0.1,metalness:0,emissive:1120836,emissiveIntensity:0.5}),dark:new Hn({color:328967,roughness:0.4,metalness:0}),flash:new Ot({color:new it(16774108)}),logo:new Hn({color:13948896,metalness:1,roughness:0.1,envMapIntensity:1.3,alphaMap:Yn.snowMask,alphaTest:0.45}),scrA:new Ot({map:Or}),scrB:new Ot({map:zr,transparent:!0,opacity:0,depthWrite:!1}),price:new Ot({map:kr,transparent:!0,depthWrite:!1}),island:new Ot({map:ln,transparent:!0,depthWrite:!1}),mini:new Ot({map:Fe,transparent:!0,opacity:0,depthWrite:!1}),chart:new Ot({map:Sn,transparent:!0,depthWrite:!1}),lesson:new Ot({map:ai,transparent:!0,depthWrite:!1}),ask:new Ot({map:Wn,transparent:!0,depthWrite:!1}),bar:new Ot({map:Yn.bar,transparent:!0,depthWrite:!1}),glow:new Ot({color:new it(13221119),transparent:!0,opacity:0,blending:Yt,depthWrite:!1}),glass:new Hn({color:0,metalness:0,roughness:0.05,envMapIntensity:1.2,transparent:!0,blending:Yt,depthWrite:!1}),scan:new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new Hn({color:15317321,metalness:1,roughness:0.24,envMapIntensity:1.25}),sweep:new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uS:{value:-1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}"})},Cg=new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uO:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=${m?"mix(vec3(1.,.6,.2),vec3(1.,.86,.5),.5+.5*sin(a*2.+uT*.1))":"mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1))"};
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`}),sh={};[["up",6219775],["dn",16738984]].forEach(([h,v])=>{let w=new it(v);sh[h]={fill:new Ot({color:w.clone().multiplyScalar(0.9),transparent:!0,opacity:0.22,blending:Yt,depthWrite:!1}),edge:new Ua({color:w.clone().multiplyScalar(1.6),transparent:!0,opacity:0.9,blending:Yt,depthWrite:!1}),wick:new Ot({color:w.clone().multiplyScalar(1.3),transparent:!0,opacity:0.85,blending:Yt,depthWrite:!1})}});let dl={up:new Hn({color:3136668,emissive:3136668,emissiveIntensity:0.45,roughness:0.35,metalness:0.25}),dn:new Hn({color:15751039,emissive:15751039,emissiveIntensity:0.45,roughness:0.35,metalness:0.25})},jn=1600,Ke={pos:new Float32Array(jn*3),vel:new Float32Array(jn*3),col:new Float32Array(jn*3),size:new Float32Array(jn),alpha:new Float32Array(jn),life:new Float32Array(jn),max:new Float32Array(jn),drag:new Float32Array(jn),grav:new Float32Array(jn),s0:new Float32Array(jn),kind:new Float32Array(jn),head:0,dirtyCol:!1},qs=new rn,On={v:new at(Ke.vel,3),p:new at(Ke.pos,3),c:new at(Ke.col,3),s:new at(Ke.size,1),a:new at(Ke.alpha,1)};Object.values(On).forEach((h)=>h.setUsage(Ar)),Ke.vel=On.v.array,Ke.pos=On.p.array,Ke.col=On.c.array,Ke.size=On.s.array,Ke.alpha=On.a.array,qs.setAttribute("position",On.p),qs.setAttribute("color",On.c),qs.setAttribute("size",On.s),qs.setAttribute("alpha",On.a),qs.setAttribute("vel",On.v);let rh=`attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;uniform float uRef;uniform float uFY;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;if(uRef>.5){float hh=position.y-uFY;vA*=hh>0.?exp(-hh/240.)*.4:0.;}if(vA<.015){gl_PointSize=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(90.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,ah=`varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`,Ys=new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uD:{value:ot},uRes:{value:new fe(800,1600)},uSt:{value:0.055},uRef:{value:0},uFY:{value:0}},vertexShader:rh,fragmentShader:ah}),rf=new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uD:Ys.uniforms.uD,uRes:Ys.uniforms.uRes,uSt:Ys.uniforms.uSt,uRef:{value:1},uFY:{value:0}},vertexShader:rh,fragmentShader:ah}),qa=new ys(qs,Ys);qa.frustumCulled=!1,qa.renderOrder=50,qa.visible=!1,Mt.add(qa);let qi=new ys(qs,rf);qi.frustumCulled=!1,qi.renderOrder=49,qi.matrixAutoUpdate=!1,qi.visible=!1,Mt.add(qi);let Zn={gold:[1,0.78,0.35],cyan:[0.37,0.9,1],violet:[0.62,0.52,1],pink:[1,0.42,0.66],white:[1,1,1],green:[0.2,0.95,0.6],amber:[1,0.58,0.18],instagram:[1,0.3,0.55],facebook:[0.2,0.55,1],youtube:[1,0.25,0.25],whatsapp:[0.2,0.9,0.45],telegram:[0.25,0.7,1]};function Wr(h,v,w,L,j,se,Re,qe,Pe,xe=2,gt=0,et=1.5,Vt=0){if(m&&(Pe===Zn.cyan||Pe===Zn.violet||Pe===Zn.green||Pe===Zn.pink))Pe=Math.random()<0.55?Zn.gold:Zn.amber;let Nt=Ke.head;Ke.head=(Ke.head+1)%jn;let nn=Nt*3;Ke.pos[nn]=h,Ke.pos[nn+1]=v,Ke.pos[nn+2]=w,Ke.vel[nn]=L,Ke.vel[nn+1]=j,Ke.vel[nn+2]=se,Ke.col[nn]=Pe[0]*et,Ke.col[nn+1]=Pe[1]*et,Ke.col[nn+2]=Pe[2]*et,Ke.life[Nt]=0,Ke.max[Nt]=Re,Ke.drag[Nt]=xe,Ke.grav[Nt]=gt,Ke.s0[Nt]=qe,Ke.size[Nt]=qe,Ke.alpha[Nt]=0,Ke.kind[Nt]=Vt,Ke.dirtyCol=!0}function ei(h,v,w={}){if(l)return;let{speed:L=320,life:j=[0.6,1.3],size:se=[2.5,6],pal:Re=["gold","cyan","violet"],drag:qe=2.4,grav:Pe=160,hdr:xe=1.5}=w,gt=te?Math.ceil(v*0.4):v;for(let et=0;et<gt;et++){let Vt=Math.random()*2-1,Nt=Math.random()*Math.PI*2,nn=Math.sqrt(1-Vt*Vt),un=L*(0.35+Math.random()*0.65);Wr(h.x,h.y,h.z,nn*Math.cos(Nt)*un,Vt*un,nn*Math.sin(Nt)*un,n(j[0],j[1],Math.random()),n(se[0],se[1],Math.random())*P,Zn[Re[Math.random()*Re.length|0]],qe,Pe,xe)}}function Ig(h){let v=0;for(let w=0;w<jn;w++){if(Ke.max[w]<=0)continue;v++,Ke.life[w]+=h;let L=Ke.life[w]/Ke.max[w],j=w*3;if(L>=1){Ke.max[w]=0,Ke.alpha[w]=0,Ke.size[w]=0,Ke.vel[j]=Ke.vel[j+1]=Ke.vel[j+2]=0;continue}let se=Math.exp(-Ke.drag[w]*h);if(Ke.vel[j]*=se,Ke.vel[j+1]=Ke.vel[j+1]*se-Ke.grav[w]*h,Ke.vel[j+2]*=se,Ke.pos[j]+=Ke.vel[j]*h,Ke.pos[j+1]+=Ke.vel[j+1]*h,Ke.pos[j+2]+=Ke.vel[j+2]*h,Ke.kind[w]===1)Ke.alpha[w]=Math.min(1,L*5)*(0.45+0.45*L)*Math.min(1,(1-L)*7),Ke.size[w]=Ke.s0[w]*(1+L*0.5);else Ke.alpha[w]=Math.min(1,L*12)*Math.pow(1-L,1.4),Ke.size[w]=Ke.s0[w]*(1-L*0.45)}if(v)On.v.needsUpdate=!0,On.p.needsUpdate=!0,On.s.needsUpdate=!0,On.a.needsUpdate=!0;if(Ke.dirtyCol)On.c.needsUpdate=!0,Ke.dirtyCol=!1;if(qa.visible=v>0,qi.visible=v>0&&!te,qi.visible)qi.matrix.copy(Vr),qi.matrixWorldNeedsUpdate=!0,rf.uniforms.uFY.value=ct}let oh={uT:{value:0},uW:{value:new on(-9,-9,-9,-9)}},fl=new ze(new tn(7000,7000),new Kt({transparent:!0,depthWrite:!1,uniforms:oh,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float uT;uniform vec4 uW;varying vec3 vW;void main(){float d=length(vW.xz);
      vec2 g=vW.xz/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));
      float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){wave+=exp(-pow((d-age*620.)/55.,2.))*(1.-age/2.4);}}
      vec3 lc=${m?"vec3(1.,.68,.26)":"mix(vec3(.56,.49,1.),vec3(.37,.9,1.),.5+.5*sin(vW.x*.004+vW.z*.003))"};
      vec3 col=${m?"vec3(.007,.004,.002)+vec3(.1,.065,.025)*exp(-d*d/90000.)+lc*line*fl*(.045+wave*1.5)+lc*wave*fl*.12":"vec3(.005,.005,.012)+vec3(.05,.047,.09)*exp(-d*d/90000.)+lc*line*fl*(.2+wave*1.8)+lc*wave*fl*.1"};
      gl_FragColor=vec4(col,max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}`}));fl.rotation.x=-Math.PI/2,fl.renderOrder=1,Mt.add(fl);let Vr=new Gt,qt=new Nn;Mt.add(qt);let lh=[],pl=[],ht=(h)=>(pl.push(h),h),Wt=(h)=>(pl.push(h),h);function Ya(h,v,w,L){let j=document.createElement("canvas");j.width=h,j.height=v;let se=j.getContext("2d");w(se,h,v);let Re=se.getImageData(0,0,h,v).data,qe=se.createImageData(h,v),Pe=qe.data,xe=(gt,et)=>Re[(Math.min(v-1,Math.max(0,et))*h+(gt+h)%h)*4]/255;for(let gt=0;gt<v;gt++)for(let et=0;et<h;et++){let Vt=(xe(et+1,gt)-xe(et-1,gt))*L,Nt=(xe(et,gt+1)-xe(et,gt-1))*L,nn=Math.hypot(Vt,Nt,1),un=(gt*h+et)*4;Pe[un]=(-Vt/nn*0.5+0.5)*255,Pe[un+1]=(Nt/nn*0.5+0.5)*255,Pe[un+2]=(1/nn*0.5+0.5)*255,Pe[un+3]=255}return se.putImageData(qe,0,0),ye(j,!1)}function af(h,v,w,L,j){h.save(),h.translate(v,v),h.fillStyle="#dcdcdc",h.font=`800 ${j}px Arial, sans-serif`,h.textAlign="center",h.textBaseline="middle";for(let se=0;se<L.length;se++)h.save(),h.rotate(se/L.length*Math.PI*2),h.translate(0,-w),h.fillText(L[se],0,0),h.restore();h.restore()}function of(h,v,w,L,j){for(let se=0;se<L;se++){let Re=se/L*Math.PI*2;h.fillStyle="#b4b4b4",h.beginPath(),h.arc(v+Math.cos(Re)*w,v+Math.sin(Re)*w,j,0,7),h.fill()}}let lf=null,Pg=()=>lf||(lf={front:Ya(640,640,(h,v)=>{let w=v/2;h.fillStyle="#000",h.fillRect(0,0,v,v),h.save(),h.translate(w,w);for(let L=0;L<200;L++)h.rotate(Math.PI/100),h.fillStyle=L%2?"#161616":"#030303",h.fillRect(0,-1.3,w*0.7,2.6);h.restore(),h.filter="blur(1px)",h.strokeStyle="#a0a0a0",h.lineWidth=5,h.beginPath(),h.arc(w,w,w*0.71,0,7),h.stroke(),of(h,w,w*0.955,90,4),af(h,w,w*0.835,"ICE UPDATE • FREE TRADING LESSONS • REAL GOLD • ",33)},6),back:Ya(640,640,(h,v)=>{let w=v/2;h.fillStyle="#000",h.fillRect(0,0,v,v),h.save(),h.translate(w,w);for(let L=0;L<48;L++)h.rotate(Math.PI/24),h.fillStyle="#121212",h.beginPath(),h.moveTo(0,0),h.lineTo(w*0.7,-6),h.lineTo(w*0.7,6),h.fill();h.restore(),h.filter="blur(1.2px)",h.fillStyle="#e6e6e6",h.textAlign="center",h.textBaseline="middle",h.font="700 270px Georgia, serif",h.fillText("❄",w,w*0.96),h.strokeStyle="#a0a0a0",h.lineWidth=5,h.beginPath(),h.arc(w,w,w*0.71,0,7),h.stroke(),of(h,w,w*0.955,90,4),af(h,w,w*0.835,"LEARN • PRACTISE • GROW • ICE UPDATE • ",33)},6),edge:Ya(1024,8,(h,v,w)=>{for(let L=0;L<v;L++){let j=128+127*Math.sin(L/v*Math.PI*2*150);h.fillStyle=`rgb(${j},${j},${j})`,h.fillRect(L,0,1,w)}},3)}),cf=null,hf=()=>cf||(cf={face:Ya(256,256,(h,v)=>{h.fillStyle="#000",h.fillRect(0,0,v,v),h.filter="blur(1.5px)",h.fillStyle="#fff",h.beginPath(),h.arc(128,128,126,0,7),h.fill(),h.fillStyle="#1a1a1a",h.beginPath(),h.arc(128,128,110,0,7),h.fill(),h.strokeStyle="#707070",h.lineWidth=3,h.beginPath(),h.arc(128,128,101,0,7),h.stroke();for(let w=0;w<48;w++){let L=w/48*Math.PI*2;h.fillStyle="#888",h.beginPath(),h.arc(128+Math.cos(L)*93,128+Math.sin(L)*93,2.2,0,7),h.fill()}h.fillStyle="#f0f0f0",h.textAlign="center",h.textBaseline="middle",h.font="700 88px Georgia, serif",h.fillText("❄",128,112),h.font="800 34px Arial, sans-serif",h.fillText("ICE",128,178)},5),edge:Ya(512,8,(h,v,w)=>{for(let L=0;L<v;L++){let j=128+127*Math.sin(L/v*Math.PI*2*90);h.fillStyle=`rgb(${j},${j},${j})`,h.fillRect(L,0,1,w)}},3)}),hn=(h,v)=>(h.add(v),lh.push(v),v);function ml(h,v,w){let L=new Fa,j=-h/2,se=-v/2;return L.moveTo(j+w,se),L.lineTo(j+h-w,se),L.absarc(j+h-w,se+w,w,-Math.PI/2,0,!1),L.lineTo(j+h,se+v-w),L.absarc(j+h-w,se+v-w,w,0,Math.PI/2,!1),L.lineTo(j+w,se+v),L.absarc(j+w,se+v-w,w,Math.PI/2,Math.PI,!1),L.lineTo(j,se+w),L.absarc(j+w,se+w,w,Math.PI,Math.PI*1.5,!1),L}function Lg(h,v,w){let L=new $o(ml(h,v,w),14),j=L.attributes.position,se=L.attributes.uv;for(let Re=0;Re<j.count;Re++)se.setXY(Re,j.getX(Re)/h+0.5,j.getY(Re)/v+0.5);return se.needsUpdate=!0,L}let vn,pn,oi,Za,Ss=[],kt={},Ja,gl=[],Xr=null,Zs,Js,_i,qr=[],ch=[],rS=[],$s=[],Ks=null,Ci=null,_l=[],ti=null,Yr=null,xi=null,Yi=null,Zr=[],hh=[],xl=0,Jr=10,uh=140,uf=24,$a=[],Ka=!1,Qs=null,$r=null,js=null,df=[],er,Qa,ja,eo,Kr,to,vl,Zi,tr,Ji,nr=20,ff=60,pf=Array.from({length:ff},()=>({p:new U,v:new U,r:new U,w:new U,age:9,life:0,fy:0}));function mf(){lh.forEach((Me)=>Me.parent&&Me.parent.remove(Me)),lh=[],pl.forEach((Me)=>Me.dispose&&Me.dispose()),pl=[],P=Math.min(ke/390,Le/800,1.6),le=172*P,ve=356*P,Ne=15*P,Ye=3.5*P,Qe=30*P,bt=Ne/2,qt.position.y=Le*0.03,ct=qt.position.y-ve/2-80*P,Vr.makeTranslation(0,ct,0).multiply(new Gt().makeScale(1,-1,1)).multiply(new Gt().makeTranslation(0,-ct,0)),fl.position.y=ct,vn=hn(qt,new Nn),vn.rotation.order="XZY",pn=new Nn,vn.add(pn);let h=4*P,v=ht(new Er(ml(le,ve,Qe),{depth:Ne-2*h,bevelEnabled:!0,bevelThickness:h,bevelSize:Ye,bevelOffset:-Ye,bevelSegments:5,curveSegments:14}));v.translate(0,0,-(Ne-2*h)/2),Za=new ze(v,[At.backGlass,At.titanium]),pn.add(Za);let w=ht(new Kn(1.4*P,1.3*P,Ne*0.62)),L=ht(new Kn(1.3*P,1.4*P,Ne*0.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([Me,xt])=>{let mt=new ze(w,At.band);mt.position.set(Me*(le/2+0.05*P),xt*(ve/2-46*P),0),pn.add(mt)}),[[-1,-1],[1,-1]].forEach(([Me,xt])=>{let mt=new ze(L,At.band);mt.position.set(Me*(le/2-34*P),xt*(ve/2+0.05*P),0),pn.add(mt)});let j=(Me,xt,mt)=>{let W=new ze(ht(new ol(2.4*P,Me*P,5.5*P,2,1*P)),At.titanium);W.position.set(xt,mt,0),pn.add(W)};j(32,le/2+0.5*P,ve*0.16),j(22,-le/2-0.5*P,ve*0.26),j(22,-le/2-0.5*P,ve*0.14),j(12,-le/2-0.5*P,ve*0.36);let se=new ze(ht(new ol(14*P,1.2*P,4*P,2,0.5*P)),At.dark);se.position.set(0,-ve/2+0.2*P,0),pn.add(se);let Re=ht(new Ei(0.9*P,0.9*P,1.2*P,10));for(let Me=0;Me<6;Me++){let xt=new ze(Re,At.dark);xt.position.set((18+Me*3.4)*P,-ve/2+0.2*P,0),pn.add(xt);let mt=xt.clone();mt.position.x*=-1,pn.add(mt)}let qe=le-2*Ye,Pe=ve-2*Ye,xe=Qe-Ye,gt=ht(Lg(qe,Pe,xe)),et=(Me)=>ve/2-Ye-Me*P;kt.A=new ze(gt,At.scrA),kt.A.position.z=bt+0.2*P,pn.add(kt.A),kt.B=new ze(gt,At.scrB),kt.B.position.z=bt+0.3*P,kt.B.renderOrder=2,pn.add(kt.B);let Vt=qe*133/512;kt.price=new ze(ht(new tn(qe,Vt)),At.price),kt.price.position.set(0,et(60)-Vt/2,bt+0.35*P),kt.price.renderOrder=2,pn.add(kt.price);let Nt=qe*0.84*680/512;kt.mini=new ze(ht(new tn(qe*0.84,Nt)),At.mini),kt.mini.position.set(0,et(84)-Nt/2,bt+0.4*P),kt.mini.renderOrder=3,pn.add(kt.mini),kt.island=new ze(ht(new tn(150*P,36*P)),At.island),kt.island.position.set(0,et(17),bt+0.45*P),kt.island.renderOrder=4,pn.add(kt.island),kt.scan=new ze(gt,At.scan),kt.scan.position.z=bt+0.5*P,kt.scan.renderOrder=5,pn.add(kt.scan),kt.glow=new ze(gt,At.glow),kt.glow.position.z=bt+0.55*P,kt.glow.renderOrder=5,pn.add(kt.glow),kt.glass=new ze(gt,At.glass),kt.glass.position.z=bt+1.9*P,kt.glass.renderOrder=12,pn.add(kt.glass),kt.sweep=new ze(gt,At.sweep),kt.sweep.position.z=bt+2*P,kt.sweep.renderOrder=13,pn.add(kt.sweep),Ss=[["chart",152,114,161,At.chart],["lesson",148,50,253.5,At.lesson],["ask",148,50,311.5,At.ask]].map(([Me,xt,mt,W,me],_e)=>{let nt=xt*P,Et=mt*P,Lt=new Nn;Lt.position.set(0,et(W),bt+(0.8+_e*0.25)*P);let Ft=new ze(ht(new tn(nt,Et)),me);Ft.renderOrder=6+_e,Lt.add(Ft),vn.add(Lt);let bn=null;if(_e)bn=new ze(ht(new tn(nt*1.15,Et*1.5)),Wt(new Ot({map:Fn,transparent:!0,opacity:0,depthWrite:!1}))),bn.position.set(0,et(W)-4*P,bt+0.42*P),bn.renderOrder=3,vn.add(bn);return{grp:Lt,mesh:Ft,w:nt,h:Et,shadow:bn,i:_e}});let nn=84*P,un=ht(new tn(nn,4*P));un.translate(nn/2,0,0),Ja=new ze(un,At.bar),Ja.position.set(-74*P+52*P,25*P-39*P,0.3*P),Ja.renderOrder=10,Ss[1].grp.add(Ja);let rr=-Ne/2,sn=new Nn;sn.position.set(le/2-47*P,ve/2-47*P,rr),pn.add(sn);let vi=ht(new Er(ml(70*P,70*P,22*P),{depth:1.2*P,bevelEnabled:!0,bevelThickness:1.4*P,bevelSize:1.4*P,bevelOffset:-1.4*P,bevelSegments:4,curveSegments:12}));vi.translate(0,0,-2.6*P),sn.add(new ze(vi,At.bump));let Ut=-4*P,Jt=ht(new Ei(10.5*P,10.5*P,2.4*P,40));Jt.rotateX(Math.PI/2);let Xt=ht(new ki(8.3*P,40)),dn=ht(new ki(3.4*P,28)),ni=ht(new ki(3*P,24)),Cn=ht(new ki(1*P,12));[[12,12],[-14,12],[12,-14]].forEach(([Me,xt])=>{let mt=new ze(Jt,At.lensRing);mt.position.set(Me*P,xt*P,Ut-1.2*P),sn.add(mt);let W=new ze(Xt,At.lensGlass);W.position.set(Me*P,xt*P,Ut-2.45*P),W.rotation.y=Math.PI,sn.add(W);let me=new ze(dn,At.pupil);me.position.set(Me*P,xt*P,Ut-2.5*P),me.rotation.y=Math.PI,sn.add(me)});let Jn=new ze(ht(new ki(3.6*P,24)),At.flash);Jn.position.set(-14*P,-6*P,Ut-0.1*P),Jn.rotation.y=Math.PI,sn.add(Jn);let yi=new ze(ni,At.dark);yi.position.set(-14*P,-18*P,Ut-0.1*P),yi.rotation.y=Math.PI,sn.add(yi);let Ln=new ze(Cn,At.dark);Ln.position.set(-1*P,-1*P,Ut-0.1*P),Ln.rotation.y=Math.PI,sn.add(Ln);let gn=new ze(ht(new tn(42*P,42*P)),At.logo);gn.position.set(0,-14*P,rr-0.15*P),gn.rotation.y=Math.PI,pn.add(gn),oi=hn(Mt,pn.clone(!0)),oi.matrixAutoUpdate=!1,oi.visible=!te,Kr=hn(Mt,new ze(ht(new tn(le*2.2,le*0.9)),Wt(new Ot({map:Fn,transparent:!0,opacity:0.6,depthWrite:!1})))),Kr.rotation.x=-Math.PI/2,Kr.position.set(0,ct+0.5,0),Kr.renderOrder=3,to=hn(Mt,new ze(ht(new tn(le*3.4,le*1.4)),Wt(new Ot({map:an,color:new it(10463487).multiplyScalar(0.35),transparent:!0,opacity:0.8,blending:Yt,depthWrite:!1})))),to.rotation.x=-Math.PI/2,to.position.set(0,ct+0.8,0),to.renderOrder=4;let li=Le*1.5,Es=le*1.9;vl=hn(Mt,new ze(ht(new qo(Es,li,48,1,!0)),Wt(new Kt({transparent:!0,depthWrite:!1,blending:Yt,side:qn,uniforms:{uO:{value:1},uH:{value:li}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),vl.position.set(0,ct+li/2,-40*P),vl.renderOrder=8;let sa=300,ar=new Float32Array(sa*3),Rs=new Float32Array(sa);for(let Me=0;Me<sa;Me++)ar[Me*3]=(Math.random()-0.5)*ke*1.2,ar[Me*3+1]=ct+Math.random()*Le*1.4,ar[Me*3+2]=(Math.random()-0.5)*900,Rs[Me]=Math.random();let ji=ht(new rn);ji.setAttribute("position",new at(ar,3)),ji.setAttribute("seed",new at(Rs,1)),Zi=hn(Mt,new ys(ji,Wt(new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uF:{value:new U(0,0,0)},uFS:{value:0},uS:{value:1.6*ot},uFY:{value:ct},uHt:{value:Le*1.4},uR:{value:Es},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),Zi.frustumCulled=!1,Zi.renderOrder=9;let Cs=9,es=new Float32Array(Cs*3),Cl=new Float32Array(Cs);for(let Me=0;Me<Cs;Me++)es[Me*3]=(Me%2?1:-1)*ke*(0.25+Math.random()*0.35),es[Me*3+1]=(Math.random()-0.3)*Le*0.9,es[Me*3+2]=450+Math.random()*350,Cl[Me]=Math.random();let Is=ht(new rn);Is.setAttribute("position",new at(es,3)),Is.setAttribute("seed",new at(Cl,1)),tr=hn(Mt,new ys(Is,Wt(new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uS:{value:70*ot},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),tr.frustumCulled=!1,tr.renderOrder=40;let or=Math.max(ke,Le)*1.1;if(ja=hn(qt,new ze(ht(new tn(or,or)),Wt(new Ot({map:an,color:new it(6969560).multiplyScalar(0.42),transparent:!0,opacity:0.8,blending:Yt,depthWrite:!1})))),ja.position.z=-320*P,eo=hn(qt,new ze(ht(new tn(le/0.906,ve/0.955)),Wt(new Ot({map:Yn.phoneFrame,color:gi(1.3),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})))),eo.position.z=30*P,gl=[],Xr=null,Zs=Js=_i=null,K){let Me=K.b.slice(-16),xt=Me.length,mt=1/0,W=-1/0;Me.forEach((Dn)=>{mt=Math.min(mt,Dn[2]),W=Math.max(W,Dn[1])}),_t=190*P;let me=_t/(W-mt),_e=ve-50*P,nt=_e/xt,Et=Math.min(15*P,nt*0.7),Lt=8*P;Zs=new ze(gt,Wt(new Ot({map:an,color:gi(0.8),transparent:!0,opacity:0,blending:Yt,depthWrite:!1}))),Zs.position.z=bt+1*P,Zs.renderOrder=13,vn.add(Zs),Js=new ze(ht(new tn(le-26*P,_e)),Wt(new Ot({map:Yn.holoFrame,color:gi(0.8),transparent:!0,opacity:0,blending:Yt,depthWrite:!1,side:qn}))),Js.renderOrder=14,vn.add(Js);let Ft=ht(new Kn(1,1,1)),bn=ht(new Oc(Ft));Me.forEach(([Dn,Ls,la,ci],uo)=>{let fo=ci>=Dn?sh.up:sh.dn,Pl=(Math.min(Dn,ci)-mt)*me,ca=Math.max(3*P,Math.abs(ci-Dn)*me),po=Math.max(2,(Ls-la)*me),is=new Nn;is.position.set(0,nt*(uo+0.5)-_e/2,bt+1*P),is.scale.z=0.001,is.visible=!1;let Ds=new ze(Ft,fo.fill);Ds.scale.set(Et,Et,ca),Ds.position.z=Lt+Pl+ca/2,Ds.renderOrder=15;let hr=new Xo(bn,fo.edge);hr.scale.copy(Ds.scale),hr.position.copy(Ds.position),hr.renderOrder=16;let ur=new ze(Ft,fo.wick);ur.scale.set(1.6*P,1.6*P,po),ur.position.z=Lt+((Ls+la)/2-mt)*me,ur.renderOrder=15,is.add(Ds,hr,ur),vn.add(is);let dr={grp:is,i:uo,top:Lt+(Ls-mt)*me,up:ci>=Dn,g:0,popped:!1};if(gl.push(dr),Ls===W)Xr=dr});let Mi=120,oa=new Float32Array(Mi*3),ho=new Float32Array(Mi);for(let Dn=0;Dn<Mi;Dn++)oa[Dn*3]=(Math.random()-0.5)*(qe-20*P),oa[Dn*3+1]=(Math.random()-0.5)*(ve-60*P),ho[Dn]=Math.random();let cr=ht(new rn);cr.setAttribute("position",new at(oa,3)),cr.setAttribute("seed",new at(ho,1)),_i=new ys(cr,Wt(new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uH:{value:_t},uZ0:{value:bt+2*P},uOp:{value:0},uS:{value:2.6*P*ot},uC:{value:gi(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),_i.frustumCulled=!1,_i.visible=!1,_i.renderOrder=17,vn.add(_i),r("hiv").textContent="$"+W.toFixed(2),r("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${e.dateOf(K.t)}.`}fn=Math.min(330,ke*0.86);let kh=fn*120/660;ch=hl.map((Me,xt)=>{let mt=hn(qt,new ze(ht(new tn(fn,kh)),Wt(new Ot({map:Me,transparent:!0,opacity:0,depthWrite:!1}))));return mt.renderOrder=30+xt,mt.visible=!1,{m:mt,i:xt}}),Bt=116*P,F=Bt*0.6,ft=Math.min(140*P,ke*0.33),qr=A.map(([Me,xt,mt],W)=>{let me=hn(qt,new Nn);me.visible=!1,me.rotation.order="YXZ";let _e=new ze(ht(new tn(Bt/0.875,F/0.8)),Wt(new Ot({map:Yn.cardFrame,color:gi(1.2),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})));_e.position.z=-0.6*P,me.add(_e);let nt=new ze(ht(new tn(Bt,F)),Wt(new Ot({map:pt[W],alphaMap:Yn.roundA,transparent:!0})));return nt.userData.url=mt,me.add(nt),{grp:me,card:nt,glow:_e,i:W,n:Me,u:mt}}),er=hn(qt,new ze(ht(new Oa(ft*1.2,0.8*P,8,200)),Wt(new Ot({color:gi(1.3),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})))),er.rotation.x=Math.PI/2,Qa=hn(qt,new ze(ht(new tn(ft*3.4,ft*3.4)),Wt(new Ot({map:an,color:gi(0.3),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})))),Qa.rotation.x=-Math.PI/2,$s=[];for(let Me=0;Me<8;Me++){let xt=Me%3!==1,mt=(16+Me*7%20)*P,W=9*P,me=hn(qt,new Nn);me.add(new ze(ht(new Kn(W,mt,W)),xt?dl.up:dl.dn),new ze(ht(new Kn(1.5*P,mt+14*P,1.5*P)),xt?dl.up:dl.dn)),$s.push({grp:me,i:Me,col:xt?Zn.green:Zn.pink,sp:0.7+Me%3*0.15,yo:(Me*37%60-30)*P,hist:[]})}let lr=8*nr,ts=ht(new rn);Ci={p:new at(new Float32Array(lr*3),3),c:new at(new Float32Array(lr*3),3),s:new at(new Float32Array(lr),1),a:new at(new Float32Array(lr),1)},Object.values(Ci).forEach((Me)=>Me.setUsage(Ar)),$s.forEach((Me)=>{for(let xt=0;xt<nr;xt++){let mt=(Me.i*nr+xt)*3;Ci.c.array[mt]=Me.col[0]*1.3,Ci.c.array[mt+1]=Me.col[1]*1.3,Ci.c.array[mt+2]=Me.col[2]*1.3}}),ts.setAttribute("position",Ci.p),ts.setAttribute("color",Ci.c),ts.setAttribute("size",Ci.s),ts.setAttribute("alpha",Ci.a),Ks=hn(Mt,new ys(ts,Wt(new Kt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uD:{value:ot}},vertexShader:rh,fragmentShader:ah})))),Ks.frustumCulled=!1,Ks.renderOrder=45,_l=[0,1,2].map(()=>{let Me=hn(qt,new ze(ht(new Oa(1,0.012,8,96)),Wt(new Ot({color:gi(2),transparent:!0,opacity:0,blending:Yt,depthWrite:!1}))));return Me.visible=!1,Me}),Qs=hn(qt,new ze(ht(new tn(1,1)),Wt(new Ot({map:an,color:new it(1,0.96,1).multiplyScalar(1.2),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})))),Qs.position.z=60*P,Qs.renderOrder=60;let Il=Math.min(ke,Le)*1.9;$r=hn(qt,new ze(ht(new tn(Il,Il)),Cg)),$r.position.z=-140*P,$r.renderOrder=-2;let ra=ht(new rn);ra.setAttribute("position",new at(new Float32Array(72),3)),ra.attributes.position.setUsage(Ar),js=new Xo(ra,Wt(new Ua({color:gi(1.6),transparent:!0,opacity:0,blending:Yt,depthWrite:!1}))),js.frustumCulled=!1,js.renderOrder=11,vn.add(js),df=[0,1,2].map(()=>{let Me=new ze(ht(new Jo(le*0.47,le*0.5,72)),Wt(new Ot({color:gi(1.3),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})));return Me.position.z=bt+1.5*P,Me.renderOrder=14,Me.visible=!1,vn.add(Me),Me});let Pi=hf(),co=Wt(At.coin.clone()),ns=Wt(At.coin.clone());if(co.normalMap=Pi.edge,ns.normalMap=Pi.face,ns.roughness=0.2,Ji=hn(qt,new Na(ht(new Ei(1,1,0.16,48)),[co,ns,ns],ff)),Ji.instanceMatrix.setUsage(Ar),Ji.visible=!1,Ji.frustumCulled=!1,m){if(pn.traverse((_n)=>_n.layers.set(1)),oi)oi.traverse((_n)=>_n.layers.set(1));let Me=Math.min(ke*0.32,136*P),xt=Me*0.17;uh=Me,uf=xt,ti=hn(vn,new Nn);let mt=Pg(),W=Wt(new Cr({color:14921029,metalness:1,roughness:0.26,envMapIntensity:0.95,clearcoat:0.15,clearcoatRoughness:0.35})),me=Wt(W.clone());me.side=qn,me.roughness=0.2;let _e=Wt(W.clone());_e.normalMap=mt.front,_e.roughness=0.32;let nt=Wt(W.clone());nt.normalMap=mt.back,nt.roughness=0.32;let Et=Wt(W.clone());Et.normalMap=mt.edge,Et.roughness=0.22;let Lt=new ze(ht(new Ei(Me,Me,xt*0.7,180,1,!0)),Et);Lt.rotation.x=Math.PI/2,ti.add(Lt);let Ft=ht(new Zo([[Me*0.85,0],[Me*0.872,xt*0.12],[Me*0.93,xt*0.165],[Me*0.985,xt*0.13],[Me,xt*0.05],[Me,0]].map(([_n,Vn])=>new fe(_n,Vn)),180)),bn=new ze(Ft,me);bn.rotation.x=Math.PI/2,bn.position.z=xt*0.35,ti.add(bn);let Mi=new ze(Ft,me);Mi.rotation.x=-Math.PI/2,Mi.position.z=-xt*0.35,ti.add(Mi);let oa=ht(new ki(Me*0.86,160)),ho=new ze(oa,_e);ho.position.z=xt*0.35,ti.add(ho);let cr=new ze(oa,nt);cr.position.z=-xt*0.35,cr.rotation.y=Math.PI,ti.add(cr);let Dn=new ze(ht(new tn(Me*1.3,Me*1.3)),Wt(new Ot({map:X,transparent:!0,depthWrite:!1,toneMapped:!1})));Dn.position.z=xt*0.35+0.7*P,Dn.renderOrder=6,ti.add(Dn);let Ls=new ze(ht(new Ei(Me,Me,xt,32)),Wt(new Ot({visible:!1})));Ls.rotation.x=Math.PI/2,ti.add(Ls),Za=Ls,Yr=hn(Mt,ti.clone(!0)),Yr.matrixAutoUpdate=!1,Yr.visible=!te;let la=q[0],ci=la.b.map((_n,Vn)=>({c:_n[3],t:la.t+Vn*300000})).filter((_n,Vn)=>Vn%4===0),uo=Math.min(...ci.map((_n)=>_n.c)),fo=Math.max(...ci.map((_n)=>_n.c)),Pl=ci.length,ca=Math.min(ke*0.9,620*P),po=ca/Pl;Jr=po*0.4;let is=Jr*0.56,Ds=ct-qt.position.y;xl=60*P,Zr=[],ci.forEach((_n,Vn)=>{let ss=3+Math.round((_n.c-uo)/(fo-uo||1)*14);for(let mo=0;mo<ss;mo++)Zr.push({i:Vn,j:mo,x:-ca/2+po*(Vn+0.5),y:Ds+is*(mo+0.5),top:mo===ss-1,landed:!1,rot:Math.random()*6.28})}),Zr.slice().sort((_n,Vn)=>_n.j-Vn.j||_n.i-Vn.i).forEach((_n,Vn,ss)=>_n.k=Vn/ss.length);let hr=hf(),ur=Wt(W.clone()),dr=Wt(W.clone());ur.normalMap=hr.edge,dr.normalMap=hr.face,dr.roughness=0.3,xi=hn(qt,new Na(ht(new Ei(Jr,Jr,is*0.92,40)),[ur,dr,dr],Zr.length)),xi.instanceMatrix.setUsage(Ar),xi.frustumCulled=!1,xi.visible=!1,Yi=hn(Mt,new Na(xi.geometry,xi.material,Zr.length)),Yi.instanceMatrix=xi.instanceMatrix,Yi.matrixAutoUpdate=!1,Yi.frustumCulled=!1,Yi.visible=!1;let Hh=document.getElementById("stacks");if(hh=[],Hh)Hh.innerHTML="",hh=ci.map((_n,Vn)=>{let ss=document.createElement("div");return ss.className="tm",ss.textContent=new Date(_n.t).toISOString().slice(11,16),Hh.appendChild(ss),{el:ss,x:-ca/2+po*(Vn+0.5)}});let kf=document.getElementById("src");if(kf)kf.textContent=`Real gold price · ${e.dateOf(la.t)} · ${new Date(ci[0].t).toISOString().slice(11,16)}–${new Date(ci[Pl-1].t).toISOString().slice(11,16)} GMT`;Y()}let Ps=46*P,aa=ht(new Er(ml(Ps,Ps,Ps*0.24),{depth:6*P,bevelEnabled:!0,bevelThickness:2*P,bevelSize:2*P,bevelSegments:4,curveSegments:10})),Gh=ht(new tn(Ps,Ps));aa.translate(0,0,-3*P),$a=G.map((Me,xt)=>{let mt=hn(qt,new Nn);mt.visible=!1;let W=new ze(aa,Wt(new Cr({color:new it(Me.color).multiplyScalar(0.6),metalness:0.25,roughness:0.3,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.15}))),me=new ze(Gh,Wt(new Cr({map:Dg(Me),roughness:0.2,metalness:0,clearcoat:1,clearcoatRoughness:0.03,transparent:!0,envMapIntensity:0.9})));me.position.z=5.3*P,W.userData.url=me.userData.url=Me.url,mt.add(W,me);let _e=hn(Mt,mt.clone(!0));return _e.matrixAutoUpdate=!1,_e.visible=!1,{k:Me.k,url:Me.url,grp:mt,side:W,face:me,mir:_e,a:0,t0:0,popped:!1}}),Ef()}function Dg(h){let v=document.createElement("canvas");v.width=v.height=256;let w=v.getContext("2d"),L=ye(v),j=(Re)=>{if(w.clearRect(0,0,256,256),w.save(),ge(w,0,0,256,256,60),w.clip(),h.bg.indexOf("gradient")>=0){let Pe=w.createLinearGradient(0,256,256,0);[["#feda75",0],["#fa7e1e",0.25],["#d62976",0.5],["#962fbf",0.75],["#4f5bd5",1]].forEach(([xe,gt])=>Pe.addColorStop(gt,xe)),w.fillStyle=Pe}else w.fillStyle=h.bg;w.fillRect(0,0,256,256);let qe=w.createLinearGradient(0,0,0,256);if(qe.addColorStop(0,"rgba(255,255,255,.2)"),qe.addColorStop(0.45,"rgba(255,255,255,0)"),qe.addColorStop(1,"rgba(0,0,0,.12)"),w.fillStyle=qe,w.fillRect(0,0,256,256),Re){let Pe=h.full?22:58;w.drawImage(Re,Pe,Pe,256-2*Pe,256-2*Pe)}w.restore(),L.needsUpdate=!0};j(null);let se=new Image;return se.onload=()=>j(se),se.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256" color="'+h.fg+'">'+h.svg+"</svg>"),L}let Ng=0,yl=0,bs=0,dh=0;function ir(h=0.55,v=3.1,w=null){if(l||!_l.length)return;let L=_l[Ng++%_l.length];if(L.visible=!0,L.position.set(0,-yl,30*P),w)L.material.color.copy(w);else L.material.color.copy(m?ul(2.1):gi(2));gsap.fromTo(L.scale,{x:le*h,y:le*h,z:le*h},{x:le*v,y:le*v,z:le*v,duration:1.15,ease:"power2.out",overwrite:!0}),gsap.fromTo(L.material,{opacity:0.85},{opacity:0,duration:1.15,ease:"power2.out",overwrite:!0,onComplete:()=>L.visible=!1})}function Qr(){let h=oh.uW.value;h.set(performance.now()/1000,h.x,h.y,h.z)}function fh(h=3){if(l||!Qs)return;Qs.position.y=-yl,gsap.fromTo(Qs.scale,{x:1,y:1},{x:le*h,y:le*h,duration:0.6,ease:"power2.out",overwrite:!0}),gsap.fromTo(Qs.material,{opacity:0.7},{opacity:0,duration:0.75,ease:"power2.out",overwrite:!0})}let Ml=()=>{if(!l)gsap.fromTo(At.sweep.uniforms.uS,{value:-0.25},{value:1.25,duration:0.9,ease:"power2.inOut",overwrite:!0})},Tt=new U,ws=new U,Ts=new U;function Ug(h){bs=Math.max(bs,0.9),ir(),Qr(),Ml(),ei(h,150,{speed:420,life:[0.55,1.3],size:[2.2,5.8],pal:["gold","cyan","violet","white"],drag:2.5,grav:90})}function Fg(h){if(l)return;let v=te?80:200,w=Math.max(ke,Le);for(let L=0;L<v;L++){let j=Math.random()*2-1,se=Math.random()*Math.PI*2,Re=Math.sqrt(1-j*j),qe=w*(0.55+Math.random()*0.35),Pe=Re*Math.cos(se),xe=j,gt=Re*Math.sin(se)*0.5;Wr(h.x+Pe*qe,h.y+xe*qe,h.z+gt*qe,-Pe*qe/0.62,-xe*qe/0.62,-gt*qe/0.62,0.62,(2+Math.random()*2.6)*P,Zn[["cyan","violet","white","gold"][L%4]],0,0,1.6,1)}}function Og(h){fh(3.2),ir(0.4,3.6),bs=1.6,gsap.delayedCall(0.14,()=>ir(0.3,2.7,ul(2.2))),Qr(),Ml(),ei(h,320,{speed:560,life:[0.8,1.8],size:[2.2,6.5],pal:["gold","cyan","violet","white","pink"],drag:1.9,grav:110,hdr:1.6})}function Bg(){[[0,["gold","white"]],[0.45,["cyan","violet"]],[0.9,["pink","gold"]],[1.35,["violet","cyan","white"]]].forEach(([h,v])=>gsap.delayedCall(h,()=>{Ts.set((Math.random()-0.5)*ke*0.6,qt.position.y+Le*(0.1+Math.random()*0.22),(Math.random()-0.5)*200),ei(Ts,150,{speed:430,life:[1.1,2.1],size:[2.2,5.5],pal:v,drag:1.5,grav:170,hdr:1.6})}))}function ph(h,v){for(let w=0;w<h;w++){if(m){let j=Math.random()*Math.PI*2;Tt.set(Math.cos(j)*uh,Math.sin(j)*uh,(Math.random()-0.5)*uf)}else if(Math.random()<0.5)Tt.set((Math.random()<0.5?-1:1)*le/2,(Math.random()-0.5)*ve,(Math.random()-0.5)*Ne);else Tt.set((Math.random()-0.5)*le,(Math.random()<0.5?-1:1)*ve/2,(Math.random()-0.5)*Ne);vn.localToWorld(Tt),ws.copy(Tt).sub(Ts.set(0,qt.position.y-yl,0)).normalize();let L=90+Math.random()*140;Wr(Tt.x,Tt.y,Tt.z,ws.x*L,ws.y*L+30,ws.z*L,0.5+Math.random()*0.5,(1.8+Math.random()*2.6)*P,Zn[v[Math.random()*v.length|0]],2.5,60,1.5)}}setInterval(()=>{let h=ne;if(++V>q[ne].b.length)ne=(ne+1)%q.length,V=6,Q=null;if(ne!==h)Va();oe=performance.now(),ce=0;let v=q[ne].b,w=v[V-1][3]>=(v[V-2]||v[V-1])[3];if(!l)gsap.fromTo(At.price.color,w?{r:0.55,g:1,b:0.8}:{r:1,g:0.55,b:0.65},{r:1,g:1,b:1,duration:0.9,overwrite:!0})},l?4000:700);let Sl="“Why did gold go up today?”",mh=0,no=0,io=0;function zg(h){if(l){if($t!==Sl)$t=Sl,cn=!1,Xi();return}if(h<no){if(cn&&Math.floor(h*10)!==Qn)Qn=Math.floor(h*10),Xi(h);return}if(io===0){if($t=Sl.slice(0,++mh),cn=!1,Xi(h),no=h+0.06,mh>=Sl.length)io=1,no=h+1.3}else if(io===1)cn=!0,Xi(h),io=2,no=h+2.2;else cn=!1,mh=0,io=0,$t="",Xi(h),no=h+0.3}let gf={f:0.62};if(!l)gsap.fromTo(gf,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function _f(h){if(l)return;St.msg=h,gsap.killTweensOf(St),gsap.timeline().to(St,{e:1,duration:0.6,ease:"back.out(1.7)",onUpdate:()=>St.dirty=!0}).to(St,{e:0,duration:0.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>St.dirty=!0})}if(!l)setInterval(()=>{if(!document.hidden)_f("Gold "+Vs)},8000);let Pn=(()=>{let h=r("bearc"),v=h.getContext("2d"),w=Math.min(2,devicePixelRatio||1);if(h.width=96*w,h.height=136*w,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let L=BD.atlas.map((Ut,Jt)=>{if(Jt>1&&Jt!==5)return{ok:!1};let Xt={img:new Image,ok:!1};return Xt.img.onload=()=>Xt.ok=!0,Xt.img.src=R+Ut,Xt}),j=(Ut)=>{let Jt=0;while(BD.f[Ut+Jt])Jt++;return Jt},se={idle:j("idle"),happy:j("happy"),hello:j("hello"),rw:j("rw")},Re=l||!se.rw?"hello":"rw",qe=0,Pe=0,xe="idle",gt=null,et=null,Vt=0,Nt="";if(Re==="rw")gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:0.9,onComplete:()=>{Re="hello",qe=0}});function nn(Ut){Pe+=Ut;let Jt=Re==="idle"?10:12;while(Pe>1/Jt)if(Pe-=1/Jt,++qe>=se[Re]){if(qe=0,Re!=="rw")Re=xe}let Xt=Re+qe;if(Xt===Nt)return;let dn=BD.f[Xt]||BD.f.idle0,ni=L[dn[0]];if(!ni||!ni.ok)return;Nt=Xt,v.setTransform(1,0,0,1,0,0),v.clearRect(0,0,h.width,h.height);let Cn=h.height*0.92/160/(dn[0]===5?BD.rwq||1:1);v.translate(h.width/2,h.height-2*w),v.drawImage(ni.img,dn[1],dn[2],dn[3],dn[4],-dn[5]*Cn,-dn[6]*Cn,dn[3]*Cn,dn[4]*Cn)}function un(Ut){if(Ut===gt)return;gt=Ut;let Jt=r("bub");if(et)et.kill();if(!Ut){gsap.to(Jt,{opacity:0,scale:0.7,duration:0.3});return}Jt.textContent="",gsap.fromTo(Jt,{opacity:0,scale:0.7,y:6},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(1.8)"});let Xt={n:0};et=gsap.to(Xt,{n:Ut.length,duration:l?0:Math.min(0.9,Ut.length*0.03),ease:"none",onUpdate:()=>Jt.textContent=Ut.slice(0,Math.round(Xt.n))})}function rr(Ut,Jt){if(performance.now()<Vt)return;if(Ut!==xe){if(xe=Ut,Re==="idle")Re=Ut,qe=0}un(Jt)}function sn(Ut){if(Re!=="rw")Re="happy",qe=0;if(Ut)un(Ut),Vt=performance.now()+1800}function vi(){if(!l)gsap.fromTo(h,{y:0},{y:-12,duration:0.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return h.addEventListener("pointerdown",()=>{sn("Hehe! Tap Join free"),vi()}),{frame:nn,set:rr,poke:sn,hop:vi}})(),gh=r("fx"),$i=gh.getContext("2d"),jr=[],_h=[0,0],xf=-9,so=0,vf=()=>{let h=Math.min(2,devicePixelRatio||1);gh.width=innerWidth*h,gh.height=innerHeight*h,$i.setTransform(h,0,0,h,0,0)};vf(),addEventListener("resize",vf);function kg(){if(!jr.length)return;$i.clearRect(0,0,innerWidth,innerHeight);let h=performance.now();for(let v=jr.length-1;v>=0;v--){let w=jr[v],L=(h-w.t)/500;if(L>=1){jr.splice(v,1);continue}let j=1-(1-L)**3,se=j*30,Re=10*(1-L);$i.strokeStyle=`rgba(190,230,255,${(1-L)*0.8})`,$i.lineWidth=1.6,$i.beginPath(),$i.moveTo(w.x+Math.cos(w.a)*se,w.y+Math.sin(w.a)*se),$i.lineTo(w.x+Math.cos(w.a)*(se+Re),w.y+Math.sin(w.a)*(se+Re)),$i.stroke()}if(!jr.length)$i.clearRect(0,0,innerWidth,innerHeight)}let bl=new Zc,ro=new fe,xh={s:1},ea=!1,ao=0,Ki=0,vh=0,yh=0,yf=0,Mf=0,Sf=0,Qi={x:0,y:0,t:-9,s:0};if(!l)addEventListener("pointerdown",(h)=>{for(let L=0;L<8;L++)jr.push({x:h.clientX,y:h.clientY,a:L/8*Math.PI*2,t:performance.now()});_h=[h.clientX/ke,1-(h.clientY-so)/Le],xf=performance.now()/1000;let v=new U(h.clientX/ke*2-1,-((h.clientY-so)/Le)*2+1,0.5).unproject(We).sub(We.position).normalize(),w=-We.position.z/v.z;ei(v.multiplyScalar(w).add(We.position),26,{speed:240,life:[0.35,0.8],size:[1.8,4],pal:["cyan","violet","white"],grav:60})},{passive:!0});f.addEventListener("pointerdown",(h)=>{ea=!0,vh=yf=h.clientX,Mf=h.clientY,Sf=yh=performance.now(),Ki=0}),addEventListener("pointermove",(h)=>{if(Qi.x=h.clientX,Qi.y=h.clientY-so,Qi.t=performance.now()/1000,!ea)return;let v=performance.now(),w=h.clientX-vh;ao=s(ao+w*0.45,-160,160),Ki=w*0.45/Math.max(0.008,(v-yh)/1000),vh=h.clientX,yh=v},{passive:!0}),addEventListener("pointercancel",()=>{ea=!1}),addEventListener("pointerup",(h)=>{if(!ea)return;if(ea=!1,Ki=s(Ki,-500,500),Math.hypot(h.clientX-yf,h.clientY-Mf)<8&&performance.now()-Sf<450){ro.set(h.clientX/ke*2-1,-((h.clientY-so)/Le)*2+1),bl.setFromCamera(ro,We);let v=$a.filter((Re)=>Re.grp.visible&&Re.a>0.6).flatMap((Re)=>[Re.side,Re.face]),w=v.length?bl.intersectObjects(v,!1)[0]:null;if(w){window.open(w.object.userData.url,"_blank","noopener");return}let L=qr.filter((Re)=>Re.grp.visible).map((Re)=>Re.card),j=L.length?bl.intersectObjects(L,!1)[0]:null;if(j){window.open(j.object.userData.url,"_blank","noopener");return}let se=Za?bl.intersectObject(Za,!1)[0]:null;if(se&&!l)gsap.fromTo(xh,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),_f("Join Ice Update · free"),ir(0.5,2.2),Ml(),ei(se.point,40,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80})}});let Ii=new Un,Mh=!1;function Gg(){if(l||!Ji)return;Mh=!0,Ji.visible=!0;let h=ct-qt.position.y;pf.forEach((v)=>{v.p.set((Math.random()-0.5)*ke*0.95,Le*0.55+Math.random()*Le*0.45,-380+Math.random()*520),v.v.set((Math.random()-0.5)*70,-Math.random()*180,(Math.random()-0.5)*50),v.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),v.w.set((Math.random()-0.5)*9,(Math.random()-0.5)*5,(Math.random()-0.5)*9),v.age=-Math.random()*1.1,v.life=4.2+Math.random()*1.2,v.fy=h})}function Hg(h){if(!Mh)return;let v=9*P,w=0;if(pf.forEach((L,j)=>{let se=0;if(L.age<L.life){if(w++,L.age+=h,L.age>0){L.v.y-=1350*h,L.p.addScaledVector(L.v,h),L.r.x+=L.w.x*h,L.r.y+=L.w.y*h,L.r.z+=L.w.z*h;let Re=L.fy+v*0.16;if(L.p.y<Re){if(L.p.y=Re,Math.abs(L.v.y)>60)L.v.y=-L.v.y*0.3,L.w.multiplyScalar(0.55);else L.v.y=0;L.v.x*=0.8,L.v.z*=0.8,L.r.x=n(L.r.x,Math.round(L.r.x/Math.PI)*Math.PI,0.2),L.r.z=n(L.r.z,Math.round(L.r.z/Math.PI)*Math.PI,0.2),L.w.x*=0.8,L.w.z*=0.8}se=v*s((L.life-L.age)/0.6,0,1)}}Ii.position.copy(L.p),Ii.rotation.set(L.r.x,L.r.y,L.r.z),Ii.scale.setScalar(Math.max(se,0.0001)),Ii.updateMatrix(),Ji.setMatrixAt(j,Ii.matrix)}),Ji.instanceMatrix.needsUpdate=!0,!w)Mh=!1,Ji.visible=!1}let Wg=["h-a","h-b","h-n","h-h","h-d","h-c"].map((h)=>{let v=r(h).querySelector("h1,h2"),w=[];if(window.SplitText&&!l)try{w=new SplitText(v,{type:"words,chars"}).chars}catch(L){}return{id:h,chars:w,on:!1}}),Vg=(h)=>h.chars.length&&gsap.fromTo(h.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.02,ease:"power3.out",overwrite:!0}),bf=["gold.","lessons.","answers.","brokers."],Sh=0;if(!l)setInterval(()=>{let h=r("rot");if(!h||(re["h-a"]??1)<0.5)return;Sh=(Sh+1)%bf.length,gsap.to(h.children,{yPercent:-60,opacity:0,duration:0.3,stagger:0.015,ease:"power2.in",onComplete:()=>{h.innerHTML=bf[Sh].split("").map((v)=>`<span>${v}</span>`).join(""),gsap.from(h.children,{yPercent:60,opacity:0,duration:0.55,stagger:0.03,ease:"power3.out"})}})},3000);let wf="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function Tf(h,v,w=0.6){if(l){h.textContent=v;return}let L=performance.now();cancelAnimationFrame(h._sr);let j=()=>{let se=Math.min(1,(performance.now()-L)/(w*1000)),Re=Math.floor(se*v.length),qe=v.slice(0,Re);for(let Pe=Re;Pe<v.length;Pe++)qe+=v[Pe]===" "?" ":wf[Math.random()*wf.length|0];if(h.textContent=qe,se<1)h._sr=requestAnimationFrame(j)};j()}let Xg=["c1","c2","c3"].map((h)=>{let v=r(h).querySelector("b");return{id:h,b:v,text:v.textContent,on:!1}}),Af=[...document.querySelectorAll(".mag,.cta a,.endcta a")];if(Af.forEach((h)=>h.classList.add("mag")),!l)addEventListener("pointermove",(h)=>Af.forEach((v)=>{let w=v.getBoundingClientRect(),L=h.clientX-(w.left+w.width/2),j=h.clientY-(w.top+w.height/2),se=Math.hypot(L,j)<100;if(se||v._mag)v._mag=se,gsap.to(v,{x:se?L*0.25:0,y:se?j*0.25:0,duration:0.6,ease:"power3.out"})}),{passive:!0});let qg=r("lines"),bh="http://www.w3.org/2000/svg",oo=()=>{let h=document.createElementNS(bh,"g"),v=document.createElementNS(bh,"line"),w=document.createElementNS(bh,"circle");return w.setAttribute("r",3.5),h.append(v,w),qg.appendChild(h),{g:h,l:v,c:w,o:-1}},ta=[oo(),oo(),oo(),oo(),oo()];function na(h,v,w,L){if(L=Math.round(L*200)/200,L!==h.o)h.o=L,h.g.style.opacity=L;if(L<0.01)return;h.l.setAttribute("x1",v[0].toFixed(1)),h.l.setAttribute("y1",v[1].toFixed(1)),h.l.setAttribute("x2",w[0].toFixed(1)),h.l.setAttribute("y2",w[1].toFixed(1)),h.c.setAttribute("cx",w[0].toFixed(1)),h.c.setAttribute("cy",w[1].toFixed(1))}let Yg=(h,v,w)=>[s(v,h.left+8,h.right-8),s(w,h.top+6,h.bottom-6)],ia={};function Ef(){["c1","c2","c3","bk","hi"].forEach((h)=>{let v=Ie(h);ia[h]={l:v.offsetLeft,t:v.offsetTop,w:v.offsetWidth}})}let As=new U;function wh(h,v=0,w=0,L=0){return As.set(v,w,L),h.localToWorld(As),As.project(We),[(As.x+1)*0.5*ke,(1-As.y)*0.5*Le]}function Zg(h,v,w){let L=1e9,j=-1e9,se=1e9,Re=-1e9;return[[-v/2,-w/2],[v/2,-w/2],[v/2,w/2],[-v/2,w/2]].forEach(([qe,Pe])=>{let xe=wh(h,qe,Pe);L=Math.min(L,xe[0]),j=Math.max(j,xe[0]),se=Math.min(se,xe[1]),Re=Math.max(Re,xe[1])}),{left:L,right:j,top:se,bottom:Re}}addEventListener("deviceorientation",(h)=>{if(h.gamma==null||l)return;o.tx=s(h.gamma/50,-0.4,0.4),o.ty=s((h.beta-50)/60,-0.4,0.4)},{passive:!0});let Rf=r("band").querySelector("p");if(Rf)Rf.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([h,v,w])=>`<div class="stat"><b data-n="${h}" data-pre="${v}">${v}${h}</b><span>${w}</span></div>`).join("")}</div>`);if(!l&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach((w)=>{let L=+w.dataset.n,j=w.dataset.pre,se={v:L===0?100:0};w.textContent=j+se.v,ScrollTrigger.create({trigger:w,start:"top 90%",once:!0,onEnter:()=>gsap.to(se,{v:L,duration:1.8,ease:"power2.out",onUpdate:()=>w.textContent=j+Math.round(se.v)})})}),document.querySelectorAll(".band h2").forEach((w)=>{let L=[w];try{L=new SplitText(w,{type:"words"}).words}catch(j){}gsap.from(L,{yPercent:60,opacity:0,stagger:0.06,duration:0.9,ease:"power3.out",scrollTrigger:{trigger:w,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach((w)=>{let L=[];try{L=new SplitText(w,{type:"words"}).words}catch(j){}if(L.length)gsap.fromTo(L,{opacity:0.2},{opacity:1,stagger:0.05,ease:"none",scrollTrigger:{trigger:w,start:"top 90%",end:"bottom 55%",scrub:!0}})});let h=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(h,{opacity:0,y:40}),ScrollTrigger.batch(h,{start:"top 92%",onEnter:(w)=>gsap.to(w,{opacity:1,y:0,stagger:0.08,duration:0.9,ease:"power3.out"})});let v=null;addEventListener("pointermove",(w)=>{let L=w.target.closest?w.target.closest(".item,.step,.stat"):null;if(L){let j=L.getBoundingClientRect(),se=(w.clientX-j.left)/j.width,Re=(w.clientY-j.top)/j.height;L.style.setProperty("--mx",se*100+"%"),L.style.setProperty("--my",Re*100+"%"),gsap.to(L,{rotateY:(se-0.5)*6,rotateX:-(Re-0.5)*6,duration:0.5,ease:"power2.out",transformPerspective:800})}if(v&&v!==L)gsap.to(v,{rotateY:0,rotateX:0,duration:0.7}),v.style.setProperty("--my","-60%");v=L},{passive:!0})}let Cf=(h)=>`<div class="tr">${h.concat(h).map(([v,w,L])=>`<a href="${L}" target="_blank" rel="noopener sponsored" aria-label="${v}"><img src="${C(w)}" alt="${v}" loading="lazy"></a>`).join("")}</div>`;r("mq1").innerHTML=Cf(A),r("mq2").innerHTML=Cf([...A].reverse());let If=r("mq1").firstChild,Jg=r("mq2").firstChild,wl=0,sr=null,Tl=0;addEventListener("resize",()=>{Tl=0,sr=null});function $g(h){if(!Tl)Tl=If.scrollWidth/2;let v=Tl;if(!v)return;let w=0.45*h*60;if(sr===null)sr=-v;if(wl-=w,wl<-v)wl+=v;if(sr+=w,sr>0)sr-=v;If.style.transform=`translate3d(${wl.toFixed(1)}px,0,0)`,Jg.style.transform=`translate3d(${sr.toFixed(1)}px,0,0)`}De.innerHTML=B.map(([h],v)=>`<button type="button" aria-label="${h}" data-i="${v}"><span>${h}</span></button>`).join(""),De.addEventListener("click",(h)=>{let v=h.target.closest("button");if(!v)return;let w=tt.offsetTop+(B[+v.dataset.i][1]+0.004)*(tt.offsetHeight-innerHeight);if(p)p.scrollTo(w,{duration:2});else scrollTo({top:w,behavior:l?"auto":"smooth"})});let Pf=0,Lf=null;mf();function Df(){let h=[];Mt.traverse((v)=>{if(!v.visible)h.push(v),v.visible=!0});try{u.compile(Mt,We),u.compile(E,y)}catch(v){}h.forEach((v)=>v.visible=!1),[Or,zr,kr,Fe,ln,Sn,ai,Wn,...hl,an,Fn,Yn.roundA,Yn.snowMask,Yn.cardFrame,Yn.phoneFrame,Yn.holoFrame,Yn.bar].forEach((v)=>{try{u.initTexture(v)}catch(w){}})}Df();let Nf=ke,Th=Le,Uf=0;addEventListener("resize",()=>{ke=je.clientWidth||innerWidth,Le=je.clientHeight||innerHeight,u.setSize(ke,Le,!1),Ze.setSize(ke,Le),We.aspect=ke/Le,We.updateProjectionMatrix(),H.uV.value.set(ke*ot,Le*ot),clearTimeout(Uf),Uf=setTimeout(()=>{if(Math.abs(ke-Nf)>2||Math.abs(Le-Th)/Th>0.15)Nf=ke,Th=Le,mf(),Df();else Ef()},250)});function Ah(h){if(ot=h,u.setPixelRatio(h),Ze.setPixelRatio(h),Ze.setSize(ke,Le),H.uV.value.set(ke*h,Le*h),Ys.uniforms.uD.value=h,Ys.uniforms.uRes.value.set(ke*h,Le*h),Ks)Ks.material.uniforms.uD.value=h;if(Zi)Zi.material.uniforms.uS.value=1.6*h;if(tr)tr.material.uniforms.uS.value=70*h;if(_i)_i.material.uniforms.uS.value=2.6*P*h}function Kg(){if(te=!0,ae.enabled=!1,oi)oi.visible=!1;Ah(1)}let Eh=0,Rh=0,Al=0,Qg=0;function jg(h){if(/[?&]full\b/.test(location.search))return;if(Eh+=h,++Rh<50)return;let v=Eh/Rh;if(Eh=0,Rh=0,v>0.022222222222222223){if(Al=0,ot>1.01)Ah(Math.max(1,ot-0.25));else if(!te&&++Qg>=2)Kg()}else if(v<0.017543859649122806){if(++Al>=4&&ot<Math.min(lt,1.75)-0.01)Al=0,Ah(Math.min(lt,1.75,ot+0.125))}else Al=0}let Ch=-1,Ff=0,Ih=0,Ph=!1,Lh=!1,Dh=!1,Nh=!1,Uh=0,Fh=-1,Oh=!1,Of=0,Bh=-1,e0=0,lo=0,Bf=!1,El=0,zh=!1,Rl=-1,zf=0;e.loop((h)=>{let v=Math.min(0.05,h-(Of||h));if(Of=h,Ch<0)Ch=h;let w=tt.getBoundingClientRect(),L=Le,j=w.bottom>0;so=Math.min(0,w.bottom-Le),kg(),Pn.frame(v);let se=w.bottom>innerHeight*0.5;if(se!==Lf)Lf=se,De.style.opacity=se?1:0,De.style.pointerEvents=se?"auto":"none";if(w.bottom<innerHeight)$g(v);if(!j){Pn.set("idle","");return}if(Bf)jg(v);Bf=!0;let Re=e.prog(tt);if(lo+=(Re-lo)*(1-Math.exp(-v*8)),Math.abs(Re-lo)<0.00001)lo=Re;let qe=lo,Pe=qe,xe=m?x(qe):N(qe),gt=m?0:i(qe,I,_),et=t(i(gt,0,0.14))*(1-t(i(gt,0.86,1)));if(ce<1){if(ce=s((performance.now()-oe)/380,0,1),e0++%3===0||ce>=1)Ht(ce)}if(Gr&&(++M%2===0||ce>=1))Ee();if(St.dirty||St.e>0.55)Qt(h);zg(h),Ja.scale.x=Math.max(0.001,gf.f);let Vt=h-Ch,Nt=l?1:t(s(Vt/1.5,0,1));u.toneMappingExposure=l?0.95:0.12+0.83*t(s(Vt/0.5,0,1));let nn=l?1:m?d(i(Vt,0.1,1.1),1.15):d(i(Vt,0.62,1.3),1.5),un=l?1:i(Vt,0.75,1.15);At.glow.opacity=l?0:Math.sin(Math.PI*i(Vt,0.75,1.5))*0.35;let rr=t(i(xe,0.04,0.085)),sn=t(i(xe,0.105,0.14)),vi=xe<0.14?180*rr+180*sn:0,Ut=t(i(xe,0.155,0.19))*(1-t(i(xe,0.27,0.3))),Jt=t(i(xe,0.3,0.36))*(1-t(i(xe,0.55,0.61))),Xt=t(i(xe,0.62,0.67))*(1-t(i(xe,0.86,0.9))),dn=t(i(xe,0.9,0.95)),ni=l?0:Math.sin(h*0.9)*4,Cn=-18+(l?0:Math.sin(h*0.45)*6)+vi+(l?0:(1-t(i(Vt,0.62,1.6)))*120);Cn=n(Cn,0,Math.max(Jt,Xt,dn,Ut)),Cn+=o.x*20*(1-Xt);let Jn=n(6,54,Jt)-o.y*8;Jn=n(Jn,4,Math.max(Xt,Ut));let yi=n(0,-30,Jt),Ln=n(1,0.9,Jt)*n(1,0.6,Xt)*n(1,0.82,Ut)*n(1,0.86,dn)*Math.max(0.001,nn)*xh.s,gn=ni+Jt*10-Xt*L*0.05+Ut*L*0.1-dn*L*0.14+(1-Nt)*20;if(et>0){let W=t(i(gt,0.25,0.82));Jn=n(Jn,56-o.y*6,et),Cn=n(Cn,o.x*10,et),yi=n(yi,W*35,et),Ln=n(Ln,1.06,et),gn=n(gn,L*0.14+ni*0.5,et)}if(!ea)Ki+=(-24*ao-2*Math.sqrt(24)*Ki)*v,ao+=Ki*v;if(m){if(Pe<0.8){let W=i(Pe,0.14,0.42),me=t(i(Pe,0.4,0.5)),_e=t(i(Pe,0.55,0.64));Jn=-8+t(W)*1440-o.y*14,Cn=n(l?25:Math.sin(h*0.7)*38,180+(l?0:Math.sin(h*0.6)*12),me)+o.x*26+(l?0:(1-t(i(Vt,0.1,1.7)))*220),yi=0,gn=-Math.sin(Math.PI*W)*L*0.24+ni*1.6+(1-Nt)*20,Ln=n(1,1.12,me)*Math.max(0.001,1-_e)*Math.max(0.001,nn)*xh.s,Uh=me*(1-_e);let nt=Math.abs(Jn-Ff)/Math.max(v,0.001);if(!l&&!te&&nt>150&&Ln>0.3)Ih+=v*Math.min(70,nt/16);if(Pe>0.45&&!Ph)Ph=!0,Dh=!0;else if(Pe<0.4)Ph=!1;if(Pe>0.565&&!Lh)Lh=!0,Nh=!0;else if(Pe<0.5)Lh=!1}else Ln*=d(i(Pe,0.8,0.835),1.4),Uh=0;Ff=Jn}yl=gn,vn.position.set(0,-gn,0),vn.rotation.set(-Jn*c,(Cn+ao)*c,-yi*c),vn.scale.setScalar(Ln),At.scan.uniforms.uY.value=1.3-h*0.22%1.3,At.scan.uniforms.uO.value=un;let li=h*0.18,Es=l?0:Math.sin(h*1.2)*0.5+0.5;D.position.set(Math.cos(li)*420,160+Math.sin(li*0.7)*100,260+Math.sin(li)*180),ee.position.set(-Math.cos(li*0.8)*420,-60+Math.cos(li*0.5)*100,240-Math.sin(li*0.8)*180);let sa=xe>0.35&&xe<0.57?1:0;ja.material.opacity=(0.5+0.15*Es+Math.max(sa,Xt,et)*0.2)*Nt,ja.position.y=-gn,ja.scale.setScalar(Ln);let ar=qt.position.y-gn-ve/2*Ln-ct;Kr.material.opacity=0.65*s(1-ar/260,0.15,1)*Nt,Kr.scale.set(Ln*(1+ar/400),1,1),to.material.opacity=(0.8-Jt*0.3-et*0.25)*un,vl.material.uniforms.uO.value=Nt*(1-et*0.5),er.material.opacity=Xt*(0.55+0.25*Es),er.position.y=-(ft*0.42+F*0.7),er.scale.setScalar(n(0.4,1,Xt)),Qa.material.opacity=Xt*0.6,Qa.position.y=er.position.y-0.5,Qa.scale.setScalar(n(0.4,1,Xt));let Rs=0;for(let W=0;W<B.length;W++)if(qe+0.001>=B[W][1])Rs=W;if(Rs!==Bh){if(Bh>=0&&!l)Pn.hop(),zh=!0;[...De.children].forEach((W,me)=>{W.classList.toggle("on",me===Rs),W.classList.toggle("show",me===Rs)}),clearTimeout(Pf),Pf=setTimeout(()=>De.querySelectorAll(".show").forEach((W)=>W.classList.remove("show")),1600),Bh=Rs}let ji=(m?s(1-t(i(Pe,0.52,0.58))+t(i(Pe,0.92,0.97)),0,1):s(1-t(i(xe,0.02,0.07))+t(i(xe,0.92,0.97)),0,1))*Nt;$s.forEach((W)=>{if(W.grp.visible=ji>0.01,!W.grp.visible)return;let me=W.i/$s.length*Math.PI*2+(l?0:h*0.32*W.sp)+qe*6,_e=le*0.98*n(0.45,1,ji),nt=Math.sin(me)*_e,Et=Math.cos(me)*_e*0.8,Lt=W.yo+Math.cos(me)*_e*0.22+Math.sin(h*1.2+W.i)*7*P;W.grp.position.set(nt,-Lt,Et),W.grp.rotation.set(0,(l?20:h*50+W.i*40)*c,-Math.sin(h+W.i)*12*c),W.grp.scale.setScalar(ji)}),ch.forEach((W)=>{let me=l?Ut>0.5?1:0:d(i(xe,0.18+W.i*0.02,0.215+W.i*0.02)),_e=t(i(xe,0.265+W.i*0.006,0.295+W.i*0.006)),nt=s(me*2,0,1)*(1-_e);if(W.a=me,W.m.visible=nt>0.001,!W.m.visible)return;W.m.material.opacity=nt;let Et=n(-ve*0.3,-L*0.3+W.i*66*P,me)-_e*L*0.25,Lt=n(-40,40+(2-W.i)*14,me)+_e*80;W.m.position.set((W.i-1)*_e*100,-Et,Lt),W.m.rotation.x=-((1-me)*-40+_e*12)*c,W.m.scale.setScalar(n(0.35,1,me))});let Cs=0,es=t(i(xe,0.62,0.65))*(1-t(i(xe,0.88,0.91)));vn.updateMatrixWorld();let Cl=Math.abs(vn.matrixWorld.elements[10])/Math.max(0.001,Ln),Is=un*(1-es)*(1-et)*s((Cl-0.12)/0.25,0,1);Ss.forEach((W)=>{let me=xe<0.48?d(i(xe,0.35+(W.i+1)*0.014,0.41+(W.i+1)*0.014)):1-t(i(xe,0.53,0.57));if(W.i===2)Cs=me;if(W.grp.position.z=bt+(0.8+W.i*0.25)*P+Math.max(0,me)*(W.i+1)*62*P,W.mesh.material.opacity=Is*(m?s(me*4,0,1):1),W.shadow)W.shadow.material.opacity=s(me,0,1)*0.5*Is,W.shadow.scale.setScalar(1+Math.max(0,me)*0.3)}),At.bar.opacity=Is*(m?s(Cs*4,0,1):1);let or=i(xe,0.57,0.61);eo.material.opacity=or>0&&or<1?(1-or)*0.5:0,eo.scale.setScalar((1+or*0.35)*Ln),eo.position.y=-gn,At.scrA.color.setScalar(un),At.price.opacity=un*(1-es),At.island.opacity=un,At.scrB.opacity=es*un;let kh=i(xe,0.66,0.73),lr=t(i(xe,0.85,0.89));if(At.mini.opacity=es*s(1-t(i(xe,0.66,0.7))+lr,0,1),Zs)Zs.material.opacity=et*0.7,Js.material.opacity=et*0.3,Js.visible=et>0.01,Js.position.z=bt+8*P+h*0.3%1*_t,_i.visible=et>0.01&&!te,_i.material.uniforms.uOp.value=et,_i.material.uniforms.uT.value=h,gl.forEach((W)=>{let me=l?et>0.5?1:0:d(i(gt,0.12+W.i*0.018,0.24+W.i*0.018),1.1)*(1-t(i(gt,0.84,0.95)));if(W.g=me,W.grp.visible=me>0.003,W.grp.visible)W.grp.scale.z=Math.max(0.001,me)});let ts=a(gt,0.42,0.84,0.04);He("hi",ts);let Il=t(i(xe,0.73,0.85))*315,ra=xe>0.655&&xe<0.895,Pi=-1,co=-1e9;qr.forEach((W)=>{if(W.grp.visible=ra,!ra)return;let me=(W.i*45-Il)*Math.PI/180,_e=(l?1:d(i(kh,W.i*0.06,W.i*0.06+0.5)))*(1-lr),nt=Math.sin(me)*ft,Et=Math.cos(me)*ft,Lt=Math.cos(me)*ft*0.42+10*P+(l?0:Math.sin(h*1.2+W.i)*2.5*P),Ft=Math.max(0,Math.cos(me))**4;if(W.grp.position.set(nt*_e,-(Lt*_e-(1-_e)*L*0.02)+Ft*6*P,Et*_e),W.grp.rotation.set(-(1-_e)*50*c,-Math.sin(me)*22*_e*c,0),W.grp.scale.setScalar(n(0.25,1+Ft*0.16,_e)),W.card.material.opacity=n(0.2,0.6+0.4*Ft,s(_e,0,1)),W.pulse=(W.pulse||0)*Math.exp(-v*3),W.glow.material.opacity=Ft*s(_e,0,1)*0.55+W.pulse*0.7,Et*_e>co)co=Et*_e,Pi=W.i});let ns=a(xe,0.72,0.86,0.02);if(He("bk",ns),ns>0&&Pi!==Fh){if(Fh>=0)Rl=Pi;if(Fh=Pi,Tf(r("bkn"),qr[Pi].n,0.5),!l)gsap.fromTo("#bkn",{y:8,opacity:0.4},{y:0,opacity:1,duration:0.5,ease:"power3.out",overwrite:!0})}if(xe>0.935&&!Oh)Oh=!0,Gg(),Pn.poke(),Pn.hop(),ir(0.5,3.6),Qr(),fh(2.4),Bg();else if(xe<0.9)Oh=!1;if(Hg(v),We.position.set(0,et*90+Xt*30,Zt()*n(1,1.05,dn)*n(1,0.97,et)),We.lookAt(0,-et*20+Xt*8,0),We.updateMatrixWorld(),Mt.updateMatrixWorld(),oi&&oi.visible)oi.matrix.multiplyMatrices(Vr,pn.matrixWorld),oi.updateMatrixWorld(!0);if(ti){if(ae.strength>0.4)ae.strength=0.36;if(ti.scale.setScalar(1-0.3*Xt-0.2*dn+(l?0:Math.sin(h*1.7)*0.006)),ti.updateMatrixWorld(!0),Yr.visible=!te,!te)Yr.matrix.multiplyMatrices(Vr,ti.matrixWorld),Yr.updateMatrixWorld(!0)}if(Ys.uniforms.uRes.value.set(ke*ot,Le*ot),Ts.set(0,qt.position.y-gn,0),m){while(Ih>=1)Ih-=1,ph(1,["gold","white","amber"]);if(Ts.set(0,qt.position.y-gn,0),Dh)Dh=!1,ir(0.5,3.4,ul(2.2)),Qr(),Ml(),bs=1.3,ei(Ts,150,{speed:420,life:[0.5,1.3],size:[2.2,5.6],pal:["gold","amber","white"],drag:2.3,grav:120});if(Nh)Nh=!1,fh(2.2),ir(0.3,3.8,ul(2.4)),Qr(),bs=1.6,ei(Ts,320,{speed:600,life:[0.7,1.7],size:[2.2,6.2],pal:["gold","amber","white"],drag:1.8,grav:160,hdr:1.6});if(xi){let W=Pe>0.57&&Pe<0.83;if(xi.visible=W,Yi.visible=W&&!te,W){let _e=t(i(Pe,0.785,0.81));if(Zr.forEach((nt,Et)=>{let Lt=0.58+nt.k*0.14,Ft=Pe>Lt,bn=l?1:d(i(Pe,Lt,Lt+0.035),1.25);if(Ii.position.set(nt.x,nt.y+(1-bn)*L*0.6,xl),Ii.rotation.set(0,nt.rot,0),Ii.scale.setScalar(Ft?Math.max(0.001,1-_e):0.001),Ii.updateMatrix(),xi.setMatrixAt(Et,Ii.matrix),Ft&&bn>=0.999&&!nt.landed){if(nt.landed=!0,nt.top&&!l){if(Tt.set(nt.x,nt.y+Jr*0.3,xl),qt.localToWorld(Tt),ei(Tt,22,{speed:200,life:[0.35,0.8],size:[1.8,4],pal:["gold","white"],grav:80,drag:2.6}),nt.i===0)Qr()}}else if(!Ft)nt.landed=!1}),xi.instanceMatrix.needsUpdate=!0,Yi.visible)Yi.matrix.multiplyMatrices(Vr,qt.matrixWorld),Yi.matrixWorldNeedsUpdate=!0}let me=t(i(Pe,0.6,0.66))*(1-t(i(Pe,0.78,0.8)));hh.forEach((_e)=>{if(me>0.01)Tt.set(_e.x,ct-qt.position.y,xl+Jr*1.2),qt.localToWorld(Tt),Tt.project(We),_e.el.style.left=((Tt.x*0.5+0.5)*ke).toFixed(1)+"px",_e.el.style.top=((-Tt.y*0.5+0.5)*Le+8).toFixed(1)+"px";_e.el.style.opacity=me.toFixed(3)})}}if(!l&&!m){if(El===0)El=1,Fg(Tt.set(0,qt.position.y,0));if(El===1&&Vt>0.62)El=2,Og(Tt.set(0,qt.position.y,0))}if(zh)zh=!1,Ug(Ts.set(0,qt.position.y-gn,0));ch.forEach((W)=>{if((W.a||0)>0.55&&!W.popped&&W.m.visible)W.popped=!0,W.m.getWorldPosition(Tt),ei(Tt,26,{speed:220,life:[0.4,0.9],size:[2,4.5],pal:["cyan","violet","white"],grav:40});else if((W.a||0)<0.1)W.popped=!1});let Ps=Math.abs(vi-zf)/Math.max(v,0.001);if(zf=vi,!l&&!te&&Nt>0.9){if(Ps>70)ph(Math.min(5,Math.round(Ps/110+Math.random())),["cyan","violet","gold"]);if(Math.abs(Ki)>140)ph(Math.min(4,Math.round(Math.abs(Ki)/160+Math.random())),["cyan","white"])}if(!l&&Nt>0.5){dh+=v*(te?6:16);while(dh>=1){dh-=1;let W=(Math.random()-0.5)*le*2.4,me=(Math.random()-0.5)*le*1.4-20*P;Wr(W,ct+2,me,(Math.random()-0.5)*18,38+Math.random()*62,(Math.random()-0.5)*18,1.8+Math.random()*1.4,(1.3+Math.random()*1.9)*P,Zn[["cyan","violet","gold","cyan"][Math.random()*4|0]],0.25,-14,1.3)}}let aa=s(Cs,0,1)*Is;if(js.material.opacity=aa*0.85,aa>0.01){let W=js.geometry.attributes.position.array,me=0;if(Ss.forEach((_e)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([nt,Et])=>{let Lt=nt*_e.w/2,Ft=_e.grp.position.y+Et*_e.h/2;W[me++]=Lt,W[me++]=Ft,W[me++]=bt+0.5*P,W[me++]=Lt,W[me++]=Ft,W[me++]=_e.grp.position.z})}),js.geometry.attributes.position.needsUpdate=!0,!te&&aa>0.4){ws.set(0,0,1).transformDirection(vn.matrixWorld);for(let _e=0;_e<2;_e++){let nt=Ss[1+(Math.random()*2|0)],Et=Math.random()<0.5?-1:1,Lt=Math.random()<0.5?-1:1;Tt.set(Et*nt.w/2,nt.grp.position.y+Lt*nt.h/2,bt+0.5*P),vn.localToWorld(Tt);let Ft=110+Math.random()*80;Wr(Tt.x,Tt.y,Tt.z,ws.x*Ft,ws.y*Ft,ws.z*Ft,0.55+Math.random()*0.4,(1.6+Math.random()*1.8)*P,Zn.cyan,0,0,1.6)}}}if(df.forEach((W,me)=>{let _e=(h*0.45+me/3)%1;W.visible=et>0.01,W.scale.setScalar(0.12+_e*0.95),W.material.opacity=(1-_e)*et*0.55}),gl.forEach((W)=>{if(W.g>0.85&&!W.popped&&W.grp.visible)W.popped=!0,Tt.set(0,0,W.top),W.grp.localToWorld(Tt),ei(Tt,10,{speed:150,life:[0.35,0.7],size:[1.8,3.6],pal:[W.up?"cyan":"pink","white"],grav:30,drag:2.6});else if(W.g<0.1)W.popped=!1}),Rl>=0){let W=qr[Rl];W.card.getWorldPosition(Tt),ei(Tt,34,{speed:260,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:50}),W.pulse=1,Rl=-1}if(Xt>0.5&&!te&&!l)for(let W=0;W<2;W++){let me=Math.random()*Math.PI*2;Tt.set(Math.cos(me)*ft*1.2,er.position.y,Math.sin(me)*ft*1.2),qt.localToWorld(Tt),Wr(Tt.x,Tt.y,Tt.z,0,50+Math.random()*60,0,1.2+Math.random()*0.6,(1.8+Math.random()*2)*P,Zn[Math.random()<0.7?"cyan":"violet"],0.4,-10,1.4)}if($a.length){if(dn>0.5&&Nt>0.9&&!Ka){if(Ka=!0,$a.forEach((_e,nt)=>{_e.t0=h+0.2+nt*0.13,_e.popped=!1}),!l)ei(Tt.set(0,qt.position.y-gn,40*P),60,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["instagram","facebook","youtube","whatsapp","telegram"],grav:40})}else if(dn<0.2&&Ka)Ka=!1;let me=le*0.98;$a.forEach((_e,nt)=>{_e.a=Ka?l?1:s((h-_e.t0)/0.75,0,1):Math.max(0,_e.a-v*3);let Et=_e.a,Lt=l?Et>0?1:0:d(Et,1.6),Ft=l?1:t(Et);if(_e.grp.visible=Lt>0.01,!_e.grp.visible){_e.mir.visible=!1;return}let bn=(l?0:h*0.3)+nt*Math.PI*2/5+0.35,Mi=me*Ft;if(_e.grp.position.set(Math.sin(bn)*Mi,-gn+ve*0.05-Math.cos(bn)*Mi*0.1+(l?0:Math.sin(h*1.2+nt*1.7)*4*P),Math.cos(bn)*Mi*0.9+12*P),_e.grp.rotation.set(l?0:Math.sin(h*0.8+nt)*0.08,-Math.sin(bn)*0.5+(1-Ft)*3.2,l?0:Math.sin(h*0.6+nt*2)*0.05),_e.grp.scale.setScalar(Math.max(Lt,0.001)),Et>=1&&!_e.popped)_e.popped=!0,_e.grp.getWorldPosition(Tt),ei(Tt,36,{speed:220,life:[0.45,1],size:[2,4.4],pal:[_e.k,_e.k,"white"],grav:50});if(_e.grp.updateMatrixWorld(!0),!te&&oi)_e.mir.visible=!0,_e.mir.matrix.multiplyMatrices(Vr,_e.grp.matrixWorld),_e.mir.updateMatrixWorld(!0);else _e.mir.visible=!1})}if(Ks){let W=ji>0.01&&!l&&!te,me=Ci;$s.forEach((_e)=>{if(W){if(_e.grp.getWorldPosition(Tt),_e.hist.unshift([Tt.x,Tt.y,Tt.z]),_e.hist.length>nr)_e.hist.pop()}else if(_e.hist.length)_e.hist.pop();for(let nt=0;nt<nr;nt++){let Et=_e.i*nr+nt,Lt=_e.hist[nt];if(Lt){me.p.array[Et*3]=Lt[0],me.p.array[Et*3+1]=Lt[1],me.p.array[Et*3+2]=Lt[2];let Ft=1-nt/nr;me.s.array[Et]=(1.5+5*Ft)*P,me.a.array[Et]=Ft*Ft*0.55*Math.max(ji,0.25)}else me.a.array[Et]=0,me.s.array[Et]=0}}),me.p.needsUpdate=!0,me.s.needsUpdate=!0,me.a.needsUpdate=!0,Ks.visible=$s.some((_e)=>_e.hist.length)}Ig(v),$r.material.uniforms.uT.value=h,bs=Math.max(0,bs-v*1.4),$r.material.uniforms.uO.value=Nt*(0.65+0.35*Math.max(Xt,dn,et,Ut))*(1-Jt*0.5)+bs*Nt,$r.position.y=-gn,oh.uT.value=h;let Gh=h-Qi.t<0.5;Qi.s=n(Qi.s,Gh?1:0,1-Math.exp(-v*6)),ro.set(Qi.x/ke*2-1,-(Qi.y/Le)*2+1),As.set(ro.x,ro.y,0.5).unproject(We).sub(We.position).normalize();let Me=-We.position.z/As.z;if(Zi.material.uniforms.uF.value.copy(We.position).addScaledVector(As,Me),Zi.material.uniforms.uFS.value=Qi.s,Zi.material.uniforms.uT.value=h,Zi.material.uniforms.uO.value=Nt,tr.material.uniforms.uT.value=h,tr.material.uniforms.uO.value=Nt,m)ue("h-a",1-t(i(Pe,0.06,0.16)),-30),ue("h-b",a(Pe,0.43,0.57)),ue("h-n",a(Pe,0.64,0.79),-16),ue("h-h",0),ue("c1",a(Pe,0.17,0.42)),ue("c2",a(Pe,0.21,0.42)),ue("c3",a(Pe,0.27,0.43)),ue("src",t(i(Pe,0.64,0.7))*(1-t(i(Pe,0.78,0.8))));else ue("h-a",1-t(i(xe,0.02,0.06)),-30),ue("h-b",a(xe,0.05,0.15)),ue("h-n",a(xe,0.19,0.3)),ue("c1",a(xe,0.4,0.54)),ue("c2",a(xe,0.42,0.54)),ue("c3",a(xe,0.44,0.55)),ue("h-h",a(gt,0.06,0.92),-16);ue("h-d",a(xe,0.64,0.88),-16),ue("h-c",t(i(xe,0.93,0.97)));let xt=xe>0.95;if(Ie("h-c")._cta!==xt)Ie("h-c")._cta=xt,r("h-c").querySelectorAll(".endcta,.follow").forEach((W)=>W.style.pointerEvents=xt?"auto":"none");if(Wg.forEach((W)=>{let me=re[W.id]??0;if(me>0.05&&!W.on)W.on=!0,Vg(W);else if(me<0.01)W.on=!1}),Xg.forEach((W)=>{let me=re[W.id]??0;if(me>0.05&&!W.on)W.on=!0,Tf(W.b,W.text,0.7);else if(me<0.01)W.on=!1}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([W,me,_e],nt)=>{let Et=re[W]??0;if(Et<0.01)return na(ta[nt],0,0,0);let Lt=ia[W],Ft=[_e?Lt.l+Lt.w-34:Lt.l+34,Lt.t+(1-Et)*16];na(ta[nt],Ft,Yg(Zg(Ss[me].mesh,Ss[me].w,Ss[me].h),Ft[0],Ft[1]),Et)}),ns>0.01&&Pi>=0){let W=wh(qr[Pi].card,0,-F/2);na(ta[3],[ke/2,ia.bk.t-6],[W[0],W[1]+4],ns)}else na(ta[3],0,0,0);if(ts>0.01&&Xr&&Xr.grp.visible)na(ta[4],[ia.hi.l+ia.hi.w-12,ia.hi.t-4],wh(Xr.grp,0,0,Xr.top),ts);else na(ta[4],0,0,0);if(m&&Pe<0.8)if(Pe<0.06)Pn.set("idle",l||Vt>3.3?"Heads or tails? Scroll!":"");else if(Pe<0.43)Pn.set("happy","Don't guess. Learn!");else if(Pe<0.6)Pn.set("idle","");else Pn.set("happy","Real gold prices!");else if(w.bottom<innerHeight*0.6)Pn.set("idle","");else if(et>0.3)Pn.set("happy","Real gold candles, in 3D!");else if(xe<0.04)Pn.set("idle",l||Vt>3.3?"Hi, I'm Ice! Scroll down":"");else if(Ut>0.3)Pn.set("happy","Lessons come to your phone");else if(Jt>0.3)Pn.set("idle","Real prices, real lessons");else if(Xt>0.3)Pn.set("happy","Practise on demo first!");else if(xe>0.92)Pn.set("hello","");else Pn.set("idle","");He("hint",xe<0.02&&Vt>1.6?1:0);let mt=(qe*100).toFixed(1)+"%";if(Ie("prog")._w!==mt)Ie("prog")._w=mt,Ie("prog").style.width=mt;H.uT.value=h,H.uA.value=m?Uh:Math.max(Cs*sa,Xt,Ut*0.6,et),H.uK.value.set(_h[0],_h[1],h-xf),Te.uniforms.uT.value=h,Ze.render(v)})})();})();

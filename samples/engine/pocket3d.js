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
(()=>{var zp="188";var kp=0,Eu=1,Gp=2;var Io=1,Hp=2,Ia=3,La=0,Yn=1,Dn=2,ys=0,Lo=1,Ut=2,Ru=3,Cu=4,Wp=5;var Da=100,Vp=101,Xp=102,qp=103,Yp=104,Zp=200,Jp=201,$p=202,Kp=203,Qp=204,jp=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,am=212,om=213,lm=214,cm=0,hm=1,um=2,Pu=3,dm=4,fm=5,pm=6,mm=7,gm=0,_m=1,xm=2,Ji=0,Do=1,No=2,Uo=3,Fo=4,Oo=5,Bo=6,Ar=7;var Er=301,Vs=302,zo=303,ko=304,vm=1000,Tc=1001,ym=1002,hi=1003,Ac=1004;var Iu=1005;var Gn=1006,Mm=1007;var Na=1008;var Pi=1009,Sm=1010,bm=1011,Go=1012,Lu=1013,Xs=1014,$i=1015,An=1016,Du=1017,Nu=1018,Rr=1020,wm=35902,Tm=35899,Am=1021,Em=1022,Ms=1023,Cr=1026,Ss=1027,Rm=1028,Uu=1029,Pr=1030,Fu=1031;var Ou=1033,Ec=33776,Rc=33777,Cc=33778,Pc=33779,Bu=35840,zu=35841,ku=35842,Gu=35843,Hu=36196,Wu=37492,Vu=37496,Xu=37488,qu=37489,Ic=37490,Yu=37491,Zu=37808,Ju=37809,$u=37810,Ku=37811,Qu=37812,ju=37813,ed=37814,td=37815,nd=37816,id=37817,sd=37818,rd=37819,ad=37820,od=37821,ld=36492,cd=36494,hd=36495,ud=36283,dd=36284,Lc=36285,fd=36286;var pd=0,Cm=1,Ir="",Ho="srgb",md="srgb-linear",gd="linear",tn="srgb";var Pm=512,Im=513,Lm=514,_d=515,Dm=516,Nm=517,xd=518,vd=519;var Lr=35048;var yd="300 es",Md=2000;function p0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var m0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")m0.Float16Array=Float16Array;function g0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Eo(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Um(){let e=Eo("canvas");return e.style.display="block",e}var Kf={},Ca=null;function Sd(...e){let t="THREE."+e.shift();if(Ca)Ca("log",t,...e);else console.log(t,...e)}function Fm(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function _t(...e){e=Fm(e);let t="THREE."+e.shift();if(Ca)Ca("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function gt(...e){e=Fm(e);let t="THREE."+e.shift();if(Ca)Ca("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function mi(...e){let t=e.join(" ");if(t in Kf)return;Kf[t]=!0,_t(...e)}function Om(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Bm={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class bs{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,yc=180/Math.PI;function Ua(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[e&255]+Xn[e>>8&255]+Xn[e>>16&255]+Xn[e>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[n&63|128]+Xn[n>>8&255]+"-"+Xn[n>>16&255]+Xn[n>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Rt(e,t,n){return Math.max(t,Math.min(n,e))}function _0(e,t){return(e%t+t)%t}function Zh(e,t,n){return(1-n)*e+n*t}function Dc(e){return Math.pow(2,Math.floor(Math.log2(e)))}function bd(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function x0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=bd(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function v0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=bd(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class _e{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ws{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],f=s[r+0],u=s[r+1],m=s[r+2],x=s[r+3];if(d!==x||o!==f||l!==u||c!==m){let S=o*f+l*u+c*m+d*x;if(S<0)f=-f,u=-u,m=-m,x=-x,S=-S;let p=1-a;if(S<0.9995){let g=Math.acos(S),R=Math.sin(g);p=Math.sin(p*g)/R,a=Math.sin(a*g)/R,o=o*p+f*a,l=l*p+u*a,c=c*p+m*a,d=d*p+x*a}else{o=o*p+f*a,l=l*p+u*a,c=c*p+m*a,d=d*p+x*a;let g=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=g,l*=g,c*=g,d*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],d=s[r],f=s[r+1],u=s[r+2],m=s[r+3];return e[t]=a*m+c*d+o*u-l*f,e[t+1]=o*m+c*f+l*d-a*u,e[t+2]=l*m+c*u+a*f-o*d,e[t+3]=c*m-a*d-o*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),d=a(s/2),f=o(n/2),u=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=f*c*d+l*u*m,this._y=l*u*d-f*c*m,this._z=l*c*m+f*u*d,this._w=l*c*d-f*u*m;break;case"YXZ":this._x=f*c*d+l*u*m,this._y=l*u*d-f*c*m,this._z=l*c*m-f*u*d,this._w=l*c*d+f*u*m;break;case"ZXY":this._x=f*c*d-l*u*m,this._y=l*u*d+f*c*m,this._z=l*c*m+f*u*d,this._w=l*c*d-f*u*m;break;case"ZYX":this._x=f*c*d-l*u*m,this._y=l*u*d+f*c*m,this._z=l*c*m-f*u*d,this._w=l*c*d+f*u*m;break;case"YZX":this._x=f*c*d+l*u*m,this._y=l*u*d+f*c*m,this._z=l*c*m-f*u*d,this._w=l*c*d-f*u*m;break;case"XZY":this._x=f*c*d-l*u*m,this._y=l*u*d-f*c*m,this._z=l*c*m+f*u*d,this._w=l*c*d+f*u*m;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10],f=n+a+d;if(f>0){let u=0.5/Math.sqrt(f+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+o*l+r*d-a*c,this.y=n+o*c+a*l-s*d,this.z=i+o*d+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Jh=new U,Qf=new ws;class bt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],d=n[7],f=n[2],u=n[5],m=n[8],x=i[0],S=i[3],p=i[6],g=i[1],R=i[4],E=i[7],T=i[2],C=i[5],P=i[8];return s[0]=r*x+a*g+o*T,s[3]=r*S+a*R+o*C,s[6]=r*p+a*E+o*P,s[1]=l*x+c*g+d*T,s[4]=l*S+c*R+d*C,s[7]=l*p+c*E+d*P,s[2]=f*x+u*g+m*T,s[5]=f*S+u*R+m*C,s[8]=f*p+u*E+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=c*r-a*l,f=a*o-c*s,u=l*s-r*o,m=t*d+n*f+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=f*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=u*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($h.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($h.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($h.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var $h=new bt,jf=new bt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ep=new bt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function y0(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ra(s.r),s.g=Ra(s.g),s.b=Ra(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:jf,fromXYZ:ep,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:jf,fromXYZ:ep,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Lt=y0();function xs(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ra(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var pa;class wd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(pa===void 0)pa=Eo("canvas");pa.width=e.width,pa.height=e.height;let i=pa.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=xs(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(xs(t[n]/255)*255);else t[n]=xs(t[n]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var M0=0;class Wo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Ua(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Kh(i[r].image));else s.push(Kh(i[r]))}else s=Kh(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Kh(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return wd.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return _t("Texture: Unable to serialize Texture."),{}}var S0=0,Qh=new U;class Pn extends bs{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Pn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Ua(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=300;Pn.DEFAULT_ANISOTROPY=1;class on{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],d=o[8],f=o[1],u=o[5],m=o[9],x=o[2],S=o[6],p=o[10];if(Math.abs(c-f)<0.01&&Math.abs(d-x)<0.01&&Math.abs(m-S)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(d+x)<0.1&&Math.abs(m+S)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,E=(u+1)/2,T=(p+1)/2,C=(c+f)/4,P=(d+x)/4,_=(m+S)/4;if(R>E&&R>T)if(R<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(R),i=C/n,s=P/n;else if(E>T)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=C/i,s=_/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=P/s,i=_/s;return this.set(n,i,s,t),this}let g=Math.sqrt((S-m)*(S-m)+(d-x)*(d-x)+(f-c)*(f-c));if(Math.abs(g)<0.001)g=1;return this.x=(S-m)/g,this.y=(d-x)/g,this.z=(f-c)/g,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Td extends bs{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Pn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Wo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends Td{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Nc extends Pn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ad extends Pn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ht{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,d,f,u,m,x,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,d,f,u,m,x,S)}set(e,t,n,i,s,r,a,o,l,c,d,f,u,m,x,S){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=x,p[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ma.setFromMatrixColumn(e,0).length(),s=1/ma.setFromMatrixColumn(e,1).length(),r=1/ma.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=r*c,u=r*d,m=a*c,x=a*d;t[0]=o*c,t[4]=-o*d,t[8]=l,t[1]=u+m*l,t[5]=f-x*l,t[9]=-a*o,t[2]=x-f*l,t[6]=m+u*l,t[10]=r*o}else if(e.order==="YXZ"){let f=o*c,u=o*d,m=l*c,x=l*d;t[0]=f+x*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*d,t[5]=r*c,t[9]=-a,t[2]=u*a-m,t[6]=x+f*a,t[10]=r*o}else if(e.order==="ZXY"){let f=o*c,u=o*d,m=l*c,x=l*d;t[0]=f-x*a,t[4]=-r*d,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*c,t[9]=x-f*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let f=r*c,u=r*d,m=a*c,x=a*d;t[0]=o*c,t[4]=m*l-u,t[8]=f*l+x,t[1]=o*d,t[5]=x*l+f,t[9]=u*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let f=r*o,u=r*l,m=a*o,x=a*l;t[0]=o*c,t[4]=x-f*d,t[8]=m*d+u,t[1]=d,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*d+m,t[10]=f-x*d}else if(e.order==="XZY"){let f=r*o,u=r*l,m=a*o,x=a*l;t[0]=o*c,t[4]=-d,t[8]=l*c,t[1]=f*d+x,t[5]=r*c,t[9]=u*d-m,t[2]=m*d-u,t[6]=a*c,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b0,e,w0)}lookAt(e,t,n){let i=this.elements;if(li.subVectors(e,t),li.lengthSq()===0)li.z=1;if(li.normalize(),ks.crossVectors(n,li),ks.lengthSq()===0){if(Math.abs(n.z)===1)li.x+=0.0001;else li.z+=0.0001;li.normalize(),ks.crossVectors(n,li)}return ks.normalize(),Bl.crossVectors(li,ks),i[0]=ks.x,i[4]=Bl.x,i[8]=li.x,i[1]=ks.y,i[5]=Bl.y,i[9]=li.y,i[2]=ks.z,i[6]=Bl.z,i[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],d=n[5],f=n[9],u=n[13],m=n[2],x=n[6],S=n[10],p=n[14],g=n[3],R=n[7],E=n[11],T=n[15],C=i[0],P=i[4],_=i[8],b=i[12],N=i[1],G=i[5],B=i[9],X=i[13],z=i[2],k=i[6],K=i[10],ee=i[14],H=i[3],te=i[7],Z=i[11],ie=i[15];return s[0]=r*C+a*N+o*z+l*H,s[4]=r*P+a*G+o*k+l*te,s[8]=r*_+a*B+o*K+l*Z,s[12]=r*b+a*X+o*ee+l*ie,s[1]=c*C+d*N+f*z+u*H,s[5]=c*P+d*G+f*k+u*te,s[9]=c*_+d*B+f*K+u*Z,s[13]=c*b+d*X+f*ee+u*ie,s[2]=m*C+x*N+S*z+p*H,s[6]=m*P+x*G+S*k+p*te,s[10]=m*_+x*B+S*K+p*Z,s[14]=m*b+x*X+S*ee+p*ie,s[3]=g*C+R*N+E*z+T*H,s[7]=g*P+R*G+E*k+T*te,s[11]=g*_+R*B+E*K+T*Z,s[15]=g*b+R*X+E*ee+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],d=e[6],f=e[10],u=e[14],m=e[3],x=e[7],S=e[11],p=e[15],g=o*u-l*f,R=a*u-l*d,E=a*f-o*d,T=r*u-l*c,C=r*f-o*c,P=r*d-a*c;return t*(x*g-S*R+p*E)-n*(m*g-S*T+p*C)+i*(m*R-x*T+p*P)-s*(m*E-x*C+S*P)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=e[9],f=e[10],u=e[11],m=e[12],x=e[13],S=e[14],p=e[15],g=t*a-n*r,R=t*o-i*r,E=t*l-s*r,T=n*o-i*a,C=n*l-s*a,P=i*l-s*o,_=c*x-d*m,b=c*S-f*m,N=c*p-u*m,G=d*S-f*x,B=d*p-u*x,X=f*p-u*S,z=g*X-R*B+E*G+T*N-C*b+P*_;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(a*X-o*B+l*G)*k,e[1]=(i*B-n*X-s*G)*k,e[2]=(x*P-S*C+p*T)*k,e[3]=(f*C-d*P-u*T)*k,e[4]=(o*N-r*X-l*b)*k,e[5]=(t*X-i*N+s*b)*k,e[6]=(S*E-m*P-p*R)*k,e[7]=(c*P-f*E+u*R)*k,e[8]=(r*B-a*N+l*_)*k,e[9]=(n*N-t*B-s*_)*k,e[10]=(m*C-x*E+p*g)*k,e[11]=(d*E-c*C-u*g)*k,e[12]=(a*b-r*G-o*_)*k,e[13]=(t*G-n*b+i*_)*k,e[14]=(x*R-m*T-S*g)*k,e[15]=(c*T-d*R+f*g)*k,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,d=a+a,f=s*l,u=s*c,m=s*d,x=r*c,S=r*d,p=a*d,g=o*l,R=o*c,E=o*d,{x:T,y:C,z:P}=n;return i[0]=(1-(x+p))*T,i[1]=(u+E)*T,i[2]=(m-R)*T,i[3]=0,i[4]=(u-E)*C,i[5]=(1-(f+p))*C,i[6]=(S+g)*C,i[7]=0,i[8]=(m+R)*P,i[9]=(S-g)*P,i[10]=(1-(f+x))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ma.set(i[0],i[1],i[2]).length(),a=ma.set(i[4],i[5],i[6]).length(),o=ma.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Ai.copy(this);let l=1/r,c=1/a,d=1/o;return Ai.elements[0]*=l,Ai.elements[1]*=l,Ai.elements[2]*=l,Ai.elements[4]*=c,Ai.elements[5]*=c,Ai.elements[6]*=c,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,t.setFromRotationMatrix(Ai),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),m,x;if(o)m=s/(r-s),x=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),m,x;if(o)m=1/(r-s),x=r/(r-s);else if(a===2000)m=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ma=new U,Ai=new Ht,b0=new U(0,0,0),w0=new U(1,1,1),ks=new U,Bl=new U,li=new U,tp=new Ht,np=new ws;class vs{constructor(e=0,t=0,n=0,i=vs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Rt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Rt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(f,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Rt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Rt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return np.setFromEuler(this),this.setFromQuaternion(np,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vs.DEFAULT_ORDER="XYZ";class Vo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var T0=0,ip=new U,ga=new ws,fs=new Ht,zl=new U,_o=new U,A0=new U,E0=new ws,sp=new U(1,0,0),rp=new U(0,1,0),ap=new U(0,0,1),op={type:"added"},R0={type:"removed"},_a={type:"childadded",child:null},jh={type:"childremoved",child:null},eu=!0,tu=!0;class kn extends bs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();let e=new U,t=new vs,n=new ws,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new bt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=eu,this.matrixWorldAutoUpdate=tu,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(sp,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(ap,e)}translateOnAxis(e,t){return ip.copy(e).applyQuaternion(this.quaternion),this.position.add(ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sp,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)zl.copy(e);else zl.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)fs.lookAt(_o,zl,this.up);else fs.lookAt(zl,_o,this.up);if(this.quaternion.setFromRotationMatrix(fs),i)fs.extractRotation(i.matrixWorld),ga.setFromRotationMatrix(fs),this.quaternion.premultiply(ga.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return gt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(op),_a.child=e,this.dispatchEvent(_a),_a.child=null;else gt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),jh.child=e,this.dispatchEvent(jh),jh.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld);return e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(op),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,A0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let d=o[l];s(e.shapes,d)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),d=r(e.shapes),f=r(e.skeletons),u=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(f.length>0)n.skeletons=f;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tu=e}}kn.DEFAULT_UP=new U(0,1,0);class zn extends kn{constructor(){super();this.isGroup=!0,this.type="Group"}}var C0={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let S=t.getJointPose(x,n),p=this._getHandJoint(l,x);if(S!==null)p.matrix.fromArray(S.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=S.radius;p.visible=S!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=c.position.distanceTo(d.position),u=0.02,m=0.005;if(l.inputState.pinching&&f>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(C0)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},vr={h:0,s:0,l:0};function nu(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Lt.workingColorSpace){if(e=_0(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=nu(r,s,e+0.3333333333333333),this.g=nu(r,s,e),this.b=nu(r,s,e-0.3333333333333333)}return Lt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)_t("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else _t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=zm[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else _t("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Lt.workingToColorSpace(qn.copy(this),e),Math.round(Rt(qn.r*255,0,255))*65536+Math.round(Rt(qn.g*255,0,255))*256+Math.round(Rt(qn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(qn.copy(this),t);let{r:n,g:i,b:s}=qn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=c<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e="srgb"){Lt.workingToColorSpace(qn.copy(this),e);let{r:t,g:n,b:i}=qn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Ei),e.getHSL(vr),Ei.s===0)Ei.h=vr.h;if(vr.s===0)vr.h=Ei.h;let n=Zh(Ei.h,vr.h,t),i=Zh(Ei.s,vr.s,t),s=Zh(Ei.l,vr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var qn=new Ke;Ke.NAMES=zm;class qs extends kn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Ri=new U,ps=new U,iu=new U,ms=new U,xa=new U,va=new U,lp=new U,su=new U,ru=new U,au=new U,ou=new on,lu=new on,cu=new on;class qi{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ri.subVectors(e,t),i.cross(Ri);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ri.subVectors(i,t),ps.subVectors(n,t),iu.subVectors(e,t);let r=Ri.dot(Ri),a=Ri.dot(ps),o=Ri.dot(iu),l=ps.dot(ps),c=ps.dot(iu),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(l*o-a*c)*f,m=(r*c-a*o)*f;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,ms)===null)return!1;return ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,ms)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ms.x),o.addScaledVector(r,ms.y),o.addScaledVector(a,ms.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return ou.setScalar(0),lu.setScalar(0),cu.setScalar(0),ou.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ou,s.x),r.addScaledVector(lu,s.y),r.addScaledVector(cu,s.z),r}static isFrontFacing(e,t,n,i){return Ri.subVectors(n,t),ps.subVectors(e,t),Ri.cross(ps).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Ri.cross(ps).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return qi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return qi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return qi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;xa.subVectors(i,n),va.subVectors(s,n),su.subVectors(e,n);let o=xa.dot(su),l=va.dot(su);if(o<=0&&l<=0)return t.copy(n);ru.subVectors(e,i);let c=xa.dot(ru),d=va.dot(ru);if(c>=0&&d<=c)return t.copy(i);let f=o*d-c*l;if(f<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(xa,r);au.subVectors(e,s);let u=xa.dot(au),m=va.dot(au);if(m>=0&&u<=m)return t.copy(s);let x=u*l-o*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(va,a);let S=c*m-u*d;if(S<=0&&d-c>=0&&u-m>=0)return lp.subVectors(s,i),a=(d-c)/(d-c+(u-m)),t.copy(i).addScaledVector(lp,a);let p=1/(S+x+f);return r=x*p,a=f*p,t.copy(n).addScaledVector(xa,r).addScaledVector(va,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ts{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Ci);else Ci.fromBufferAttribute(s,r);Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();kl.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();kl.copy(n.boundingBox)}kl.applyMatrix4(e.matrixWorld),this.union(kl)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(xo),Gl.subVectors(this.max,xo),ya.subVectors(e.a,xo),Ma.subVectors(e.b,xo),Sa.subVectors(e.c,xo),!hu(P0,ya,Ma,Sa,Gl))return!1;Gs.subVectors(Ma,ya),Hs.subVectors(Sa,Ma),yr.subVectors(ya,Sa);let t=[0,-Gs.z,Gs.y,0,-Hs.z,Hs.y,0,-yr.z,yr.y,Gs.z,0,-Gs.x,Hs.z,0,-Hs.x,yr.z,0,-yr.x,-Gs.y,Gs.x,0,-Hs.y,Hs.x,0,-yr.y,yr.x,0];if(!hu(t,ya,Ma,Sa,Gl))return!1;return Hl.crossVectors(Gs,Hs),t=[Hl.x,Hl.y,Hl.z],hu(t,ya,Ma,Sa,Gl)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Ci).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var gs=[new U,new U,new U,new U,new U,new U,new U,new U],Ci=new U,kl=new Ts,ya=new U,Ma=new U,Sa=new U,Gs=new U,Hs=new U,yr=new U,xo=new U,Gl=new U,Hl=new U,Mr=new U,P0=[1,0,0,0,1,0,0,0,1];function hu(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Mr.fromArray(e,r);let o=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),l=t.dot(Mr),c=n.dot(Mr),d=i.dot(Mr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Tn=new U,Wl=new _e,I0=0;class Zi extends bs{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?bd(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):x0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):v0(e,this.array)}}class Uc extends Zi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fc extends Zi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Zi{constructor(e,t,n){super(new Float32Array(e),t,n)}}var L0=new Ts,vo=new U,uu=new U;class As{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else L0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(vo,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(uu)),this.expandByPoint(vo.copy(e.center).sub(uu));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var D0=0,pi=new Ht,du=new kn,ba=new U,ci=new Ts,yo=new Ts,Wi=new U,Vl=new U,Xl=new U;class Kt extends bs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((p0(e))?Fc:Uc)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new bt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ts;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(ci.setFromBufferAttribute(s),this.morphTargetsRelative)Vl.addVectors(this.boundingBox.min,ci.min),Xl.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Vl),this.boundingBox.expandByPoint(Xl);else this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new As;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(yo.setFromBufferAttribute(a),this.morphTargetsRelative)Vl.addVectors(ci.min,yo.min),Xl.addVectors(ci.max,yo.max),ci.expandByPoint(Vl),ci.expandByPoint(Xl);else ci.expandByPoint(yo.min),ci.expandByPoint(yo.max)}ci.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Wi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Wi));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Wi.fromBufferAttribute(a,l),o)ba.fromBufferAttribute(e,l),Wi.add(ba);i=Math.max(i,n.distanceToSquared(Wi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Zi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new U,o[b]=new U;let c=new U,d=new U,f=new U,u=new _e,m=new _e,x=new _e,S=new U,p=new U;function g(b,N,G){l[b]=l[N]=l[G]=1,c.fromBufferAttribute(n,b),d.fromBufferAttribute(n,N),f.fromBufferAttribute(n,G),u.fromBufferAttribute(s,b),m.fromBufferAttribute(s,N),x.fromBufferAttribute(s,G),d.sub(c),f.sub(c),m.sub(u),x.sub(u);let B=1/(m.x*x.y-x.x*m.y);if(!isFinite(B))return;S.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(B),p.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(B),a[b].add(S),a[N].add(S),a[G].add(S),o[b].add(p),o[N].add(p),o[G].add(p)}let R=this.groups;if(R.length===0)R=[{start:0,count:e.count}];for(let b=0,N=R.length;b<N;++b){let G=R[b],{start:B,count:X}=G;for(let z=B,k=Math.min(e.count,B+X);z<k;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let E=new U,T=new U,C=new U,P=new U;function _(b){C.fromBufferAttribute(i,b),P.copy(C);let N=a[b];if(E.copy(N),E.sub(C.multiplyScalar(C.dot(N))).normalize(),E.lengthSq()===0){if(Math.abs(P.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(P,E).normalize()}T.crossVectors(P,N);let B=T.dot(o[b])<0?-1:1;r.setXYZW(b,E.x,E.y,E.z,B)}for(let b=0,N=n.count;b<N;++b)if(l[b])_(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new U,s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,d=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),x=e.getX(f+1),S=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:d}=a,f=new l.constructor(o.length*c),u=0,m=0;for(let x=0,S=o.length;x<S;x++){if(a.isInterleavedBufferAttribute)u=o[x]*a.data.stride+a.offset;else u=o[x]*c;for(let p=0;p<c;p++)f[m++]=l[u++]}return new Zi(f,c,d)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Kt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,d=l.length;c<d;c++){let f=l[c],u=e(f,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],d=s[l];for(let f=0,u=d.length;f<u;f++)c.push(d[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var fu=new U,N0=new U,U0=new bt;class Xi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=fu.subVectors(n,t).cross(N0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(fu),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U0.getNormalMatrix(e),i=this.coplanarPoint(fu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var F0=0;class Es extends bs{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ua(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ke().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Xi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new _e().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var _s=new U,pu=new U,ql=new U,Yl=new U;class Fa{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return _s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){pu.copy(e).add(t).multiplyScalar(0.5),ql.copy(t).sub(e).normalize(),Yl.copy(this.origin).sub(pu);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ql),a=Yl.dot(this.direction),o=-Yl.dot(ql),l=Yl.lengthSq(),c=Math.abs(1-r*r),d,f,u,m;if(c>0)if(d=r*o-a,f=r*a-o,m=s*c,d>=0)if(f>=-m)if(f<=m){let x=1/c;d*=x,f*=x,u=d*(d+r*f+2*a)+f*(r*d+f+2*o)+l}else f=s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;else f=-s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;else if(f<=-m)d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-o),s),u=-d*d+f*(f+2*o)+l;else if(f<=m)d=0,f=Math.min(Math.max(-s,-o),s),u=f*(f+2*o)+l;else d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-o),s),u=-d*d+f*(f+2*o)+l;else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(pu).addScaledVector(ql,f);return u}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),i=_s.dot(_s)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d;else a=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,d=e.x-r.x,f=e.y-r.y,u=e.z-r.z,m=t.x-r.x,x=t.y-r.y,S=t.z-r.z,p=n.x-r.x,g=n.y-r.y,R=n.z-r.z,E=Math.abs(o),T=Math.abs(l),C=Math.abs(c),P,_,b,N,G,B,X,z,k,K,ee,H;if(E>=T&&E>=C)if(b=o,B=d,k=m,H=p,o>=0)P=l,_=c,N=f,G=u,X=x,z=S,K=g,ee=R;else P=c,_=l,N=u,G=f,X=S,z=x,K=R,ee=g;else if(T>=C)if(b=l,B=f,k=x,H=g,l>=0)P=c,_=o,N=u,G=d,X=S,z=m,K=R,ee=p;else P=o,_=c,N=d,G=u,X=m,z=S,K=p,ee=R;else if(b=c,B=u,k=S,H=R,c>=0)P=o,_=l,N=d,G=f,X=m,z=x,K=p,ee=g;else P=l,_=o,N=f,G=d,X=x,z=m,K=g,ee=p;if(b===0)return null;let te=P/b,Z=_/b,ie=1/b,Pe=N-te*B,Fe=G-Z*B,ae=X-te*k,fe=z-Z*k,Ae=K-te*H,Me=ee-Z*H,xe=Ae*fe-Me*ae,ue=Pe*Me-Fe*Ae,qe=ae*Fe-fe*Pe;if(i){if(xe<0||ue<0||qe<0)return null}else if((xe<0||ue<0||qe<0)&&(xe>0||ue>0||qe>0))return null;let le=xe+ue+qe;if(le===0)return null;let oe=ie*(xe*B+ue*k+qe*H);if(le>0?oe<0:oe>0)return null;return this.at(oe/le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ft extends Es{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var cp=new Ht,Sr=new Fa,Zl=new As,hp=new U,Jl=new U,$l=new U,Kl=new U,up=new U,dp=new U,fp=new U,Ql=new _e,jl=new _e,ec=new _e,mu=new on,tc=new on,pp=new U,nc=new U;class We extends kn{constructor(e=new Kt,t=new Ft){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){tc.setScalar(0);for(let l=0,c=r.length;l<c;l++){let d=o[l];if(d===0)continue;if(mu.fromBufferAttribute(r[l],t),a)tc.addScaledVector(mu,d);else tc.addScaledVector(mu.sub(n),d)}n.add(tc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Zl.copy(n.boundingSphere),Zl.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),Zl.containsPoint(Sr.origin)===!1){if(Sr.intersectSphere(Zl,hp)===null)return;if(Sr.origin.distanceToSquared(hp)>(e.far-e.near)**2)return}if(cp.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(cp),n.boundingBox!==null){if(Sr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Sr)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:f,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){let S=f[m],p=r[S.materialIndex],g=Math.max(S.start,u.start),R=Math.min(a.count,Math.min(S.start+S.count,u.start+u.count));for(let E=g,T=R;E<T;E+=3){let C=a.getX(E),P=a.getX(E+1),_=a.getX(E+2);if(i=ic(this,p,e,n,l,c,d,C,P,_),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let S=m,p=x;S<p;S+=3){let g=a.getX(S),R=a.getX(S+1),E=a.getX(S+2);if(i=ic(this,r,e,n,l,c,d,g,R,E),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){let S=f[m],p=r[S.materialIndex],g=Math.max(S.start,u.start),R=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let E=g,T=R;E<T;E+=3){let C=E,P=E+1,_=E+2;if(i=ic(this,p,e,n,l,c,d,C,P,_),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let S=m,p=x;S<p;S+=3){let g=S,R=S+1,E=S+2;if(i=ic(this,r,e,n,l,c,d,g,R,E),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function O0(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;nc.copy(o),nc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nc);if(c<n.near||c>n.far)return null;return{distance:c,point:nc.clone(),object:e}}function ic(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Jl),e.getVertexAttribute("position",l,$l),e.getVertexAttribute("position",c,Kl);let d=O0(e,t,n,i,Jl,$l,Kl,pp);if(d){let f=new U;if(qi.getBarycoord(pp,Jl,$l,Kl,f),s)e.getVertexAttribute("uv",o,Ql),e.getVertexAttribute("uv",l,jl),e.getVertexAttribute("uv",c,ec),d.uv=new _e().addScaledVector(Ql,f.x).addScaledVector(jl,f.y).addScaledVector(ec,f.z);if(r)e.getVertexAttribute("uv1",o,Ql),e.getVertexAttribute("uv1",l,jl),e.getVertexAttribute("uv1",c,ec),d.uv1=new _e().addScaledVector(Ql,f.x).addScaledVector(jl,f.y).addScaledVector(ec,f.z);if(a){if(e.getVertexAttribute("normal",o,up),e.getVertexAttribute("normal",l,dp),e.getVertexAttribute("normal",c,fp),d.normal=new U().addScaledVector(up,f.x).addScaledVector(dp,f.y).addScaledVector(fp,f.z),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new U,materialIndex:0};qi.getNormal(Jl,$l,Kl,u.normal),d.face=u,d.barycoord=f}return d}class Oc extends Pn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,d,f){super(null,r,a,o,l,c,i,s,d,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mc extends Zi{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var wa=new Ht,mp=new Ht,sc=[],gp=new Ts,B0=new Ht,Mo=new We,So=new As;class Oa extends We{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,B0)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Ts;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wa),gp.copy(e.boundingBox).applyMatrix4(wa),this.boundingBox.union(gp)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new As;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wa),So.copy(e.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,wa),mp.multiplyMatrices(n,wa),Mo.matrixWorld=mp,Mo.raycast(e,sc);for(let r=0,a=sc.length;r<a;r++){let o=sc[r];o.instanceId=s,o.object=this,t.push(o)}sc.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Oc(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var br=new As,z0=new _e(0.5,0.5),rc=new U;class wr{constructor(e=new Xi,t=new Xi,n=new Xi,i=new Xi,s=new Xi,r=new Xi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],f=s[6],u=s[7],m=s[8],x=s[9],S=s[10],p=s[11],g=s[12],R=s[13],E=s[14],T=s[15];if(i[0].setComponents(l-r,u-c,p-m,T-g).normalize(),i[1].setComponents(l+r,u+c,p+m,T+g).normalize(),i[2].setComponents(l+a,u+d,p+x,T+R).normalize(),i[3].setComponents(l-a,u-d,p-x,T-R).normalize(),n)i[4].setComponents(o,f,S,E).normalize(),i[5].setComponents(l-o,u-f,p-S,T-E).normalize();else if(i[4].setComponents(l-o,u-f,p-S,T-E).normalize(),t===2000)i[5].setComponents(l+o,u+f,p+S,T+E).normalize();else if(t===2001)i[5].setComponents(o,f,S,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=z0.distanceTo(e.center);return br.radius=0.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(rc.x=i.normal.x>0?e.max.x:e.min.x,rc.y=i.normal.y>0?e.max.y:e.min.y,rc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var _p=new Ht;class Bc{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(_p.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new wr;n[i].setFromProjectionMatrix(_p,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new wr;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Bc().copy(this)}}class Ba extends Es{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Sc=new U,bc=new U,xp=new Ht,bo=new Fa,ac=new As,gu=new U,vp=new U;class Ed extends kn{constructor(e=new Kt,t=new Ba){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Sc.fromBufferAttribute(t,i-1),bc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Sc.distanceTo(bc);e.setAttribute("lineDistance",new st(n,1))}else _t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ac.copy(n.boundingSphere),ac.applyMatrix4(i),ac.radius+=s,e.ray.intersectsSphere(ac)===!1)return;xp.copy(i).invert(),bo.copy(e.ray).applyMatrix4(xp);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let x=u,S=m-1;x<S;x+=l){let p=c.getX(x),g=c.getX(x+1),R=oc(this,e,bo,o,p,g,x);if(R)t.push(R)}if(this.isLineLoop){let x=c.getX(m-1),S=c.getX(u),p=oc(this,e,bo,o,x,S,m-1);if(p)t.push(p)}}else{let u=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let x=u,S=m-1;x<S;x+=l){let p=oc(this,e,bo,o,x,x+1,x);if(p)t.push(p)}if(this.isLineLoop){let x=oc(this,e,bo,o,m-1,u,m-1);if(x)t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function oc(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(Sc.fromBufferAttribute(o,s),bc.fromBufferAttribute(o,r),n.distanceSqToSegment(Sc,bc,gu,vp)>i)return;gu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(gu);if(c<t.near||c>t.far)return;return{distance:c,point:vp.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var yp=new U,Mp=new U;class qo extends Ed{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)yp.fromBufferAttribute(t,i),Mp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yp.distanceTo(Mp);e.setAttribute("lineDistance",new st(n,1))}else _t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rd extends Es{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Sp=new Ht,Su=new Fa,lc=new As,cc=new U;class Ii extends kn{constructor(e=new Kt,t=new Rd){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(lc.copy(n.boundingSphere),lc.applyMatrix4(i),lc.radius+=s,e.ray.intersectsSphere(lc)===!1)return;Sp.copy(i).invert(),Su.copy(e.ray).applyMatrix4(Sp);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let m=f,x=u;m<x;m++){let S=l.getX(m);cc.fromBufferAttribute(d,S),bp(cc,S,o,i,e,t,this)}}else{let f=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let m=f,x=u;m<x;m++)cc.fromBufferAttribute(d,m),bp(cc,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bp(e,t,n,i,s,r,a){let o=Su.distanceSqToPoint(e);if(o<n){let l=new U;Su.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class zc extends Pn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kc extends Pn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ys extends Pn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Gc extends Ys{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hc extends Pn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ti extends Kt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(d,2));function m(x,S,p,g,R,E,T,C,P,_,b){let N=E/P,G=T/_,B=E/2,X=T/2,z=C/2,k=P+1,K=_+1,ee=0,H=0,te=new U;for(let Z=0;Z<K;Z++){let ie=Z*G-X;for(let Pe=0;Pe<k;Pe++){let Fe=Pe*N-B;te[x]=Fe*g,te[S]=ie*R,te[p]=z,l.push(te.x,te.y,te.z),te[x]=0,te[S]=0,te[p]=C>0?1:-1,c.push(te.x,te.y,te.z),d.push(Pe/P),d.push(1-Z/_),ee+=1}}for(let Z=0;Z<_;Z++)for(let ie=0;ie<P;ie++){let Pe=f+ie+k*Z,Fe=f+ie+k*(Z+1),ae=f+(ie+1)+k*(Z+1),fe=f+(ie+1)+k*Z;o.push(Pe,Fe,fe),o.push(Fe,ae,fe),H+=6}a.addGroup(u,H,b),u+=H,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ki extends Kt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new U,c=new _e;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[f]/e+1)/2,c.y=(r[f+1]/e+1)/2,o.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Li extends Kt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],f=[],u=[],m=0,x=[],S=n/2,p=0;if(g(),r===!1){if(e>0)R(!0);if(t>0)R(!1)}this.setIndex(c),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(u,2));function g(){let E=new U,T=new U,C=0,P=(t-e)/n;for(let _=0;_<=s;_++){let b=[],N=_/s,G=N*(t-e)+e;for(let B=0;B<=i;B++){let X=B/i,z=X*o+a,k=Math.sin(z),K=Math.cos(z);T.x=G*k,T.y=-N*n+S,T.z=G*K,d.push(T.x,T.y,T.z),E.set(k,P,K).normalize(),f.push(E.x,E.y,E.z),u.push(X,1-N),b.push(m++)}x.push(b)}for(let _=0;_<i;_++)for(let b=0;b<s;b++){let N=x[b][_],G=x[b+1][_],B=x[b+1][_+1],X=x[b][_+1];if(e>0||b!==0)c.push(N,G,X),C+=3;if(t>0||b!==s-1)c.push(G,B,X),C+=3}l.addGroup(p,C,0),p+=C}function R(E){let T=m,C=new _e,P=new U,_=0,b=E===!0?e:t,N=E===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,S*N,0),f.push(0,N,0),u.push(0.5,0.5),m++;let G=m;for(let B=0;B<=i;B++){let z=B/i*o+a,k=Math.cos(z),K=Math.sin(z);P.x=b*K,P.y=S*N,P.z=b*k,d.push(P.x,P.y,P.z),f.push(0,N,0),C.x=k*0.5+0.5,C.y=K*0.5*N+0.5,u.push(C.x,C.y),m++}for(let B=0;B<i;B++){let X=T+B,z=G+B;if(E===!0)c.push(z,z+1,X);else c.push(z+1,z,X);_+=3}l.addGroup(p,_,E===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yo extends Li{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Yo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}var hc=new U,uc=new U,_u=new U,dc=new qi;class Wc extends Kt{constructor(e=null,t=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(vc*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,l=[0,0,0],c=["a","b","c"],d=[,,,],f=new Map,u=[];for(let m=0;m<o;m+=3){if(r)l[0]=r.getX(m),l[1]=r.getX(m+1),l[2]=r.getX(m+2);else l[0]=m,l[1]=m+1,l[2]=m+2;let{a:x,b:S,c:p}=dc;if(x.fromBufferAttribute(a,l[0]),S.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),dc.getNormal(_u),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,d[0]===d[1]||d[1]===d[2]||d[2]===d[0])continue;for(let g=0;g<3;g++){let R=(g+1)%3,E=d[g],T=d[R],C=dc[c[g]],P=dc[c[R]],_=`${E}_${T}`,b=`${T}_${E}`,N=f.get(b);if(N){if(_u.dot(N.normal)<=s)u.push(C.x,C.y,C.z),u.push(P.x,P.y,P.z);f.set(b,null)}else if(!f.has(_))f.set(_,{index0:l[g],index1:l[R],normal:_u.clone()})}}for(let m of f.values())if(m){let{index0:x,index1:S}=m;hc.fromBufferAttribute(a,x),uc.fromBufferAttribute(a,S),u.push(hc.x,hc.y,hc.z),u.push(uc.x,uc.y,uc.z)}this.setAttribute("position",new st(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_t("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,u=(r-c)/f;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new _e:new U);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],r=[],a=new U,o=new Ht;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new U)}s[0]=new U,r[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(d<=l)l=d,n.set(0,1,0);if(f<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Rt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,m))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Rt(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Zo extends gi{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new _e){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=o-this.aX,u=l-this.aY;o=f*c-u*d+this.aX,l=f*d+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Cd extends Zo{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Pd(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+f)+(l-o)/f;u*=d,m*=d,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var wp=new U,Tp=new U,xu=new Pd,vu=new Pd,yu=new Pd;class Id extends gi{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Tp.subVectors(i[0],i[1]).add(i[0]),l=Tp;let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else wp.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=wp;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),S=Math.pow(f.distanceToSquared(c),u);if(x<0.0001)x=1;if(m<0.0001)m=x;if(S<0.0001)S=x;xu.initNonuniformCatmullRom(l.x,d.x,f.x,c.x,m,x,S),vu.initNonuniformCatmullRom(l.y,d.y,f.y,c.y,m,x,S),yu.initNonuniformCatmullRom(l.z,d.z,f.z,c.z,m,x,S)}else if(this.curveType==="catmullrom")xu.initCatmullRom(l.x,d.x,f.x,c.x,this.tension),vu.initCatmullRom(l.y,d.y,f.y,c.y,this.tension),yu.initCatmullRom(l.z,d.z,f.z,c.z,this.tension);return n.set(xu.calc(o),vu.calc(o),yu.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ap(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function k0(e,t){let n=1-e;return n*n*t}function G0(e,t){return 2*(1-e)*e*t}function H0(e,t){return e*e*t}function To(e,t,n,i){return k0(e,t)+G0(e,n)+H0(e,i)}function W0(e,t){let n=1-e;return n*n*n*t}function V0(e,t){let n=1-e;return 3*n*n*e*t}function X0(e,t){return 3*(1-e)*e*e*t}function q0(e,t){return e*e*e*t}function Ao(e,t,n,i,s){return W0(e,t)+V0(e,n)+X0(e,i)+q0(e,s)}class Vc extends gi{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ao(e,i.x,s.x,r.x,a.x),Ao(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ld extends gi{constructor(e=new U,t=new U,n=new U,i=new U){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ao(e,i.x,s.x,r.x,a.x),Ao(e,i.y,s.y,r.y,a.y),Ao(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xc extends gi{constructor(e=new _e,t=new _e){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends gi{constructor(e=new U,t=new U){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends gi{constructor(e=new _e,t=new _e,n=new _e){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(To(e,i.x,s.x,r.x),To(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nd extends gi{constructor(e=new U,t=new U,n=new U){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(To(e,i.x,s.x,r.x),To(e,i.y,s.y,r.y),To(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yc extends gi{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Ap(a,o.x,l.x,c.x,d.x),Ap(a,o.y,l.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new _e().fromArray(i))}return this}}var bu=Object.freeze({__proto__:null,ArcCurve:Cd,CatmullRomCurve3:Id,CubicBezierCurve:Vc,CubicBezierCurve3:Ld,EllipseCurve:Zo,LineCurve:Xc,LineCurve3:Dd,QuadraticBezierCurve:qc,QuadraticBezierCurve3:Nd,SplineCurve:Yc});class Ud extends gi{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new bu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class wc extends Ud{constructor(e){super();if(this.type="Path",this.currentPoint=new _e,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xc(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new qc(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Vc(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Yc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new Zo(e,t,n,i,s,r,a,o);if(this.curves.length>0){let d=l.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class za extends wc{constructor(e){super(e);this.uuid=Ua(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new wc().fromJSON(i))}return this}}function Y0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=km(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Q0(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let d=o,f=l;for(let u=n;u<s;u+=n){let m=e[u],x=e[u+1];if(m<o)o=m;if(x<l)l=x;if(m>d)d=m;if(x>f)f=x}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return Ro(r,a,n,o,l,c,0),a}function km(e,t,n,i,s){let r;if(s===c_(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Ep(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Ep(a/i|0,e[a],e[a+1],r);if(r&&Pa(r,r.next))Po(r),r=r.next;return r}function Tr(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Pa(n,n.next)||vn(n.prev,n,n.next)===0)){if(Po(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ro(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)i_(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?J0(e,i,s,r):Z0(e)){t.push(l.i,e.i,c.i),Po(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Ro(Tr(e),t,n,i,s,r,1);else if(a===1)e=$0(Tr(e),t),Ro(e,t,n,i,s,r,2);else if(a===2)K0(e,t,n,i,s,r);break}}}function Z0(e){let t=e.prev,n=e,i=e.next;if(vn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,d=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),x=i.next;while(x!==t){if(x.x>=d&&x.x<=u&&x.y>=f&&x.y<=m&&wo(s,o,r,l,a,c,x.x,x.y)&&vn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function J0(e,t,n,i){let s=e.prev,r=e,a=e.next;if(vn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,f=r.y,u=a.y,m=Math.min(o,l,c),x=Math.min(d,f,u),S=Math.max(o,l,c),p=Math.max(d,f,u),g=wu(m,x,t,n,i),R=wu(S,p,t,n,i),{prevZ:E,nextZ:T}=e;while(E&&E.z>=g&&T&&T.z<=R){if(E.x>=m&&E.x<=S&&E.y>=x&&E.y<=p&&E!==s&&E!==a&&wo(o,d,l,f,c,u,E.x,E.y)&&vn(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,T.x>=m&&T.x<=S&&T.y>=x&&T.y<=p&&T!==s&&T!==a&&wo(o,d,l,f,c,u,T.x,T.y)&&vn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}while(E&&E.z>=g){if(E.x>=m&&E.x<=S&&E.y>=x&&E.y<=p&&E!==s&&E!==a&&wo(o,d,l,f,c,u,E.x,E.y)&&vn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(T&&T.z<=R){if(T.x>=m&&T.x<=S&&T.y>=x&&T.y<=p&&T!==s&&T!==a&&wo(o,d,l,f,c,u,T.x,T.y)&&vn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function $0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Pa(i,s)&&Hm(i,n,n.next,s)&&Co(i,s)&&Co(s,i))t.push(i.i,n.i,s.i),Po(n),Po(n.next),n=e=s;n=n.next}while(n!==e);return Tr(n)}function K0(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&a_(a,o)){let l=Wm(a,o);a=Tr(a,a.next),l=Tr(l,l.next),Ro(a,t,n,i,s,r,0),Ro(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Q0(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=km(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(r_(c))}s.sort(j0);for(let r=0;r<s.length;r++)n=e_(s[r],n);return n}function j0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function e_(e,t){let n=t_(e,t);if(!n)return t;let i=Wm(n,e);return Tr(i,i.next),Tr(n,n.next)}function t_(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Pa(e,n))return n;do{if(Pa(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r){if(r=f,a=n.x<n.next.x?n:n.next,f===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Gm(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);if(Co(n,e)&&(f<d||f===d&&(n.x>a.x||n.x===a.x&&n_(a,n))))a=n,d=f}n=n.next}while(n!==o);return a}function n_(e,t){return vn(e.prev,e,t.prev)<0&&vn(t.next,e,e.next)<0}function i_(e,t,n,i){let s=e;do{if(s.z===0)s.z=wu(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,s_(s)}function s_(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function wu(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function r_(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Gm(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function wo(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Gm(e,t,n,i,s,r,a,o)}function a_(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!o_(e,t)&&(Co(e,t)&&Co(t,e)&&l_(e,t)&&(vn(e.prev,e,t.prev)||vn(e,t.prev,t))||Pa(e,t)&&vn(e.prev,e,e.next)>0&&vn(t.prev,t,t.next)>0)}function vn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Pa(e,t){return e.x===t.x&&e.y===t.y}function Hm(e,t,n,i){let s=pc(vn(e,t,n)),r=pc(vn(e,t,i)),a=pc(vn(n,i,e)),o=pc(vn(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&fc(e,n,t))return!0;if(r===0&&fc(e,i,t))return!0;if(a===0&&fc(n,e,i))return!0;if(o===0&&fc(n,t,i))return!0;return!1}function fc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function pc(e){return e>0?1:e<0?-1:0}function o_(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Hm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Co(e,t){return vn(e.prev,e,e.next)<0?vn(e,t,e.next)>=0&&vn(e,e.prev,t)>=0:vn(e,t,e.prev)<0||vn(e,e.next,t)<0}function l_(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Wm(e,t){let n=Tu(e.i,e.x,e.y),i=Tu(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ep(e,t,n,i){let s=Tu(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Po(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Tu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c_(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Vm{static triangulate(e,t,n=2){return Y0(e,t,n)}}class Yi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Yi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Rp(e),Cp(n,e);let r=e.length;t.forEach(Rp);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Cp(n,t[o]);let a=Vm.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Rp(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Cp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Dr extends Kt{constructor(e=new za([new _e(0.5,0.5),new _e(-0.5,0.5),new _e(-0.5,-0.5),new _e(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,m=t.bevelSize!==void 0?t.bevelSize:u-0.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:h_,R,E=!1,T,C,P,_;if(p){R=p.getSpacedPoints(c),E=!0,f=!1;let Q=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(c,Q),C=new U,P=new U,_=new U}if(!f)S=0,u=0,m=0,x=0;let b=a.extractPoints(l),{shape:N,holes:G}=b;if(!Yi.isClockWise(N))N=N.reverse();for(let Q=0,ge=G.length;Q<ge;Q++){let I=G[Q];if(Yi.isClockWise(I))G[Q]=I.reverse()}function X(Q){let de=Q[0];for(let be=1;be<=Q.length;be++){let Ye=be%Q.length,Ze=Q[Ye],ct=Ze.x-de.x,et=Ze.y-de.y,dt=ct*ct+et*et,F=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(de.x),Math.abs(de.y)),fn=0.000000000000000000010000000000000001*F*F;if(dt<=fn){Q.splice(Ye,1),be--;continue}de=Ze}}X(N),G.forEach(X);let z=G.length,k=N;for(let Q=0;Q<z;Q++){let ge=G[Q];N=N.concat(ge)}function K(Q,ge,I){if(!ge)gt("ExtrudeGeometry: vec does not exist");return Q.clone().addScaledVector(ge,I)}let ee=N.length;function H(Q,ge,I){let de,be,Ye,Ze=Q.x-ge.x,ct=Q.y-ge.y,et=I.x-Q.x,dt=I.y-Q.y,F=Ze*Ze+ct*ct,fn=Ze*dt-ct*et;if(Math.abs(fn)>Number.EPSILON){let Mt=Math.sqrt(F),ln=Math.sqrt(et*et+dt*dt),ve=ge.x-ct/Mt,Yt=ge.y+Ze/Mt,ft=I.x-dt/ln,at=I.y+et/ln,Pt=((ft-ve)*dt-(at-Yt)*et)/(Ze*dt-ct*et);de=ve+Ze*Pt-Q.x,be=Yt+ct*Pt-Q.y;let A=de*de+be*be;if(A<=2)return new _e(de,be);else Ye=Math.sqrt(A/2)}else{let Mt=!1;if(Ze>Number.EPSILON){if(et>Number.EPSILON)Mt=!0}else if(Ze<-Number.EPSILON){if(et<-Number.EPSILON)Mt=!0}else if(Math.sign(ct)===Math.sign(dt))Mt=!0;if(Mt)de=-ct,be=Ze,Ye=Math.sqrt(F);else de=Ze,be=ct,Ye=Math.sqrt(F/2)}return new _e(de/Ye,be/Ye)}let te=[];for(let Q=0,ge=k.length,I=ge-1,de=Q+1;Q<ge;Q++,I++,de++){if(I===ge)I=0;if(de===ge)de=0;te[Q]=H(k[Q],k[I],k[de])}let Z=[],ie,Pe=te.concat();for(let Q=0,ge=z;Q<ge;Q++){let I=G[Q];ie=[];for(let de=0,be=I.length,Ye=be-1,Ze=de+1;de<be;de++,Ye++,Ze++){if(Ye===be)Ye=0;if(Ze===be)Ze=0;ie[de]=H(I[de],I[Ye],I[Ze])}Z.push(ie),Pe=Pe.concat(ie)}let Fe;if(S===0)Fe=Yi.triangulateShape(k,G);else{let Q=[],ge=[];for(let I=0;I<S;I++){let de=I/S,be=u*Math.cos(de*Math.PI/2),Ye=m*Math.sin(de*Math.PI/2)+x;for(let Ze=0,ct=k.length;Ze<ct;Ze++){let et=K(k[Ze],te[Ze],Ye);if(ue(et.x,et.y,-be),de===0)Q.push(et)}for(let Ze=0,ct=z;Ze<ct;Ze++){let et=G[Ze];ie=Z[Ze];let dt=[];for(let F=0,fn=et.length;F<fn;F++){let Mt=K(et[F],ie[F],Ye);if(ue(Mt.x,Mt.y,-be),de===0)dt.push(Mt)}if(de===0)ge.push(dt)}}Fe=Yi.triangulateShape(Q,ge)}let ae=Fe.length,fe=m+x;for(let Q=0;Q<ee;Q++){let ge=f?K(N[Q],Pe[Q],fe):N[Q];if(!E)ue(ge.x,ge.y,0);else P.copy(T.normals[0]).multiplyScalar(ge.x),C.copy(T.binormals[0]).multiplyScalar(ge.y),_.copy(R[0]).add(P).add(C),ue(_.x,_.y,_.z)}for(let Q=1;Q<=c;Q++)for(let ge=0;ge<ee;ge++){let I=f?K(N[ge],Pe[ge],fe):N[ge];if(!E)ue(I.x,I.y,d/c*Q);else P.copy(T.normals[Q]).multiplyScalar(I.x),C.copy(T.binormals[Q]).multiplyScalar(I.y),_.copy(R[Q]).add(P).add(C),ue(_.x,_.y,_.z)}for(let Q=S-1;Q>=0;Q--){let ge=Q/S,I=u*Math.cos(ge*Math.PI/2),de=m*Math.sin(ge*Math.PI/2)+x;for(let be=0,Ye=k.length;be<Ye;be++){let Ze=K(k[be],te[be],de);ue(Ze.x,Ze.y,d+I)}for(let be=0,Ye=G.length;be<Ye;be++){let Ze=G[be];ie=Z[be];for(let ct=0,et=Ze.length;ct<et;ct++){let dt=K(Ze[ct],ie[ct],de);if(!E)ue(dt.x,dt.y,d+I);else ue(dt.x,dt.y+R[c-1].y,R[c-1].x+I)}}}Ae(),Me();function Ae(){let Q=i.length/3;if(f){let ge=0,I=ee*ge;for(let de=0;de<ae;de++){let be=Fe[de];qe(be[2]+I,be[1]+I,be[0]+I)}ge=c+S*2,I=ee*ge;for(let de=0;de<ae;de++){let be=Fe[de];qe(be[0]+I,be[1]+I,be[2]+I)}}else{for(let ge=0;ge<ae;ge++){let I=Fe[ge];qe(I[2],I[1],I[0])}for(let ge=0;ge<ae;ge++){let I=Fe[ge];qe(I[0]+ee*c,I[1]+ee*c,I[2]+ee*c)}}n.addGroup(Q,i.length/3-Q,0)}function Me(){let Q=i.length/3,ge=0;xe(k,ge),ge+=k.length;for(let I=0,de=G.length;I<de;I++){let be=G[I];xe(be,ge),ge+=be.length}n.addGroup(Q,i.length/3-Q,1)}function xe(Q,ge){let I=Q.length;while(--I>=0){let de=I,be=I-1;if(be<0)be=Q.length-1;for(let Ye=0,Ze=c+S*2;Ye<Ze;Ye++){let ct=ee*Ye,et=ee*(Ye+1),dt=ge+de+ct,F=ge+be+ct,fn=ge+be+et,Mt=ge+de+et;le(dt,F,fn,Mt)}}}function ue(Q,ge,I){o.push(Q),o.push(ge),o.push(I)}function qe(Q,ge,I){oe(Q),oe(ge),oe(I);let de=i.length/3,be=g.generateTopUV(n,i,de-3,de-2,de-1);rt(be[0]),rt(be[1]),rt(be[2])}function le(Q,ge,I,de){oe(Q),oe(ge),oe(de),oe(ge),oe(I),oe(de);let be=i.length/3,Ye=g.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);rt(Ye[0]),rt(Ye[1]),rt(Ye[3]),rt(Ye[1]),rt(Ye[2]),rt(Ye[3])}function oe(Q){i.push(o[Q*3+0]),i.push(o[Q*3+1]),i.push(o[Q*3+2])}function rt(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return u_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new bu[i.type]().fromJSON(i);return new Dr(n,e.options)}}var h_={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,d)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],d=t[i*3+1],f=t[i*3+2],u=t[s*3],m=t[s*3+1],x=t[s*3+2],S=t[r*3],p=t[r*3+1],g=t[r*3+2];if(Math.abs(o-d)<Math.abs(a-c))return[new _e(a,1-l),new _e(c,1-f),new _e(u,1-x),new _e(S,1-g)];else return[new _e(o,1-l),new _e(d,1-f),new _e(m,1-x),new _e(p,1-g)]}};function u_(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Jo extends Kt{constructor(e=[new _e(0,-0.5),new _e(0.5,0),new _e(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Rt(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,d=new U,f=new _e,u=new U,m=new U,x=new U,S=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:S=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,u.x=p*1,u.y=-S,u.z=p*0,x.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:S=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,u.x=p*1,u.y=-S,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),o.push(u.x,u.y,u.z),x.copy(m)}for(let g=0;g<=t;g++){let R=n+g*c*i,E=Math.sin(R),T=Math.cos(R);for(let C=0;C<=e.length-1;C++){d.x=e[C].x*E,d.y=e[C].y,d.z=e[C].x*T,r.push(d.x,d.y,d.z),f.x=g/t,f.y=C/(e.length-1),a.push(f.x,f.y);let P=o[3*C+0]*E,_=o[3*C+1],b=o[3*C+0]*T;l.push(P,_,b)}}for(let g=0;g<t;g++)for(let R=0;R<e.length-1;R++){let E=R+g*e.length,T=E,C=E+e.length,P=E+e.length+1,_=E+1;s.push(T,C,_),s.push(P,_,C)}this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.points,e.segments,e.phiStart,e.phiLength)}}class Jt extends Kt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,d=e/a,f=t/o,u=[],m=[],x=[],S=[];for(let p=0;p<c;p++){let g=p*f-r;for(let R=0;R<l;R++){let E=R*d-s;m.push(E,-g,0),x.push(0,0,1),S.push(R/a),S.push(1-p/o)}}for(let p=0;p<o;p++)for(let g=0;g<a;g++){let R=g+l*p,E=g+l*(p+1),T=g+1+l*(p+1),C=g+1+l*p;u.push(R,E,C),u.push(E,T,C)}this.setIndex(u),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class $o extends Kt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],d=e,f=(t-e)/i,u=new U,m=new _e;for(let x=0;x<=i;x++){for(let S=0;S<=n;S++){let p=s+S/n*r;u.x=d*Math.cos(p),u.y=d*Math.sin(p),o.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,c.push(m.x,m.y)}d+=f}for(let x=0;x<i;x++){let S=x*(n+1);for(let p=0;p<n;p++){let g=p+S,R=g,E=g+n+1,T=g+n+2,C=g+1;a.push(R,E,C),a.push(E,T,C)}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $o(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ko extends Kt{constructor(e=new za([new _e(0,0.5),new _e(-0.5,-0.5),new _e(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,o,c),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new st(i,3)),this.setAttribute("normal",new st(s,3)),this.setAttribute("uv",new st(r,2));function l(c){let d=i.length/3,f=c.extractPoints(t),{shape:u,holes:m}=f;if(Yi.isClockWise(u)===!1)u=u.reverse();for(let S=0,p=m.length;S<p;S++){let g=m[S];if(Yi.isClockWise(g)===!0)m[S]=g.reverse()}let x=Yi.triangulateShape(u,m);for(let S=0,p=m.length;S<p;S++){let g=m[S];u=u.concat(g)}for(let S=0,p=u.length;S<p;S++){let g=u[S];i.push(g.x,g.y,0),s.push(0,0,1),r.push(g.x,g.y)}for(let S=0,p=x.length;S<p;S++){let g=x[S],R=g[0]+d,E=g[1]+d,T=g[2]+d;n.push(R,E,T),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return d_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new Ko(n,e.curveSegments)}}function d_(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class Qo extends Kt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],d=new U,f=new U,u=[],m=[],x=[],S=[];for(let p=0;p<=n;p++){let g=[],R=p/n,E=r+R*a,T=e*Math.cos(E),C=Math.sqrt(e*e-T*T),P=0;if(p===0&&r===0)P=0.5/t;else if(p===n&&o===Math.PI)P=-0.5/t;for(let _=0;_<=t;_++){let b=_/t,N=i+b*s;d.x=-C*Math.cos(N),d.y=T,d.z=C*Math.sin(N),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),S.push(b+P,1-R),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let R=c[p][g+1],E=c[p][g],T=c[p+1][g],C=c[p+1][g+1];if(p!==0||r>0)u.push(R,E,C);if(p!==n-1||o<Math.PI)u.push(E,T,C)}this.setIndex(u),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ka extends Kt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],d=[],f=new U,u=new U,m=new U;for(let x=0;x<=n;x++){let S=r+x/n*a;for(let p=0;p<=i;p++){let g=p/i*s;u.x=(e+t*Math.cos(S))*Math.cos(g),u.y=(e+t*Math.cos(S))*Math.sin(g),u.z=t*Math.sin(S),l.push(u.x,u.y,u.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(u,f).normalize(),c.push(m.x,m.y,m.z),d.push(p/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let S=1;S<=i;S++){let p=(i+1)*x+S-1,g=(i+1)*(x-1)+S-1,R=(i+1)*(x-1)+S,E=(i+1)*x+S;o.push(p,g,E),o.push(g,R,E)}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Nr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Pp(s))if(s.isRenderTargetTexture)_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Pp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Zn(e){let t={};for(let n=0;n<e.length;n++){let i=Nr(e[n]);for(let s in i)t[s]=i[s]}return t}function Pp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function f_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Fd(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Lt.workingColorSpace}var Rs={clone:Nr,merge:Zn},p_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends Es{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p_,this.fragmentShader=m_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=f_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new on().fromArray(i.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class jo extends Bt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jn extends Es{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ur extends Jn{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Od extends Es{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bd extends Es{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ta(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function mc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Fr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zd extends Fr{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),x=m*m,S=x*m,p=-f*S+2*f*x-f*m,g=(1+f)*S+(-1.5-2*f)*x+(-0.5+f)*m+1,R=(-1-u)*S+(1.5+u)*x+0.5*m,E=u*S-u*x;for(let T=0;T!==a;++T)s[T]=p*r[c+T]+g*r[l+T]+R*r[o+T]+E*r[d+T];return s}}class kd extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),d=1-c;for(let f=0;f!==a;++f)s[f]=r[l+f]*d+r[o+f]*c;return s}}class Gd extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Hd extends Fr{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let m=(n-t)/(i-t),x=1-m;for(let S=0;S!==a;++S)s[S]=r[l+S]*x+r[o+S]*m;return s}let f=a*2,u=e-1;for(let m=0;m!==a;++m){let x=r[l+m],S=r[o+m],p=u*f+m*2,g=d[p],R=d[p+1],E=e*f+m*2,T=c[E],C=c[E+1],P=__(n,t,g,T,i);s[m]=Xm(P,x,R,C,S)}return s}}function Xm(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function g_(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function __(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Xm(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=g_(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class _i{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ta(t,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ta(e.times,Array),values:Ta(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(mc(e.settings))n.settings={inTangents:Ta(e.settings.inTangents,Array),outTangents:Ta(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hd(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return _t("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(mc(this.settings))Ip(this.settings.inTangents,e),Ip(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(mc(this.settings))Lp(this.settings.inTangents,e),Lp(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)gt("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)gt("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){gt("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){gt("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(g0(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){gt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let d=a*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[f+m]||x!==t[u+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let d=a*n,f=r*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,mc(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Ip(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Lp(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=2301;class Or extends _i{constructor(e,t,n){super(e,t,n)}}Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=2300;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class Wd extends _i{constructor(e,t,n,i){super(e,t,n,i)}}Wd.prototype.ValueTypeName="color";class Vd extends _i{constructor(e,t,n,i){super(e,t,n,i)}}Vd.prototype.ValueTypeName="number";class Xd extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)ws.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Zc extends _i{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Xd(this.times,this.values,this.getValueSize(),e)}}Zc.prototype.ValueTypeName="quaternion";Zc.prototype.InterpolantFactoryMethodSmooth=void 0;class Br extends _i{constructor(e,t,n){super(e,t,n)}}Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=2300;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;class qd extends _i{constructor(e,t,n,i){super(e,t,n,i)}}qd.prototype.ValueTypeName="vector";class Yd{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(c){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],m=l[d+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var qm=new Yd;class Zd{constructor(e){if(this.manager=e!==void 0?e:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Zd.DEFAULT_MATERIAL_NAME="__DEFAULT";class el extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Mu=new Ht,Dp=new U,Np=new U;class Jc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dp),Np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var gc=new U,_c=new ws,Vi=new U;class $c extends kn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(gc,_c,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(gc,_c,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(gc,_c,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(gc,_c,Vi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Ws=new U,Up=new _e,Fp=new _e;class jn extends $c{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=yc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vc*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(vc*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ws.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Fp),t.subVectors(Fp,Up)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vc*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ym extends Jc{constructor(){super(new jn(90,1,0.5,500));this.isPointLightShadow=!0}}class zr extends el{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Zs extends $c{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Zm extends Jc{constructor(){super(new Zs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Kc extends el{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Zm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Qc extends el{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var Aa=-90,Ea=1;class tl extends kn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jn(Aa,Ea,e,t);i.layers=this.layers,this.add(i);let s=new jn(Aa,Ea,e,t);s.layers=this.layers,this.add(s);let r=new jn(Aa,Ea,e,t);r.layers=this.layers,this.add(r);let a=new jn(Aa,Ea,e,t);a.layers=this.layers,this.add(a);let o=new jn(Aa,Ea,e,t);o.layers=this.layers,this.add(o);let l=new jn(Aa,Ea,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(d,f,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Jd extends jn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class jc{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=x_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function x_(){if(this._document.hidden===!1)this.reset()}var $d="\\[\\]\\.:\\/",v_=new RegExp("["+$d+"]","g"),Kd="[^"+$d+"]",y_="[^"+$d.replace("\\.","")+"]",M_=/((?:WC+[\/:])*)/.source.replace("WC",Kd),S_=/(WCOD+)?/.source.replace("WCOD",y_),b_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kd),w_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kd),T_=new RegExp("^"+M_+S_+b_+w_+"$"),A_=["material","materials","bones","map"],xc=["__proto__","constructor","prototype"];class Jm{constructor(e,t,n){let i=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class en{constructor(e,t,n){this.path=t,this.parsedPath=n||en.parseTrackName(t),this.node=en.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new en(e,t,n);else return new en.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(e){let t=T_.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(A_.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=en.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_t("PropertyBinding: No target node found for track: "+this.path+".");return}if(xc.includes(n)||xc.includes(t.objectIndex)||xc.includes(i)||xc.includes(s)){gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}en.Composite=Jm;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MS=new Float32Array(1);var Op=new Ht;class eh{constructor(e,t,n=0,i=1/0){this.ray=new Fa(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Op.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Op),this}intersectObject(e,t=!0,n=[]){return Au(e,this,n,t),n.sort(Bp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Au(e[i],this,n,t);return n.sort(Bp),n}}function Bp(e,t){return e.distance-t.distance}function Au(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Au(r[a],t,n,!0)}}class $m{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Qd(e,t,n,i){let s=E_(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function E_(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)_t("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function xg(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function R_(e){let t=new WeakMap;function n(l,c){let{array:d,usage:f}=l,u=d.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=e.HALF_FLOAT;else if(d instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=e.SHORT;else if(d instanceof Uint32Array)x=e.UNSIGNED_INT;else if(d instanceof Int32Array)x=e.INT;else if(d instanceof Int8Array)x=e.BYTE;else if(d instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){let{array:f,updateRanges:u}=c;if(e.bindBuffer(d,l),u.length===0)e.bufferSubData(d,0,f);else{u.sort(s);let m=0;for(let x=1;x<u.length;x++){let S=u[m],p=u[x];if(p.start<=S.start+S.count+1)S.count=Math.max(S.count,p.start+p.count-S.start);else++m,u[m]=p}u.length=m+1;for(let x=0,S=u.length;x<S;x++){let p=u[x];e.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P_=`#ifdef USE_ALPHAHASH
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
#endif`,I_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U_=`#ifdef USE_AOMAP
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
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H_=`#ifdef USE_IRIDESCENCE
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
#endif`,W_=`#ifdef USE_BUMPMAP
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q_=`#define PI 3.141592653589793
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
} // validated`,j_=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ANISOTROPY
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform float backgroundBlurriness;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,Ov=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,Zv=`#define NORMAL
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
}`,Jv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ty=`#define TOON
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
}`,ny=`uniform float size;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,oy=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:C_,alphahash_pars_fragment:P_,alphamap_fragment:I_,alphamap_pars_fragment:L_,alphatest_fragment:D_,alphatest_pars_fragment:N_,aomap_fragment:U_,aomap_pars_fragment:F_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:k_,bsdfs:G_,iridescence_fragment:H_,bumpmap_pars_fragment:W_,clipping_planes_fragment:V_,clipping_planes_pars_fragment:X_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:Y_,color_fragment:Z_,color_pars_fragment:J_,color_pars_vertex:$_,color_vertex:K_,common:Q_,defaultnormal_vertex:j_,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ax,envmap_common_pars_fragment:ox,envmap_pars_fragment:lx,envmap_pars_vertex:cx,envmap_physical_pars_fragment:yx,envmap_vertex:hx,fog_vertex:ux,fog_pars_vertex:dx,fog_fragment:fx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:xx,lights_pars_begin:vx,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:bx,lights_phong_pars_fragment:wx,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Ex,lights_fragment_maps:Rx,lights_fragment_end:Cx,lightprobes_pars_fragment:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Nx,map_fragment:Ux,map_pars_fragment:Fx,map_particle_fragment:Ox,map_particle_pars_fragment:Bx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:kx,morphinstance_vertex:Gx,morphcolor_vertex:Hx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:Yx,normal_pars_fragment:Zx,normal_pars_vertex:Jx,normal_vertex:$x,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:ev,iridescence_pars_fragment:tv,opaque_fragment:nv,packing:iv,premultiplied_alpha_fragment:sv,project_vertex:rv,dithering_fragment:av,dithering_pars_fragment:ov,roughnessmap_fragment:lv,roughnessmap_pars_fragment:cv,shadowmap_pars_fragment:hv,shadowmap_pars_vertex:uv,shadowmap_vertex:dv,shadowmask_pars_fragment:fv,skinbase_vertex:pv,skinning_pars_vertex:mv,skinning_vertex:gv,skinnormal_vertex:_v,specularmap_fragment:xv,specularmap_pars_fragment:vv,tonemapping_fragment:yv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:bv,uv_pars_fragment:wv,uv_pars_vertex:Tv,uv_vertex:Av,worldpos_vertex:Ev,background_vert:Rv,background_frag:Cv,backgroundCube_vert:Pv,backgroundCube_frag:Iv,cube_vert:Lv,cube_frag:Dv,depth_vert:Nv,depth_frag:Uv,distance_vert:Fv,distance_frag:Ov,equirect_vert:Bv,equirect_frag:zv,linedashed_vert:kv,linedashed_frag:Gv,meshbasic_vert:Hv,meshbasic_frag:Wv,meshlambert_vert:Vv,meshlambert_frag:Xv,meshmatcap_vert:qv,meshmatcap_frag:Yv,meshnormal_vert:Zv,meshnormal_frag:Jv,meshphong_vert:$v,meshphong_frag:Kv,meshphysical_vert:Qv,meshphysical_frag:jv,meshtoon_vert:ey,meshtoon_frag:ty,points_vert:ny,points_frag:iy,shadow_vert:sy,shadow_frag:ry,sprite_vert:ay,sprite_frag:oy};class sh extends Mn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new zc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ti(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:ys});s.uniforms.tEquirect.value=t;let r=new We(i,s),a=t.minFilter;if(t.minFilter===Na)t.minFilter=Gn;return new tl(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class nf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tl(1,10,null),this._boxMesh=new We(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Er||e.mapping===Vs){if(this._cubemapMaterial===null)this._cubemapMaterial=Qm(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Km(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Qm(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Km(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ih(e,t,n){return new sh(e,{minFilter:Na,generateMipmaps:t,type:An,colorSpace:md,depthBuffer:n})}function Ha(e,t,n){return new Bt({name:e,uniforms:t,vertexShader:Ct.cube_vert,fragmentShader:n,side:Yn,blending:ys,depthTest:!1,depthWrite:!1})}function Km(e){return Ha(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qm(e){return Ha(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ly=256,jm=256,cy=512;class vg{constructor(e){this._cubeMapGenerator=new nf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Dc(6/s),16),ly),a=Math.min(2*r,jm),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ih(r,!1,!1),n.texture.minFilter=Gn;let d=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=hy();let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Er||e.mapping===Vs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Dc(i),jm),cy);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ih(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function hy(){return Ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new _e(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},ji={basic:{uniforms:Zn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Zn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Zn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Zn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Zn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Zn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Zn([Xe.points,Xe.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Zn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Zn([Xe.common,Xe.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Zn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Zn([Xe.sprite,Xe.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Zn([Xe.common,Xe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Zn([Xe.lights,Xe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};ji.physical={uniforms:Zn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var th={r:0,b:0,g:0},uy=new Ht,yg=new bt;yg.set(-1,0,0,0,1,0,0,0,1);function dy(e,t,n,i,s,r){let a=new Ke(0),o=s===!0?0:1,l,c,d=null,f=0,u=null,m=new WeakMap,x=null;function S(C){let P=C.isScene===!0?C.background:null;if(P&&P.isTexture){let _=P.mapping;if((_===Er||_===Vs||_===zo||_===ko)&&C.backgroundBlurriness>0&&P.isPMREMTexture===!1)P=p(C);else P=t.get(P)}return P}function p(C){let P=C.background,_=m.get(C);if(_===void 0)_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(C,_);let b=C.backgroundBlurriness;if(_.texture!==P||_.version!==P.pmremVersion||_.blurriness!==b){let N=P.image;if(!(N&&(P.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;if(x===null)x=new vg(e);if(_.renderTarget=x.fromTexture(P,b,_.renderTarget),_.texture!==P){if(_.texture!==null)_.texture.removeEventListener("dispose",_.onTextureDispose);P.addEventListener("dispose",_.onTextureDispose),_.texture=P}_.version=P.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(C){let P=!1,_=S(C);if(_===null)E(a,o);else if(_&&_.isColor)E(_,1),P=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||P)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function R(C,P){let _=S(P);if(_&&_.isCubeTexture){if(c===void 0)c=new We(new ti(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Nr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uy.makeRotationFromEuler(P.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(yg);if(c.material.toneMapped=Lt.getTransfer(_.colorSpace)!==tn,d!==_||f!==_.version||u!==e.toneMapping)c.material.needsUpdate=!0,d=_,f=_.version,u=e.toneMapping;c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)}else if(_&&_.isTexture){if(l===void 0)l=new We(new Jt(2,2),new Bt({name:"BackgroundMaterial",uniforms:Nr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:La,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(_.colorSpace)!==tn,_.matrixAutoUpdate===!0)_.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(_.matrix),d!==_||f!==_.version||u!==e.toneMapping)l.material.needsUpdate=!0,d=_,f=_.version,u=e.toneMapping;l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)}}function E(C,P){C.getRGB(th,Fd(e)),n.buffers.color.setClear(th.r,th.g,th.b,P,r)}function T(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(C,P=1){a.set(C),o=P,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:g,addToRenderList:R,dispose:T}}function fy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(B,X,z,k,K){let ee=!1,H=f(B,k,z,X);if(r!==H)r=H,c(r.object);if(ee=m(B,k,z,K),ee)x(B,k,z,K);if(K!==null)t.update(K,e.ELEMENT_ARRAY_BUFFER);if(ee||a){if(a=!1,T(B,X,z,k),K!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer)}}function l(){return e.createVertexArray()}function c(B){return e.bindVertexArray(B)}function d(B){return e.deleteVertexArray(B)}function f(B,X,z,k){let K=k.wireframe===!0,ee=i[X.id];if(ee===void 0)ee={},i[X.id]=ee;let H=B.isInstancedMesh===!0?B.id:0,te=ee[H];if(te===void 0)te={},ee[H]=te;let Z=te[z.id];if(Z===void 0)Z={},te[z.id]=Z;let ie=Z[K];if(ie===void 0)ie=u(l()),Z[K]=ie;return ie}function u(B){let X=[],z=[],k=[];for(let K=0;K<n;K++)X[K]=0,z[K]=0,k[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:z,attributeDivisors:k,object:B,attributes:{},index:null}}function m(B,X,z,k){let K=r.attributes,ee=X.attributes,H=0,te=z.getAttributes();for(let Z in te)if(te[Z].location>=0){let Pe=K[Z],Fe=ee[Z];if(Fe===void 0){if(Z==="instanceMatrix"&&B.instanceMatrix)Fe=B.instanceMatrix;if(Z==="instanceColor"&&B.instanceColor)Fe=B.instanceColor}if(Pe===void 0)return!0;if(Pe.attribute!==Fe)return!0;if(Fe&&Pe.data!==Fe.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==k)return!0;return!1}function x(B,X,z,k){let K={},ee=X.attributes,H=0,te=z.getAttributes();for(let Z in te)if(te[Z].location>=0){let Pe=ee[Z];if(Pe===void 0){if(Z==="instanceMatrix"&&B.instanceMatrix)Pe=B.instanceMatrix;if(Z==="instanceColor"&&B.instanceColor)Pe=B.instanceColor}let Fe={};if(Fe.attribute=Pe,Pe&&Pe.data)Fe.data=Pe.data;K[Z]=Fe,H++}r.attributes=K,r.attributesNum=H,r.index=k}function S(){let B=r.newAttributes;for(let X=0,z=B.length;X<z;X++)B[X]=0}function p(B){g(B,0)}function g(B,X){let z=r.newAttributes,k=r.enabledAttributes,K=r.attributeDivisors;if(z[B]=1,k[B]===0)e.enableVertexAttribArray(B),k[B]=1;if(K[B]!==X)e.vertexAttribDivisor(B,X),K[B]=X}function R(){let B=r.newAttributes,X=r.enabledAttributes;for(let z=0,k=X.length;z<k;z++)if(X[z]!==B[z])e.disableVertexAttribArray(z),X[z]=0}function E(B,X,z,k,K,ee,H){if(H===!0)e.vertexAttribIPointer(B,X,z,K,ee);else e.vertexAttribPointer(B,X,z,k,K,ee)}function T(B,X,z,k){S();let K=k.attributes,ee=z.getAttributes(),H=X.defaultAttributeValues;for(let te in ee){let Z=ee[te];if(Z.location>=0){let ie=K[te];if(ie===void 0){if(te==="instanceMatrix"&&B.instanceMatrix)ie=B.instanceMatrix;if(te==="instanceColor"&&B.instanceColor)ie=B.instanceColor}if(ie!==void 0){let Pe=ie.normalized,Fe=ie.itemSize,ae=t.get(ie);if(ae===void 0)continue;let{buffer:fe,type:Ae,bytesPerElement:Me}=ae,xe=Ae===e.INT||Ae===e.UNSIGNED_INT||ie.gpuType===Lu;if(ie.isInterleavedBufferAttribute){let ue=ie.data,qe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,le=ie.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let oe=0;oe<Z.locationSize;oe++)g(Z.location+oe,ue.meshPerAttribute);if(B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=ue.meshPerAttribute*ue.count}else for(let oe=0;oe<Z.locationSize;oe++)p(Z.location+oe);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let oe=0;oe<Z.locationSize;oe++)E(Z.location+oe,Fe/Z.locationSize,Ae,Pe,qe*Me,(le+Fe/Z.locationSize*oe)*Me,xe)}else{if(ie.isInstancedBufferAttribute){for(let ue=0;ue<Z.locationSize;ue++)g(Z.location+ue,ie.meshPerAttribute);if(B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=ie.meshPerAttribute*ie.count}else for(let ue=0;ue<Z.locationSize;ue++)p(Z.location+ue);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let ue=0;ue<Z.locationSize;ue++)E(Z.location+ue,Fe/Z.locationSize,Ae,Pe,Fe*Me,Fe/Z.locationSize*ue*Me,xe)}}else if(H!==void 0){let Pe=H[te];if(Pe!==void 0)switch(Pe.length){case 2:e.vertexAttrib2fv(Z.location,Pe);break;case 3:e.vertexAttrib3fv(Z.location,Pe);break;case 4:e.vertexAttrib4fv(Z.location,Pe);break;default:e.vertexAttrib1fv(Z.location,Pe)}}}}R()}function C(){N();for(let B in i){let X=i[B];for(let z in X){let k=X[z];for(let K in k){let ee=k[K];for(let H in ee)d(ee[H].object),delete ee[H];delete k[K]}}delete i[B]}}function P(B){if(i[B.id]===void 0)return;let X=i[B.id];for(let z in X){let k=X[z];for(let K in k){let ee=k[K];for(let H in ee)d(ee[H].object),delete ee[H];delete k[K]}}delete i[B.id]}function _(B){for(let X in i){let z=i[X];for(let k in z){let K=z[k];if(K[B.id]===void 0)continue;let ee=K[B.id];for(let H in ee)d(ee[H].object),delete ee[H];delete K[B.id]}}}function b(B){for(let X in i){let z=i[X],k=B.isInstancedMesh===!0?B.id:0,K=z[k];if(K===void 0)continue;for(let ee in K){let H=K[ee];for(let te in H)d(H[te].object),delete H[te];delete K[ee]}if(delete z[k],Object.keys(z).length===0)delete i[X]}}function N(){if(G(),a=!0,r===s)return;r=s,c(r.object)}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:G,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:p,disableUnusedAttributes:R}}function py(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,d){if(d===0)return;e.drawArraysInstanced(i,l,c,d),n.update(c,i,d)}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let m=0;m<d;m++)u+=c[m];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function my(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){if(_!==Ms&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(_){let b=_===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(_!==Pi&&_!==$i&&!b&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}if(_==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);if(d!==c)_t("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)_t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:R,maxVaryings:E,maxFragmentUniforms:T,maxSamples:C,samples:P}}function gy(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Xi,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=d(f,u,0)},this.setState=function(f,u,m){let{clippingPlanes:x,clipIntersection:S,clipShadows:p}=f,g=e.get(f);if(!s||x===null||x.length===0||r&&!p)if(r)d(null);else c();else{let R=r?0:i,E=R*4,T=g.clippingState||null;l.value=T,T=d(x,u,E,m);for(let C=0;C!==E;++C)T[C]=n[C];g.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(f,u,m,x){let S=f!==null?f.length:0,p=null;if(S!==0){if(p=l.value,x!==!0||p===null){let g=m+S*4,R=u.matrixWorldInverse;if(o.getNormalMatrix(R),p===null||p.length<g)p=new Float32Array(g);for(let E=0,T=m;E!==S;++E,T+=4)a.copy(f[E]).applyMatrix4(R,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var eg=256,_y=3,xy=20,Mg=256,Sg=16,vy=3,yy=new U,My=new Ke;class Ga{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=yy}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:d,autoClearColor:f,autoClearDepth:u,autoClearStencil:m}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(My);let S=new tl(n,i,c);if(S.position.copy(a),S.update(o,e),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=u,o.autoClearStencil=m,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eg,Dc(e))}_fromTexture(e,t){if(e.mapping===Er||e.mapping===Vs)this._setSize(e.image.length===0?eg:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ih(e,!1,!1),n=Math.log2(e)-_y;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ih(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Sy(),this._integrationMaterial=by();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Sg);for(let r=0;r<=n;r++){let a=Ga.lodToRoughness(r,n);if(r>n-vy)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Mg*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=wy();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Sy(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mg}u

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
	`)}function by(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sg}},`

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
	`)}function wy(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xy}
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
	`)}function Ty(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,m=!1){if(u===null||u===void 0)return null;if(m)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===zo||m===ko)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new sh(x.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===zo||m===ko,S=m===Er||m===Vs;if(x||S){let p=n.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g){if(i===null)i=new Ga(e);return p=x?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let R=u.image;if(x&&R&&R.height>0||S&&R&&l(R)){if(i===null)i=new Ga(e);return p=x?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",d),p.texture}else return null}}}return u}function o(u,m){if(m===zo)u.mapping=Er;else if(m===ko)u.mapping=Vs;return u}function l(u){let m=0,x=6;for(let S=0;S<x;S++)if(u[S]!==void 0)m++;return m===x}function c(u){let m=u.target;m.removeEventListener("dispose",c);let x=t.get(m);if(x!==void 0)t.delete(m),x.dispose()}function d(u){let m=u.target;m.removeEventListener("dispose",d);let x=n.get(m);if(x!==void 0)n.delete(m),x.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function Ay(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)mi("WebGLRenderer: "+i+" extension not supported.");return s}}}function Ey(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);if(S)t.remove(S),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++,S}function d(x){let S=x.attributes;for(let p in S)t.update(S[p],e.ARRAY_BUFFER)}function f(x){let S=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let R=S!==null?S.count:p.count-1,T=new(p.count>=65535?Fc:Uc)(Math.ceil(R/3)*6,1),C=T.array;if(S!==null){let _=S.array;g=S.version;for(let b=0,N=0;b<R;b+=3){let G=_[b+0],B=_[b+1],X=_[b+2];C[N++]=G,C[N++]=B,C[N++]=B,C[N++]=X,C[N++]=X,C[N++]=G}}else{g=p.version;for(let _=0,b=0;_<R;_+=3){let N=_+0,G=_+1,B=_+2;C[b++]=N,C[b++]=G,C[b++]=G,C[b++]=B,C[b++]=B,C[b++]=N}}T.version=g;let P=r.get(x);if(P)t.remove(P);r.set(x,T)}function u(x){let S=r.get(x);if(S){let p=x.index;if(p!==null){if(S.version<p.version)f(x)}}else f(x);return r.get(x)}function m(){for(let x in s){let S=s[x].deref();if(S!==void 0)l(S)}}return{get:c,update:d,getWireframeAttribute:u,dispose:m}}function Ry(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){e.drawElements(i,u,r,f*a),n.update(u,i,1)}function c(f,u,m){if(m===0)return;e.drawElementsInstanced(i,u,r,f*a,m),n.update(u,i,m)}function d(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let S=0;for(let p=0;p<m;p++)S+=u[p];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Cy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Py(e,t,n){let i=new WeakMap,s=new on;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==f){let N=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",N)};if(u!==void 0)u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],E=0;if(m===!0)E=1;if(x===!0)E=2;if(S===!0)E=3;let T=o.attributes.position.count*E,C=1;if(T>t.maxTextureSize)C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let P=new Float32Array(T*C*4*f),_=new Nc(P,T,C,f);_.type=$i,_.needsUpdate=!0;let b=E*4;for(let G=0;G<f;G++){let B=p[G],X=g[G],z=R[G],k=T*C*4*G;for(let K=0;K<B.count;K++){let ee=K*b;if(m===!0)s.fromBufferAttribute(B,K),P[k+ee+0]=s.x,P[k+ee+1]=s.y,P[k+ee+2]=s.z,P[k+ee+3]=0;if(x===!0)s.fromBufferAttribute(X,K),P[k+ee+4]=s.x,P[k+ee+5]=s.y,P[k+ee+6]=s.z,P[k+ee+7]=0;if(S===!0)s.fromBufferAttribute(z,K),P[k+ee+8]=s.x,P[k+ee+9]=s.y,P[k+ee+10]=s.z,P[k+ee+11]=z.itemSize===4?s.w:1}}u={count:f,texture:_,size:new _e(T,C)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Iy(e,t,n,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==d)t.update(u),r.set(u,d);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==d){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,d)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==d)m.update(),r.set(m,d)}return u}function o(){r=new WeakMap}function l(c){let d=c.target;if(d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null)n.remove(d.instanceColor)}return{update:a,dispose:o}}var Ly={[Do]:"LINEAR_TONE_MAPPING",[No]:"REINHARD_TONE_MAPPING",[Uo]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[Bo]:"AGX_TONE_MAPPING",[Ar]:"NEUTRAL_TONE_MAPPING",[Oo]:"CUSTOM_TONE_MAPPING"};function Dy(e,t,n,i,s,r){let a=new Mn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Kt;d.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new st([0,2,0,0,2,0],2));let f=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new We(d,f),m=new Zs(-1,1,1,-1,0,1),x=null,S=null,p=!1,g,R=null,E=[],T=!1,C=performance.now();this.setSize=function(P,_){if(a.setSize(P,_),o!==null)o.setSize(P,_);if(l!==null)l.setSize(P,_);for(let b=0;b<E.length;b++){let N=E[b];if(N.setSize)N.setSize(P,_)}},this.setEffects=function(P){E=P,T=E.length>0&&E[0].isRenderPass===!0;let{width:_,height:b}=a;if(E.length>0&&o===null)o=new Mn(_,b,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(_,b,{type:An,depthBuffer:!1,stencilBuffer:!1});let N=s===!0&&E.some((G)=>G.needsDepthTexture===!0);if(N!==(a.depthTexture!==null)){if(N===!0&&c===null){if(c=new Ys(_,b),r===!0)c.format=Ss,c.type=Rr}a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N}for(let G=0;G<E.length;G++){let B=E[G];if(B.setSize)B.setSize(_,b);if(N&&B.needsDepthTexture===!0&&B.setDepthTexture)B.setDepthTexture(c)}},this.begin=function(P,_){if(p)return!1;if(P.toneMapping===Ji&&E.length===0)return!1;if(R=_,_!==null){let{width:b,height:N}=_;if(a.width!==b||a.height!==N)this.setSize(b,N)}if(T===!1)P.setRenderTarget(a);return g=P.toneMapping,P.toneMapping=Ji,!0},this.hasRenderPass=function(){return T},this.end=function(P){P.toneMapping=g,p=!0;let _=performance.now(),b=(_-C)/1000;C=_;let N=a,G=o;for(let B=0;B<E.length;B++){let X=E[B];if(X.enabled===!1)continue;if(X.render(P,G,N,b),X.needsSwap!==!1)N=G,G=G===o?l:o}if(x!==P.outputColorSpace||S!==P.toneMapping){if(x=P.outputColorSpace,S=P.toneMapping,f.defines={},Lt.getTransfer(x)===tn)f.defines.SRGB_TRANSFER="";let B=Ly[S];if(B)f.defines[B]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,P.setRenderTarget(R),P.render(u,m),R=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();d.dispose(),f.dispose()}}var bg=new Pn,wg=new Ys(1,1),Tg=new Gc(1),Ag=new Nc,Eg=new Ad,Rg=new zc,tg=[],ng=[],ig=new Float32Array(16),sg=new Float32Array(9),rg=new Float32Array(4);function Wa(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=tg[s];if(r===void 0)r=new Float32Array(s),tg[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function In(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ln(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function rh(e,t){let n=ng[t];if(n===void 0)n=new Int32Array(t),ng[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ny(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Uy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(In(n,t))return;e.uniform2fv(this.addr,t),Ln(n,t)}}function Fy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(In(n,t))return;e.uniform3fv(this.addr,t),Ln(n,t)}}function Oy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(In(n,t))return;e.uniform4fv(this.addr,t),Ln(n,t)}}function By(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(In(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,i))return;rg.set(i),e.uniformMatrix2fv(this.addr,!1,rg),Ln(n,i)}}function zy(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(In(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,i))return;sg.set(i),e.uniformMatrix3fv(this.addr,!1,sg),Ln(n,i)}}function ky(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(In(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,i))return;ig.set(i),e.uniformMatrix4fv(this.addr,!1,ig),Ln(n,i)}}function Gy(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Hy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(In(n,t))return;e.uniform2iv(this.addr,t),Ln(n,t)}}function Wy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(In(n,t))return;e.uniform3iv(this.addr,t),Ln(n,t)}}function Vy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(In(n,t))return;e.uniform4iv(this.addr,t),Ln(n,t)}}function Xy(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function qy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(In(n,t))return;e.uniform2uiv(this.addr,t),Ln(n,t)}}function Yy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(In(n,t))return;e.uniform3uiv(this.addr,t),Ln(n,t)}}function Zy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(In(n,t))return;e.uniform4uiv(this.addr,t),Ln(n,t)}}function ah(e){if(e.version===0)e.compareFunction=vd,e.needsUpdate=!0;return e}function Jy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=ah(wg);else r=bg;n.setTexture2D(t||r,s)}function $y(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Eg,s)}function Ky(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=ah(Tg);else r=Rg;n.setTextureCube(t||r,s)}function Qy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Ag,s)}function jy(e){switch(e){case 5126:return Ny;case 35664:return Uy;case 35665:return Fy;case 35666:return Oy;case 35674:return By;case 35675:return zy;case 35676:return ky;case 5124:case 35670:return Gy;case 35667:case 35671:return Hy;case 35668:case 35672:return Wy;case 35669:case 35673:return Vy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Qy}}function eM(e,t){e.uniform1fv(this.addr,t)}function tM(e,t){let n=Wa(t,this.size,2);e.uniform2fv(this.addr,n)}function nM(e,t){let n=Wa(t,this.size,3);e.uniform3fv(this.addr,n)}function iM(e,t){let n=Wa(t,this.size,4);e.uniform4fv(this.addr,n)}function sM(e,t){let n=Wa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rM(e,t){let n=Wa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function aM(e,t){let n=Wa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function oM(e,t){e.uniform1iv(this.addr,t)}function lM(e,t){e.uniform2iv(this.addr,t)}function cM(e,t){e.uniform3iv(this.addr,t)}function hM(e,t){e.uniform4iv(this.addr,t)}function uM(e,t){e.uniform1uiv(this.addr,t)}function dM(e,t){e.uniform2uiv(this.addr,t)}function fM(e,t){e.uniform3uiv(this.addr,t)}function pM(e,t){e.uniform4uiv(this.addr,t)}function mM(e,t,n){let i=this.cache,s=t.length,r=rh(n,s);if(!In(i,r))e.uniform1iv(this.addr,r),Ln(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=ah(wg);else a=bg;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function gM(e,t,n){let i=this.cache,s=t.length,r=rh(n,s);if(!In(i,r))e.uniform1iv(this.addr,r),Ln(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Eg,r[a])}function _M(e,t,n){let i=this.cache,s=t.length,r=rh(n,s);if(!In(i,r))e.uniform1iv(this.addr,r),Ln(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=ah(Tg);else a=Rg;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function xM(e,t,n){let i=this.cache,s=t.length,r=rh(n,s);if(!In(i,r))e.uniform1iv(this.addr,r),Ln(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Ag,r[a])}function vM(e){switch(e){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return dM;case 36295:return fM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return xM}}class Cg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}}class Pg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vM(t.type)}}class Ig{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var jd=/(\w+)(\])?(\[|\.)?/g;function ag(e,t){e.seq.push(t),e.map[t.id]=t}function yM(e,t,n){let i=e.name,s=i.length;jd.lastIndex=0;while(!0){let r=jd.exec(i),a=jd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){ag(n,c===void 0?new Cg(o,e,t):new Pg(o,e,t));break}else{let f=n.map[o];if(f===void 0)f=new Ig(o),ag(n,f);n=f}}}class sl{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);yM(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function og(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var MM=37297,SM=0;function bM(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var lg=new bt;function wM(e){Lt._getMatrix(lg,Lt.workingColorSpace,e);let t=`mat3( ${lg.elements.map((n)=>n.toFixed(4))} )`;switch(Lt.getTransfer(e)){case gd:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function cg(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+bM(e.getShaderSource(t),o)}else return r}function TM(e,t){let n=wM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AM={[Do]:"Linear",[No]:"Reinhard",[Uo]:"Cineon",[Fo]:"ACESFilmic",[Bo]:"AgX",[Ar]:"Neutral",[Oo]:"Custom"};function EM(e,t){let n=AM[t];if(n===void 0)return _t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var nh=new U;function RM(){Lt.getLuminanceCoefficients(nh);let e=nh.x.toFixed(4),t=nh.y.toFixed(4),n=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function CM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function PM(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function IM(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function il(e){return e!==""}function hg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ug(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var LM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(e){return e.replace(LM,DM)}function DM(e,t){let n=Ct[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tf(n)}var NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(e){return e.replace(NM,UM)}function UM(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var FM={[Io]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function OM(e){return FM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BM={[Vs]:"ENVMAP_MODE_REFRACTION"};function zM(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return BM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kM={[gm]:"ENVMAP_BLENDING_MULTIPLY",[_m]:"ENVMAP_BLENDING_MIX",[xm]:"ENVMAP_BLENDING_ADD"};function GM(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return kM[e.combine]||"ENVMAP_BLENDING_NONE"}function HM(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=OM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=zM(n),f=GM(n),u=CM(n),m=PM(r),x=s.createProgram(),S,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(il).join(`
`),S.length>0)S+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(il).join(`
`),p.length>0)p+=`
`}else S=[fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),p=[fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ji?"#define TONE_MAPPING":"",n.toneMapping!==Ji?Ct.tonemapping_pars_fragment:"",n.toneMapping!==Ji?EM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,TM("linearToOutputTexel",n.outputColorSpace),RM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(il).join(`
`);if(a=tf(a),a=hg(a,n),a=ug(a,n),o=tf(o),o=hg(o,n),o=ug(o,n),a=dg(a),o=dg(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",n.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let R=g+S+a,E=g+p+o,T=og(s,s.VERTEX_SHADER,R),C=og(s,s.FRAGMENT_SHADER,E);if(s.attachShader(x,T),s.attachShader(x,C),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function P(G){if(e.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(T)||"",z=s.getShaderInfoLog(C)||"",k=B.trim(),K=X.trim(),ee=z.trim(),H=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,T,C);else{let Z=cg(s,T,"vertex"),ie=cg(s,C,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+k+`
`+Z+`
`+ie)}else if(k!=="")_t("WebGLProgram: Program Info Log:",k);else if(K===""||ee==="")te=!1;if(te)G.diagnostics={runnable:H,programLog:k,vertexShader:{log:K,prefix:S},fragmentShader:{log:ee,prefix:p}}}s.deleteShader(T),s.deleteShader(C),_=new sl(s,x),b=IM(s,x)}let _;this.getUniforms=function(){if(_===void 0)P(this);return _};let b;this.getAttributes=function(){if(b===void 0)P(this);return b};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(N===!1)N=s.getProgramParameter(x,MM);return N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=SM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=C,this}var WM=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Dg(e),t.set(e,n);return n}}class Dg{constructor(e){this.id=WM++,this.code=e,this.usedTimes=0}}function VM(e){return e===Pr||e===Ic||e===Lc}function XM(e,t,n,i,s,r){let a=new Vo,o=new Lg,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){if(l.add(_),_===0)return"uv";return`uv${_}`}function x(_,b,N,G,B,X){let z=G.fog,k=B.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?G.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||K,ee),te=u[_.type],Z=i.precision;if(_.precision!==null){if(Z=i.getMaxPrecision(_.precision),Z!==_.precision)_t("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead.")}let ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Pe=ie!==void 0?ie.length:0,Fe=0;if(k.morphAttributes.position!==void 0)Fe=1;if(k.morphAttributes.normal!==void 0)Fe=2;if(k.morphAttributes.color!==void 0)Fe=3;let ae,fe,Ae,Me;if(te){let ke=ji[te];ae=ke.vertexShader,fe=ke.fragmentShader}else{ae=_.vertexShader,fe=_.fragmentShader;let ke=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,ke,wt),Ae=ke.id,Me=wt.id}let xe=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),qe=B.isInstancedMesh===!0,le=B.isBatchedMesh===!0,oe=!!_.map,rt=!!_.matcap,Q=!!H,ge=Q&&H.isPMREMTexture===!0,I=!!_.aoMap,de=!!_.lightMap,be=!!_.bumpMap&&_.wireframe===!1,Ye=!!_.normalMap,Ze=!!_.displacementMap,ct=!!_.emissiveMap,et=!!_.metalnessMap,dt=!!_.roughnessMap,F=_.anisotropy>0,fn=_.clearcoat>0,Mt=_.diffuseRoughness>0,ln=_.dispersion>0,ve=_.retroreflectivity>0,Yt=_.iridescence>0,ft=_.sheen>0,at=_.transmission>0,Pt=F&&!!_.anisotropyMap,A=fn&&!!_.clearcoatMap,y=fn&&!!_.clearcoatNormalMap,W=fn&&!!_.clearcoatRoughnessMap,pe=Mt&&!!_.diffuseRoughnessMap,re=Yt&&!!_.iridescenceMap,Re=Yt&&!!_.iridescenceThicknessMap,Ce=ft&&!!_.sheenColorMap,j=ft&&!!_.sheenRoughnessMap,ce=!!_.specularMap,Ue=!!_.specularColorMap,ot=!!_.specularIntensityMap,D=at&&!!_.transmissionMap,se=at&&!!_.thicknessMap,me=!!_.gradientMap,we=!!_.alphaMap,Ge=_.alphaTest>0,Te=!!_.alphaHash,Ie=!!_.extensions,Le=Ji;if(_.toneMapped){if(xe===null||xe.isXRRenderTarget===!0)Le=e.toneMapping}let lt=ge?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,He={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:fe,defines:_.defines,customVertexShaderID:Ae,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:le,batchingColor:le&&B._colorsTexture!==null,instancing:qe,instancingColor:qe&&B.instanceColor!==null,instancingMorph:qe&&B.morphTexture!==null,outputColorSpace:xe===null?e.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:oe,matcap:rt,envMap:Q,envMapMode:Q&&H.mapping,envMapPMREM:ge,envMapMaxLod:ge?lt.length-1:null,envMapSize:ge?lt[0].width:null,aoMap:I,lightMap:de,bumpMap:be,normalMap:Ye,displacementMap:Ze,emissiveMap:ct,normalMapObjectSpace:Ye&&_.normalMapType===Cm,normalMapTangentSpace:Ye&&_.normalMapType===pd,packedNormalMap:Ye&&_.normalMapType===pd&&VM(_.normalMap.format),metalnessMap:et,roughnessMap:dt,anisotropy:F,anisotropyMap:Pt,clearcoat:fn,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:Mt,diffuseRoughnessMap:pe,dispersion:ln,retroreflection:ve,iridescence:Yt,iridescenceMap:re,iridescenceThicknessMap:Re,sheen:ft,sheenColorMap:Ce,sheenRoughnessMap:j,specularMap:ce,specularColorMap:Ue,specularIntensityMap:ot,transmission:at,transmissionMap:D,thicknessMap:se,gradientMap:me,opaque:_.transparent===!1&&_.blending===Lo&&_.alphaToCoverage===!1,alphaMap:we,alphaTest:Ge,alphaHash:Te,combine:_.combine,mapUv:oe&&m(_.map.channel),aoMapUv:I&&m(_.aoMap.channel),lightMapUv:de&&m(_.lightMap.channel),bumpMapUv:be&&m(_.bumpMap.channel),normalMapUv:Ye&&m(_.normalMap.channel),displacementMapUv:Ze&&m(_.displacementMap.channel),emissiveMapUv:ct&&m(_.emissiveMap.channel),metalnessMapUv:et&&m(_.metalnessMap.channel),roughnessMapUv:dt&&m(_.roughnessMap.channel),anisotropyMapUv:Pt&&m(_.anisotropyMap.channel),clearcoatMapUv:A&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(_.sheenRoughnessMap.channel),specularMapUv:ce&&m(_.specularMap.channel),specularColorMapUv:Ue&&m(_.specularColorMap.channel),specularIntensityMapUv:ot&&m(_.specularIntensityMap.channel),transmissionMapUv:D&&m(_.transmissionMap.channel),thicknessMapUv:se&&m(_.thicknessMap.channel),alphaMapUv:we&&m(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ye||F),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(oe||we),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&Ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter((ke)=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:oe&&_.map.isVideoTexture===!0&&Lt.getTransfer(_.map.colorSpace)===tn,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(_.emissiveMap.colorSpace)===tn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dn,flipSided:_.side===Yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ie&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&_.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function S(_){let b=[];if(_.shaderID)b.push(_.shaderID);else b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let N in _.defines)b.push(N),b.push(_.defines[N]);if(_.isRawShaderMaterial===!1)p(b,_),g(b,_);return b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(_.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);_.push(a.mask)}function R(_){let b=u[_.type],N;if(b){let G=ji[b];N=Rs.clone(G.uniforms)}else N=_.uniforms;return N}function E(_,b){let N=d.get(b);if(N!==void 0)++N.usedTimes;else N=new HM(e,b,_,s),c.push(N),d.set(b,N);return N}function T(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function P(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:R,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:P}}function qM(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function YM(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function pg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function mg(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let m=0;if(u.isInstancedMesh)m+=2;if(u.isSkinnedMesh)m+=1;return m}function o(u,m,x,S,p,g){let R=e[t];if(R===void 0)R={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:g},e[t]=R;else R.id=u.id,R.object=u,R.geometry=m,R.material=x,R.materialVariant=a(u),R.groupOrder=S,R.renderOrder=u.renderOrder,R.z=p,R.group=g;return t++,R}function l(u,m,x,S,p,g,R){if(R.reversedDepth===!0)p=-p;let E=o(u,m,x,S,p,g);if(x.transmission>0)i.push(E);else if(x.transparent===!0)s.push(E);else n.push(E)}function c(u,m,x,S,p,g){let R=o(u,m,x,S,p,g);if(x.transmission>0)i.unshift(R);else if(x.transparent===!0)s.unshift(R);else n.unshift(R)}function d(u,m){if(n.length>1)n.sort(u||YM);if(i.length>1)i.sort(m||pg);if(s.length>1)s.sort(m||pg)}function f(){for(let u=t,m=e.length;u<m;u++){let x=e[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function ZM(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new mg,e.set(i,[a]);else if(s>=r.length)a=new mg,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function JM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new Ke};break;case"SpotLight":n={position:new U,direction:new U,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function $M(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var KM=0;function QM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function jM(e){let t=new JM,n=$M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ht,a=new Ht;function o(c){let d=0,f=0,u=0,m=0,x=0,S=0,p=0,g=0,R=0,E=0,T=0,C=0,P=0,_=0,b=0,N=0;c.sort(QM);for(let B=0,X=c.length;B<X;B++){let z=c[B],{color:k,intensity:K,distance:ee}=z,H=null;if(z.shadow&&z.shadow.map)if(z.shadow.map.texture.format===Pr)H=z.shadow.map.texture;else H=z.shadow.map.depthTexture||z.shadow.map.texture;if(z.isAmbientLight)d+=k.r*K,f+=k.g*K,u+=k.b*K;else if(z.isSunLight){let te=t.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Z=z.shadow,ie=n.get(z);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[x]=ie,i.sunShadowMap[x]=H;let Pe=Z.getViewportCount();for(let Fe=0;Fe<Pe;Fe++)i.sunShadowMatrix[S+Fe]=Z.getMatrix(Fe),i.sunShadowCascade[S+Fe]=Z._cascadeData[Fe];S+=Pe,x++}i.sun[m]=te,m++}else if(z.isDirectionalLight){let te=t.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Z=z.shadow,ie=n.get(z);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=z.shadow.matrix,C++}i.directional[p]=te,p++}else if(z.isSpotLight){let te=t.get(z);te.position.setFromMatrixPosition(z.matrixWorld),te.color.copy(k).multiplyScalar(K),te.distance=ee,te.coneCos=Math.cos(z.angle),te.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),te.decay=z.decay,i.spot[R]=te;let Z=z.shadow;if(z.map){if(i.spotLightMap[b]=z.map,b++,Z.updateMatrices(z),z.castShadow)N++}if(i.spotLightMatrix[R]=Z.matrix,z.castShadow){let ie=n.get(z);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.spotShadow[R]=ie,i.spotShadowMap[R]=H,_++}R++}else if(z.isRectAreaLight){let te=t.get(z);te.color.copy(k).multiplyScalar(K),te.halfWidth.set(z.width*0.5,0,0),te.halfHeight.set(0,z.height*0.5,0),i.rectArea[E]=te,E++}else if(z.isPointLight){let te=t.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),te.distance=z.distance,te.decay=z.decay,z.castShadow){let Z=z.shadow,ie=n.get(z);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=z.shadow.matrix,P++}i.point[g]=te,g++}else if(z.isHemisphereLight){let te=t.get(z);te.skyColor.copy(z.color).multiplyScalar(K),te.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[T]=te,T++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2;else i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;let G=i.hash;if(G.sunLength!==m||G.directionalLength!==p||G.pointLength!==g||G.spotLength!==R||G.rectAreaLength!==E||G.hemiLength!==T||G.numSunShadows!==x||G.numDirectionalShadows!==C||G.numPointShadows!==P||G.numSpotShadows!==_||G.numSpotMaps!==b)i.sun.length=m,i.directional.length=p,i.spot.length=R,i.rectArea.length=E,i.point.length=g,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,G.sunLength=m,G.directionalLength=p,G.pointLength=g,G.spotLength=R,G.rectAreaLength=E,G.hemiLength=T,G.numSunShadows=x,G.numDirectionalShadows=C,G.numPointShadows=P,G.numSpotShadows=_,G.numSpotMaps=b,i.version=KM++}function l(c,d){let f=0,u=0,m=0,x=0,S=0,p=0,g=d.matrixWorldInverse;for(let R=0,E=c.length;R<E;R++){let T=c[R];if(T.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),f++}else if(T.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(T.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),x++}else if(T.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(T.width*0.5,0,0),C.halfHeight.set(0,T.height*0.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),m++}else if(T.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function gg(e){let t=new jM(e),n=[],i=[],s=[];function r(f){d.camera=f,n.length=0,i.length=0,s.length=0}function a(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(n,f)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eS(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new gg(e),t.set(s,[o]);else if(r>=a.length)o=new gg(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nS=`uniform sampler2D shadow_pass;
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
}`,iS=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],sS=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],_g=new Ht,nl=new U,ef=new U;function rS(e,t,n){let i=new wr,s=new _e,r=new _e,a=new on,o=new Od,l=new Bd,c={},d=n.maxTextureSize,f={[La]:Yn,[Yn]:La,[Dn]:Dn},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:tS,fragmentShader:nS}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new Kt;x.setAttribute("position",new Zi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new We(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let g=this.type;this.render=function(P,_,b){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(P.length===0)return;if(this.type===Hp)_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Io;let N=e.getRenderTarget(),G=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),X=e.state;if(X.setBlending(ys),X.buffers.depth.getReversed()===!0)X.buffers.color.setClear(0,0,0,0);else X.buffers.color.setClear(1,1,1,1);X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=g!==this.type;if(z)_.traverse(function(k){if(k.material)if(Array.isArray(k.material))k.material.forEach((K)=>K.needsUpdate=!0);else k.material.needsUpdate=!0});for(let k=0,K=P.length;k<K;k++){let ee=P[k],H=ee.shadow;if(H===void 0){_t("WebGLShadowMap:",ee,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();if(s.multiply(te),r.copy(H.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/te.x),s.x=r.x*te.x,H.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/te.y),s.y=r.y*te.y,H.mapSize.y=r.y}let Z=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||z===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===Ia){if(ee.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Mn(s.x,s.y,{format:Pr,type:An,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),H.map.texture.name=ee.name+".shadowMap",H.map.depthTexture=new Ys(s.x,s.y,$i),H.map.depthTexture.name=ee.name+".shadowMapDepth",H.map.depthTexture.format=Cr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=hi,H.map.depthTexture.magFilter=hi}else{if(ee.isPointLight)H.map=new sh(s.x),H.map.depthTexture=new Gc(s.x,Xs);else H.map=new Mn(s.x,s.y),H.map.depthTexture=new Ys(s.x,s.y,Xs);if(H.map.depthTexture.name=ee.name+".shadowMap",H.map.depthTexture.format=Cr,this.type===Io)H.map.depthTexture.compareFunction=Z?xd:_d,H.map.depthTexture.minFilter=Gn,H.map.depthTexture.magFilter=Gn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=hi,H.map.depthTexture.magFilter=hi}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let ie=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(ee.isPointLight!==!0)H.updateMatrices(ee,b);let Pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Fe=0;Fe<ie;Fe++){let ae=H.getCamera(Fe);if(ee.isPointLight){let{camera:fe,matrix:Ae}=H,Me=ee.distance||fe.far;if(Me!==fe.far)fe.far=Me,fe.updateProjectionMatrix();nl.setFromMatrixPosition(ee.matrixWorld),fe.position.copy(nl),ef.copy(fe.position),ef.add(iS[Fe]),fe.up.copy(sS[Fe]),fe.lookAt(ef),fe.updateMatrixWorld(),Ae.makeTranslation(-nl.x,-nl.y,-nl.z),_g.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(_g,fe.coordinateSystem,fe.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Fe),e.clear();else{if(Fe===0)e.setRenderTarget(H.map),e.clear();let fe=H.getViewport(Fe);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),X.viewport(a)}i=H.getFrustum(Fe),T(_,b,ae,ee,Pe,this.type)}if(H.isPointLightShadow!==!0&&this.type===Ia)R(H,b);H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,e.setRenderTarget(N,G,B)};function R(P,_){let b=t.update(S);if(u.defines.VSM_SAMPLES!==P.blurSamples)u.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new Mn(s.x,s.y,{format:Pr,type:An});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(_,null,b,u,S,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value.set(P.map.width,P.map.height),m.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(_,null,b,m,S,null)}function E(P,_,b,N){let G=null,B=b.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)G=B;else if(G=b.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let X=G.uuid,z=_.uuid,k=c[X];if(k===void 0)k={},c[X]=k;let K=k[z];if(K===void 0)K=G.clone(),k[z]=K,_.addEventListener("dispose",C);G=K}if(G.visible=_.visible,G.wireframe=_.wireframe,N===Ia)G.side=_.shadowSide!==null?_.shadowSide:_.side;else G.side=_.shadowSide!==null?_.shadowSide:f[_.side];if(G.alphaMap=_.alphaMap,G.alphaTest=_.alphaToCoverage===!0?0.5:_.alphaTest,G.map=_.map,G.clipShadows=_.clipShadows,G.clippingPlanes=_.clippingPlanes,G.clipIntersection=_.clipIntersection,G.displacementMap=_.displacementMap,G.displacementScale=_.displacementScale,G.displacementBias=_.displacementBias,G.wireframeLinewidth=_.wireframeLinewidth,G.linewidth=_.linewidth,b.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let X=e.properties.get(G);X.light=b}return G}function T(P,_,b,N,G,B){if(P.visible===!1)return;if(P.layers.test(G)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&B===Ia)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,P.matrixWorld);let k=t.update(P),K=P.material;if(Array.isArray(K)){let ee=k.groups;for(let H=0,te=ee.length;H<te;H++){let Z=ee[H],ie=K[Z.materialIndex];if(ie&&ie.visible){let Pe=E(P,ie,N,B);P.onBeforeShadow(e,P,_,b,k,Pe,Z),e.renderBufferDirect(b,null,k,Pe,P,Z),P.onAfterShadow(e,P,_,b,k,Pe,Z)}}}else if(K.visible){let ee=E(P,K,N,B);P.onBeforeShadow(e,P,_,b,k,ee,null),e.renderBufferDirect(b,null,k,ee,P,null),P.onAfterShadow(e,P,_,b,k,ee,null)}}}let z=P.children;for(let k=0,K=z.length;k<K;k++)T(z[k],_,b,N,G,B)}function C(P){P.target.removeEventListener("dispose",C);for(let b in c){let N=c[b],G=P.target.uuid;if(G in N)N[G].dispose(),delete N[G]}}}function aS(e,t){function n(){let D=!1,se=new on,me=null,we=new on(0,0,0,0);return{setMask:function(Ge){if(me!==Ge&&!D)e.colorMask(Ge,Ge,Ge,Ge),me=Ge},setLocked:function(Ge){D=Ge},setClear:function(Ge,Te,Ie,Le,lt){if(lt===!0)Ge*=Le,Te*=Le,Ie*=Le;if(se.set(Ge,Te,Ie,Le),we.equals(se)===!1)e.clearColor(Ge,Te,Ie,Le),we.copy(se)},reset:function(){D=!1,me=null,we.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,me=null,we=null,Ge=null;return{setReversed:function(Te){if(se!==Te){let Ie=t.get("EXT_clip_control");if(Te)Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT);else Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT);se=Te;let Le=Ge;Ge=null,this.setClear(Le)}},getReversed:function(){return se},setTest:function(Te){if(Te)ue(e.DEPTH_TEST);else qe(e.DEPTH_TEST)},setMask:function(Te){if(me!==Te&&!D)e.depthMask(Te),me=Te},setFunc:function(Te){if(se)Te=Bm[Te];if(we!==Te){switch(Te){case cm:e.depthFunc(e.NEVER);break;case hm:e.depthFunc(e.ALWAYS);break;case um:e.depthFunc(e.LESS);break;case Pu:e.depthFunc(e.LEQUAL);break;case dm:e.depthFunc(e.EQUAL);break;case fm:e.depthFunc(e.GEQUAL);break;case pm:e.depthFunc(e.GREATER);break;case mm:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}we=Te}},setLocked:function(Te){D=Te},setClear:function(Te){if(Ge!==Te){if(Ge=Te,se)Te=1-Te;e.clearDepth(Te)}},reset:function(){D=!1,me=null,we=null,Ge=null,se=!1}}}function s(){let D=!1,se=null,me=null,we=null,Ge=null,Te=null,Ie=null,Le=null,lt=null;return{setTest:function(He){if(!D)if(He)ue(e.STENCIL_TEST);else qe(e.STENCIL_TEST)},setMask:function(He){if(se!==He&&!D)e.stencilMask(He),se=He},setFunc:function(He,ke,wt){if(me!==He||we!==ke||Ge!==wt)e.stencilFunc(He,ke,wt),me=He,we=ke,Ge=wt},setOp:function(He,ke,wt){if(Te!==He||Ie!==ke||Le!==wt)e.stencilOp(He,ke,wt),Te=He,Ie=ke,Le=wt},setLocked:function(He){D=He},setClear:function(He){if(lt!==He)e.clearStencil(He),lt=He},reset:function(){D=!1,se=null,me=null,we=null,Ge=null,Te=null,Ie=null,Le=null,lt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,d={},f={},u={},m=new WeakMap,x=[],S=null,p=!1,g=null,R=null,E=null,T=null,C=null,P=null,_=null,b=new Ke(0,0,0),N=0,G=!1,B=null,X=null,z=null,k=null,K=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,Z=e.getParameter(e.VERSION);if(Z.indexOf("WebGL")!==-1)te=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=te>=1;else if(Z.indexOf("OpenGL ES")!==-1)te=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=te>=2;let ie=null,Pe={},Fe=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),fe=new on().fromArray(Fe),Ae=new on().fromArray(ae);function Me(D,se,me,we){let Ge=new Uint8Array(4),Te=e.createTexture();e.bindTexture(D,Te),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<me;Ie++)if(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texImage3D(se,0,e.RGBA,1,1,we,0,e.RGBA,e.UNSIGNED_BYTE,Ge);else e.texImage2D(se+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ge);return Te}let xe={};xe[e.TEXTURE_2D]=Me(e.TEXTURE_2D,e.TEXTURE_2D,1),xe[e.TEXTURE_CUBE_MAP]=Me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[e.TEXTURE_2D_ARRAY]=Me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),xe[e.TEXTURE_3D]=Me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(e.DEPTH_TEST),a.setFunc(Pu),Ye(!1),Ze(Eu),ue(e.CULL_FACE),de(ys);function ue(D){if(d[D]!==!0)e.enable(D),d[D]=!0}function qe(D){if(d[D]!==!1)e.disable(D),d[D]=!1}function le(D,se){if(D===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===se&&u[e.READ_FRAMEBUFFER]===se)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,se),u[e.DRAW_FRAMEBUFFER]=se,u[e.READ_FRAMEBUFFER]=se,!0}if(u[D]===se)return!1;return e.bindFramebuffer(D,se),u[D]=se,!0}function oe(D){if(D===e.FRAMEBUFFER)D=e.DRAW_FRAMEBUFFER;return u[D]||null}function rt(D,se){let me=x,we=!1;if(D){if(me=m.get(se),me===void 0)me=[],m.set(se,me);let Ge=D.textures;if(me.length!==Ge.length||me[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,Ie=Ge.length;Te<Ie;Te++)me[Te]=e.COLOR_ATTACHMENT0+Te;me.length=Ge.length,we=!0}}else if(me[0]!==e.BACK)me[0]=e.BACK,we=!0;if(we)e.drawBuffers(me)}function Q(D){if(S!==D)return e.useProgram(D),S=D,!0;return!1}let ge={[Da]:e.FUNC_ADD,[Vp]:e.FUNC_SUBTRACT,[Xp]:e.FUNC_REVERSE_SUBTRACT};ge[qp]=e.MIN,ge[Yp]=e.MAX;let I={[Zp]:e.ZERO,[Jp]:e.ONE,[$p]:e.SRC_COLOR,[Qp]:e.SRC_ALPHA,[sm]:e.SRC_ALPHA_SATURATE,[nm]:e.DST_COLOR,[em]:e.DST_ALPHA,[Kp]:e.ONE_MINUS_SRC_COLOR,[jp]:e.ONE_MINUS_SRC_ALPHA,[im]:e.ONE_MINUS_DST_COLOR,[tm]:e.ONE_MINUS_DST_ALPHA,[rm]:e.CONSTANT_COLOR,[am]:e.ONE_MINUS_CONSTANT_COLOR,[om]:e.CONSTANT_ALPHA,[lm]:e.ONE_MINUS_CONSTANT_ALPHA};function de(D,se,me,we,Ge,Te,Ie,Le,lt,He){if(D===ys){if(p===!0)qe(e.BLEND),p=!1;return}if(p===!1)ue(e.BLEND),p=!0;if(D!==Wp){if(D!==g||He!==G){if(R!==Da||C!==Da)e.blendEquation(e.FUNC_ADD),R=Da,C=Da;if(He)switch(D){case Lo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ut:e.blendFunc(e.ONE,e.ONE);break;case Ru:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Cu:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:gt("WebGLState: Invalid blending: ",D);break}else switch(D){case Lo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ut:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ru:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",D);break}E=null,T=null,P=null,_=null,b.set(0,0,0),N=0,g=D,G=He}return}if(Ge=Ge||se,Te=Te||me,Ie=Ie||we,se!==R||Ge!==C)e.blendEquationSeparate(ge[se],ge[Ge]),R=se,C=Ge;if(me!==E||we!==T||Te!==P||Ie!==_)e.blendFuncSeparate(I[me],I[we],I[Te],I[Ie]),E=me,T=we,P=Te,_=Ie;if(Le.equals(b)===!1||lt!==N)e.blendColor(Le.r,Le.g,Le.b,lt),b.copy(Le),N=lt;g=D,G=!1}function be(D,se){D.side===Dn?qe(e.CULL_FACE):ue(e.CULL_FACE);let me=D.side===Yn;if(se)me=!me;Ye(me),D.blending===Lo&&D.transparent===!1?de(ys):de(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;if(o.setTest(we),we)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(D){if(B!==D){if(D)e.frontFace(e.CW);else e.frontFace(e.CCW);B=D}}function Ze(D){if(D!==kp){if(ue(e.CULL_FACE),D!==X)if(D===Eu)e.cullFace(e.BACK);else if(D===Gp)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else qe(e.CULL_FACE);X=D}function ct(D){if(D!==z){if(H)e.lineWidth(D);z=D}}function et(D,se,me){if(D){if(ue(e.POLYGON_OFFSET_FILL),k!==se||K!==me){if(k=se,K=me,a.getReversed())se=-se,me=-me;e.polygonOffset(se,me)}}else qe(e.POLYGON_OFFSET_FILL)}function dt(D){if(D)ue(e.SCISSOR_TEST);else qe(e.SCISSOR_TEST)}function F(D){if(D===void 0)D=e.TEXTURE0+ee-1;if(ie!==D)e.activeTexture(D),ie=D}function fn(D,se,me){if(me===void 0)if(ie===null)me=e.TEXTURE0+ee-1;else me=ie;let we=Pe[me];if(we===void 0)we={type:void 0,texture:void 0},Pe[me]=we;if(we.type!==D||we.texture!==se){if(ie!==me)e.activeTexture(me),ie=me;e.bindTexture(D,se||xe[D]),we.type=D,we.texture=se}}function Mt(){let D=Pe[ie];if(D!==void 0&&D.type!==void 0)e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function ln(){try{e.compressedTexImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Yt(){try{e.texSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function ft(){try{e.texSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function at(){try{e.compressedTexSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Pt(){try{e.compressedTexSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function A(){try{e.texStorage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function y(){try{e.texStorage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function W(){try{e.texImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function pe(){try{e.texImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function re(D){if(f[D]!==void 0)return f[D];else return e.getParameter(D)}function Re(D,se){if(f[D]!==se)e.pixelStorei(D,se),f[D]=se}function Ce(D){if(fe.equals(D)===!1)e.scissor(D.x,D.y,D.z,D.w),fe.copy(D)}function j(D){if(Ae.equals(D)===!1)e.viewport(D.x,D.y,D.z,D.w),Ae.copy(D)}function ce(D,se){let me=c.get(se);if(me===void 0)me=new WeakMap,c.set(se,me);let we=me.get(D);if(we===void 0)we=e.getUniformBlockIndex(se,D.name),e.uniformBlockBinding(se,we,we),me.set(D,we)}function Ue(D,se,me){let Ge=c.get(se).get(D);if(l[Ge]!==me)e.bindBufferBase(e.UNIFORM_BUFFER,Ge,me),l[Ge]=me}function ot(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},ie=null,Pe={},u={},l={},m=new WeakMap,x=[],S=null,p=!1,g=null,R=null,E=null,T=null,C=null,P=null,_=null,b=new Ke(0,0,0),N=0,G=!1,B=null,X=null,z=null,k=null,K=null,fe.set(0,0,e.canvas.width,e.canvas.height),Ae.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:qe,bindFramebuffer:le,getBoundFramebuffer:oe,drawBuffers:rt,useProgram:Q,setBlending:de,setMaterial:be,setFlipSided:Ye,setCullFace:Ze,setLineWidth:ct,setPolygonOffset:et,setScissorTest:dt,activeTexture:F,bindTexture:fn,unbindTexture:Mt,compressedTexImage2D:ln,compressedTexImage3D:ve,texImage2D:W,texImage3D:pe,pixelStorei:Re,getParameter:re,updateUBOMapping:ce,uniformBlockBinding:Ue,texStorage2D:A,texStorage3D:y,texSubImage2D:Yt,texSubImage3D:ft,compressedTexSubImage2D:at,compressedTexSubImage3D:Pt,scissor:Ce,viewport:j,reset:ot}}function oS(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,d=new WeakMap,f=new Set,u,m=new WeakMap,x=new Set,S=new FinalizationRegistry((A)=>x.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function g(A,y){return p?new OffscreenCanvas(A,y):Eo("canvas")}function R(A,y,W){let pe=1,re=Pt(A);if(re.width>W||re.height>W)pe=W/Math.max(re.width,re.height);if(pe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Re=Math.floor(pe*re.width),Ce=Math.floor(pe*re.height);if(u===void 0)u=g(Re,Ce);let j=y?g(Re,Ce):u;return j.width=Re,j.height=Ce,j.getContext("2d").drawImage(A,0,0,Re,Ce),_t("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Re+"x"+Ce+")."),j}else{if("data"in A)_t("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+").");return A}return A}function E(A){if(A.type===$i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function T(A){e.generateMipmap(A)}function C(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function P(A,y,W,pe,re,Re=!1){if(A!==null){if(e[A]!==void 0)return e[A];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Ce;if(pe){if(Ce=t.get("EXT_texture_norm16"),!Ce)_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=y;if(y===e.RED){if(W===e.FLOAT)j=e.R32F;if(W===e.HALF_FLOAT)j=e.R16F;if(W===e.UNSIGNED_BYTE)j=e.R8;if(W===e.UNSIGNED_SHORT&&Ce)j=Ce.R16_EXT;if(W===e.SHORT&&Ce)j=Ce.R16_SNORM_EXT}if(y===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)j=e.R8UI;if(W===e.UNSIGNED_SHORT)j=e.R16UI;if(W===e.UNSIGNED_INT)j=e.R32UI;if(W===e.BYTE)j=e.R8I;if(W===e.SHORT)j=e.R16I;if(W===e.INT)j=e.R32I}if(y===e.RG){if(W===e.FLOAT)j=e.RG32F;if(W===e.HALF_FLOAT)j=e.RG16F;if(W===e.UNSIGNED_BYTE)j=e.RG8;if(W===e.UNSIGNED_SHORT&&Ce)j=Ce.RG16_EXT;if(W===e.SHORT&&Ce)j=Ce.RG16_SNORM_EXT}if(y===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)j=e.RG8UI;if(W===e.UNSIGNED_SHORT)j=e.RG16UI;if(W===e.UNSIGNED_INT)j=e.RG32UI;if(W===e.BYTE)j=e.RG8I;if(W===e.SHORT)j=e.RG16I;if(W===e.INT)j=e.RG32I}if(y===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)j=e.RGB8UI;if(W===e.UNSIGNED_SHORT)j=e.RGB16UI;if(W===e.UNSIGNED_INT)j=e.RGB32UI;if(W===e.BYTE)j=e.RGB8I;if(W===e.SHORT)j=e.RGB16I;if(W===e.INT)j=e.RGB32I}if(y===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)j=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)j=e.RGBA16UI;if(W===e.UNSIGNED_INT)j=e.RGBA32UI;if(W===e.BYTE)j=e.RGBA8I;if(W===e.SHORT)j=e.RGBA16I;if(W===e.INT)j=e.RGBA32I}if(y===e.RGB){if(W===e.UNSIGNED_SHORT&&Ce)j=Ce.RGB16_EXT;if(W===e.SHORT&&Ce)j=Ce.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)j=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)j=e.R11F_G11F_B10F}if(y===e.RGBA){let ce=Re?gd:Lt.getTransfer(re);if(W===e.FLOAT)j=e.RGBA32F;if(W===e.HALF_FLOAT)j=e.RGBA16F;if(W===e.UNSIGNED_BYTE)j=ce===tn?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&Ce)j=Ce.RGBA16_EXT;if(W===e.SHORT&&Ce)j=Ce.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)j=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)j=e.RGB5_A1}if(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)t.get("EXT_color_buffer_float");return j}function _(A,y){let W;if(A){if(y===null||y===Xs||y===Rr)W=e.DEPTH24_STENCIL8;else if(y===$i)W=e.DEPTH32F_STENCIL8;else if(y===Go)W=e.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===Xs||y===Rr)W=e.DEPTH_COMPONENT24;else if(y===$i)W=e.DEPTH_COMPONENT32F;else if(y===Go)W=e.DEPTH_COMPONENT16;return W}function b(A,y){if(E(A)===!0||A.isFramebufferTexture&&A.minFilter!==hi&&A.minFilter!==Gn)return Math.log2(Math.max(y.width,y.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return y.mipmaps.length;else return 1}function N(A){let y=new WeakRef(A);i.get(A).__ref=y,x.add(y),S.register(A,y,y)}function G(A){let y=i.get(A).__ref;if(y===void 0)return;x.delete(y),S.unregister(y)}function B(A){z(A.target)}function X(A){k(A.target)}function z(A){if(A.removeEventListener("dispose",B),G(A),ee(A),A.isVideoTexture)d.delete(A);if(A.isHTMLTexture)f.delete(A)}function k(A){A.removeEventListener("dispose",X),G(A),te(A)}function K(){for(let A of x){let y=A.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)k(y);else z(y)}x.clear(),f.clear()}function ee(A){let y=i.get(A);if(y.__webglInit===void 0)return;let W=A.source,pe=m.get(W);if(pe){let re=pe[y.__cacheKey];if(re.usedTimes--,re.usedTimes===0)H(A);if(Object.keys(pe).length===0)m.delete(W)}i.remove(A)}function H(A){let y=i.get(A);e.deleteTexture(y.__webglTexture);let W=A.source,pe=m.get(W);delete pe[y.__cacheKey],a.memory.textures--}function te(A){let y=i.get(A);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A)z(W);if(A.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(y.__webglFramebuffer[re]))for(let Re=0;Re<y.__webglFramebuffer[re].length;Re++)e.deleteFramebuffer(y.__webglFramebuffer[re][Re]);else e.deleteFramebuffer(y.__webglFramebuffer[re]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[re])}else{if(Array.isArray(y.__webglFramebuffer))for(let re=0;re<y.__webglFramebuffer.length;re++)e.deleteFramebuffer(y.__webglFramebuffer[re]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let re=0;re<y.__webglColorRenderbuffer.length;re++)if(y.__webglColorRenderbuffer[re])e.deleteRenderbuffer(y.__webglColorRenderbuffer[re])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let pe=A.textures;for(let re=0,Re=pe.length;re<Re;re++){let Ce=i.get(pe[re]);if(Ce.__webglTexture)e.deleteTexture(Ce.__webglTexture),a.memory.textures--;i.remove(pe[re])}i.remove(A)}let Z=0;function ie(){Z=0}function Pe(){return Z}function Fe(A){Z=A}function ae(){let A=Z;if(A>=s.maxTextures)_t("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,A}function fe(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Ae(A,y){let W=i.get(A);if(A.isVideoTexture)ft(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let pe=A.image;if(pe===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{de(W,A,y);return}}else if(A.isExternalTexture)W.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+y)}function Me(A,y){let W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){de(W,A,y);return}else if(A.isExternalTexture)W.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+y)}function xe(A,y){let W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){de(W,A,y);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+y)}function ue(A,y){let W=i.get(A);if(A.version>0&&W.__version!==A.version){be(W,A,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+y)}let qe={[vm]:e.REPEAT,[Tc]:e.CLAMP_TO_EDGE,[ym]:e.MIRRORED_REPEAT},le={[hi]:e.NEAREST,[Ac]:e.NEAREST_MIPMAP_NEAREST,[Iu]:e.NEAREST_MIPMAP_LINEAR,[Gn]:e.LINEAR,[Mm]:e.LINEAR_MIPMAP_NEAREST,[Na]:e.LINEAR_MIPMAP_LINEAR},oe={[Pm]:e.NEVER,[vd]:e.ALWAYS,[Im]:e.LESS,[_d]:e.LEQUAL,[Lm]:e.EQUAL,[xd]:e.GEQUAL,[Dm]:e.GREATER,[Nm]:e.NOTEQUAL};function rt(A,y){let{magFilter:W,minFilter:pe}=y;if(y.type===$i&&y.format!==Cr&&y.format!==Ss&&t.has("OES_texture_float_linear")===!1){if(W!==hi||pe!==hi&&pe!==Ac)mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=hi,pe=pe!==hi&&pe!==Gn&&y.mipmaps.length>0?Ac:hi}if(e.texParameteri(A,e.TEXTURE_WRAP_S,qe[y.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,qe[y.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,qe[y.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,le[W]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,le[pe]),y.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,oe[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hi)return;if(y.minFilter!==Iu&&y.minFilter!==Na)return;if(y.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let re=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Q(A,y){let W=!1;if(A.__webglInit===void 0)A.__webglInit=!0,y.addEventListener("dispose",B),N(y);let pe=y.source,re=m.get(pe);if(re===void 0)re={},m.set(pe,re);let Re=fe(y);if(Re!==A.__cacheKey){if(re[Re]===void 0)re[Re]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0;re[Re].usedTimes++;let Ce=re[A.__cacheKey];if(Ce!==void 0){if(re[A.__cacheKey].usedTimes--,Ce.usedTimes===0)H(y)}A.__cacheKey=Re,A.__webglTexture=re[Re].texture}return W}function ge(A,y,W){return Math.floor(Math.floor(A/W)/y)}function I(A,y,W,pe){let Re=A.updateRanges;if(Re.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,W,pe,y.data);else{Re.sort((ot,D)=>ot.start-D.start);let Ce=0;for(let ot=1;ot<Re.length;ot++){let D=Re[Ce],se=Re[ot],me=D.start+D.count,we=ge(se.start,y.width,4),Ge=ge(D.start,y.width,4);if(se.start<=me+1&&we===Ge&&ge(se.start+se.count-1,y.width,4)===we)D.count=Math.max(D.count,se.start+se.count-D.start);else++Ce,Re[Ce]=se}Re.length=Ce+1;let j=n.getParameter(e.UNPACK_ROW_LENGTH),ce=n.getParameter(e.UNPACK_SKIP_PIXELS),Ue=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let ot=0,D=Re.length;ot<D;ot++){let se=Re[ot],me=Math.floor(se.start/4),we=Math.ceil(se.count/4),Ge=me%y.width,Te=Math.floor(me/y.width),Ie=we,Le=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(e.UNPACK_SKIP_ROWS,Te),n.texSubImage2D(e.TEXTURE_2D,0,Ge,Te,Ie,1,W,pe,y.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ue)}}function de(A,y,W){let pe=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)pe=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)pe=e.TEXTURE_3D;let re=Q(A,y),Re=y.source;n.bindTexture(pe,A.__webglTexture,e.TEXTURE0+W);let Ce=i.get(Re);if(Re.version!==Ce.__version||re===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Le=Lt.getPrimaries(Lt.workingColorSpace),lt=y.colorSpace===Ir?null:Lt.getPrimaries(y.colorSpace),He=y.colorSpace===Ir||Le===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let ce=R(y.image,!1,s.maxTextureSize);ce=at(y,ce);let Ue=r.convert(y.format,y.colorSpace),ot=r.convert(y.type),D=P(y.internalFormat,Ue,ot,y.normalized,y.colorSpace,y.isVideoTexture);rt(pe,y);let se,me=y.mipmaps,we=y.isVideoTexture!==!0,Ge=Ce.__version===void 0||re===!0,Te=Re.dataReady,Ie=b(y,ce);if(y.isDepthTexture){if(D=_(y.format===Ss,y.type),Ge)if(we)n.texStorage2D(e.TEXTURE_2D,1,D,ce.width,ce.height);else n.texImage2D(e.TEXTURE_2D,0,D,ce.width,ce.height,0,Ue,ot,null)}else if(y.isDataTexture)if(me.length>0){if(we&&Ge)n.texStorage2D(e.TEXTURE_2D,Ie,D,me[0].width,me[0].height);for(let Le=0,lt=me.length;Le<lt;Le++)if(se=me[Le],we){if(Te)n.texSubImage2D(e.TEXTURE_2D,Le,0,0,se.width,se.height,Ue,ot,se.data)}else n.texImage2D(e.TEXTURE_2D,Le,D,se.width,se.height,0,Ue,ot,se.data);y.generateMipmaps=!1}else if(we){if(Ge)n.texStorage2D(e.TEXTURE_2D,Ie,D,ce.width,ce.height);if(Te)I(y,ce,Ue,ot)}else n.texImage2D(e.TEXTURE_2D,0,D,ce.width,ce.height,0,Ue,ot,ce.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(we&&Ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,D,me[0].width,me[0].height,ce.depth);for(let Le=0,lt=me.length;Le<lt;Le++)if(se=me[Le],y.format!==Ms)if(Ue!==null)if(we){if(Te)if(y.layerUpdates.size>0){let He=Qd(se.width,se.height,y.format,y.type);for(let ke of y.layerUpdates){let wt=se.data.subarray(ke*He/se.data.BYTES_PER_ELEMENT,(ke+1)*He/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Le,0,0,ke,se.width,se.height,1,Ue,wt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Le,0,0,0,se.width,se.height,ce.depth,Ue,se.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Le,D,se.width,se.height,ce.depth,0,se.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(we){if(Te)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Le,0,0,0,se.width,se.height,ce.depth,Ue,ot,se.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Le,D,se.width,se.height,ce.depth,0,Ue,ot,se.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(we&&Ge)n.texStorage2D(e.TEXTURE_2D,Ie,D,me[0].width,me[0].height);for(let Le=0,lt=me.length;Le<lt;Le++)if(se=me[Le],y.format!==Ms)if(Ue!==null)if(we){if(Te)n.compressedTexSubImage2D(e.TEXTURE_2D,Le,0,0,se.width,se.height,Ue,se.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Le,D,se.width,se.height,0,se.data);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(we){if(Te)n.texSubImage2D(e.TEXTURE_2D,Le,0,0,se.width,se.height,Ue,ot,se.data)}else n.texImage2D(e.TEXTURE_2D,Le,D,se.width,se.height,0,Ue,ot,se.data)}else if(y.isDataArrayTexture)if(we){if(Ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,D,ce.width,ce.height,ce.depth);if(Te)if(y.layerUpdates.size>0){let Le=Qd(ce.width,ce.height,y.format,y.type);for(let lt of y.layerUpdates){let He=ce.data.subarray(lt*Le/ce.data.BYTES_PER_ELEMENT,(lt+1)*Le/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,lt,ce.width,ce.height,1,Ue,ot,He)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ue,ot,ce.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,D,ce.width,ce.height,ce.depth,0,Ue,ot,ce.data);else if(y.isData3DTexture)if(we){if(Ge)n.texStorage3D(e.TEXTURE_3D,Ie,D,ce.width,ce.height,ce.depth);if(Te)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ue,ot,ce.data)}else n.texImage3D(e.TEXTURE_3D,0,D,ce.width,ce.height,ce.depth,0,Ue,ot,ce.data);else if(y.isFramebufferTexture){if(Ge)if(we)n.texStorage2D(e.TEXTURE_2D,Ie,D,ce.width,ce.height);else{let Le=ce.width,lt=ce.height;for(let He=0;He<Ie;He++)n.texImage2D(e.TEXTURE_2D,He,D,Le,lt,0,Ue,ot,null),Le>>=1,lt>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Le=e.canvas;if(Le.getAttribute("content")!=="drawable")Le.setAttribute("content","drawable");if(!ce.hasAttribute("drawable"))ce.setAttribute("drawable","");if(ce.parentNode!==Le){Le.appendChild(ce),f.add(y),Le.onpaint=(wt)=>{let yn=wt.changedElements;for(let $n of f)if(yn.includes($n.image))$n.needsUpdate=!0},Le.requestPaint();return}let lt;try{lt=Le.getElementImageDefaultSize(ce)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;Le.requestPaint();return}let He=Math.ceil(lt.width),ke=Math.ceil(lt.height);if(He===0||ke===0)return;if(Ge||A.__width!==He||A.__height!==ke)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,He,ke,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=He,A.__height=ke;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ce,{width:He,height:ke}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(me.length>0){if(we&&Ge){let Le=Pt(me[0]);n.texStorage2D(e.TEXTURE_2D,Ie,D,Le.width,Le.height)}for(let Le=0,lt=me.length;Le<lt;Le++)if(se=me[Le],we){if(Te)n.texSubImage2D(e.TEXTURE_2D,Le,0,0,Ue,ot,se)}else n.texImage2D(e.TEXTURE_2D,Le,D,Ue,ot,se);y.generateMipmaps=!1}else if(we){if(Ge){let Le=Pt(ce);n.texStorage2D(e.TEXTURE_2D,Ie,D,Le.width,Le.height)}if(Te)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ue,ot,ce)}else n.texImage2D(e.TEXTURE_2D,0,D,Ue,ot,ce);if(E(y)&&y.mipmapsAutoUpdate===!0)T(pe);if(Ce.__version=Re.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function be(A,y,W){if(y.image.length!==6)return;let pe=Q(A,y),re=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+W);let Re=i.get(re);if(re.version!==Re.__version||pe===!0){n.activeTexture(e.TEXTURE0+W);let Ce=Lt.getPrimaries(Lt.workingColorSpace),j=y.colorSpace===Ir?null:Lt.getPrimaries(y.colorSpace),ce=y.colorSpace===Ir||Ce===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ue=y.isCompressedTexture||y.image[0].isCompressedTexture,ot=y.image[0]&&y.image[0].isDataTexture,D=[];for(let ke=0;ke<6;ke++){if(!Ue&&!ot)D[ke]=R(y.image[ke],!0,s.maxCubemapSize);else D[ke]=ot?y.image[ke].image:y.image[ke];D[ke]=at(y,D[ke])}let se=D[0],me=r.convert(y.format,y.colorSpace),we=r.convert(y.type),Ge=P(y.internalFormat,me,we,y.normalized,y.colorSpace),Te=y.isVideoTexture!==!0,Ie=Re.__version===void 0||pe===!0,Le=re.dataReady,lt=b(y,se);rt(e.TEXTURE_CUBE_MAP,y);let He;if(y.isDepthTexture){if(Ge=_(y.format===Ss,y.type),Ie)if(Te)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ge,se.width,se.height);else for(let ke=0;ke<6;ke++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ge,se.width,se.height,0,me,we,null)}else if(Ue){if(Te&&Ie)n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Ge,se.width,se.height);for(let ke=0;ke<6;ke++){He=D[ke].mipmaps;for(let wt=0;wt<He.length;wt++){let yn=He[wt];if(y.format!==Ms)if(me!==null)if(Te){if(Le)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,yn.width,yn.height,me,yn.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Ge,yn.width,yn.height,0,yn.data);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Te){if(Le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,yn.width,yn.height,me,we,yn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Ge,yn.width,yn.height,0,me,we,yn.data)}}}else{if(He=y.mipmaps,Te&&Ie){if(He.length>0)lt++;let ke=Pt(D[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Ge,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(ot){if(Te){if(Le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,D[ke].width,D[ke].height,me,we,D[ke].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ge,D[ke].width,D[ke].height,0,me,we,D[ke].data);for(let wt=0;wt<He.length;wt++){let $n=He[wt].image[ke].image;if(Te){if(Le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,$n.width,$n.height,me,we,$n.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Ge,$n.width,$n.height,0,me,we,$n.data)}}else{if(Te){if(Le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,me,we,D[ke])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ge,me,we,D[ke]);for(let wt=0;wt<He.length;wt++){let yn=He[wt];if(Te){if(Le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,me,we,yn.image[ke])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Ge,me,we,yn.image[ke])}}}if(E(y)&&y.mipmapsAutoUpdate===!0)T(e.TEXTURE_CUBE_MAP);if(Re.__version=re.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function Ye(A,y,W,pe,re,Re){let Ce=r.convert(W.format,W.colorSpace),j=r.convert(W.type),ce=P(W.internalFormat,Ce,j,W.normalized,W.colorSpace),Ue=i.get(y),ot=i.get(W);if(ot.__renderTarget=y,!Ue.__hasExternalTextures){let D=Math.max(1,y.width>>Re),se=Math.max(1,y.height>>Re);if(re===e.TEXTURE_3D||re===e.TEXTURE_2D_ARRAY)n.texImage3D(re,Re,ce,D,se,y.depth,0,Ce,j,null);else n.texImage2D(re,Re,ce,D,se,0,Ce,j,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),Yt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pe,re,ot.__webglTexture,0,ve(y));else if(re===e.TEXTURE_2D||re>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,pe,re,ot.__webglTexture,Re);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ze(A,y,W){if(e.bindRenderbuffer(e.RENDERBUFFER,A),y.depthBuffer){let pe=y.depthTexture,re=pe&&pe.isDepthTexture?pe.type:null,Re=_(y.stencilBuffer,re),Ce=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Yt(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(y),Re,y.width,y.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(y),Re,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,Re,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Ce,e.RENDERBUFFER,A)}else{let pe=y.textures;for(let re=0;re<pe.length;re++){let Re=pe[re],Ce=r.convert(Re.format,Re.colorSpace),j=r.convert(Re.type),ce=P(Re.internalFormat,Ce,j,Re.normalized,Re.colorSpace);if(Yt(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(y),ce,y.width,y.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(y),ce,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,ce,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ct(A,y,W){let pe=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(y.depthTexture);re.__renderTarget=y;let Re=pe?y.depthTexture.image[0]:y.depthTexture.image;if(!re.__webglTexture||Re.width!==y.width||Re.height!==y.height)Re.width=y.width,Re.height=y.height,y.depthTexture.needsUpdate=!0;if(pe)ue(y.depthTexture,0);else Ae(y.depthTexture,0);let Ce=re.__webglTexture,j=ve(y),ce=pe?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Ue=y.depthTexture.format===Ss?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===Cr)if(Yt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ue,ce,Ce,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,Ue,ce,Ce,0);else if(y.depthTexture.format===Ss)if(Yt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ue,ce,Ce,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,Ue,ce,Ce,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(A){let y=i.get(A),W=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let pe=A.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(pe){let re=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pe.removeEventListener("dispose",re)};pe.addEventListener("dispose",re),y.__depthDisposeCallback=re}y.__boundDepthTexture=pe}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let pe=0;pe<6;pe++)ct(y.__webglFramebuffer[pe],A,pe);else if(A.texture.mipmaps.length>0)ct(y.__webglFramebuffer[0],A,0);else ct(y.__webglFramebuffer,A,0);else if(W){y.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[pe]),y.__webglDepthbuffer[pe]===void 0)y.__webglDepthbuffer[pe]=e.createRenderbuffer(),Ze(y.__webglDepthbuffer[pe],A,!1);else{let re=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Re=y.__webglDepthbuffer[pe];e.bindRenderbuffer(e.RENDERBUFFER,Re),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Re)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Ze(y.__webglDepthbuffer,A,!1);else{let re=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Re=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Re),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Re)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function dt(A,y,W){let pe=i.get(A);if(y!==void 0)Ye(pe.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)et(A)}function F(A){let y=A.texture,W=i.get(A),pe=i.get(y);A.addEventListener("dispose",X),N(A);let re=A.textures,Re=A.isWebGLCubeRenderTarget===!0,Ce=re.length>1;if(!Ce){if(pe.__webglTexture===void 0)pe.__webglTexture=e.createTexture();pe.__version=y.version,a.memory.textures++}if(Re){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let ce=0;ce<y.mipmaps.length;ce++)W.__webglFramebuffer[j][ce]=e.createFramebuffer()}else W.__webglFramebuffer[j]=e.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)W.__webglFramebuffer[j]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(Ce)for(let j=0,ce=re.length;j<ce;j++){let Ue=i.get(re[j]);if(Ue.__webglTexture===void 0)Ue.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&Yt(A)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<re.length;j++){let ce=re[j];W.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let Ue=r.convert(ce.format,ce.colorSpace),ot=r.convert(ce.type),D=P(ce.internalFormat,Ue,ot,ce.normalized,ce.colorSpace,A.isXRRenderTarget===!0),se=ve(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,se,D,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,W.__webglColorRenderbuffer[j])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),Ze(W.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Re){n.bindTexture(e.TEXTURE_CUBE_MAP,pe.__webglTexture),rt(e.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let ce=0;ce<y.mipmaps.length;ce++)Ye(W.__webglFramebuffer[j][ce],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce);else Ye(W.__webglFramebuffer[j],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(E(y))T(e.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(Ce){for(let j=0,ce=re.length;j<ce;j++){let Ue=re[j],ot=i.get(Ue),D=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)D=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(D,ot.__webglTexture),rt(D,Ue),Ye(W.__webglFramebuffer,A,Ue,e.COLOR_ATTACHMENT0+j,D,0),E(Ue))T(D)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)j=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(j,pe.__webglTexture),rt(j,y),y.mipmaps.length>0)for(let ce=0;ce<y.mipmaps.length;ce++)Ye(W.__webglFramebuffer[ce],A,y,e.COLOR_ATTACHMENT0,j,ce);else Ye(W.__webglFramebuffer,A,y,e.COLOR_ATTACHMENT0,j,0);if(E(y))T(j);else if(y.mipmaps.length>0)e.texParameteri(j,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)et(A)}function fn(A){let y=A.textures;for(let W=0,pe=y.length;W<pe;W++){let re=y[W];if(E(re)&&re.mipmapsAutoUpdate===!0){let Re=C(A),Ce=i.get(re).__webglTexture;n.bindTexture(Re,Ce),T(Re),n.unbindTexture()}}}let Mt=[];function ln(A){if(A.samples>0){if(Yt(A)===!1){let{textures:y,width:W,height:pe}=A,re=e.COLOR_BUFFER_BIT,Re=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ce=i.get(A),j=y.length>1;if(j)for(let Ue=0;Ue<y.length;Ue++)n.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ue=0;Ue<y.length;Ue++){if(A.resolveDepthBuffer){if(A.depthBuffer)re|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)re|=e.STENCIL_BUFFER_BIT}if(j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ue]);let ot=i.get(y[Ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ot,0)}if(e.blitFramebuffer(0,0,W,pe,0,0,W,pe,re,e.NEAREST),l===!0){if(Mt.length=0,Mt.push(e.COLOR_ATTACHMENT0+Ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)Mt.push(Re);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Mt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let Ue=0;Ue<y.length;Ue++){n.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ue]);let ot=i.get(y[Ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,ot,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function ve(A){return Math.min(s.maxSamples,A.samples)}function Yt(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ft(A){let y=a.render.frame;if(d.get(A)!==y)d.set(A,y),A.update()}function at(A,y){let{colorSpace:W,format:pe,type:re}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return y;if(W!==md&&W!==Ir)if(Lt.getTransfer(W)===tn){if(pe!==Ms||re!==Pi)_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else gt("WebGLTextures: Unsupported texture color space:",W);return y}function Pt(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=ae,this.resetTextureUnits=ie,this.getTextureUnits=Pe,this.setTextureUnits=Fe,this.setTexture2D=Ae,this.setTexture2DArray=Me,this.setTexture3D=xe,this.setTextureCube=ue,this.rebindTextures=dt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=fn,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=Yt,this.dispose=K}function lS(e,t){function n(i,s=Ir){let r,a=Lt.getTransfer(s);if(i===Pi)return e.UNSIGNED_BYTE;if(i===Du)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Nu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===wm)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Tm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sm)return e.BYTE;if(i===bm)return e.SHORT;if(i===Go)return e.UNSIGNED_SHORT;if(i===Lu)return e.INT;if(i===Xs)return e.UNSIGNED_INT;if(i===$i)return e.FLOAT;if(i===An)return e.HALF_FLOAT;if(i===Am)return e.ALPHA;if(i===Em)return e.RGB;if(i===Ms)return e.RGBA;if(i===Cr)return e.DEPTH_COMPONENT;if(i===Ss)return e.DEPTH_STENCIL;if(i===Rm)return e.RED;if(i===Uu)return e.RED_INTEGER;if(i===Pr)return e.RG;if(i===Fu)return e.RG_INTEGER;if(i===Ou)return e.RGBA_INTEGER;if(i===Ec||i===Rc||i===Cc||i===Pc)if(a===tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bu||i===zu||i===ku||i===Gu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ku)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hu||i===Wu||i===Vu||i===Xu||i===qu||i===Ic||i===Yu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hu||i===Wu)return a===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vu)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xu)return r.COMPRESSED_R11_EAC;if(i===qu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ic)return r.COMPRESSED_RG11_EAC;if(i===Yu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zu||i===Ju||i===$u||i===Ku||i===Qu||i===ju||i===ed||i===td||i===nd||i===id||i===sd||i===rd||i===ad||i===od)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zu)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ju)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$u)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ku)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qu)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ju)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ed)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===td)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nd)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===id)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sd)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rd)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ad)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===od)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ld||i===cd||i===hd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ld)return a===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ud||i===dd||i===Lc||i===fd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ud)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Rr)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var cS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hS=`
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

}`;class Ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hc(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:cS,fragmentShader:hS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Jt(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends bs{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,d=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",S=new Ng,p={},g=t.getContextAttributes(),R=null,E=null,T=[],C=[],P=new _e,_=null,b=null,N=new jn;N.viewport=new on;let G=new jn;G.viewport=new on;let B=[N,G],X=new Jd,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let fe=T[ae];if(fe===void 0)fe=new Xo,T[ae]=fe;return fe.getTargetRaySpace()},this.getControllerGrip=function(ae){let fe=T[ae];if(fe===void 0)fe=new Xo,T[ae]=fe;return fe.getGripSpace()},this.getHand=function(ae){let fe=T[ae];if(fe===void 0)fe=new Xo,T[ae]=fe;return fe.getHandSpace()};function K(ae){let fe=C.indexOf(ae.inputSource);if(fe===-1)return;let Ae=T[fe];if(Ae!==void 0)Ae.update(ae.inputSource,ae.frame,l||r),Ae.dispatchEvent({type:ae.type,data:ae.inputSource})}function ee(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",H);for(let ae=0;ae<T.length;ae++){let fe=C[ae];if(fe===null)continue;C[ae]=null,T[ae].disconnect(fe)}z=null,k=null,S.reset();for(let ae in p)delete p[ae];if(e.setRenderTarget(R),u=null,f=null,d=null,i=null,E=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(P.width,P.height,!1),b!==null){let ae=b.camera;ae.fov=b.fov,ae.zoom=b.zoom,ae.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){if(s=ae,n.isPresenting===!0)_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){if(a=ae,n.isPresenting===!0)_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){if(d===null&&x)d=new XRWebGLBinding(i,t);return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0)await t.makeXRCompatible();if(_=e.getPixelRatio(),e.getSize(P),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Mn(u.framebufferWidth,u.framebufferHeight,{format:Ms,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae=null,Me=null,xe=null;if(g.depth)xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=g.stencil?Ss:Cr,Me=g.stencil?Rr:Xs;let ue={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ue),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Mn(f.textureWidth,f.textureHeight,{format:Ms,type:Pi,depthTexture:new Ys(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function H(ae){for(let fe=0;fe<ae.removed.length;fe++){let Ae=ae.removed[fe],Me=C.indexOf(Ae);if(Me>=0)C[Me]=null,T[Me].disconnect(Ae)}for(let fe=0;fe<ae.added.length;fe++){let Ae=ae.added[fe],Me=C.indexOf(Ae);if(Me===-1){for(let ue=0;ue<T.length;ue++)if(ue>=C.length){C.push(Ae),Me=ue;break}else if(C[ue]===null){C[ue]=Ae,Me=ue;break}if(Me===-1)break}let xe=T[Me];if(xe)xe.connect(Ae)}}function te(ae,fe){if(fe===null)ae.matrixWorld.copy(ae.matrix);else ae.matrixWorld.multiplyMatrices(fe.matrixWorld,ae.matrix);ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let{near:fe,far:Ae}=ae;if(S.texture!==null){if(S.depthNear>0)fe=S.depthNear;if(S.depthFar>0)Ae=S.depthFar}if(X.near=G.near=N.near=fe,X.far=G.far=N.far=Ae,z!==X.near||k!==X.far)i.updateRenderState({depthNear:X.near,depthFar:X.far}),z=X.near,k=X.far;X.layers.mask=ae.layers.mask|6,N.layers.mask=X.layers.mask&-5,G.layers.mask=X.layers.mask&-3;let Me=ae.parent,xe=X.cameras;te(X,Me);for(let ue=0;ue<xe.length;ue++)te(xe[ue],Me);if(X.projectionMatrix.copy(N.projectionMatrix),X.projectionMatrixInverse.copy(N.projectionMatrixInverse),b===null&&ae.isPerspectiveCamera)b={camera:ae,fov:ae.fov,zoom:ae.zoom};Z(ae,X,Me)};function Z(ae,fe,Ae){if(Ae===null)ae.matrix.copy(fe.matrixWorld);else ae.matrix.copy(Ae.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(fe.matrixWorld);if(ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(fe.projectionMatrix),ae.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ae.isPerspectiveCamera)ae.fov=yc*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1}this.getCamera=function(){return X},this.getFoveation=function(){if(f===null&&u===null)return;return o},this.setFoveation=function(ae){if(o=ae,f!==null)f.fixedFoveation=ae;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=ae},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(X)},this.getCameraTexture=function(ae){return p[ae]};let ie=null;function Pe(ae,fe){if(c=fe.getViewerPose(l||r),m=fe,c!==null){let Ae=c.views;if(u!==null)e.setRenderTargetFramebuffer(E,u.framebuffer),e.setRenderTarget(E);let Me=!1;if(Ae.length!==X.cameras.length)X.cameras.length=0,Me=!0;for(let le=0;le<Ae.length;le++){let oe=Ae[le],rt=null;if(u!==null)rt=u.getViewport(oe);else{let ge=d.getViewSubImage(f,oe);if(rt=ge.viewport,le===0)e.setRenderTargetTextures(E,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(E)}let Q=B[le];if(Q===void 0)Q=new jn,Q.layers.enable(le),Q.viewport=new on,B[le]=Q;if(Q.matrix.fromArray(oe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(oe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(rt.x,rt.y,rt.width,rt.height),le===0)X.matrix.copy(Q.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale);if(Me===!0)X.cameras.push(Q)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let le=d.getDepthInformation(Ae[0]);if(le&&le.isValid&&le.texture)S.init(le,i.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let le=0;le<Ae.length;le++){let oe=Ae[le].camera;if(oe){let rt=p[oe];if(!rt)rt=new Hc,p[oe]=rt;let Q=d.getCameraImage(oe);rt.sourceTexture=Q}}}}for(let Ae=0;Ae<T.length;Ae++){let Me=C[Ae],xe=T[Ae];if(Me!==null&&xe!==void 0)xe.update(Me,fe,l||r)}if(ie)ie(ae,fe);if(fe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:fe});m=null}let Fe=new xg;Fe.setAnimationLoop(Pe),this.setAnimationLoop=function(ae){ie=ae},this.dispose=function(){}}}var uS=new Ht,Fg=new bt;Fg.set(-1,0,0,0,1,0,0,0,1);function dS(e,t){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,Fd(e)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,R,E,T){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),f(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),d(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),u(p,g),g.isMeshPhysicalMaterial)m(p,g,T)}else if(g.isMeshMatcapMaterial)r(p,g),x(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),S(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(a(p,g),g.isLineDashedMaterial)o(p,g)}else if(g.isPointsMaterial)l(p,g,R,E);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Yn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Yn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let R=t.get(g),{envMap:E,envMapRotation:T}=R;if(E){if(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(uS.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Fg);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function a(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,R,E){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*R,p.scale.value=E*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function f(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function u(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function m(p,g,R){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,g){if(g.matcap)p.matcap.value=g.matcap}function S(p,g){let R=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fS(e,t,n,i){let s={},r={};function a(R,E){let T=E.program;i.uniformBlockBinding(R,T,s[R.id])}function o(R,E){let T=s[R.id];if(T===void 0)x(R),T=l(R),s[R.id]=T,R.addEventListener("dispose",p);let C=E.program;i.updateUBOMapping(R,C);let P=t.render.frame;if(r[R.id]!==P)c(R),r[R.id]=P}function l(R){let E=e.createBuffer(),{__size:T,usage:C}=R;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,T,C),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(R){let E=s[R.id],{uniforms:T,__cache:C}=R;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let P=0,_=T.length;P<_;P++){let b=T[P];if(Array.isArray(b))for(let N=0,G=b.length;N<G;N++)d(b[N],P,N,C);else d(b,P,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(R,E,T,C){if(u(R,E,T,C)===!0){let{__offset:P,value:_}=R;if(Array.isArray(_)){let b=0;for(let N=0;N<_.length;N++){let G=_[N],B=S(G,!0);f(G,R.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,R.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,P,R.__data)}}function f(R,E,T){if(typeof R==="number"||typeof R==="boolean")E[T]=R;else if(R.isMatrix3)E[T]=R.elements[0],E[T+1]=R.elements[1],E[T+2]=R.elements[2],E[T+3]=0,E[T+4]=R.elements[3],E[T+5]=R.elements[4],E[T+6]=R.elements[5],E[T+7]=0,E[T+8]=R.elements[6],E[T+9]=R.elements[7],E[T+10]=R.elements[8],E[T+11]=0;else if(ArrayBuffer.isView(R))E.set(R.subarray(0,E.length-T),T);else R.toArray(E,T)}function u(R,E,T,C){let P=R.value,_=E+"_"+T;if(Array.isArray(P)){if(C[_]===void 0)C[_]=[];let b=C[_],N=!1;for(let G=0;G<P.length;G++)if(m(P[G],b,G)===!0)N=!0;return N}return m(P,C,_)}function m(R,E,T){if(E[T]===void 0){if(typeof R==="number"||typeof R==="boolean")E[T]=R;else if(ArrayBuffer.isView(R))E[T]=R.slice();else E[T]=R.clone();return!0}else{let C=E[T];if(typeof R==="number"||typeof R==="boolean"){if(C!==R)return E[T]=R,!0}else if(ArrayBuffer.isView(R))return!0;else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function x(R){let E=R.uniforms,T=0,C=16;for(let _=0,b=E.length;_<b;_++){let N=Array.isArray(E[_])?E[_]:[E[_]];for(let G=0,B=N.length;G<B;G++){let X=N[G],z=Array.isArray(X.value)?X.value:[X.value],k=Array.isArray(E[_])||Array.isArray(X.value),K=T;for(let H=0,te=z.length;H<te;H++){let Z=z[H],ie=S(Z,k),Pe=T%C,Fe=Pe%ie.boundary,ae=Pe+Fe;if(T+=Fe,ae!==0&&C-ae<ie.storage)T+=C-ae;if(H===0)K=T;T+=ie.storage}let ee=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ee((T-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let P=T%C;if(P>0)T+=C-P;return R.__size=T,R.__cache={},this}function S(R,E){let T={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")T.boundary=4,T.storage=4;else if(R.isVector2)T.boundary=8,T.storage=8;else if(R.isVector3||R.isColor)T.boundary=16,T.storage=12;else if(R.isVector4)T.boundary=16,T.storage=16;else if(R.isMatrix3)T.boundary=16,T.storage=48;else if(R.isMatrix4)T.boundary=16,T.storage=64;else if(R.isTexture)_t("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(R))T.boundary=16,T.storage=R.byteLength;else _t("WebGLRenderer: Unsupported uniform value type.",R);if(E===!0)T.boundary=16,T.storage=Math.ceil(T.storage/16)*16;return T}function p(R){let E=R.target;E.removeEventListener("dispose",p),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let R in s)e.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:o,dispose:g}}var pS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function mS(){if(Qi===null)Qi=new Oc(pS,16,16,Pr,An),Qi.name="DFG_LUT",Qi.minFilter=Gn,Qi.magFilter=Gn,Qi.wrapS=Tc,Qi.wrapT=Tc,Qi.generateMipmaps=!1,Qi.needsUpdate=!0;return Qi}class sf{constructor(e={}){let{canvas:t=Um(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Pi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let x=u,S=new Set([Ou,Fu,Uu]),p=new Set([Pi,Xs,Go,Rr,Du,Nu]),g=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,C=null,P=[],_=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,G=!1,B=null,X=null,z=null,k=null;this._outputColorSpace=Ho;let K=0,ee=0,H=null,te=-1,Z=null,ie=new on,Pe=new on,Fe=null,ae=new Ke(0),fe=0,{width:Ae,height:Me}=t,xe=1,ue=null,qe=null,le=new on(0,0,Ae,Me),oe=new on(0,0,Ae,Me),rt=!1,Q=new wr,ge=new Bc,I=!1,de=!1,be=new Ht,Ye=new U,Ze=new on,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function dt(){return H===null?xe:1}let F=n;function fn(M,O){return t.getContext(M,O)}let Mt,ln,ve,Yt,ft,at,Pt,A,y,W,pe,re,Re,Ce,j,ce,Ue,ot,D,se,me,we,Ge;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${zp}`);if(t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",He,!1),F===null){if(F=fn("webgl2",M),F===null)if(fn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(M){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),gt("WebGLRenderer: "+M.message),M}function Te(){if(Mt=new Ay(F),Mt.init(),me=new lS(F,Mt),ln=new my(F,Mt,e,me),ve=new aS(F,Mt),ln.reversedDepthBuffer&&f)ve.buffers.depth.setReversed(!0);X=F.createFramebuffer(),z=F.createFramebuffer(),k=F.createFramebuffer(),Yt=new Cy(F),ft=new qM,at=new oS(F,Mt,ve,ft,ln,me,Yt),Pt=new Ty(N),A=new R_(F),we=new fy(F,A),y=new Ey(F,A,Yt,we),W=new Iy(F,y,A,we,Yt),ot=new Py(F,ln,at),j=new gy(ft),pe=new XM(N,Pt,Mt,ln,we,j),re=new dS(N,ft),Re=new ZM,Ce=new eS(Mt),Ue=new dy(N,Pt,ve,W,m,o),ce=new rS(N,W,ln),Ge=new fS(F,Yt,ln,ve),D=new py(F,Mt,Yt),se=new Ry(F,Mt,Yt),Yt.programs=pe.programs,N.capabilities=ln,N.extensions=Mt,N.properties=ft,N.renderLists=Re,N.shadowMap=ce,N.state=ve,N.info=Yt}if(x!==Pi)b=new Dy(x,t.width,t.height,a,i,s);let Ie=new Ug(N,F);this.xr=Ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=Mt.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=Mt.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(M){if(M===void 0||M===xe)return;xe=M,this.setSize(Ae,Me,!1)},this.getSize=function(M){return M.set(Ae,Me)},this.setSize=function(M,O,J=!0){if(Ie.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ae=M,Me=O,t.width=Math.floor(M*xe),t.height=Math.floor(O*xe),J===!0)t.style.width=M+"px",t.style.height=O+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(Ae*xe,Me*xe).floor()},this.setDrawingBufferSize=function(M,O,J){if(Ae=M,Me=O,xe=J,t.width=Math.floor(M*J),t.height=Math.floor(O*J),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,M,O)},this.setEffects=function(M){if(x===Pi){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(le)},this.setViewport=function(M,O,J,V){if(M.isVector4)le.set(M.x,M.y,M.z,M.w);else le.set(M,O,J,V);ve.viewport(ie.copy(le).multiplyScalar(dt()).round())},this.getScissor=function(M){return M.copy(oe)},this.setScissor=function(M,O,J,V){if(M.isVector4)oe.set(M.x,M.y,M.z,M.w);else oe.set(M,O,J,V);ve.scissor(Pe.copy(oe).multiplyScalar(dt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(M){ve.setScissorTest(rt=M)},this.setOpaqueSort=function(M){ue=M},this.setTransparentSort=function(M){qe=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,J=!0){let V=0;if(M){let Y=!1;if(H!==null){let Oe=H.texture.format;Y=S.has(Oe)}if(Y){let Oe=H.texture.type,Je=p.has(Oe),Be=Ue.getClearColor(),Ve=Ue.getClearAlpha(),{r:ht,g:pt,b:It}=Be;if(Je)g[0]=ht,g[1]=pt,g[2]=It,g[3]=Ve,F.clearBufferuiv(F.COLOR,0,g);else R[0]=ht,R[1]=pt,R[2]=It,R[3]=Ve,F.clearBufferiv(F.COLOR,0,R)}else V|=F.COLOR_BUFFER_BIT}if(O)V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(V!==0)F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),b!==null)b.dispose();Ue.dispose(),Re.dispose(),Ce.dispose(),at.dispose(),ft.dispose(),Pt.dispose(),W.dispose(),y.dispose(),we.dispose(),Ge.dispose(),pe.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",qa),Ie.removeEventListener("sessionend",Kn),ui.stop()};function Le(M){M.preventDefault(),Sd("WebGLRenderer: Context Lost."),G=!0}function lt(){Sd("WebGLRenderer: Context Restored."),G=!1;let M=Yt.autoReset,O=ce.enabled,J=ce.autoUpdate,V=ce.needsUpdate,Y=ce.type;Te(),Yt.autoReset=M,ce.enabled=O,ce.autoUpdate=J,ce.needsUpdate=V,ce.type=Y}function He(M){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ke(M){let O=M.target;O.removeEventListener("dispose",ke),wt(O)}function wt(M){yn(M),ft.remove(M)}function yn(M){let O=ft.get(M).programs;if(O!==void 0){if(O.forEach(function(J){pe.releaseProgram(J)}),M.isShaderMaterial||M.isNodeMaterial)pe.releaseShaderCache(M)}}this.renderBufferDirect=function(M,O,J,V,Y,Oe){if(O===null)O=ct;let Je=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Be=ch(M,O,J,V,Y);ve.setMaterial(V,Je);let Ve=J.index,ht=1;if(V.wireframe===!0){if(Ve=y.getWireframeAttribute(J),Ve===void 0)return;ht=2}let pt=J.drawRange,It=J.attributes.position,tt=pt.start*ht,Tt=(pt.start+pt.count)*ht;if(Oe!==null)tt=Math.max(tt,Oe.start*ht),Tt=Math.min(Tt,(Oe.start+Oe.count)*ht);if(Ve!==null)tt=Math.max(tt,0),Tt=Math.min(Tt,Ve.count);else if(It!==void 0&&It!==null)tt=Math.max(tt,0),Tt=Math.min(Tt,It.count);let mn=Tt-tt;if(mn<0||mn===1/0)return;we.setup(Y,V,Be,J,Ve);let nn,$t=D;if(Ve!==null)nn=A.get(Ve),$t=se,$t.setIndex(nn);if(Y.isMesh)if(V.wireframe===!0)ve.setLineWidth(V.wireframeLinewidth*dt()),$t.setMode(F.LINES);else $t.setMode(F.TRIANGLES);else if(Y.isLine){let Xt=V.linewidth;if(Xt===void 0)Xt=1;if(ve.setLineWidth(Xt*dt()),Y.isLineSegments)$t.setMode(F.LINES);else if(Y.isLineLoop)$t.setMode(F.LINE_LOOP);else $t.setMode(F.LINE_STRIP)}else if(Y.isPoints)$t.setMode(F.POINTS);else if(Y.isSprite)$t.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(!Mt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Xt,_multiDrawCounts:$e,_multiDrawCount:Nn}=Y,qt=Ve?A.get(Ve).bytesPerElement:1,yi=ft.get(V).currentProgram.getUniforms();for(let En=0;En<Nn;En++)yi.setValue(F,"_gl_DrawID",En),$t.render(Xt[En]/qt,$e[En])}else $t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)$t.renderInstances(tt,mn,Y.count);else if(J.isInstancedBufferGeometry){let Xt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,$e=Math.min(J.instanceCount,Xt);$t.renderInstances(tt,mn,$e)}else $t.render(tt,mn)};function $n(M,O,J,V){if(B!==null&&M.isNodeMaterial)B.setObject(V,M);if(I===!0)j.setState(M,J,!1);if(M.transparent===!0&&M.side===Dn&&M.forceSinglePass===!1)M.side=Yn,M.needsUpdate=!0,Js(M,O,V),M.side=La,M.needsUpdate=!0,Js(M,O,V),M.side=Dn;else Js(M,O,V)}this.compile=function(M,O,J=null){if(J===null)J=M;if(B!==null)B.renderStart(M,O,J);if(C=Ce.get(J),C.init(O),_.push(C),J.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(O.layers)){if(C.pushLight(Y),Y.castShadow)C.pushShadow(Y)}}),M!==J)M.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(O.layers)){if(C.pushLight(Y),Y.castShadow)C.pushShadow(Y)}});if(C.setupLights(),B!==null)B.updateLights(C.state.lightsArray);if(de=this.localClippingEnabled,I=j.init(this.clippingPlanes,de),I===!0)j.setGlobalState(this.clippingPlanes,O);if(B!==null)ce.render(C.state.shadowsArray,J,O);let V=new Set;if(M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Oe=Y.material;if(Oe)if(Array.isArray(Oe))for(let Je=0;Je<Oe.length;Je++){let Be=Oe[Je];$n(Be,J,O,Y),V.add(Be)}else $n(Oe,J,O,Y),V.add(Oe)}),C=_.pop(),B!==null)B.renderEnd();return V},this.compileAsync=function(M,O,J=null){let V=this.compile(M,O,J);return new Promise((Y)=>{function Oe(){if(V.forEach(function(Je){let Ve=ft.get(Je).currentProgram;if(Ve===void 0||Ve.isReady())V.delete(Je)}),V.size===0){Y(M);return}setTimeout(Oe,10)}if(Mt.get("KHR_parallel_shader_compile")!==null)Oe();else setTimeout(Oe,10)})};let Di=null;function Xa(M){if(Di)Di(M)}function qa(){ui.stop()}function Kn(){ui.start()}let ui=new xg;if(ui.setAnimationLoop(Xa),typeof self<"u")ui.setContext(self);this.setAnimationLoop=function(M){Di=M,Ie.setAnimationLoop(M),M===null?ui.stop():ui.start()},Ie.addEventListener("sessionstart",qa),Ie.addEventListener("sessionend",Kn),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(B!==null)B.renderStart(M,O);let J=Ie.enabled===!0&&Ie.isPresenting===!0,V=b!==null&&(H===null||J)&&b.begin(N,H);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Ie.enabled===!0&&Ie.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Ie.cameraAutoUpdate===!0)Ie.updateCamera(O);O=Ie.getCamera()}if(M.isScene===!0)M.onBeforeRender(N,M,O,H);if(C=Ce.get(M,_.length),C.init(O),C.state.textureUnits=at.getTextureUnits(),_.push(C),be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)ge.setFromArrayCamera(O);else Q.setFromProjectionMatrix(be,Md,O.reversedDepth);if(de=this.localClippingEnabled,I=j.init(this.clippingPlanes,de),T=Re.get(M,P.length),T.init(),P.push(T),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let Je=N.xr.getDepthSensingMesh();if(Je!==null)Hr(Je,O,-1/0,N.sortObjects)}if(Hr(M,O,0,N.sortObjects),T.finish(),B!==null)B.updateLights(C.state.lightsArray);if(N.sortObjects===!0)T.sort(ue,qe);if(et=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,et)Ue.addToRenderList(T,M);if(this.info.autoReset===!0)this.info.reset();if(I===!0)j.beginShadows();let Y=C.state.shadowsArray;if(ce.render(Y,M,O),I===!0)j.endShadows();if((V&&b.hasRenderPass())===!1){let Je=T.opaque,Be=T.transmissive;if(C.setupLights(),O.isArrayCamera){let Ve=O.cameras;if(Be.length>0)for(let ht=0,pt=Ve.length;ht<pt;ht++){let It=Ve[ht];ul(Je,Be,M,It)}if(et)Ue.render(M);for(let ht=0,pt=Ve.length;ht<pt;ht++){let It=Ve[ht];hl(T,M,It,It.viewport)}}else{if(Be.length>0)ul(Je,Be,M,O);if(et)Ue.render(M);hl(T,M,O)}}if(H!==null&&ee===0)at.updateMultisampleRenderTarget(H),at.updateRenderTargetMipmap(H);if(V)b.end(N);if(M.isScene===!0)M.onAfterRender(N,M,O);if(we.resetDefaultState(),te=-1,Z=null,_.pop(),_.length>0){if(C=_[_.length-1],at.setTextureUnits(C.state.textureUnits),I===!0)j.setGlobalState(N.clippingPlanes,C.state.camera)}else C=null;if(P.pop(),P.length>0)T=P[P.length-1];else T=null;if(B!==null)B.renderEnd()};function Hr(M,O,J,V){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(O)}else if(M.isLight){if(C.pushLight(M),M.castShadow)C.pushShadow(M)}else if(M.isSprite){let Je=O.isArrayCamera?ge:Q;if(!M.frustumCulled||M.intersectsFrustum(Je)){if(V)Ze.setFromMatrixPosition(M.matrixWorld).applyMatrix4(be);let Be=W.update(M),Ve=M.material;if(Ve.visible)T.push(M,Be,Ve,J,Ze.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let Je=O.isArrayCamera?ge:Q;if(!M.frustumCulled||M.intersectsFrustum(Je)){let Be=W.update(M),Ve=M.material;if(V){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();Ze.copy(M.boundingSphere.center)}else{if(Be.boundingSphere===null)Be.computeBoundingSphere();Ze.copy(Be.boundingSphere.center)}Ze.applyMatrix4(M.matrixWorld).applyMatrix4(be)}if(Array.isArray(Ve)){let ht=Be.groups;for(let pt=0,It=ht.length;pt<It;pt++){let tt=ht[pt],Tt=Ve[tt.materialIndex];if(Tt&&Tt.visible)T.push(M,Be,Tt,J,Ze.z,tt,O)}}else if(Ve.visible)T.push(M,Be,Ve,J,Ze.z,null,O)}}}let Oe=M.children;for(let Je=0,Be=Oe.length;Je<Be;Je++)Hr(Oe[Je],O,J,V)}function hl(M,O,J,V){let{opaque:Y,transmissive:Oe,transparent:Je}=M;if(C.setupLightsView(J),I===!0)j.setGlobalState(N.clippingPlanes,J);if(V)ve.viewport(ie.copy(V));if(Y.length>0)Cs(Y,O,J);if(Oe.length>0)Cs(Oe,O,J);if(Je.length>0)Cs(Je,O,J);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ul(M,O,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[V.id]===void 0){let tt=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[V.id]=new Mn(1,1,{generateMipmaps:!0,type:tt?An:Pi,minFilter:Na,samples:Math.max(4,ln.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let Oe=C.state.transmissionRenderTarget[V.id],Je=V.viewport||ie;Oe.setSize(Je.z*N.transmissionResolutionScale,Je.w*N.transmissionResolutionScale);let Be=N.getRenderTarget(),Ve=N.getActiveCubeFace(),ht=N.getActiveMipmapLevel();if(N.setRenderTarget(Oe),N.getClearColor(ae),fe=N.getClearAlpha(),fe<1)N.setClearColor(16777215,0.5);if(N.clear(),et)Ue.render(J);let pt=N.toneMapping;N.toneMapping=Ji;let It=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(C.setupLightsView(V),I===!0)j.setGlobalState(N.clippingPlanes,V);if(Cs(M,J,V),at.updateMultisampleRenderTarget(Oe),at.updateRenderTargetMipmap(Oe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Tt=0,mn=O.length;Tt<mn;Tt++){let nn=O[Tt],{object:$t,geometry:Xt,material:$e,group:Nn}=nn;if($e.side===Dn&&$t.layers.test(V.layers)){let qt=$e.side;$e.side=Yn,$e.needsUpdate=!0,Ya($t,J,V,Xt,$e,Nn),$e.side=qt,$e.needsUpdate=!0,tt=!0}}if(tt===!0)at.updateMultisampleRenderTarget(Oe),at.updateRenderTargetMipmap(Oe)}if(N.setRenderTarget(Be,Ve,ht),N.setClearColor(ae,fe),It!==void 0)V.viewport=It;N.toneMapping=pt}function Cs(M,O,J){let V=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Oe=M.length;Y<Oe;Y++){let Je=M[Y],{object:Be,geometry:Ve,group:ht}=Je,pt=Je.material;if(pt.allowOverride===!0&&V!==null)pt=V;if(Be.layers.test(J.layers))Ya(Be,O,J,Ve,pt,ht)}}function Ya(M,O,J,V,Y,Oe){if(B!==null&&Y.isNodeMaterial)B.setObject(M,Y);if(M.onBeforeRender(N,O,J,V,Y,Oe),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(N,O,J,V,M,Oe),Y.transparent===!0&&Y.side===Dn&&Y.forceSinglePass===!1)Y.side=Yn,Y.needsUpdate=!0,N.renderBufferDirect(J,O,V,Y,M,Oe),Y.side=La,Y.needsUpdate=!0,N.renderBufferDirect(J,O,V,Y,M,Oe),Y.side=Dn;else N.renderBufferDirect(J,O,V,Y,M,Oe);M.onAfterRender(N,O,J,V,Y,Oe)}function dl(M){let O=0;for(let J of M)if(J.texture!==null)O++;return O}function Js(M,O,J){if(O.isScene!==!0)O=ct;let V=ft.get(M),Y=C.state.lights,Oe=C.state.shadowsArray,Je=Y.state.version,Be=pe.getParameters(M,Y.state,Oe,O,J,C.state.lightProbeGridArray),Ve=pe.getProgramCacheKey(Be),ht=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let pt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(V.envMap=Pt.get(M.envMap||V.environment,pt),V.envMapRotation=V.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,ht===void 0)M.addEventListener("dispose",ke),ht=new Map,V.programs=ht,V.programVariants=new Map;let It=ht.get(Ve);if(It!==void 0){if(V.currentProgram===It&&V.lightsStateVersion===Je)return pl(M,Be),It}else{if(Be.uniforms=pe.getUniforms(M),B!==null&&M.isNodeMaterial)B.build(M,J,Be);M.onBeforeCompile(Be,N),It=pe.acquireProgram(Be,Ve),ht.set(Ve,It),V.uniforms=Be.uniforms}let tt=V.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)tt.clippingPlanes=j.uniform;if(pl(M,Be),V.needsLights=$s(M),V.lightsStateVersion=Je,V.needsLights)tt.ambientLightColor.value=Y.state.ambient,tt.sunLights.value=Y.state.sun,tt.sunLightShadows.value=Y.state.sunShadow,tt.directionalLights.value=Y.state.directional,tt.directionalLightShadows.value=Y.state.directionalShadow,tt.spotLights.value=Y.state.spot,tt.spotLightShadows.value=Y.state.spotShadow,tt.rectAreaLights.value=Y.state.rectArea,tt.ltc_1.value=Y.state.rectAreaLTC1,tt.ltc_2.value=Y.state.rectAreaLTC2,tt.pointLights.value=Y.state.point,tt.pointLightShadows.value=Y.state.pointShadow,tt.hemisphereLights.value=Y.state.hemi,tt.sunShadowMatrix.value=Y.state.sunShadowMatrix,tt.sunShadowCascade.value=Y.state.sunShadowCascade,tt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,tt.spotLightMatrix.value=Y.state.spotLightMatrix,tt.spotLightMap.value=Y.state.spotLightMap,tt.pointShadowMatrix.value=Y.state.pointShadowMatrix;return V.numLightProbeGrids=dl(C.state.lightProbeGridArray),V.currentProgram=It,V.uniformsList=null,It}function Za(M,O,J,V,Y){let Oe=ft.get(M),Je=Oe.currentProgram.id+","+V+","+Y,Be=Oe.programVariants.get(Je);if(Be===void 0)Be=Js(M,O,J),Oe.programVariants.set(Je,Be);else Oe.currentProgram=Be,Oe.uniformsList=null,Oe.outputColorSpace=V,Oe.toneMapping=Y;return Be}function fl(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=sl.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function pl(M,O){let J=ft.get(M);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function ch(M,O,J,V,Y){if(O.isScene!==!0)O=ct;at.resetTextureUnits();let Oe=O.fog,Je=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Be=H===null?N.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Lt.workingColorSpace,Ve=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ht=Pt.get(V.envMap||Je,Ve),pt=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,It=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),tt=!!J.morphAttributes.position,Tt=!!J.morphAttributes.normal,mn=!!J.morphAttributes.color,nn=Ji;if(V.toneMapped){if(H===null||H.isXRRenderTarget===!0)nn=N.toneMapping}let $t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Xt=$t!==void 0?$t.length:0,$e=ft.get(V),Nn=C.state.lights;if(I===!0){if(de===!0||M!==Z){let an=M===Z&&V.id===te;j.setState(V,M,an)}}let qt=!1,yi=!1;if(V.version===$e.__version){if($e.needsLights&&$e.lightsStateVersion!==Nn.state.version)qt=!0;else if(Y.isBatchedMesh&&$e.batching===!1)qt=!0;else if(!Y.isBatchedMesh&&$e.batching===!0)qt=!0;else if(Y.isBatchedMesh&&$e.batchingColor===!0&&Y._colorsTexture===null)qt=!0;else if(Y.isBatchedMesh&&$e.batchingColor===!1&&Y._colorsTexture!==null)qt=!0;else if(Y.isInstancedMesh&&$e.instancing===!1)qt=!0;else if(!Y.isInstancedMesh&&$e.instancing===!0)qt=!0;else if(Y.isSkinnedMesh&&$e.skinning===!1)qt=!0;else if(!Y.isSkinnedMesh&&$e.skinning===!0)qt=!0;else if(Y.isInstancedMesh&&$e.instancingColor===!0&&Y.instanceColor===null)qt=!0;else if(Y.isInstancedMesh&&$e.instancingColor===!1&&Y.instanceColor!==null)qt=!0;else if(Y.isInstancedMesh&&$e.instancingMorph===!0&&Y.morphTexture===null)qt=!0;else if(Y.isInstancedMesh&&$e.instancingMorph===!1&&Y.morphTexture!==null)qt=!0;else if($e.envMap!==ht)qt=!0;else if(V.fog===!0&&$e.fog!==Oe)qt=!0;else if($e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==j.numPlanes||$e.numIntersection!==j.numIntersection))qt=!0;else if($e.vertexAlphas!==pt)qt=!0;else if($e.vertexTangents!==It)qt=!0;else if($e.morphTargets!==tt)qt=!0;else if($e.morphNormals!==Tt)qt=!0;else if($e.morphColors!==mn)qt=!0;else if($e.morphTargetsCount!==Xt)qt=!0;else if($e.numLightProbeGrids!==dl(C.state.lightProbeGridArray))qt=!0;else if($e.outputColorSpace!==Be||$e.toneMapping!==nn)yi=!0}else qt=!0,$e.__version=V.version;let En=$e.currentProgram;if(qt===!0||yi===!0){if(En=yi===!0?Za(V,O,Y,Be,nn):Js(V,O,Y),B&&V.isNodeMaterial)B.onUpdateProgram(V,En,$e)}let Ks=!1,Ni=!1,es=!1,Dt=En.getUniforms(),wn=$e.uniforms;if(ve.useProgram(En.program))Ks=!0,Ni=!0,es=!0;if(V.id!==te)te=V.id,Ni=!0;if(Ks||Z!==M){if(ve.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();Dt.setValue(F,"projectionMatrix",M.projectionMatrix),Dt.setValue(F,"viewMatrix",M.matrixWorldInverse);let _n=Dt.map.cameraPosition;if(_n!==void 0)_n.setValue(F,Ye.setFromMatrixPosition(M.matrixWorld));if(ln.logarithmicDepthBuffer)Dt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)Dt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0);if(Z!==M)Z=M,Ni=!0,es=!0}if($e.needsLights){if(Nn.state.sunShadowMap.length>0)Dt.setValue(F,"sunShadowMap",Nn.state.sunShadowMap,at);if(Nn.state.directionalShadowMap.length>0)Dt.setValue(F,"directionalShadowMap",Nn.state.directionalShadowMap,at);if(Nn.state.spotShadowMap.length>0)Dt.setValue(F,"spotShadowMap",Nn.state.spotShadowMap,at);if(Nn.state.pointShadowMap.length>0)Dt.setValue(F,"pointShadowMap",Nn.state.pointShadowMap,at)}if(Y.isSkinnedMesh){Dt.setOptional(F,Y,"bindMatrix"),Dt.setOptional(F,Y,"bindMatrixInverse");let an=Y.skeleton;if(an){if(an.boneTexture===null)an.computeBoneTexture();Dt.setValue(F,"boneTexture",an.boneTexture,at)}}if(Y.isBatchedMesh){if(Dt.setOptional(F,Y,"batchingTexture"),Dt.setValue(F,"batchingTexture",Y._matricesTexture,at),Dt.setOptional(F,Y,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",Y._indirectTexture,at),Dt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null)Dt.setValue(F,"batchingColorTexture",Y._colorsTexture,at)}let ni=J.morphAttributes;if(ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)ot.update(Y,J,En);if(Ni||$e.receiveShadow!==Y.receiveShadow)$e.receiveShadow=Y.receiveShadow,Dt.setValue(F,"receiveShadow",Y.receiveShadow);if((V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null)wn.envMapIntensity.value=O.environmentIntensity;if(wn.dfgLUT!==void 0)wn.dfgLUT.value=mS();if(Ni){if(Dt.setValue(F,"toneMappingExposure",N.toneMappingExposure),$e.needsLights)Ja(wn,es);if(Oe&&V.fog===!0)re.refreshFogUniforms(wn,Oe);if(re.refreshMaterialUniforms(wn,V,xe,Me,C.state.transmissionRenderTarget[M.id]),$e.needsLights&&$e.numLightProbeGrids>0){let an=E,_n=0;for(let Hn of C.state.lightProbeGridArray){if(Hn.texture===null)continue;an.textures[_n]=Hn.texture,an.min[_n]=Hn.boundingBox.min,an.max[_n]=Hn.boundingBox.max,an.resolution[_n]=Hn.resolution,an.intensity[_n]=Hn.intensity,_n++}for(let Hn in an)an[Hn].length=_n;wn.probesSH.value=an.textures,wn.probesMin.value=an.min,wn.probesMax.value=an.max,wn.probesResolution.value=an.resolution,wn.probesIntensity.value=an.intensity}sl.upload(F,fl($e),wn,at)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)sl.upload(F,fl($e),wn,at),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)Dt.setValue(F,"center",Y.center);if(Dt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),Dt.setValue(F,"normalMatrix",Y.normalMatrix),Dt.setValue(F,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let an=V.uniformsGroups;for(let _n=0,Hn=an.length;_n<Hn;_n++){let ts=an[_n];Ge.update(ts,En),Ge.bind(ts,En)}}return En}function Ja(M,O){M.ambientLightColor.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function $s(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(M,O,J){let V=ft.get(M);if(V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1)V.__useRenderToTexture=!1;ft.get(M.texture).__webglTexture=O,ft.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let J=ft.get(M);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,J=0){H=M,K=O,ee=J;let V=null,Y=!1,Oe=!1;if(M){let Be=ft.get(M);if(Be.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(F.FRAMEBUFFER,Be.__webglFramebuffer),ie.copy(M.viewport),Pe.copy(M.scissor),Fe=M.scissorTest,ve.viewport(ie),ve.scissor(Pe),ve.setScissorTest(Fe),te=-1;return}else if(Be.__webglFramebuffer===void 0)at.setupRenderTarget(M);else if(Be.__hasExternalTextures)at.rebindTextures(M,ft.get(M.texture).__webglTexture,ft.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let pt=M.depthTexture;if(Be.__boundDepthTexture!==pt){if(pt!==null&&ft.has(pt)&&(M.width!==pt.image.width||M.height!==pt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(M)}}let Ve=M.texture;if(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)Oe=!0;let ht=ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(ht[O]))V=ht[O][J];else V=ht[O];Y=!0}else if(M.samples>0&&at.useMultisampledRTT(M)===!1)V=ft.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(ht))V=ht[J];else V=ht;ie.copy(M.viewport),Pe.copy(M.scissor),Fe=M.scissorTest}else ie.copy(le).multiplyScalar(xe).round(),Pe.copy(oe).multiplyScalar(xe).round(),Fe=rt;if(J!==0)V=X;if(ve.bindFramebuffer(F.FRAMEBUFFER,V))ve.drawBuffers(M,V);if(ve.viewport(ie),ve.scissor(Pe),ve.setScissorTest(Fe),Y){let Be=ft.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Be.__webglTexture,J)}else if(Oe){let Be=O;for(let Ve=0;Ve<M.textures.length;Ve++){let ht=ft.get(M.textures[Ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ve,ht.__webglTexture,J,Be)}}else if(M!==null&&J!==0){let Be=ft.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Be.__webglTexture,J)}te=-1};function Wr(M){let O=ft.get(M);if(O.__readFormat!==M.format||O.__readType!==M.type)O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=ln.textureFormatReadable(M.format),O.__typeReadable=ln.textureTypeReadable(M.type);return O}if(this.readRenderTargetPixels=function(M,O,J,V,Y,Oe,Je,Be=0){if(!(M&&M.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Je!==void 0)Ve=Ve[Je];if(Array.isArray(Ve))Ve=Ve[0];if(Ve){let ht=ve.getBoundFramebuffer(F.READ_FRAMEBUFFER);ve.bindFramebuffer(F.READ_FRAMEBUFFER,Ve);try{let pt=M.textures[Be],{format:It,type:tt}=pt;if(M.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+Be);let Tt=Wr(pt);if(Tt.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=M.width-V&&(J>=0&&J<=M.height-Y))F.readPixels(O,J,V,Y,me.convert(It),me.convert(tt),Oe)}finally{ve.bindFramebuffer(F.READ_FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(M,O,J,V,Y,Oe,Je,Be=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Je!==void 0)Ve=Ve[Je];if(Array.isArray(Ve))Ve=Ve[0];if(Ve)if(O>=0&&O<=M.width-V&&(J>=0&&J<=M.height-Y)){let ht=ve.getBoundFramebuffer(F.READ_FRAMEBUFFER);ve.bindFramebuffer(F.READ_FRAMEBUFFER,Ve);let pt=M.textures[Be],{format:It,type:tt}=pt;if(M.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+Be);let Tt=Wr(pt);if(Tt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,mn),F.bufferData(F.PIXEL_PACK_BUFFER,Oe.byteLength,F.STREAM_READ),F.readPixels(O,J,V,Y,me.convert(It),me.convert(tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(F.READ_FRAMEBUFFER,ht);let nn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Om(F,nn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,mn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Oe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(mn),F.deleteSync(nn),Oe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,J=0){let V=Math.pow(2,-J),Y=Math.floor(M.image.width*V),Oe=Math.floor(M.image.height*V),Je=O!==null?O.x:0,Be=O!==null?O.y:0;at.setTexture2D(M,0),ve.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Je,Be,Y,Oe),ve.unbindTexture()},this.copyTextureToTexture=function(M,O,J=null,V=null,Y=0,Oe=0){let Je,Be,Ve,ht,pt,It,tt,Tt,mn,nn=M.isCompressedTexture?M.mipmaps[Oe]:M.image;if(J!==null)Je=J.max.x-J.min.x,Be=J.max.y-J.min.y,Ve=J.isBox3?J.max.z-J.min.z:1,ht=J.min.x,pt=J.min.y,It=J.isBox3?J.min.z:0;else{let Dt=Math.pow(2,-Y);if(Je=Math.floor(M.width*Dt),Be=Math.floor(M.height*Dt),M.isDataArrayTexture)Ve=nn.depth;else if(M.isData3DTexture)Ve=Math.floor(nn.depth*Dt);else Ve=1;ht=0,pt=0,It=0}if(V!==null)tt=V.x,Tt=V.y,mn=V.z;else tt=0,Tt=0,mn=0;let $t=me.convert(O.format),Xt=me.convert(O.type),$e;if(O.isData3DTexture)at.setTexture3D(O,0),$e=F.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)at.setTexture2DArray(O,0),$e=F.TEXTURE_2D_ARRAY;else at.setTexture2D(O,0),$e=F.TEXTURE_2D;ve.activeTexture(F.TEXTURE0),ve.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Nn=ve.getParameter(F.UNPACK_ROW_LENGTH),qt=ve.getParameter(F.UNPACK_IMAGE_HEIGHT),yi=ve.getParameter(F.UNPACK_SKIP_PIXELS),En=ve.getParameter(F.UNPACK_SKIP_ROWS),Ks=ve.getParameter(F.UNPACK_SKIP_IMAGES);ve.pixelStorei(F.UNPACK_ROW_LENGTH,nn.width),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nn.height),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,ht),ve.pixelStorei(F.UNPACK_SKIP_ROWS,pt),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,It);let Ni=M.isDataArrayTexture||M.isData3DTexture,es=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let Dt=ft.get(M),wn=ft.get(O),ni=ft.get(Dt.__renderTarget),an=ft.get(wn.__renderTarget);ve.bindFramebuffer(F.READ_FRAMEBUFFER,ni.__webglFramebuffer),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let _n=0;_n<Ve;_n++){if(Ni)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ft.get(M).__webglTexture,Y,It+_n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ft.get(O).__webglTexture,Oe,mn+_n);F.blitFramebuffer(ht,pt,ht+Je,pt+Be,tt,Tt,tt+Je,Tt+Be,F.DEPTH_BUFFER_BIT,F.NEAREST)}ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||ft.has(M)){let Dt=ft.get(M),wn=ft.get(O);ve.bindFramebuffer(F.READ_FRAMEBUFFER,z),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let ni=0;ni<Ve;ni++){if(Ni)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,Y,It+ni);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,Y);if(es)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wn.__webglTexture,Oe,mn+ni);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wn.__webglTexture,Oe);if(Y!==0)F.blitFramebuffer(ht,pt,ht+Je,pt+Be,tt,Tt,tt+Je,Tt+Be,F.COLOR_BUFFER_BIT,F.NEAREST);else if(es)F.copyTexSubImage3D($e,Oe,tt,Tt,mn+ni,ht,pt,Je,Be);else F.copyTexSubImage2D($e,Oe,tt,Tt,ht,pt,Je,Be)}ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(es)if(M.isDataTexture||M.isData3DTexture)F.texSubImage3D($e,Oe,tt,Tt,mn,Je,Be,Ve,$t,Xt,nn.data);else if(O.isCompressedArrayTexture)F.compressedTexSubImage3D($e,Oe,tt,Tt,mn,nn.width,nn.height,Ve,$t,nn.data);else F.texSubImage3D($e,Oe,tt,Tt,mn,Je,Be,Ve,$t,Xt,nn);else if(M.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,Oe,tt,Tt,Je,Be,$t,Xt,nn.data);else if(M.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,Oe,tt,Tt,nn.width,nn.height,$t,nn.data);else F.texSubImage2D(F.TEXTURE_2D,Oe,tt,Tt,Je,Be,$t,Xt,nn);if(ve.pixelStorei(F.UNPACK_ROW_LENGTH,Nn),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qt),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,yi),ve.pixelStorei(F.UNPACK_SKIP_ROWS,En),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,Ks),Oe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)F.generateMipmap($e);ve.unbindTexture()},this.initRenderTarget=function(M){if(ft.get(M).__webglFramebuffer===void 0)at.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)at.setTextureCube(M,0);else if(M.isData3DTexture)at.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)at.setTexture2DArray(M,0);else at.setTexture2D(M,0);ve.unbindTexture()},this.resetState=function(){K=0,ee=0,H=null,ve.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Md}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}}var Va={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var gS=new Zs(-1,1,1,-1,0,1);class Og extends Kt{constructor(){super();this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}var _S=new Og;class kr{constructor(e){this._mesh=new We(_S,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class rl extends xi{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof Bt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=Rs.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new kr(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class oh extends xi{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class rf extends xi{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class af{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new _e);this._width=n.width,this._height=n.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rl(Va),this.copyPass.material.blending=ys,this.timer=new jc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(oh!==void 0){if(r instanceof oh)n=!0;else if(r instanceof rf)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lh extends xi{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ke}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var Bg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Gr extends xi{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(s,r,{type:An,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new Mn(s,r,{type:An,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Mn(s,r,{type:An,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}let a=Bg;this.highPassUniforms=Rs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new _e(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Rs.clone(Va.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader,premultipliedAlpha:!0,blending:Ut,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ke,this._oldClearAlpha=1,this._basic=new Ft,this._fsQuad=new kr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new _e(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=Gr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=Gr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new Bt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new _e(0.5,0.5)},direction:{value:new _e(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Gr.BlurDirectionX=new _e(1,0);Gr.BlurDirectionY=new _e(0,1);var al={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class of extends xi{constructor(){super();this.isOutputPass=!0,this.uniforms=Rs.clone(al.uniforms),this.material=new jo({name:al.name,uniforms:this.uniforms,vertexShader:al.vertexShader,fragmentShader:al.fragmentShader}),this._fsQuad=new kr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Lt.getTransfer(this._outputColorSpace)===tn)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Do)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===No)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Uo)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===Fo)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Bo)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Ar)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Oo)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var ol=new U;function vi(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ol.copy(t),ol[i]=0,ol.normalize();let c=0.5*a/(a+o),d=1-ol.angleTo(e)/l;if(Math.sign(ol[n])===1)return d*c;else return o/(a+o)+c+c*(1-d)}class ll extends ti{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,x=new U,S=0.5/r;for(let p=0,g=0;p<d.length;p+=3,g+=2)switch(o.fromArray(d,p),l.copy(o),l.x-=Math.sign(l.x)*S,l.y-=Math.sign(l.y)*S,l.z-=Math.sign(l.z)*S,l.normalize(),d[p+0]=c.x*Math.sign(o.x)+l.x*s,d[p+1]=c.y*Math.sign(o.y)+l.y*s,d[p+2]=c.z*Math.sign(o.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),u[g+0]=vi(x,l,"z","y",s,n),u[g+1]=1-vi(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),u[g+0]=1-vi(x,l,"z","y",s,n),u[g+1]=1-vi(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),u[g+0]=1-vi(x,l,"x","z",s,e),u[g+1]=vi(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),u[g+0]=1-vi(x,l,"x","z",s,e),u[g+1]=1-vi(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),u[g+0]=1-vi(x,l,"x","y",s,e),u[g+1]=1-vi(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),u[g+0]=vi(x,l,"x","y",s,e),u[g+1]=1-vi(x,l,"y","x",s,t);break}}static fromJSON(e){return new ll(e.width,e.height,e.depth,e.segments,e.radius)}}var cl=Math.PI*2,zg=[["#7a5cff","#22d3ee","#ff5fc4"],["#2f7bff","#35f0ff","#8f6bff"],["#d445ff","#6a5cff","#37d6ff"],["#0fd6b0","#2f8bff","#7dffcf"],["#ffb02e","#ff6a3d","#ffe08a"],["#3d6bff","#ffc45a","#5ee7ff"],["#58d8ff","#9a8cff","#eaf8ff"]].map((e)=>e.map((t)=>new Ke(t))),kg=[{R:1,h:0,n:1,x:1,w:0.05,o:0.9,y:0},{R:0.82,h:0.62,n:2.6,x:0,w:0,o:1.1,y:0},{R:1.05,h:0.1,n:1,x:0.35,w:0.2,o:0.55,y:-0.12},{R:1.2,h:0.55,n:1.4,x:0.1,w:0.06,o:0.5,y:0},{R:1.15,h:0.05,n:1,x:0.08,w:0.05,o:0.8,y:-0.3},{R:1.45,h:0.3,n:1.2,x:0.2,w:0.08,o:0.5,y:0.05},{R:1.05,h:0.7,n:2,x:0,w:0.04,o:0.9,y:0.04}],xS=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`,Gg=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;uniform sampler2D tSky;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform float uP;
  float hash(float n){return fract(sin(n)*43758.5453);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float stars(vec2 p,float sc,float dens,float t){vec2 g=p*sc,i=floor(g),f=fract(g)-.5;float r=h2(i);if(r>dens)return 0.;vec2 o=vec2(h2(i+3.1),h2(i+7.7))-.5;float d=length(f-o*.7);
    float tw=.55+.45*sin(t*(.6+2.*h2(i+1.7))+r*400.);return smoothstep(.075,0.,d)*tw*(.35+.65*h2(i+5.));}
  void main(){vec2 uv=gl_FragCoord.xy/uV;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
    vec3 col=texture2D(tSky,uv).rgb;float up=smoothstep(.42,.62,uv.y);
    vec2 pc=vec2(a*.5,-.02);float R=.72,d=length(p-pc)-R;                       // the planet behind the phone
    float inside=smoothstep(.002,-.004,d);
    vec2 sp=p+vec2(uT*.0025,0.);
    float st=stars(sp,26.,.16,uT)+stars(sp*1.0+3.,44.,.14,uT)*.7+stars(p+vec2(uT*.006,uT*.001)+9.,15.,.1,uT)*1.3;
    col+=mix(vec3(.8,.88,1.),uC2,.25)*st*up*(1.-inside)*.9;
    col*=mix(1.,.3,inside*up);
    float sx=mix(-.32,.32,uP)*a*1.5;vec2 sun=pc+R*normalize(vec2(sx,1.));float sd=length(p-sun);   // sunrise that travels along the edge as you scroll
    float rim=exp(-abs(d)*(d>0.?16.:85.));float line=exp(-abs(d)*420.);
    float sg=exp(-sd*sd*26.);
    col+=mix(uC1,uC2,.5+.5*sin(p.x*7.+uT*.15))*rim*up*(.16+.3*sg);
    col+=mix(uC2,vec3(1.),.6)*line*up*(.12+.75*sg);
    col+=mix(uC3,vec3(1.),.35)*exp(-sd*sd*420.)*.4*up;
    for(int i=0;i<3;i++){float fi=float(i);float per=3.6+fi*2.1;float cyc=floor((uT+fi*1.9)/per);float ph=fract((uT+fi*1.9)/per);
      if(ph<.24){float q=ph/.24;vec2 s0=vec2((-.1+.8*hash(cyc*7.1+fi))*a,.72+.27*hash(cyc*3.7+fi));vec2 dir=normalize(vec2(1.,-.35-.35*hash(cyc*1.3+fi)));
        vec2 head=s0+dir*q*.62*a;vec2 rel=p-head;float along=dot(rel,-dir);float perp=length(rel+dir*along);
        col+=mix(vec3(.9,.95,1.),uC2,.3)*step(0.,along)*exp(-along*10.)*exp(-perp*perp*420000.)*sin(3.1416*q)*1.3*(1.-inside);}}
    if(uK.z<1.4){vec2 tp=vec2(uK.x*a,uK.y);float dr=length(p-tp);float w=exp(-pow((dr-uK.z*.6)*24.,2.))+.5*exp(-pow((dr-uK.z*.42)*30.,2.));col+=uC2*w*(1.-uK.z/1.4)*.4;}
    gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`,vS=`uniform vec2 uV;uniform float uT;uniform float uA;uniform float uE;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;${xS}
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
    gl_FragColor=vec4(col*uE,1.);}`;function Hg({renderer:e,bgCam:t,still:n}){let i=new Ke,s=new Ke,r=new Ke,a={uC1:{value:i},uC2:{value:s},uC3:{value:r}},o=new Mn(8,8,{type:An,minFilter:Gn,magFilter:Gn,depthBuffer:!1}),l={uV:{value:new _e(8,8)},uT:{value:0},uA:{value:0},uE:{value:1},...a},c=new qs;c.add(new We(new Jt(2,2),new Bt({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:vS})));let d={tSky:{value:o.texture},uP:{value:0},...a},f=null,u=[],m=null,x=[],S=-1,p=0,g=0,R=null,E=0,T=`attribute vec3 pA;attribute vec3 pB;attribute vec4 rnd;uniform float uF;uniform float uT;uniform float uD;uniform vec4 uRA;uniform vec4 uRB;uniform float uI;uniform float uO;uniform vec3 uFg;uniform float uFS;uniform float uK;uniform float uCy;
    uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec3 vC;varying float vA;
    vec3 rot(vec3 p,vec4 r){float c=cos(r.x),s=sin(r.x);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(r.y);s=sin(r.y);p.xy=mat2(c,-s,s,c)*p.xy;c=cos(r.z);s=sin(r.z);p.yz=mat2(c,-s,s,c)*p.yz;
      p.y+=r.w*(sin(p.x*.02/uK+uT*1.6)+sin(p.z*.026/uK-uT*1.2)+.6*sin((p.x+p.z)*.045/uK+uT*2.1))*13.*uK;return p;}
    void main(){float u=clamp((uF-rnd.x*.4)/.6,0.,1.);u=u*u*u*(u*(u*6.-15.)+10.);
      vec3 a=rot(pA,uRA),b=rot(pB,uRB);float m=sin(3.14159*u);
      vec3 p=mix(a,b,u);float an=rnd.y*6.283+u*4.;p+=vec3(cos(an),sin(an*1.3),sin(an))*m*(30.+70.*rnd.z)*uK;    // on the way, each one takes its own curved path
      p+=vec3(sin(uT*.7+rnd.y*40.),cos(uT*.6+rnd.z*40.),sin(uT*.5+rnd.w*40.))*2.6*uK;
      p*=uI;p.y+=uCy;
      vec4 w=modelMatrix*vec4(p,1.);vec3 d=w.xyz-uFg;float dl=length(d);w.xyz+=normalize(d+.001)*exp(-dl*dl/(5200.*uK*uK))*46.*uK*uFS;
      vec4 mv=viewMatrix*w;gl_Position=projectionMatrix*mv;
      float tw=.6+.4*sin(uT*(1.+3.*rnd.z)+rnd.w*50.);
      float sz=(2.6+5.2*rnd.w*rnd.w*rnd.w)*uK*uD*(1000./-mv.z)*(1.+m*.4);gl_PointSize=clamp(sz,2.,30.);
      vC=mix(mix(uC1,uC2,rnd.z),mix(uC3,vec3(1.),.5),step(.86,rnd.y));vC*=1.5+m*.8;
      vA=uO*tw*mix(1.,.4,smoothstep(20.*uK,90.*uK,w.z))*(.45+.55*rnd.w);}`,C="varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float g=max(0.,1.-r);g=g*g;gl_FragColor=vec4(vC*(g*1.3+smoothstep(.55,0.,r)*.9)*vA,g*vA);}",P=`attribute vec2 st;uniform float uT;uniform float uPh;uniform float uW;uniform float uR;uniform float uH;uniform float uN;uniform float uX;uniform float uWv;uniform float uCy;uniform float uG;varying vec2 vS;varying float vZ;
    vec3 path(float s){float th=(s-.5)*6.28318*uN*uG+uPh+uT;vec3 p=vec3(sin(th)*uR,(s-.5)*2.*uH+uWv*sin(th*3.+uT*1.7),cos(th)*uR*.85);
      float tx=uX*(.42+.16*sin(uPh*1.7)),tz=uX*(uPh-2.1)*.42;float c=cos(tx),q=sin(tx);p.yz=mat2(c,-q,q,c)*p.yz;c=cos(tz);q=sin(tz);p.xy=mat2(c,-q,q,c)*p.xy;p.y+=uCy;return p;}
    void main(){float s=st.x;vec4 a=modelViewMatrix*vec4(path(s),1.),b=modelViewMatrix*vec4(path(s+.004),1.);vec2 d=b.xy/-b.z-a.xy/-a.z;d/=max(length(d),1e-6);
      a.xy+=vec2(-d.y,d.x)*st.y*uW*(.3+.7*sin(3.14159*s));vS=st;vZ=a.z;gl_Position=projectionMatrix*a;}`,_=`uniform float uO;uniform float uT2;uniform float uPh;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vS;
    void main(){float e=abs(vS.y),s=vS.x;float ends=smoothstep(0.,.14,s)*smoothstep(1.,.86,s);
      float run=pow(fract(s*1.5-uT2*.3+uPh*.37),5.);float core=exp(-e*e*60.),soft=pow(max(0.,1.-e),3.);
      vec3 c=mix(uC1,uC2,.5+.5*sin(s*7.+uT2*.6+uPh*2.));c=mix(c,uC3,run*.5);
      vec3 col=c*soft*(.16+run*.5)+mix(c,vec3(1.),.55)*core*(.22+run*1.7);gl_FragColor=vec4(col*ends*uO,1.);}`,b=`uniform float uT;uniform float uO;uniform vec2 uB;uniform float uR;uniform float uK;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vP;
    void main(){vec2 q=abs(vP)-uB+uR;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uR;if(d<-6.*uK)discard;float a=atan(vP.y*.62,vP.x);
      float w=.5+.5*sin(a*2.-uT*1.5),v=.5+.5*sin(a*3.+uT*1.1+1.);float br=.4+.6*pow(.5+.5*sin(a-uT*1.9),2.);
      vec3 c=mix(mix(uC1,uC2,w),uC3,v*.6);float dd=max(d,0.)/uK;
      float g=exp(-dd*.42)*.9+exp(-dd*.085)*.3*(.7+.3*sin(a*5.+uT*2.));g*=smoothstep(66.,30.,dd);gl_FragColor=vec4(c*g*br*uO,1.);}`;function N(z,{PW:k,PH:K,k:ee,floorY:H}){let te=Math.random,Z=[],ie=(Me)=>{let xe=new Float32Array(z*3);for(let ue=0;ue<z;ue++){let qe=Me(ue,ue/z);xe[ue*3]=qe[0],xe[ue*3+1]=qe[1],xe[ue*3+2]=qe[2]}Z.push(new st(xe,3))},Pe=()=>(te()+te()+te()-1.5)/1.5;ie(()=>{let Me=k*(0.7+1.7*Math.pow(te(),0.8)),xe=(te()*3|0)*cl/3+Me/k*1.9+Pe()*0.55;return[Math.cos(xe)*Me,Pe()*26*ee*(2.4-Me/k),Math.sin(xe)*Me]}),ie((Me,xe)=>{let ue=Me%2,qe=(xe-0.5)*K*1.7,le=xe*cl*3+ue*Math.PI,oe=k*0.95;if(Me%9===0){let rt=te()*2-1;return[Math.cos(le)*oe*rt,qe,Math.sin(le)*oe*rt]}return[Math.cos(le)*oe+Pe()*7*ee,qe+Pe()*7*ee,Math.sin(le)*oe+Pe()*7*ee]}),ie((Me,xe)=>{let ue=1-2*xe,qe=Math.sqrt(1-ue*ue),le=Me*2.39996,oe=k*(Me%4?1.18:1.5);return[Math.cos(le)*qe*oe,ue*oe*1.25,Math.sin(le)*qe*oe]}),ie(()=>{let Me=k*1.25,xe=K*0.72,ue=k*1.1,qe=(rt)=>Math.round((te()*2-1)*3)/3*rt,le=(rt)=>(te()*2-1)*rt,oe=te()*3|0;return oe===0?[le(Me),qe(xe),te()<0.5?-ue:qe(ue)]:oe===1?[qe(Me),le(xe),-ue+(te()<0.7?0:te()*ue)]:[qe(Me),qe(xe),le(ue)]});let Fe=Math.ceil(Math.sqrt(z));ie((Me)=>[(Me%Fe/Fe-0.5)*k*4.4,H+26*ee,((Me/Fe|0)/Fe-0.62)*k*4.2]),ie((Me)=>{let xe=te()*cl,ue=k*(Me%3===0?1.32:Me%3===1?1.62:1.9)+Pe()*9*ee;return[Math.cos(xe)*ue,Pe()*5*ee,Math.sin(xe)*ue]});let ae=[];for(let Me=0;Me<6;Me++){let xe=Math.cos(Me*cl/6+Math.PI/6),ue=Math.sin(Me*cl/6+Math.PI/6),qe=(oe,rt)=>[xe*oe-ue*rt,ue*oe+xe*rt],le=(oe,rt,Q,ge)=>ae.push([qe(oe,rt),qe(Q,ge),Math.hypot(Q-oe,ge-rt)]);le(0.06,0,1,0),[[0.36,0.2],[0.58,0.24],[0.78,0.16]].forEach(([oe,rt])=>{le(oe,0,oe+rt*0.72,rt),le(oe,0,oe+rt*0.72,-rt)}),le(0.2,-0.115,0.2,0.115)}let fe=ae.reduce((Me,xe)=>Me+xe[2],0),Ae=k*1.1;return ie(()=>{let Me=te()*fe,xe=ae[0];for(xe of ae)if(Me-=xe[2],Me<=0)break;let ue=te();return[(xe[0][0]+(xe[1][0]-xe[0][0])*ue)*Ae+Pe()*2.4*ee,(xe[0][1]+(xe[1][1]-xe[0][1])*ue)*Ae+Pe()*3.4*ee*1,-95*ee+Pe()*10*ee]}),Z}function G(z){R=z;let{add:k,G:K,M:ee,root:H,phoneRoot:te,PW:Z,PH:ie,k:Pe,RAD:Fe,D:ae}=z;p=n?1800:5200,S=-1,x=N(p,z);let fe=K(new Kt),Ae=new Float32Array(p*4);for(let le=0;le<p*4;le++)Ae[le]=Math.random();fe.setAttribute("position",x[0]),fe.setAttribute("pA",x[0]),fe.setAttribute("pB",x[1]),fe.setAttribute("rnd",new st(Ae,4)),f=k(H,new Ii(fe,ee(new Bt({transparent:!0,depthWrite:!1,blending:Ut,vertexShader:T,fragmentShader:C,uniforms:{uF:{value:0},uT:{value:0},uD:{value:1},uRA:{value:[0,0,0,0]},uRB:{value:[0,0,0,0]},uI:{value:1},uO:{value:0},uFg:{value:new U},uFS:{value:0},uK:{value:Pe},uCy:{value:0},...a}})))),f.frustumCulled=!1,f.renderOrder=3;let Me=150,xe=K(new Kt),ue=new Float32Array((Me+1)*4),qe=[];for(let le=0;le<=Me;le++)if(ue.set([le/Me,-1,le/Me,1],le*4),le<Me)qe.push(le*2,le*2+1,le*2+2,le*2+1,le*2+3,le*2+2);xe.setAttribute("st",new st(ue,2)),xe.setAttribute("position",new st(new Float32Array((Me+1)*6),3)),xe.setIndex(qe),u=[0,1,2].map((le)=>{let oe=k(H,new We(xe,ee(new Bt({transparent:!0,depthWrite:!1,blending:Ut,side:Dn,vertexShader:P,fragmentShader:_,uniforms:{uT:{value:0},uT2:{value:0},uPh:{value:le*2.094},uW:{value:9*Pe},uR:{value:Z},uH:{value:0},uN:{value:1},uX:{value:0},uWv:{value:0},uCy:{value:0},uG:{value:1},uO:{value:0},...a}}))));return oe.frustumCulled=!1,oe.renderOrder=14,oe}),m=new We(K(new Jt(Z+150*Pe,ie+150*Pe)),ee(new Bt({transparent:!0,depthWrite:!1,blending:Ut,side:Dn,vertexShader:"varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:b,uniforms:{uT:{value:0},uO:{value:0},uB:{value:new _e(Z/2,ie/2)},uR:{value:Fe},uK:{value:Pe},...a}}))),m.renderOrder=2,te.add(m)}function B(z,k){o.setSize(Math.max(2,Math.round(z*0.36)),Math.max(2,Math.round(k*0.36))),l.uV.value.set(o.width,o.height)}function X({t:z,dt:k,stage:K,P:ee,vel:H,born:te,vis:Z,py:ie,glow:Pe,finger:Fe,fingerS:ae,lite:fe,dpr:Ae,bodyO:Me}){let xe=Math.min(5.9999,Math.max(0,K)),ue=Math.floor(xe),qe=xe-ue;if([i,s,r].forEach((ct,et)=>ct.copy(zg[ue][et]).lerp(zg[ue+1][et],qe)),g+=k*(1+Math.min(3,Math.abs(H)*9)),l.uT.value=z,l.uA.value=Pe,l.uE.value=1-0.42*Math.max(0,1-Math.abs(xe-4)),d.uP.value=ee,E++%(fe?4:2)===0){let ct=e.getRenderTarget();e.setRenderTarget(o),e.render(c,t),e.setRenderTarget(ct)}if(ue!==S)S=ue,f.geometry.setAttribute("pA",x[ue]),f.geometry.setAttribute("pB",x[ue+1]);f.geometry.setDrawRange(0,fe?Math.min(p,1800):p);let le=f.material.uniforms,oe=n?0:g,rt=(ct)=>[[oe*0.16,0.16,0.42,0],[oe*0.5,0,0,0],[oe*0.14,0.1,0.1,0],[Math.sin(oe*0.12)*0.25,0,0.12,0],[0,0,0,1],[oe*0.22,0.22,0.3,0],[0,oe*0.07,0,0]][ct];le.uRA.value=rt(ue),le.uRB.value=rt(ue+1),le.uF.value=qe,le.uT.value=n?0:z,le.uD.value=Ae,le.uI.value=te,le.uO.value=Z*(0.8+0.5*Math.max(0,xe-5)),le.uCy.value=-ie*Math.max(0,xe-5),le.uFg.value.copy(Fe),le.uFS.value=ae;let Q=kg[ue],ge=kg[ue+1],I=qe*qe*(3-2*qe),de=(ct)=>Q[ct]+(ge[ct]-Q[ct])*I,{PW:be,PH:Ye,k:Ze}=R;u.forEach((ct,et)=>{let dt=ct.material.uniforms;ct.visible=Z>0.01&&(!fe||et<2),dt.uT.value=oe*(0.5+et*0.06),dt.uT2.value=n?1:z,dt.uR.value=be*de("R")*(1+et*0.07)*Math.max(0.05,te),dt.uH.value=Ye*de("h"),dt.uN.value=de("n"),dt.uX.value=de("x"),dt.uWv.value=be*de("w"),dt.uG.value=0.72+0.1*et,dt.uCy.value=-ie+Ye*de("y"),dt.uW.value=10*Ze*(1+Math.min(0.8,Math.abs(H)*3)),dt.uO.value=de("o")*Z}),m.material.uniforms.uT.value=n?0:z,m.material.uniforms.uO.value=Me}return{build:G,resize:B,frame:X,bgExtra:d,c1:i,c2:s,c3:r}}(()=>{let e=window.P;if(!e)return;let{ease:t,lerp:n,seg:i,clamp:s,$:r,win:a,ptr:o,still:l}=e,c=Math.PI/180,d=(h)=>(h=s(h,0,1),h*h*h*(h*(h*6-15)+10)),f=(h,v=1.2)=>(h=s(h,0,1),1+(v+1)*(h-1)**3+v*(h-1)**2),u=r("gl"),m=null;try{m=new sf({canvas:u,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(h){m=null}let x=window.ICE_MODE==="coin",S=(h)=>h<0.8?0.025:h<0.92?0.62+(h-0.8)/0.12*0.28:0.9+(h-0.92)/0.08*0.1,p=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
    void main(){vec2 uv=(gl_FragCoord.xy-.5*uV)/uV.y;
      vec2 q=vec2(fbm(uv*2.+uT*.05),fbm(uv*2.+vec2(5.2,1.3)-uT*.04));float f=fbm(uv*2.4+q*2.2+uT*.03);
      vec3 col=mix(vec3(.018,.01,.004),vec3(.3,.17,.04),f*f*1.3);col+=vec3(1.,.68,.22)*pow(f,5.)*1.2;
      col+=vec3(1.,.72,.3)*exp(-dot(uv,uv)*7.)*(.14+uA*.22);
      float tr=uK.z;if(tr>0.&&tr<1.5){vec2 tp=(uK.xy*uV-.5*uV)/uV.y;col+=vec3(1.,.75,.35)*exp(-pow((length(uv-tp)-tr*.6)/.03,2.))*(1.-tr/1.5)*.3;}
      col*=1.-.5*smoothstep(.4,1.,length(uv));gl_FragColor=vec4(pow(col,vec3(2.2)),1.);}`;if(!m||!m.capabilities.isWebGL2){if(window.ICE_FALLBACK)location.replace(window.ICE_FALLBACK);else document.documentElement.classList.add("nogl");return}let g=e.smooth();e.band();let R=window.ICE_LOGOS??"logos/",E=window.ICE_BEAR??"",T=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],C=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","“Why did gold go up today?”","5m"]],P=(h)=>`${R}${h}.jpg`;r("bgrid").innerHTML=T.map(([h,v,w])=>`<a href="${w}" target="_blank" rel="noopener sponsored" aria-label="${h}"><img src="${P(v)}" alt="${h}" loading="lazy"></a>`).join("");let _=0.5,b=0.7,N=0.615,G=(h)=>h<_?h*N/_:h<b?N:N+(h-b)*(1-N)/(1-b),B=(h)=>h<=N?h*_/N:b+(h-N)*(1-b)/(1-N),X=[["Start",0],["Spin",B(0.045)],["Alerts",B(0.17)],["Inside",B(0.33)],["3D",_+0.015],["Brokers",B(0.665)],["Join",B(0.935)]],z=e.goldDays(),k=[{k:"instagram",name:"Instagram",bg:"linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)",fg:"#ffffff",color:"#e1306c",full:!1,svg:'<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',url:"https://www.instagram.com/nanayawasmahannan/"},{k:"facebook",name:"Facebook",bg:"#ffffff",fg:"#1877f2",color:"#1877f2",full:!0,svg:'<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',url:"https://www.facebook.com/profile.php?id=61595902044097"},{k:"youtube",name:"YouTube",bg:"#ff0000",fg:"#ffffff",color:"#ff3b3b",full:!1,svg:'<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor"/><path fill="#ff0000" d="M10 9.2v5.6l5-2.8z"/>',url:"https://www.youtube.com/@nanayawasmahannan"},{k:"whatsapp",name:"WhatsApp",bg:"#25d366",fg:"#ffffff",color:"#25d366",full:!1,svg:'<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',url:"https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P"},{k:"telegram",name:"Telegram",bg:"#ffffff",fg:"#26a5e4",color:"#26a5e4",full:!0,svg:'<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',url:"https://t.me/iceupdate100"}],K=(h)=>{let v=h.b.slice(-16);return Math.max(...v.map((w)=>w[1]))-Math.min(...v.map((w)=>w[2]))},ee=z.length?z.slice().sort((h,v)=>K(v)-K(h))[0]:null,H=0,te=6,Z=1,ie=null,Pe=0,Fe={},ae=(h)=>Fe[h]||(Fe[h]=r(h)),fe={};function Ae(h,v,w=16){if(v=Math.round(s(v,0,1)*400)/400,fe[h]===v)return;fe[h]=v;let L=ae(h);L.style.opacity=v,L.style.transform=v>=1?"none":`translateY(${(1-v)*w}px)`}let Me=(h,v)=>{if(v=Math.round(s(v,0,1)*400)/400,fe[h]===v)return;fe[h]=v,ae(h).style.opacity=v},xe=r("stage"),ue=r("view"),qe=r("chap"),le=ue.clientWidth||innerWidth,oe=ue.clientHeight||innerHeight,rt=Math.min(devicePixelRatio||1,2),Q=Math.min(rt,1.5),ge=!1,I=1,de=172,be=356,Ye=15,Ze=3.5,ct=30,et=-300,dt=140,F=116,fn=70,Mt=330,ln=190,ve=7.5,Yt=40,ft=()=>oe/(2*Math.tan(Yt/2*c));m.setPixelRatio(Q),m.setSize(le,oe,!1),m.toneMapping=Ar,m.toneMappingExposure=l?0.95:0.1;let at=new af(m,new Mn(le*Q,oe*Q,{type:An,samples:2}));at.setPixelRatio(Q),at.setSize(le,oe);let Pt=new jn(Yt,le/oe,5,20000);Pt.position.set(0,0,ft());let A=new qs,y=new qs,W=new Zs(-1,1,1,-1,0,1),pe={uV:{value:new _e(le*Q,oe*Q)},uT:{value:0},uA:{value:0},uK:{value:new U(0,0,9)}},re=x?null:Hg({renderer:m,bgCam:W,still:l});if(re)Object.assign(pe,re.bgExtra),re.resize(le*Q,oe*Q);y.add(new We(new Jt(2,2),new Bt({uniforms:pe,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:x?p:Gg})));let Re=new lh(A,Pt);Re.clear=!1,Re.clearDepth=!0;let Ce=new Gr(new _e(le,oe),0.55,0.5,0.92),j=Ce.setSize.bind(Ce);Ce.setSize=(h,v)=>j(Math.round(h*0.6),Math.round(v*0.6));let ce=new rl({uniforms:{tDiffuse:{value:null},uT:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`});at.addPass(new lh(y,W)),at.addPass(Re),at.addPass(Ce),at.addPass(new of),at.addPass(ce);let Ue=new Ga(m),ot=new qs;ot.add(new We(new Qo(100,48,24),new Bt({side:Yn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let D=(h,v,w,L,ne,he,De)=>{let Qe=new We(new Jt(h,v),new Ft({color:new Ke(he).multiplyScalar(De),side:Dn}));Qe.position.set(w,L,ne),Qe.lookAt(0,0,0),ot.add(Qe)};D(80,18,0,78,20,16777215,4),D(14,80,88,5,15,14085375,2.2),D(14,80,-88,5,25,15130879,1.6),D(60,30,10,25,-88,16777215,0.8),A.environment=Ue.fromScene(ot,0.02,0.1,1000).texture,A.add(new Qc(9476280,0.18));let se=new Kc(16777215,1.1);se.position.set(-300,600,800),A.add(se);let me=new zr(12101887,0.75,0,0),we=new zr(11070719,0.75,0,0);if(A.add(me,we),x){let h=new zr(16766362,0.55,0,0),v=new zr(16760944,0.3,0,0);h.position.set(-300,460,760),v.position.set(340,-120,520),A.add(h,v)}let Ge=Math.min(8,m.capabilities.getMaxAnisotropy()),Te=(h,v)=>{let w=document.createElement("canvas");return w.width=h,w.height=v,[w,w.getContext("2d")]},Ie=(h,v=!0,w=!0)=>{let L=new kc(h);if(v)L.colorSpace=Ho;if(L.anisotropy=Ge,!w)L.generateMipmaps=!1,L.minFilter=Gn;return L},Le="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",lt=(h,v)=>`${h} ${v}px ${Le}`,He=(h,v,w,L,ne,he)=>{h.beginPath(),h.roundRect(v,w,L,ne,he)};function ke(h,v,w,L,ne,he){h.save(),h.strokeStyle=ne,h.lineWidth=he,h.lineCap="round";for(let De=0;De<6;De++)h.save(),h.translate(v,w),h.rotate(De*Math.PI/3),h.beginPath(),h.moveTo(0,0),h.lineTo(0,-L),h.moveTo(-L*0.3,-L*0.72),h.lineTo(0,-L*0.48),h.lineTo(L*0.3,-L*0.72),h.stroke(),h.restore();h.restore()}let wt=(h,v,w,L,ne)=>{h.fillStyle=ne,h.beginPath(),h.moveTo(v-L*0.35,w-L*0.45),h.lineTo(v+L*0.5,w),h.lineTo(v-L*0.35,w+L*0.45),h.closePath(),h.fill()},yn=(h,v,w,L,ne)=>{h.fillStyle=ne,h.beginPath(),h.moveTo(v,w-L*0.55),h.lineTo(v+L*0.45,w),h.lineTo(v,w+L*0.55),h.lineTo(v-L*0.45,w),h.closePath(),h.fill()};function $n(h,v=256){let[w,L]=Te(v,v),ne=L.createRadialGradient(v/2,v/2,0,v/2,v/2,v/2);return h.forEach(([he,De])=>ne.addColorStop(he,De)),L.fillStyle=ne,L.fillRect(0,0,v,v),Ie(w,!1)}let Di=$n([[0,"rgba(255,255,255,1)"],[0.25,"rgba(255,255,255,.45)"],[0.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),Xa=$n([[0,"rgba(0,0,0,.9)"],[0.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function qa(h,v,w,L){let[ne,he]=Te(h,v);return he.shadowColor="#ffffff",he.shadowBlur=w*0.8,he.strokeStyle="#ffffff",he.lineWidth=3,He(he,w,w,h-w*2,v-w*2,L),he.stroke(),he.stroke(),Ie(ne,!1)}let Kn={cardFrame:qa(256,160,16,30),phoneFrame:qa(256,530,12,40),holoFrame:(()=>{let[h,v]=Te(256,512);return v.fillStyle="rgba(255,255,255,.08)",He(v,4,4,248,504,20),v.fill(),v.strokeStyle="#fff",v.lineWidth=3,v.stroke(),Ie(h,!1)})(),roundA:(()=>{let[h,v]=Te(256,154);return v.fillStyle="#000",v.fillRect(0,0,256,154),v.fillStyle="#fff",He(v,0,0,256,154,30),v.fill(),Ie(h,!1)})(),snowMask:(()=>{let[h,v]=Te(256,256);return v.fillStyle="#000",v.fillRect(0,0,256,256),ke(v,128,128,92,"#ffffff",15),Ie(h,!1)})(),bar:(()=>{let[h,v]=Te(256,8),w=v.createLinearGradient(0,0,256,0);return w.addColorStop(0,"#8f7dff"),w.addColorStop(1,"#5ee7ff"),v.fillStyle=w,v.fillRect(0,0,256,8),Ie(h)})()},ui=3.103030303030303;function Hr(h){let v=h.createLinearGradient(0,0,204.8,1083);v.addColorStop(0,"#141a33"),v.addColorStop(0.6,"#0a0d1a"),v.addColorStop(1,"#121a33"),h.fillStyle=v,h.fillRect(0,0,512,1083);let w=ui;h.fillStyle="#e9edff",h.textBaseline="middle",h.font=lt(600,10*w),h.fillText("9:41",20*w,17*w);for(let L=0;L<4;L++)He(h,(118+L*4)*w,(18-L*1.4)*w,2.6*w,(2+L*1.4)*w,0.6*w),h.fill();h.strokeStyle="rgba(233,237,255,.7)",h.lineWidth=0.8*w,He(h,138*w,13.5*w,15*w,7*w,2*w),h.stroke(),He(h,139.4*w,14.9*w,9.5*w,4.2*w,1.2*w),h.fill(),He(h,153.6*w,15.8*w,1.2*w,2.4*w,0.5*w),h.fill()}let[hl,ul]=Te(512,1083),Cs=Ie(hl);function Ya(){let h=ul,v=ui;Hr(h),h.textBaseline="top",h.fillStyle="rgba(233,237,255,.8)",h.font=lt(600,10*v),h.fillText("Ice Update",16*v,31*v),ke(h,512-18*v,36*v,5*v,"rgba(233,237,255,.8)",1.2*v),h.fillStyle="rgba(233,237,255,.66)",h.fillText("Gold · XAUUSD",16*v,47*v);let w=z[H];if(h.textBaseline="bottom",h.font=lt(600,8*v),h.fillStyle="rgba(233,237,255,.5)",w)h.fillText("Replay of real gold · "+e.dateOf(w.t),16*v,1083-9*v);Cs.needsUpdate=!0}let[dl,Js]=Te(512,1083),Za=Ie(dl);function fl(){let h=Js,v=ui;Hr(h),h.textBaseline="top",h.fillStyle="#e9edff",h.font=lt(800,20*v),h.fillText("Brokers",16*v,36*v),h.fillStyle="rgba(233,237,255,.66)",h.font=lt(600,10*v),h.fillText("8 trusted brokers",16*v,62*v),Za.needsUpdate=!0}let[pl,ch]=Te(512,133),Ja=Ie(pl,!0,!1),$s="—",Wr="",M="#3ee6a4",O=!0,J=0,[V,Y]=Te(512,512),Oe=Ie(V,!0,!0);function Je(){let h=Y;h.clearRect(0,0,512,512),h.textAlign="center",h.textBaseline="middle",h.shadowColor="rgba(255,190,100,.7)",h.shadowBlur=16,h.font="700 25px Inter, system-ui, sans-serif",h.fillStyle="rgba(255,236,200,.9)",h.fillText("GOLD · XAUUSD",256,168),h.font="800 88px Inter, system-ui, sans-serif",h.fillStyle="#fff8ea",h.fillText($s,256,246),h.font="700 30px Inter, system-ui, sans-serif",h.fillStyle=M,h.fillText(Wr,256,312);let v=z[H].b.slice(0,Math.max(2,te)),w=Math.min(...v.map((he)=>he[2])),L=Math.max(...v.map((he)=>he[1])),ne=v.length;h.shadowBlur=12,h.shadowColor=M,h.strokeStyle=M,h.lineWidth=4,h.lineJoin="round",h.beginPath(),v.forEach((he,De)=>{let Qe=166+De/Math.max(1,z[H].b.length-1)*180,ze=392-(he[3]-w)/Math.max(0.01,L-w)*46;De?h.lineTo(Qe,ze):h.moveTo(Qe,ze)}),h.stroke(),h.shadowBlur=0,Oe.needsUpdate=!0}function Be(){let h=ch,v=ui;if(h.clearRect(0,0,512,133),h.textBaseline="top",h.font=lt(800,22*v),h.fillStyle="#ffffff",h.fillText($s,16*v,2*v),h.font=lt(600,10*v),h.fillStyle=M,h.fillText(Wr,16*v,29*v),Ja.needsUpdate=!0,O=!1,x)Je()}let[Ve,ht]=Te(512,680),pt=Ie(Ve),It=[],tt=T.map(([h,v],w)=>{let L=new Image,ne=new Pn(L);return ne.colorSpace=Ho,ne.anisotropy=Ge,L.onload=()=>{ne.needsUpdate=!0;try{m.initTexture(ne)}catch(he){}Tt()},L.src=P(v),It[w]=L,ne});function Tt(){let h=ht;h.clearRect(0,0,512,680),It.forEach((he,De)=>{if(!he||!he.complete||!he.naturalWidth)return;let Qe=De%2*274.432,ze=Math.floor(De/2)*179.15306666666666;h.save(),He(h,Qe,ze,237.568,142.5408,26),h.clip(),h.drawImage(he,Qe,ze,237.568,142.5408),h.restore()}),pt.needsUpdate=!0}let[mn,nn]=Te(512,123),$t=Ie(mn,!0,!1),Xt={e:0,msg:"",dirty:!0};function $e(h=0){let v=nn,L=s(Xt.e,0,1.2),ne=n(53,148,L)*3.4133333333333336,he=n(15.5,30,Math.min(1,L))*3.4133333333333336;if(v.clearRect(0,0,512,123),He(v,256-ne/2,61.5-he/2,ne,he,he/2),v.fillStyle="#000",v.fill(),L>0.55){let De=s((L-0.55)/0.4,0,1);v.globalAlpha=De,v.textBaseline="middle";let Qe=256-ne/2+47.78666666666667;v.fillStyle="#f3c969",v.beginPath(),v.arc(Qe,61.5,(2.2+0.6*Math.sin(h*6))*3.4133333333333336,0,Math.PI*2),v.fill(),v.font=lt(700,29.013333333333335),v.fillText(Xt.msg.startsWith("Gold")?"LIVE":"ICE",Qe+20.48,62),v.fillStyle="#ffffff",v.font=lt(600,30.720000000000002),v.textAlign="right",v.fillText(Xt.msg,256+ne/2-40.96,62),v.textAlign="left",v.globalAlpha=1}$t.needsUpdate=!0,Xt.dirty=!1}let[Nn,qt]=Te(384,288),yi=Ie(Nn,!0,!1);function En(h){let v=z[H];if(!v)return;let w=qt,L=384,ne=288,he=v.b.slice(0,te),De=v.b.length,Qe=2.526315789473684,ze=1/0,ye=-1/0;v.b.forEach((rn)=>{ze=Math.min(ze,rn[2]),ye=Math.max(ye,rn[1])});let xt=(rn)=>6*Qe+(ye-rn)/(ye-ze)*(ne-12*Qe),it=L/De;w.clearRect(0,0,L,ne),w.strokeStyle="rgba(255,255,255,.07)",w.lineWidth=2;for(let rn=1;rn<4;rn++)w.beginPath(),w.moveTo(0,ne*rn/4),w.lineTo(L,ne*rn/4),w.stroke();he.forEach(([rn,zi,Zt,un],dn)=>{let pn=dn===he.length-1,jt=pn?h:1,Rn=it*dn+it/2,os=un>=rn?"#3ee6a4":"#ff6a86",ls=xt(Math.min(rn,un)),ai=xt(Math.max(rn,un)),Vn=xt(Zt),ki=xt(zi);w.globalAlpha=pn?0.4+0.6*jt:1,w.strokeStyle=w.fillStyle=os,w.lineWidth=2,w.beginPath(),w.moveTo(Rn,Vn),w.lineTo(Rn,Vn-(Vn-ki)*jt),w.stroke();let Fn=Math.max(3,ls-ai)*jt;w.fillRect(Rn-it*0.32,ls-Fn,it*0.64,Fn),w.globalAlpha=1});let Ot=he[he.length-1][3],Nt=v.b[0][0],sn=Ot-Nt;w.setLineDash([6,6]),w.strokeStyle="rgba(255,255,255,.3)",w.lineWidth=2,w.beginPath(),w.moveTo(0,xt(Ot)),w.lineTo(L,xt(Ot)),w.stroke(),w.setLineDash([]),yi.needsUpdate=!0;let hn=ie==null?Ot:ie;if($s="$"+(hn+(Ot-hn)*t(h)).toFixed(2),h>=1)ie=Ot;if(Wr=(sn>=0?"▲ +":"▼ ")+sn.toFixed(2)+" today",M=sn>=0?"#3ee6a4":"#ff6a86",O=!0,Xt.e>0.5&&Xt.msg.startsWith("Gold"))Xt.msg="Gold "+$s,Xt.dirty=!0}let Ks=3.4594594594594597,[Ni,es]=Te(512,173),Dt=Ie(Ni);function wn(){let h=es,v=Ks;h.clearRect(0,0,512,173),He(h,0,0,512,173,14*v),h.fillStyle="rgba(246,246,250,.96)",h.fill(),He(h,12*v,10*v,30*v,30*v,10*v),h.fillStyle="#6a4cff",h.fill(),wt(h,27*v,25*v,13*v,"#fff"),h.textBaseline="top",h.fillStyle="#17132a",h.font=lt(600,10.5*v),h.fillText("Lesson 12",52*v,9*v),h.fillStyle="#6a6480",h.font=lt(500,10*v),h.fillText("Support and resistance",52*v,22*v),He(h,52*v,37*v,84*v,4*v,2*v),h.fillStyle="#e4e1f2",h.fill(),Dt.needsUpdate=!0}let[ni,an]=Te(512,173),_n=Ie(ni,!0,!1),Hn="",ts=!1,lf=-1;function Vr(h=0){let v=an,w=Ks;if(v.clearRect(0,0,512,173),He(v,0,0,512,173,14*w),v.fillStyle="rgba(246,246,250,.96)",v.fill(),He(v,12*w,10*w,30*w,30*w,10*w),v.fillStyle="#17132a",v.fill(),ke(v,27*w,25*w,8*w,"#fff",1.8*w),v.textBaseline="top",v.fillStyle="#17132a",v.font=lt(600,10.5*w),v.fillText("Ask Ice",52*w,11*w),v.fillStyle="#6a6480",v.font=lt(500,10*w),ts){v.fillText("Ice is typing",52*w,25*w);let L=52*w+v.measureText("Ice is typing ").width;for(let ne=0;ne<3;ne++){let he=Math.max(0,Math.sin(h*7-ne*0.9));v.globalAlpha=0.4+0.6*he,v.beginPath(),v.arc(L+ne*7*w,31*w-he*2*w,1.7*w,0,Math.PI*2),v.fill()}v.globalAlpha=1}else{let L=Hn;while(L.length>1&&v.measureText(L).width>90*w)L=L.slice(0,-1);v.fillText(L,52*w,25*w)}_n.needsUpdate=!0}function cf([h,v,w,L,ne]){let[ze,ye]=Te(660,120);He(ye,2,2,656,116,36),ye.fillStyle="rgba(24,26,40,.95)",ye.fill(),ye.strokeStyle="rgba(255,255,255,.12)",ye.lineWidth=2,ye.stroke(),He(ye,24,28,64,64,20),ye.fillStyle=h,ye.fill();let xt=56,it=60;if(v==="play")wt(ye,xt,it,26,"#fff");else if(v==="diamond")yn(ye,xt,it,28,"#fff");else ke(ye,xt,it,16,"#fff",4.4);return ye.textBaseline="alphabetic",ye.fillStyle="#f1f2ff",ye.font=lt(600,24),ye.fillText(w,108,54),ye.fillStyle="#9aa0c2",ye.font=lt(500,22),ye.fillText(L,108,86),ye.fillStyle="#8a85a0",ye.font=lt(500,20),ye.textAlign="right",ye.fillText(ne,636,44),ye.textAlign="left",Ie(ze)}let ml=C.map(cf);function hf(){Ya(),fl(),wn(),Vr(),En(1),Be(),Tt(),$e(),C.forEach((h,v)=>{let w=cf(h);ml[v].image=w.image,ml[v].needsUpdate=!0,w.dispose()})}if(hf(),document.fonts&&document.fonts.ready)document.fonts.ready.then(hf);let Mi=(h)=>new Ke(6219775).multiplyScalar(h),gl=(h)=>new Ke(16761946).multiplyScalar(h),At={titanium:new Jn({color:9211802,metalness:1,roughness:0.3,envMapIntensity:1}),band:new Jn({color:1842466,metalness:0.1,roughness:0.6}),backGlass:new Jn({color:3882571,metalness:0,roughness:0.48,envMapIntensity:1.05}),bump:new Jn({color:3816777,metalness:0,roughness:0.14,envMapIntensity:1.15}),lensRing:new Jn({color:10790834,metalness:1,roughness:0.14,envMapIntensity:1.1}),lensGlass:new Ur({color:329224,metalness:0,roughness:0.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new Jn({color:131587,roughness:0.1,metalness:0,emissive:1120836,emissiveIntensity:0.5}),dark:new Jn({color:328967,roughness:0.4,metalness:0}),flash:new Ft({color:new Ke(16774108)}),logo:new Jn({color:13948896,metalness:1,roughness:0.1,envMapIntensity:1.3,alphaMap:Kn.snowMask,alphaTest:0.45}),scrA:new Ft({map:Cs}),scrB:new Ft({map:Za,transparent:!0,opacity:0,depthWrite:!1}),price:new Ft({map:Ja,transparent:!0,depthWrite:!1}),island:new Ft({map:$t,transparent:!0,depthWrite:!1}),mini:new Ft({map:pt,transparent:!0,opacity:0,depthWrite:!1}),chart:new Ft({map:yi,transparent:!0,depthWrite:!1}),lesson:new Ft({map:Dt,transparent:!0,depthWrite:!1}),ask:new Ft({map:_n,transparent:!0,depthWrite:!1}),bar:new Ft({map:Kn.bar,transparent:!0,depthWrite:!1}),glow:new Ft({color:new Ke(13221119),transparent:!0,opacity:0,blending:Ut,depthWrite:!1}),glass:new Jn({color:0,metalness:0,roughness:0.05,envMapIntensity:1.2,transparent:!0,blending:Ut,depthWrite:!1}),scan:new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new Jn({color:15317321,metalness:1,roughness:0.24,envMapIntensity:1.25}),sweep:new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uS:{value:-1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}"})},Wg=new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uT:{value:0},uO:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=${x?"mix(vec3(1.,.6,.2),vec3(1.,.86,.5),.5+.5*sin(a*2.+uT*.1))":"mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1))"};
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`}),hh={};[["up",6219775],["dn",16738984]].forEach(([h,v])=>{let w=new Ke(v);hh[h]={fill:new Ft({color:w.clone().multiplyScalar(0.9),transparent:!0,opacity:0.22,blending:Ut,depthWrite:!1}),edge:new Ba({color:w.clone().multiplyScalar(1.6),transparent:!0,opacity:0.9,blending:Ut,depthWrite:!1}),wick:new Ft({color:w.clone().multiplyScalar(1.3),transparent:!0,opacity:0.85,blending:Ut,depthWrite:!1})}});let _l={up:new Jn({color:3136668,emissive:3136668,emissiveIntensity:0.45,roughness:0.35,metalness:0.25}),dn:new Jn({color:15751039,emissive:15751039,emissiveIntensity:0.45,roughness:0.35,metalness:0.25})},ii=1600,nt={pos:new Float32Array(ii*3),vel:new Float32Array(ii*3),col:new Float32Array(ii*3),size:new Float32Array(ii),alpha:new Float32Array(ii),life:new Float32Array(ii),max:new Float32Array(ii),drag:new Float32Array(ii),grav:new Float32Array(ii),s0:new Float32Array(ii),kind:new Float32Array(ii),head:0,dirtyCol:!1},Qs=new Kt,Wn={v:new st(nt.vel,3),p:new st(nt.pos,3),c:new st(nt.col,3),s:new st(nt.size,1),a:new st(nt.alpha,1)};Object.values(Wn).forEach((h)=>h.setUsage(Lr)),nt.vel=Wn.v.array,nt.pos=Wn.p.array,nt.col=Wn.c.array,nt.size=Wn.s.array,nt.alpha=Wn.a.array,Qs.setAttribute("position",Wn.p),Qs.setAttribute("color",Wn.c),Qs.setAttribute("size",Wn.s),Qs.setAttribute("alpha",Wn.a),Qs.setAttribute("vel",Wn.v);let uh=`attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;uniform float uRef;uniform float uFY;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;if(uRef>.5){float hh=position.y-uFY;vA*=hh>0.?exp(-hh/240.)*.4:0.;}if(vA<.015){gl_PointSize=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(90.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,dh=`varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`,js=new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uD:{value:Q},uRes:{value:new _e(800,1600)},uSt:{value:0.055},uRef:{value:0},uFY:{value:0}},vertexShader:uh,fragmentShader:dh}),uf=new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uD:js.uniforms.uD,uRes:js.uniforms.uRes,uSt:js.uniforms.uSt,uRef:{value:1},uFY:{value:0}},vertexShader:uh,fragmentShader:dh}),$a=new Ii(Qs,js);$a.frustumCulled=!1,$a.renderOrder=50,$a.visible=!1,A.add($a);let ns=new Ii(Qs,uf);ns.frustumCulled=!1,ns.renderOrder=49,ns.matrixAutoUpdate=!1,ns.visible=!1,A.add(ns);let ei={gold:[1,0.78,0.35],cyan:[0.37,0.9,1],violet:[0.62,0.52,1],pink:[1,0.42,0.66],white:[1,1,1],green:[0.2,0.95,0.6],amber:[1,0.58,0.18],instagram:[1,0.3,0.55],facebook:[0.2,0.55,1],youtube:[1,0.25,0.25],whatsapp:[0.2,0.9,0.45],telegram:[0.25,0.7,1]};function Xr(h,v,w,L,ne,he,De,Qe,ze,ye=2,xt=0,it=1.5,Ot=0){if(x&&(ze===ei.cyan||ze===ei.violet||ze===ei.green||ze===ei.pink))ze=Math.random()<0.55?ei.gold:ei.amber;let Nt=nt.head;nt.head=(nt.head+1)%ii;let sn=Nt*3;nt.pos[sn]=h,nt.pos[sn+1]=v,nt.pos[sn+2]=w,nt.vel[sn]=L,nt.vel[sn+1]=ne,nt.vel[sn+2]=he,nt.col[sn]=ze[0]*it,nt.col[sn+1]=ze[1]*it,nt.col[sn+2]=ze[2]*it,nt.life[Nt]=0,nt.max[Nt]=De,nt.drag[Nt]=ye,nt.grav[Nt]=xt,nt.s0[Nt]=Qe,nt.size[Nt]=Qe,nt.alpha[Nt]=0,nt.kind[Nt]=Ot,nt.dirtyCol=!0}function si(h,v,w={}){if(l)return;let{speed:L=320,life:ne=[0.6,1.3],size:he=[2.5,6],pal:De=["gold","cyan","violet"],drag:Qe=2.4,grav:ze=160,hdr:ye=1.5}=w,xt=ge?Math.ceil(v*0.4):v;for(let it=0;it<xt;it++){let Ot=Math.random()*2-1,Nt=Math.random()*Math.PI*2,sn=Math.sqrt(1-Ot*Ot),hn=L*(0.35+Math.random()*0.65);Xr(h.x,h.y,h.z,sn*Math.cos(Nt)*hn,Ot*hn,sn*Math.sin(Nt)*hn,n(ne[0],ne[1],Math.random()),n(he[0],he[1],Math.random())*I,ei[De[Math.random()*De.length|0]],Qe,ze,ye)}}function Vg(h){let v=0;for(let w=0;w<ii;w++){if(nt.max[w]<=0)continue;v++,nt.life[w]+=h;let L=nt.life[w]/nt.max[w],ne=w*3;if(L>=1){nt.max[w]=0,nt.alpha[w]=0,nt.size[w]=0,nt.vel[ne]=nt.vel[ne+1]=nt.vel[ne+2]=0;continue}let he=Math.exp(-nt.drag[w]*h);if(nt.vel[ne]*=he,nt.vel[ne+1]=nt.vel[ne+1]*he-nt.grav[w]*h,nt.vel[ne+2]*=he,nt.pos[ne]+=nt.vel[ne]*h,nt.pos[ne+1]+=nt.vel[ne+1]*h,nt.pos[ne+2]+=nt.vel[ne+2]*h,nt.kind[w]===1)nt.alpha[w]=Math.min(1,L*5)*(0.45+0.45*L)*Math.min(1,(1-L)*7),nt.size[w]=nt.s0[w]*(1+L*0.5);else nt.alpha[w]=Math.min(1,L*12)*Math.pow(1-L,1.4),nt.size[w]=nt.s0[w]*(1-L*0.45)}if(v)Wn.v.needsUpdate=!0,Wn.p.needsUpdate=!0,Wn.s.needsUpdate=!0,Wn.a.needsUpdate=!0;if(nt.dirtyCol)Wn.c.needsUpdate=!0,nt.dirtyCol=!1;if($a.visible=v>0,ns.visible=v>0&&!ge,ns.visible)ns.matrix.copy(qr),ns.matrixWorldNeedsUpdate=!0,uf.uniforms.uFY.value=et}let fh={uT:{value:0},uW:{value:new on(-9,-9,-9,-9)},uC1:{value:re?re.c1:new Ke},uC2:{value:re?re.c2:new Ke}},xl=new We(new Jt(7000,7000),new Bt({transparent:!0,depthWrite:!1,uniforms:fh,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float uT;uniform vec4 uW;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vW;float fh(float n){return fract(sin(n*91.7)*4375.85);}void main(){float d=length(vW.xz);
      vec2 g=vW.xz/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));
      float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){wave+=exp(-pow((d-age*620.)/55.,2.))*(1.-age/2.4);}}
      vec2 li=floor(g+.5);float rz=pow(fract(vW.z/760.-uT*(.16+.2*fh(li.x))+fh(li.x+3.)),14.)*step(q.x,1.6)*step(.55,fh(li.x+8.));float rx=pow(fract(vW.x/760.+uT*(.14+.16*fh(li.y+5.))+fh(li.y)),14.)*step(q.y,1.6)*step(.7,fh(li.y+2.));float run=rz+rx;
      vec3 lc=${x?"vec3(1.,.68,.26)":"mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003))"};
      vec3 col=${x?"vec3(.007,.004,.002)+vec3(.1,.065,.025)*exp(-d*d/90000.)+lc*line*fl*(.045+wave*1.5)+lc*wave*fl*.12":"vec3(.005,.005,.012)+vec3(.05,.047,.09)*exp(-d*d/90000.)+lc*line*fl*(.2+wave*1.8+run*2.2)+lc*wave*fl*.1"};
      gl_FragColor=vec4(col,max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}`}));xl.rotation.x=-Math.PI/2,xl.renderOrder=1,A.add(xl);let qr=new Ht,df=new Ke(16777215),zt=new zn;A.add(zt);let ph=[],vl=[],ut=(h)=>(vl.push(h),h),kt=(h)=>(vl.push(h),h);function Ka(h,v,w,L){let ne=document.createElement("canvas");ne.width=h,ne.height=v;let he=ne.getContext("2d");w(he,h,v);let De=he.getImageData(0,0,h,v).data,Qe=he.createImageData(h,v),ze=Qe.data,ye=(xt,it)=>De[(Math.min(v-1,Math.max(0,it))*h+(xt+h)%h)*4]/255;for(let xt=0;xt<v;xt++)for(let it=0;it<h;it++){let Ot=(ye(it+1,xt)-ye(it-1,xt))*L,Nt=(ye(it,xt+1)-ye(it,xt-1))*L,sn=Math.hypot(Ot,Nt,1),hn=(xt*h+it)*4;ze[hn]=(-Ot/sn*0.5+0.5)*255,ze[hn+1]=(Nt/sn*0.5+0.5)*255,ze[hn+2]=(1/sn*0.5+0.5)*255,ze[hn+3]=255}return he.putImageData(Qe,0,0),Ie(ne,!1)}function ff(h,v,w,L,ne){h.save(),h.translate(v,v),h.fillStyle="#dcdcdc",h.font=`800 ${ne}px Arial, sans-serif`,h.textAlign="center",h.textBaseline="middle";for(let he=0;he<L.length;he++)h.save(),h.rotate(he/L.length*Math.PI*2),h.translate(0,-w),h.fillText(L[he],0,0),h.restore();h.restore()}function pf(h,v,w,L,ne){for(let he=0;he<L;he++){let De=he/L*Math.PI*2;h.fillStyle="#b4b4b4",h.beginPath(),h.arc(v+Math.cos(De)*w,v+Math.sin(De)*w,ne,0,7),h.fill()}}let mf=null,Xg=()=>mf||(mf={front:Ka(640,640,(h,v)=>{let w=v/2;h.fillStyle="#000",h.fillRect(0,0,v,v),h.save(),h.translate(w,w);for(let L=0;L<200;L++)h.rotate(Math.PI/100),h.fillStyle=L%2?"#161616":"#030303",h.fillRect(0,-1.3,w*0.7,2.6);h.restore(),h.filter="blur(1px)",h.strokeStyle="#a0a0a0",h.lineWidth=5,h.beginPath(),h.arc(w,w,w*0.71,0,7),h.stroke(),pf(h,w,w*0.955,90,4),ff(h,w,w*0.835,"ICE UPDATE • FREE TRADING LESSONS • REAL GOLD • ",33)},6),back:Ka(640,640,(h,v)=>{let w=v/2;h.fillStyle="#000",h.fillRect(0,0,v,v),h.save(),h.translate(w,w);for(let L=0;L<48;L++)h.rotate(Math.PI/24),h.fillStyle="#121212",h.beginPath(),h.moveTo(0,0),h.lineTo(w*0.7,-6),h.lineTo(w*0.7,6),h.fill();h.restore(),h.filter="blur(1.2px)",h.fillStyle="#e6e6e6",h.textAlign="center",h.textBaseline="middle",h.font="700 270px Georgia, serif",h.fillText("❄",w,w*0.96),h.strokeStyle="#a0a0a0",h.lineWidth=5,h.beginPath(),h.arc(w,w,w*0.71,0,7),h.stroke(),pf(h,w,w*0.955,90,4),ff(h,w,w*0.835,"LEARN • PRACTISE • GROW • ICE UPDATE • ",33)},6),edge:Ka(1024,8,(h,v,w)=>{for(let L=0;L<v;L++){let ne=128+127*Math.sin(L/v*Math.PI*2*150);h.fillStyle=`rgb(${ne},${ne},${ne})`,h.fillRect(L,0,1,w)}},3)}),gf=null,_f=()=>gf||(gf={face:Ka(256,256,(h,v)=>{h.fillStyle="#000",h.fillRect(0,0,v,v),h.filter="blur(1.5px)",h.fillStyle="#fff",h.beginPath(),h.arc(128,128,126,0,7),h.fill(),h.fillStyle="#1a1a1a",h.beginPath(),h.arc(128,128,110,0,7),h.fill(),h.strokeStyle="#707070",h.lineWidth=3,h.beginPath(),h.arc(128,128,101,0,7),h.stroke();for(let w=0;w<48;w++){let L=w/48*Math.PI*2;h.fillStyle="#888",h.beginPath(),h.arc(128+Math.cos(L)*93,128+Math.sin(L)*93,2.2,0,7),h.fill()}h.fillStyle="#f0f0f0",h.textAlign="center",h.textBaseline="middle",h.font="700 88px Georgia, serif",h.fillText("❄",128,112),h.font="800 34px Arial, sans-serif",h.fillText("ICE",128,178)},5),edge:Ka(512,8,(h,v,w)=>{for(let L=0;L<v;L++){let ne=128+127*Math.sin(L/v*Math.PI*2*90);h.fillStyle=`rgb(${ne},${ne},${ne})`,h.fillRect(L,0,1,w)}},3)}),cn=(h,v)=>(h.add(v),ph.push(v),v);function yl(h,v,w){let L=new za,ne=-h/2,he=-v/2;return L.moveTo(ne+w,he),L.lineTo(ne+h-w,he),L.absarc(ne+h-w,he+w,w,-Math.PI/2,0,!1),L.lineTo(ne+h,he+v-w),L.absarc(ne+h-w,he+v-w,w,0,Math.PI/2,!1),L.lineTo(ne+w,he+v),L.absarc(ne+w,he+v-w,w,Math.PI/2,Math.PI,!1),L.lineTo(ne,he+w),L.absarc(ne+w,he+w,w,Math.PI,Math.PI*1.5,!1),L}function qg(h,v,w){let L=new Ko(yl(h,v,w),14),ne=L.attributes.position,he=L.attributes.uv;for(let De=0;De<ne.count;De++)he.setXY(De,ne.getX(De)/h+0.5,ne.getY(De)/v+0.5);return he.needsUpdate=!0,L}let Sn,xn,di,Qa,Ps=[],Gt={},ja,Ml=[],Yr=null,er,tr,Si,Zr=[],mh=[],yS=[],nr=[],ir=null,Ui=null,Sl=[],ri=null,Jr=null,bi=null,is=null,$r=[],gh=[],bl=0,Kr=10,_h=140,xf=24,eo=[],to=!1,sr=null,Is=null,rr=null,vf=[],ar,no,Qr,io,jr,so,wl,Fi,or,ss,lr=20,yf=60,Mf=Array.from({length:yf},()=>({p:new U,v:new U,r:new U,w:new U,age:9,life:0,fy:0}));function Sf(){ph.forEach((Se)=>Se.parent&&Se.parent.remove(Se)),ph=[],vl.forEach((Se)=>Se.dispose&&Se.dispose()),vl=[],I=Math.min(le/390,oe/800,1.6),de=172*I,be=356*I,Ye=15*I,Ze=3.5*I,ct=30*I,ve=Ye/2,zt.position.y=oe*0.03,et=zt.position.y-be/2-80*I,qr.makeTranslation(0,et,0).multiply(new Ht().makeScale(1,-1,1)).multiply(new Ht().makeTranslation(0,-et,0)),xl.position.y=et,Sn=cn(zt,new zn),Sn.rotation.order="XZY",xn=new zn,Sn.add(xn);let h=4*I,v=ut(new Dr(yl(de,be,ct),{depth:Ye-2*h,bevelEnabled:!0,bevelThickness:h,bevelSize:Ze,bevelOffset:-Ze,bevelSegments:5,curveSegments:14}));v.translate(0,0,-(Ye-2*h)/2),Qa=new We(v,[At.backGlass,At.titanium]),xn.add(Qa);let w=ut(new ti(1.4*I,1.3*I,Ye*0.62)),L=ut(new ti(1.3*I,1.4*I,Ye*0.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([Se,vt])=>{let yt=new We(w,At.band);yt.position.set(Se*(de/2+0.05*I),vt*(be/2-46*I),0),xn.add(yt)}),[[-1,-1],[1,-1]].forEach(([Se,vt])=>{let yt=new We(L,At.band);yt.position.set(Se*(de/2-34*I),vt*(be/2+0.05*I),0),xn.add(yt)});let ne=(Se,vt,yt)=>{let Wt=new We(ut(new ll(2.4*I,Se*I,5.5*I,2,1*I)),At.titanium);Wt.position.set(vt,yt,0),xn.add(Wt)};ne(32,de/2+0.5*I,be*0.16),ne(22,-de/2-0.5*I,be*0.26),ne(22,-de/2-0.5*I,be*0.14),ne(12,-de/2-0.5*I,be*0.36);let he=new We(ut(new ll(14*I,1.2*I,4*I,2,0.5*I)),At.dark);he.position.set(0,-be/2+0.2*I,0),xn.add(he);let De=ut(new Li(0.9*I,0.9*I,1.2*I,10));for(let Se=0;Se<6;Se++){let vt=new We(De,At.dark);vt.position.set((18+Se*3.4)*I,-be/2+0.2*I,0),xn.add(vt);let yt=vt.clone();yt.position.x*=-1,xn.add(yt)}let Qe=de-2*Ze,ze=be-2*Ze,ye=ct-Ze,xt=ut(qg(Qe,ze,ye)),it=(Se)=>be/2-Ze-Se*I;Gt.A=new We(xt,At.scrA),Gt.A.position.z=ve+0.2*I,xn.add(Gt.A),Gt.B=new We(xt,At.scrB),Gt.B.position.z=ve+0.3*I,Gt.B.renderOrder=2,xn.add(Gt.B);let Ot=Qe*133/512;Gt.price=new We(ut(new Jt(Qe,Ot)),At.price),Gt.price.position.set(0,it(60)-Ot/2,ve+0.35*I),Gt.price.renderOrder=2,xn.add(Gt.price);let Nt=Qe*0.84*680/512;Gt.mini=new We(ut(new Jt(Qe*0.84,Nt)),At.mini),Gt.mini.position.set(0,it(84)-Nt/2,ve+0.4*I),Gt.mini.renderOrder=3,xn.add(Gt.mini),Gt.island=new We(ut(new Jt(150*I,36*I)),At.island),Gt.island.position.set(0,it(17),ve+0.45*I),Gt.island.renderOrder=4,xn.add(Gt.island),Gt.scan=new We(xt,At.scan),Gt.scan.position.z=ve+0.5*I,Gt.scan.renderOrder=5,xn.add(Gt.scan),Gt.glow=new We(xt,At.glow),Gt.glow.position.z=ve+0.55*I,Gt.glow.renderOrder=5,xn.add(Gt.glow),Gt.glass=new We(xt,At.glass),Gt.glass.position.z=ve+1.9*I,Gt.glass.renderOrder=12,xn.add(Gt.glass),Gt.sweep=new We(xt,At.sweep),Gt.sweep.position.z=ve+2*I,Gt.sweep.renderOrder=13,xn.add(Gt.sweep),Ps=[["chart",152,114,161,At.chart],["lesson",148,50,253.5,At.lesson],["ask",148,50,311.5,At.ask]].map(([Se,vt,yt,Wt,Vt],gn)=>{let q=vt*I,Ne=yt*I,Ee=new zn;Ee.position.set(0,it(Wt),ve+(0.8+gn*0.25)*I);let je=new We(ut(new Jt(q,Ne)),Vt);je.renderOrder=6+gn,Ee.add(je),Sn.add(Ee);let mt=null;if(gn)mt=new We(ut(new Jt(q*1.15,Ne*1.5)),kt(new Ft({map:Xa,transparent:!0,opacity:0,depthWrite:!1}))),mt.position.set(0,it(Wt)-4*I,ve+0.42*I),mt.renderOrder=3,Sn.add(mt);return{grp:Ee,mesh:je,w:q,h:Ne,shadow:mt,i:gn}});let sn=84*I,hn=ut(new Jt(sn,4*I));hn.translate(sn/2,0,0),ja=new We(hn,At.bar),ja.position.set(-74*I+52*I,25*I-39*I,0.3*I),ja.renderOrder=10,Ps[1].grp.add(ja);let dr=-Ye/2,rn=new zn;rn.position.set(de/2-47*I,be/2-47*I,dr),xn.add(rn);let zi=ut(new Dr(yl(70*I,70*I,22*I),{depth:1.2*I,bevelEnabled:!0,bevelThickness:1.4*I,bevelSize:1.4*I,bevelOffset:-1.4*I,bevelSegments:4,curveSegments:12}));zi.translate(0,0,-2.6*I),rn.add(new We(zi,At.bump));let Zt=-4*I,un=ut(new Li(10.5*I,10.5*I,2.4*I,40));un.rotateX(Math.PI/2);let dn=ut(new Ki(8.3*I,40)),pn=ut(new Ki(3.4*I,28)),jt=ut(new Ki(3*I,24)),Rn=ut(new Ki(1*I,12));[[12,12],[-14,12],[12,-14]].forEach(([Se,vt])=>{let yt=new We(un,At.lensRing);yt.position.set(Se*I,vt*I,Zt-1.2*I),rn.add(yt);let Wt=new We(dn,At.lensGlass);Wt.position.set(Se*I,vt*I,Zt-2.45*I),Wt.rotation.y=Math.PI,rn.add(Wt);let Vt=new We(pn,At.pupil);Vt.position.set(Se*I,vt*I,Zt-2.5*I),Vt.rotation.y=Math.PI,rn.add(Vt)});let os=new We(ut(new Ki(3.6*I,24)),At.flash);os.position.set(-14*I,-6*I,Zt-0.1*I),os.rotation.y=Math.PI,rn.add(os);let ls=new We(jt,At.dark);ls.position.set(-14*I,-18*I,Zt-0.1*I),ls.rotation.y=Math.PI,rn.add(ls);let ai=new We(Rn,At.dark);ai.position.set(-1*I,-1*I,Zt-0.1*I),ai.rotation.y=Math.PI,rn.add(ai);let Vn=new We(ut(new Jt(42*I,42*I)),At.logo);Vn.position.set(0,-14*I,dr-0.15*I),Vn.rotation.y=Math.PI,xn.add(Vn),di=cn(A,xn.clone(!0)),di.matrixAutoUpdate=!1,di.visible=!ge,jr=cn(A,new We(ut(new Jt(de*2.2,de*0.9)),kt(new Ft({map:Xa,transparent:!0,opacity:0.6,depthWrite:!1})))),jr.rotation.x=-Math.PI/2,jr.position.set(0,et+0.5,0),jr.renderOrder=3,so=cn(A,new We(ut(new Jt(de*3.4,de*1.4)),kt(new Ft({map:Di,color:new Ke(10463487).multiplyScalar(0.35),transparent:!0,opacity:0.8,blending:Ut,depthWrite:!1})))),so.rotation.x=-Math.PI/2,so.position.set(0,et+0.8,0),so.renderOrder=4;let ki=oe*1.5,Fn=de*1.9;wl=cn(A,new We(ut(new Yo(Fn,ki,48,1,!0)),kt(new Bt({transparent:!0,depthWrite:!1,blending:Ut,side:Dn,uniforms:{uO:{value:1},uH:{value:ki}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),wl.position.set(0,et+ki/2,-40*I),wl.renderOrder=8;let Cn=300,wi=new Float32Array(Cn*3),oa=new Float32Array(Cn);for(let Se=0;Se<Cn;Se++)wi[Se*3]=(Math.random()-0.5)*le*1.2,wi[Se*3+1]=et+Math.random()*oe*1.4,wi[Se*3+2]=(Math.random()-0.5)*900,oa[Se]=Math.random();let fr=ut(new Kt);fr.setAttribute("position",new st(wi,3)),fr.setAttribute("seed",new st(oa,1)),Fi=cn(A,new Ii(fr,kt(new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uT:{value:0},uF:{value:new U(0,0,0)},uFS:{value:0},uS:{value:1.6*Q},uFY:{value:et},uHt:{value:oe*1.4},uR:{value:Fn},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),Fi.frustumCulled=!1,Fi.renderOrder=9;let la=9,Gi=new Float32Array(la*3),Os=new Float32Array(la);for(let Se=0;Se<la;Se++)Gi[Se*3]=(Se%2?1:-1)*le*(0.25+Math.random()*0.35),Gi[Se*3+1]=(Math.random()-0.3)*oe*0.9,Gi[Se*3+2]=450+Math.random()*350,Os[Se]=Math.random();let cs=ut(new Kt);cs.setAttribute("position",new st(Gi,3)),cs.setAttribute("seed",new st(Os,1)),or=cn(A,new Ii(cs,kt(new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uT:{value:0},uS:{value:70*Q},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),or.frustumCulled=!1,or.renderOrder=40;let pr=Math.max(le,oe)*1.1;if(Qr=cn(zt,new We(ut(new Jt(pr,pr)),kt(new Ft({map:Di,color:new Ke(6969560).multiplyScalar(0.42),transparent:!0,opacity:0.8,blending:Ut,depthWrite:!1})))),Qr.position.z=-320*I,io=cn(zt,new We(ut(new Jt(de/0.906,be/0.955)),kt(new Ft({map:Kn.phoneFrame,color:Mi(1.3),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})))),io.position.z=30*I,Ml=[],Yr=null,er=tr=Si=null,ee){let Se=ee.b.slice(-16),vt=Se.length,yt=1/0,Wt=-1/0;Se.forEach((Bn)=>{yt=Math.min(yt,Bn[2]),Wt=Math.max(Wt,Bn[1])}),ln=190*I;let Vt=ln/(Wt-yt),gn=be-50*I,q=gn/vt,Ne=Math.min(15*I,q*0.7),Ee=8*I;er=new We(xt,kt(new Ft({map:Di,color:Mi(0.8),transparent:!0,opacity:0,blending:Ut,depthWrite:!1}))),er.position.z=ve+1*I,er.renderOrder=13,Sn.add(er),tr=new We(ut(new Jt(de-26*I,gn)),kt(new Ft({map:Kn.holoFrame,color:Mi(0.8),transparent:!0,opacity:0,blending:Ut,depthWrite:!1,side:Dn}))),tr.renderOrder=14,Sn.add(tr);let je=ut(new ti(1,1,1)),mt=ut(new Wc(je));Se.forEach(([Bn,Bs,da,fi],fo)=>{let po=fi>=Bn?hh.up:hh.dn,Ol=(Math.min(Bn,fi)-yt)*Vt,fa=Math.max(3*I,Math.abs(fi-Bn)*Vt),mo=Math.max(2,(Bs-da)*Vt),us=new zn;us.position.set(0,q*(fo+0.5)-gn/2,ve+1*I),us.scale.z=0.001,us.visible=!1;let zs=new We(je,po.fill);zs.scale.set(Ne,Ne,fa),zs.position.z=Ee+Ol+fa/2,zs.renderOrder=15;let gr=new qo(mt,po.edge);gr.scale.copy(zs.scale),gr.position.copy(zs.position),gr.renderOrder=16;let _r=new We(je,po.wick);_r.scale.set(1.6*I,1.6*I,mo),_r.position.z=Ee+((Bs+da)/2-yt)*Vt,_r.renderOrder=15,us.add(zs,gr,_r),Sn.add(us);let xr={grp:us,i:fo,top:Ee+(Bs-yt)*Vt,up:fi>=Bn,g:0,popped:!1};if(Ml.push(xr),Bs===Wt)Yr=xr});let Et=120,Qt=new Float32Array(Et*3),On=new Float32Array(Et);for(let Bn=0;Bn<Et;Bn++)Qt[Bn*3]=(Math.random()-0.5)*(Qe-20*I),Qt[Bn*3+1]=(Math.random()-0.5)*(be-60*I),On[Bn]=Math.random();let Ti=ut(new Kt);Ti.setAttribute("position",new st(Qt,3)),Ti.setAttribute("seed",new st(On,1)),Si=new Ii(Ti,kt(new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uT:{value:0},uH:{value:ln},uZ0:{value:ve+2*I},uOp:{value:0},uS:{value:2.6*I*Q},uC:{value:Mi(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),Si.frustumCulled=!1,Si.visible=!1,Si.renderOrder=17,Sn.add(Si),r("hiv").textContent="$"+Wt.toFixed(2),r("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${e.dateOf(ee.t)}.`}Mt=Math.min(330,le*0.86);let qh=Mt*120/660;mh=ml.map((Se,vt)=>{let yt=cn(zt,new We(ut(new Jt(Mt,qh)),kt(new Ft({map:Se,transparent:!0,opacity:0,depthWrite:!1}))));return yt.renderOrder=30+vt,yt.visible=!1,{m:yt,i:vt}}),F=116*I,fn=F*0.6,dt=Math.min(140*I,le*0.33),Zr=T.map(([Se,vt,yt],Wt)=>{let Vt=cn(zt,new zn);Vt.visible=!1,Vt.rotation.order="YXZ";let gn=new We(ut(new Jt(F/0.875,fn/0.8)),kt(new Ft({map:Kn.cardFrame,color:Mi(1.2),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})));gn.position.z=-0.6*I,Vt.add(gn);let q=new We(ut(new Jt(F,fn)),kt(new Ft({map:tt[Wt],alphaMap:Kn.roundA,transparent:!0})));return q.userData.url=yt,Vt.add(q),{grp:Vt,card:q,glow:gn,i:Wt,n:Se,u:yt}}),ar=cn(zt,new We(ut(new ka(dt*1.2,0.8*I,8,200)),kt(new Ft({color:Mi(1.3),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})))),ar.rotation.x=Math.PI/2,no=cn(zt,new We(ut(new Jt(dt*3.4,dt*3.4)),kt(new Ft({map:Di,color:Mi(0.3),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})))),no.rotation.x=-Math.PI/2,nr=[];for(let Se=0;Se<8;Se++){let vt=Se%3!==1,yt=(16+Se*7%20)*I,Wt=9*I,Vt=cn(zt,new zn);Vt.add(new We(ut(new ti(Wt,yt,Wt)),vt?_l.up:_l.dn),new We(ut(new ti(1.5*I,yt+14*I,1.5*I)),vt?_l.up:_l.dn)),nr.push({grp:Vt,i:Se,col:vt?ei.green:ei.pink,sp:0.7+Se%3*0.15,yo:(Se*37%60-30)*I,hist:[]})}let hs=8*lr,Hi=ut(new Kt);Ui={p:new st(new Float32Array(hs*3),3),c:new st(new Float32Array(hs*3),3),s:new st(new Float32Array(hs),1),a:new st(new Float32Array(hs),1)},Object.values(Ui).forEach((Se)=>Se.setUsage(Lr)),nr.forEach((Se)=>{for(let vt=0;vt<lr;vt++){let yt=(Se.i*lr+vt)*3;Ui.c.array[yt]=Se.col[0]*1.3,Ui.c.array[yt+1]=Se.col[1]*1.3,Ui.c.array[yt+2]=Se.col[2]*1.3}}),Hi.setAttribute("position",Ui.p),Hi.setAttribute("color",Ui.c),Hi.setAttribute("size",Ui.s),Hi.setAttribute("alpha",Ui.a),ir=cn(A,new Ii(Hi,kt(new Bt({transparent:!0,depthWrite:!1,blending:Ut,uniforms:{uD:{value:Q}},vertexShader:uh,fragmentShader:dh})))),ir.frustumCulled=!1,ir.renderOrder=45,Sl=[0,1,2].map(()=>{let Se=cn(zt,new We(ut(new ka(1,0.012,8,96)),kt(new Ft({color:Mi(2),transparent:!0,opacity:0,blending:Ut,depthWrite:!1}))));return Se.visible=!1,Se}),sr=cn(zt,new We(ut(new Jt(1,1)),kt(new Ft({map:Di,color:new Ke(1,0.96,1).multiplyScalar(1.2),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})))),sr.position.z=60*I,sr.renderOrder=60;let Ul=Math.min(le,oe)*1.9;Is=cn(zt,new We(ut(new Jt(Ul,Ul)),Wg)),Is.position.z=-140*I,Is.renderOrder=-2;let ca=ut(new Kt);ca.setAttribute("position",new st(new Float32Array(72),3)),ca.attributes.position.setUsage(Lr),rr=new qo(ca,kt(new Ba({color:Mi(1.6),transparent:!0,opacity:0,blending:Ut,depthWrite:!1}))),rr.frustumCulled=!1,rr.renderOrder=11,Sn.add(rr),vf=[0,1,2].map(()=>{let Se=new We(ut(new $o(de*0.47,de*0.5,72)),kt(new Ft({color:Mi(1.3),transparent:!0,opacity:0,blending:Ut,depthWrite:!1})));return Se.position.z=ve+1.5*I,Se.renderOrder=14,Se.visible=!1,Sn.add(Se),Se});let ha=_f(),Fl=kt(At.coin.clone()),mr=kt(At.coin.clone());if(Fl.normalMap=ha.edge,mr.normalMap=ha.face,mr.roughness=0.2,ss=cn(zt,new Oa(ut(new Li(1,1,0.16,48)),[Fl,mr,mr],yf)),ss.instanceMatrix.setUsage(Lr),ss.visible=!1,ss.frustumCulled=!1,x){if(xn.traverse((bn)=>bn.layers.set(1)),di)di.traverse((bn)=>bn.layers.set(1));let Se=Math.min(le*0.32,136*I),vt=Se*0.17;_h=Se,xf=vt,ri=cn(Sn,new zn);let yt=Xg(),Wt=kt(new Ur({color:14921029,metalness:1,roughness:0.26,envMapIntensity:0.95,clearcoat:0.15,clearcoatRoughness:0.35})),Vt=kt(Wt.clone());Vt.side=Dn,Vt.roughness=0.2;let gn=kt(Wt.clone());gn.normalMap=yt.front,gn.roughness=0.32;let q=kt(Wt.clone());q.normalMap=yt.back,q.roughness=0.32;let Ne=kt(Wt.clone());Ne.normalMap=yt.edge,Ne.roughness=0.22;let Ee=new We(ut(new Li(Se,Se,vt*0.7,180,1,!0)),Ne);Ee.rotation.x=Math.PI/2,ri.add(Ee);let je=ut(new Jo([[Se*0.85,0],[Se*0.872,vt*0.12],[Se*0.93,vt*0.165],[Se*0.985,vt*0.13],[Se,vt*0.05],[Se,0]].map(([bn,Qn])=>new _e(bn,Qn)),180)),mt=new We(je,Vt);mt.rotation.x=Math.PI/2,mt.position.z=vt*0.35,ri.add(mt);let Et=new We(je,Vt);Et.rotation.x=-Math.PI/2,Et.position.z=-vt*0.35,ri.add(Et);let Qt=ut(new Ki(Se*0.86,160)),On=new We(Qt,gn);On.position.z=vt*0.35,ri.add(On);let Ti=new We(Qt,q);Ti.position.z=-vt*0.35,Ti.rotation.y=Math.PI,ri.add(Ti);let Bn=new We(ut(new Jt(Se*1.3,Se*1.3)),kt(new Ft({map:Oe,transparent:!0,depthWrite:!1,toneMapped:!1})));Bn.position.z=vt*0.35+0.7*I,Bn.renderOrder=6,ri.add(Bn);let Bs=new We(ut(new Li(Se,Se,vt,32)),kt(new Ft({visible:!1})));Bs.rotation.x=Math.PI/2,ri.add(Bs),Qa=Bs,Jr=cn(A,ri.clone(!0)),Jr.matrixAutoUpdate=!1,Jr.visible=!ge;let da=z[0],fi=da.b.map((bn,Qn)=>({c:bn[3],t:da.t+Qn*300000})).filter((bn,Qn)=>Qn%4===0),fo=Math.min(...fi.map((bn)=>bn.c)),po=Math.max(...fi.map((bn)=>bn.c)),Ol=fi.length,fa=Math.min(le*0.9,620*I),mo=fa/Ol;Kr=mo*0.4;let us=Kr*0.56,zs=et-zt.position.y;bl=60*I,$r=[],fi.forEach((bn,Qn)=>{let ds=3+Math.round((bn.c-fo)/(po-fo||1)*14);for(let go=0;go<ds;go++)$r.push({i:Qn,j:go,x:-fa/2+mo*(Qn+0.5),y:zs+us*(go+0.5),top:go===ds-1,landed:!1,rot:Math.random()*6.28})}),$r.slice().sort((bn,Qn)=>bn.j-Qn.j||bn.i-Qn.i).forEach((bn,Qn,ds)=>bn.k=Qn/ds.length);let gr=_f(),_r=kt(Wt.clone()),xr=kt(Wt.clone());_r.normalMap=gr.edge,xr.normalMap=gr.face,xr.roughness=0.3,bi=cn(zt,new Oa(ut(new Li(Kr,Kr,us*0.92,40)),[_r,xr,xr],$r.length)),bi.instanceMatrix.setUsage(Lr),bi.frustumCulled=!1,bi.visible=!1,is=cn(A,new Oa(bi.geometry,bi.material,$r.length)),is.instanceMatrix=bi.instanceMatrix,is.matrixAutoUpdate=!1,is.frustumCulled=!1,is.visible=!1;let Yh=document.getElementById("stacks");if(gh=[],Yh)Yh.innerHTML="",gh=fi.map((bn,Qn)=>{let ds=document.createElement("div");return ds.className="tm",ds.textContent=new Date(bn.t).toISOString().slice(11,16),Yh.appendChild(ds),{el:ds,x:-fa/2+mo*(Qn+0.5)}});let $f=document.getElementById("src");if($f)$f.textContent=`Real gold price · ${e.dateOf(da.t)} · ${new Date(fi[0].t).toISOString().slice(11,16)}–${new Date(fi[Ol-1].t).toISOString().slice(11,16)} GMT`;Je()}let oi=46*I,uo=ut(new Dr(yl(oi,oi,oi*0.24),{depth:6*I,bevelEnabled:!0,bevelThickness:2*I,bevelSize:2*I,bevelSegments:4,curveSegments:10})),ua=ut(new Jt(oi,oi));if(uo.translate(0,0,-3*I),eo=k.map((Se,vt)=>{let yt=cn(zt,new zn);yt.visible=!1;let Wt=new We(uo,kt(new Ur({color:new Ke(Se.color).multiplyScalar(0.6),metalness:0.25,roughness:0.3,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.15}))),Vt=new We(ua,kt(new Ur({map:Yg(Se),roughness:0.2,metalness:0,clearcoat:1,clearcoatRoughness:0.03,transparent:!0,envMapIntensity:0.9})));Vt.position.z=5.3*I,Wt.userData.url=Vt.userData.url=Se.url,yt.add(Wt,Vt);let gn=cn(A,yt.clone(!0));return gn.matrixAutoUpdate=!1,gn.visible=!1,{k:Se.k,url:Se.url,grp:yt,side:Wt,face:Vt,mir:gn,a:0,t0:0,popped:!1}}),re)re.build({add:cn,G:ut,M:kt,root:zt,phoneRoot:Sn,PW:de,PH:be,k:I,RAD:ct,D:Ye,floorY:et-zt.position.y});Nf()}function Yg(h){let v=document.createElement("canvas");v.width=v.height=256;let w=v.getContext("2d"),L=Ie(v),ne=(De)=>{if(w.clearRect(0,0,256,256),w.save(),He(w,0,0,256,256,60),w.clip(),h.bg.indexOf("gradient")>=0){let ze=w.createLinearGradient(0,256,256,0);[["#feda75",0],["#fa7e1e",0.25],["#d62976",0.5],["#962fbf",0.75],["#4f5bd5",1]].forEach(([ye,xt])=>ze.addColorStop(xt,ye)),w.fillStyle=ze}else w.fillStyle=h.bg;w.fillRect(0,0,256,256);let Qe=w.createLinearGradient(0,0,0,256);if(Qe.addColorStop(0,"rgba(255,255,255,.2)"),Qe.addColorStop(0.45,"rgba(255,255,255,0)"),Qe.addColorStop(1,"rgba(0,0,0,.12)"),w.fillStyle=Qe,w.fillRect(0,0,256,256),De){let ze=h.full?22:58;w.drawImage(De,ze,ze,256-2*ze,256-2*ze)}w.restore(),L.needsUpdate=!0};ne(null);let he=new Image;return he.onload=()=>ne(he),he.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256" color="'+h.fg+'">'+h.svg+"</svg>"),L}let Zg=0,Tl=0,Ls=0,xh=0;function cr(h=0.55,v=3.1,w=null){if(l||!Sl.length)return;let L=Sl[Zg++%Sl.length];if(L.visible=!0,L.position.set(0,-Tl,30*I),w)L.material.color.copy(w);else L.material.color.copy(x?gl(2.1):Mi(2));gsap.fromTo(L.scale,{x:de*h,y:de*h,z:de*h},{x:de*v,y:de*v,z:de*v,duration:1.15,ease:"power2.out",overwrite:!0}),gsap.fromTo(L.material,{opacity:0.85},{opacity:0,duration:1.15,ease:"power2.out",overwrite:!0,onComplete:()=>L.visible=!1})}function ea(){let h=fh.uW.value;h.set(performance.now()/1000,h.x,h.y,h.z)}function vh(h=3){if(l||!sr)return;sr.position.y=-Tl,gsap.fromTo(sr.scale,{x:1,y:1},{x:de*h,y:de*h,duration:0.6,ease:"power2.out",overwrite:!0}),gsap.fromTo(sr.material,{opacity:0.7},{opacity:0,duration:0.75,ease:"power2.out",overwrite:!0})}let Al=()=>{if(!l)gsap.fromTo(At.sweep.uniforms.uS,{value:-0.25},{value:1.25,duration:0.9,ease:"power2.inOut",overwrite:!0})},St=new U,Ds=new U,Ns=new U;function Jg(h){Ls=Math.max(Ls,0.9),cr(),ea(),Al(),si(h,150,{speed:420,life:[0.55,1.3],size:[2.2,5.8],pal:["gold","cyan","violet","white"],drag:2.5,grav:90})}function $g(h){if(l)return;let v=ge?80:200,w=Math.max(le,oe);for(let L=0;L<v;L++){let ne=Math.random()*2-1,he=Math.random()*Math.PI*2,De=Math.sqrt(1-ne*ne),Qe=w*(0.55+Math.random()*0.35),ze=De*Math.cos(he),ye=ne,xt=De*Math.sin(he)*0.5;Xr(h.x+ze*Qe,h.y+ye*Qe,h.z+xt*Qe,-ze*Qe/0.62,-ye*Qe/0.62,-xt*Qe/0.62,0.62,(2+Math.random()*2.6)*I,ei[["cyan","violet","white","gold"][L%4]],0,0,1.6,1)}}function Kg(h){vh(3.2),cr(0.4,3.6),Ls=1.6,gsap.delayedCall(0.14,()=>cr(0.3,2.7,gl(2.2))),ea(),Al(),si(h,320,{speed:560,life:[0.8,1.8],size:[2.2,6.5],pal:["gold","cyan","violet","white","pink"],drag:1.9,grav:110,hdr:1.6})}function Qg(){[[0,["gold","white"]],[0.45,["cyan","violet"]],[0.9,["pink","gold"]],[1.35,["violet","cyan","white"]]].forEach(([h,v])=>gsap.delayedCall(h,()=>{Ns.set((Math.random()-0.5)*le*0.6,zt.position.y+oe*(0.1+Math.random()*0.22),(Math.random()-0.5)*200),si(Ns,150,{speed:430,life:[1.1,2.1],size:[2.2,5.5],pal:v,drag:1.5,grav:170,hdr:1.6})}))}function yh(h,v){for(let w=0;w<h;w++){if(x){let ne=Math.random()*Math.PI*2;St.set(Math.cos(ne)*_h,Math.sin(ne)*_h,(Math.random()-0.5)*xf)}else if(Math.random()<0.5)St.set((Math.random()<0.5?-1:1)*de/2,(Math.random()-0.5)*be,(Math.random()-0.5)*Ye);else St.set((Math.random()-0.5)*de,(Math.random()<0.5?-1:1)*be/2,(Math.random()-0.5)*Ye);Sn.localToWorld(St),Ds.copy(St).sub(Ns.set(0,zt.position.y-Tl,0)).normalize();let L=90+Math.random()*140;Xr(St.x,St.y,St.z,Ds.x*L,Ds.y*L+30,Ds.z*L,0.5+Math.random()*0.5,(1.8+Math.random()*2.6)*I,ei[v[Math.random()*v.length|0]],2.5,60,1.5)}}setInterval(()=>{let h=H;if(++te>z[H].b.length)H=(H+1)%z.length,te=6,ie=null;if(H!==h)Ya();Pe=performance.now(),Z=0;let v=z[H].b,w=v[te-1][3]>=(v[te-2]||v[te-1])[3];if(!l)gsap.fromTo(At.price.color,w?{r:0.55,g:1,b:0.8}:{r:1,g:0.55,b:0.65},{r:1,g:1,b:1,duration:0.9,overwrite:!0})},l?4000:700);let El="“Why did gold go up today?”",Mh=0,ro=0,ao=0;function jg(h){if(l){if(Hn!==El)Hn=El,ts=!1,Vr();return}if(h<ro){if(ts&&Math.floor(h*10)!==lf)lf=Math.floor(h*10),Vr(h);return}if(ao===0){if(Hn=El.slice(0,++Mh),ts=!1,Vr(h),ro=h+0.06,Mh>=El.length)ao=1,ro=h+1.3}else if(ao===1)ts=!0,Vr(h),ao=2,ro=h+2.2;else ts=!1,Mh=0,ao=0,Hn="",Vr(h),ro=h+0.3}let bf={f:0.62};if(!l)gsap.fromTo(bf,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function wf(h){if(l)return;Xt.msg=h,gsap.killTweensOf(Xt),gsap.timeline().to(Xt,{e:1,duration:0.6,ease:"back.out(1.7)",onUpdate:()=>Xt.dirty=!0}).to(Xt,{e:0,duration:0.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>Xt.dirty=!0})}if(!l)setInterval(()=>{if(!document.hidden)wf("Gold "+$s)},8000);let Un=(()=>{let h=r("bearc"),v=h.getContext("2d"),w=Math.min(2,devicePixelRatio||1);if(h.width=96*w,h.height=136*w,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let L=BD.atlas.map((Zt,un)=>{if(un>1&&un!==5)return{ok:!1};let dn={img:new Image,ok:!1};return dn.img.onload=()=>dn.ok=!0,dn.img.src=E+Zt,dn}),ne=(Zt)=>{let un=0;while(BD.f[Zt+un])un++;return un},he={idle:ne("idle"),happy:ne("happy"),hello:ne("hello"),rw:ne("rw")},De=l||!he.rw?"hello":"rw",Qe=0,ze=0,ye="idle",xt=null,it=null,Ot=0,Nt="";if(De==="rw")gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:0.9,onComplete:()=>{De="hello",Qe=0}});function sn(Zt){ze+=Zt;let un=De==="idle"?10:12;while(ze>1/un)if(ze-=1/un,++Qe>=he[De]){if(Qe=0,De!=="rw")De=ye}let dn=De+Qe;if(dn===Nt)return;let pn=BD.f[dn]||BD.f.idle0,jt=L[pn[0]];if(!jt||!jt.ok)return;Nt=dn,v.setTransform(1,0,0,1,0,0),v.clearRect(0,0,h.width,h.height);let Rn=h.height*0.92/160/(pn[0]===5?BD.rwq||1:1);v.translate(h.width/2,h.height-2*w),v.drawImage(jt.img,pn[1],pn[2],pn[3],pn[4],-pn[5]*Rn,-pn[6]*Rn,pn[3]*Rn,pn[4]*Rn)}function hn(Zt){if(Zt===xt)return;xt=Zt;let un=r("bub");if(it)it.kill();if(!Zt){gsap.to(un,{opacity:0,scale:0.7,duration:0.3});return}un.textContent="",gsap.fromTo(un,{opacity:0,scale:0.7,y:6},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(1.8)"});let dn={n:0};it=gsap.to(dn,{n:Zt.length,duration:l?0:Math.min(0.9,Zt.length*0.03),ease:"none",onUpdate:()=>un.textContent=Zt.slice(0,Math.round(dn.n))})}function dr(Zt,un){if(performance.now()<Ot)return;if(Zt!==ye){if(ye=Zt,De==="idle")De=Zt,Qe=0}hn(un)}function rn(Zt){if(De!=="rw")De="happy",Qe=0;if(Zt)hn(Zt),Ot=performance.now()+1800}function zi(){if(!l)gsap.fromTo(h,{y:0},{y:-12,duration:0.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return h.addEventListener("pointerdown",()=>{rn("Hehe! Tap Join free"),zi()}),{frame:sn,set:dr,poke:rn,hop:zi}})(),Sh=r("fx"),rs=Sh.getContext("2d"),ta=[],bh=[0,0],Tf=-9,oo=0,Af=()=>{let h=Math.min(2,devicePixelRatio||1);Sh.width=innerWidth*h,Sh.height=innerHeight*h,rs.setTransform(h,0,0,h,0,0)};Af(),addEventListener("resize",Af);function e0(){if(!ta.length)return;rs.clearRect(0,0,innerWidth,innerHeight);let h=performance.now();for(let v=ta.length-1;v>=0;v--){let w=ta[v],L=(h-w.t)/500;if(L>=1){ta.splice(v,1);continue}let ne=1-(1-L)**3,he=ne*30,De=10*(1-L);rs.strokeStyle=`rgba(190,230,255,${(1-L)*0.8})`,rs.lineWidth=1.6,rs.beginPath(),rs.moveTo(w.x+Math.cos(w.a)*he,w.y+Math.sin(w.a)*he),rs.lineTo(w.x+Math.cos(w.a)*(he+De),w.y+Math.sin(w.a)*(he+De)),rs.stroke()}if(!ta.length)rs.clearRect(0,0,innerWidth,innerHeight)}let Rl=new eh,lo=new _e,wh={s:1},na=!1,co=0,as=0,Th=0,Ah=0,Ef=0,Rf=0,Cf=0,Oi={x:0,y:0,t:-9,s:0};if(!l)addEventListener("pointerdown",(h)=>{for(let L=0;L<8;L++)ta.push({x:h.clientX,y:h.clientY,a:L/8*Math.PI*2,t:performance.now()});bh=[h.clientX/le,1-(h.clientY-oo)/oe],Tf=performance.now()/1000;let v=new U(h.clientX/le*2-1,-((h.clientY-oo)/oe)*2+1,0.5).unproject(Pt).sub(Pt.position).normalize(),w=-Pt.position.z/v.z;si(v.multiplyScalar(w).add(Pt.position),26,{speed:240,life:[0.35,0.8],size:[1.8,4],pal:["cyan","violet","white"],grav:60})},{passive:!0});u.addEventListener("pointerdown",(h)=>{na=!0,Th=Ef=h.clientX,Rf=h.clientY,Cf=Ah=performance.now(),as=0}),addEventListener("pointermove",(h)=>{if(Oi.x=h.clientX,Oi.y=h.clientY-oo,Oi.t=performance.now()/1000,!na)return;let v=performance.now(),w=h.clientX-Th;co=s(co+w*0.45,-160,160),as=w*0.45/Math.max(0.008,(v-Ah)/1000),Th=h.clientX,Ah=v},{passive:!0}),addEventListener("pointercancel",()=>{na=!1}),addEventListener("pointerup",(h)=>{if(!na)return;if(na=!1,as=s(as,-500,500),Math.hypot(h.clientX-Ef,h.clientY-Rf)<8&&performance.now()-Cf<450){lo.set(h.clientX/le*2-1,-((h.clientY-oo)/oe)*2+1),Rl.setFromCamera(lo,Pt);let v=eo.filter((De)=>De.grp.visible&&De.a>0.6).flatMap((De)=>[De.side,De.face]),w=v.length?Rl.intersectObjects(v,!1)[0]:null;if(w){window.open(w.object.userData.url,"_blank","noopener");return}let L=Zr.filter((De)=>De.grp.visible).map((De)=>De.card),ne=L.length?Rl.intersectObjects(L,!1)[0]:null;if(ne){window.open(ne.object.userData.url,"_blank","noopener");return}let he=Qa?Rl.intersectObject(Qa,!1)[0]:null;if(he&&!l)gsap.fromTo(wh,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),wf("Join Ice Update · free"),cr(0.5,2.2),Al(),si(he.point,40,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80})}});let Bi=new kn,Eh=!1;function t0(){if(l||!ss)return;Eh=!0,ss.visible=!0;let h=et-zt.position.y;Mf.forEach((v)=>{v.p.set((Math.random()-0.5)*le*0.95,oe*0.55+Math.random()*oe*0.45,-380+Math.random()*520),v.v.set((Math.random()-0.5)*70,-Math.random()*180,(Math.random()-0.5)*50),v.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),v.w.set((Math.random()-0.5)*9,(Math.random()-0.5)*5,(Math.random()-0.5)*9),v.age=-Math.random()*1.1,v.life=4.2+Math.random()*1.2,v.fy=h})}function n0(h){if(!Eh)return;let v=9*I,w=0;if(Mf.forEach((L,ne)=>{let he=0;if(L.age<L.life){if(w++,L.age+=h,L.age>0){L.v.y-=1350*h,L.p.addScaledVector(L.v,h),L.r.x+=L.w.x*h,L.r.y+=L.w.y*h,L.r.z+=L.w.z*h;let De=L.fy+v*0.16;if(L.p.y<De){if(L.p.y=De,Math.abs(L.v.y)>60)L.v.y=-L.v.y*0.3,L.w.multiplyScalar(0.55);else L.v.y=0;L.v.x*=0.8,L.v.z*=0.8,L.r.x=n(L.r.x,Math.round(L.r.x/Math.PI)*Math.PI,0.2),L.r.z=n(L.r.z,Math.round(L.r.z/Math.PI)*Math.PI,0.2),L.w.x*=0.8,L.w.z*=0.8}he=v*s((L.life-L.age)/0.6,0,1)}}Bi.position.copy(L.p),Bi.rotation.set(L.r.x,L.r.y,L.r.z),Bi.scale.setScalar(Math.max(he,0.0001)),Bi.updateMatrix(),ss.setMatrixAt(ne,Bi.matrix)}),ss.instanceMatrix.needsUpdate=!0,!w)Eh=!1,ss.visible=!1}let i0=["h-a","h-b","h-n","h-h","h-d","h-c"].map((h)=>{let v=r(h).querySelector("h1,h2"),w=[];if(window.SplitText&&!l)try{w=new SplitText(v,{type:"words,chars"}).chars}catch(L){}return{id:h,chars:w,on:!1}}),s0=(h)=>h.chars.length&&gsap.fromTo(h.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.02,ease:"power3.out",overwrite:!0}),Pf=["gold.","lessons.","answers.","brokers."],Rh=0;if(!l)setInterval(()=>{let h=r("rot");if(!h||(fe["h-a"]??1)<0.5)return;Rh=(Rh+1)%Pf.length,gsap.to(h.children,{yPercent:-60,opacity:0,duration:0.3,stagger:0.015,ease:"power2.in",onComplete:()=>{h.innerHTML=Pf[Rh].split("").map((v)=>`<span>${v}</span>`).join(""),gsap.from(h.children,{yPercent:60,opacity:0,duration:0.55,stagger:0.03,ease:"power3.out"})}})},3000);let If="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function Lf(h,v,w=0.6){if(l){h.textContent=v;return}let L=performance.now();cancelAnimationFrame(h._sr);let ne=()=>{let he=Math.min(1,(performance.now()-L)/(w*1000)),De=Math.floor(he*v.length),Qe=v.slice(0,De);for(let ze=De;ze<v.length;ze++)Qe+=v[ze]===" "?" ":If[Math.random()*If.length|0];if(h.textContent=Qe,he<1)h._sr=requestAnimationFrame(ne)};ne()}let r0=["c1","c2","c3"].map((h)=>{let v=r(h).querySelector("b");return{id:h,b:v,text:v.textContent,on:!1}}),Df=[...document.querySelectorAll(".mag,.cta a,.endcta a")];if(Df.forEach((h)=>h.classList.add("mag")),!l)addEventListener("pointermove",(h)=>Df.forEach((v)=>{let w=v.getBoundingClientRect(),L=h.clientX-(w.left+w.width/2),ne=h.clientY-(w.top+w.height/2),he=Math.hypot(L,ne)<100;if(he||v._mag)v._mag=he,gsap.to(v,{x:he?L*0.25:0,y:he?ne*0.25:0,duration:0.6,ease:"power3.out"})}),{passive:!0});let a0=r("lines"),Ch="http://www.w3.org/2000/svg",ho=()=>{let h=document.createElementNS(Ch,"g"),v=document.createElementNS(Ch,"line"),w=document.createElementNS(Ch,"circle");return w.setAttribute("r",3.5),h.append(v,w),a0.appendChild(h),{g:h,l:v,c:w,o:-1}},ia=[ho(),ho(),ho(),ho(),ho()];function sa(h,v,w,L){if(L=Math.round(L*200)/200,L!==h.o)h.o=L,h.g.style.opacity=L;if(L<0.01)return;h.l.setAttribute("x1",v[0].toFixed(1)),h.l.setAttribute("y1",v[1].toFixed(1)),h.l.setAttribute("x2",w[0].toFixed(1)),h.l.setAttribute("y2",w[1].toFixed(1)),h.c.setAttribute("cx",w[0].toFixed(1)),h.c.setAttribute("cy",w[1].toFixed(1))}let o0=(h,v,w)=>[s(v,h.left+8,h.right-8),s(w,h.top+6,h.bottom-6)],ra={};function Nf(){["c1","c2","c3","bk","hi"].forEach((h)=>{let v=ae(h);ra[h]={l:v.offsetLeft,t:v.offsetTop,w:v.offsetWidth}})}let Us=new U;function Ph(h,v=0,w=0,L=0){return Us.set(v,w,L),h.localToWorld(Us),Us.project(Pt),[(Us.x+1)*0.5*le,(1-Us.y)*0.5*oe]}function l0(h,v,w){let L=1e9,ne=-1e9,he=1e9,De=-1e9;return[[-v/2,-w/2],[v/2,-w/2],[v/2,w/2],[-v/2,w/2]].forEach(([Qe,ze])=>{let ye=Ph(h,Qe,ze);L=Math.min(L,ye[0]),ne=Math.max(ne,ye[0]),he=Math.min(he,ye[1]),De=Math.max(De,ye[1])}),{left:L,right:ne,top:he,bottom:De}}addEventListener("deviceorientation",(h)=>{if(h.gamma==null||l)return;o.tx=s(h.gamma/50,-0.4,0.4),o.ty=s((h.beta-50)/60,-0.4,0.4)},{passive:!0});let Uf=r("band").querySelector("p");if(Uf)Uf.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([h,v,w])=>`<div class="stat"><b data-n="${h}" data-pre="${v}">${v}${h}</b><span>${w}</span></div>`).join("")}</div>`);if(!l&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach((w)=>{let L=+w.dataset.n,ne=w.dataset.pre,he={v:L===0?100:0};w.textContent=ne+he.v,ScrollTrigger.create({trigger:w,start:"top 90%",once:!0,onEnter:()=>gsap.to(he,{v:L,duration:1.8,ease:"power2.out",onUpdate:()=>w.textContent=ne+Math.round(he.v)})})}),document.querySelectorAll(".band h2").forEach((w)=>{let L=[w];try{L=new SplitText(w,{type:"words"}).words}catch(ne){}gsap.from(L,{yPercent:60,opacity:0,stagger:0.06,duration:0.9,ease:"power3.out",scrollTrigger:{trigger:w,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach((w)=>{let L=[];try{L=new SplitText(w,{type:"words"}).words}catch(ne){}if(L.length)gsap.fromTo(L,{opacity:0.2},{opacity:1,stagger:0.05,ease:"none",scrollTrigger:{trigger:w,start:"top 90%",end:"bottom 55%",scrub:!0}})});let h=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(h,{opacity:0,y:40}),ScrollTrigger.batch(h,{start:"top 92%",onEnter:(w)=>gsap.to(w,{opacity:1,y:0,stagger:0.08,duration:0.9,ease:"power3.out"})});let v=null;addEventListener("pointermove",(w)=>{let L=w.target.closest?w.target.closest(".item,.step,.stat"):null;if(L){let ne=L.getBoundingClientRect(),he=(w.clientX-ne.left)/ne.width,De=(w.clientY-ne.top)/ne.height;L.style.setProperty("--mx",he*100+"%"),L.style.setProperty("--my",De*100+"%"),gsap.to(L,{rotateY:(he-0.5)*6,rotateX:-(De-0.5)*6,duration:0.5,ease:"power2.out",transformPerspective:800})}if(v&&v!==L)gsap.to(v,{rotateY:0,rotateX:0,duration:0.7}),v.style.setProperty("--my","-60%");v=L},{passive:!0})}let Ff=(h)=>`<div class="tr">${h.concat(h).map(([v,w,L])=>`<a href="${L}" target="_blank" rel="noopener sponsored" aria-label="${v}"><img src="${P(w)}" alt="${v}" loading="lazy"></a>`).join("")}</div>`;r("mq1").innerHTML=Ff(T),r("mq2").innerHTML=Ff([...T].reverse());let Of=r("mq1").firstChild,c0=r("mq2").firstChild,Cl=0,hr=null,Pl=0;addEventListener("resize",()=>{Pl=0,hr=null});function h0(h){if(!Pl)Pl=Of.scrollWidth/2;let v=Pl;if(!v)return;let w=0.45*h*60;if(hr===null)hr=-v;if(Cl-=w,Cl<-v)Cl+=v;if(hr+=w,hr>0)hr-=v;Of.style.transform=`translate3d(${Cl.toFixed(1)}px,0,0)`,c0.style.transform=`translate3d(${hr.toFixed(1)}px,0,0)`}qe.innerHTML=X.map(([h],v)=>`<button type="button" aria-label="${h}" data-i="${v}"><span>${h}</span></button>`).join(""),qe.addEventListener("click",(h)=>{let v=h.target.closest("button");if(!v)return;let w=xe.offsetTop+(X[+v.dataset.i][1]+0.004)*(xe.offsetHeight-innerHeight);if(g)g.scrollTo(w,{duration:2});else scrollTo({top:w,behavior:l?"auto":"smooth"})});let Bf=0,zf=null;Sf();function kf(){let h=[];A.traverse((v)=>{if(!v.visible)h.push(v),v.visible=!0});try{m.compile(A,Pt),m.compile(y,W)}catch(v){}h.forEach((v)=>v.visible=!1),[Cs,Za,Ja,pt,$t,yi,Dt,_n,...ml,Di,Xa,Kn.roundA,Kn.snowMask,Kn.cardFrame,Kn.phoneFrame,Kn.holoFrame,Kn.bar].forEach((v)=>{try{m.initTexture(v)}catch(w){}})}kf();let Gf=le,Ih=oe,Hf=0;addEventListener("resize",()=>{if(le=ue.clientWidth||innerWidth,oe=ue.clientHeight||innerHeight,m.setSize(le,oe,!1),at.setSize(le,oe),Pt.aspect=le/oe,Pt.updateProjectionMatrix(),pe.uV.value.set(le*Q,oe*Q),re)re.resize(le*Q,oe*Q);clearTimeout(Hf),Hf=setTimeout(()=>{if(Math.abs(le-Gf)>2||Math.abs(oe-Ih)/Ih>0.15)Gf=le,Ih=oe,Sf(),kf();else Nf()},250)});function Lh(h){if(re)re.resize(le*h,oe*h);if(Q=h,m.setPixelRatio(h),at.setPixelRatio(h),at.setSize(le,oe),pe.uV.value.set(le*h,oe*h),js.uniforms.uD.value=h,js.uniforms.uRes.value.set(le*h,oe*h),ir)ir.material.uniforms.uD.value=h;if(Fi)Fi.material.uniforms.uS.value=1.6*h;if(or)or.material.uniforms.uS.value=70*h;if(Si)Si.material.uniforms.uS.value=2.6*I*h}function u0(){if(ge=!0,Ce.enabled=!1,di)di.visible=!1;Lh(1)}let Wf=!1,Dh=0,Nh=0,Il=0,Vf=0;function d0(h){if(/[?&]full\b/.test(location.search))return;if(Dh+=h,++Nh<36)return;let v=Dh/Nh;if(Dh=0,Nh=0,v>0.022222222222222223){if(Il=0,Q>1.01)Wf=!0,Lh(Math.max(1,Q-0.25));else if(!ge&&++Vf>=2)u0()}else if(v<0.017543859649122806){if(++Il>=4&&Math.abs(ur)<0.002&&!Vf&&!Wf&&Q<Math.min(rt,1.75)-0.01)Il=0,Lh(Math.min(rt,1.75,Q+0.125))}else Il=0}let Uh=-1,Xf=0,Fh=0,Oh=!1,Bh=!1,zh=!1,kh=!1,Gh=0,Hh=-1,Wh=!1,qf=0,Vh=-1,f0=0,aa=0,ur=0,Ll=0,Fs=0,Yf=0,Zf=!1,Dl=0,Xh=!1,Nl=-1,Jf=0;e.loop((h)=>{let v=Math.min(0.05,h-(qf||h));if(qf=h,Uh<0)Uh=h;let w=xe.getBoundingClientRect(),L=oe,ne=w.bottom>0;oo=Math.min(0,w.bottom-oe),e0(),Un.frame(v);let he=w.bottom>innerHeight*0.5;if(he!==zf)zf=he,qe.style.opacity=he?1:0,qe.style.pointerEvents=he?"auto":"none";if(w.bottom<innerHeight)h0(v);if(!ne){Un.set("idle","");return}if(Zf)d0(v);Zf=!0;let De=e.prog(xe);if(l)aa=De;else{let Ne=Math.exp(-10.5*v),Ee=aa-De,je=(ur+10.5*Ee)*v;if(ur=(ur-10.5*je)*Ne,aa=De+(Ee+je)*Ne,Math.abs(De-aa)<0.000001&&Math.abs(ur)<0.00001)aa=De,ur=0}let Qe=aa,ze=Qe,ye=x?S(Qe):G(Qe),xt=x?0:i(Qe,_,b),it=t(i(xt,0,0.14))*(1-t(i(xt,0.86,1)));if(Z<1){if(Z=s((performance.now()-Pe)/380,0,1),f0++%3===0||Z>=1)En(Z)}if(O&&(++J%2===0||Z>=1))Be();if(Xt.dirty||Xt.e>0.55&&h-Yf>0.05)Yf=h,$e(h);jg(h),ja.scale.x=Math.max(0.001,bf.f);let Ot=h-Uh,Nt=l?1:t(s(Ot/1.5,0,1));m.toneMappingExposure=l?0.95:0.12+0.83*t(s(Ot/0.5,0,1));let sn=l?1:x?f(i(Ot,0.1,1.1),1.15):f(i(Ot,0.62,1.3),1.5),hn=l?1:i(Ot,0.75,1.15);At.glow.opacity=l?0:Math.sin(Math.PI*i(Ot,0.75,1.5))*0.35;let dr=d(i(ye,0.035,0.09)),rn=d(i(ye,0.1,0.145)),zi=ye<0.145?180*dr+180*rn:0,Zt=x?0:360*(d(i(ye,0.275,0.35))+d(i(ye,0.618,0.69))+d(i(ye,0.862,0.935))),un=zi+Zt,dn=t(i(ye,0.155,0.19))*(1-t(i(ye,0.27,0.3))),pn=t(i(ye,0.3,0.36))*(1-t(i(ye,0.55,0.61))),jt=t(i(ye,0.62,0.67))*(1-t(i(ye,0.86,0.9))),Rn=t(i(ye,0.9,0.95)),os=l?0:x?Math.sin(h*0.9)*4:(Math.sin(h*0.8)*4.5+Math.sin(h*1.27+1)*2)*I,ls=l||x?0:(Math.sin(h*0.53)*4+Math.sin(h*0.91+2)*1.5)*I,ai=-18+(l?0:Math.sin(h*0.45)*6)+zi+(l?0:(1-t(i(Ot,0.62,1.6)))*120);ai=n(ai,0,Math.max(pn,jt,Rn,dn)),ai+=o.x*20*(1-jt)+Zt;let Vn=n(6,54,pn)-o.y*8;Vn=n(Vn,4,Math.max(jt,dn));let ki=n(0,-30,pn),Fn=n(1,0.9,pn)*n(1,0.6,jt)*n(1,0.82,dn)*n(1,0.86,Rn)*Math.max(0.001,sn)*wh.s,Cn=os+pn*10-jt*L*0.05+dn*L*0.1-Rn*L*0.14+(1-Nt)*20;if(it>0){let q=t(i(xt,0.25,0.82));Vn=n(Vn,56-o.y*6,it),ai=n(ai,o.x*10+Zt,it),ki=n(ki,q*35,it),Fn=n(Fn,1.06,it),Cn=n(Cn,L*0.14+os*0.5,it)}if(!na)as+=(-24*co-2*Math.sqrt(24)*as)*v,co+=as*v;if(x){if(ze<0.8){let q=i(ze,0.14,0.42),Ne=t(i(ze,0.4,0.5)),Ee=t(i(ze,0.55,0.64));Vn=-8+t(q)*1440-o.y*14,ai=n(l?25:Math.sin(h*0.7)*38,180+(l?0:Math.sin(h*0.6)*12),Ne)+o.x*26+(l?0:(1-t(i(Ot,0.1,1.7)))*220),ki=0,Cn=-Math.sin(Math.PI*q)*L*0.24+os*1.6+(1-Nt)*20,Fn=n(1,1.12,Ne)*Math.max(0.001,1-Ee)*Math.max(0.001,sn)*wh.s,Gh=Ne*(1-Ee);let je=Math.abs(Vn-Xf)/Math.max(v,0.001);if(!l&&!ge&&je>150&&Fn>0.3)Fh+=v*Math.min(70,je/16);if(ze>0.45&&!Oh)Oh=!0,zh=!0;else if(ze<0.4)Oh=!1;if(ze>0.565&&!Bh)Bh=!0,kh=!0;else if(ze<0.5)Bh=!1}else Fn*=f(i(ze,0.8,0.835),1.4),Gh=0;Xf=Vn}Tl=Cn,Sn.position.set(ls*(1-jt),-Cn,0),Sn.rotation.set(-Vn*c,(ai+co)*c,-ki*c-ls*0.004),Sn.scale.setScalar(Fn),At.scan.uniforms.uY.value=1.3-h*0.22%1.3,At.scan.uniforms.uO.value=hn;let wi=h*0.18,oa=l?0:Math.sin(h*1.2)*0.5+0.5;me.position.set(Math.cos(wi)*420,160+Math.sin(wi*0.7)*100,260+Math.sin(wi)*180),we.position.set(-Math.cos(wi*0.8)*420,-60+Math.cos(wi*0.5)*100,240-Math.sin(wi*0.8)*180);let fr=ye>0.35&&ye<0.57?1:0;Qr.material.opacity=(0.5+0.15*oa+Math.max(fr,jt,it)*0.2)*Nt,Qr.position.y=-Cn,Qr.scale.setScalar(Fn);let la=zt.position.y-Cn-be/2*Fn-et;jr.material.opacity=0.65*s(1-la/260,0.15,1)*Nt,jr.scale.set(Fn*(1+la/400),1,1),so.material.opacity=(0.8-pn*0.3-it*0.25)*hn,wl.material.uniforms.uO.value=Nt*(1-it*0.5),ar.material.opacity=jt*(0.55+0.25*oa),ar.position.y=-(dt*0.42+fn*0.7),ar.scale.setScalar(n(0.4,1,jt)),no.material.opacity=jt*0.6,no.position.y=ar.position.y-0.5,no.scale.setScalar(n(0.4,1,jt));let Gi=0;for(let q=0;q<X.length;q++)if(Qe+0.001>=X[q][1])Gi=q;if(Gi!==Vh){if(Vh>=0&&!l)Un.hop(),Xh=!0;[...qe.children].forEach((q,Ne)=>{q.classList.toggle("on",Ne===Gi),q.classList.toggle("show",Ne===Gi)}),clearTimeout(Bf),Bf=setTimeout(()=>qe.querySelectorAll(".show").forEach((q)=>q.classList.remove("show")),1600),Vh=Gi}let Os=(x?s(1-t(i(ze,0.52,0.58))+t(i(ze,0.92,0.97)),0,1):s(1-t(i(ye,0.02,0.07))+t(i(ye,0.92,0.97)),0,1))*Nt;nr.forEach((q)=>{if(q.grp.visible=Os>0.01,!q.grp.visible)return;let Ne=q.i/nr.length*Math.PI*2+(l?0:h*0.32*q.sp)+Qe*6,Ee=de*0.98*n(0.45,1,Os),je=Math.sin(Ne)*Ee,mt=Math.cos(Ne)*Ee*0.8,Et=q.yo+Math.cos(Ne)*Ee*0.22+Math.sin(h*1.2+q.i)*7*I;q.grp.position.set(je,-Et,mt),q.grp.rotation.set(0,(l?20:h*50+q.i*40)*c,-Math.sin(h+q.i)*12*c),q.grp.scale.setScalar(Os)}),mh.forEach((q)=>{let Ne=l?dn>0.5?1:0:f(i(ye,0.18+q.i*0.02,0.215+q.i*0.02)),Ee=t(i(ye,0.265+q.i*0.006,0.295+q.i*0.006)),je=s(Ne*2,0,1)*(1-Ee);if(q.a=Ne,q.m.visible=je>0.001,!q.m.visible)return;q.m.material.opacity=je;let mt=n(-be*0.3,-L*0.3+q.i*66*I,Ne)-Ee*L*0.25,Et=n(-40,40+(2-q.i)*14,Ne)+Ee*80;q.m.position.set((q.i-1)*Ee*100,-mt,Et),q.m.rotation.x=-((1-Ne)*-40+Ee*12)*c,q.m.scale.setScalar(n(0.35,1,Ne))});let cs=0,pr=t(i(ye,0.62,0.65))*(1-t(i(ye,0.88,0.91)));Sn.updateMatrixWorld();let qh=Math.abs(Sn.matrixWorld.elements[10])/Math.max(0.001,Fn),hs=hn*(1-pr)*(1-it)*s((qh-0.12)/0.25,0,1);Ps.forEach((q)=>{let Ne=ye<0.48?f(i(ye,0.35+(q.i+1)*0.014,0.41+(q.i+1)*0.014)):1-t(i(ye,0.53,0.57));if(q.i===2)cs=Ne;if(q.grp.position.z=ve+(0.8+q.i*0.25)*I+Math.max(0,Ne)*(q.i+1)*62*I,q.mesh.material.opacity=hs*(x?s(Ne*4,0,1):1),q.shadow)q.shadow.material.opacity=s(Ne,0,1)*0.5*hs,q.shadow.scale.setScalar(1+Math.max(0,Ne)*0.3)}),At.bar.opacity=hs*(x?s(cs*4,0,1):1);let Hi=i(ye,0.57,0.61);io.material.opacity=Hi>0&&Hi<1?(1-Hi)*0.5:0,io.scale.setScalar((1+Hi*0.35)*Fn),io.position.y=-Cn,At.scrA.color.setScalar(hn),At.price.opacity=hn*(1-pr),At.island.opacity=hn,At.scrB.opacity=pr*hn;let Ul=i(ye,0.66,0.73),ca=t(i(ye,0.85,0.89));if(At.mini.opacity=pr*s(1-t(i(ye,0.66,0.7))+ca,0,1),er)er.material.opacity=it*0.7,tr.material.opacity=it*0.3,tr.visible=it>0.01,tr.position.z=ve+8*I+h*0.3%1*ln,Si.visible=it>0.01&&!ge,Si.material.uniforms.uOp.value=it,Si.material.uniforms.uT.value=h,Ml.forEach((q)=>{let Ne=l?it>0.5?1:0:f(i(xt,0.12+q.i*0.018,0.24+q.i*0.018),1.1)*(1-t(i(xt,0.84,0.95)));if(q.g=Ne,q.grp.visible=Ne>0.003,q.grp.visible)q.grp.scale.z=Math.max(0.001,Ne)});let ha=a(xt,0.42,0.84,0.04);Me("hi",ha);let Fl=t(i(ye,0.73,0.85))*315,mr=ye>0.655&&ye<0.895,oi=-1,uo=-1e9;Zr.forEach((q)=>{if(q.grp.visible=mr,!mr)return;let Ne=(q.i*45-Fl)*Math.PI/180,Ee=(l?1:f(i(Ul,q.i*0.06,q.i*0.06+0.5)))*(1-ca),je=Math.sin(Ne)*dt,mt=Math.cos(Ne)*dt,Et=Math.cos(Ne)*dt*0.42+10*I+(l?0:Math.sin(h*1.2+q.i)*2.5*I),Qt=Math.max(0,Math.cos(Ne))**4;if(q.grp.position.set(je*Ee,-(Et*Ee-(1-Ee)*L*0.02)+Qt*6*I,mt*Ee),q.grp.rotation.set(-(1-Ee)*50*c,-Math.sin(Ne)*22*Ee*c,0),q.grp.scale.setScalar(n(0.25,1+Qt*0.16,Ee)),q.card.material.opacity=n(0.2,0.6+0.4*Qt,s(Ee,0,1)),q.pulse=(q.pulse||0)*Math.exp(-v*3),q.glow.material.opacity=Qt*s(Ee,0,1)*(x?0.55:0.4)+q.pulse*(x?0.7:0.35),mt*Ee>uo)uo=mt*Ee,oi=q.i});let ua=a(ye,0.72,0.86,0.02);if(Me("bk",ua),ua>0&&oi!==Hh){if(Hh>=0)Nl=oi;if(Hh=oi,Lf(r("bkn"),Zr[oi].n,0.5),!l)gsap.fromTo("#bkn",{y:8,opacity:0.4},{y:0,opacity:1,duration:0.5,ease:"power3.out",overwrite:!0})}if(ye>0.935&&!Wh)Wh=!0,t0(),Un.poke(),Un.hop(),cr(0.5,3.6),ea(),vh(2.4),Qg();else if(ye<0.9)Wh=!1;if(n0(v),Pt.position.set(0,it*90+jt*30,ft()*n(1,1.05,Rn)*n(1,0.97,it)),Pt.lookAt(0,-it*20+jt*8,0),Pt.updateMatrixWorld(),A.updateMatrixWorld(),di&&di.visible)di.matrix.multiplyMatrices(qr,xn.matrixWorld),di.updateMatrixWorld(!0);if(ri){if(Ce.strength>0.4)Ce.strength=0.36;if(ri.scale.setScalar(1-0.3*jt-0.2*Rn+(l?0:Math.sin(h*1.7)*0.006)),ri.updateMatrixWorld(!0),Jr.visible=!ge,!ge)Jr.matrix.multiplyMatrices(qr,ri.matrixWorld),Jr.updateMatrixWorld(!0)}if(js.uniforms.uRes.value.set(le*Q,oe*Q),Ns.set(0,zt.position.y-Cn,0),x){while(Fh>=1)Fh-=1,yh(1,["gold","white","amber"]);if(Ns.set(0,zt.position.y-Cn,0),zh)zh=!1,cr(0.5,3.4,gl(2.2)),ea(),Al(),Ls=1.3,si(Ns,150,{speed:420,life:[0.5,1.3],size:[2.2,5.6],pal:["gold","amber","white"],drag:2.3,grav:120});if(kh)kh=!1,vh(2.2),cr(0.3,3.8,gl(2.4)),ea(),Ls=1.6,si(Ns,320,{speed:600,life:[0.7,1.7],size:[2.2,6.2],pal:["gold","amber","white"],drag:1.8,grav:160,hdr:1.6});if(bi){let q=ze>0.57&&ze<0.83;if(bi.visible=q,is.visible=q&&!ge,q){let Ee=t(i(ze,0.785,0.81));if($r.forEach((je,mt)=>{let Et=0.58+je.k*0.14,Qt=ze>Et,On=l?1:f(i(ze,Et,Et+0.035),1.25);if(Bi.position.set(je.x,je.y+(1-On)*L*0.6,bl),Bi.rotation.set(0,je.rot,0),Bi.scale.setScalar(Qt?Math.max(0.001,1-Ee):0.001),Bi.updateMatrix(),bi.setMatrixAt(mt,Bi.matrix),Qt&&On>=0.999&&!je.landed){if(je.landed=!0,je.top&&!l){if(St.set(je.x,je.y+Kr*0.3,bl),zt.localToWorld(St),si(St,22,{speed:200,life:[0.35,0.8],size:[1.8,4],pal:["gold","white"],grav:80,drag:2.6}),je.i===0)ea()}}else if(!Qt)je.landed=!1}),bi.instanceMatrix.needsUpdate=!0,is.visible)is.matrix.multiplyMatrices(qr,zt.matrixWorld),is.matrixWorldNeedsUpdate=!0}let Ne=t(i(ze,0.6,0.66))*(1-t(i(ze,0.78,0.8)));gh.forEach((Ee)=>{if(Ne>0.01)St.set(Ee.x,et-zt.position.y,bl+Kr*1.2),zt.localToWorld(St),St.project(Pt),Ee.el.style.left=((St.x*0.5+0.5)*le).toFixed(1)+"px",Ee.el.style.top=((-St.y*0.5+0.5)*oe+8).toFixed(1)+"px";Ee.el.style.opacity=Ne.toFixed(3)})}}if(!l&&!x){if(Dl===0)Dl=1,$g(St.set(0,zt.position.y,0));if(Dl===1&&Ot>0.62)Dl=2,Kg(St.set(0,zt.position.y,0))}if(Xh)Xh=!1,Jg(Ns.set(0,zt.position.y-Cn,0));mh.forEach((q)=>{if((q.a||0)>0.55&&!q.popped&&q.m.visible)q.popped=!0,q.m.getWorldPosition(St),si(St,26,{speed:220,life:[0.4,0.9],size:[2,4.5],pal:["cyan","violet","white"],grav:40});else if((q.a||0)<0.1)q.popped=!1});let Se=Math.abs(un-Jf)/Math.max(v,0.001);if(Jf=un,!l&&!ge&&Nt>0.9){if(Se>70)yh(Math.min(5,Math.floor(Se/110*v*60+Math.random())),["cyan","violet","gold"]);if(Math.abs(as)>140)yh(Math.min(4,Math.floor(Math.abs(as)/160*v*60+Math.random())),["cyan","white"])}if(!l&&Nt>0.5){xh+=v*(ge?6:16);while(xh>=1){xh-=1;let q=(Math.random()-0.5)*de*2.4,Ne=(Math.random()-0.5)*de*1.4-20*I;Xr(q,et+2,Ne,(Math.random()-0.5)*18,38+Math.random()*62,(Math.random()-0.5)*18,1.8+Math.random()*1.4,(1.3+Math.random()*1.9)*I,ei[["cyan","violet","gold","cyan"][Math.random()*4|0]],0.25,-14,1.3)}}let vt=s(cs,0,1)*hs;if(rr.material.opacity=vt*0.85,vt>0.01){let q=rr.geometry.attributes.position.array,Ne=0;if(Ps.forEach((Ee)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([je,mt])=>{let Et=je*Ee.w/2,Qt=Ee.grp.position.y+mt*Ee.h/2;q[Ne++]=Et,q[Ne++]=Qt,q[Ne++]=ve+0.5*I,q[Ne++]=Et,q[Ne++]=Qt,q[Ne++]=Ee.grp.position.z})}),rr.geometry.attributes.position.needsUpdate=!0,!ge&&vt>0.4){Ds.set(0,0,1).transformDirection(Sn.matrixWorld),Fs=Math.min(6,Fs+v*110);while(Fs>=1){Fs-=1;let Ee=Ps[1+(Math.random()*2|0)],je=Math.random()<0.5?-1:1,mt=Math.random()<0.5?-1:1;St.set(je*Ee.w/2,Ee.grp.position.y+mt*Ee.h/2,ve+0.5*I),Sn.localToWorld(St);let Et=110+Math.random()*80;Xr(St.x,St.y,St.z,Ds.x*Et,Ds.y*Et,Ds.z*Et,0.55+Math.random()*0.4,(1.6+Math.random()*1.8)*I,ei.cyan,0,0,1.6)}}}if(vf.forEach((q,Ne)=>{let Ee=(h*0.45+Ne/3)%1;q.visible=it>0.01,q.scale.setScalar(0.12+Ee*0.95),q.material.opacity=(1-Ee)*it*0.55}),Ml.forEach((q)=>{if(q.g>0.85&&!q.popped&&q.grp.visible)q.popped=!0,St.set(0,0,q.top),q.grp.localToWorld(St),si(St,10,{speed:150,life:[0.35,0.7],size:[1.8,3.6],pal:[q.up?"cyan":"pink","white"],grav:30,drag:2.6});else if(q.g<0.1)q.popped=!1}),Nl>=0){let q=Zr[Nl];q.card.getWorldPosition(St),si(St,34,{speed:260,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:50}),q.pulse=1,Nl=-1}if(jt>0.5&&!ge&&!l)for(Fs=Math.min(6,Fs+v*110);Fs>=1;Fs--){let q=Math.random()*Math.PI*2;St.set(Math.cos(q)*dt*1.2,ar.position.y,Math.sin(q)*dt*1.2),zt.localToWorld(St),Xr(St.x,St.y,St.z,0,50+Math.random()*60,0,1.2+Math.random()*0.6,(1.8+Math.random()*2)*I,ei[Math.random()<0.7?"cyan":"violet"],0.4,-10,1.4)}if(eo.length){if(Rn>0.5&&Nt>0.9&&!to){if(to=!0,eo.forEach((Ee,je)=>{Ee.t0=h+0.2+je*0.13,Ee.popped=!1}),!l)si(St.set(0,zt.position.y-Cn,40*I),60,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["instagram","facebook","youtube","whatsapp","telegram"],grav:40})}else if(Rn<0.2&&to)to=!1;let Ne=de*0.98;eo.forEach((Ee,je)=>{Ee.a=to?l?1:s((h-Ee.t0)/0.75,0,1):Math.max(0,Ee.a-v*3);let mt=Ee.a,Et=l?mt>0?1:0:f(mt,1.6),Qt=l?1:t(mt);if(Ee.grp.visible=Et>0.01,!Ee.grp.visible){Ee.mir.visible=!1;return}let On=(l?0:h*0.3)+je*Math.PI*2/5+0.35,Ti=Ne*Qt;if(Ee.grp.position.set(Math.sin(On)*Ti,-Cn+be*0.05-Math.cos(On)*Ti*0.1+(l?0:Math.sin(h*1.2+je*1.7)*4*I),Math.cos(On)*Ti*0.9+12*I),Ee.grp.rotation.set(l?0:Math.sin(h*0.8+je)*0.08,-Math.sin(On)*0.5+(1-Qt)*3.2,l?0:Math.sin(h*0.6+je*2)*0.05),Ee.grp.scale.setScalar(Math.max(Et,0.001)),mt>=1&&!Ee.popped)Ee.popped=!0,Ee.grp.getWorldPosition(St),si(St,36,{speed:220,life:[0.45,1],size:[2,4.4],pal:[Ee.k,Ee.k,"white"],grav:50});if(Ee.grp.updateMatrixWorld(!0),!ge&&di)Ee.mir.visible=!0,Ee.mir.matrix.multiplyMatrices(qr,Ee.grp.matrixWorld),Ee.mir.updateMatrixWorld(!0);else Ee.mir.visible=!1})}if(ir){let q=Os>0.01&&!l&&!ge,Ne=Ui;Ll+=v;let Ee=Ll>=0.016129032258064516;if(Ee)Ll=Math.min(Ll-0.016129032258064516,0.016129032258064516);nr.forEach((je)=>{if(q)if(je.grp.getWorldPosition(St),Ee||!je.hist.length){let mt=je.hist.length>=lr?je.hist.pop():[0,0,0];mt[0]=St.x,mt[1]=St.y,mt[2]=St.z,je.hist.unshift(mt)}else{let mt=je.hist[0];mt[0]=St.x,mt[1]=St.y,mt[2]=St.z}else if(je.hist.length)je.hist.pop();for(let mt=0;mt<lr;mt++){let Et=je.i*lr+mt,Qt=je.hist[mt];if(Qt){Ne.p.array[Et*3]=Qt[0],Ne.p.array[Et*3+1]=Qt[1],Ne.p.array[Et*3+2]=Qt[2];let On=1-mt/lr;Ne.s.array[Et]=(1.5+5*On)*I,Ne.a.array[Et]=On*On*0.55*Math.max(Os,0.25)}else Ne.a.array[Et]=0,Ne.s.array[Et]=0}}),Ne.p.needsUpdate=!0,Ne.s.needsUpdate=!0,Ne.a.needsUpdate=!0,ir.visible=nr.some((je)=>je.hist.length)}Vg(v),Is.material.uniforms.uT.value=h,Ls=Math.max(0,Ls-v*1.4),Is.material.uniforms.uO.value=(x?Nt*(0.65+0.35*Math.max(jt,Rn,it,dn))*(1-pn*0.5):0)+Ls*Nt,Is.visible=Is.material.uniforms.uO.value>0.004,Is.position.y=-Cn,fh.uT.value=h;let yt=h-Oi.t<0.5;Oi.s=n(Oi.s,yt?1:0,1-Math.exp(-v*6)),lo.set(Oi.x/le*2-1,-(Oi.y/oe)*2+1),Us.set(lo.x,lo.y,0.5).unproject(Pt).sub(Pt.position).normalize();let Wt=-Pt.position.z/Us.z;if(Fi.material.uniforms.uF.value.copy(Pt.position).addScaledVector(Us,Wt),Fi.material.uniforms.uFS.value=Oi.s,Fi.material.uniforms.uT.value=h,Fi.material.uniforms.uO.value=Nt,or.material.uniforms.uT.value=h,or.material.uniforms.uO.value=Nt,re){let q=(je,mt=0.03)=>d(i(Qe,je-mt*0.45,je+mt)),Ne=q(X[1][1])+q(X[2][1])+q(X[3][1],0.04)+q(_,0.035)+q(X[5][1]-0.02,0.035)+q(X[6][1]-0.012,0.035),Ee=l?1:1-Math.pow(1-i(Ot,0.62,2.3),4);re.frame({t:h,dt:v,stage:Ne,P:Qe,vel:ur,born:Math.max(0.02,Ee),vis:l?1:t(i(Ot,0.6,1.1)),py:Cn,glow:Math.max(cs*fr,jt,dn*0.6,it),finger:Fi.material.uniforms.uF.value,fingerS:Oi.s,lite:ge,dpr:Q,bodyO:hn*(1-pn*0.55)*(1-it*0.6)*(0.8+0.2*oa)}),Qr.material.color.copy(re.c1).multiplyScalar(0.36),me.color.copy(re.c1).lerp(df,0.45),we.color.copy(re.c2).lerp(df,0.45)}if(x)Ae("h-a",1-t(i(ze,0.06,0.16)),-30),Ae("h-b",a(ze,0.43,0.57)),Ae("h-n",a(ze,0.64,0.79),-16),Ae("h-h",0),Ae("c1",a(ze,0.17,0.42)),Ae("c2",a(ze,0.21,0.42)),Ae("c3",a(ze,0.27,0.43)),Ae("src",t(i(ze,0.64,0.7))*(1-t(i(ze,0.78,0.8))));else Ae("h-a",1-t(i(ye,0.02,0.06)),-30),Ae("h-b",a(ye,0.05,0.15)),Ae("h-n",a(ye,0.19,0.3)),Ae("c1",a(ye,0.4,0.54)),Ae("c2",a(ye,0.42,0.54)),Ae("c3",a(ye,0.44,0.55)),Ae("h-h",a(xt,0.06,0.92),-16);Ae("h-d",a(ye,0.64,0.88),-16),Ae("h-c",t(i(ye,0.93,0.97)));let Vt=ye>0.95;if(ae("h-c")._cta!==Vt)ae("h-c")._cta=Vt,r("h-c").querySelectorAll(".endcta,.follow").forEach((q)=>q.style.pointerEvents=Vt?"auto":"none");if(i0.forEach((q)=>{let Ne=fe[q.id]??0;if(Ne>0.05&&!q.on)q.on=!0,s0(q);else if(Ne<0.01)q.on=!1}),r0.forEach((q)=>{let Ne=fe[q.id]??0;if(Ne>0.05&&!q.on)q.on=!0,Lf(q.b,q.text,0.7);else if(Ne<0.01)q.on=!1}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([q,Ne,Ee],je)=>{let mt=fe[q]??0;if(mt<0.01)return sa(ia[je],0,0,0);let Et=ra[q],Qt=[Ee?Et.l+Et.w-34:Et.l+34,Et.t+(1-mt)*16];sa(ia[je],Qt,o0(l0(Ps[Ne].mesh,Ps[Ne].w,Ps[Ne].h),Qt[0],Qt[1]),mt)}),ua>0.01&&oi>=0){let q=Ph(Zr[oi].card,0,-fn/2);sa(ia[3],[le/2,ra.bk.t-6],[q[0],q[1]+4],ua)}else sa(ia[3],0,0,0);if(ha>0.01&&Yr&&Yr.grp.visible)sa(ia[4],[ra.hi.l+ra.hi.w-12,ra.hi.t-4],Ph(Yr.grp,0,0,Yr.top),ha);else sa(ia[4],0,0,0);if(x&&ze<0.8)if(ze<0.06)Un.set("idle",l||Ot>3.3?"Heads or tails? Scroll!":"");else if(ze<0.43)Un.set("happy","Don't guess. Learn!");else if(ze<0.6)Un.set("idle","");else Un.set("happy","Real gold prices!");else if(w.bottom<innerHeight*0.6)Un.set("idle","");else if(it>0.3)Un.set("happy","Real gold candles, in 3D!");else if(ye<0.04)Un.set("idle",l||Ot>3.3?"Hi, I'm Ice! Scroll down":"");else if(dn>0.3)Un.set("happy","Lessons come to your phone");else if(pn>0.3)Un.set("idle","Real prices, real lessons");else if(jt>0.3)Un.set("happy","Practise on demo first!");else if(ye>0.92)Un.set("hello","");else Un.set("idle","");Me("hint",ye<0.02&&Ot>1.6?1:0);let gn=(Qe*100).toFixed(1)+"%";if(ae("prog")._w!==gn)ae("prog")._w=gn,ae("prog").style.width=gn;pe.uT.value=h,pe.uA.value=x?Gh:Math.max(cs*fr,jt,dn*0.6,it),pe.uK.value.set(bh[0],bh[1],h-Tf),ce.uniforms.uT.value=h,at.render(v)})})();})();

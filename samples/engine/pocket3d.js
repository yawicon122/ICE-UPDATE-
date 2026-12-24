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
(()=>{var f0="188";var d0=0,qf=1,p0=2;var Zl=1,m0=2,jo=3,Qo=0,Mi=1,Ln=2,_r=0,$l=1,zt=2,Yf=3,Zf=4,Bu=5;var el=100,g0=101,v0=102,x0=103,_0=104,y0=200,zu=201,M0=202,ku=203,S0=204,b0=205,w0=206,T0=207,A0=208,E0=209,C0=210,R0=211,P0=212,I0=213,D0=214,L0=0,N0=1,U0=2,$f=3,F0=4,O0=5,B0=6,z0=7,k0=0,G0=1,H0=2,ks=0,Jl=1,Kl=2,jl=3,Ql=4,ec=5,tc=6,Za=7;var $a=301,na=302,nc=303,ic=304,W0=1000,Gu=1001,V0=1002,Yi=1003,Hu=1004;var Jf=1005;var Un=1006,X0=1007;var ia=1008;var bs=1009,q0=1010,Y0=1011,sc=1012,Kf=1013,sa=1014,Gs=1015,Nn=1016,jf=1017,Qf=1018,Ja=1020,Z0=35902,$0=35899,J0=1021,K0=1022,yr=1023,Ka=1026,Mr=1027,j0=1028,ed=1029,ja=1030,td=1031;var nd=1033,Wu=33776,Vu=33777,Xu=33778,qu=33779,id=35840,sd=35841,rd=35842,ad=35843,od=36196,ld=37492,cd=37496,ud=37488,hd=37489,Yu=37490,fd=37491,dd=37808,pd=37809,md=37810,gd=37811,vd=37812,xd=37813,_d=37814,yd=37815,Md=37816,Sd=37817,bd=37818,wd=37819,Td=37820,Ad=37821,Ed=36492,Cd=36494,Rd=36495,Pd=36283,Id=36284,Zu=36285,Dd=36286;var Ld=0,Q0=1,Qa="",rc="srgb",Nd="srgb-linear",Ud="linear",yn="srgb";var eg=512,tg=513,ng=514,Fd=515,ig=516,sg=517,Od=518,Bd=519;var Zi=35048;var zd="300 es",kd=2000;function ex(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var tx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")tx.Float16Array=Float16Array;function nx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Vl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function rg(){let e=Vl("canvas");return e.style.display="block",e}var wm={},Jo=null;function Gd(...e){let t="THREE."+e.shift();if(Jo)Jo("log",t,...e);else console.log(t,...e)}function ag(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Bt(...e){e=ag(e);let t="THREE."+e.shift();if(Jo)Jo("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ot(...e){e=ag(e);let t="THREE."+e.shift();if(Jo)Jo("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ts(...e){let t=e.join(" ");if(t in wm)return;wm[t]=!0,Bt(...e)}function og(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var lg={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Sr{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var _i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Du=Math.PI/180,Lu=180/Math.PI;function tl(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_i[e&255]+_i[e>>8&255]+_i[e>>16&255]+_i[e>>24&255]+"-"+_i[t&255]+_i[t>>8&255]+"-"+_i[t>>16&15|64]+_i[t>>24&255]+"-"+_i[n&63|128]+_i[n>>8&255]+"-"+_i[n>>16&255]+_i[n>>24&255]+_i[i&255]+_i[i>>8&255]+_i[i>>16&255]+_i[i>>24&255]).toLowerCase()}function en(e,t,n){return Math.max(t,Math.min(n,e))}function ix(e,t){return(e%t+t)%t}function df(e,t,n){return(1-n)*e+n*t}function $u(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Hd(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sx(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Hd(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function rx(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Hd(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class De{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class br{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let l=n[i+0],o=n[i+1],c=n[i+2],d=n[i+3],f=s[r+0],h=s[r+1],x=s[r+2],v=s[r+3];if(d!==v||l!==f||o!==h||c!==x){let M=l*f+o*h+c*x+d*v;if(M<0)f=-f,h=-h,x=-x,v=-v,M=-M;let m=1-a;if(M<0.9995){let p=Math.acos(M),b=Math.sin(p);m=Math.sin(m*p)/b,a=Math.sin(a*p)/b,l=l*m+f*a,o=o*m+h*a,c=c*m+x*a,d=d*m+v*a}else{l=l*m+f*a,o=o*m+h*a,c=c*m+x*a,d=d*m+v*a;let p=1/Math.sqrt(l*l+o*o+c*c+d*d);l*=p,o*=p,c*=p,d*=p}}e[t]=l,e[t+1]=o,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],l=n[i+1],o=n[i+2],c=n[i+3],d=s[r],f=s[r+1],h=s[r+2],x=s[r+3];return e[t]=a*x+c*d+l*h-o*f,e[t+1]=l*x+c*f+o*d-a*h,e[t+2]=o*x+c*h+a*f-l*d,e[t+3]=c*x-a*d-l*f-o*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:l}=Math,o=a(n/2),c=a(i/2),d=a(s/2),f=l(n/2),h=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=f*c*d+o*h*x,this._y=o*h*d-f*c*x,this._z=o*c*x+f*h*d,this._w=o*c*d-f*h*x;break;case"YXZ":this._x=f*c*d+o*h*x,this._y=o*h*d-f*c*x,this._z=o*c*x-f*h*d,this._w=o*c*d+f*h*x;break;case"ZXY":this._x=f*c*d-o*h*x,this._y=o*h*d+f*c*x,this._z=o*c*x+f*h*d,this._w=o*c*d-f*h*x;break;case"ZYX":this._x=f*c*d-o*h*x,this._y=o*h*d+f*c*x,this._z=o*c*x-f*h*d,this._w=o*c*d+f*h*x;break;case"YZX":this._x=f*c*d+o*h*x,this._y=o*h*d+f*c*x,this._z=o*c*x-f*h*d,this._w=o*c*d-f*h*x;break;case"XZY":this._x=f*c*d-o*h*x,this._y=o*h*d-f*c*x,this._z=o*c*x+f*h*d,this._w=o*c*d+f*h*x;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],d=t[10],f=n+a+d;if(f>0){let h=0.5/Math.sqrt(f+1);this._w=0.25/h,this._x=(c-l)*h,this._y=(s-o)*h,this._z=(r-i)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(c-l)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+o)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(s-o)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(r-i)/h,this._x=(s+o)/h,this._y=(l+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:l,_z:o,_w:c}=t;return this._x=n*c+r*a+i*o-s*l,this._y=i*c+r*l+s*a-n*o,this._z=s*c+r*o+n*l-i*a,this._w=r*c-n*a-i*l-s*o,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let l=1-t;if(a<0.9995){let o=Math.acos(a),c=Math.sin(o);l=Math.sin(l*o)/c,t=Math.sin(t*o)/c,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:l}=e,o=2*(r*i-a*n),c=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+l*o+r*d-a*c,this.y=n+l*c+a*o-s*d,this.z=i+l*d+s*c-r*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:l}=t;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var pf=new F,Tm=new br;class $t{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,l,o){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,l,o)}set(e,t,n,i,s,r,a,l,o){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],l=n[6],o=n[1],c=n[4],d=n[7],f=n[2],h=n[5],x=n[8],v=i[0],M=i[3],m=i[6],p=i[1],b=i[4],E=i[7],C=i[2],P=i[5],I=i[8];return s[0]=r*v+a*p+l*C,s[3]=r*M+a*b+l*P,s[6]=r*m+a*E+l*I,s[1]=o*v+c*p+d*C,s[4]=o*M+c*b+d*P,s[7]=o*m+c*E+d*I,s[2]=f*v+h*p+x*C,s[5]=f*M+h*b+x*P,s[8]=f*m+h*E+x*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],o=e[7],c=e[8];return t*r*c-t*a*o-n*s*c+n*a*l+i*s*o-i*r*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],o=e[7],c=e[8],d=c*r-a*o,f=a*l-c*s,h=o*s-r*l,x=t*d+n*f+i*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=d*v,e[1]=(i*o-c*n)*v,e[2]=(a*n-i*r)*v,e[3]=f*v,e[4]=(c*t-i*l)*v,e[5]=(i*s-a*t)*v,e[6]=h*v,e[7]=(n*l-o*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let l=Math.cos(s),o=Math.sin(s);return this.set(n*l,n*o,-n*(l*r+o*a)+r+e,-i*o,i*l,-i*(-o*r+l*a)+a+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mf.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mf.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mf.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var mf=new $t,Am=new $t().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Em=new $t().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ax(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=$o(s.r),s.g=$o(s.g),s.b=$o(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Am,fromXYZ:Em,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Am,fromXYZ:Em,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var on=ax();function vr(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function $o(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Uo;class Wd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Uo===void 0)Uo=Vl("canvas");Uo.width=e.width,Uo.height=e.height;let i=Uo.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Uo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=vr(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(vr(t[n]/255)*255);else t[n]=vr(t[n]);return{data:t,width:e.width,height:e.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var ox=0;class ac{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=tl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(gf(i[r].image));else s.push(gf(i[r]))}else s=gf(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function gf(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Wd.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Bt("Texture: Unable to serialize Texture."),{}}var lx=0,vf=new F;class ni extends Sr{constructor(e=ni.DEFAULT_IMAGE,t=ni.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,l=1009,o=ni.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=tl(),this.name="",this.source=new ac(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vf).x}get height(){return this.source.getSize(vf).y}get depth(){return this.source.getSize(vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Bt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Bt(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=300;ni.DEFAULT_ANISOTROPY=1;class Zt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=en(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,l=e.elements,o=l[0],c=l[4],d=l[8],f=l[1],h=l[5],x=l[9],v=l[2],M=l[6],m=l[10];if(Math.abs(c-f)<0.01&&Math.abs(d-v)<0.01&&Math.abs(x-M)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(d+v)<0.1&&Math.abs(x+M)<0.1&&Math.abs(o+h+m-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(o+1)/2,E=(h+1)/2,C=(m+1)/2,P=(c+f)/4,I=(d+v)/4,g=(x+M)/4;if(b>E&&b>C)if(b<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(b),i=P/n,s=I/n;else if(E>C)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=P/i,s=g/i;else if(C<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(C),n=I/s,i=g/s;return this.set(n,i,s,t),this}let p=Math.sqrt((M-x)*(M-x)+(d-v)*(d-v)+(f-c)*(f-c));if(Math.abs(p)<0.001)p=1;return this.x=(M-x)/p,this.y=(d-v)/p,this.z=(f-c)/p,this.w=Math.acos((o+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this.w=en(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this.w=en(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vd extends Sr{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ni({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;if(l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=l.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ac(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Vd{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Ju extends ni{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xd extends ni{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class sn{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,l,o,c,d,f,h,x,v,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,l,o,c,d,f,h,x,v,M)}set(e,t,n,i,s,r,a,l,o,c,d,f,h,x,v,M){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=o,m[6]=c,m[10]=d,m[14]=f,m[3]=h,m[7]=x,m[11]=v,m[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sn().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Fo.setFromMatrixColumn(e,0).length(),s=1/Fo.setFromMatrixColumn(e,1).length(),r=1/Fo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),o=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=r*c,h=r*d,x=a*c,v=a*d;t[0]=l*c,t[4]=-l*d,t[8]=o,t[1]=h+x*o,t[5]=f-v*o,t[9]=-a*l,t[2]=v-f*o,t[6]=x+h*o,t[10]=r*l}else if(e.order==="YXZ"){let f=l*c,h=l*d,x=o*c,v=o*d;t[0]=f+v*a,t[4]=x*a-h,t[8]=r*o,t[1]=r*d,t[5]=r*c,t[9]=-a,t[2]=h*a-x,t[6]=v+f*a,t[10]=r*l}else if(e.order==="ZXY"){let f=l*c,h=l*d,x=o*c,v=o*d;t[0]=f-v*a,t[4]=-r*d,t[8]=x+h*a,t[1]=h+x*a,t[5]=r*c,t[9]=v-f*a,t[2]=-r*o,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let f=r*c,h=r*d,x=a*c,v=a*d;t[0]=l*c,t[4]=x*o-h,t[8]=f*o+v,t[1]=l*d,t[5]=v*o+f,t[9]=h*o-x,t[2]=-o,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,h=r*o,x=a*l,v=a*o;t[0]=l*c,t[4]=v-f*d,t[8]=x*d+h,t[1]=d,t[5]=r*c,t[9]=-a*c,t[2]=-o*c,t[6]=h*d+x,t[10]=f-v*d}else if(e.order==="XZY"){let f=r*l,h=r*o,x=a*l,v=a*o;t[0]=l*c,t[4]=-d,t[8]=o*c,t[1]=f*d+v,t[5]=r*c,t[9]=h*d-x,t[2]=x*d-h,t[6]=a*c,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cx,e,ux)}lookAt(e,t,n){let i=this.elements;if(Xi.subVectors(e,t),Xi.lengthSq()===0)Xi.z=1;if(Xi.normalize(),jr.crossVectors(n,Xi),jr.lengthSq()===0){if(Math.abs(n.z)===1)Xi.x+=0.0001;else Xi.z+=0.0001;Xi.normalize(),jr.crossVectors(n,Xi)}return jr.normalize(),Kc.crossVectors(Xi,jr),i[0]=jr.x,i[4]=Kc.x,i[8]=Xi.x,i[1]=jr.y,i[5]=Kc.y,i[9]=Xi.y,i[2]=jr.z,i[6]=Kc.z,i[10]=Xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],l=n[8],o=n[12],c=n[1],d=n[5],f=n[9],h=n[13],x=n[2],v=n[6],M=n[10],m=n[14],p=n[3],b=n[7],E=n[11],C=n[15],P=i[0],I=i[4],g=i[8],T=i[12],D=i[1],G=i[5],B=i[9],V=i[13],z=i[2],X=i[6],fe=i[10],U=i[14],k=i[3],L=i[7],ie=i[11],me=i[15];return s[0]=r*P+a*D+l*z+o*k,s[4]=r*I+a*G+l*X+o*L,s[8]=r*g+a*B+l*fe+o*ie,s[12]=r*T+a*V+l*U+o*me,s[1]=c*P+d*D+f*z+h*k,s[5]=c*I+d*G+f*X+h*L,s[9]=c*g+d*B+f*fe+h*ie,s[13]=c*T+d*V+f*U+h*me,s[2]=x*P+v*D+M*z+m*k,s[6]=x*I+v*G+M*X+m*L,s[10]=x*g+v*B+M*fe+m*ie,s[14]=x*T+v*V+M*U+m*me,s[3]=p*P+b*D+E*z+C*k,s[7]=p*I+b*G+E*X+C*L,s[11]=p*g+b*B+E*fe+C*ie,s[15]=p*T+b*V+E*U+C*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],l=e[9],o=e[13],c=e[2],d=e[6],f=e[10],h=e[14],x=e[3],v=e[7],M=e[11],m=e[15],p=l*h-o*f,b=a*h-o*d,E=a*f-l*d,C=r*h-o*c,P=r*f-l*c,I=r*d-a*c;return t*(v*p-M*b+m*E)-n*(x*p-M*C+m*P)+i*(x*b-v*C+m*I)-s*(x*E-v*P+M*I)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],l=e[2],o=e[6],c=e[10];return t*(r*c-a*o)-n*(s*c-a*l)+i*(s*o-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],o=e[7],c=e[8],d=e[9],f=e[10],h=e[11],x=e[12],v=e[13],M=e[14],m=e[15],p=t*a-n*r,b=t*l-i*r,E=t*o-s*r,C=n*l-i*a,P=n*o-s*a,I=i*o-s*l,g=c*v-d*x,T=c*M-f*x,D=c*m-h*x,G=d*M-f*v,B=d*m-h*v,V=f*m-h*M,z=p*V-b*B+E*G+C*D-P*T+I*g;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/z;return e[0]=(a*V-l*B+o*G)*X,e[1]=(i*B-n*V-s*G)*X,e[2]=(v*I-M*P+m*C)*X,e[3]=(f*P-d*I-h*C)*X,e[4]=(l*D-r*V-o*T)*X,e[5]=(t*V-i*D+s*T)*X,e[6]=(M*E-x*I-m*b)*X,e[7]=(c*I-f*E+h*b)*X,e[8]=(r*B-a*D+o*g)*X,e[9]=(n*D-t*B-s*g)*X,e[10]=(x*P-v*E+m*p)*X,e[11]=(d*E-c*P-h*p)*X,e[12]=(a*T-r*G-l*g)*X,e[13]=(t*G-n*T+i*g)*X,e[14]=(v*b-x*C-M*p)*X,e[15]=(c*C-d*b+f*p)*X,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:l}=e,o=s*r,c=s*a;return this.set(o*r+n,o*a-i*l,o*l+i*a,0,o*a+i*l,c*a+n,c*l-i*r,0,o*l-i*a,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:l}=t,o=s+s,c=r+r,d=a+a,f=s*o,h=s*c,x=s*d,v=r*c,M=r*d,m=a*d,p=l*o,b=l*c,E=l*d,{x:C,y:P,z:I}=n;return i[0]=(1-(v+m))*C,i[1]=(h+E)*C,i[2]=(x-b)*C,i[3]=0,i[4]=(h-E)*P,i[5]=(1-(f+m))*P,i[6]=(M+p)*P,i[7]=0,i[8]=(x+b)*I,i[9]=(M-p)*I,i[10]=(1-(f+v))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Fo.set(i[0],i[1],i[2]).length(),a=Fo.set(i[4],i[5],i[6]).length(),l=Fo.set(i[8],i[9],i[10]).length();if(s<0)r=-r;_s.copy(this);let o=1/r,c=1/a,d=1/l;return _s.elements[0]*=o,_s.elements[1]*=o,_s.elements[2]*=o,_s.elements[4]*=c,_s.elements[5]*=c,_s.elements[6]*=c,_s.elements[8]*=d,_s.elements[9]*=d,_s.elements[10]*=d,t.setFromRotationMatrix(_s),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,r,a=2000,l=!1){let o=this.elements,c=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),x,v;if(l)x=s/(r-s),v=r*s/(r-s);else if(a===2000)x=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)x=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=d,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=x,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,l=!1){let o=this.elements,c=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i),x,v;if(l)x=1/(r-s),v=r/(r-s);else if(a===2000)x=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)x=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=d,o[9]=0,o[13]=h,o[2]=0,o[6]=0,o[10]=x,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Fo=new F,_s=new sn,cx=new F(0,0,0),ux=new F(1,1,1),jr=new F,Kc=new F,Xi=new F,Cm=new sn,Rm=new br;class xr{constructor(e=0,t=0,n=0,i=xr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],l=i[1],o=i[5],c=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(en(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,o),this._z=0;break;case"YXZ":if(this._x=Math.asin(-en(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(l,o);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(en(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-d,h),this._z=Math.atan2(-r,o);else this._y=0,this._z=Math.atan2(l,s);break;case"ZYX":if(this._y=Math.asin(-en(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(f,h),this._z=Math.atan2(l,s);else this._x=0,this._z=Math.atan2(-r,o);break;case"YZX":if(this._z=Math.asin(en(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(-c,o),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-en(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,o),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Cm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xr.DEFAULT_ORDER="XYZ";class oc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var hx=0,Pm=new F,Oo=new br,fr=new sn,jc=new F,Nl=new F,fx=new F,dx=new br,Im=new F(1,0,0),Dm=new F(0,1,0),Lm=new F(0,0,1),Nm={type:"added"},px={type:"removed"},Bo={type:"childadded",child:null},xf={type:"childremoved",child:null},_f=!0,yf=!0;class Zn extends Sr{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zn.DEFAULT_UP.clone();let e=new F,t=new xr,n=new br,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sn},normalMatrix:{value:new $t}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=_f,this.matrixWorldAutoUpdate=yf,this.matrixWorldNeedsUpdate=!1,this.layers=new oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.premultiply(Oo),this}rotateX(e){return this.rotateOnAxis(Im,e)}rotateY(e){return this.rotateOnAxis(Dm,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,t){return Pm.copy(e).applyQuaternion(this.quaternion),this.position.add(Pm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Im,e)}translateY(e){return this.translateOnAxis(Dm,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)jc.copy(e);else jc.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)fr.lookAt(Nl,jc,this.up);else fr.lookAt(jc,Nl,this.up);if(this.quaternion.setFromRotationMatrix(fr),i)fr.extractRotation(i.matrixWorld),Oo.setFromRotationMatrix(fr),this.quaternion.premultiply(Oo.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ot("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nm),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null;else Ot("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(px),xf.child=e,this.dispatchEvent(xf),xf.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld);return e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nm),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,e,fx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,dx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,l){if(a[l.uuid]===void 0)a[l.uuid]=l.toJSON(e);return l.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let o=0,c=l.length;o<c;o++){let d=l[o];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,o=this.material.length;l<o;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),o=r(e.textures),c=r(e.images),d=r(e.shapes),f=r(e.skeletons),h=r(e.animations),x=r(e.nodes);if(a.length>0)n.geometries=a;if(l.length>0)n.materials=l;if(o.length>0)n.textures=o;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(f.length>0)n.skeletons=f;if(h.length>0)n.animations=h;if(x.length>0)n.nodes=x}return n.object=i,n;function r(a){let l=[];for(let o in a){let c=a[o];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_f}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_f=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yf=e}}Zn.DEFAULT_UP=new F(0,1,0);class Yn extends Zn{constructor(){super();this.isGroup=!0,this.type="Group"}}var mx={type:"move"};class lc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){r=!0;for(let v of e.hand.values()){let M=t.getJointPose(v,n),m=this._getHandJoint(o,v);if(M!==null)m.matrix.fromArray(M.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=M.radius;m.visible=M!==null}let c=o.joints["index-finger-tip"],d=o.joints["thumb-tip"],f=c.position.distanceTo(d.position),h=0.02,x=0.005;if(o.inputState.pinching&&f>h+x)o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!o.inputState.pinching&&f<=h-x)o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(l!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity)l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity);else l.hasLinearVelocity=!1;if(s.angularVelocity)l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity);else l.hasAngularVelocity=!1;if(l.eventsEnabled)l.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(mx)}}}if(a!==null)a.visible=i!==null;if(l!==null)l.visible=s!==null;if(o!==null)o.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var cg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Mf(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class ct{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,on.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=on.workingColorSpace){return this.r=e,this.g=t,this.b=n,on.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=on.workingColorSpace){if(e=ix(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Mf(r,s,e+0.3333333333333333),this.g=Mf(r,s,e),this.b=Mf(r,s,e-0.3333333333333333)}return on.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Bt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Bt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Bt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=cg[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Bt("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=$o(e.r),this.g=$o(e.g),this.b=$o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return on.workingToColorSpace(yi.copy(this),e),Math.round(en(yi.r*255,0,255))*65536+Math.round(en(yi.g*255,0,255))*256+Math.round(en(yi.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=on.workingColorSpace){on.workingToColorSpace(yi.copy(this),t);let{r:n,g:i,b:s}=yi,r=Math.max(n,i,s),a=Math.min(n,i,s),l,o,c=(a+r)/2;if(a===r)l=0,o=0;else{let d=r-a;switch(o=c<=0.5?d/(r+a):d/(2-r-a),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=o,e.l=c,e}getRGB(e,t=on.workingColorSpace){return on.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e="srgb"){on.workingToColorSpace(yi.copy(this),e);let{r:t,g:n,b:i}=yi;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(ys),e.getHSL(Ga),ys.s===0)ys.h=Ga.h;if(Ga.s===0)Ga.h=ys.h;let n=df(ys.h,Ga.h,t),i=df(ys.s,Ga.s,t),s=df(ys.l,Ga.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var yi=new ct;ct.NAMES=cg;class ns extends Zn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Ms=new F,dr=new F,Sf=new F,pr=new F,zo=new F,ko=new F,Um=new F,bf=new F,wf=new F,Tf=new F,Af=new Zt,Ef=new Zt,Cf=new Zt;class Os{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ms.subVectors(e,t),i.cross(Ms);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ms.subVectors(i,t),dr.subVectors(n,t),Sf.subVectors(e,t);let r=Ms.dot(Ms),a=Ms.dot(dr),l=Ms.dot(Sf),o=dr.dot(dr),c=dr.dot(Sf),d=r*o-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(o*l-a*c)*f,x=(r*c-a*l)*f;return s.set(1-h-x,x,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,pr)===null)return!1;return pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,n,i,s,r,a,l){if(this.getBarycoord(e,t,n,i,pr)===null){if(l.x=0,l.y=0,"z"in l)l.z=0;if("w"in l)l.w=0;return null}return l.setScalar(0),l.addScaledVector(s,pr.x),l.addScaledVector(r,pr.y),l.addScaledVector(a,pr.z),l}static getInterpolatedAttribute(e,t,n,i,s,r){return Af.setScalar(0),Ef.setScalar(0),Cf.setScalar(0),Af.fromBufferAttribute(e,t),Ef.fromBufferAttribute(e,n),Cf.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Af,s.x),r.addScaledVector(Ef,s.y),r.addScaledVector(Cf,s.z),r}static isFrontFacing(e,t,n,i){return Ms.subVectors(n,t),dr.subVectors(e,t),Ms.cross(dr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ms.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Ms.cross(dr).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Os.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Os.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Os.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Os.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Os.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;zo.subVectors(i,n),ko.subVectors(s,n),bf.subVectors(e,n);let l=zo.dot(bf),o=ko.dot(bf);if(l<=0&&o<=0)return t.copy(n);wf.subVectors(e,i);let c=zo.dot(wf),d=ko.dot(wf);if(c>=0&&d<=c)return t.copy(i);let f=l*d-c*o;if(f<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),t.copy(n).addScaledVector(zo,r);Tf.subVectors(e,s);let h=zo.dot(Tf),x=ko.dot(Tf);if(x>=0&&h<=x)return t.copy(s);let v=h*o-l*x;if(v<=0&&o>=0&&x<=0)return a=o/(o-x),t.copy(n).addScaledVector(ko,a);let M=c*x-h*d;if(M<=0&&d-c>=0&&h-x>=0)return Um.subVectors(s,i),a=(d-c)/(d-c+(h-x)),t.copy(i).addScaledVector(Um,a);let m=1/(M+v+f);return r=v*m,a=f*m,t.copy(n).addScaledVector(zo,r).addScaledVector(ko,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wr{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ss.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Ss);else Ss.fromBufferAttribute(s,r);Ss.applyMatrix4(e.matrixWorld),this.expandByPoint(Ss)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Qc.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Qc.copy(n.boundingBox)}Qc.applyMatrix4(e.matrixWorld),this.union(Qc)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Ss),Ss.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ul),eu.subVectors(this.max,Ul),Go.subVectors(e.a,Ul),Ho.subVectors(e.b,Ul),Wo.subVectors(e.c,Ul),!Rf(gx,Go,Ho,Wo,eu))return!1;Qr.subVectors(Ho,Go),ea.subVectors(Wo,Ho),Ha.subVectors(Go,Wo);let t=[0,-Qr.z,Qr.y,0,-ea.z,ea.y,0,-Ha.z,Ha.y,Qr.z,0,-Qr.x,ea.z,0,-ea.x,Ha.z,0,-Ha.x,-Qr.y,Qr.x,0,-ea.y,ea.x,0,-Ha.y,Ha.x,0];if(!Rf(t,Go,Ho,Wo,eu))return!1;return tu.crossVectors(Qr,ea),t=[tu.x,tu.y,tu.z],Rf(t,Go,Ho,Wo,eu)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ss).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Ss).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var mr=[new F,new F,new F,new F,new F,new F,new F,new F],Ss=new F,Qc=new wr,Go=new F,Ho=new F,Wo=new F,Qr=new F,ea=new F,Ha=new F,Ul=new F,eu=new F,tu=new F,Wa=new F,gx=[1,0,0,0,1,0,0,0,1];function Rf(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Wa.fromArray(e,r);let l=s.x*Math.abs(Wa.x)+s.y*Math.abs(Wa.y)+s.z*Math.abs(Wa.z),o=t.dot(Wa),c=n.dot(Wa),d=i.dot(Wa);if(Math.max(-Math.max(o,c,d),Math.min(o,c,d))>l)return!1}return!0}var Kn=new F,nu=new De,vx=0;class zs extends Sr{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Hd(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix3(e),this.setXY(t,nu.x,nu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rx(e,this.array)}}class Ku extends zs{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ju extends zs{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends zs{constructor(e,t,n){super(new Float32Array(e),t,n)}}var xx=new wr,Fl=new F,Pf=new F;class Tr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else xx.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fl.subVectors(e,this.center);let t=Fl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Fl,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fl.copy(e.center).add(Pf)),this.expandByPoint(Fl.copy(e.center).sub(Pf));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var _x=0,es=new sn,If=new Zn,Vo=new F,qi=new wr,Ol=new wr,Ns=new F,iu=new F,su=new F;class rn extends Sr{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((ex(e))?ju:Ku)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new $t().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return es.makeRotationFromQuaternion(e),this.applyMatrix4(es),this}rotateX(e){return es.makeRotationX(e),this.applyMatrix4(es),this}rotateY(e){return es.makeRotationY(e),this.applyMatrix4(es),this}rotateZ(e){return es.makeRotationZ(e),this.applyMatrix4(es),this}translate(e,t,n){return es.makeTranslation(e,t,n),this.applyMatrix4(es),this}scale(e,t,n){return es.makeScale(e,t,n),this.applyMatrix4(es),this}lookAt(e){return If.lookAt(e),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new wr;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(qi.setFromBufferAttribute(s),this.morphTargetsRelative)iu.addVectors(this.boundingBox.min,qi.min),su.addVectors(this.boundingBox.max,qi.max),this.boundingBox.expandByPoint(iu),this.boundingBox.expandByPoint(su);else this.boundingBox.expandByPoint(qi.min),this.boundingBox.expandByPoint(qi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Tr;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(qi.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Ol.setFromBufferAttribute(a),this.morphTargetsRelative)iu.addVectors(qi.min,Ol.min),su.addVectors(qi.max,Ol.max),qi.expandByPoint(iu),qi.expandByPoint(su);else qi.expandByPoint(Ol.min),qi.expandByPoint(Ol.max)}qi.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Ns.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ns));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],l=this.morphTargetsRelative;for(let o=0,c=a.count;o<c;o++){if(Ns.fromBufferAttribute(a,o),l)Vo.fromBufferAttribute(e,o),Ns.add(Vo);i=Math.max(i,n.distanceToSquared(Ns))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new zs(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],l=[],o=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new F,l[T]=new F;let c=new F,d=new F,f=new F,h=new De,x=new De,v=new De,M=new F,m=new F;function p(T,D,G){o[T]=o[D]=o[G]=1,c.fromBufferAttribute(n,T),d.fromBufferAttribute(n,D),f.fromBufferAttribute(n,G),h.fromBufferAttribute(s,T),x.fromBufferAttribute(s,D),v.fromBufferAttribute(s,G),d.sub(c),f.sub(c),x.sub(h),v.sub(h);let B=1/(x.x*v.y-v.x*x.y);if(!isFinite(B))return;M.copy(d).multiplyScalar(v.y).addScaledVector(f,-x.y).multiplyScalar(B),m.copy(f).multiplyScalar(x.x).addScaledVector(d,-v.x).multiplyScalar(B),a[T].add(M),a[D].add(M),a[G].add(M),l[T].add(m),l[D].add(m),l[G].add(m)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let T=0,D=b.length;T<D;++T){let G=b[T],{start:B,count:V}=G;for(let z=B,X=Math.min(e.count,B+V);z<X;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let E=new F,C=new F,P=new F,I=new F;function g(T){P.fromBufferAttribute(i,T),I.copy(P);let D=a[T];if(E.copy(D),E.sub(P.multiplyScalar(P.dot(D))).normalize(),E.lengthSq()===0){if(Math.abs(I.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(I,E).normalize()}C.crossVectors(I,D);let B=C.dot(l[T])<0?-1:1;r.setXYZW(T,E.x,E.y,E.z,B)}for(let T=0,D=n.count;T<D;++T)if(o[T])g(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zs(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new F,s=new F,r=new F,a=new F,l=new F,o=new F,c=new F,d=new F;if(e)for(let f=0,h=e.count;f<h;f+=3){let x=e.getX(f+0),v=e.getX(f+1),M=e.getX(f+2);i.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),o.fromBufferAttribute(n,M),a.add(c),l.add(c),o.add(c),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(M,o.x,o.y,o.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ns.fromBufferAttribute(e,t),Ns.normalize(),e.setXYZ(t,Ns.x,Ns.y,Ns.z)}toNonIndexed(){function e(a,l){let{array:o,itemSize:c,normalized:d}=a,f=new o.constructor(l.length*c),h=0,x=0;for(let v=0,M=l.length;v<M;v++){if(a.isInterleavedBufferAttribute)h=l[v]*a.data.stride+a.offset;else h=l[v]*c;for(let m=0;m<c;m++)f[x++]=o[h++]}return new zs(f,c,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new rn,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],o=e(l,n);t.setAttribute(a,o)}let s=this.morphAttributes;for(let a in s){let l=[],o=s[a];for(let c=0,d=o.length;c<d;c++){let f=o[c],h=e(f,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let o=r[a];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)if(l[o]!==void 0)e[o]=l[o];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let l in n){let o=n[l];e.data.attributes[l]=o.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],c=[];for(let d=0,f=o.length;d<f;d++){let h=o[d];c.push(h.toJSON(e.data))}if(c.length>0)i[l]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let o in i){let c=i[o];this.setAttribute(o,c.clone(t))}let s=e.morphAttributes;for(let o in s){let c=[],d=s[o];for(let f=0,h=d.length;f<h;f++)c.push(d[f].clone(t));this.morphAttributes[o]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let o=0,c=r.length;o<c;o++){let d=r[o];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let l=e.boundingSphere;if(l!==null)this.boundingSphere=l.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Df=new F,yx=new F,Mx=new $t;class Fs{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Df.subVectors(n,t).cross(yx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Df),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mx.getNormalMatrix(e),i=this.coplanarPoint(Df).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Sx=0;class Ar extends Sr{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=tl(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Bt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Bt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new ct().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Fs().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new De().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var gr=new F,Lf=new F,ru=new F,au=new F;class nl{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Lf.copy(e).add(t).multiplyScalar(0.5),ru.copy(t).sub(e).normalize(),au.copy(this.origin).sub(Lf);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ru),a=au.dot(this.direction),l=-au.dot(ru),o=au.lengthSq(),c=Math.abs(1-r*r),d,f,h,x;if(c>0)if(d=r*l-a,f=r*a-l,x=s*c,d>=0)if(f>=-x)if(f<=x){let v=1/c;d*=v,f*=v,h=d*(d+r*f+2*a)+f*(r*d+f+2*l)+o}else f=s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*l)+o;else f=-s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*l)+o;else if(f<=-x)d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+o;else if(f<=x)d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+o;else d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+o;else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*l)+o;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(Lf).addScaledVector(ru,f);return h}intersectSphere(e,t){if(e.radius<0)return null;gr.subVectors(e.center,this.origin);let n=gr.dot(this.direction),i=gr.dot(gr)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,l=n+r;if(l<0)return null;if(a<0)return this.at(l,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,l,o=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;if(o>=0)n=(e.min.x-f.x)*o,i=(e.max.x-f.x)*o;else n=(e.max.x-f.x)*o,i=(e.min.x-f.x)*o;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d;else a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d;if(n>l||a>i)return null;if(a>n||n!==n)n=a;if(l<i||i!==i)i=l;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:l,y:o,z:c}=a,d=e.x-r.x,f=e.y-r.y,h=e.z-r.z,x=t.x-r.x,v=t.y-r.y,M=t.z-r.z,m=n.x-r.x,p=n.y-r.y,b=n.z-r.z,E=Math.abs(l),C=Math.abs(o),P=Math.abs(c),I,g,T,D,G,B,V,z,X,fe,U,k;if(E>=C&&E>=P)if(T=l,B=d,X=x,k=m,l>=0)I=o,g=c,D=f,G=h,V=v,z=M,fe=p,U=b;else I=c,g=o,D=h,G=f,V=M,z=v,fe=b,U=p;else if(C>=P)if(T=o,B=f,X=v,k=p,o>=0)I=c,g=l,D=h,G=d,V=M,z=x,fe=b,U=m;else I=l,g=c,D=d,G=h,V=x,z=M,fe=m,U=b;else if(T=c,B=h,X=M,k=b,c>=0)I=l,g=o,D=d,G=f,V=x,z=v,fe=m,U=p;else I=o,g=l,D=f,G=d,V=v,z=x,fe=p,U=m;if(T===0)return null;let L=I/T,ie=g/T,me=1/T,Re=D-L*B,ce=G-ie*B,q=V-L*X,se=z-ie*X,ge=fe-L*k,xe=U-ie*k,Ue=ge*se-xe*q,Pe=Re*xe-ce*ge,Ve=q*ce-se*Re;if(i){if(Ue<0||Pe<0||Ve<0)return null}else if((Ue<0||Pe<0||Ve<0)&&(Ue>0||Pe>0||Ve>0))return null;let Y=Ue+Pe+Ve;if(Y===0)return null;let re=me*(Ue*B+Pe*X+Ve*k);if(Y>0?re<0:re>0)return null;return this.at(re/Y,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt extends Ar{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Fm=new sn,Va=new nl,ou=new Tr,Om=new F,lu=new F,cu=new F,uu=new F,Bm=new F,zm=new F,km=new F,hu=new De,fu=new De,du=new De,Nf=new Zt,pu=new Zt,Gm=new F,mu=new F;class Ge extends Zn{constructor(e=new rn,t=new Qt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){pu.setScalar(0);for(let o=0,c=r.length;o<c;o++){let d=l[o];if(d===0)continue;if(Nf.fromBufferAttribute(r[o],t),a)pu.addScaledVector(Nf,d);else pu.addScaledVector(Nf.sub(n),d)}n.add(pu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ou.copy(n.boundingSphere),ou.applyMatrix4(s),Va.copy(e.ray).recast(e.near),ou.containsPoint(Va.origin)===!1){if(Va.intersectSphere(ou,Om)===null)return;if(Va.origin.distanceToSquared(Om)>(e.far-e.near)**2)return}if(Fm.copy(s).invert(),Va.copy(e.ray).applyMatrix4(Fm),n.boundingBox!==null){if(Va.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Va)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,o=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:f,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let x=0,v=f.length;x<v;x++){let M=f[x],m=r[M.materialIndex],p=Math.max(M.start,h.start),b=Math.min(a.count,Math.min(M.start+M.count,h.start+h.count));for(let E=p,C=b;E<C;E+=3){let P=a.getX(E),I=a.getX(E+1),g=a.getX(E+2);if(i=gu(this,m,e,n,o,c,d,P,I,g),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=M.materialIndex,t.push(i)}}else{let x=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let M=x,m=v;M<m;M+=3){let p=a.getX(M),b=a.getX(M+1),E=a.getX(M+2);if(i=gu(this,r,e,n,o,c,d,p,b,E),i)i.faceIndex=Math.floor(M/3),t.push(i)}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,v=f.length;x<v;x++){let M=f[x],m=r[M.materialIndex],p=Math.max(M.start,h.start),b=Math.min(l.count,Math.min(M.start+M.count,h.start+h.count));for(let E=p,C=b;E<C;E+=3){let P=E,I=E+1,g=E+2;if(i=gu(this,m,e,n,o,c,d,P,I,g),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=M.materialIndex,t.push(i)}}else{let x=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let M=x,m=v;M<m;M+=3){let p=M,b=M+1,E=M+2;if(i=gu(this,r,e,n,o,c,d,p,b,E),i)i.faceIndex=Math.floor(M/3),t.push(i)}}}}function bx(e,t,n,i,s,r,a,l){let o;if(t.side===1)o=i.intersectTriangle(a,r,s,!0,l);else o=i.intersectTriangle(s,r,a,t.side===0,l);if(o===null)return null;mu.copy(l),mu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mu);if(c<n.near||c>n.far)return null;return{distance:c,point:mu.clone(),object:e}}function gu(e,t,n,i,s,r,a,l,o,c){e.getVertexAttribute("position",l,lu),e.getVertexAttribute("position",o,cu),e.getVertexAttribute("position",c,uu);let d=bx(e,t,n,i,lu,cu,uu,Gm);if(d){let f=new F;if(Os.getBarycoord(Gm,lu,cu,uu,f),s)e.getVertexAttribute("uv",l,hu),e.getVertexAttribute("uv",o,fu),e.getVertexAttribute("uv",c,du),d.uv=new De().addScaledVector(hu,f.x).addScaledVector(fu,f.y).addScaledVector(du,f.z);if(r)e.getVertexAttribute("uv1",l,hu),e.getVertexAttribute("uv1",o,fu),e.getVertexAttribute("uv1",c,du),d.uv1=new De().addScaledVector(hu,f.x).addScaledVector(fu,f.y).addScaledVector(du,f.z);if(a){if(e.getVertexAttribute("normal",l,Bm),e.getVertexAttribute("normal",o,zm),e.getVertexAttribute("normal",c,km),d.normal=new F().addScaledVector(Bm,f.x).addScaledVector(zm,f.y).addScaledVector(km,f.z),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let h={a:l,b:o,c,normal:new F,materialIndex:0};Os.getNormal(lu,cu,uu,h.normal),d.face=h,d.barycoord=f}return d}class Qu extends ni{constructor(e=null,t=1,n=1,i,s,r,a,l,o=1003,c=1003,d,f){super(null,r,a,l,o,c,i,s,d,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nu extends zs{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Xo=new sn,Hm=new sn,vu=[],Wm=new wr,wx=new sn,Bl=new Ge,zl=new Tr;class Hs extends Ge{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Nu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wx)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new wr;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xo),Wm.copy(e.boundingBox).applyMatrix4(Xo),this.boundingBox.union(Wm)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Tr;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xo),zl.copy(e.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(zl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Bl.geometry=this.geometry,Bl.material=this.material,Bl.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(zl.copy(this.boundingSphere),zl.applyMatrix4(n),e.ray.intersectsSphere(zl)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Xo),Hm.multiplyMatrices(n,Xo),Bl.matrixWorld=Hm,Bl.raycast(e,vu);for(let r=0,a=vu.length;r<a;r++){let l=vu[r];l.instanceId=s,l.object=this,t.push(l)}vu.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Nu(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Qu(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let o=0;o<n.length;o++)r+=n[o];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Xa=new Tr,Tx=new De(0.5,0.5),xu=new F;class qa{constructor(e=new Fs,t=new Fs,n=new Fs,i=new Fs,s=new Fs,r=new Fs){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],l=s[2],o=s[3],c=s[4],d=s[5],f=s[6],h=s[7],x=s[8],v=s[9],M=s[10],m=s[11],p=s[12],b=s[13],E=s[14],C=s[15];if(i[0].setComponents(o-r,h-c,m-x,C-p).normalize(),i[1].setComponents(o+r,h+c,m+x,C+p).normalize(),i[2].setComponents(o+a,h+d,m+v,C+b).normalize(),i[3].setComponents(o-a,h-d,m-v,C-b).normalize(),n)i[4].setComponents(l,f,M,E).normalize(),i[5].setComponents(o-l,h-f,m-M,C-E).normalize();else if(i[4].setComponents(o-l,h-f,m-M,C-E).normalize(),t===2000)i[5].setComponents(o+l,h+f,m+M,C+E).normalize();else if(t===2001)i[5].setComponents(l,f,M,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Xa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Xa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xa)}intersectsSprite(e){Xa.center.set(0,0,0);let t=Tx.distanceTo(e.center);return Xa.radius=0.7071067811865476+t,Xa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xa)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(xu.x=i.normal.x>0?e.max.x:e.min.x,xu.y=i.normal.y>0?e.max.y:e.min.y,xu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Vm=new sn;class eh{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Vm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new qa;n[i].setFromProjectionMatrix(Vm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new qa;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new eh().copy(this)}}class il extends Ar{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Uu=new F,Fu=new F,Xm=new sn,kl=new nl,_u=new Tr,Uf=new F,qm=new F;class qd extends Zn{constructor(e=new rn,t=new il){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Uu.fromBufferAttribute(t,i-1),Fu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Uu.distanceTo(Fu);e.setAttribute("lineDistance",new vt(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(_u.copy(n.boundingSphere),_u.applyMatrix4(i),_u.radius+=s,e.ray.intersectsSphere(_u)===!1)return;Xm.copy(i).invert(),kl.copy(e.ray).applyMatrix4(Xm);let a=s/i.getMaxScaleOnAxis(),l=a*a,o=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),x=Math.min(c.count,r.start+r.count);for(let v=h,M=x-1;v<M;v+=o){let m=c.getX(v),p=c.getX(v+1),b=yu(this,e,kl,l,m,p,v);if(b)t.push(b)}if(this.isLineLoop){let v=c.getX(x-1),M=c.getX(h),m=yu(this,e,kl,l,v,M,x-1);if(m)t.push(m)}}else{let h=Math.max(0,r.start),x=Math.min(f.count,r.start+r.count);for(let v=h,M=x-1;v<M;v+=o){let m=yu(this,e,kl,l,v,v+1,v);if(m)t.push(m)}if(this.isLineLoop){let v=yu(this,e,kl,l,x-1,h,x-1);if(v)t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function yu(e,t,n,i,s,r,a){let l=e.geometry.attributes.position;if(Uu.fromBufferAttribute(l,s),Fu.fromBufferAttribute(l,r),n.distanceSqToSegment(Uu,Fu,Uf,qm)>i)return;Uf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Uf);if(c<t.near||c>t.far)return;return{distance:c,point:qm.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Ym=new F,Zm=new F;class cc extends qd{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ym.fromBufferAttribute(t,i),Zm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ym.distanceTo(Zm);e.setAttribute("lineDistance",new vt(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yd extends Ar{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var $m=new sn,Gf=new nl,Mu=new Tr,Su=new F;class Li extends Zn{constructor(e=new rn,t=new Yd){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Mu.copy(n.boundingSphere),Mu.applyMatrix4(i),Mu.radius+=s,e.ray.intersectsSphere(Mu)===!1)return;$m.copy(i).invert(),Gf.copy(e.ray).applyMatrix4($m);let a=s/i.getMaxScaleOnAxis(),l=a*a,o=n.index,d=n.attributes.position;if(o!==null){let f=Math.max(0,r.start),h=Math.min(o.count,r.start+r.count);for(let x=f,v=h;x<v;x++){let M=o.getX(x);Su.fromBufferAttribute(d,M),Jm(Su,M,l,i,e,t,this)}}else{let f=Math.max(0,r.start),h=Math.min(d.count,r.start+r.count);for(let x=f,v=h;x<v;x++)Su.fromBufferAttribute(d,x),Jm(Su,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Jm(e,t,n,i,s,r,a){let l=Gf.distanceSqToPoint(e);if(l<n){let o=new F;Gf.closestPointToPoint(e,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class th extends ni{constructor(e=[],t=301,n,i,s,r,a,l,o,c){super(e,t,n,i,s,r,a,l,o,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nh extends ni{constructor(e,t,n,i,s,r,a,l,o){super(e,t,n,i,s,r,a,l,o);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ra extends ni{constructor(e,t,n=1014,i,s,r,a=1003,l=1003,o,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,s,r,a,l,c,n,o);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ac(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ih extends ra{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,l,o=1026){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,l,o);this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sh extends ni{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pi extends rn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],o=[],c=[],d=[],f=0,h=0;x("z","y","x",-1,-1,n,t,e,r,s,0),x("z","y","x",1,-1,n,t,-e,r,s,1),x("x","z","y",1,1,e,n,t,i,r,2),x("x","z","y",1,-1,e,n,-t,i,r,3),x("x","y","z",1,-1,e,t,n,i,s,4),x("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(d,2));function x(v,M,m,p,b,E,C,P,I,g,T){let D=E/I,G=C/g,B=E/2,V=C/2,z=P/2,X=I+1,fe=g+1,U=0,k=0,L=new F;for(let ie=0;ie<fe;ie++){let me=ie*G-V;for(let Re=0;Re<X;Re++){let ce=Re*D-B;L[v]=ce*p,L[M]=me*b,L[m]=z,o.push(L.x,L.y,L.z),L[v]=0,L[M]=0,L[m]=P>0?1:-1,c.push(L.x,L.y,L.z),d.push(Re/I),d.push(1-ie/g),U+=1}}for(let ie=0;ie<g;ie++)for(let me=0;me<I;me++){let Re=f+me+X*ie,ce=f+me+X*(ie+1),q=f+(me+1)+X*(ie+1),se=f+(me+1)+X*ie;l.push(Re,ce,se),l.push(ce,q,se),k+=6}a.addGroup(h,k,T),h+=k,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class is extends rn{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],l=[],o=new F,c=new De;r.push(0,0,0),a.push(0,0,1),l.push(0.5,0.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=n+d/t*i;o.x=e*Math.cos(h),o.y=e*Math.sin(h),r.push(o.x,o.y,o.z),a.push(0,0,1),c.x=(r[f]/e+1)/2,c.y=(r[f+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $i extends rn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let o=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],f=[],h=[],x=0,v=[],M=n/2,m=0;if(p(),r===!1){if(e>0)b(!0);if(t>0)b(!1)}this.setIndex(c),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(h,2));function p(){let E=new F,C=new F,P=0,I=(t-e)/n;for(let g=0;g<=s;g++){let T=[],D=g/s,G=D*(t-e)+e;for(let B=0;B<=i;B++){let V=B/i,z=V*l+a,X=Math.sin(z),fe=Math.cos(z);C.x=G*X,C.y=-D*n+M,C.z=G*fe,d.push(C.x,C.y,C.z),E.set(X,I,fe).normalize(),f.push(E.x,E.y,E.z),h.push(V,1-D),T.push(x++)}v.push(T)}for(let g=0;g<i;g++)for(let T=0;T<s;T++){let D=v[T][g],G=v[T+1][g],B=v[T+1][g+1],V=v[T][g+1];if(e>0||T!==0)c.push(D,G,V),P+=3;if(t>0||T!==s-1)c.push(G,B,V),P+=3}o.addGroup(m,P,0),m+=P}function b(E){let C=x,P=new De,I=new F,g=0,T=E===!0?e:t,D=E===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,M*D,0),f.push(0,D,0),h.push(0.5,0.5),x++;let G=x;for(let B=0;B<=i;B++){let z=B/i*l+a,X=Math.cos(z),fe=Math.sin(z);I.x=T*fe,I.y=M*D,I.z=T*X,d.push(I.x,I.y,I.z),f.push(0,D,0),P.x=X*0.5+0.5,P.y=fe*0.5*D+0.5,h.push(P.x,P.y),x++}for(let B=0;B<i;B++){let V=C+B,z=G+B;if(E===!0)c.push(z,z+1,V);else c.push(z+1,z,V);g+=3}o.addGroup(m,g,E===!0?1:2),m+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uc extends $i{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new uc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rh extends rn{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),o(n),c(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(p){let b=new F,E=new F,C=new F;for(let P=0;P<t.length;P+=3)h(t[P+0],b),h(t[P+1],E),h(t[P+2],C),l(b,E,C,p)}function l(p,b,E,C){let P=C+1,I=[];for(let g=0;g<=P;g++){I[g]=[];let T=p.clone().lerp(E,g/P),D=b.clone().lerp(E,g/P),G=P-g;for(let B=0;B<=G;B++)if(B===0&&g===P)I[g][B]=T;else I[g][B]=T.clone().lerp(D,B/G)}for(let g=0;g<P;g++)for(let T=0;T<2*(P-g)-1;T++){let D=Math.floor(T/2);if(T%2===0)f(I[g][D+1]),f(I[g+1][D]),f(I[g][D]);else f(I[g][D+1]),f(I[g+1][D+1]),f(I[g+1][D])}}function o(p){let b=new F;for(let E=0;E<s.length;E+=3)b.x=s[E+0],b.y=s[E+1],b.z=s[E+2],b.normalize().multiplyScalar(p),s[E+0]=b.x,s[E+1]=b.y,s[E+2]=b.z}function c(){let p=new F;for(let b=0;b<s.length;b+=3){p.x=s[b+0],p.y=s[b+1],p.z=s[b+2];let E=M(p)/2/Math.PI+0.5,C=m(p)/Math.PI+0.5;r.push(E,1-C)}x(),d()}function d(){for(let p=0;p<r.length;p+=6){let b=r[p+0],E=r[p+2],C=r[p+4],P=Math.max(b,E,C),I=Math.min(b,E,C);if(P>0.9&&I<0.1){if(b<0.2)r[p+0]+=1;if(E<0.2)r[p+2]+=1;if(C<0.2)r[p+4]+=1}}}function f(p){s.push(p.x,p.y,p.z)}function h(p,b){let E=p*3;b.x=e[E+0],b.y=e[E+1],b.z=e[E+2]}function x(){let p=new F,b=new F,E=new F,C=new F,P=new De,I=new De,g=new De;for(let T=0,D=0;T<s.length;T+=9,D+=6){p.set(s[T+0],s[T+1],s[T+2]),b.set(s[T+3],s[T+4],s[T+5]),E.set(s[T+6],s[T+7],s[T+8]),P.set(r[D+0],r[D+1]),I.set(r[D+2],r[D+3]),g.set(r[D+4],r[D+5]),C.copy(p).add(b).add(E).divideScalar(3);let G=M(C);v(P,D+0,p,G),v(I,D+2,b,G),v(g,D+4,E,G)}}function v(p,b,E,C){if(C<0&&p.x===1)r[b]=p.x-1;if(E.x===0&&E.z===0)r[b]=C/2/Math.PI+0.5}function M(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rh(e.vertices,e.indices,e.radius,e.detail)}}var bu=new F,wu=new F,Ff=new F,Tu=new Os;class ah extends rn{constructor(e=null,t=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Du*t),r=e.getIndex(),a=e.getAttribute("position"),l=r?r.count:a.count,o=[0,0,0],c=["a","b","c"],d=[,,,],f=new Map,h=[];for(let x=0;x<l;x+=3){if(r)o[0]=r.getX(x),o[1]=r.getX(x+1),o[2]=r.getX(x+2);else o[0]=x,o[1]=x+1,o[2]=x+2;let{a:v,b:M,c:m}=Tu;if(v.fromBufferAttribute(a,o[0]),M.fromBufferAttribute(a,o[1]),m.fromBufferAttribute(a,o[2]),Tu.getNormal(Ff),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(M.x*i)},${Math.round(M.y*i)},${Math.round(M.z*i)}`,d[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[0]===d[1]||d[1]===d[2]||d[2]===d[0])continue;for(let p=0;p<3;p++){let b=(p+1)%3,E=d[p],C=d[b],P=Tu[c[p]],I=Tu[c[b]],g=`${E}_${C}`,T=`${C}_${E}`,D=f.get(T);if(D){if(Ff.dot(D.normal)<=s)h.push(P.x,P.y,P.z),h.push(I.x,I.y,I.z);f.set(T,null)}else if(!f.has(g))f.set(g,{index0:o[p],index1:o[b],normal:Ff.clone()})}}for(let x of f.values())if(x){let{index0:v,index1:M}=x;bu.fromBufferAttribute(a,v),wu.fromBufferAttribute(a,M),h.push(bu.x,bu.y,bu.z),h.push(wu.x,wu.y,wu.z)}this.setAttribute("position",new vt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ss{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,l=s-1,o;while(a<=l)if(i=Math.floor(a+(l-a)/2),o=n[i]-r,o<0)a=i+1;else if(o>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,h=(r-c)/f;return(i+h)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),l=t||(r.isVector2?new De:new F);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],s=[],r=[],a=new F,l=new sn;for(let h=0;h<=e;h++){let x=h/e;i[h]=this.getTangentAt(x,new F)}s[0]=new F,r[0]=new F;let o=Number.MAX_VALUE,c=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=o)o=c,n.set(1,0,0);if(d<=o)o=d,n.set(0,1,0);if(f<=o)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(en(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,x))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(en(s[0].dot(s[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)h=-h;for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(i[x],h*x)),r[x].crossVectors(i[x],s[x])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class hc extends ss{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),o=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=o-this.aY;l=f*c-h*d+this.aX,o=f*d+h*c+this.aY}return n.set(l,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Zd extends hc{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function $d(){let e=0,t=0,n=0,i=0;function s(r,a,l,o){e=r,t=l,n=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,d,f){let h=(a-r)/c-(l-r)/(c+d)+(l-a)/d,x=(l-a)/d-(o-a)/(d+f)+(o-l)/f;h*=d,x*=d,s(a,l,h,x)},calc:function(r){let a=r*r,l=a*r;return e+t*r+n*a+i*l}}}var Km=new F,jm=new F,Of=new $d,Bf=new $d,zf=new $d;class Jd extends ss{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(l===0&&a===s-1)a=s-2,l=1;let o,c;if(this.closed||a>0)o=i[(a-1)%s];else jm.subVectors(i[0],i[1]).add(i[0]),o=jm;let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Km.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Km;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?0.5:0.25,x=Math.pow(o.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),M=Math.pow(f.distanceToSquared(c),h);if(v<0.0001)v=1;if(x<0.0001)x=v;if(M<0.0001)M=v;Of.initNonuniformCatmullRom(o.x,d.x,f.x,c.x,x,v,M),Bf.initNonuniformCatmullRom(o.y,d.y,f.y,c.y,x,v,M),zf.initNonuniformCatmullRom(o.z,d.z,f.z,c.z,x,v,M)}else if(this.curveType==="catmullrom")Of.initCatmullRom(o.x,d.x,f.x,c.x,this.tension),Bf.initCatmullRom(o.y,d.y,f.y,c.y,this.tension),zf.initCatmullRom(o.z,d.z,f.z,c.z,this.tension);return n.set(Of.calc(l),Bf.calc(l),zf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Qm(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,l=e*e,o=e*l;return(2*n-2*i+r+a)*o+(-3*n+3*i-2*r-a)*l+r*e+n}function Ax(e,t){let n=1-e;return n*n*t}function Ex(e,t){return 2*(1-e)*e*t}function Cx(e,t){return e*e*t}function Hl(e,t,n,i){return Ax(e,t)+Ex(e,n)+Cx(e,i)}function Rx(e,t){let n=1-e;return n*n*n*t}function Px(e,t){let n=1-e;return 3*n*n*e*t}function Ix(e,t){return 3*(1-e)*e*e*t}function Dx(e,t){return e*e*e*t}function Wl(e,t,n,i,s){return Rx(e,t)+Px(e,n)+Ix(e,i)+Dx(e,s)}class oh extends ss{constructor(e=new De,t=new De,n=new De,i=new De){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new De){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Wl(e,i.x,s.x,r.x,a.x),Wl(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Kd extends ss{constructor(e=new F,t=new F,n=new F,i=new F){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Wl(e,i.x,s.x,r.x,a.x),Wl(e,i.y,s.y,r.y,a.y),Wl(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lh extends ss{constructor(e=new De,t=new De){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jd extends ss{constructor(e=new F,t=new F){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ch extends ss{constructor(e=new De,t=new De,n=new De){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Hl(e,i.x,s.x,r.x),Hl(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qd extends ss{constructor(e=new F,t=new F,n=new F){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Hl(e,i.x,s.x,r.x),Hl(e,i.y,s.y,r.y),Hl(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uh extends ss{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],o=i[r],c=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Qm(a,l.x,o.x,c.x,d.x),Qm(a,l.y,o.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new De().fromArray(i))}return this}}var Hf=Object.freeze({__proto__:null,ArcCurve:Zd,CatmullRomCurve3:Jd,CubicBezierCurve:oh,CubicBezierCurve3:Kd,EllipseCurve:hc,LineCurve:lh,LineCurve3:jd,QuadraticBezierCurve:ch,QuadraticBezierCurve3:Qd,SplineCurve:uh});class ep extends ss{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],l=a.getLength(),o=l===0?0:1-r/l;return a.getPointAt(o,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let o=0;o<l.length;o++){let c=l[o];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Hf[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ou extends ep{constructor(e){super();if(this.type="Path",this.currentPoint=new De,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lh(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ch(this.currentPoint.clone(),new De(e,t),new De(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new oh(this.currentPoint.clone(),new De(e,t),new De(n,i),new De(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,l){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+o,t+c,n,i,s,r,a,l),this}absellipse(e,t,n,i,s,r,a,l){let o=new hc(e,t,n,i,s,r,a,l);if(this.curves.length>0){let d=o.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(o);let c=o.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class sl extends Ou{constructor(e){super(e);this.uuid=tl(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ou().fromJSON(i))}return this}}function Lx(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=ug(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(i)r=Bx(e,t,r,n);if(e.length>80*n){l=e[0],o=e[1];let d=l,f=o;for(let h=n;h<s;h+=n){let x=e[h],v=e[h+1];if(x<l)l=x;if(v<o)o=v;if(x>d)d=x;if(v>f)f=v}c=Math.max(d-l,f-o),c=c!==0?32767/c:0}return Xl(r,a,n,l,o,c,0),a}function ug(e,t,n,i,s){let r;if(s===$x(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=e0(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=e0(a/i|0,e[a],e[a+1],r);if(r&&Ko(r,r.next))Yl(r),r=r.next;return r}function Ya(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Ko(n,n.next)||Wn(n.prev,n,n.next)===0)){if(Yl(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Xl(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Wx(e,i,s,r);let l=e;while(e.prev!==e.next){let o=e.prev,c=e.next;if(r?Ux(e,i,s,r):Nx(e)){t.push(o.i,e.i,c.i),Yl(e),e=c.next,l=c.next;continue}if(e=c,e===l){if(!a)Xl(Ya(e),t,n,i,s,r,1);else if(a===1)e=Fx(Ya(e),t),Xl(e,t,n,i,s,r,2);else if(a===2)Ox(e,t,n,i,s,r);break}}}function Nx(e){let t=e.prev,n=e,i=e.next;if(Wn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,l=t.y,o=n.y,c=i.y,d=Math.min(s,r,a),f=Math.min(l,o,c),h=Math.max(s,r,a),x=Math.max(l,o,c),v=i.next;while(v!==t){if(v.x>=d&&v.x<=h&&v.y>=f&&v.y<=x&&Gl(s,l,r,o,a,c,v.x,v.y)&&Wn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ux(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Wn(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,d=s.y,f=r.y,h=a.y,x=Math.min(l,o,c),v=Math.min(d,f,h),M=Math.max(l,o,c),m=Math.max(d,f,h),p=Wf(x,v,t,n,i),b=Wf(M,m,t,n,i),{prevZ:E,nextZ:C}=e;while(E&&E.z>=p&&C&&C.z<=b){if(E.x>=x&&E.x<=M&&E.y>=v&&E.y<=m&&E!==s&&E!==a&&Gl(l,d,o,f,c,h,E.x,E.y)&&Wn(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,C.x>=x&&C.x<=M&&C.y>=v&&C.y<=m&&C!==s&&C!==a&&Gl(l,d,o,f,c,h,C.x,C.y)&&Wn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}while(E&&E.z>=p){if(E.x>=x&&E.x<=M&&E.y>=v&&E.y<=m&&E!==s&&E!==a&&Gl(l,d,o,f,c,h,E.x,E.y)&&Wn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(C&&C.z<=b){if(C.x>=x&&C.x<=M&&C.y>=v&&C.y<=m&&C!==s&&C!==a&&Gl(l,d,o,f,c,h,C.x,C.y)&&Wn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Fx(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Ko(i,s)&&fg(i,n,n.next,s)&&ql(i,s)&&ql(s,i))t.push(i.i,n.i,s.i),Yl(n),Yl(n.next),n=e=s;n=n.next}while(n!==e);return Ya(n)}function Ox(e,t,n,i,s,r){let a=e;do{let l=a.next.next;while(l!==a.prev){if(a.i!==l.i&&qx(a,l)){let o=dg(a,l);a=Ya(a,a.next),o=Ya(o,o.next),Xl(a,t,n,i,s,r,0),Xl(o,t,n,i,s,r,0);return}l=l.next}a=a.next}while(a!==e)}function Bx(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*i,o=r<a-1?t[r+1]*i:e.length,c=ug(e,l,o,i,!1);if(c===c.next)c.steiner=!0;s.push(Xx(c))}s.sort(zx);for(let r=0;r<s.length;r++)n=kx(s[r],n);return n}function zx(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function kx(e,t){let n=Gx(e,t);if(!n)return t;let i=dg(n,e);return Ya(i,i.next),Ya(n,n.next)}function Gx(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Ko(e,n))return n;do{if(Ko(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r){if(r=f,a=n.x<n.next.x?n:n.next,f===i)return a}}n=n.next}while(n!==t);if(!a)return null;let l=a,o=a.x,c=a.y,d=1/0;n=a;do{if(i>=n.x&&n.x>=o&&i!==n.x&&hg(s<c?i:r,s,o,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);if(ql(n,e)&&(f<d||f===d&&(n.x>a.x||n.x===a.x&&Hx(a,n))))a=n,d=f}n=n.next}while(n!==l);return a}function Hx(e,t){return Wn(e.prev,e,t.prev)<0&&Wn(t.next,e,e.next)<0}function Wx(e,t,n,i){let s=e;do{if(s.z===0)s.z=Wf(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Vx(s)}function Vx(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,l=0;for(let c=0;c<n;c++)if(l++,a=a.nextZ,!a)break;let o=n;while(l>0||o>0&&a){if(l!==0&&(o===0||!a||i.z<=a.z))s=i,i=i.nextZ,l--;else s=a,a=a.nextZ,o--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Wf(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Xx(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function hg(e,t,n,i,s,r,a,l){return(s-a)*(t-l)>=(e-a)*(r-l)&&(e-a)*(i-l)>=(n-a)*(t-l)&&(n-a)*(r-l)>=(s-a)*(i-l)}function Gl(e,t,n,i,s,r,a,l){return!(e===a&&t===l)&&hg(e,t,n,i,s,r,a,l)}function qx(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Yx(e,t)&&(ql(e,t)&&ql(t,e)&&Zx(e,t)&&(Wn(e.prev,e,t.prev)||Wn(e,t.prev,t))||Ko(e,t)&&Wn(e.prev,e,e.next)>0&&Wn(t.prev,t,t.next)>0)}function Wn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ko(e,t){return e.x===t.x&&e.y===t.y}function fg(e,t,n,i){let s=Eu(Wn(e,t,n)),r=Eu(Wn(e,t,i)),a=Eu(Wn(n,i,e)),l=Eu(Wn(n,i,t));if(s!==r&&a!==l)return!0;if(s===0&&Au(e,n,t))return!0;if(r===0&&Au(e,i,t))return!0;if(a===0&&Au(n,e,i))return!0;if(l===0&&Au(n,t,i))return!0;return!1}function Au(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Eu(e){return e>0?1:e<0?-1:0}function Yx(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fg(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ql(e,t){return Wn(e.prev,e,e.next)<0?Wn(e,t,e.next)>=0&&Wn(e,e.prev,t)>=0:Wn(e,t,e.prev)<0||Wn(e,e.next,t)<0}function Zx(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function dg(e,t){let n=Vf(e.i,e.x,e.y),i=Vf(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function e0(e,t,n,i){let s=Vf(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Yl(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Vf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $x(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class pg{static triangulate(e,t,n=2){return Lx(e,t,n)}}class Bs{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Bs.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];t0(e),n0(n,e);let r=e.length;t.forEach(t0);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,n0(n,t[l]);let a=pg.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function t0(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function n0(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Ws extends rn{constructor(e=new sl([new De(0.5,0.5),new De(-0.5,0.5),new De(-0.5,-0.5),new De(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let o=e[a];r(o)}this.setAttribute("position",new vt(i,3)),this.setAttribute("uv",new vt(s,2)),this.computeVertexNormals();function r(a){let l=[],o=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:0.2,x=t.bevelSize!==void 0?t.bevelSize:h-0.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,M=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Jx,b,E=!1,C,P,I,g;if(m){b=m.getSpacedPoints(c),E=!0,f=!1;let te=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(c,te),P=new F,I=new F,g=new F}if(!f)M=0,h=0,x=0,v=0;let T=a.extractPoints(o),{shape:D,holes:G}=T;if(!Bs.isClockWise(D))D=D.reverse();for(let te=0,Z=G.length;te<Z;te++){let w=G[te];if(Bs.isClockWise(w))G[te]=w.reverse()}function V(te){let oe=te[0];for(let _e=1;_e<=te.length;_e++){let de=_e%te.length,Se=te[de],Xe=Se.x-oe.x,Fe=Se.y-oe.y,ut=Xe*Xe+Fe*Fe,W=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(oe.x),Math.abs(oe.y)),kt=0.000000000000000000010000000000000001*W*W;if(ut<=kt){te.splice(de,1),_e--;continue}oe=Se}}V(D),G.forEach(V);let z=G.length,X=D;for(let te=0;te<z;te++){let Z=G[te];D=D.concat(Z)}function fe(te,Z,w){if(!Z)Ot("ExtrudeGeometry: vec does not exist");return te.clone().addScaledVector(Z,w)}let U=D.length;function k(te,Z,w){let oe,_e,de,Se=te.x-Z.x,Xe=te.y-Z.y,Fe=w.x-te.x,ut=w.y-te.y,W=Se*Se+Xe*Xe,kt=Se*ut-Xe*Fe;if(Math.abs(kt)>Number.EPSILON){let ue=Math.sqrt(W),$e=Math.sqrt(Fe*Fe+ut*ut),he=Z.x-Xe/ue,ot=Z.y+Se/ue,Ee=w.x-ut/$e,Ce=w.y+Fe/$e,ft=((Ee-he)*ut-(Ce-ot)*Fe)/(Se*ut-Xe*Fe);oe=he+Se*ft-te.x,_e=ot+Xe*ft-te.y;let R=oe*oe+_e*_e;if(R<=2)return new De(oe,_e);else de=Math.sqrt(R/2)}else{let ue=!1;if(Se>Number.EPSILON){if(Fe>Number.EPSILON)ue=!0}else if(Se<-Number.EPSILON){if(Fe<-Number.EPSILON)ue=!0}else if(Math.sign(Xe)===Math.sign(ut))ue=!0;if(ue)oe=-Xe,_e=Se,de=Math.sqrt(W);else oe=Se,_e=Xe,de=Math.sqrt(W/2)}return new De(oe/de,_e/de)}let L=[];for(let te=0,Z=X.length,w=Z-1,oe=te+1;te<Z;te++,w++,oe++){if(w===Z)w=0;if(oe===Z)oe=0;L[te]=k(X[te],X[w],X[oe])}let ie=[],me,Re=L.concat();for(let te=0,Z=z;te<Z;te++){let w=G[te];me=[];for(let oe=0,_e=w.length,de=_e-1,Se=oe+1;oe<_e;oe++,de++,Se++){if(de===_e)de=0;if(Se===_e)Se=0;me[oe]=k(w[oe],w[de],w[Se])}ie.push(me),Re=Re.concat(me)}let ce;if(M===0)ce=Bs.triangulateShape(X,G);else{let te=[],Z=[];for(let w=0;w<M;w++){let oe=w/M,_e=h*Math.cos(oe*Math.PI/2),de=x*Math.sin(oe*Math.PI/2)+v;for(let Se=0,Xe=X.length;Se<Xe;Se++){let Fe=fe(X[Se],L[Se],de);if(Pe(Fe.x,Fe.y,-_e),oe===0)te.push(Fe)}for(let Se=0,Xe=z;Se<Xe;Se++){let Fe=G[Se];me=ie[Se];let ut=[];for(let W=0,kt=Fe.length;W<kt;W++){let ue=fe(Fe[W],me[W],de);if(Pe(ue.x,ue.y,-_e),oe===0)ut.push(ue)}if(oe===0)Z.push(ut)}}ce=Bs.triangulateShape(te,Z)}let q=ce.length,se=x+v;for(let te=0;te<U;te++){let Z=f?fe(D[te],Re[te],se):D[te];if(!E)Pe(Z.x,Z.y,0);else I.copy(C.normals[0]).multiplyScalar(Z.x),P.copy(C.binormals[0]).multiplyScalar(Z.y),g.copy(b[0]).add(I).add(P),Pe(g.x,g.y,g.z)}for(let te=1;te<=c;te++)for(let Z=0;Z<U;Z++){let w=f?fe(D[Z],Re[Z],se):D[Z];if(!E)Pe(w.x,w.y,d/c*te);else I.copy(C.normals[te]).multiplyScalar(w.x),P.copy(C.binormals[te]).multiplyScalar(w.y),g.copy(b[te]).add(I).add(P),Pe(g.x,g.y,g.z)}for(let te=M-1;te>=0;te--){let Z=te/M,w=h*Math.cos(Z*Math.PI/2),oe=x*Math.sin(Z*Math.PI/2)+v;for(let _e=0,de=X.length;_e<de;_e++){let Se=fe(X[_e],L[_e],oe);Pe(Se.x,Se.y,d+w)}for(let _e=0,de=G.length;_e<de;_e++){let Se=G[_e];me=ie[_e];for(let Xe=0,Fe=Se.length;Xe<Fe;Xe++){let ut=fe(Se[Xe],me[Xe],oe);if(!E)Pe(ut.x,ut.y,d+w);else Pe(ut.x,ut.y+b[c-1].y,b[c-1].x+w)}}}ge(),xe();function ge(){let te=i.length/3;if(f){let Z=0,w=U*Z;for(let oe=0;oe<q;oe++){let _e=ce[oe];Ve(_e[2]+w,_e[1]+w,_e[0]+w)}Z=c+M*2,w=U*Z;for(let oe=0;oe<q;oe++){let _e=ce[oe];Ve(_e[0]+w,_e[1]+w,_e[2]+w)}}else{for(let Z=0;Z<q;Z++){let w=ce[Z];Ve(w[2],w[1],w[0])}for(let Z=0;Z<q;Z++){let w=ce[Z];Ve(w[0]+U*c,w[1]+U*c,w[2]+U*c)}}n.addGroup(te,i.length/3-te,0)}function xe(){let te=i.length/3,Z=0;Ue(X,Z),Z+=X.length;for(let w=0,oe=G.length;w<oe;w++){let _e=G[w];Ue(_e,Z),Z+=_e.length}n.addGroup(te,i.length/3-te,1)}function Ue(te,Z){let w=te.length;while(--w>=0){let oe=w,_e=w-1;if(_e<0)_e=te.length-1;for(let de=0,Se=c+M*2;de<Se;de++){let Xe=U*de,Fe=U*(de+1),ut=Z+oe+Xe,W=Z+_e+Xe,kt=Z+_e+Fe,ue=Z+oe+Fe;Y(ut,W,kt,ue)}}}function Pe(te,Z,w){l.push(te),l.push(Z),l.push(w)}function Ve(te,Z,w){re(te),re(Z),re(w);let oe=i.length/3,_e=p.generateTopUV(n,i,oe-3,oe-2,oe-1);Ie(_e[0]),Ie(_e[1]),Ie(_e[2])}function Y(te,Z,w,oe){re(te),re(Z),re(oe),re(Z),re(w),re(oe);let _e=i.length/3,de=p.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);Ie(de[0]),Ie(de[1]),Ie(de[3]),Ie(de[1]),Ie(de[2]),Ie(de[3])}function re(te){i.push(l[te*3+0]),i.push(l[te*3+1]),i.push(l[te*3+2])}function Ie(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Hf[i.type]().fromJSON(i);return new Ws(n,e.options)}}var Jx={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],l=t[i*3],o=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new De(r,a),new De(l,o),new De(c,d)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],l=t[n*3+1],o=t[n*3+2],c=t[i*3],d=t[i*3+1],f=t[i*3+2],h=t[s*3],x=t[s*3+1],v=t[s*3+2],M=t[r*3],m=t[r*3+1],p=t[r*3+2];if(Math.abs(l-d)<Math.abs(a-c))return[new De(a,1-o),new De(c,1-f),new De(h,1-v),new De(M,1-p)];else return[new De(l,1-o),new De(d,1-f),new De(x,1-v),new De(m,1-p)]}};function Kx(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Er extends rh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Er(e.radius,e.detail)}}class fc extends rn{constructor(e=[new De(0,-0.5),new De(0.5,0),new De(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=en(i,0,Math.PI*2);let s=[],r=[],a=[],l=[],o=[],c=1/t,d=new F,f=new De,h=new F,x=new F,v=new F,M=0,m=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:M=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,h.x=m*1,h.y=-M,h.z=m*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:M=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,h.x=m*1,h.y=-M,h.z=m*0,x.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(x)}for(let p=0;p<=t;p++){let b=n+p*c*i,E=Math.sin(b),C=Math.cos(b);for(let P=0;P<=e.length-1;P++){d.x=e[P].x*E,d.y=e[P].y,d.z=e[P].x*C,r.push(d.x,d.y,d.z),f.x=p/t,f.y=P/(e.length-1),a.push(f.x,f.y);let I=l[3*P+0]*E,g=l[3*P+1],T=l[3*P+0]*C;o.push(I,g,T)}}for(let p=0;p<t;p++)for(let b=0;b<e.length-1;b++){let E=b+p*e.length,C=E,P=E+e.length,I=E+e.length+1,g=E+1;s.push(C,P,g),s.push(I,g,P)}this.setIndex(s),this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fc(e.points,e.segments,e.phiStart,e.phiLength)}}class Wt extends rn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),o=a+1,c=l+1,d=e/a,f=t/l,h=[],x=[],v=[],M=[];for(let m=0;m<c;m++){let p=m*f-r;for(let b=0;b<o;b++){let E=b*d-s;x.push(E,-p,0),v.push(0,0,1),M.push(b/a),M.push(1-m/l)}}for(let m=0;m<l;m++)for(let p=0;p<a;p++){let b=p+o*m,E=p+o*(m+1),C=p+1+o*(m+1),P=p+1+o*m;h.push(b,E,P),h.push(E,C,P)}this.setIndex(h),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.width,e.height,e.widthSegments,e.heightSegments)}}class eo extends rn{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],o=[],c=[],d=e,f=(t-e)/i,h=new F,x=new De;for(let v=0;v<=i;v++){for(let M=0;M<=n;M++){let m=s+M/n*r;h.x=d*Math.cos(m),h.y=d*Math.sin(m),l.push(h.x,h.y,h.z),o.push(0,0,1),x.x=(h.x/t+1)/2,x.y=(h.y/t+1)/2,c.push(x.x,x.y)}d+=f}for(let v=0;v<i;v++){let M=v*(n+1);for(let m=0;m<n;m++){let p=m+M,b=p,E=p+n+1,C=p+n+2,P=p+1;a.push(b,E,P),a.push(E,C,P)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dc extends rn{constructor(e=new sl([new De(0,0.5),new De(-0.5,-0.5),new De(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,l=0;if(Array.isArray(e)===!1)o(e);else for(let c=0;c<e.length;c++)o(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new vt(i,3)),this.setAttribute("normal",new vt(s,3)),this.setAttribute("uv",new vt(r,2));function o(c){let d=i.length/3,f=c.extractPoints(t),{shape:h,holes:x}=f;if(Bs.isClockWise(h)===!1)h=h.reverse();for(let M=0,m=x.length;M<m;M++){let p=x[M];if(Bs.isClockWise(p)===!0)x[M]=p.reverse()}let v=Bs.triangulateShape(h,x);for(let M=0,m=x.length;M<m;M++){let p=x[M];h=h.concat(p)}for(let M=0,m=h.length;M<m;M++){let p=h[M];i.push(p.x,p.y,0),s.push(0,0,1),r.push(p.x,p.y)}for(let M=0,m=v.length;M<m;M++){let p=v[M],b=p[0]+d,E=p[1]+d,C=p[2]+d;n.push(b,E,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new dc(n,e.curveSegments)}}function jx(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class to extends rn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),o=0,c=[],d=new F,f=new F,h=[],x=[],v=[],M=[];for(let m=0;m<=n;m++){let p=[],b=m/n,E=r+b*a,C=e*Math.cos(E),P=Math.sqrt(e*e-C*C),I=0;if(m===0&&r===0)I=0.5/t;else if(m===n&&l===Math.PI)I=-0.5/t;for(let g=0;g<=t;g++){let T=g/t,D=i+T*s;d.x=-P*Math.cos(D),d.y=C,d.z=P*Math.sin(D),x.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),M.push(T+I,1-b),p.push(o++)}c.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let b=c[m][p+1],E=c[m][p],C=c[m+1][p],P=c[m+1][p+1];if(m!==0||r>0)h.push(b,E,P);if(m!==n-1||l<Math.PI)h.push(E,C,P)}this.setIndex(h),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rl extends rn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],o=[],c=[],d=[],f=new F,h=new F,x=new F;for(let v=0;v<=n;v++){let M=r+v/n*a;for(let m=0;m<=i;m++){let p=m/i*s;h.x=(e+t*Math.cos(M))*Math.cos(p),h.y=(e+t*Math.cos(M))*Math.sin(p),h.z=t*Math.sin(M),o.push(h.x,h.y,h.z),f.x=e*Math.cos(p),f.y=e*Math.sin(p),x.subVectors(h,f).normalize(),c.push(x.x,x.y,x.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let M=1;M<=i;M++){let m=(i+1)*v+M-1,p=(i+1)*(v-1)+M-1,b=(i+1)*(v-1)+M,E=(i+1)*v+M;l.push(m,p,E),l.push(p,b,E)}this.setIndex(l),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function no(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(i0(s))if(s.isRenderTargetTexture)Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(i0(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Si(e){let t={};for(let n=0;n<e.length;n++){let i=no(e[n]);for(let s in i)t[s]=i[s]}return t}function i0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Qx(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function tp(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return on.workingColorSpace}var Cr={clone:no,merge:Si},e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dt extends Ar{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=t1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=Qx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new De().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new sn().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class pc extends Dt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zn extends Ar{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class aa extends zn{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class np extends Ar{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ip extends Ar{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function qo(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Cu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class io{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class sp extends io{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,l=2*n-t;break;case 2402:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}let o=(n-t)*0.5,c=this.valueSize;this._weightPrev=o/(t-a),this._weightNext=o/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,o=l-a,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,x=(n-t)/(i-t),v=x*x,M=v*x,m=-f*M+2*f*v-f*x,p=(1+f)*M+(-1.5-2*f)*v+(-0.5+f)*x+1,b=(-1-h)*M+(1.5+h)*v+0.5*x,E=h*M-h*v;for(let C=0;C!==a;++C)s[C]=m*r[c+C]+p*r[o+C]+b*r[l+C]+E*r[d+C];return s}}class rp extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,o=l-a,c=(n-t)/(i-t),d=1-c;for(let f=0;f!==a;++f)s[f]=r[o+f]*d+r[l+f]*c;return s}}class ap extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class op extends io{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,o=l-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let x=(n-t)/(i-t),v=1-x;for(let M=0;M!==a;++M)s[M]=r[o+M]*v+r[l+M]*x;return s}let f=a*2,h=e-1;for(let x=0;x!==a;++x){let v=r[o+x],M=r[l+x],m=h*f+x*2,p=d[m],b=d[m+1],E=e*f+x*2,C=c[E],P=c[E+1],I=i1(n,t,p,C,i);s[x]=mg(I,v,b,P,M)}return s}}function mg(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function n1(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function i1(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let l=mg(r,t,n,i,s)-e;if(Math.abs(l)<0.0000000001)break;let o=n1(r,t,n,i,s);if(Math.abs(o)<0.0000000001)break;r=Math.max(0,Math.min(1,r-l/o))}return r}class rs{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qo(t,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qo(e.times,Array),values:qo(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Cu(e.settings))n.settings={inTangents:qo(e.settings.inTangents,Array),outTangents:qo(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new op(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Cu(this.settings))s0(this.settings.inTangents,e),s0(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Cu(this.settings))r0(this.settings.inTangents,e),r0(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ot("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ot("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l==="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){Ot("KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0){if(nx(i))for(let a=0,l=i.length;a!==l;++a){let o=i[a];if(isNaN(o)){Ot("KeyframeTrack: Value is not a valid number.",this,a,o),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let l=!1,o=e[a],c=e[a+1];if(o!==c&&(a!==1||o!==e[0]))if(!i){let d=a*n,f=d-n,h=d+n;for(let x=0;x!==n;++x){let v=t[d+x];if(v!==t[f+x]||v!==t[h+x]){l=!0;break}}}else l=!0;if(l){if(a!==r){e[r]=e[a];let d=a*n,f=r*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,l=r*n,o=0;o!==n;++o)t[l+o]=t[a+o];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Cu(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function s0(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function r0(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}rs.prototype.ValueTypeName="";rs.prototype.TimeBufferType=Float32Array;rs.prototype.ValueBufferType=Float32Array;rs.prototype.DefaultInterpolation=2301;class so extends rs{constructor(e,t,n){super(e,t,n)}}so.prototype.ValueTypeName="bool";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=2300;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;class lp extends rs{constructor(e,t,n,i){super(e,t,n,i)}}lp.prototype.ValueTypeName="color";class cp extends rs{constructor(e,t,n,i){super(e,t,n,i)}}cp.prototype.ValueTypeName="number";class up extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),o=e*a;for(let c=o+a;o!==c;o+=4)br.slerpFlat(s,0,r,o-a,r,o,l);return s}}class hh extends rs{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new up(this.times,this.values,this.getValueSize(),e)}}hh.prototype.ValueTypeName="quaternion";hh.prototype.InterpolantFactoryMethodSmooth=void 0;class ro extends rs{constructor(e,t,n){super(e,t,n)}}ro.prototype.ValueTypeName="string";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=2300;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;class hp extends rs{constructor(e,t,n,i){super(e,t,n,i)}}hp.prototype.ValueTypeName="vector";class fp{constructor(e,t,n){let i=this,s=!1,r=0,a=0,l=void 0,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),l)return l(c);return c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return o.push(c,d),this},this.removeHandler=function(c){let d=o.indexOf(c);if(d!==-1)o.splice(d,2);return this},this.getHandler=function(c){for(let d=0,f=o.length;d<f;d+=2){let h=o[d],x=o[d+1];if(h.global)h.lastIndex=0;if(h.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var gg=new fp;class dp{constructor(e){if(this.manager=e!==void 0?e:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}dp.DEFAULT_MATERIAL_NAME="__DEFAULT";class mc extends Zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var kf=new sn,a0=new F,o0=new F;class fh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;a0.setFromMatrixPosition(e.matrixWorld),t.position.copy(a0),o0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(o0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kf,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,o=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+l,0,0.5*a,0,0.5*a+o,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+l,0,0.5*a,0,0.5*a+o,0,0,0.5,0.5,0,0,0,1);t.multiply(kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Ru=new F,Pu=new br,Us=new F;class dh extends Zn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Ru,Pu,Us),Us.x===1&&Us.y===1&&Us.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ru,Pu,Us.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Ru,Pu,Us),Us.x===1&&Us.y===1&&Us.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ru,Pu,Us.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ta=new F,l0=new De,c0=new De;class Ri extends dh{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Lu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Du*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Lu*2*Math.atan(Math.tan(Du*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ta.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ta.x,ta.y).multiplyScalar(-e/ta.z),ta.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ta.x,ta.y).multiplyScalar(-e/ta.z)}getViewSize(e,t){return this.getViewBounds(e,l0,c0),t.subVectors(c0,l0)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Du*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:l,fullHeight:o}=r;s+=r.offsetX*i/l,t-=r.offsetY*n/o,i*=r.width/l,n*=r.height/o}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vg extends fh{constructor(){super(new Ri(90,1,0.5,500));this.isPointLightShadow=!0}}class ao extends mc{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class oa extends dh{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,r=s+o*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class xg extends fh{constructor(){super(new oa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ph extends mc{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new xg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class mh extends mc{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var Yo=-90,Zo=1;class gc extends Zn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ri(Yo,Zo,e,t);i.layers=this.layers,this.add(i);let s=new Ri(Yo,Zo,e,t);s.layers=this.layers,this.add(s);let r=new Ri(Yo,Zo,e,t);r.layers=this.layers,this.add(r);let a=new Ri(Yo,Zo,e,t);a.layers=this.layers,this.add(a);let l=new Ri(Yo,Zo,e,t);l.layers=this.layers,this.add(l);let o=new Ri(Yo,Zo,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,l]=t;for(let o of t)this.remove(o);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,l,o,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;if(e.isWebGLRenderer===!0)M=e.state.buffers.depth.getReversed();else M=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),e.setRenderTarget(n,4,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),M&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(d,f,h),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class pp extends Ri{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class gh{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=s1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function s1(){if(this._document.hidden===!1)this.reset()}var mp="\\[\\]\\.:\\/",r1=new RegExp("["+mp+"]","g"),gp="[^"+mp+"]",a1="[^"+mp.replace("\\.","")+"]",o1=/((?:WC+[\/:])*)/.source.replace("WC",gp),l1=/(WCOD+)?/.source.replace("WCOD",a1),c1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gp),u1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gp),h1=new RegExp("^"+o1+l1+c1+u1+"$"),f1=["material","materials","bones","map"],Iu=["__proto__","constructor","prototype"];class _g{constructor(e,t,n){let i=n||_n.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class _n{constructor(e,t,n){this.path=t,this.parsedPath=n||_n.parseTrackName(t),this.node=_n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new _n(e,t,n);else return new _n.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(e){let t=h1.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(f1.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=_n.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Iu.includes(n)||Iu.includes(t.objectIndex)||Iu.includes(i)||Iu.includes(s)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===o){o=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let r=e[i];if(r===void 0){let o=t.nodeName;Ot("PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)l=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))l=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_n.Composite=_g;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vb=new Float32Array(1);var u0=new sn;class vh{constructor(e,t,n=0,i=1/0){this.ray=new nl(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new oc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else Ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return u0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(u0),this}intersectObject(e,t=!0,n=[]){return Xf(e,this,n,t),n.sort(h0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Xf(e[i],this,n,t);return n.sort(h0),n}}function h0(e,t){return e.distance-t.distance}function Xf(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,l=r.length;a<l;a++)Xf(r[a],t,n,!0)}}class yg{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function vp(e,t,n,i){let s=d1(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function d1(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Bt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Hg(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function p1(e){let t=new WeakMap;function n(o,c){let{array:d,usage:f}=o,h=d.byteLength,x=e.createBuffer();e.bindBuffer(c,x),e.bufferData(c,d,f),o.onUploadCallback();let v;if(d instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=e.HALF_FLOAT;else if(d instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=e.SHORT;else if(d instanceof Uint32Array)v=e.UNSIGNED_INT;else if(d instanceof Int32Array)v=e.INT;else if(d instanceof Int8Array)v=e.BYTE;else if(d instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,d){let{array:f,updateRanges:h}=c;if(e.bindBuffer(d,o),h.length===0)e.bufferSubData(d,0,f);else{h.sort(s);let x=0;for(let v=1;v<h.length;v++){let M=h[x],m=h[v];if(m.start<=M.start+M.count+1)M.count=Math.max(M.count,m.start+m.count-M.start);else++x,h[x]=m}h.length=x+1;for(let v=0,M=h.length;v<M;v++){let m=h[v];e.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function a(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function l(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let f=t.get(o);if(!f||f.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=t.get(o);if(d===void 0)t.set(o,n(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,o,c),d.version=o.version}}return{get:r,remove:a,update:l}}var m1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g1=`#ifdef USE_ALPHAHASH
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
#endif`,v1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M1=`#ifdef USE_AOMAP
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
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b1=`#ifdef USE_BATCHING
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
#endif`,w1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B1=`#define PI 3.141592653589793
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
} // validated`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",X1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a_=`#ifdef USE_ANISOTROPY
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,f_=`uniform sampler2D dfgLUT;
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
}`,d_=`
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w_=`#if defined( USE_POINTS_UV )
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
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C_=`#if defined( USE_MORPHCOLORS )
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
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`#ifdef USE_MORPHTARGETS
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
#endif`,I_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O_=`#ifdef USE_NORMALMAP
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
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q_=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform float backgroundBlurriness;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,My=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,by=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,Iy=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Ly=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,ky=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Hy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,tn={alphahash_fragment:m1,alphahash_pars_fragment:g1,alphamap_fragment:v1,alphamap_pars_fragment:x1,alphatest_fragment:_1,alphatest_pars_fragment:y1,aomap_fragment:M1,aomap_pars_fragment:S1,batching_pars_vertex:b1,batching_vertex:w1,begin_vertex:T1,beginnormal_vertex:A1,bsdfs:E1,iridescence_fragment:C1,bumpmap_pars_fragment:R1,clipping_planes_fragment:P1,clipping_planes_pars_fragment:I1,clipping_planes_pars_vertex:D1,clipping_planes_vertex:L1,color_fragment:N1,color_pars_fragment:U1,color_pars_vertex:F1,color_vertex:O1,common:B1,defaultnormal_vertex:z1,displacementmap_pars_vertex:k1,displacementmap_vertex:G1,emissivemap_fragment:H1,emissivemap_pars_fragment:W1,colorspace_fragment:V1,colorspace_pars_fragment:X1,envmap_fragment:q1,envmap_common_pars_fragment:Y1,envmap_pars_fragment:Z1,envmap_pars_vertex:$1,envmap_physical_pars_fragment:a_,envmap_vertex:J1,fog_vertex:K1,fog_pars_vertex:j1,fog_fragment:Q1,fog_pars_fragment:e_,gradientmap_pars_fragment:t_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:o_,lights_toon_pars_fragment:l_,lights_phong_fragment:c_,lights_phong_pars_fragment:u_,lights_physical_fragment:h_,lights_physical_pars_fragment:f_,lights_fragment_begin:d_,lights_fragment_maps:p_,lights_fragment_end:m_,lightprobes_pars_fragment:g_,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:x_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:y_,map_fragment:M_,map_pars_fragment:S_,map_particle_fragment:b_,map_particle_pars_fragment:w_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:A_,morphinstance_vertex:E_,morphcolor_vertex:C_,morphnormal_vertex:R_,morphtarget_pars_vertex:P_,morphtarget_vertex:I_,normal_fragment_begin:D_,normal_fragment_maps:L_,normal_pars_fragment:N_,normal_pars_vertex:U_,normal_vertex:F_,normalmap_pars_fragment:O_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:z_,clearcoat_pars_fragment:k_,iridescence_pars_fragment:G_,opaque_fragment:H_,packing:W_,premultiplied_alpha_fragment:V_,project_vertex:X_,dithering_fragment:q_,dithering_pars_fragment:Y_,roughnessmap_fragment:Z_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:J_,shadowmap_pars_vertex:K_,shadowmap_vertex:j_,shadowmask_pars_fragment:Q_,skinbase_vertex:ey,skinning_pars_vertex:ty,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:ay,tonemapping_pars_fragment:oy,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:uy,uv_pars_vertex:hy,uv_vertex:fy,worldpos_vertex:dy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:vy,cube_vert:xy,cube_frag:_y,depth_vert:yy,depth_frag:My,distance_vert:Sy,distance_frag:by,equirect_vert:wy,equirect_frag:Ty,linedashed_vert:Ay,linedashed_frag:Ey,meshbasic_vert:Cy,meshbasic_frag:Ry,meshlambert_vert:Py,meshlambert_frag:Iy,meshmatcap_vert:Dy,meshmatcap_frag:Ly,meshnormal_vert:Ny,meshnormal_frag:Uy,meshphong_vert:Fy,meshphong_frag:Oy,meshphysical_vert:By,meshphysical_frag:zy,meshtoon_vert:ky,meshtoon_frag:Gy,points_vert:Hy,points_frag:Wy,shadow_vert:Vy,shadow_frag:Xy,sprite_vert:qy,sprite_frag:Yy};class Mh extends An{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new th(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pi(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mi,blending:_r});s.uniforms.tEquirect.value=t;let r=new Ge(i,s),a=t.minFilter;if(t.minFilter===ia)t.minFilter=Un;return new gc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Mp{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gc(1,10,null),this._boxMesh=new Ge(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===$a||e.mapping===na){if(this._cubemapMaterial===null)this._cubemapMaterial=Sg(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Mg(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Sg(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Mg(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function yh(e,t,n){return new Mh(e,{minFilter:ia,generateMipmaps:t,type:Nn,colorSpace:Nd,depthBuffer:n})}function ol(e,t,n){return new Dt({name:e,uniforms:t,vertexShader:tn.cube_vert,fragmentShader:n,side:Mi,blending:_r,depthTest:!1,depthWrite:!1})}function Mg(e){return ol(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sg(e){return ol(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zy=256,bg=256,$y=512;class Wg{constructor(e){this._cubeMapGenerator=new Mp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max($u(6/s),16),Zy),a=Math.min(2*r,bg),l=2/a,o=2/r,c=Math.max(Math.sqrt(Math.max(s*s-o*o/3-l*l/6,0)),0.25*o);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=yh(r,!1,!1),n.texture.minFilter=Un;let d=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Jy();let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=r>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===$a||e.mapping===na?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max($u(i),bg),$y);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=yh(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Jy(){return ol("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new De(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Xs={basic:{uniforms:Si([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:Si([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:Si([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:Si([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:Si([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ct(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:Si([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:Si([gt.points,gt.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:Si([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:Si([gt.common,gt.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:Si([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:Si([gt.sprite,gt.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distance:{uniforms:Si([gt.common,gt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:tn.distance_vert,fragmentShader:tn.distance_frag},shadow:{uniforms:Si([gt.lights,gt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};Xs.physical={uniforms:Si([Xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};var xh={r:0,b:0,g:0},Ky=new sn,Vg=new $t;Vg.set(-1,0,0,0,1,0,0,0,1);function jy(e,t,n,i,s,r){let a=new ct(0),l=s===!0?0:1,o,c,d=null,f=0,h=null,x=new WeakMap,v=null;function M(P){let I=P.isScene===!0?P.background:null;if(I&&I.isTexture){let g=I.mapping;if((g===$a||g===na||g===nc||g===ic)&&P.backgroundBlurriness>0&&I.isPMREMTexture===!1)I=m(P);else I=t.get(I)}return I}function m(P){let I=P.background,g=x.get(P);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},x.set(P,g);let T=P.backgroundBlurriness;if(g.texture!==I||g.version!==I.pmremVersion||g.blurriness!==T){let D=I.image;if(!(D&&(I.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;if(v===null)v=new Wg(e);if(g.renderTarget=v.fromTexture(I,T,g.renderTarget),g.texture!==I){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);I.addEventListener("dispose",g.onTextureDispose),g.texture=I}g.version=I.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function p(P){let I=!1,g=M(P);if(g===null)E(a,l);else if(g&&g.isColor)E(g,1),I=!0;let T=e.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||I)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function b(P,I){let g=M(I);if(g&&g.isCubeTexture){if(c===void 0)c=new Ge(new Pi(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:no(Xs.backgroundCube.uniforms),vertexShader:Xs.backgroundCube.vertexShader,fragmentShader:Xs.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(I.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Vg);if(c.material.toneMapped=on.getTransfer(g.colorSpace)!==yn,d!==g||f!==g.version||h!==e.toneMapping)c.material.needsUpdate=!0,d=g,f=g.version,h=e.toneMapping;c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(o===void 0)o=new Ge(new Wt(2,2),new Dt({name:"BackgroundMaterial",uniforms:no(Xs.background.uniforms),vertexShader:Xs.background.vertexShader,fragmentShader:Xs.background.fragmentShader,side:Qo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o);if(o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,o.material.toneMapped=on.getTransfer(g.colorSpace)!==yn,g.matrixAutoUpdate===!0)g.updateMatrix();if(o.material.uniforms.uvTransform.value.copy(g.matrix),d!==g||f!==g.version||h!==e.toneMapping)o.material.needsUpdate=!0,d=g,f=g.version,h=e.toneMapping;o.layers.enableAll(),P.unshift(o,o.geometry,o.material,0,0,null)}}function E(P,I){P.getRGB(xh,tp(e)),n.buffers.color.setClear(xh.r,xh.g,xh.b,I,r)}function C(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(o!==void 0)o.geometry.dispose(),o.material.dispose(),o=void 0;if(x=new WeakMap,v!==null)v.dispose(),v=null}return{getClearColor:function(){return a},setClearColor:function(P,I=1){a.set(P),l=I,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,E(a,l)},render:p,addToRenderList:b,dispose:C}}function Qy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function l(B,V,z,X,fe){let U=!1,k=f(B,X,z,V);if(r!==k)r=k,c(r.object);if(U=x(B,X,z,fe),U)v(B,X,z,fe);if(fe!==null)t.update(fe,e.ELEMENT_ARRAY_BUFFER);if(U||a){if(a=!1,C(B,V,z,X),fe!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(fe).buffer)}}function o(){return e.createVertexArray()}function c(B){return e.bindVertexArray(B)}function d(B){return e.deleteVertexArray(B)}function f(B,V,z,X){let fe=X.wireframe===!0,U=i[V.id];if(U===void 0)U={},i[V.id]=U;let k=B.isInstancedMesh===!0?B.id:0,L=U[k];if(L===void 0)L={},U[k]=L;let ie=L[z.id];if(ie===void 0)ie={},L[z.id]=ie;let me=ie[fe];if(me===void 0)me=h(o()),ie[fe]=me;return me}function h(B){let V=[],z=[],X=[];for(let fe=0;fe<n;fe++)V[fe]=0,z[fe]=0,X[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:X,object:B,attributes:{},index:null}}function x(B,V,z,X){let fe=r.attributes,U=V.attributes,k=0,L=z.getAttributes();for(let ie in L)if(L[ie].location>=0){let Re=fe[ie],ce=U[ie];if(ce===void 0){if(ie==="instanceMatrix"&&B.instanceMatrix)ce=B.instanceMatrix;if(ie==="instanceColor"&&B.instanceColor)ce=B.instanceColor}if(Re===void 0)return!0;if(Re.attribute!==ce)return!0;if(ce&&Re.data!==ce.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==X)return!0;return!1}function v(B,V,z,X){let fe={},U=V.attributes,k=0,L=z.getAttributes();for(let ie in L)if(L[ie].location>=0){let Re=U[ie];if(Re===void 0){if(ie==="instanceMatrix"&&B.instanceMatrix)Re=B.instanceMatrix;if(ie==="instanceColor"&&B.instanceColor)Re=B.instanceColor}let ce={};if(ce.attribute=Re,Re&&Re.data)ce.data=Re.data;fe[ie]=ce,k++}r.attributes=fe,r.attributesNum=k,r.index=X}function M(){let B=r.newAttributes;for(let V=0,z=B.length;V<z;V++)B[V]=0}function m(B){p(B,0)}function p(B,V){let z=r.newAttributes,X=r.enabledAttributes,fe=r.attributeDivisors;if(z[B]=1,X[B]===0)e.enableVertexAttribArray(B),X[B]=1;if(fe[B]!==V)e.vertexAttribDivisor(B,V),fe[B]=V}function b(){let B=r.newAttributes,V=r.enabledAttributes;for(let z=0,X=V.length;z<X;z++)if(V[z]!==B[z])e.disableVertexAttribArray(z),V[z]=0}function E(B,V,z,X,fe,U,k){if(k===!0)e.vertexAttribIPointer(B,V,z,fe,U);else e.vertexAttribPointer(B,V,z,X,fe,U)}function C(B,V,z,X){M();let fe=X.attributes,U=z.getAttributes(),k=V.defaultAttributeValues;for(let L in U){let ie=U[L];if(ie.location>=0){let me=fe[L];if(me===void 0){if(L==="instanceMatrix"&&B.instanceMatrix)me=B.instanceMatrix;if(L==="instanceColor"&&B.instanceColor)me=B.instanceColor}if(me!==void 0){let Re=me.normalized,ce=me.itemSize,q=t.get(me);if(q===void 0)continue;let{buffer:se,type:ge,bytesPerElement:xe}=q,Ue=ge===e.INT||ge===e.UNSIGNED_INT||me.gpuType===Kf;if(me.isInterleavedBufferAttribute){let Pe=me.data,Ve=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,Y=me.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let re=0;re<ie.locationSize;re++)p(ie.location+re,Pe.meshPerAttribute);if(B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=Pe.meshPerAttribute*Pe.count}else for(let re=0;re<ie.locationSize;re++)m(ie.location+re);e.bindBuffer(e.ARRAY_BUFFER,se);for(let re=0;re<ie.locationSize;re++)E(ie.location+re,ce/ie.locationSize,ge,Re,Ve*xe,(Y+ce/ie.locationSize*re)*xe,Ue)}else{if(me.isInstancedBufferAttribute){for(let Pe=0;Pe<ie.locationSize;Pe++)p(ie.location+Pe,me.meshPerAttribute);if(B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=me.meshPerAttribute*me.count}else for(let Pe=0;Pe<ie.locationSize;Pe++)m(ie.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,se);for(let Pe=0;Pe<ie.locationSize;Pe++)E(ie.location+Pe,ce/ie.locationSize,ge,Re,ce*xe,ce/ie.locationSize*Pe*xe,Ue)}}else if(k!==void 0){let Re=k[L];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(ie.location,Re);break;case 3:e.vertexAttrib3fv(ie.location,Re);break;case 4:e.vertexAttrib4fv(ie.location,Re);break;default:e.vertexAttrib1fv(ie.location,Re)}}}}b()}function P(){D();for(let B in i){let V=i[B];for(let z in V){let X=V[z];for(let fe in X){let U=X[fe];for(let k in U)d(U[k].object),delete U[k];delete X[fe]}}delete i[B]}}function I(B){if(i[B.id]===void 0)return;let V=i[B.id];for(let z in V){let X=V[z];for(let fe in X){let U=X[fe];for(let k in U)d(U[k].object),delete U[k];delete X[fe]}}delete i[B.id]}function g(B){for(let V in i){let z=i[V];for(let X in z){let fe=z[X];if(fe[B.id]===void 0)continue;let U=fe[B.id];for(let k in U)d(U[k].object),delete U[k];delete fe[B.id]}}}function T(B){for(let V in i){let z=i[V],X=B.isInstancedMesh===!0?B.id:0,fe=z[X];if(fe===void 0)continue;for(let U in fe){let k=fe[U];for(let L in k)d(k[L].object),delete k[L];delete fe[U]}if(delete z[X],Object.keys(z).length===0)delete i[V]}}function D(){if(G(),a=!0,r===s)return;r=s,c(r.object)}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:G,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function eM(e,t,n){let i;function s(o){i=o}function r(o,c){e.drawArrays(i,o,c),n.update(c,i,1)}function a(o,c,d){if(d===0)return;e.drawArraysInstanced(i,o,c,d),n.update(c,i,d)}function l(o,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,d);let h=0;for(let x=0;x<d;x++)h+=c[x];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function tM(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==yr&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function l(g){let T=g===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==bs&&g!==Gs&&!T&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function o(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=o(c);if(d!==c)Bt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),I=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:C,maxSamples:P,samples:I}}function nM(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Fs,l=new $t,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let x=f.length!==0||h||i!==0||s;return s=h,i=f.length,x},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){n=d(f,h,0)},this.setState=function(f,h,x){let{clippingPlanes:v,clipIntersection:M,clipShadows:m}=f,p=e.get(f);if(!s||v===null||v.length===0||r&&!m)if(r)d(null);else c();else{let b=r?0:i,E=b*4,C=p.clippingState||null;o.value=C,C=d(v,h,E,x);for(let P=0;P!==E;++P)C[P]=n[P];p.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){if(o.value!==n)o.value=n,o.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(f,h,x,v){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=o.value,v!==!0||m===null){let p=x+M*4,b=h.matrixWorldInverse;if(l.getNormalMatrix(b),m===null||m.length<p)m=new Float32Array(p);for(let E=0,C=x;E!==M;++E,C+=4)a.copy(f[E]).applyMatrix4(b,l),a.normal.toArray(m,C),m[C+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var wg=256,iM=3,sM=20,Xg=256,qg=16,rM=3,aM=new F,oM=new ct;class al{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=aM}=s,l=this._renderer;this._setSize(r);let o=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:d,autoClearColor:f,autoClearDepth:h,autoClearStencil:x}=l,v=e.background;if(l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null)e.background=l.getClearColor(oM);let M=new gc(n,i,c);if(M.position.copy(a),M.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=x,e.background=v,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(o,t);return this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wg,$u(e))}_fromTexture(e,t){if(e.mapping===$a||e.mapping===na)this._setSize(e.image.length===0?wg:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yh(e,!1,!1),n=Math.log2(e)-iM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=yh(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=lM(),this._integrationMaterial=cM();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/qg);for(let r=0;r<=n;r++){let a=al.lodToRoughness(r,n);if(r>n-rM)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=a>0?Math.log2(t)+0.5*Math.log2(6/(Xg*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=uM();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function lM(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xg}u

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
	`)}function cM(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qg}},`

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
	`)}function uM(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sM}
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
	`)}function hM(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,x=!1){if(h===null||h===void 0)return null;if(x)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===nc||x===ic)if(t.has(h)){let v=t.get(h).texture;return l(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let M=new Mh(v.height);return M.fromEquirectangularTexture(e,h),t.set(h,M),h.addEventListener("dispose",c),l(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,v=x===nc||x===ic,M=x===$a||x===na;if(v||M){let m=n.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(i===null)i=new al(e);return m=v?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let b=h.image;if(v&&b&&b.height>0||M&&b&&o(b)){if(i===null)i=new al(e);return m=v?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",d),m.texture}else return null}}}return h}function l(h,x){if(x===nc)h.mapping=$a;else if(x===ic)h.mapping=na;return h}function o(h){let x=0,v=6;for(let M=0;M<v;M++)if(h[M]!==void 0)x++;return x===v}function c(h){let x=h.target;x.removeEventListener("dispose",c);let v=t.get(x);if(v!==void 0)t.delete(x),v.dispose()}function d(h){let x=h.target;x.removeEventListener("dispose",d);let v=n.get(x);if(v!==void 0)n.delete(x),v.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function fM(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ts("WebGLRenderer: "+i+" extension not supported.");return s}}}function dM(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((v)=>delete s[v]);function l(v){o(v.target)}function o(v){if(v.index!==null)t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let M=r.get(v);if(M)t.remove(M),r.delete(v);if(i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0)delete v._maxInstanceCount;n.memory.geometries--}function c(v,M){if(s[M.id]!==void 0)return M;return M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),n.memory.geometries++,M}function d(v){let M=v.attributes;for(let m in M)t.update(M[m],e.ARRAY_BUFFER)}function f(v){let M=v.index,m=v.attributes.position,p=0;if(m===void 0)return;let b=M!==null?M.count:m.count-1,C=new(m.count>=65535?ju:Ku)(Math.ceil(b/3)*6,1),P=C.array;if(M!==null){let g=M.array;p=M.version;for(let T=0,D=0;T<b;T+=3){let G=g[T+0],B=g[T+1],V=g[T+2];P[D++]=G,P[D++]=B,P[D++]=B,P[D++]=V,P[D++]=V,P[D++]=G}}else{p=m.version;for(let g=0,T=0;g<b;g+=3){let D=g+0,G=g+1,B=g+2;P[T++]=D,P[T++]=G,P[T++]=G,P[T++]=B,P[T++]=B,P[T++]=D}}C.version=p;let I=r.get(v);if(I)t.remove(I);r.set(v,C)}function h(v){let M=r.get(v);if(M){let m=v.index;if(m!==null){if(M.version<m.version)f(v)}}else f(v);return r.get(v)}function x(){for(let v in s){let M=s[v].deref();if(M!==void 0)o(M)}}return{get:c,update:d,getWireframeAttribute:h,dispose:x}}function pM(e,t,n){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,h){e.drawElements(i,h,r,f*a),n.update(h,i,1)}function c(f,h,x){if(x===0)return;e.drawElementsInstanced(i,h,r,f*a,x),n.update(h,i,x)}function d(f,h,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,x);let M=0;for(let m=0;m<x;m++)M+=h[m];n.update(M,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=d}function mM(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=l*(r/3);break;case e.LINES:n.lines+=l*(r/2);break;case e.LINE_STRIP:n.lines+=l*(r-1);break;case e.LINE_LOOP:n.lines+=l*r;break;case e.POINTS:n.points+=l*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function gM(e,t,n){let i=new WeakMap,s=new Zt;function r(a,l,o){let c=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=d!==void 0?d.length:0,h=i.get(l);if(h===void 0||h.count!==f){let D=function(){g.dispose(),i.delete(l),l.removeEventListener("dispose",D)};if(h!==void 0)h.texture.dispose();let x=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],E=0;if(x===!0)E=1;if(v===!0)E=2;if(M===!0)E=3;let C=l.attributes.position.count*E,P=1;if(C>t.maxTextureSize)P=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize;let I=new Float32Array(C*P*4*f),g=new Ju(I,C,P,f);g.type=Gs,g.needsUpdate=!0;let T=E*4;for(let G=0;G<f;G++){let B=m[G],V=p[G],z=b[G],X=C*P*4*G;for(let fe=0;fe<B.count;fe++){let U=fe*T;if(x===!0)s.fromBufferAttribute(B,fe),I[X+U+0]=s.x,I[X+U+1]=s.y,I[X+U+2]=s.z,I[X+U+3]=0;if(v===!0)s.fromBufferAttribute(V,fe),I[X+U+4]=s.x,I[X+U+5]=s.y,I[X+U+6]=s.z,I[X+U+7]=0;if(M===!0)s.fromBufferAttribute(z,fe),I[X+U+8]=s.x,I[X+U+9]=s.y,I[X+U+10]=s.z,I[X+U+11]=z.itemSize===4?s.w:1}}h={count:f,texture:g,size:new De(C,P)},i.set(l,h),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let x=0;for(let M=0;M<c.length;M++)x+=c[M];let v=l.morphTargetsRelative?1:1-x;o.getUniforms().setValue(e,"morphTargetBaseInfluence",v),o.getUniforms().setValue(e,"morphTargetInfluences",c)}o.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),o.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function vM(e,t,n,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==d)t.update(h),r.set(h,d);if(c.isInstancedMesh){if(c.hasEventListener("dispose",o)===!1)c.addEventListener("dispose",o);if(r.get(c)!==d){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,d)}}if(c.isSkinnedMesh){let x=c.skeleton;if(r.get(x)!==d)x.update(),r.set(x,d)}return h}function l(){r=new WeakMap}function o(c){let d=c.target;if(d.removeEventListener("dispose",o),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null)n.remove(d.instanceColor)}return{update:a,dispose:l}}var xM={[Jl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[Za]:"NEUTRAL_TONE_MAPPING",[ec]:"CUSTOM_TONE_MAPPING"};function _M(e,t,n,i,s,r){let a=new An(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,d=new rn;d.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new vt([0,2,0,0,2,0],2));let f=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ge(d,f),x=new oa(-1,1,1,-1,0,1),v=null,M=null,m=!1,p,b=null,E=[],C=!1,P=performance.now();this.setSize=function(I,g){if(a.setSize(I,g),l!==null)l.setSize(I,g);if(o!==null)o.setSize(I,g);for(let T=0;T<E.length;T++){let D=E[T];if(D.setSize)D.setSize(I,g)}},this.setEffects=function(I){E=I,C=E.length>0&&E[0].isRenderPass===!0;let{width:g,height:T}=a;if(E.length>0&&l===null)l=new An(g,T,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),o=new An(g,T,{type:Nn,depthBuffer:!1,stencilBuffer:!1});let D=s===!0&&E.some((G)=>G.needsDepthTexture===!0);if(D!==(a.depthTexture!==null)){if(D===!0&&c===null){if(c=new ra(g,T),r===!0)c.format=Mr,c.type=Ja}a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D}for(let G=0;G<E.length;G++){let B=E[G];if(B.setSize)B.setSize(g,T);if(D&&B.needsDepthTexture===!0&&B.setDepthTexture)B.setDepthTexture(c)}},this.begin=function(I,g){if(m)return!1;if(I.toneMapping===ks&&E.length===0)return!1;if(b=g,g!==null){let{width:T,height:D}=g;if(a.width!==T||a.height!==D)this.setSize(T,D)}if(C===!1)I.setRenderTarget(a);return p=I.toneMapping,I.toneMapping=ks,!0},this.hasRenderPass=function(){return C},this.end=function(I){I.toneMapping=p,m=!0;let g=performance.now(),T=(g-P)/1000;P=g;let D=a,G=l;for(let B=0;B<E.length;B++){let V=E[B];if(V.enabled===!1)continue;if(V.render(I,G,D,T),V.needsSwap!==!1)D=G,G=G===l?o:l}if(v!==I.outputColorSpace||M!==I.toneMapping){if(v=I.outputColorSpace,M=I.toneMapping,f.defines={},on.getTransfer(v)===yn)f.defines.SRGB_TRANSFER="";let B=xM[M];if(B)f.defines[B]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,I.setRenderTarget(b),I.render(h,x),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),l!==null)l.dispose();if(o!==null)o.dispose();if(c!==null)c.dispose();d.dispose(),f.dispose()}}var Yg=new ni,Zg=new ra(1,1),$g=new ih(1),Jg=new Ju,Kg=new Xd,jg=new th,Tg=[],Ag=[],Eg=new Float32Array(16),Cg=new Float32Array(9),Rg=new Float32Array(4);function ll(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Tg[s];if(r===void 0)r=new Float32Array(s),Tg[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=n,e[a].toArray(r,l)}return r}function ii(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function si(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Sh(e,t){let n=Ag[t];if(n===void 0)n=new Int32Array(t),Ag[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function yM(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function MM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(ii(n,t))return;e.uniform2fv(this.addr,t),si(n,t)}}function SM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(ii(n,t))return;e.uniform3fv(this.addr,t),si(n,t)}}function bM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(ii(n,t))return;e.uniform4fv(this.addr,t),si(n,t)}}function wM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ii(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),si(n,t)}else{if(ii(n,i))return;Rg.set(i),e.uniformMatrix2fv(this.addr,!1,Rg),si(n,i)}}function TM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ii(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),si(n,t)}else{if(ii(n,i))return;Cg.set(i),e.uniformMatrix3fv(this.addr,!1,Cg),si(n,i)}}function AM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ii(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),si(n,t)}else{if(ii(n,i))return;Eg.set(i),e.uniformMatrix4fv(this.addr,!1,Eg),si(n,i)}}function EM(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function CM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(ii(n,t))return;e.uniform2iv(this.addr,t),si(n,t)}}function RM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(ii(n,t))return;e.uniform3iv(this.addr,t),si(n,t)}}function PM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(ii(n,t))return;e.uniform4iv(this.addr,t),si(n,t)}}function IM(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function DM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(ii(n,t))return;e.uniform2uiv(this.addr,t),si(n,t)}}function LM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(ii(n,t))return;e.uniform3uiv(this.addr,t),si(n,t)}}function NM(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(ii(n,t))return;e.uniform4uiv(this.addr,t),si(n,t)}}function bh(e){if(e.version===0)e.compareFunction=Bd,e.needsUpdate=!0;return e}function UM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=bh(Zg);else r=Yg;n.setTexture2D(t||r,s)}function FM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Kg,s)}function OM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=bh($g);else r=jg;n.setTextureCube(t||r,s)}function BM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Jg,s)}function zM(e){switch(e){case 5126:return yM;case 35664:return MM;case 35665:return SM;case 35666:return bM;case 35674:return wM;case 35675:return TM;case 35676:return AM;case 5124:case 35670:return EM;case 35667:case 35671:return CM;case 35668:case 35672:return RM;case 35669:case 35673:return PM;case 5125:return IM;case 36294:return DM;case 36295:return LM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return BM}}function kM(e,t){e.uniform1fv(this.addr,t)}function GM(e,t){let n=ll(t,this.size,2);e.uniform2fv(this.addr,n)}function HM(e,t){let n=ll(t,this.size,3);e.uniform3fv(this.addr,n)}function WM(e,t){let n=ll(t,this.size,4);e.uniform4fv(this.addr,n)}function VM(e,t){let n=ll(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function XM(e,t){let n=ll(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qM(e,t){let n=ll(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function YM(e,t){e.uniform1iv(this.addr,t)}function ZM(e,t){e.uniform2iv(this.addr,t)}function $M(e,t){e.uniform3iv(this.addr,t)}function JM(e,t){e.uniform4iv(this.addr,t)}function KM(e,t){e.uniform1uiv(this.addr,t)}function jM(e,t){e.uniform2uiv(this.addr,t)}function QM(e,t){e.uniform3uiv(this.addr,t)}function eS(e,t){e.uniform4uiv(this.addr,t)}function tS(e,t,n){let i=this.cache,s=t.length,r=Sh(n,s);if(!ii(i,r))e.uniform1iv(this.addr,r),si(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=bh(Zg);else a=Yg;for(let l=0;l!==s;++l)n.setTexture2D(t[l]||a,r[l])}function nS(e,t,n){let i=this.cache,s=t.length,r=Sh(n,s);if(!ii(i,r))e.uniform1iv(this.addr,r),si(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Kg,r[a])}function iS(e,t,n){let i=this.cache,s=t.length,r=Sh(n,s);if(!ii(i,r))e.uniform1iv(this.addr,r),si(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=bh($g);else a=jg;for(let l=0;l!==s;++l)n.setTextureCube(t[l]||a,r[l])}function sS(e,t,n){let i=this.cache,s=t.length,r=Sh(n,s);if(!ii(i,r))e.uniform1iv(this.addr,r),si(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Jg,r[a])}function rS(e){switch(e){case 5126:return kM;case 35664:return GM;case 35665:return HM;case 35666:return WM;case 35674:return VM;case 35675:return XM;case 35676:return qM;case 5124:case 35670:return YM;case 35667:case 35671:return ZM;case 35668:case 35672:return $M;case 35669:case 35673:return JM;case 5125:return KM;case 36294:return jM;case 36295:return QM;case 36296:return eS;case 35678:case 36198:case 36298:case 36306:case 35682:return tS;case 35679:case 36299:case 36307:return nS;case 35680:case 36300:case 36308:case 36293:return iS;case 36289:case 36303:case 36311:case 36292:return sS}}class Qg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zM(t.type)}}class ev{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rS(t.type)}}class tv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var xp=/(\w+)(\])?(\[|\.)?/g;function Pg(e,t){e.seq.push(t),e.map[t.id]=t}function aS(e,t,n){let i=e.name,s=i.length;xp.lastIndex=0;while(!0){let r=xp.exec(i),a=xp.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o)l=l|0;if(c===void 0||c==="["&&a+2===s){Pg(n,c===void 0?new Qg(l,e,t):new ev(l,e,t));break}else{let f=n.map[l];if(f===void 0)f=new tv(l),Pg(n,f);n=f}}}class _c{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);aS(a,l,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],l=n[a.id];if(l.needsUpdate!==!1)a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Ig(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var oS=37297,lS=0;function cS(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}var Dg=new $t;function uS(e){on._getMatrix(Dg,on.workingColorSpace,e);let t=`mat3( ${Dg.elements.map((n)=>n.toFixed(4))} )`;switch(on.getTransfer(e)){case Ud:return[t,"LinearTransferOETF"];case yn:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Lg(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+cS(e.getShaderSource(t),l)}else return r}function hS(e,t){let n=uS(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fS={[Jl]:"Linear",[Kl]:"Reinhard",[jl]:"Cineon",[Ql]:"ACESFilmic",[tc]:"AgX",[Za]:"Neutral",[ec]:"Custom"};function dS(e,t){let n=fS[t];if(n===void 0)return Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var _h=new F;function pS(){on.getLuminanceCoefficients(_h);let e=_h.x.toFixed(4),t=_h.y.toFixed(4),n=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function mS(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xc).join(`
`)}function gS(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function vS(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,l=1;if(r.type===e.FLOAT_MAT2)l=2;if(r.type===e.FLOAT_MAT3)l=3;if(r.type===e.FLOAT_MAT4)l=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:l}}return n}function xc(e){return e!==""}function Ng(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ug(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yp(e){return e.replace(xS,_S)}function _S(e,t){let n=tn[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yp(n)}var yS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fg(e){return e.replace(yS,MS)}function MS(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Og(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var SS={[Zl]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};function bS(e){return SS[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wS={[na]:"ENVMAP_MODE_REFRACTION"};function TS(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return wS[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AS={[k0]:"ENVMAP_BLENDING_MULTIPLY",[G0]:"ENVMAP_BLENDING_MIX",[H0]:"ENVMAP_BLENDING_ADD"};function ES(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return AS[e.combine]||"ENVMAP_BLENDING_NONE"}function CS(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:l}=n,o=bS(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=TS(n),f=ES(n),h=mS(n),x=gS(r),v=s.createProgram(),M,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(xc).join(`
`),M.length>0)M+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(xc).join(`
`),m.length>0)m+=`
`}else M=[Og(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(xc).join(`
`),m=[Og(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ks?"#define TONE_MAPPING":"",n.toneMapping!==ks?tn.tonemapping_pars_fragment:"",n.toneMapping!==ks?dS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,hS("linearToOutputTexel",n.outputColorSpace),pS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xc).join(`
`);if(a=yp(a),a=Ng(a,n),a=Ug(a,n),l=yp(l),l=Ng(l,n),l=Ug(l,n),a=Fg(a),l=Fg(l),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",n.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let b=p+M+a,E=p+m+l,C=Ig(s,s.VERTEX_SHADER,b),P=Ig(s,s.FRAGMENT_SHADER,E);if(s.attachShader(v,C),s.attachShader(v,P),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function I(G){if(e.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(C)||"",z=s.getShaderInfoLog(P)||"",X=B.trim(),fe=V.trim(),U=z.trim(),k=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,v,C,P);else{let ie=Lg(s,C,"vertex"),me=Lg(s,P,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+X+`
`+ie+`
`+me)}else if(X!=="")Bt("WebGLProgram: Program Info Log:",X);else if(fe===""||U==="")L=!1;if(L)G.diagnostics={runnable:k,programLog:X,vertexShader:{log:fe,prefix:M},fragmentShader:{log:U,prefix:m}}}s.deleteShader(C),s.deleteShader(P),g=new _c(s,v),T=vS(s,v)}let g;this.getUniforms=function(){if(g===void 0)I(this);return g};let T;this.getAttributes=function(){if(T===void 0)I(this);return T};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(D===!1)D=s.getProgramParameter(v,oS);return D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lS++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=P,this}var RS=0;class nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new iv(e),t.set(e,n);return n}}class iv{constructor(e){this.id=RS++,this.code=e,this.usedTimes=0}}function PS(e){return e===ja||e===Yu||e===Zu}function IS(e,t,n,i,s,r){let a=new oc,l=new nv,o=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){if(o.add(g),g===0)return"uv";return`uv${g}`}function v(g,T,D,G,B,V){let z=G.fog,X=B.geometry,fe=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?G.environment:null,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||fe,U),L=h[g.type],ie=i.precision;if(g.precision!==null){if(ie=i.getMaxPrecision(g.precision),ie!==g.precision)Bt("WebGLProgram.getParameters:",g.precision,"not supported, using",ie,"instead.")}let me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Re=me!==void 0?me.length:0,ce=0;if(X.morphAttributes.position!==void 0)ce=1;if(X.morphAttributes.normal!==void 0)ce=2;if(X.morphAttributes.color!==void 0)ce=3;let q,se,ge,xe;if(L){let lt=Xs[L];q=lt.vertexShader,se=lt.fragmentShader}else{q=g.vertexShader,se=g.fragmentShader;let lt=l.getVertexShaderStage(g),Jt=l.getFragmentShaderStage(g);l.update(g,lt,Jt),ge=lt.id,xe=Jt.id}let Ue=e.getRenderTarget(),Pe=e.state.buffers.depth.getReversed(),Ve=B.isInstancedMesh===!0,Y=B.isBatchedMesh===!0,re=!!g.map,Ie=!!g.matcap,te=!!k,Z=te&&k.isPMREMTexture===!0,w=!!g.aoMap,oe=!!g.lightMap,_e=!!g.bumpMap&&g.wireframe===!1,de=!!g.normalMap,Se=!!g.displacementMap,Xe=!!g.emissiveMap,Fe=!!g.metalnessMap,ut=!!g.roughnessMap,W=g.anisotropy>0,kt=g.clearcoat>0,ue=g.diffuseRoughness>0,$e=g.dispersion>0,he=g.retroreflectivity>0,ot=g.iridescence>0,Ee=g.sheen>0,Ce=g.transmission>0,ft=W&&!!g.anisotropyMap,R=kt&&!!g.clearcoatMap,S=kt&&!!g.clearcoatNormalMap,j=kt&&!!g.clearcoatRoughnessMap,ve=ue&&!!g.diffuseRoughnessMap,pe=ot&&!!g.iridescenceMap,qe=ot&&!!g.iridescenceThicknessMap,Ke=Ee&&!!g.sheenColorMap,be=Ee&&!!g.sheenRoughnessMap,Ae=!!g.specularMap,it=!!g.specularColorMap,At=!!g.specularIntensityMap,H=Ce&&!!g.transmissionMap,we=Ce&&!!g.thicknessMap,Oe=!!g.gradientMap,et=!!g.alphaMap,ht=g.alphaTest>0,je=!!g.alphaHash,nt=!!g.extensions,rt=ks;if(g.toneMapped){if(Ue===null||Ue.isXRRenderTarget===!0)rt=e.toneMapping}let Ct=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,dt={shaderID:L,shaderType:g.type,shaderName:g.name,vertexShader:q,fragmentShader:se,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ie,batching:Y,batchingColor:Y&&B._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&B.instanceColor!==null,instancingMorph:Ve&&B.morphTexture!==null,outputColorSpace:Ue===null?e.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:on.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:re,matcap:Ie,envMap:te,envMapMode:te&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?Ct.length-1:null,envMapSize:Z?Ct[0].width:null,aoMap:w,lightMap:oe,bumpMap:_e,normalMap:de,displacementMap:Se,emissiveMap:Xe,normalMapObjectSpace:de&&g.normalMapType===Q0,normalMapTangentSpace:de&&g.normalMapType===Ld,packedNormalMap:de&&g.normalMapType===Ld&&PS(g.normalMap.format),metalnessMap:Fe,roughnessMap:ut,anisotropy:W,anisotropyMap:ft,clearcoat:kt,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:j,diffuseRoughness:ue,diffuseRoughnessMap:ve,dispersion:$e,retroreflection:he,iridescence:ot,iridescenceMap:pe,iridescenceThicknessMap:qe,sheen:Ee,sheenColorMap:Ke,sheenRoughnessMap:be,specularMap:Ae,specularColorMap:it,specularIntensityMap:At,transmission:Ce,transmissionMap:H,thicknessMap:we,gradientMap:Oe,opaque:g.transparent===!1&&g.blending===$l&&g.alphaToCoverage===!1,alphaMap:et,alphaTest:ht,alphaHash:je,combine:g.combine,mapUv:re&&x(g.map.channel),aoMapUv:w&&x(g.aoMap.channel),lightMapUv:oe&&x(g.lightMap.channel),bumpMapUv:_e&&x(g.bumpMap.channel),normalMapUv:de&&x(g.normalMap.channel),displacementMapUv:Se&&x(g.displacementMap.channel),emissiveMapUv:Xe&&x(g.emissiveMap.channel),metalnessMapUv:Fe&&x(g.metalnessMap.channel),roughnessMapUv:ut&&x(g.roughnessMap.channel),anisotropyMapUv:ft&&x(g.anisotropyMap.channel),clearcoatMapUv:R&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&x(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&x(g.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(g.sheenRoughnessMap.channel),specularMapUv:Ae&&x(g.specularMap.channel),specularColorMapUv:it&&x(g.specularColorMap.channel),specularIntensityMapUv:At&&x(g.specularIntensityMap.channel),transmissionMapUv:H&&x(g.transmissionMap.channel),thicknessMapUv:we&&x(g.thicknessMap.channel),alphaMapUv:et&&x(g.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(de||W),vertexNormals:!!X.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(re||et),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||X.attributes.normal===void 0&&de===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Pe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter((lt)=>lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:re&&g.map.isVideoTexture===!0&&on.getTransfer(g.map.colorSpace)===yn,decodeVideoTextureEmissive:Xe&&g.emissiveMap.isVideoTexture===!0&&on.getTransfer(g.emissiveMap.colorSpace)===yn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ln,flipSided:g.side===Mi,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:nt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&g.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return dt.vertexUv1s=o.has(1),dt.vertexUv2s=o.has(2),dt.vertexUv3s=o.has(3),o.clear(),dt}function M(g){let T=[];if(g.shaderID)T.push(g.shaderID);else T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let D in g.defines)T.push(D),T.push(g.defines[D]);if(g.isRawShaderMaterial===!1)m(T,g),p(T,g);return T.push(g.customProgramCacheKey),T.join()}function m(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function p(g,T){if(a.disableAll(),T.instancing)a.enable(0);if(T.instancingColor)a.enable(1);if(T.instancingMorph)a.enable(2);if(T.matcap)a.enable(3);if(T.envMap)a.enable(4);if(T.normalMapObjectSpace)a.enable(5);if(T.normalMapTangentSpace)a.enable(6);if(T.clearcoat)a.enable(7);if(T.iridescence)a.enable(8);if(T.alphaTest)a.enable(9);if(T.vertexColors)a.enable(10);if(T.vertexAlphas)a.enable(11);if(T.vertexUv1s)a.enable(12);if(T.vertexUv2s)a.enable(13);if(T.vertexUv3s)a.enable(14);if(T.vertexTangents)a.enable(15);if(T.anisotropy)a.enable(16);if(T.alphaHash)a.enable(17);if(T.batching)a.enable(18);if(T.dispersion)a.enable(19);if(T.retroreflection)a.enable(24);if(T.diffuseRoughness)a.enable(25);if(T.batchingColor)a.enable(20);if(T.gradientMap)a.enable(21);if(T.packedNormalMap)a.enable(22);if(T.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),T.fog)a.enable(0);if(T.useFog)a.enable(1);if(T.flatShading)a.enable(2);if(T.logarithmicDepthBuffer)a.enable(3);if(T.reversedDepthBuffer)a.enable(4);if(T.skinning)a.enable(5);if(T.morphTargets)a.enable(6);if(T.morphNormals)a.enable(7);if(T.morphColors)a.enable(8);if(T.premultipliedAlpha)a.enable(9);if(T.shadowMapEnabled)a.enable(10);if(T.doubleSided)a.enable(11);if(T.flipSided)a.enable(12);if(T.useDepthPacking)a.enable(13);if(T.dithering)a.enable(14);if(T.transmission)a.enable(15);if(T.sheen)a.enable(16);if(T.opaque)a.enable(17);if(T.pointsUvs)a.enable(18);if(T.decodeVideoTexture)a.enable(19);if(T.decodeVideoTextureEmissive)a.enable(20);if(T.alphaToCoverage)a.enable(21);if(T.numLightProbeGrids>0)a.enable(22);if(T.hasPositionAttribute)a.enable(23);g.push(a.mask)}function b(g){let T=h[g.type],D;if(T){let G=Xs[T];D=Cr.clone(G.uniforms)}else D=g.uniforms;return D}function E(g,T){let D=d.get(T);if(D!==void 0)++D.usedTimes;else D=new CS(e,T,g,s),c.push(D),d.set(T,D);return D}function C(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function P(g){l.remove(g)}function I(){l.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:b,acquireProgram:E,releaseProgram:C,releaseShaderCache:P,programs:c,dispose:I}}function DS(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let l=e.get(a);if(l===void 0)l={},e.set(a,l);return l}function i(a){e.delete(a)}function s(a,l,o){e.get(a)[l]=o}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function LS(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Bg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function zg(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let x=0;if(h.isInstancedMesh)x+=2;if(h.isSkinnedMesh)x+=1;return x}function l(h,x,v,M,m,p){let b=e[t];if(b===void 0)b={id:h.id,object:h,geometry:x,material:v,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:p},e[t]=b;else b.id=h.id,b.object=h,b.geometry=x,b.material=v,b.materialVariant=a(h),b.groupOrder=M,b.renderOrder=h.renderOrder,b.z=m,b.group=p;return t++,b}function o(h,x,v,M,m,p,b){if(b.reversedDepth===!0)m=-m;let E=l(h,x,v,M,m,p);if(v.transmission>0)i.push(E);else if(v.transparent===!0)s.push(E);else n.push(E)}function c(h,x,v,M,m,p){let b=l(h,x,v,M,m,p);if(v.transmission>0)i.unshift(b);else if(v.transparent===!0)s.unshift(b);else n.unshift(b)}function d(h,x){if(n.length>1)n.sort(h||LS);if(i.length>1)i.sort(x||Bg);if(s.length>1)s.sort(x||Bg)}function f(){for(let h=t,x=e.length;h<x;h++){let v=e[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:d}}function NS(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new zg,e.set(i,[a]);else if(s>=r.length)a=new zg,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function US(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new ct};break;case"SpotLight":n={position:new F,direction:new F,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":n={color:new ct,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function FS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var OS=0;function BS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function zS(e){let t=new US,n=FS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new sn,a=new sn;function l(c){let d=0,f=0,h=0,x=0,v=0,M=0,m=0,p=0,b=0,E=0,C=0,P=0,I=0,g=0,T=0,D=0;c.sort(BS);for(let B=0,V=c.length;B<V;B++){let z=c[B],{color:X,intensity:fe,distance:U}=z,k=null;if(z.shadow&&z.shadow.map)if(z.shadow.map.texture.format===ja)k=z.shadow.map.texture;else k=z.shadow.map.depthTexture||z.shadow.map.texture;if(z.isAmbientLight)d+=X.r*fe,f+=X.g*fe,h+=X.b*fe;else if(z.isSunLight){let L=t.get(z);if(L.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ie=z.shadow,me=n.get(z);me.shadowIntensity=ie.intensity,me.shadowBias=ie.bias,me.shadowNormalBias=ie.normalBias,me.shadowRadius=ie.radius,me.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[v]=me,i.sunShadowMap[v]=k;let Re=ie.getViewportCount();for(let ce=0;ce<Re;ce++)i.sunShadowMatrix[M+ce]=ie.getMatrix(ce),i.sunShadowCascade[M+ce]=ie._cascadeData[ce];M+=Re,v++}i.sun[x]=L,x++}else if(z.isDirectionalLight){let L=t.get(z);if(L.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ie=z.shadow,me=n.get(z);me.shadowIntensity=ie.intensity,me.shadowBias=ie.bias,me.shadowNormalBias=ie.normalBias,me.shadowRadius=ie.radius,me.shadowMapSize=ie.mapSize,i.directionalShadow[m]=me,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=z.shadow.matrix,P++}i.directional[m]=L,m++}else if(z.isSpotLight){let L=t.get(z);L.position.setFromMatrixPosition(z.matrixWorld),L.color.copy(X).multiplyScalar(fe),L.distance=U,L.coneCos=Math.cos(z.angle),L.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),L.decay=z.decay,i.spot[b]=L;let ie=z.shadow;if(z.map){if(i.spotLightMap[T]=z.map,T++,ie.updateMatrices(z),z.castShadow)D++}if(i.spotLightMatrix[b]=ie.matrix,z.castShadow){let me=n.get(z);me.shadowIntensity=ie.intensity,me.shadowBias=ie.bias,me.shadowNormalBias=ie.normalBias,me.shadowRadius=ie.radius,me.shadowMapSize=ie.mapSize,i.spotShadow[b]=me,i.spotShadowMap[b]=k,g++}b++}else if(z.isRectAreaLight){let L=t.get(z);L.color.copy(X).multiplyScalar(fe),L.halfWidth.set(z.width*0.5,0,0),L.halfHeight.set(0,z.height*0.5,0),i.rectArea[E]=L,E++}else if(z.isPointLight){let L=t.get(z);if(L.color.copy(z.color).multiplyScalar(z.intensity),L.distance=z.distance,L.decay=z.decay,z.castShadow){let ie=z.shadow,me=n.get(z);me.shadowIntensity=ie.intensity,me.shadowBias=ie.bias,me.shadowNormalBias=ie.normalBias,me.shadowRadius=ie.radius,me.shadowMapSize=ie.mapSize,me.shadowCameraNear=ie.camera.near,me.shadowCameraFar=ie.camera.far,i.pointShadow[p]=me,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=z.shadow.matrix,I++}i.point[p]=L,p++}else if(z.isHemisphereLight){let L=t.get(z);L.skyColor.copy(z.color).multiplyScalar(fe),L.groundColor.copy(z.groundColor).multiplyScalar(fe),i.hemi[C]=L,C++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2;else i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;let G=i.hash;if(G.sunLength!==x||G.directionalLength!==m||G.pointLength!==p||G.spotLength!==b||G.rectAreaLength!==E||G.hemiLength!==C||G.numSunShadows!==v||G.numDirectionalShadows!==P||G.numPointShadows!==I||G.numSpotShadows!==g||G.numSpotMaps!==T)i.sun.length=x,i.directional.length=m,i.spot.length=b,i.rectArea.length=E,i.point.length=p,i.hemi.length=C,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,G.sunLength=x,G.directionalLength=m,G.pointLength=p,G.spotLength=b,G.rectAreaLength=E,G.hemiLength=C,G.numSunShadows=v,G.numDirectionalShadows=P,G.numPointShadows=I,G.numSpotShadows=g,G.numSpotMaps=T,i.version=OS++}function o(c,d){let f=0,h=0,x=0,v=0,M=0,m=0,p=d.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let C=c[b];if(C.isSunLight){let P=i.sun[f];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(p),f++}else if(C.isDirectionalLight){let P=i.directional[h];P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),h++}else if(C.isSpotLight){let P=i.spot[v];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),v++}else if(C.isRectAreaLight){let P=i.rectArea[M];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(p),a.identity(),r.copy(C.matrixWorld),r.premultiply(p),a.extractRotation(r),P.halfWidth.set(C.width*0.5,0,0),P.halfHeight.set(0,C.height*0.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(C.isPointLight){let P=i.point[x];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(p),x++}else if(C.isHemisphereLight){let P=i.hemi[m];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:l,setupView:o,state:i}}function kg(e){let t=new zS(e),n=[],i=[],s=[];function r(f){d.camera=f,n.length=0,i.length=0,s.length=0}function a(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function l(f){i.push(f)}function o(){t.setup(n),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(n,f)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function kS(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),l;if(a===void 0)l=new kg(e),t.set(s,[l]);else if(r>=a.length)l=new kg(e),a.push(l);else l=a[r];return l}function i(){t=new WeakMap}return{get:n,dispose:i}}var GS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HS=`uniform sampler2D shadow_pass;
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
}`,WS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],VS=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Gg=new sn,vc=new F,_p=new F;function XS(e,t,n){let i=new qa,s=new De,r=new De,a=new Zt,l=new np,o=new ip,c={},d=n.maxTextureSize,f={[Qo]:Mi,[Mi]:Qo,[Ln]:Ln},h=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:GS,fragmentShader:HS}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let v=new rn;v.setAttribute("position",new zs(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new Ge(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let p=this.type;this.render=function(I,g,T){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(I.length===0)return;if(this.type===m0)Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zl;let D=e.getRenderTarget(),G=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),V=e.state;if(V.setBlending(_r),V.buffers.depth.getReversed()===!0)V.buffers.color.setClear(0,0,0,0);else V.buffers.color.setClear(1,1,1,1);V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=p!==this.type;if(z)g.traverse(function(X){if(X.material)if(Array.isArray(X.material))X.material.forEach((fe)=>fe.needsUpdate=!0);else X.material.needsUpdate=!0});for(let X=0,fe=I.length;X<fe;X++){let U=I[X],k=U.shadow;if(k===void 0){Bt("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let L=k.getFrameExtents();if(s.multiply(L),r.copy(k.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/L.x),s.x=r.x*L.x,k.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/L.y),s.y=r.y*L.y,k.mapSize.y=r.y}let ie=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ie,k.map===null||z===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===jo){if(U.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new An(s.x,s.y,{format:ja,type:Nn,minFilter:Un,magFilter:Un,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new ra(s.x,s.y,Gs),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=Ka,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Yi,k.map.depthTexture.magFilter=Yi}else{if(U.isPointLight)k.map=new Mh(s.x),k.map.depthTexture=new ih(s.x,sa);else k.map=new An(s.x,s.y),k.map.depthTexture=new ra(s.x,s.y,sa);if(k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=Ka,this.type===Zl)k.map.depthTexture.compareFunction=ie?Od:Fd,k.map.depthTexture.minFilter=Un,k.map.depthTexture.magFilter=Un;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Yi,k.map.depthTexture.magFilter=Yi}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let me=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(U.isPointLight!==!0)k.updateMatrices(U,T);let Re=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let ce=0;ce<me;ce++){let q=k.getCamera(ce);if(U.isPointLight){let{camera:se,matrix:ge}=k,xe=U.distance||se.far;if(xe!==se.far)se.far=xe,se.updateProjectionMatrix();vc.setFromMatrixPosition(U.matrixWorld),se.position.copy(vc),_p.copy(se.position),_p.add(WS[ce]),se.up.copy(VS[ce]),se.lookAt(_p),se.updateMatrixWorld(),ge.makeTranslation(-vc.x,-vc.y,-vc.z),Gg.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Gg,se.coordinateSystem,se.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,ce),e.clear();else{if(ce===0)e.setRenderTarget(k.map),e.clear();let se=k.getViewport(ce);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),V.viewport(a)}i=k.getFrustum(ce),C(g,T,q,U,Re,this.type)}if(k.isPointLightShadow!==!0&&this.type===jo)b(k,T);k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(D,G,B)};function b(I,g){let T=t.update(M);if(h.defines.VSM_SAMPLES!==I.blurSamples)h.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new An(s.x,s.y,{format:ja,type:Nn});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);h.uniforms.shadow_pass.value=I.map.depthTexture,h.uniforms.resolution.value.set(I.map.width,I.map.height),h.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(g,null,T,h,M,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value.set(I.map.width,I.map.height),x.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(g,null,T,x,M,null)}function E(I,g,T,D){let G=null,B=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(B!==void 0)G=B;else if(G=T.isPointLight===!0?o:l,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=G.uuid,z=g.uuid,X=c[V];if(X===void 0)X={},c[V]=X;let fe=X[z];if(fe===void 0)fe=G.clone(),X[z]=fe,g.addEventListener("dispose",P);G=fe}if(G.visible=g.visible,G.wireframe=g.wireframe,D===jo)G.side=g.shadowSide!==null?g.shadowSide:g.side;else G.side=g.shadowSide!==null?g.shadowSide:f[g.side];if(G.alphaMap=g.alphaMap,G.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,G.map=g.map,G.clipShadows=g.clipShadows,G.clippingPlanes=g.clippingPlanes,G.clipIntersection=g.clipIntersection,G.displacementMap=g.displacementMap,G.displacementScale=g.displacementScale,G.displacementBias=g.displacementBias,G.wireframeLinewidth=g.wireframeLinewidth,G.linewidth=g.linewidth,T.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let V=e.properties.get(G);V.light=T}return G}function C(I,g,T,D,G,B){if(I.visible===!1)return;if(I.layers.test(G)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&B===jo)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);let X=t.update(I),fe=I.material;if(Array.isArray(fe)){let U=X.groups;for(let k=0,L=U.length;k<L;k++){let ie=U[k],me=fe[ie.materialIndex];if(me&&me.visible){let Re=E(I,me,D,B);I.onBeforeShadow(e,I,g,T,X,Re,ie),e.renderBufferDirect(T,null,X,Re,I,ie),I.onAfterShadow(e,I,g,T,X,Re,ie)}}}else if(fe.visible){let U=E(I,fe,D,B);I.onBeforeShadow(e,I,g,T,X,U,null),e.renderBufferDirect(T,null,X,U,I,null),I.onAfterShadow(e,I,g,T,X,U,null)}}}let z=I.children;for(let X=0,fe=z.length;X<fe;X++)C(z[X],g,T,D,G,B)}function P(I){I.target.removeEventListener("dispose",P);for(let T in c){let D=c[T],G=I.target.uuid;if(G in D)D[G].dispose(),delete D[G]}}}function qS(e,t){function n(){let H=!1,we=new Zt,Oe=null,et=new Zt(0,0,0,0);return{setMask:function(ht){if(Oe!==ht&&!H)e.colorMask(ht,ht,ht,ht),Oe=ht},setLocked:function(ht){H=ht},setClear:function(ht,je,nt,rt,Ct){if(Ct===!0)ht*=rt,je*=rt,nt*=rt;if(we.set(ht,je,nt,rt),et.equals(we)===!1)e.clearColor(ht,je,nt,rt),et.copy(we)},reset:function(){H=!1,Oe=null,et.set(-1,0,0,0)}}}function i(){let H=!1,we=!1,Oe=null,et=null,ht=null;return{setReversed:function(je){if(we!==je){let nt=t.get("EXT_clip_control");if(je)nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT);else nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);we=je;let rt=ht;ht=null,this.setClear(rt)}},getReversed:function(){return we},setTest:function(je){if(je)Pe(e.DEPTH_TEST);else Ve(e.DEPTH_TEST)},setMask:function(je){if(Oe!==je&&!H)e.depthMask(je),Oe=je},setFunc:function(je){if(we)je=lg[je];if(et!==je){switch(je){case L0:e.depthFunc(e.NEVER);break;case N0:e.depthFunc(e.ALWAYS);break;case U0:e.depthFunc(e.LESS);break;case $f:e.depthFunc(e.LEQUAL);break;case F0:e.depthFunc(e.EQUAL);break;case O0:e.depthFunc(e.GEQUAL);break;case B0:e.depthFunc(e.GREATER);break;case z0:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}et=je}},setLocked:function(je){H=je},setClear:function(je){if(ht!==je){if(ht=je,we)je=1-je;e.clearDepth(je)}},reset:function(){H=!1,Oe=null,et=null,ht=null,we=!1}}}function s(){let H=!1,we=null,Oe=null,et=null,ht=null,je=null,nt=null,rt=null,Ct=null;return{setTest:function(dt){if(!H)if(dt)Pe(e.STENCIL_TEST);else Ve(e.STENCIL_TEST)},setMask:function(dt){if(we!==dt&&!H)e.stencilMask(dt),we=dt},setFunc:function(dt,lt,Jt){if(Oe!==dt||et!==lt||ht!==Jt)e.stencilFunc(dt,lt,Jt),Oe=dt,et=lt,ht=Jt},setOp:function(dt,lt,Jt){if(je!==dt||nt!==lt||rt!==Jt)e.stencilOp(dt,lt,Jt),je=dt,nt=lt,rt=Jt},setLocked:function(dt){H=dt},setClear:function(dt){if(Ct!==dt)e.clearStencil(dt),Ct=dt},reset:function(){H=!1,we=null,Oe=null,et=null,ht=null,je=null,nt=null,rt=null,Ct=null}}}let r=new n,a=new i,l=new s,o={},c=new WeakMap,d={},f={},h={},x=new WeakMap,v=[],M=null,m=!1,p=null,b=null,E=null,C=null,P=null,I=null,g=null,T=new ct(0,0,0),D=0,G=!1,B=null,V=null,z=null,X=null,fe=null,U=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,L=0,ie=e.getParameter(e.VERSION);if(ie.indexOf("WebGL")!==-1)L=parseFloat(/^WebGL (\d)/.exec(ie)[1]),k=L>=1;else if(ie.indexOf("OpenGL ES")!==-1)L=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),k=L>=2;let me=null,Re={},ce=e.getParameter(e.SCISSOR_BOX),q=e.getParameter(e.VIEWPORT),se=new Zt().fromArray(ce),ge=new Zt().fromArray(q);function xe(H,we,Oe,et){let ht=new Uint8Array(4),je=e.createTexture();e.bindTexture(H,je),e.texParameteri(H,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(H,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let nt=0;nt<Oe;nt++)if(H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY)e.texImage3D(we,0,e.RGBA,1,1,et,0,e.RGBA,e.UNSIGNED_BYTE,ht);else e.texImage2D(we+nt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ht);return je}let Ue={};Ue[e.TEXTURE_2D]=xe(e.TEXTURE_2D,e.TEXTURE_2D,1),Ue[e.TEXTURE_CUBE_MAP]=xe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[e.TEXTURE_2D_ARRAY]=xe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ue[e.TEXTURE_3D]=xe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Pe(e.DEPTH_TEST),a.setFunc($f),de(!1),Se(qf),Pe(e.CULL_FACE),oe(_r);function Pe(H){if(d[H]!==!0)e.enable(H),d[H]=!0}function Ve(H){if(d[H]!==!1)e.disable(H),d[H]=!1}function Y(H,we){if(H===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===we&&h[e.READ_FRAMEBUFFER]===we)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,we),h[e.DRAW_FRAMEBUFFER]=we,h[e.READ_FRAMEBUFFER]=we,!0}if(h[H]===we)return!1;return e.bindFramebuffer(H,we),h[H]=we,!0}function re(H){if(H===e.FRAMEBUFFER)H=e.DRAW_FRAMEBUFFER;return h[H]||null}function Ie(H,we){let Oe=v,et=!1;if(H){if(Oe=x.get(we),Oe===void 0)Oe=[],x.set(we,Oe);let ht=H.textures;if(Oe.length!==ht.length||Oe[0]!==e.COLOR_ATTACHMENT0){for(let je=0,nt=ht.length;je<nt;je++)Oe[je]=e.COLOR_ATTACHMENT0+je;Oe.length=ht.length,et=!0}}else if(Oe[0]!==e.BACK)Oe[0]=e.BACK,et=!0;if(et)e.drawBuffers(Oe)}function te(H){if(M!==H)return e.useProgram(H),M=H,!0;return!1}let Z={[el]:e.FUNC_ADD,[g0]:e.FUNC_SUBTRACT,[v0]:e.FUNC_REVERSE_SUBTRACT};Z[x0]=e.MIN,Z[_0]=e.MAX;let w={[y0]:e.ZERO,[zu]:e.ONE,[M0]:e.SRC_COLOR,[S0]:e.SRC_ALPHA,[C0]:e.SRC_ALPHA_SATURATE,[A0]:e.DST_COLOR,[w0]:e.DST_ALPHA,[ku]:e.ONE_MINUS_SRC_COLOR,[b0]:e.ONE_MINUS_SRC_ALPHA,[E0]:e.ONE_MINUS_DST_COLOR,[T0]:e.ONE_MINUS_DST_ALPHA,[R0]:e.CONSTANT_COLOR,[P0]:e.ONE_MINUS_CONSTANT_COLOR,[I0]:e.CONSTANT_ALPHA,[D0]:e.ONE_MINUS_CONSTANT_ALPHA};function oe(H,we,Oe,et,ht,je,nt,rt,Ct,dt){if(H===_r){if(m===!0)Ve(e.BLEND),m=!1;return}if(m===!1)Pe(e.BLEND),m=!0;if(H!==Bu){if(H!==p||dt!==G){if(b!==el||P!==el)e.blendEquation(e.FUNC_ADD),b=el,P=el;if(dt)switch(H){case $l:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zt:e.blendFunc(e.ONE,e.ONE);break;case Yf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Zf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ot("WebGLState: Invalid blending: ",H);break}else switch(H){case $l:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Yf:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zf:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",H);break}E=null,C=null,I=null,g=null,T.set(0,0,0),D=0,p=H,G=dt}return}if(ht=ht||we,je=je||Oe,nt=nt||et,we!==b||ht!==P)e.blendEquationSeparate(Z[we],Z[ht]),b=we,P=ht;if(Oe!==E||et!==C||je!==I||nt!==g)e.blendFuncSeparate(w[Oe],w[et],w[je],w[nt]),E=Oe,C=et,I=je,g=nt;if(rt.equals(T)===!1||Ct!==D)e.blendColor(rt.r,rt.g,rt.b,Ct),T.copy(rt),D=Ct;p=H,G=!1}function _e(H,we){H.side===Ln?Ve(e.CULL_FACE):Pe(e.CULL_FACE);let Oe=H.side===Mi;if(we)Oe=!Oe;de(Oe),H.blending===$l&&H.transparent===!1?oe(_r):oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let et=H.stencilWrite;if(l.setTest(et),et)l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass);Fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Pe(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function de(H){if(B!==H){if(H)e.frontFace(e.CW);else e.frontFace(e.CCW);B=H}}function Se(H){if(H!==d0){if(Pe(e.CULL_FACE),H!==V)if(H===qf)e.cullFace(e.BACK);else if(H===p0)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ve(e.CULL_FACE);V=H}function Xe(H){if(H!==z){if(k)e.lineWidth(H);z=H}}function Fe(H,we,Oe){if(H){if(Pe(e.POLYGON_OFFSET_FILL),X!==we||fe!==Oe){if(X=we,fe=Oe,a.getReversed())we=-we,Oe=-Oe;e.polygonOffset(we,Oe)}}else Ve(e.POLYGON_OFFSET_FILL)}function ut(H){if(H)Pe(e.SCISSOR_TEST);else Ve(e.SCISSOR_TEST)}function W(H){if(H===void 0)H=e.TEXTURE0+U-1;if(me!==H)e.activeTexture(H),me=H}function kt(H,we,Oe){if(Oe===void 0)if(me===null)Oe=e.TEXTURE0+U-1;else Oe=me;let et=Re[Oe];if(et===void 0)et={type:void 0,texture:void 0},Re[Oe]=et;if(et.type!==H||et.texture!==we){if(me!==Oe)e.activeTexture(Oe),me=Oe;e.bindTexture(H,we||Ue[H]),et.type=H,et.texture=we}}function ue(){let H=Re[me];if(H!==void 0&&H.type!==void 0)e.bindTexture(H.type,null),H.type=void 0,H.texture=void 0}function $e(){try{e.compressedTexImage2D(...arguments)}catch(H){Ot("WebGLState:",H)}}function he(){try{e.compressedTexImage3D(...arguments)}catch(H){Ot("WebGLState:",H)}}function ot(){try{e.texSubImage2D(...arguments)}catch(H){Ot("WebGLState:",H)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(H){Ot("WebGLState:",H)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(H){Ot("WebGLState:",H)}}function ft(){try{e.compressedTexSubImage3D(...arguments)}catch(H){Ot("WebGLState:",H)}}function R(){try{e.texStorage2D(...arguments)}catch(H){Ot("WebGLState:",H)}}function S(){try{e.texStorage3D(...arguments)}catch(H){Ot("WebGLState:",H)}}function j(){try{e.texImage2D(...arguments)}catch(H){Ot("WebGLState:",H)}}function ve(){try{e.texImage3D(...arguments)}catch(H){Ot("WebGLState:",H)}}function pe(H){if(f[H]!==void 0)return f[H];else return e.getParameter(H)}function qe(H,we){if(f[H]!==we)e.pixelStorei(H,we),f[H]=we}function Ke(H){if(se.equals(H)===!1)e.scissor(H.x,H.y,H.z,H.w),se.copy(H)}function be(H){if(ge.equals(H)===!1)e.viewport(H.x,H.y,H.z,H.w),ge.copy(H)}function Ae(H,we){let Oe=c.get(we);if(Oe===void 0)Oe=new WeakMap,c.set(we,Oe);let et=Oe.get(H);if(et===void 0)et=e.getUniformBlockIndex(we,H.name),e.uniformBlockBinding(we,et,et),Oe.set(H,et)}function it(H,we,Oe){let ht=c.get(we).get(H);if(o[ht]!==Oe)e.bindBufferBase(e.UNIFORM_BUFFER,ht,Oe),o[ht]=Oe}function At(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},me=null,Re={},h={},o={},x=new WeakMap,v=[],M=null,m=!1,p=null,b=null,E=null,C=null,P=null,I=null,g=null,T=new ct(0,0,0),D=0,G=!1,B=null,V=null,z=null,X=null,fe=null,se.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Pe,disable:Ve,bindFramebuffer:Y,getBoundFramebuffer:re,drawBuffers:Ie,useProgram:te,setBlending:oe,setMaterial:_e,setFlipSided:de,setCullFace:Se,setLineWidth:Xe,setPolygonOffset:Fe,setScissorTest:ut,activeTexture:W,bindTexture:kt,unbindTexture:ue,compressedTexImage2D:$e,compressedTexImage3D:he,texImage2D:j,texImage3D:ve,pixelStorei:qe,getParameter:pe,updateUBOMapping:Ae,uniformBlockBinding:it,texStorage2D:R,texStorage3D:S,texSubImage2D:ot,texSubImage3D:Ee,compressedTexSubImage2D:Ce,compressedTexSubImage3D:ft,scissor:Ke,viewport:be,reset:At}}function YS(e,t,n,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,d=new WeakMap,f=new Set,h,x=new WeakMap,v=new Set,M=new FinalizationRegistry((R)=>v.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function p(R,S){return m?new OffscreenCanvas(R,S):Vl("canvas")}function b(R,S,j){let ve=1,pe=ft(R);if(pe.width>j||pe.height>j)ve=j/Math.max(pe.width,pe.height);if(ve<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let qe=Math.floor(ve*pe.width),Ke=Math.floor(ve*pe.height);if(h===void 0)h=p(qe,Ke);let be=S?p(qe,Ke):h;return be.width=qe,be.height=Ke,be.getContext("2d").drawImage(R,0,0,qe,Ke),Bt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+qe+"x"+Ke+")."),be}else{if("data"in R)Bt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+").");return R}return R}function E(R){if(R.type===Gs&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function C(R){e.generateMipmap(R)}function P(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function I(R,S,j,ve,pe,qe=!1){if(R!==null){if(e[R]!==void 0)return e[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ke;if(ve){if(Ke=t.get("EXT_texture_norm16"),!Ke)Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let be=S;if(S===e.RED){if(j===e.FLOAT)be=e.R32F;if(j===e.HALF_FLOAT)be=e.R16F;if(j===e.UNSIGNED_BYTE)be=e.R8;if(j===e.UNSIGNED_SHORT&&Ke)be=Ke.R16_EXT;if(j===e.SHORT&&Ke)be=Ke.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(j===e.UNSIGNED_BYTE)be=e.R8UI;if(j===e.UNSIGNED_SHORT)be=e.R16UI;if(j===e.UNSIGNED_INT)be=e.R32UI;if(j===e.BYTE)be=e.R8I;if(j===e.SHORT)be=e.R16I;if(j===e.INT)be=e.R32I}if(S===e.RG){if(j===e.FLOAT)be=e.RG32F;if(j===e.HALF_FLOAT)be=e.RG16F;if(j===e.UNSIGNED_BYTE)be=e.RG8;if(j===e.UNSIGNED_SHORT&&Ke)be=Ke.RG16_EXT;if(j===e.SHORT&&Ke)be=Ke.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(j===e.UNSIGNED_BYTE)be=e.RG8UI;if(j===e.UNSIGNED_SHORT)be=e.RG16UI;if(j===e.UNSIGNED_INT)be=e.RG32UI;if(j===e.BYTE)be=e.RG8I;if(j===e.SHORT)be=e.RG16I;if(j===e.INT)be=e.RG32I}if(S===e.RGB_INTEGER){if(j===e.UNSIGNED_BYTE)be=e.RGB8UI;if(j===e.UNSIGNED_SHORT)be=e.RGB16UI;if(j===e.UNSIGNED_INT)be=e.RGB32UI;if(j===e.BYTE)be=e.RGB8I;if(j===e.SHORT)be=e.RGB16I;if(j===e.INT)be=e.RGB32I}if(S===e.RGBA_INTEGER){if(j===e.UNSIGNED_BYTE)be=e.RGBA8UI;if(j===e.UNSIGNED_SHORT)be=e.RGBA16UI;if(j===e.UNSIGNED_INT)be=e.RGBA32UI;if(j===e.BYTE)be=e.RGBA8I;if(j===e.SHORT)be=e.RGBA16I;if(j===e.INT)be=e.RGBA32I}if(S===e.RGB){if(j===e.UNSIGNED_SHORT&&Ke)be=Ke.RGB16_EXT;if(j===e.SHORT&&Ke)be=Ke.RGB16_SNORM_EXT;if(j===e.UNSIGNED_INT_5_9_9_9_REV)be=e.RGB9_E5;if(j===e.UNSIGNED_INT_10F_11F_11F_REV)be=e.R11F_G11F_B10F}if(S===e.RGBA){let Ae=qe?Ud:on.getTransfer(pe);if(j===e.FLOAT)be=e.RGBA32F;if(j===e.HALF_FLOAT)be=e.RGBA16F;if(j===e.UNSIGNED_BYTE)be=Ae===yn?e.SRGB8_ALPHA8:e.RGBA8;if(j===e.UNSIGNED_SHORT&&Ke)be=Ke.RGBA16_EXT;if(j===e.SHORT&&Ke)be=Ke.RGBA16_SNORM_EXT;if(j===e.UNSIGNED_SHORT_4_4_4_4)be=e.RGBA4;if(j===e.UNSIGNED_SHORT_5_5_5_1)be=e.RGB5_A1}if(be===e.R16F||be===e.R32F||be===e.RG16F||be===e.RG32F||be===e.RGBA16F||be===e.RGBA32F)t.get("EXT_color_buffer_float");return be}function g(R,S){let j;if(R){if(S===null||S===sa||S===Ja)j=e.DEPTH24_STENCIL8;else if(S===Gs)j=e.DEPTH32F_STENCIL8;else if(S===sc)j=e.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===sa||S===Ja)j=e.DEPTH_COMPONENT24;else if(S===Gs)j=e.DEPTH_COMPONENT32F;else if(S===sc)j=e.DEPTH_COMPONENT16;return j}function T(R,S){if(E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Yi&&R.minFilter!==Un)return Math.log2(Math.max(S.width,S.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return S.mipmaps.length;else return 1}function D(R){let S=new WeakRef(R);i.get(R).__ref=S,v.add(S),M.register(R,S,S)}function G(R){let S=i.get(R).__ref;if(S===void 0)return;v.delete(S),M.unregister(S)}function B(R){z(R.target)}function V(R){X(R.target)}function z(R){if(R.removeEventListener("dispose",B),G(R),U(R),R.isVideoTexture)d.delete(R);if(R.isHTMLTexture)f.delete(R)}function X(R){R.removeEventListener("dispose",V),G(R),L(R)}function fe(){for(let R of v){let S=R.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)X(S);else z(S)}v.clear(),f.clear()}function U(R){let S=i.get(R);if(S.__webglInit===void 0)return;let j=R.source,ve=x.get(j);if(ve){let pe=ve[S.__cacheKey];if(pe.usedTimes--,pe.usedTimes===0)k(R);if(Object.keys(ve).length===0)x.delete(j)}i.remove(R)}function k(R){let S=i.get(R);e.deleteTexture(S.__webglTexture);let j=R.source,ve=x.get(j);delete ve[S.__cacheKey],a.memory.textures--}function L(R){let S=i.get(R);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let j=R.depthTexture;if(j&&j.renderTarget===R)z(j);if(R.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(S.__webglFramebuffer[pe]))for(let qe=0;qe<S.__webglFramebuffer[pe].length;qe++)e.deleteFramebuffer(S.__webglFramebuffer[pe][qe]);else e.deleteFramebuffer(S.__webglFramebuffer[pe]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[pe])}else{if(Array.isArray(S.__webglFramebuffer))for(let pe=0;pe<S.__webglFramebuffer.length;pe++)e.deleteFramebuffer(S.__webglFramebuffer[pe]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let pe=0;pe<S.__webglColorRenderbuffer.length;pe++)if(S.__webglColorRenderbuffer[pe])e.deleteRenderbuffer(S.__webglColorRenderbuffer[pe])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ve=R.textures;for(let pe=0,qe=ve.length;pe<qe;pe++){let Ke=i.get(ve[pe]);if(Ke.__webglTexture)e.deleteTexture(Ke.__webglTexture),a.memory.textures--;i.remove(ve[pe])}i.remove(R)}let ie=0;function me(){ie=0}function Re(){return ie}function ce(R){ie=R}function q(){let R=ie;if(R>=s.maxTextures)Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return ie+=1,R}function se(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ge(R,S){let j=i.get(R);if(R.isVideoTexture)Ee(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&j.__version!==R.version){let ve=R.image;if(ve===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(j,R,S);return}}else if(R.isExternalTexture)j.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,j.__webglTexture,e.TEXTURE0+S)}function xe(R,S){let j=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){oe(j,R,S);return}else if(R.isExternalTexture)j.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,j.__webglTexture,e.TEXTURE0+S)}function Ue(R,S){let j=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){oe(j,R,S);return}n.bindTexture(e.TEXTURE_3D,j.__webglTexture,e.TEXTURE0+S)}function Pe(R,S){let j=i.get(R);if(R.version>0&&j.__version!==R.version){_e(j,R,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture,e.TEXTURE0+S)}let Ve={[W0]:e.REPEAT,[Gu]:e.CLAMP_TO_EDGE,[V0]:e.MIRRORED_REPEAT},Y={[Yi]:e.NEAREST,[Hu]:e.NEAREST_MIPMAP_NEAREST,[Jf]:e.NEAREST_MIPMAP_LINEAR,[Un]:e.LINEAR,[X0]:e.LINEAR_MIPMAP_NEAREST,[ia]:e.LINEAR_MIPMAP_LINEAR},re={[eg]:e.NEVER,[Bd]:e.ALWAYS,[tg]:e.LESS,[Fd]:e.LEQUAL,[ng]:e.EQUAL,[Od]:e.GEQUAL,[ig]:e.GREATER,[sg]:e.NOTEQUAL};function Ie(R,S){let{magFilter:j,minFilter:ve}=S;if(S.type===Gs&&S.format!==Ka&&S.format!==Mr&&t.has("OES_texture_float_linear")===!1){if(j!==Yi||ve!==Yi&&ve!==Hu)ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");j=Yi,ve=ve!==Yi&&ve!==Un&&S.mipmaps.length>0?Hu:Yi}if(e.texParameteri(R,e.TEXTURE_WRAP_S,Ve[S.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Ve[S.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,Ve[S.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,Y[j]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Y[ve]),S.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,re[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Yi)return;if(S.minFilter!==Jf&&S.minFilter!==ia)return;if(S.type===Gs&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let pe=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function te(R,S){let j=!1;if(R.__webglInit===void 0)R.__webglInit=!0,S.addEventListener("dispose",B),D(S);let ve=S.source,pe=x.get(ve);if(pe===void 0)pe={},x.set(ve,pe);let qe=se(S);if(qe!==R.__cacheKey){if(pe[qe]===void 0)pe[qe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,j=!0;pe[qe].usedTimes++;let Ke=pe[R.__cacheKey];if(Ke!==void 0){if(pe[R.__cacheKey].usedTimes--,Ke.usedTimes===0)k(S)}R.__cacheKey=qe,R.__webglTexture=pe[qe].texture}return j}function Z(R,S,j){return Math.floor(Math.floor(R/j)/S)}function w(R,S,j,ve){let qe=R.updateRanges;if(qe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,j,ve,S.data);else{qe.sort((At,H)=>At.start-H.start);let Ke=0;for(let At=1;At<qe.length;At++){let H=qe[Ke],we=qe[At],Oe=H.start+H.count,et=Z(we.start,S.width,4),ht=Z(H.start,S.width,4);if(we.start<=Oe+1&&et===ht&&Z(we.start+we.count-1,S.width,4)===et)H.count=Math.max(H.count,we.start+we.count-H.start);else++Ke,qe[Ke]=we}qe.length=Ke+1;let be=n.getParameter(e.UNPACK_ROW_LENGTH),Ae=n.getParameter(e.UNPACK_SKIP_PIXELS),it=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let At=0,H=qe.length;At<H;At++){let we=qe[At],Oe=Math.floor(we.start/4),et=Math.ceil(we.count/4),ht=Oe%S.width,je=Math.floor(Oe/S.width),nt=et,rt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(e.UNPACK_SKIP_ROWS,je),n.texSubImage2D(e.TEXTURE_2D,0,ht,je,nt,1,j,ve,S.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,be),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(e.UNPACK_SKIP_ROWS,it)}}function oe(R,S,j){let ve=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)ve=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)ve=e.TEXTURE_3D;let pe=te(R,S),qe=S.source;n.bindTexture(ve,R.__webglTexture,e.TEXTURE0+j);let Ke=i.get(qe);if(qe.version!==Ke.__version||pe===!0){if(n.activeTexture(e.TEXTURE0+j),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let rt=on.getPrimaries(on.workingColorSpace),Ct=S.colorSpace===Qa?null:on.getPrimaries(S.colorSpace),dt=S.colorSpace===Qa||rt===Ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let Ae=b(S.image,!1,s.maxTextureSize);Ae=Ce(S,Ae);let it=r.convert(S.format,S.colorSpace),At=r.convert(S.type),H=I(S.internalFormat,it,At,S.normalized,S.colorSpace,S.isVideoTexture);Ie(ve,S);let we,Oe=S.mipmaps,et=S.isVideoTexture!==!0,ht=Ke.__version===void 0||pe===!0,je=qe.dataReady,nt=T(S,Ae);if(S.isDepthTexture){if(H=g(S.format===Mr,S.type),ht)if(et)n.texStorage2D(e.TEXTURE_2D,1,H,Ae.width,Ae.height);else n.texImage2D(e.TEXTURE_2D,0,H,Ae.width,Ae.height,0,it,At,null)}else if(S.isDataTexture)if(Oe.length>0){if(et&&ht)n.texStorage2D(e.TEXTURE_2D,nt,H,Oe[0].width,Oe[0].height);for(let rt=0,Ct=Oe.length;rt<Ct;rt++)if(we=Oe[rt],et){if(je)n.texSubImage2D(e.TEXTURE_2D,rt,0,0,we.width,we.height,it,At,we.data)}else n.texImage2D(e.TEXTURE_2D,rt,H,we.width,we.height,0,it,At,we.data);S.generateMipmaps=!1}else if(et){if(ht)n.texStorage2D(e.TEXTURE_2D,nt,H,Ae.width,Ae.height);if(je)w(S,Ae,it,At)}else n.texImage2D(e.TEXTURE_2D,0,H,Ae.width,Ae.height,0,it,At,Ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(et&&ht)n.texStorage3D(e.TEXTURE_2D_ARRAY,nt,H,Oe[0].width,Oe[0].height,Ae.depth);for(let rt=0,Ct=Oe.length;rt<Ct;rt++)if(we=Oe[rt],S.format!==yr)if(it!==null)if(et){if(je)if(S.layerUpdates.size>0){let dt=vp(we.width,we.height,S.format,S.type);for(let lt of S.layerUpdates){let Jt=we.data.subarray(lt*dt/we.data.BYTES_PER_ELEMENT,(lt+1)*dt/we.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,lt,we.width,we.height,1,it,Jt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,we.width,we.height,Ae.depth,it,we.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,H,we.width,we.height,Ae.depth,0,we.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(et){if(je)n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,we.width,we.height,Ae.depth,it,At,we.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,rt,H,we.width,we.height,Ae.depth,0,it,At,we.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(et&&ht)n.texStorage2D(e.TEXTURE_2D,nt,H,Oe[0].width,Oe[0].height);for(let rt=0,Ct=Oe.length;rt<Ct;rt++)if(we=Oe[rt],S.format!==yr)if(it!==null)if(et){if(je)n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,we.width,we.height,it,we.data)}else n.compressedTexImage2D(e.TEXTURE_2D,rt,H,we.width,we.height,0,we.data);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(et){if(je)n.texSubImage2D(e.TEXTURE_2D,rt,0,0,we.width,we.height,it,At,we.data)}else n.texImage2D(e.TEXTURE_2D,rt,H,we.width,we.height,0,it,At,we.data)}else if(S.isDataArrayTexture)if(et){if(ht)n.texStorage3D(e.TEXTURE_2D_ARRAY,nt,H,Ae.width,Ae.height,Ae.depth);if(je)if(S.layerUpdates.size>0){let rt=vp(Ae.width,Ae.height,S.format,S.type);for(let Ct of S.layerUpdates){let dt=Ae.data.subarray(Ct*rt/Ae.data.BYTES_PER_ELEMENT,(Ct+1)*rt/Ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ct,Ae.width,Ae.height,1,it,At,dt)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,it,At,Ae.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,H,Ae.width,Ae.height,Ae.depth,0,it,At,Ae.data);else if(S.isData3DTexture)if(et){if(ht)n.texStorage3D(e.TEXTURE_3D,nt,H,Ae.width,Ae.height,Ae.depth);if(je)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,it,At,Ae.data)}else n.texImage3D(e.TEXTURE_3D,0,H,Ae.width,Ae.height,Ae.depth,0,it,At,Ae.data);else if(S.isFramebufferTexture){if(ht)if(et)n.texStorage2D(e.TEXTURE_2D,nt,H,Ae.width,Ae.height);else{let rt=Ae.width,Ct=Ae.height;for(let dt=0;dt<nt;dt++)n.texImage2D(e.TEXTURE_2D,dt,H,rt,Ct,0,it,At,null),rt>>=1,Ct>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let rt=e.canvas;if(rt.getAttribute("content")!=="drawable")rt.setAttribute("content","drawable");if(!Ae.hasAttribute("drawable"))Ae.setAttribute("drawable","");if(Ae.parentNode!==rt){rt.appendChild(Ae),f.add(S),rt.onpaint=(Jt)=>{let Fn=Jt.changedElements;for(let ri of f)if(Fn.includes(ri.image))ri.needsUpdate=!0},rt.requestPaint();return}let Ct;try{Ct=rt.getElementImageDefaultSize(Ae)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;rt.requestPaint();return}let dt=Math.ceil(Ct.width),lt=Math.ceil(Ct.height);if(dt===0||lt===0)return;if(ht||R.__width!==dt||R.__height!==lt)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,dt,lt,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=dt,R.__height=lt;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Ae,{width:dt,height:lt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(et&&ht){let rt=ft(Oe[0]);n.texStorage2D(e.TEXTURE_2D,nt,H,rt.width,rt.height)}for(let rt=0,Ct=Oe.length;rt<Ct;rt++)if(we=Oe[rt],et){if(je)n.texSubImage2D(e.TEXTURE_2D,rt,0,0,it,At,we)}else n.texImage2D(e.TEXTURE_2D,rt,H,it,At,we);S.generateMipmaps=!1}else if(et){if(ht){let rt=ft(Ae);n.texStorage2D(e.TEXTURE_2D,nt,H,rt.width,rt.height)}if(je)n.texSubImage2D(e.TEXTURE_2D,0,0,0,it,At,Ae)}else n.texImage2D(e.TEXTURE_2D,0,H,it,At,Ae);if(E(S)&&S.mipmapsAutoUpdate===!0)C(ve);if(Ke.__version=qe.version,S.onUpdate)S.onUpdate(S)}R.__version=S.version}function _e(R,S,j){if(S.image.length!==6)return;let ve=te(R,S),pe=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+j);let qe=i.get(pe);if(pe.version!==qe.__version||ve===!0){n.activeTexture(e.TEXTURE0+j);let Ke=on.getPrimaries(on.workingColorSpace),be=S.colorSpace===Qa?null:on.getPrimaries(S.colorSpace),Ae=S.colorSpace===Qa||Ke===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let it=S.isCompressedTexture||S.image[0].isCompressedTexture,At=S.image[0]&&S.image[0].isDataTexture,H=[];for(let lt=0;lt<6;lt++){if(!it&&!At)H[lt]=b(S.image[lt],!0,s.maxCubemapSize);else H[lt]=At?S.image[lt].image:S.image[lt];H[lt]=Ce(S,H[lt])}let we=H[0],Oe=r.convert(S.format,S.colorSpace),et=r.convert(S.type),ht=I(S.internalFormat,Oe,et,S.normalized,S.colorSpace),je=S.isVideoTexture!==!0,nt=qe.__version===void 0||ve===!0,rt=pe.dataReady,Ct=T(S,we);Ie(e.TEXTURE_CUBE_MAP,S);let dt;if(S.isDepthTexture){if(ht=g(S.format===Mr,S.type),nt)if(je)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ht,we.width,we.height);else for(let lt=0;lt<6;lt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ht,we.width,we.height,0,Oe,et,null)}else if(it){if(je&&nt)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ct,ht,we.width,we.height);for(let lt=0;lt<6;lt++){dt=H[lt].mipmaps;for(let Jt=0;Jt<dt.length;Jt++){let Fn=dt[Jt];if(S.format!==yr)if(Oe!==null)if(je){if(rt)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Jt,0,0,Fn.width,Fn.height,Oe,Fn.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Jt,ht,Fn.width,Fn.height,0,Fn.data);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(je){if(rt)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Jt,0,0,Fn.width,Fn.height,Oe,et,Fn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Jt,ht,Fn.width,Fn.height,0,Oe,et,Fn.data)}}}else{if(dt=S.mipmaps,je&&nt){if(dt.length>0)Ct++;let lt=ft(H[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ct,ht,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(At){if(je){if(rt)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,H[lt].width,H[lt].height,Oe,et,H[lt].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ht,H[lt].width,H[lt].height,0,Oe,et,H[lt].data);for(let Jt=0;Jt<dt.length;Jt++){let ri=dt[Jt].image[lt].image;if(je){if(rt)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Jt+1,0,0,ri.width,ri.height,Oe,et,ri.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Jt+1,ht,ri.width,ri.height,0,Oe,et,ri.data)}}else{if(je){if(rt)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Oe,et,H[lt])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ht,Oe,et,H[lt]);for(let Jt=0;Jt<dt.length;Jt++){let Fn=dt[Jt];if(je){if(rt)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Jt+1,0,0,Oe,et,Fn.image[lt])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Jt+1,ht,Oe,et,Fn.image[lt])}}}if(E(S)&&S.mipmapsAutoUpdate===!0)C(e.TEXTURE_CUBE_MAP);if(qe.__version=pe.version,S.onUpdate)S.onUpdate(S)}R.__version=S.version}function de(R,S,j,ve,pe,qe){let Ke=r.convert(j.format,j.colorSpace),be=r.convert(j.type),Ae=I(j.internalFormat,Ke,be,j.normalized,j.colorSpace),it=i.get(S),At=i.get(j);if(At.__renderTarget=S,!it.__hasExternalTextures){let H=Math.max(1,S.width>>qe),we=Math.max(1,S.height>>qe);if(pe===e.TEXTURE_3D||pe===e.TEXTURE_2D_ARRAY)n.texImage3D(pe,qe,Ae,H,we,S.depth,0,Ke,be,null);else n.texImage2D(pe,qe,Ae,H,we,0,Ke,be,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),ot(S))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,pe,At.__webglTexture,0,he(S));else if(pe===e.TEXTURE_2D||pe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ve,pe,At.__webglTexture,qe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(R,S,j){if(e.bindRenderbuffer(e.RENDERBUFFER,R),S.depthBuffer){let ve=S.depthTexture,pe=ve&&ve.isDepthTexture?ve.type:null,qe=g(S.stencilBuffer,pe),Ke=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ot(S))l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(S),qe,S.width,S.height);else if(j)e.renderbufferStorageMultisample(e.RENDERBUFFER,he(S),qe,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,qe,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Ke,e.RENDERBUFFER,R)}else{let ve=S.textures;for(let pe=0;pe<ve.length;pe++){let qe=ve[pe],Ke=r.convert(qe.format,qe.colorSpace),be=r.convert(qe.type),Ae=I(qe.internalFormat,Ke,be,qe.normalized,qe.colorSpace);if(ot(S))l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(S),Ae,S.width,S.height);else if(j)e.renderbufferStorageMultisample(e.RENDERBUFFER,he(S),Ae,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,Ae,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Xe(R,S,j){let ve=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=i.get(S.depthTexture);pe.__renderTarget=S;let qe=ve?S.depthTexture.image[0]:S.depthTexture.image;if(!pe.__webglTexture||qe.width!==S.width||qe.height!==S.height)qe.width=S.width,qe.height=S.height,S.depthTexture.needsUpdate=!0;if(ve)Pe(S.depthTexture,0);else ge(S.depthTexture,0);let Ke=pe.__webglTexture,be=he(S),Ae=ve?e.TEXTURE_CUBE_MAP_POSITIVE_X+j:e.TEXTURE_2D,it=S.depthTexture.format===Mr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ka)if(ot(S))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,it,Ae,Ke,0,be);else e.framebufferTexture2D(e.FRAMEBUFFER,it,Ae,Ke,0);else if(S.depthTexture.format===Mr)if(ot(S))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,it,Ae,Ke,0,be);else e.framebufferTexture2D(e.FRAMEBUFFER,it,Ae,Ke,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(R){let S=i.get(R),j=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ve=R.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(ve){let pe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ve.removeEventListener("dispose",pe)};ve.addEventListener("dispose",pe),S.__depthDisposeCallback=pe}S.__boundDepthTexture=ve}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(j)for(let ve=0;ve<6;ve++)Xe(S.__webglFramebuffer[ve],R,ve);else if(R.texture.mipmaps.length>0)Xe(S.__webglFramebuffer[0],R,0);else Xe(S.__webglFramebuffer,R,0);else if(j){S.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[ve]),S.__webglDepthbuffer[ve]===void 0)S.__webglDepthbuffer[ve]=e.createRenderbuffer(),Se(S.__webglDepthbuffer[ve],R,!1);else{let pe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,qe=S.__webglDepthbuffer[ve];e.bindRenderbuffer(e.RENDERBUFFER,qe),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,qe)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Se(S.__webglDepthbuffer,R,!1);else{let pe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,qe=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,qe),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,qe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ut(R,S,j){let ve=i.get(R);if(S!==void 0)de(ve.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(j!==void 0)Fe(R)}function W(R){let S=R.texture,j=i.get(R),ve=i.get(S);R.addEventListener("dispose",V),D(R);let pe=R.textures,qe=R.isWebGLCubeRenderTarget===!0,Ke=pe.length>1;if(!Ke){if(ve.__webglTexture===void 0)ve.__webglTexture=e.createTexture();ve.__version=S.version,a.memory.textures++}if(qe){j.__webglFramebuffer=[];for(let be=0;be<6;be++)if(S.mipmaps.length>0){j.__webglFramebuffer[be]=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)j.__webglFramebuffer[be][Ae]=e.createFramebuffer()}else j.__webglFramebuffer[be]=e.createFramebuffer()}else{if(S.mipmaps.length>0){j.__webglFramebuffer=[];for(let be=0;be<S.mipmaps.length;be++)j.__webglFramebuffer[be]=e.createFramebuffer()}else j.__webglFramebuffer=e.createFramebuffer();if(Ke)for(let be=0,Ae=pe.length;be<Ae;be++){let it=i.get(pe[be]);if(it.__webglTexture===void 0)it.__webglTexture=e.createTexture(),a.memory.textures++}if(R.samples>0&&ot(R)===!1){j.__webglMultisampledFramebuffer=e.createFramebuffer(),j.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let be=0;be<pe.length;be++){let Ae=pe[be];j.__webglColorRenderbuffer[be]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,j.__webglColorRenderbuffer[be]);let it=r.convert(Ae.format,Ae.colorSpace),At=r.convert(Ae.type),H=I(Ae.internalFormat,it,At,Ae.normalized,Ae.colorSpace,R.isXRRenderTarget===!0),we=he(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,we,H,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,j.__webglColorRenderbuffer[be])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)j.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(j.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(qe){n.bindTexture(e.TEXTURE_CUBE_MAP,ve.__webglTexture),Ie(e.TEXTURE_CUBE_MAP,S);for(let be=0;be<6;be++)if(S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)de(j.__webglFramebuffer[be][Ae],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else de(j.__webglFramebuffer[be],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);if(E(S))C(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(Ke){for(let be=0,Ae=pe.length;be<Ae;be++){let it=pe[be],At=i.get(it),H=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)H=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(H,At.__webglTexture),Ie(H,it),de(j.__webglFramebuffer,R,it,e.COLOR_ATTACHMENT0+be,H,0),E(it))C(H)}n.unbindTexture()}else{let be=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)be=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(be,ve.__webglTexture),Ie(be,S),S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)de(j.__webglFramebuffer[Ae],R,S,e.COLOR_ATTACHMENT0,be,Ae);else de(j.__webglFramebuffer,R,S,e.COLOR_ATTACHMENT0,be,0);if(E(S))C(be);else if(S.mipmaps.length>0)e.texParameteri(be,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)Fe(R)}function kt(R){let S=R.textures;for(let j=0,ve=S.length;j<ve;j++){let pe=S[j];if(E(pe)&&pe.mipmapsAutoUpdate===!0){let qe=P(R),Ke=i.get(pe).__webglTexture;n.bindTexture(qe,Ke),C(qe),n.unbindTexture()}}}let ue=[];function $e(R){if(R.samples>0){if(ot(R)===!1){let{textures:S,width:j,height:ve}=R,pe=e.COLOR_BUFFER_BIT,qe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ke=i.get(R),be=S.length>1;if(be)for(let it=0;it<S.length;it++)n.bindFramebuffer(e.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+it,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ke.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+it,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let it=0;it<S.length;it++){if(R.resolveDepthBuffer){if(R.depthBuffer)pe|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)pe|=e.STENCIL_BUFFER_BIT}if(be){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ke.__webglColorRenderbuffer[it]);let At=i.get(S[it]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,At,0)}if(e.blitFramebuffer(0,0,j,ve,0,0,j,ve,pe,e.NEAREST),o===!0){if(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+it),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)ue.push(qe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),be)for(let it=0;it<S.length;it++){n.bindFramebuffer(e.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+it,e.RENDERBUFFER,Ke.__webglColorRenderbuffer[it]);let At=i.get(S[it]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ke.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+it,e.TEXTURE_2D,At,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){let S=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function he(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ee(R){let S=a.render.frame;if(d.get(R)!==S)d.set(R,S),R.update()}function Ce(R,S){let{colorSpace:j,format:ve,type:pe}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return S;if(j!==Nd&&j!==Qa)if(on.getTransfer(j)===yn){if(ve!==yr||pe!==bs)Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ot("WebGLTextures: Unsupported texture color space:",j);return S}function ft(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=q,this.resetTextureUnits=me,this.getTextureUnits=Re,this.setTextureUnits=ce,this.setTexture2D=ge,this.setTexture2DArray=xe,this.setTexture3D=Ue,this.setTextureCube=Pe,this.rebindTextures=ut,this.setupRenderTarget=W,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ot,this.dispose=fe}function ZS(e,t){function n(i,s=Qa){let r,a=on.getTransfer(s);if(i===bs)return e.UNSIGNED_BYTE;if(i===jf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Qf)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Z0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===$0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===q0)return e.BYTE;if(i===Y0)return e.SHORT;if(i===sc)return e.UNSIGNED_SHORT;if(i===Kf)return e.INT;if(i===sa)return e.UNSIGNED_INT;if(i===Gs)return e.FLOAT;if(i===Nn)return e.HALF_FLOAT;if(i===J0)return e.ALPHA;if(i===K0)return e.RGB;if(i===yr)return e.RGBA;if(i===Ka)return e.DEPTH_COMPONENT;if(i===Mr)return e.DEPTH_STENCIL;if(i===j0)return e.RED;if(i===ed)return e.RED_INTEGER;if(i===ja)return e.RG;if(i===td)return e.RG_INTEGER;if(i===nd)return e.RGBA_INTEGER;if(i===Wu||i===Vu||i===Xu||i===qu)if(a===yn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===id||i===sd||i===rd||i===ad)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===id)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ad)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===od||i===ld||i===cd||i===ud||i===hd||i===Yu||i===fd)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===od||i===ld)return a===yn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ud)return r.COMPRESSED_R11_EAC;if(i===hd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yu)return r.COMPRESSED_RG11_EAC;if(i===fd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dd||i===pd||i===md||i===gd||i===vd||i===xd||i===_d||i===yd||i===Md||i===Sd||i===bd||i===wd||i===Td||i===Ad)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===md)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_d)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Md)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wd)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Td)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ad)return a===yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ed||i===Cd||i===Rd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ed)return a===yn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pd||i===Id||i===Zu||i===Dd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Id)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ja)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var $S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JS=`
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

}`;class sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sh(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:$S,fragmentShader:JS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Wt(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rv extends Sr{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",l=1,o=null,c=null,d=null,f=null,h=null,x=null,v=typeof XRWebGLBinding<"u",M=new sv,m={},p=t.getContextAttributes(),b=null,E=null,C=[],P=[],I=new De,g=null,T=null,D=new Ri;D.viewport=new Zt;let G=new Ri;G.viewport=new Zt;let B=[D,G],V=new pp,z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=C[q];if(se===void 0)se=new lc,C[q]=se;return se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=C[q];if(se===void 0)se=new lc,C[q]=se;return se.getGripSpace()},this.getHand=function(q){let se=C[q];if(se===void 0)se=new lc,C[q]=se;return se.getHandSpace()};function fe(q){let se=P.indexOf(q.inputSource);if(se===-1)return;let ge=C[se];if(ge!==void 0)ge.update(q.inputSource,q.frame,o||r),ge.dispatchEvent({type:q.type,data:q.inputSource})}function U(){i.removeEventListener("select",fe),i.removeEventListener("selectstart",fe),i.removeEventListener("selectend",fe),i.removeEventListener("squeeze",fe),i.removeEventListener("squeezestart",fe),i.removeEventListener("squeezeend",fe),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",k);for(let q=0;q<C.length;q++){let se=P[q];if(se===null)continue;P[q]=null,C[q].disconnect(se)}z=null,X=null,M.reset();for(let q in m)delete m[q];if(e.setRenderTarget(b),h=null,f=null,d=null,i=null,E=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(I.width,I.height,!1),T!==null){let q=T.camera;q.fov=T.fov,q.zoom=T.zoom,q.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){if(s=q,n.isPresenting===!0)Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){if(a=q,n.isPresenting===!0)Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||r},this.setReferenceSpace=function(q){o=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){if(d===null&&v)d=new XRWebGLBinding(i,t);return d},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",fe),i.addEventListener("selectstart",fe),i.addEventListener("selectend",fe),i.addEventListener("squeeze",fe),i.addEventListener("squeezestart",fe),i.addEventListener("squeezeend",fe),i.addEventListener("end",U),i.addEventListener("inputsourceschange",k),p.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(I),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ge={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new An(h.framebufferWidth,h.framebufferHeight,{format:yr,type:bs,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ge=null,xe=null,Ue=null;if(p.depth)Ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=p.stencil?Mr:Ka,xe=p.stencil?Ja:sa;let Pe={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new An(f.textureWidth,f.textureHeight,{format:yr,type:bs,depthTexture:new ra(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),o=null,r=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function k(q){for(let se=0;se<q.removed.length;se++){let ge=q.removed[se],xe=P.indexOf(ge);if(xe>=0)P[xe]=null,C[xe].disconnect(ge)}for(let se=0;se<q.added.length;se++){let ge=q.added[se],xe=P.indexOf(ge);if(xe===-1){for(let Pe=0;Pe<C.length;Pe++)if(Pe>=P.length){P.push(ge),xe=Pe;break}else if(P[Pe]===null){P[Pe]=ge,xe=Pe;break}if(xe===-1)break}let Ue=C[xe];if(Ue)Ue.connect(ge)}}function L(q,se){if(se===null)q.matrixWorld.copy(q.matrix);else q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix);q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let{near:se,far:ge}=q;if(M.texture!==null){if(M.depthNear>0)se=M.depthNear;if(M.depthFar>0)ge=M.depthFar}if(V.near=G.near=D.near=se,V.far=G.far=D.far=ge,z!==V.near||X!==V.far)i.updateRenderState({depthNear:V.near,depthFar:V.far}),z=V.near,X=V.far;V.layers.mask=q.layers.mask|6,D.layers.mask=V.layers.mask&-5,G.layers.mask=V.layers.mask&-3;let xe=q.parent,Ue=V.cameras;L(V,xe);for(let Pe=0;Pe<Ue.length;Pe++)L(Ue[Pe],xe);if(V.projectionMatrix.copy(D.projectionMatrix),V.projectionMatrixInverse.copy(D.projectionMatrixInverse),T===null&&q.isPerspectiveCamera)T={camera:q,fov:q.fov,zoom:q.zoom};ie(q,V,xe)};function ie(q,se,ge){if(ge===null)q.matrix.copy(se.matrixWorld);else q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld);if(q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera)q.fov=Lu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(f===null&&h===null)return;return l},this.setFoveation=function(q){if(l=q,f!==null)f.fixedFoveation=q;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=q},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(V)},this.getCameraTexture=function(q){return m[q]};let me=null;function Re(q,se){if(c=se.getViewerPose(o||r),x=se,c!==null){let ge=c.views;if(h!==null)e.setRenderTargetFramebuffer(E,h.framebuffer),e.setRenderTarget(E);let xe=!1;if(ge.length!==V.cameras.length)V.cameras.length=0,xe=!0;for(let Y=0;Y<ge.length;Y++){let re=ge[Y],Ie=null;if(h!==null)Ie=h.getViewport(re);else{let Z=d.getViewSubImage(f,re);if(Ie=Z.viewport,Y===0)e.setRenderTargetTextures(E,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(E)}let te=B[Y];if(te===void 0)te=new Ri,te.layers.enable(Y),te.viewport=new Zt,B[Y]=te;if(te.matrix.fromArray(re.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(re.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Y===0)V.matrix.copy(te.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(xe===!0)V.cameras.push(te)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Y=d.getDepthInformation(ge[0]);if(Y&&Y.isValid&&Y.texture)M.init(Y,i.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Y=0;Y<ge.length;Y++){let re=ge[Y].camera;if(re){let Ie=m[re];if(!Ie)Ie=new sh,m[re]=Ie;let te=d.getCameraImage(re);Ie.sourceTexture=te}}}}for(let ge=0;ge<C.length;ge++){let xe=P[ge],Ue=C[ge];if(xe!==null&&Ue!==void 0)Ue.update(xe,se,o||r)}if(me)me(q,se);if(se.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:se});x=null}let ce=new Hg;ce.setAnimationLoop(Re),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}}var KS=new sn,av=new $t;av.set(-1,0,0,0,1,0,0,0,1);function jS(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,tp(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,b,E,C){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),f(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),d(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),h(m,p),p.isMeshPhysicalMaterial)x(m,p,C)}else if(p.isMeshMatcapMaterial)r(m,p),v(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),M(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(a(m,p),p.isLineDashedMaterial)l(m,p)}else if(p.isPointsMaterial)o(m,p,b,E);else if(p.isSpriteMaterial)c(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mi)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mi)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let b=t.get(p),{envMap:E,envMapRotation:C}=b;if(E){if(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(KS.makeRotationFromEuler(C)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(av);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function a(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,b,E){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=E*0.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function c(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,0.0001)}function f(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function h(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function x(m,p,b){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mi)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function v(m,p){if(p.matcap)m.matcap.value=p.matcap}function M(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function QS(e,t,n,i){let s={},r={};function a(b,E){let C=E.program;i.uniformBlockBinding(b,C,s[b.id])}function l(b,E){let C=s[b.id];if(C===void 0)v(b),C=o(b),s[b.id]=C,b.addEventListener("dispose",m);let P=E.program;i.updateUBOMapping(b,P);let I=t.render.frame;if(r[b.id]!==I)c(b),r[b.id]=I}function o(b){let E=e.createBuffer(),{__size:C,usage:P}=b;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,C,P),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],{uniforms:C,__cache:P}=b;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let I=0,g=C.length;I<g;I++){let T=C[I];if(Array.isArray(T))for(let D=0,G=T.length;D<G;D++)d(T[D],I,D,P);else d(T,I,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(b,E,C,P){if(h(b,E,C,P)===!0){let{__offset:I,value:g}=b;if(Array.isArray(g)){let T=0;for(let D=0;D<g.length;D++){let G=g[D],B=M(G,!0);f(G,b.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,I,b.__data)}}function f(b,E,C){if(typeof b==="number"||typeof b==="boolean")E[C]=b;else if(b.isMatrix3)E[C]=b.elements[0],E[C+1]=b.elements[1],E[C+2]=b.elements[2],E[C+3]=0,E[C+4]=b.elements[3],E[C+5]=b.elements[4],E[C+6]=b.elements[5],E[C+7]=0,E[C+8]=b.elements[6],E[C+9]=b.elements[7],E[C+10]=b.elements[8],E[C+11]=0;else if(ArrayBuffer.isView(b))E.set(b.subarray(0,E.length-C),C);else b.toArray(E,C)}function h(b,E,C,P){let I=b.value,g=E+"_"+C;if(Array.isArray(I)){if(P[g]===void 0)P[g]=[];let T=P[g],D=!1;for(let G=0;G<I.length;G++)if(x(I[G],T,G)===!0)D=!0;return D}return x(I,P,g)}function x(b,E,C){if(E[C]===void 0){if(typeof b==="number"||typeof b==="boolean")E[C]=b;else if(ArrayBuffer.isView(b))E[C]=b.slice();else E[C]=b.clone();return!0}else{let P=E[C];if(typeof b==="number"||typeof b==="boolean"){if(P!==b)return E[C]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function v(b){let E=b.uniforms,C=0,P=16;for(let g=0,T=E.length;g<T;g++){let D=Array.isArray(E[g])?E[g]:[E[g]];for(let G=0,B=D.length;G<B;G++){let V=D[G],z=Array.isArray(V.value)?V.value:[V.value],X=Array.isArray(E[g])||Array.isArray(V.value),fe=C;for(let k=0,L=z.length;k<L;k++){let ie=z[k],me=M(ie,X),Re=C%P,ce=Re%me.boundary,q=Re+ce;if(C+=ce,q!==0&&P-q<me.storage)C+=P-q;if(k===0)fe=C;C+=me.storage}let U=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new U((C-fe)/Float32Array.BYTES_PER_ELEMENT),V.__offset=fe}}let I=C%P;if(I>0)C+=P-I;return b.__size=C,b.__cache={},this}function M(b,E){let C={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")C.boundary=4,C.storage=4;else if(b.isVector2)C.boundary=8,C.storage=8;else if(b.isVector3||b.isColor)C.boundary=16,C.storage=12;else if(b.isVector4)C.boundary=16,C.storage=16;else if(b.isMatrix3)C.boundary=16,C.storage=48;else if(b.isMatrix4)C.boundary=16,C.storage=64;else if(b.isTexture)Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))C.boundary=16,C.storage=b.byteLength;else Bt("WebGLRenderer: Unsupported uniform value type.",b);if(E===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function m(b){let E=b.target;E.removeEventListener("dispose",m),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let b in s)e.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:p}}var eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vs=null;function tb(){if(Vs===null)Vs=new Qu(eb,16,16,ja,Nn),Vs.name="DFG_LUT",Vs.minFilter=Un,Vs.magFilter=Un,Vs.wrapS=Gu,Vs.wrapT=Gu,Vs.generateMipmaps=!1,Vs.needsUpdate=!0;return Vs}class Sp{constructor(e={}){let{canvas:t=rg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=bs}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=r;let v=h,M=new Set([nd,td,ed]),m=new Set([bs,sa,sc,Ja,jf,Qf]),p=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,P=null,I=[],g=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,G=!1,B=null,V=null,z=null,X=null;this._outputColorSpace=rc;let fe=0,U=0,k=null,L=-1,ie=null,me=new Zt,Re=new Zt,ce=null,q=new ct(0),se=0,{width:ge,height:xe}=t,Ue=1,Pe=null,Ve=null,Y=new Zt(0,0,ge,xe),re=new Zt(0,0,ge,xe),Ie=!1,te=new qa,Z=new eh,w=!1,oe=!1,_e=new sn,de=new F,Se=new Zt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function ut(){return k===null?Ue:1}let W=n;function kt(y,O){return t.getContext(y,O)}let ue,$e,he,ot,Ee,Ce,ft,R,S,j,ve,pe,qe,Ke,be,Ae,it,At,H,we,Oe,et,ht;try{let y={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${f0}`);if(t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ct,!1),t.addEventListener("webglcontextcreationerror",dt,!1),W===null){if(W=kt("webgl2",y),W===null)if(kt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(y){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),Ot("WebGLRenderer: "+y.message),y}function je(){if(ue=new fM(W),ue.init(),Oe=new ZS(W,ue),$e=new tM(W,ue,e,Oe),he=new qS(W,ue),$e.reversedDepthBuffer&&f)he.buffers.depth.setReversed(!0);V=W.createFramebuffer(),z=W.createFramebuffer(),X=W.createFramebuffer(),ot=new mM(W),Ee=new DS,Ce=new YS(W,ue,he,Ee,$e,Oe,ot),ft=new hM(D),R=new p1(W),et=new Qy(W,R),S=new dM(W,R,ot,et),j=new vM(W,S,R,et,ot),At=new gM(W,$e,Ce),be=new nM(Ee),ve=new IS(D,ft,ue,$e,et,be),pe=new jS(D,Ee),qe=new NS,Ke=new kS(ue),it=new jy(D,ft,he,j,x,l),Ae=new XS(D,j,$e),ht=new QS(W,ot,$e,he),H=new eM(W,ue,ot),we=new pM(W,ue,ot),ot.programs=ve.programs,D.capabilities=$e,D.extensions=ue,D.properties=Ee,D.renderLists=qe,D.shadowMap=Ae,D.state=he,D.info=ot}if(v!==bs)T=new _M(v,t.width,t.height,a,i,s);let nt=new rv(D,W);this.xr=nt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let y=ue.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=ue.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(y){if(y===void 0||y===Ue)return;Ue=y,this.setSize(ge,xe,!1)},this.getSize=function(y){return y.set(ge,xe)},this.setSize=function(y,O,Q=!0){if(nt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ge=y,xe=O,t.width=Math.floor(y*Ue),t.height=Math.floor(O*Ue),Q===!0)t.style.width=y+"px",t.style.height=O+"px";if(T!==null)T.setSize(t.width,t.height);this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(ge*Ue,xe*Ue).floor()},this.setDrawingBufferSize=function(y,O,Q){if(ge=y,xe=O,Ue=Q,t.width=Math.floor(y*Q),t.height=Math.floor(O*Q),T!==null)T.setSize(t.width,t.height);this.setViewport(0,0,y,O)},this.setEffects=function(y){if(v===bs){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let O=0;O<y.length;O++)if(y[O].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(me)},this.getViewport=function(y){return y.copy(Y)},this.setViewport=function(y,O,Q,K){if(y.isVector4)Y.set(y.x,y.y,y.z,y.w);else Y.set(y,O,Q,K);he.viewport(me.copy(Y).multiplyScalar(ut()).round())},this.getScissor=function(y){return y.copy(re)},this.setScissor=function(y,O,Q,K){if(y.isVector4)re.set(y.x,y.y,y.z,y.w);else re.set(y,O,Q,K);he.scissor(Re.copy(re).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(y){he.setScissorTest(Ie=y)},this.setOpaqueSort=function(y){Pe=y},this.setTransparentSort=function(y){Ve=y},this.getClearColor=function(y){return y.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(y=!0,O=!0,Q=!0){let K=0;if(y){let J=!1;if(k!==null){let We=k.texture.format;J=M.has(We)}if(J){let We=k.texture.type,ye=m.has(We),He=it.getClearColor(),Ye=it.getClearAlpha(),{r:_t,g:Mt,b:Vt}=He;if(ye)p[0]=_t,p[1]=Mt,p[2]=Vt,p[3]=Ye,W.clearBufferuiv(W.COLOR,0,p);else b[0]=_t,b[1]=Mt,b[2]=Vt,b[3]=Ye,W.clearBufferiv(W.COLOR,0,b)}else K|=W.COLOR_BUFFER_BIT}if(O)K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Q)K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(K!==0)W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){if(t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),T!==null)T.dispose();it.dispose(),qe.dispose(),Ke.dispose(),Ce.dispose(),Ee.dispose(),ft.dispose(),j.dispose(),S.dispose(),et.dispose(),ht.dispose(),ve.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",fa),nt.removeEventListener("sessionend",gi),fi.stop()};function rt(y){y.preventDefault(),Gd("WebGLRenderer: Context Lost."),G=!0}function Ct(){Gd("WebGLRenderer: Context Restored."),G=!1;let y=ot.autoReset,O=Ae.enabled,Q=Ae.autoUpdate,K=Ae.needsUpdate,J=Ae.type;je(),ot.autoReset=y,Ae.enabled=O,Ae.autoUpdate=Q,Ae.needsUpdate=K,Ae.type=J}function dt(y){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function lt(y){let O=y.target;O.removeEventListener("dispose",lt),Jt(O)}function Jt(y){Fn(y),Ee.remove(y)}function Fn(y){let O=Ee.get(y).programs;if(O!==void 0){if(O.forEach(function(Q){ve.releaseProgram(Q)}),y.isShaderMaterial||y.isNodeMaterial)ve.releaseShaderCache(y)}}this.renderBufferDirect=function(y,O,Q,K,J,We){if(O===null)O=Xe;let ye=J.isMesh&&J.matrixWorld.determinantAffine()<0,He=tt(y,O,Q,K,J);he.setMaterial(K,ye);let Ye=Q.index,_t=1;if(K.wireframe===!0){if(Ye=S.getWireframeAttribute(Q),Ye===void 0)return;_t=2}let Mt=Q.drawRange,Vt=Q.attributes.position,St=Mt.start*_t,jt=(Mt.start+Mt.count)*_t;if(We!==null)St=Math.max(St,We.start*_t),jt=Math.min(jt,(We.start+We.count)*_t);if(Ye!==null)St=Math.max(St,0),jt=Math.min(jt,Ye.count);else if(Vt!==void 0&&Vt!==null)St=Math.max(St,0),jt=Math.min(jt,Vt.count);let On=jt-St;if(On<0||On===1/0)return;et.setup(J,K,He,Q,Ye);let Mn,gn=H;if(Ye!==null)Mn=R.get(Ye),gn=we,gn.setIndex(Mn);if(J.isMesh)if(K.wireframe===!0)he.setLineWidth(K.wireframeLinewidth*ut()),gn.setMode(W.LINES);else gn.setMode(W.TRIANGLES);else if(J.isLine){let fn=K.linewidth;if(fn===void 0)fn=1;if(he.setLineWidth(fn*ut()),J.isLineSegments)gn.setMode(W.LINES);else if(J.isLineLoop)gn.setMode(W.LINE_LOOP);else gn.setMode(W.LINE_STRIP)}else if(J.isPoints)gn.setMode(W.POINTS);else if(J.isSprite)gn.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(!ue.get("WEBGL_multi_draw")){let{_multiDrawStarts:fn,_multiDrawCounts:bt,_multiDrawCount:di}=J,dn=Ye?R.get(Ye).bytesPerElement:1,cs=Ee.get(K).currentProgram.getUniforms();for(let jn=0;jn<di;jn++)cs.setValue(W,"_gl_DrawID",jn),gn.render(fn[jn]/dn,bt[jn])}else gn.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)gn.renderInstances(St,On,J.count);else if(Q.isInstancedBufferGeometry){let fn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,bt=Math.min(Q.instanceCount,fn);gn.renderInstances(St,On,bt)}else gn.render(St,On)};function ri(y,O,Q,K){if(B!==null&&y.isNodeMaterial)B.setObject(K,y);if(w===!0)be.setState(y,Q,!1);if(y.transparent===!0&&y.side===Ln&&y.forceSinglePass===!1)y.side=Mi,y.needsUpdate=!0,qs(y,O,K),y.side=Qo,y.needsUpdate=!0,qs(y,O,K),y.side=Ln;else qs(y,O,K)}this.compile=function(y,O,Q=null){if(Q===null)Q=y;if(B!==null)B.renderStart(y,O,Q);if(P=Ke.get(Q),P.init(O),g.push(P),Q.traverseVisible(function(J){if(J.isLight&&J.layers.test(O.layers)){if(P.pushLight(J),J.castShadow)P.pushShadow(J)}}),y!==Q)y.traverseVisible(function(J){if(J.isLight&&J.layers.test(O.layers)){if(P.pushLight(J),J.castShadow)P.pushShadow(J)}});if(P.setupLights(),B!==null)B.updateLights(P.state.lightsArray);if(oe=this.localClippingEnabled,w=be.init(this.clippingPlanes,oe),w===!0)be.setGlobalState(this.clippingPlanes,O);if(B!==null)Ae.render(P.state.shadowsArray,Q,O);let K=new Set;if(y.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let We=J.material;if(We)if(Array.isArray(We))for(let ye=0;ye<We.length;ye++){let He=We[ye];ri(He,Q,O,J),K.add(He)}else ri(We,Q,O,J),K.add(We)}),P=g.pop(),B!==null)B.renderEnd();return K},this.compileAsync=function(y,O,Q=null){let K=this.compile(y,O,Q);return new Promise((J)=>{function We(){if(K.forEach(function(ye){let Ye=Ee.get(ye).currentProgram;if(Ye===void 0||Ye.isReady())K.delete(ye)}),K.size===0){J(y);return}setTimeout(We,10)}if(ue.get("KHR_parallel_shader_compile")!==null)We();else setTimeout(We,10)})};let Ii=null;function ha(y){if(Ii)Ii(y)}function fa(){fi.stop()}function gi(){fi.start()}let fi=new Hg;if(fi.setAnimationLoop(ha),typeof self<"u")fi.setContext(self);this.setAnimationLoop=function(y){Ii=y,nt.setAnimationLoop(y),y===null?fi.stop():fi.start()},nt.addEventListener("sessionstart",fa),nt.addEventListener("sessionend",gi),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(B!==null)B.renderStart(y,O);let Q=nt.enabled===!0&&nt.isPresenting===!0,K=T!==null&&(k===null||Q)&&T.begin(D,k);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(nt.enabled===!0&&nt.isPresenting===!0&&(T===null||T.isCompositing()===!1)){if(nt.cameraAutoUpdate===!0)nt.updateCamera(O);O=nt.getCamera()}if(y.isScene===!0)y.onBeforeRender(D,y,O,k);if(P=Ke.get(y,g.length),P.init(O),P.state.textureUnits=Ce.getTextureUnits(),g.push(P),_e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)Z.setFromArrayCamera(O);else te.setFromProjectionMatrix(_e,kd,O.reversedDepth);if(oe=this.localClippingEnabled,w=be.init(this.clippingPlanes,oe),C=qe.get(y,I.length),C.init(),I.push(C),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let ye=D.xr.getDepthSensingMesh();if(ye!==null)ai(ye,O,-1/0,D.sortObjects)}if(ai(y,O,0,D.sortObjects),C.finish(),B!==null)B.updateLights(P.state.lightsArray);if(D.sortObjects===!0)C.sort(Pe,Ve);if(Fe=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Fe)it.addToRenderList(C,y);if(this.info.autoReset===!0)this.info.reset();if(w===!0)be.beginShadows();let J=P.state.shadowsArray;if(Ae.render(J,y,O),w===!0)be.endShadows();if((K&&T.hasRenderPass())===!1){let ye=C.opaque,He=C.transmissive;if(P.setupLights(),O.isArrayCamera){let Ye=O.cameras;if(He.length>0)for(let _t=0,Mt=Ye.length;_t<Mt;_t++){let Vt=Ye[_t];Rr(ye,He,y,Vt)}if(Fe)it.render(y);for(let _t=0,Mt=Ye.length;_t<Mt;_t++){let Vt=Ye[_t];ls(C,y,Vt,Vt.viewport)}}else{if(He.length>0)Rr(ye,He,y,O);if(Fe)it.render(y);ls(C,y,O)}}if(k!==null&&U===0)Ce.updateMultisampleRenderTarget(k),Ce.updateRenderTargetMipmap(k);if(K)T.end(D);if(y.isScene===!0)y.onAfterRender(D,y,O);if(et.resetDefaultState(),L=-1,ie=null,g.pop(),g.length>0){if(P=g[g.length-1],Ce.setTextureUnits(P.state.textureUnits),w===!0)be.setGlobalState(D.clippingPlanes,P.state.camera)}else P=null;if(I.pop(),I.length>0)C=I[I.length-1];else C=null;if(B!==null)B.renderEnd()};function ai(y,O,Q,K){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)Q=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(O)}else if(y.isLight){if(P.pushLight(y),y.castShadow)P.pushShadow(y)}else if(y.isSprite){let ye=O.isArrayCamera?Z:te;if(!y.frustumCulled||y.intersectsFrustum(ye)){if(K)Se.setFromMatrixPosition(y.matrixWorld).applyMatrix4(_e);let He=j.update(y),Ye=y.material;if(Ye.visible)C.push(y,He,Ye,Q,Se.z,null,O)}}else if(y.isMesh||y.isLine||y.isPoints){let ye=O.isArrayCamera?Z:te;if(!y.frustumCulled||y.intersectsFrustum(ye)){let He=j.update(y),Ye=y.material;if(K){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();Se.copy(y.boundingSphere.center)}else{if(He.boundingSphere===null)He.computeBoundingSphere();Se.copy(He.boundingSphere.center)}Se.applyMatrix4(y.matrixWorld).applyMatrix4(_e)}if(Array.isArray(Ye)){let _t=He.groups;for(let Mt=0,Vt=_t.length;Mt<Vt;Mt++){let St=_t[Mt],jt=Ye[St.materialIndex];if(jt&&jt.visible)C.push(y,He,jt,Q,Se.z,St,O)}}else if(Ye.visible)C.push(y,He,Ye,Q,Se.z,null,O)}}}let We=y.children;for(let ye=0,He=We.length;ye<He;ye++)ai(We[ye],O,Q,K)}function ls(y,O,Q,K){let{opaque:J,transmissive:We,transparent:ye}=y;if(P.setupLightsView(Q),w===!0)be.setGlobalState(D.clippingPlanes,Q);if(K)he.viewport(me.copy(K));if(J.length>0)Ji(J,O,Q);if(We.length>0)Ji(We,O,Q);if(ye.length>0)Ji(ye,O,Q);he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Rr(y,O,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[K.id]===void 0){let St=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[K.id]=new An(1,1,{generateMipmaps:!0,type:St?Nn:bs,minFilter:ia,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:on.workingColorSpace})}let We=P.state.transmissionRenderTarget[K.id],ye=K.viewport||me;We.setSize(ye.z*D.transmissionResolutionScale,ye.w*D.transmissionResolutionScale);let He=D.getRenderTarget(),Ye=D.getActiveCubeFace(),_t=D.getActiveMipmapLevel();if(D.setRenderTarget(We),D.getClearColor(q),se=D.getClearAlpha(),se<1)D.setClearColor(16777215,0.5);if(D.clear(),Fe)it.render(Q);let Mt=D.toneMapping;D.toneMapping=ks;let Vt=K.viewport;if(K.viewport!==void 0)K.viewport=void 0;if(P.setupLightsView(K),w===!0)be.setGlobalState(D.clippingPlanes,K);if(Ji(y,Q,K),Ce.updateMultisampleRenderTarget(We),Ce.updateRenderTargetMipmap(We),ue.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let jt=0,On=O.length;jt<On;jt++){let Mn=O[jt],{object:gn,geometry:fn,material:bt,group:di}=Mn;if(bt.side===Ln&&gn.layers.test(K.layers)){let dn=bt.side;bt.side=Mi,bt.needsUpdate=!0,ho(gn,Q,K,fn,bt,di),bt.side=dn,bt.needsUpdate=!0,St=!0}}if(St===!0)Ce.updateMultisampleRenderTarget(We),Ce.updateRenderTargetMipmap(We)}if(D.setRenderTarget(He,Ye,_t),D.setClearColor(q,se),Vt!==void 0)K.viewport=Vt;D.toneMapping=Mt}function Ji(y,O,Q){let K=O.isScene===!0?O.overrideMaterial:null;for(let J=0,We=y.length;J<We;J++){let ye=y[J],{object:He,geometry:Ye,group:_t}=ye,Mt=ye.material;if(Mt.allowOverride===!0&&K!==null)Mt=K;if(He.layers.test(Q.layers))ho(He,O,Q,Ye,Mt,_t)}}function ho(y,O,Q,K,J,We){if(B!==null&&J.isNodeMaterial)B.setObject(y,J);if(y.onBeforeRender(D,O,Q,K,J,We),y.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),J.onBeforeRender(D,O,Q,K,y,We),J.transparent===!0&&J.side===Ln&&J.forceSinglePass===!1)J.side=Mi,J.needsUpdate=!0,D.renderBufferDirect(Q,O,K,J,y,We),J.side=Qo,J.needsUpdate=!0,D.renderBufferDirect(Q,O,K,J,y,We),J.side=Ln;else D.renderBufferDirect(Q,O,K,J,y,We);y.onAfterRender(D,O,Q,K,J,We)}function fo(y){let O=0;for(let Q of y)if(Q.texture!==null)O++;return O}function qs(y,O,Q){if(O.isScene!==!0)O=Xe;let K=Ee.get(y),J=P.state.lights,We=P.state.shadowsArray,ye=J.state.version,He=ve.getParameters(y,J.state,We,O,Q,P.state.lightProbeGridArray),Ye=ve.getProgramCacheKey(He),_t=K.programs;K.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let Mt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(K.envMap=ft.get(y.envMap||K.environment,Mt),K.envMapRotation=K.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,_t===void 0)y.addEventListener("dispose",lt),_t=new Map,K.programs=_t,K.programVariants=new Map;let Vt=_t.get(Ye);if(Vt!==void 0){if(K.currentProgram===Vt&&K.lightsStateVersion===ye)return Te(y,He),Vt}else{if(He.uniforms=ve.getUniforms(y),B!==null&&y.isNodeMaterial)B.build(y,Q,He);y.onBeforeCompile(He,D),Vt=ve.acquireProgram(He,Ye),_t.set(Ye,Vt),K.uniforms=He.uniforms}let St=K.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)St.clippingPlanes=be.uniform;if(Te(y,He),K.needsLights=yt(y),K.lightsStateVersion=ye,K.needsLights)St.ambientLightColor.value=J.state.ambient,St.sunLights.value=J.state.sun,St.sunLightShadows.value=J.state.sunShadow,St.directionalLights.value=J.state.directional,St.directionalLightShadows.value=J.state.directionalShadow,St.spotLights.value=J.state.spot,St.spotLightShadows.value=J.state.spotShadow,St.rectAreaLights.value=J.state.rectArea,St.ltc_1.value=J.state.rectAreaLTC1,St.ltc_2.value=J.state.rectAreaLTC2,St.pointLights.value=J.state.point,St.pointLightShadows.value=J.state.pointShadow,St.hemisphereLights.value=J.state.hemi,St.sunShadowMatrix.value=J.state.sunShadowMatrix,St.sunShadowCascade.value=J.state.sunShadowCascade,St.directionalShadowMatrix.value=J.state.directionalShadowMatrix,St.spotLightMatrix.value=J.state.spotLightMatrix,St.spotLightMap.value=J.state.spotLightMap,St.pointShadowMatrix.value=J.state.pointShadowMatrix;return K.numLightProbeGrids=fo(P.state.lightProbeGridArray),K.currentProgram=Vt,K.uniformsList=null,Vt}function ne(y,O,Q,K,J){let We=Ee.get(y),ye=We.currentProgram.id+","+K+","+J,He=We.programVariants.get(ye);if(He===void 0)He=qs(y,O,Q),We.programVariants.set(ye,He);else We.currentProgram=He,We.uniformsList=null,We.outputColorSpace=K,We.toneMapping=J;return He}function Le(y){if(y.uniformsList===null){let O=y.currentProgram.getUniforms();y.uniformsList=_c.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function Te(y,O){let Q=Ee.get(y);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function tt(y,O,Q,K,J){if(O.isScene!==!0)O=Xe;Ce.resetTextureUnits();let We=O.fog,ye=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,He=k===null?D.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:on.workingColorSpace,Ye=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,_t=ft.get(K.envMap||ye,Ye),Mt=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Vt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),St=!!Q.morphAttributes.position,jt=!!Q.morphAttributes.normal,On=!!Q.morphAttributes.color,Mn=ks;if(K.toneMapped){if(k===null||k.isXRRenderTarget===!0)Mn=D.toneMapping}let gn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fn=gn!==void 0?gn.length:0,bt=Ee.get(K),di=P.state.lights;if(w===!0){if(oe===!0||y!==ie){let En=y===ie&&K.id===L;be.setState(K,y,En)}}let dn=!1,cs=!1;if(K.version===bt.__version){if(bt.needsLights&&bt.lightsStateVersion!==di.state.version)dn=!0;else if(J.isBatchedMesh&&bt.batching===!1)dn=!0;else if(!J.isBatchedMesh&&bt.batching===!0)dn=!0;else if(J.isBatchedMesh&&bt.batchingColor===!0&&J._colorsTexture===null)dn=!0;else if(J.isBatchedMesh&&bt.batchingColor===!1&&J._colorsTexture!==null)dn=!0;else if(J.isInstancedMesh&&bt.instancing===!1)dn=!0;else if(!J.isInstancedMesh&&bt.instancing===!0)dn=!0;else if(J.isSkinnedMesh&&bt.skinning===!1)dn=!0;else if(!J.isSkinnedMesh&&bt.skinning===!0)dn=!0;else if(J.isInstancedMesh&&bt.instancingColor===!0&&J.instanceColor===null)dn=!0;else if(J.isInstancedMesh&&bt.instancingColor===!1&&J.instanceColor!==null)dn=!0;else if(J.isInstancedMesh&&bt.instancingMorph===!0&&J.morphTexture===null)dn=!0;else if(J.isInstancedMesh&&bt.instancingMorph===!1&&J.morphTexture!==null)dn=!0;else if(bt.envMap!==_t)dn=!0;else if(K.fog===!0&&bt.fog!==We)dn=!0;else if(bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==be.numPlanes||bt.numIntersection!==be.numIntersection))dn=!0;else if(bt.vertexAlphas!==Mt)dn=!0;else if(bt.vertexTangents!==Vt)dn=!0;else if(bt.morphTargets!==St)dn=!0;else if(bt.morphNormals!==jt)dn=!0;else if(bt.morphColors!==On)dn=!0;else if(bt.morphTargetsCount!==fn)dn=!0;else if(bt.numLightProbeGrids!==fo(P.state.lightProbeGridArray))dn=!0;else if(bt.outputColorSpace!==He||bt.toneMapping!==Mn)cs=!0}else dn=!0,bt.__version=K.version;let jn=bt.currentProgram;if(dn===!0||cs===!0){if(jn=cs===!0?ne(K,O,J,He,Mn):qs(K,O,J),B&&K.isNodeMaterial)B.onUpdateProgram(K,jn,bt)}let da=!1,ws=!1,Ys=!1,ln=jn.getUniforms(),$n=bt.uniforms;if(he.useProgram(jn.program))da=!0,ws=!0,Ys=!0;if(K.id!==L)L=K.id,ws=!0;if(da||ie!==y){if(he.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();ln.setValue(W,"projectionMatrix",y.projectionMatrix),ln.setValue(W,"viewMatrix",y.matrixWorldInverse);let kn=ln.map.cameraPosition;if(kn!==void 0)kn.setValue(W,de.setFromMatrixPosition(y.matrixWorld));if($e.logarithmicDepthBuffer)ln.setValue(W,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)ln.setValue(W,"isOrthographic",y.isOrthographicCamera===!0);if(ie!==y)ie=y,ws=!0,Ys=!0}if(bt.needsLights){if(di.state.sunShadowMap.length>0)ln.setValue(W,"sunShadowMap",di.state.sunShadowMap,Ce);if(di.state.directionalShadowMap.length>0)ln.setValue(W,"directionalShadowMap",di.state.directionalShadowMap,Ce);if(di.state.spotShadowMap.length>0)ln.setValue(W,"spotShadowMap",di.state.spotShadowMap,Ce);if(di.state.pointShadowMap.length>0)ln.setValue(W,"pointShadowMap",di.state.pointShadowMap,Ce)}if(J.isSkinnedMesh){ln.setOptional(W,J,"bindMatrix"),ln.setOptional(W,J,"bindMatrixInverse");let En=J.skeleton;if(En){if(En.boneTexture===null)En.computeBoneTexture();ln.setValue(W,"boneTexture",En.boneTexture,Ce)}}if(J.isBatchedMesh){if(ln.setOptional(W,J,"batchingTexture"),ln.setValue(W,"batchingTexture",J._matricesTexture,Ce),ln.setOptional(W,J,"batchingIdTexture"),ln.setValue(W,"batchingIdTexture",J._indirectTexture,Ce),ln.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null)ln.setValue(W,"batchingColorTexture",J._colorsTexture,Ce)}let Ni=Q.morphAttributes;if(Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)At.update(J,Q,jn);if(ws||bt.receiveShadow!==J.receiveShadow)bt.receiveShadow=J.receiveShadow,ln.setValue(W,"receiveShadow",J.receiveShadow);if((K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null)$n.envMapIntensity.value=O.environmentIntensity;if($n.dfgLUT!==void 0)$n.dfgLUT.value=tb();if(ws){if(ln.setValue(W,"toneMappingExposure",D.toneMappingExposure),bt.needsLights)at($n,Ys);if(We&&K.fog===!0)pe.refreshFogUniforms($n,We);if(pe.refreshMaterialUniforms($n,K,Ue,xe,P.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){let En=E,kn=0;for(let vi of P.state.lightProbeGridArray){if(vi.texture===null)continue;En.textures[kn]=vi.texture,En.min[kn]=vi.boundingBox.min,En.max[kn]=vi.boundingBox.max,En.resolution[kn]=vi.resolution,En.intensity[kn]=vi.intensity,kn++}for(let vi in En)En[vi].length=kn;$n.probesSH.value=En.textures,$n.probesMin.value=En.min,$n.probesMax.value=En.max,$n.probesResolution.value=En.resolution,$n.probesIntensity.value=En.intensity}_c.upload(W,Le(bt),$n,Ce)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0)_c.upload(W,Le(bt),$n,Ce),K.uniformsNeedUpdate=!1;if(K.isSpriteMaterial)ln.setValue(W,"center",J.center);if(ln.setValue(W,"modelViewMatrix",J.modelViewMatrix),ln.setValue(W,"normalMatrix",J.normalMatrix),ln.setValue(W,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let En=K.uniformsGroups;for(let kn=0,vi=En.length;kn<vi;kn++){let Zs=En[kn];ht.update(Zs,jn),ht.bind(Zs,jn)}}return jn}function at(y,O){y.ambientLightColor.needsUpdate=O,y.sunLights.needsUpdate=O,y.sunLightShadows.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function yt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(y,O,Q){let K=Ee.get(y);if(K.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1)K.__useRenderToTexture=!1;Ee.get(y.texture).__webglTexture=O,Ee.get(y.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,O){let Q=Ee.get(y);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(y,O=0,Q=0){k=y,fe=O,U=Q;let K=null,J=!1,We=!1;if(y){let He=Ee.get(y);if(He.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(W.FRAMEBUFFER,He.__webglFramebuffer),me.copy(y.viewport),Re.copy(y.scissor),ce=y.scissorTest,he.viewport(me),he.scissor(Re),he.setScissorTest(ce),L=-1;return}else if(He.__webglFramebuffer===void 0)Ce.setupRenderTarget(y);else if(He.__hasExternalTextures)Ce.rebindTextures(y,Ee.get(y.texture).__webglTexture,Ee.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Mt=y.depthTexture;if(He.__boundDepthTexture!==Mt){if(Mt!==null&&Ee.has(Mt)&&(y.width!==Mt.image.width||y.height!==Mt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(y)}}let Ye=y.texture;if(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)We=!0;let _t=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(_t[O]))K=_t[O][Q];else K=_t[O];J=!0}else if(y.samples>0&&Ce.useMultisampledRTT(y)===!1)K=Ee.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(_t))K=_t[Q];else K=_t;me.copy(y.viewport),Re.copy(y.scissor),ce=y.scissorTest}else me.copy(Y).multiplyScalar(Ue).round(),Re.copy(re).multiplyScalar(Ue).round(),ce=Ie;if(Q!==0)K=V;if(he.bindFramebuffer(W.FRAMEBUFFER,K))he.drawBuffers(y,K);if(he.viewport(me),he.scissor(Re),he.setScissorTest(ce),J){let He=Ee.get(y.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+O,He.__webglTexture,Q)}else if(We){let He=O;for(let Ye=0;Ye<y.textures.length;Ye++){let _t=Ee.get(y.textures[Ye]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ye,_t.__webglTexture,Q,He)}}else if(y!==null&&Q!==0){let He=Ee.get(y.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,He.__webglTexture,Q)}L=-1};function Be(y){let O=Ee.get(y);if(O.__readFormat!==y.format||O.__readType!==y.type)O.__readFormat=y.format,O.__readType=y.type,O.__formatReadable=$e.textureFormatReadable(y.format),O.__typeReadable=$e.textureTypeReadable(y.type);return O}if(this.readRenderTargetPixels=function(y,O,Q,K,J,We,ye,He=0){if(!(y&&y.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ye!==void 0)Ye=Ye[ye];if(Array.isArray(Ye))Ye=Ye[0];if(Ye){let _t=he.getBoundFramebuffer(W.READ_FRAMEBUFFER);he.bindFramebuffer(W.READ_FRAMEBUFFER,Ye);try{let Mt=y.textures[He],{format:Vt,type:St}=Mt;if(y.textures.length>1)W.readBuffer(W.COLOR_ATTACHMENT0+He);let jt=Be(Mt);if(jt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=y.width-K&&(Q>=0&&Q<=y.height-J))W.readPixels(O,Q,K,J,Oe.convert(Vt),Oe.convert(St),We)}finally{he.bindFramebuffer(W.READ_FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(y,O,Q,K,J,We,ye,He=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ye!==void 0)Ye=Ye[ye];if(Array.isArray(Ye))Ye=Ye[0];if(Ye)if(O>=0&&O<=y.width-K&&(Q>=0&&Q<=y.height-J)){let _t=he.getBoundFramebuffer(W.READ_FRAMEBUFFER);he.bindFramebuffer(W.READ_FRAMEBUFFER,Ye);let Mt=y.textures[He],{format:Vt,type:St}=Mt;if(y.textures.length>1)W.readBuffer(W.COLOR_ATTACHMENT0+He);let jt=Be(Mt);if(jt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let On=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,On),W.bufferData(W.PIXEL_PACK_BUFFER,We.byteLength,W.STREAM_READ),W.readPixels(O,Q,K,J,Oe.convert(Vt),Oe.convert(St),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(W.READ_FRAMEBUFFER,_t);let Mn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await og(W,Mn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,On),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,We),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(On),W.deleteSync(Mn),We}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,O=null,Q=0){let K=Math.pow(2,-Q),J=Math.floor(y.image.width*K),We=Math.floor(y.image.height*K),ye=O!==null?O.x:0,He=O!==null?O.y:0;Ce.setTexture2D(y,0),he.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,Q,0,0,ye,He,J,We),he.unbindTexture()},this.copyTextureToTexture=function(y,O,Q=null,K=null,J=0,We=0){let ye,He,Ye,_t,Mt,Vt,St,jt,On,Mn=y.isCompressedTexture?y.mipmaps[We]:y.image;if(Q!==null)ye=Q.max.x-Q.min.x,He=Q.max.y-Q.min.y,Ye=Q.isBox3?Q.max.z-Q.min.z:1,_t=Q.min.x,Mt=Q.min.y,Vt=Q.isBox3?Q.min.z:0;else{let ln=Math.pow(2,-J);if(ye=Math.floor(y.width*ln),He=Math.floor(y.height*ln),y.isDataArrayTexture)Ye=Mn.depth;else if(y.isData3DTexture)Ye=Math.floor(Mn.depth*ln);else Ye=1;_t=0,Mt=0,Vt=0}if(K!==null)St=K.x,jt=K.y,On=K.z;else St=0,jt=0,On=0;let gn=Oe.convert(O.format),fn=Oe.convert(O.type),bt;if(O.isData3DTexture)Ce.setTexture3D(O,0),bt=W.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)Ce.setTexture2DArray(O,0),bt=W.TEXTURE_2D_ARRAY;else Ce.setTexture2D(O,0),bt=W.TEXTURE_2D;he.activeTexture(W.TEXTURE0),he.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,O.flipY),he.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),he.pixelStorei(W.UNPACK_ALIGNMENT,O.unpackAlignment);let di=he.getParameter(W.UNPACK_ROW_LENGTH),dn=he.getParameter(W.UNPACK_IMAGE_HEIGHT),cs=he.getParameter(W.UNPACK_SKIP_PIXELS),jn=he.getParameter(W.UNPACK_SKIP_ROWS),da=he.getParameter(W.UNPACK_SKIP_IMAGES);he.pixelStorei(W.UNPACK_ROW_LENGTH,Mn.width),he.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Mn.height),he.pixelStorei(W.UNPACK_SKIP_PIXELS,_t),he.pixelStorei(W.UNPACK_SKIP_ROWS,Mt),he.pixelStorei(W.UNPACK_SKIP_IMAGES,Vt);let ws=y.isDataArrayTexture||y.isData3DTexture,Ys=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){let ln=Ee.get(y),$n=Ee.get(O),Ni=Ee.get(ln.__renderTarget),En=Ee.get($n.__renderTarget);he.bindFramebuffer(W.READ_FRAMEBUFFER,Ni.__webglFramebuffer),he.bindFramebuffer(W.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let kn=0;kn<Ye;kn++){if(ws)W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ee.get(y).__webglTexture,J,Vt+kn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ee.get(O).__webglTexture,We,On+kn);W.blitFramebuffer(_t,Mt,_t+ye,Mt+He,St,jt,St+ye,jt+He,W.DEPTH_BUFFER_BIT,W.NEAREST)}he.bindFramebuffer(W.READ_FRAMEBUFFER,null),he.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||y.isRenderTargetTexture||Ee.has(y)){let ln=Ee.get(y),$n=Ee.get(O);he.bindFramebuffer(W.READ_FRAMEBUFFER,z),he.bindFramebuffer(W.DRAW_FRAMEBUFFER,X);for(let Ni=0;Ni<Ye;Ni++){if(ws)W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ln.__webglTexture,J,Vt+Ni);else W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ln.__webglTexture,J);if(Ys)W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$n.__webglTexture,We,On+Ni);else W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,$n.__webglTexture,We);if(J!==0)W.blitFramebuffer(_t,Mt,_t+ye,Mt+He,St,jt,St+ye,jt+He,W.COLOR_BUFFER_BIT,W.NEAREST);else if(Ys)W.copyTexSubImage3D(bt,We,St,jt,On+Ni,_t,Mt,ye,He);else W.copyTexSubImage2D(bt,We,St,jt,_t,Mt,ye,He)}he.bindFramebuffer(W.READ_FRAMEBUFFER,null),he.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Ys)if(y.isDataTexture||y.isData3DTexture)W.texSubImage3D(bt,We,St,jt,On,ye,He,Ye,gn,fn,Mn.data);else if(O.isCompressedArrayTexture)W.compressedTexSubImage3D(bt,We,St,jt,On,Mn.width,Mn.height,Ye,gn,Mn.data);else W.texSubImage3D(bt,We,St,jt,On,ye,He,Ye,gn,fn,Mn);else if(y.isDataTexture)W.texSubImage2D(W.TEXTURE_2D,We,St,jt,ye,He,gn,fn,Mn.data);else if(y.isCompressedTexture)W.compressedTexSubImage2D(W.TEXTURE_2D,We,St,jt,Mn.width,Mn.height,gn,Mn.data);else W.texSubImage2D(W.TEXTURE_2D,We,St,jt,ye,He,gn,fn,Mn);if(he.pixelStorei(W.UNPACK_ROW_LENGTH,di),he.pixelStorei(W.UNPACK_IMAGE_HEIGHT,dn),he.pixelStorei(W.UNPACK_SKIP_PIXELS,cs),he.pixelStorei(W.UNPACK_SKIP_ROWS,jn),he.pixelStorei(W.UNPACK_SKIP_IMAGES,da),We===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)W.generateMipmap(bt);he.unbindTexture()},this.initRenderTarget=function(y){if(Ee.get(y).__webglFramebuffer===void 0)Ce.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)Ce.setTextureCube(y,0);else if(y.isData3DTexture)Ce.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)Ce.setTexture2DArray(y,0);else Ce.setTexture2D(y,0);he.unbindTexture()},this.resetState=function(){fe=0,U=0,k=null,he.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=on._getDrawingBufferColorSpace(e),t.unpackColorSpace=on._getUnpackColorSpace()}}var cl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class as{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var nb=new oa(-1,1,1,-1,0,1);class ov extends rn{constructor(){super();this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}var ib=new ov;class oo{constructor(e){this._mesh=new Ge(ib,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class yc extends as{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=Cr.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new oo(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wh extends as{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class bp extends as{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class wp{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new De);this._width=n.width,this._height=n.height,t=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yc(cl),this.copyPass.material.blending=_r,this.timer=new gh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(wh!==void 0){if(r instanceof wh)n=!0;else if(r instanceof bp)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Th extends as{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ct}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var lv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class lo extends as{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new ct(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new An(s,r,{type:Nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new An(s,r,{type:Nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new An(s,r,{type:Nn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}let a=lv;this.highPassUniforms=Cr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new De(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let o=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=o,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Cr.clone(cl.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:cl.vertexShader,fragmentShader:cl.fragmentShader,premultipliedAlpha:!0,blending:zt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ct,this._oldClearAlpha=1,this._basic=new Qt,this._fsQuad=new oo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new De(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=lo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=lo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],l=r+1<e?t[r+1]:0,o=a+l;i.push((r*a+(r+1)*l)/o),s.push(o)}return new Dt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(0.5,0.5)},direction:{value:new De(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}lo.BlurDirectionX=new De(1,0);lo.BlurDirectionY=new De(0,1);var Mc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Tp extends as{constructor(){super();this.isOutputPass=!0,this.uniforms=Cr.clone(Mc.uniforms),this.material=new pc({name:Mc.name,uniforms:this.uniforms,vertexShader:Mc.vertexShader,fragmentShader:Mc.fragmentShader}),this._fsQuad=new oo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},on.getTransfer(this._outputColorSpace)===yn)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Jl)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Kl)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===jl)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===Ql)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===tc)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Za)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===ec)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var Sc=new F;function os(e,t,n,i,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;Sc.copy(t),Sc[i]=0,Sc.normalize();let c=0.5*a/(a+l),d=1-Sc.angleTo(e)/o;if(Math.sign(Sc[n])===1)return d*c;else return l/(a+l)+c+c*(1-d)}class co extends Pi{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,o=new F,c=new F(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,x=d.length/6,v=new F,M=0.5/r;for(let m=0,p=0;m<d.length;m+=3,p+=2)switch(l.fromArray(d,m),o.copy(l),o.x-=Math.sign(o.x)*M,o.y-=Math.sign(o.y)*M,o.z-=Math.sign(o.z)*M,o.normalize(),d[m+0]=c.x*Math.sign(l.x)+o.x*s,d[m+1]=c.y*Math.sign(l.y)+o.y*s,d[m+2]=c.z*Math.sign(l.z)+o.z*s,f[m+0]=o.x,f[m+1]=o.y,f[m+2]=o.z,Math.floor(m/x)){case 0:v.set(1,0,0),h[p+0]=os(v,o,"z","y",s,n),h[p+1]=1-os(v,o,"y","z",s,t);break;case 1:v.set(-1,0,0),h[p+0]=1-os(v,o,"z","y",s,n),h[p+1]=1-os(v,o,"y","z",s,t);break;case 2:v.set(0,1,0),h[p+0]=1-os(v,o,"x","z",s,e),h[p+1]=os(v,o,"z","x",s,n);break;case 3:v.set(0,-1,0),h[p+0]=1-os(v,o,"x","z",s,e),h[p+1]=1-os(v,o,"z","x",s,n);break;case 4:v.set(0,0,1),h[p+0]=1-os(v,o,"x","y",s,e),h[p+1]=1-os(v,o,"y","x",s,t);break;case 5:v.set(0,0,-1),h[p+0]=os(v,o,"x","y",s,e),h[p+1]=1-os(v,o,"y","x",s,t);break}}static fromJSON(e){return new co(e.width,e.height,e.depth,e.segments,e.radius)}}var ul=Math.PI*2,cv=[["#7a5cff","#22d3ee","#ff5fc4"],["#2f7bff","#35f0ff","#8f6bff"],["#d445ff","#6a5cff","#37d6ff"],["#0fd6b0","#2f8bff","#7dffcf"],["#ffb02e","#ff6a3d","#ffe08a"],["#3d6bff","#ffc45a","#5ee7ff"],["#58d8ff","#9a8cff","#eaf8ff"],["#3fa9ff","#9fe6ff","#ffffff"]].map((e)=>e.map((t)=>new ct(t))),uv=[{R:1,h:0,n:1,x:1,w:0.05,o:0.9,y:0},{R:0.82,h:0.62,n:2.6,x:0,w:0,o:1.1,y:0},{R:1.05,h:0.1,n:1,x:0.35,w:0.2,o:0.55,y:-0.12},{R:1.2,h:0.55,n:1.4,x:0.1,w:0.06,o:0.5,y:0},{R:1.15,h:0.05,n:1,x:0.08,w:0.05,o:0.8,y:-0.3},{R:1.45,h:0.3,n:1.2,x:0.2,w:0.08,o:0.5,y:0.05},{R:1.05,h:0.7,n:2,x:0,w:0.04,o:0.9,y:0.04},{R:1.12,h:0.34,n:1.5,x:0.3,w:0.1,o:0.75,y:-0.05}],sb=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`,hv=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;uniform sampler2D tSky;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform float uP;uniform float uH;uniform vec3 uFl;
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
    if(uFl.z>.005){vec2 fd=(uv-uFl.xy)*vec2(a,1.);float cl=dot(texture2D(tSky,uv).rgb,vec3(.6));col+=mix(uC2,vec3(.85,.9,1.),.65)*uFl.z*(cl*1.7+.03)*exp(-dot(fd,fd)*6.)*up*(1.-inside*.8);}
    if(uK.z<1.4){vec2 tp=vec2(uK.x*a,uK.y);float dr=length(p-tp);float w=exp(-pow((dr-uK.z*.6)*24.,2.))+.5*exp(-pow((dr-uK.z*.42)*30.,2.));col+=uC2*w*(1.-uK.z/1.4)*.4;}
    gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`,rb=`uniform vec2 uV;uniform float uT;uniform float uA;uniform float uE;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;${sb}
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
    gl_FragColor=vec4(col*uE,1.);}`;function fv({renderer:e,bgCam:t,still:n}){let i=new ct,s=new ct,r=new ct,a={uC1:{value:i},uC2:{value:s},uC3:{value:r}},l=new An(8,8,{type:Nn,minFilter:Un,magFilter:Un,depthBuffer:!1}),o={uV:{value:new De(8,8)},uT:{value:0},uA:{value:0},uE:{value:1},...a},c=new ns;c.add(new Ge(new Wt(2,2),new Dt({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:rb})));let d={tSky:{value:l.texture},uP:{value:0},uH:{value:-1},uFl:{value:new F(0.5,0.8,0)},...a},f={t:{value:null},w:{value:0}},h=null,x=[],v=null,M=[],m=-1,p=0,b=0,E=null,C=0,P=`attribute vec3 pA;attribute vec3 pB;attribute vec3 pC;attribute vec4 rnd;uniform float uSz;uniform float uWv;uniform sampler2D tFl;uniform float uFw;uniform float uF;uniform float uT;uniform float uD;uniform vec4 uRA;uniform vec4 uRB;uniform float uI;uniform float uO;uniform vec3 uFg;uniform float uFS;uniform float uAt;uniform float uK;uniform float uCy;
    uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec3 vC;varying float vA;
    vec3 rot(vec3 p,vec4 r){float c=cos(r.x),s=sin(r.x);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(r.y);s=sin(r.y);p.xy=mat2(c,-s,s,c)*p.xy;c=cos(r.z);s=sin(r.z);p.yz=mat2(c,-s,s,c)*p.yz;
      p.y+=r.w*(sin(p.x*.02/uK+uT*1.6)+sin(p.z*.026/uK-uT*1.2)+.6*sin((p.x+p.z)*.045/uK+uT*2.1))*13.*uK;return p;}
    void main(){float u=clamp((uF-rnd.x*.4)/.6,0.,1.);u=u*u*u*(u*(u*6.-15.)+10.);
      vec3 a=rot(pA,uRA),b=rot(mix(pB,pC,uWv),uRB);float m=sin(3.14159*u);
      vec3 p=mix(a,b,u);float an=rnd.y*6.283+u*4.;p+=vec3(cos(an),sin(an*1.3),sin(an))*m*(30.+70.*rnd.z)*uK;    // on the way, each one takes its own curved path
      p+=vec3(sin(uT*.7+rnd.y*40.),cos(uT*.6+rnd.z*40.),sin(uT*.5+rnd.w*40.))*2.6*uK;
      p*=uI;p.y+=uCy;
      vec4 w=modelMatrix*vec4(p,1.);vec3 d=w.xyz-uFg;float dl=length(d);w.xyz+=normalize(d+.001)*exp(-dl*dl/(5200.*uK*uK))*46.*uK*uFS;
      if(uAt>0.){float at=uAt*exp(-dl/(210.*uK));float g=at*3.4,c=cos(g),s=sin(g);d.xy=mat2(c,-s,s,c)*d.xy;w.xyz=uFg+d*(1.-at*.9);}
      if(uFw>0.){vec4 q=projectionMatrix*viewMatrix*w;w.xy+=texture2D(tFl,clamp(q.xy/q.w*.5+.5,0.,1.)).xy*uFw*(.35+rnd.z)*uK;}
      vec4 mv=viewMatrix*w;gl_Position=projectionMatrix*mv;
      float tw=.6+.4*sin(uT*(1.+3.*rnd.z)+rnd.w*50.);
      float sz=uSz*(2.6+5.2*rnd.w*rnd.w*rnd.w)*uK*uD*(1000./-mv.z)*(1.+m*.4);gl_PointSize=clamp(sz,1.6,30.);
      vC=mix(mix(uC1,uC2,rnd.z),mix(uC3,vec3(1.),.5),step(.86,rnd.y));vC*=1.5+m*.8;
      vA=uO*tw*mix(1.,.4,smoothstep(20.*uK,90.*uK,w.z))*(.45+.55*rnd.w);}`,I="varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float g=max(0.,1.-r);g=g*g;gl_FragColor=vec4(vC*(g*1.3+smoothstep(.55,0.,r)*.9)*vA,g*vA);}",g=`attribute vec2 st;uniform float uT;uniform float uPh;uniform float uW;uniform float uR;uniform float uH;uniform float uN;uniform float uX;uniform float uWv;uniform float uCy;uniform float uG;uniform sampler2D tFl;uniform float uFw;varying vec2 vS;varying float vZ;
    vec3 path(float s){float th=(s-.5)*6.28318*uN*uG+uPh+uT;vec3 p=vec3(sin(th)*uR,(s-.5)*2.*uH+uWv*sin(th*3.+uT*1.7),cos(th)*uR*.85);
      float tx=uX*(.42+.16*sin(uPh*1.7)),tz=uX*(uPh-2.1)*.42;float c=cos(tx),q=sin(tx);p.yz=mat2(c,-q,q,c)*p.yz;c=cos(tz);q=sin(tz);p.xy=mat2(c,-q,q,c)*p.xy;p.y+=uCy;return p;}
    void main(){float s=st.x;vec4 a=modelViewMatrix*vec4(path(s),1.),b=modelViewMatrix*vec4(path(s+.004),1.);vec2 d=b.xy/-b.z-a.xy/-a.z;d/=max(length(d),1e-6);
      a.xy+=vec2(-d.y,d.x)*st.y*uW*(.3+.7*sin(3.14159*s));vS=st;vZ=a.z;if(uFw>0.){vec4 q=projectionMatrix*a;a.xy+=texture2D(tFl,clamp(q.xy/q.w*.5+.5,0.,1.)).xy*uFw*.8;}gl_Position=projectionMatrix*a;}`,T=`uniform float uO;uniform float uT2;uniform float uPh;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vS;
    void main(){float e=abs(vS.y),s=vS.x;float ends=smoothstep(0.,.14,s)*smoothstep(1.,.86,s);
      float run=pow(fract(s*1.5-uT2*.3+uPh*.37),5.);float core=exp(-e*e*60.),soft=pow(max(0.,1.-e),3.);
      vec3 c=mix(uC1,uC2,.5+.5*sin(s*7.+uT2*.6+uPh*2.));c=mix(c,uC3,run*.5);
      vec3 col=c*soft*(.16+run*.5)+mix(c,vec3(1.),.55)*core*(.22+run*1.7);gl_FragColor=vec4(col*ends*uO,1.);}`,D=`uniform float uT;uniform float uO;uniform vec2 uB;uniform float uR;uniform float uK;uniform float uHot;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vP;
    void main(){vec2 q=abs(vP)-uB+uR;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uR;if(d<-6.*uK)discard;float a=atan(vP.y*.62,vP.x);
      float w=.5+.5*sin(a*2.-uT*1.5),v=.5+.5*sin(a*3.+uT*1.1+1.);float br=.4+.6*pow(.5+.5*sin(a-uT*1.9),2.);
      vec3 c=mix(mix(uC1,uC2,w),uC3,v*.6);c=mix(c,mix(vec3(1.,.16,.02),vec3(1.,.6,.15),v)*(1.1+.5*sin(uT*23.+a*9.)*sin(uT*31.)),uHot);float dd=max(d,0.)/uK;
      float g=exp(-dd*.42)*.9+exp(-dd*.085)*.3*(.7+.3*sin(a*5.+uT*2.));g*=smoothstep(66.,30.,dd);gl_FragColor=vec4(c*g*br*uO,1.);}`;function G(Re,{PW:ce,PH:q,k:se,floorY:ge}){let xe=Math.random,Ue=[],Pe=(Z)=>{let w=new Float32Array(Re*3);for(let oe=0;oe<Re;oe++){let _e=Z(oe,oe/Re);w[oe*3]=_e[0],w[oe*3+1]=_e[1],w[oe*3+2]=_e[2]}Ue.push(new vt(w,3))},Ve=()=>(xe()+xe()+xe()-1.5)/1.5;Pe(()=>{let Z=ce*(0.7+1.7*Math.pow(xe(),0.8)),w=(xe()*3|0)*ul/3+Z/ce*1.9+Ve()*0.55;return[Math.cos(w)*Z,Ve()*26*se*(2.4-Z/ce),Math.sin(w)*Z]}),Pe((Z,w)=>{let oe=Z%2,_e=(w-0.5)*q*1.7,de=w*ul*3+oe*Math.PI,Se=ce*0.95;if(Z%9===0){let Xe=xe()*2-1;return[Math.cos(de)*Se*Xe,_e,Math.sin(de)*Se*Xe]}return[Math.cos(de)*Se+Ve()*7*se,_e+Ve()*7*se,Math.sin(de)*Se+Ve()*7*se]}),Pe((Z,w)=>{let oe=1-2*w,_e=Math.sqrt(1-oe*oe),de=Z*2.39996,Se=ce*(Z%4?1.18:1.5);return[Math.cos(de)*_e*Se,oe*Se*1.25,Math.sin(de)*_e*Se]}),Pe(()=>{let Z=ce*1.25,w=q*0.72,oe=ce*1.1,_e=(Xe)=>Math.round((xe()*2-1)*3)/3*Xe,de=(Xe)=>(xe()*2-1)*Xe,Se=xe()*3|0;return Se===0?[de(Z),_e(w),xe()<0.5?-oe:_e(oe)]:Se===1?[_e(Z),de(w),-oe+(xe()<0.7?0:xe()*oe)]:[_e(Z),_e(w),de(oe)]});let Y=Math.ceil(Math.sqrt(Re));Pe((Z)=>[(Z%Y/Y-0.5)*ce*4.4,ge+26*se,((Z/Y|0)/Y-0.62)*ce*4.2]),Pe((Z)=>{let w=xe()*ul,oe=ce*(Z%3===0?1.32:Z%3===1?1.62:1.9)+Ve()*9*se;return[Math.cos(w)*oe,Ve()*5*se,Math.sin(w)*oe]});let re=[];for(let Z=0;Z<6;Z++){let w=Math.cos(Z*ul/6+Math.PI/6),oe=Math.sin(Z*ul/6+Math.PI/6),_e=(Se,Xe)=>[w*Se-oe*Xe,oe*Se+w*Xe],de=(Se,Xe,Fe,ut)=>re.push([_e(Se,Xe),_e(Fe,ut),Math.hypot(Fe-Se,ut-Xe)]);de(0.06,0,1,0),[[0.36,0.2],[0.58,0.24],[0.78,0.16]].forEach(([Se,Xe])=>{de(Se,0,Se+Xe*0.72,Xe),de(Se,0,Se+Xe*0.72,-Xe)}),de(0.2,-0.115,0.2,0.115)}let Ie=re.reduce((Z,w)=>Z+w[2],0),te=ce*1.1;return Pe(()=>{let Z=xe()*Ie,w=re[0];for(w of re)if(Z-=w[2],Z<=0)break;let oe=xe();return[(w[0][0]+(w[1][0]-w[0][0])*oe)*te+Ve()*2.4*se,(w[0][1]+(w[1][1]-w[0][1])*oe)*te+Ve()*3.4*se*1,-95*se+Ve()*10*se]}),Ue}let B=null,V=null,z=7600;function X(Re,ce){try{let[,q,se,ge,xe]=ce,Ue=document.createElement("canvas");Ue.width=ge,Ue.height=xe;let Pe=Ue.getContext("2d",{willReadFrequently:!0});Pe.drawImage(Re,q,se,ge,xe,0,0,ge,xe);let Ve=Pe.getImageData(0,0,ge,xe).data,Y=[],re=[],Ie=(te,Z)=>te<0||Z<0||te>=ge||Z>=xe?0:Ve[(Z*ge+te)*4+3];for(let te=0;te<xe;te++)for(let Z=0;Z<ge;Z++){let w=(te*ge+Z)*4;if(Ve[w+3]<130)continue;let oe=(Ve[w]+Ve[w+1]+Ve[w+2])/3,_e=Ie(Z-1,te)<130||Ie(Z+1,te)<130||Ie(Z,te-1)<130||Ie(Z,te+1)<130;(oe<120||_e?Y:re).push([(Z+0.5-ge/2)/xe,0.5-(te+0.5)/xe])}if(Y.length>50){if(B={line:Y,fur:re,px:1/xe},E)fe()}}catch(q){}}function fe(){let{PW:Re,PH:ce,k:q,G:se,M:ge,add:xe,root:Ue}=E,Pe=ce*1.5,Ve=new Float32Array(z*3),Y=new Float32Array(z*3),re=new Float32Array(z*3),Ie=new Float32Array(z*4),{line:te,fur:Z,px:w}=B;for(let de=0;de<z;de++){let Se=de<z*0.84,Xe=Se?te[Math.random()*te.length|0]:Z[Math.random()*Z.length|0],Fe=Xe[0]+(Math.random()-0.5)*w*(Se?1:2),ut=Xe[1]+(Math.random()-0.5)*w*(Se?1:2),W=Math.sqrt(Math.max(0,1-Math.pow(Fe*3.2,2)))*0.07,kt=(j,ve,pe)=>{j[de*3]=ve*Pe,j[de*3+1]=pe*Pe-ce*0.02,j[de*3+2]=-120*q+W*Pe};kt(Y,Fe,ut);let ue=Fe<0?-1:1,$e=ue*0.155,he=0.15,ot=Math.abs(Fe)>0.165&&ut>0.045?Math.min(1,(Math.abs(Fe)-0.165)/0.05):0,Ee=-ue*0.34*ot,Ce=Fe-$e,ft=ut-he;kt(re,$e+Ce*Math.cos(Ee)-ft*Math.sin(Ee),he+Ce*Math.sin(Ee)+ft*Math.cos(Ee));let R=Math.random()*ul,S=Re*(1.2+Math.random()*2.2);Ve[de*3]=Math.cos(R)*S,Ve[de*3+1]=Math.sin(R)*S*0.9+ce*0.5,Ve[de*3+2]=-300*q*Math.random()-80*q,Ie[de*4]=Math.random(),Ie[de*4+1]=Math.random()*0.92,Ie[de*4+2]=Math.random(),Ie[de*4+3]=Se?0.35+Math.random()*0.4:Math.random()*0.2}let oe=se(new rn),_e=(de,Se,Xe)=>oe.setAttribute(de,new vt(Se,Xe));_e("position",Ve,3),_e("pA",Ve,3),_e("pB",Y,3),_e("pC",re,3),_e("rnd",Ie,4),V=xe(Ue,new Li(oe,ge(U(1.05)))),V.frustumCulled=!1,V.renderOrder=3,V.visible=!1}let U=(Re)=>new Dt({transparent:!0,depthWrite:!1,blending:zt,vertexShader:P,fragmentShader:I,uniforms:{uF:{value:0},uT:{value:0},uD:{value:1},uSz:{value:Re},uRA:{value:[0,0,0,0]},uRB:{value:[0,0,0,0]},uI:{value:1},uO:{value:0},uFg:{value:new F},uFS:{value:0},uAt:{value:0},uWv:{value:0},tFl:f.t,uFw:f.w,uK:{value:E.k},uCy:{value:0},...a}});function k(Re){E=Re;let{add:ce,G:q,M:se,root:ge,phoneRoot:xe,PW:Ue,PH:Pe,k:Ve,RAD:Y,D:re}=Re;p=n?1800:5200,m=-1,M=G(p,Re),M.push(M[6]),V=null;let Ie=q(new rn),te=new Float32Array(p*4);for(let de=0;de<p*4;de++)te[de]=Math.random();Ie.setAttribute("position",M[0]),Ie.setAttribute("pA",M[0]),Ie.setAttribute("pB",M[1]),Ie.setAttribute("pC",M[1]),Ie.setAttribute("rnd",new vt(te,4)),h=ce(ge,new Li(Ie,se(U(1)))),h.frustumCulled=!1,h.renderOrder=3;let Z=150,w=q(new rn),oe=new Float32Array((Z+1)*4),_e=[];for(let de=0;de<=Z;de++)if(oe.set([de/Z,-1,de/Z,1],de*4),de<Z)_e.push(de*2,de*2+1,de*2+2,de*2+1,de*2+3,de*2+2);if(w.setAttribute("st",new vt(oe,2)),w.setAttribute("position",new vt(new Float32Array((Z+1)*6),3)),w.setIndex(_e),x=[0,1,2].map((de)=>{let Se=ce(ge,new Ge(w,se(new Dt({transparent:!0,depthWrite:!1,blending:zt,side:Ln,vertexShader:g,fragmentShader:T,uniforms:{uT:{value:0},uT2:{value:0},uPh:{value:de*2.094},uW:{value:9*Ve},uR:{value:Ue},uH:{value:0},uN:{value:1},uX:{value:0},uWv:{value:0},uCy:{value:0},uG:{value:1},tFl:f.t,uFw:f.w,uO:{value:0},...a}}))));return Se.frustumCulled=!1,Se.renderOrder=14,Se}),v=new Ge(q(new Wt(Ue+150*Ve,Pe+150*Ve)),se(new Dt({transparent:!0,depthWrite:!1,blending:zt,side:Ln,vertexShader:"varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:D,uniforms:{uT:{value:0},uO:{value:0},uB:{value:new De(Ue/2,Pe/2)},uR:{value:Y},uK:{value:Ve},uHot:{value:0},...a}}))),v.renderOrder=2,xe.add(v),B)fe()}function L(Re,ce){l.setSize(Math.max(2,Math.round(Re*0.36)),Math.max(2,Math.round(ce*0.36))),o.uV.value.set(l.width,l.height)}function ie({t:Re,dt:ce,stage:q,P:se,vel:ge,born:xe,vis:Ue,py:Pe,glow:Ve,finger:Y,fingerS:re,lite:Ie,dpr:te,bodyO:Z,charge:w=0,mood:oe=null,air:_e=null,hot:de=0}){let Se=Math.min(6.9999,Math.max(0,q)),Xe=Math.floor(Se),Fe=Se-Xe;if([i,s,r].forEach((S,j)=>{if(S.copy(cv[Xe][j]).lerp(cv[Xe+1][j],Fe),oe&&oe.mix>0.001)S.lerp(oe.cols[j],oe.mix)}),f.t.value=_e||l.texture,f.w.value=_e?62*E.k:0,b+=ce*(1+Math.min(3,Math.abs(ge)*9)),o.uT.value=Re,o.uA.value=Ve,o.uE.value=(1-0.42*Math.max(0,1-Math.abs(Se-4)))*(oe?1-0.62*oe.mix:1),d.uP.value=se,C++%(Ie?4:2)===0){let S=e.getRenderTarget();e.setRenderTarget(l),e.render(c,t),e.setRenderTarget(S)}if(Xe!==m)m=Xe,h.geometry.setAttribute("pA",M[Xe]),h.geometry.setAttribute("pB",M[Xe+1]),h.geometry.setAttribute("pC",M[Xe+1]);h.geometry.setDrawRange(0,Ie?Math.min(p,1800):p);let ut=h.material.uniforms,W=n?0:b,kt=(S)=>[[W*0.16,0.16,0.42,0],[W*0.5,0,0,0],[W*0.14,0.1,0.1,0],[Math.sin(W*0.12)*0.25,0,0.12,0],[0,0,0,1],[W*0.22,0.22,0.3,0],[0,W*0.07*(1-Math.max(0,Se-6)),0,0],[Math.sin(W*0.3)*0.2,0,0,0]][S];ut.uRA.value=kt(Xe),ut.uRB.value=kt(Xe+1),ut.uF.value=Fe,ut.uT.value=n?0:Re,ut.uD.value=te,ut.uI.value=xe;let ue=Math.max(0,Se-6);if(ut.uO.value=Ue*(0.8+0.5*Math.min(1,Math.max(0,Se-5))-ue*0.95),V){V.visible=ue>0.001&&!Ie;let S=V.material.uniforms;if(V.visible)S.uF.value=ue,S.uT.value=Re,S.uD.value=te,S.uO.value=Ue*Math.min(1,ue*2)*(2.3+0.35*Math.sin(Re*2.1)),S.uWv.value=n?0:0.5+0.5*Math.sin(Re*4.6),S.uRB.value=[Math.sin(Re*0.5)*0.16,Math.sin(Re*0.9)*0.025,0,0],S.uCy.value=-Pe+Math.sin(Re*1.1)*4*E.k,S.uFg.value.copy(Y),S.uFS.value=re,S.uAt.value=w}ut.uCy.value=-Pe*Math.min(1,Math.max(0,Se-5)),ut.uFg.value.copy(Y),ut.uFS.value=re*(1-Math.min(1,w*3)),ut.uAt.value=w;let $e=uv[Xe],he=uv[Xe+1],ot=Fe*Fe*(3-2*Fe),Ee=(S)=>$e[S]+(he[S]-$e[S])*ot,{PW:Ce,PH:ft,k:R}=E;x.forEach((S,j)=>{let ve=S.material.uniforms;S.visible=Ue>0.01&&(!Ie||j<2),ve.uT.value=W*(0.5+j*0.06),ve.uT2.value=n?1:Re,ve.uR.value=Ce*Ee("R")*(1+j*0.07)*Math.max(0.05,xe),ve.uH.value=ft*Ee("h"),ve.uN.value=Ee("n"),ve.uX.value=Ee("x"),ve.uWv.value=Ce*Ee("w"),ve.uG.value=0.72+0.1*j,ve.uCy.value=-Pe+ft*Ee("y"),ve.uW.value=10*R*(1+Math.min(0.8,Math.abs(ge)*3)),ve.uO.value=Ee("o")*Ue}),v.material.uniforms.uT.value=n?0:Re,v.material.uniforms.uO.value=Z*(1+de*0.9),v.material.uniforms.uHot.value=de}function me(Re,ce){let q=(-0.32+0.64*ce)*Re*1.5,se=Math.hypot(q,1);return[(Re*0.5+0.72*q/se)/Re,-0.02+0.72/se]}return{build:k,resize:L,frame:ie,sun:me,readBear:X,bgExtra:d,c1:i,c2:s,c3:r}}var dv="varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",pv=`uniform float uT;uniform vec4 uW;uniform vec3 uC1;uniform vec3 uC2;uniform vec4 uRp[8];uniform sampler2D tR;uniform vec2 uRS;uniform float uRO;varying vec3 vW;
  uniform sampler2D tW;uniform vec4 uWB;uniform vec2 uWPx;uniform float uWO;uniform int uPi;uniform vec3 uPc;uniform float uFl;
  float fh(float n){return fract(sin(n*91.7)*4375.85);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  float vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),r=g+vec2(h2(i+g),h2(i+g+17.3))-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
  void main(){vec2 P=vW.xz;float d=length(P);float far=1./(1.+d/650.);vec2 n=vec2(0.);float fo=0.;
    n+=.5*cos(dot(P,vec2(.021,.013))+uT*1.1)*vec2(.85,.53);n+=.42*cos(dot(P,vec2(-.017,.034))+uT*1.5)*vec2(-.45,.89);
    n+=.3*cos(dot(P,vec2(.052,-.041))-uT*2.)*vec2(.79,-.62);n+=.1*cos(dot(P,vec2(.09,.11))+uT*2.7)*vec2(.63,.77);n*=far;
    float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){float x=(d-age*620.)/60.,e=exp(-x*x)*(1.-age/2.4);n+=P/max(d,1.)*sin(x*3.)*e*3.2;wave+=e;}}
    vec4 w=vec4(0.);float ice=0.,rim=0.,cr=0.;vec2 wu=(P-uWB.xy)/uWB.zw,we=min(wu,1.-wu);
    if(uWO>.5){if(min(we.x,we.y)>0.){w=texture2D(tW,wu);vec2 g=vec2(texture2D(tW,wu-vec2(uWPx.x,0.)).r-texture2D(tW,wu+vec2(uWPx.x,0.)).r,texture2D(tW,wu-vec2(0.,uWPx.y)).r-texture2D(tW,wu+vec2(0.,uWPx.y)).r);
        n+=clamp(g*2.6,-3.4,3.4);fo+=clamp(length(g)*.55-.04,0.,.8);ice=smoothstep(.01,.13,w.b);rim=ice*(1.-smoothstep(.13,.36,w.b));}}
    else{for(int i=0;i<8;i++){float age=uT-uRp[i].z;if(age>0.&&age<2.4){vec2 q=P-uRp[i].xy;float l=length(q),x=(l-age*170.)/17.,e=exp(-x*x*.4)*(1.-age/2.4)*uRp[i].w/(1.+l*.006);n+=q/max(l,1.)*sin(x*2.2)*e*3.;fo+=e;}}}
    if(ice>0.){n=mix(n,(vec2(vn(P*.05),vn(P*.05+9.))-.5)*.7,ice*.92);cr=smoothstep(.06,0.,vor(P/70.+vn(P*.02)*.6))+.45*smoothstep(.07,0.,vor(P/24.+3.));}
    vec3 V=normalize(cameraPosition-vW);float fr=.03+.97*pow(1.-clamp(V.y,0.,1.),5.);
    vec2 uv=gl_FragCoord.xy/uRS,o=n*vec2(.011,.02)*(.35+far);
    float bl=mix(1.9,.7,smoothstep(0.,900.,d))+ice*1.1;vec3 r=min(texture2D(tR,uv+o,bl).rgb,3.)*.44+min(texture2D(tR,uv+o*1.35-vec2(0.,.009),bl+.6).rgb,3.)*.32+min(texture2D(tR,uv+o*.7+vec2(0.,.014),bl+.6).rgb,3.)*.24;
    vec2 g=(P+n*9.)/46.;vec2 fw=max(fwidth(P/46.),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
    vec2 li=floor(g+.5);float rz=pow(fract(vW.z/760.-uT*(.16+.2*fh(li.x))+fh(li.x+3.)),14.)*step(q.x,1.6)*step(.55,fh(li.x+8.));
    float rx=pow(fract(vW.x/760.+uT*(.14+.16*fh(li.y+5.))+fh(li.y)),14.)*step(q.y,1.6)*step(.7,fh(li.y+2.));float run=rz+rx;
    float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));vec3 lc=mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003));
    vec3 col=vec3(.0025,.003,.008)+uC1*.014*exp(-d*d/140000.)+r*mix(.4,1.,fr)*uRO+vec3(.6,.72,1.)*uFl*fr*.5;
    float L=dot(r,vec3(.38)),st=min(w.a,1.4);
    if(st>.012){
      if(uPi==1){float e=pow(1.-abs(2.*vn(P*.034+vec2(uT*1.2,-uT*.8))-1.),16.)+.7*pow(1.-abs(2.*vn(P*.075-uT*1.6)-1.),18.);col+=(uPc*.7+.3)*e*st*2.*(.65+.35*sin(uT*47.));}
      else if(uPi==2){float f=vn(P*.05+vec2(0.,uT*1.5))*.6+vn(P*.12+vec2(uT*.8,uT*2.4))*.4;f=smoothstep(.72-st*.5,1.05-st*.2,f);col+=mix(vec3(1.,.13,.015),vec3(1.,.66,.2),f)*f*min(1.,st*1.3)*1.7;}
      else if(uPi==3){col*=1.-.55*min(1.,st);col+=uPc*pow(vn(P*.028+n*.8+uT*.2),4.)*st*1.5;}
      else if(uPi==4){vec3 gd=vec3(1.,.6,.16);col=mix(col,gd*(L*2.3+.035)+vec3(1.,.86,.55)*pow(clamp(L*1.5,0.,1.),3.)*.7+gd*fo*.35,min(1.,st*1.25)*.92);}}
    if(ice>0.){vec3 ic=mix(vec3(.012,.035,.075),vec3(.1,.23,.36),vn(P*.016)*.7+.3*vn(P*.08));ic+=vec3(.45,.78,1.)*cr*(.34+L*.5)+step(.985,h2(floor(P/3.)))*(.4+.6*sin(uT*3.+h2(floor(P/3.)+2.)*60.))*.5;col=mix(col,ic*(.8+L)+r*.42,ice*.9)+vec3(.5,.88,1.)*rim*.85;}
    col+=lc*line*fl*(mix(.2,.075,uRO)*(1.-ice*.6)+wave*1.5+run*2.)+lc*(wave*fl*.1+fo*.09*far);
    gl_FragColor=vec4(col,mix(max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45),1.-smoothstep(3000.,11000.,d),uRO));}`,ab=`uniform float uF;uniform vec3 uCr;uniform float uT;uniform vec3 uC2;varying vec2 vUv;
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
    if(o.a<.004)discard;gl_FragColor=o;}`,ob="varying vec3 vV;varying float vI;varying float vM;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);vV=m.xyz;vI=fract(float(gl_InstanceID)*.618);vM=position.y;gl_Position=projectionMatrix*m;}",lb=`uniform sampler2D tSky;uniform vec2 uRS;uniform float uT;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vV;varying float vI;varying float vM;
  void main(){vec3 N=normalize(cross(dFdx(vV),dFdy(vV)));vec3 V=normalize(-vV);if(dot(N,V)<0.)N=-N;float f=pow(1.-clamp(dot(N,V),0.,1.),2.5);
    vec2 uv=gl_FragCoord.xy/uRS;vec3 b=vec3(texture2D(tSky,uv+N.xy*.10).r,texture2D(tSky,uv+N.xy*.125).g,texture2D(tSky,uv+N.xy*.15).b);
    vec3 R=reflect(-V,N);float s=pow(max(dot(R,normalize(vec3(-.4,.75,.55))),0.),48.)*2.4+pow(max(dot(R,normalize(vec3(.8,.2,.5))),0.),30.)*1.1+pow(max(dot(R,normalize(vec3(-.8,-.1,.4))),0.),24.)*.7;
    vec3 c=b*b*1.5+mix(uC2,vec3(.85,.96,1.),.6)*(.05+f*.6)+texture2D(tSky,uv-N.xy*.4).rgb*f*.5+vec3(.95,.98,1.)*s+uC1*.06*(.5+.5*sin(vM*.3+vI*20.));
    gl_FragColor=vec4(c,clamp(.32+f*.6+s*.5,0.,.97));}`,cb=`attribute vec2 st;uniform vec3 uA;uniform vec3 uB;uniform float uSeed;uniform float uW;varying vec2 vS;
  float h(float n){return fract(sin(n*127.1+uSeed*311.7)*43758.5453)-.5;}
  float j(float s,float k,float q){float x=s*k,i=floor(x);return mix(h(i+q),h(i+1.+q),fract(x));}
  vec3 P(float s){float L=length(uB-uA)*sin(3.14159*min(s*1.04,1.))*.26;return mix(uA,uB,s)+(vec3(j(s,9.,0.),j(s,9.,40.),j(s,9.,80.))+.45*vec3(j(s,27.,120.),j(s,27.,160.),j(s,27.,200.)))*L;}
  void main(){vec4 a=modelViewMatrix*vec4(P(st.x),1.),b=modelViewMatrix*vec4(P(st.x+.012),1.);vec2 d=b.xy-a.xy;d/=max(length(d),1e-5);a.xy+=vec2(-d.y,d.x)*st.y*uW*(1.15-st.x*.8);vS=st;gl_Position=projectionMatrix*a;}`,ub="uniform float uO;uniform vec3 uC2;varying vec2 vS;void main(){float e=abs(vS.y);float k=smoothstep(.2,.02,e)*2.6+pow(1.-e,3.)*.55;gl_FragColor=vec4(mix(uC2*1.6,vec3(1.),smoothstep(.35,.0,e))*k*uO,1.);}",mv=`uniform sampler2D tDiffuse;uniform sampler2D tB;uniform sampler2D tH;uniform sampler2D tF;uniform float uT;uniform vec3 uSun;uniform float uL;uniform float uAsp;uniform vec4 uBH;uniform vec3 uBC;uniform vec4 uSW[3];uniform float uHz;uniform float uDim;varying vec2 vUv;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  /* the glowing disc of gas around the black hole, seen almost from the side; one side is brighter because it races towards you */
  vec3 disc(vec2 q,float R){float y=q.y/.24,rr=length(vec2(q.x,y)),a=atan(y,q.x);float m=smoothstep(R*1.2,R*1.65,rr)*smoothstep(R*5.2,R*1.9,rr);if(m<=0.)return vec3(0.);
    float sw=uT*3.4*pow(R*1.7/max(rr,R*.6),1.5);vec2 d=vec2(cos(a+sw),sin(a+sw));float n=vn(d*2.6+rr/R*3.)*.66+vn(d*6.+rr/R*5.5)*.34;float dop=1.+.8*q.x/max(rr,1e-4);
    vec3 hot=mix(uBC,vec3(1.,.96,.9),smoothstep(R*2.6,R*1.4,rr));return hot*m*(.18+1.7*n*n)*dop*dop*.95;}
  void main(){vec2 uv=vUv,as=vec2(uAsp,1.);vec2 sp=vec2(0.);vec3 add=vec3(0.);float hole=1.;
    for(int i=0;i<3;i++){vec4 s=uSW[i];if(s.w>.001){vec2 q=(vUv-s.xy)*as;float r=length(q),x=(r-s.z)/(.035+s.z*.07),e=exp(-x*x)*s.w;vec2 o=q/max(r,1e-3)/as*e*x*.055;uv-=o;sp+=o*.35;}}
    if(uHz>0.){float ht=texture2D(tF,vUv).a+texture2D(tF,vUv-vec2(0.,.05)).a*.7;if(ht>.02){vec2 w=vec2(vn(vUv*as*26.+vec2(0.,-uT*3.2)),vn(vUv*as*26.+vec2(9.,-uT*3.2)))-.5;uv+=w*min(ht,1.)*uHz*.02;}}
    if(uBH.w>.001){float R=uBH.z*uBH.w;vec2 q=(vUv-uBH.xy)*as;q=mat2(.95,-.312,.312,.95)*q;float r=length(q);
      float E2=R*R*2.3,far=smoothstep(R*16.,R*5.,r);vec2 l=q*(1.-E2/max(r*r,1e-7)*far);float tw=.9*far*R*R/(r*r+R*R);l=mat2(cos(tw),-sin(tw),sin(tw),cos(tw))*l;
      vec2 b=mat2(.95,.312,-.312,.95)*l;uv=uBH.xy+b/as;sp+=normalize(q+1e-5)/as*.0045*smoothstep(R*4.,R*1.2,r);
      hole=smoothstep(R*.985,R*1.03,r);
      if(r<R*8.){add+=disc(l,R)*hole*(l.y>0.?1.:.45);add+=mix(uBC,vec3(1.),.75)*exp(-pow((r-R*1.05)/(R*.035),2.))*1.1;add+=uBC*exp(-max(r-R,0.)/(R*1.1))*.3*hole;
        if(q.y<R*.1)add+=disc(q,R)*smoothstep(R*.1,-R*.05,q.y);}}
    uv=clamp(uv,.001,.999);vec3 c;if(dot(sp,sp)>1e-8)c=vec3(texture2D(tDiffuse,clamp(uv+sp,.001,.999)).r,texture2D(tDiffuse,uv).g,texture2D(tDiffuse,clamp(uv-sp,.001,.999)).b);else c=texture2D(tDiffuse,uv).rgb;
    float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);
    if(uL>0.){vec2 st=(uSun.xy-uv)*.075,p=uv+st*n;float w=1.;vec3 s=vec3(0.);for(int i=0;i<11;i++){s+=min(texture2D(tB,p).rgb,1.6)*w;p+=st;w*=.9;}
      vec2 dd=(uSun.xy-uv)*as;s*=exp(-dot(dd,dd)*3.2)*uSun.z*.036;
      vec3 h=vec3(0.);for(int i=-3;i<=3;i++){float x=float(i)*.055;h+=min(texture2D(tH,uv+vec2(x,0.)).rgb,1.2)*exp(-x*x*50.);}h=max(h-.16,0.)*vec3(.55,.8,1.15)*.05;
      vec3 a=(s+h)*uL;a=a/(1.+a*1.6);c=1.-(1.-c)*(1.-clamp(a,0.,.5));}
    c*=hole*uDim;c=1.-(1.-c)*(1.-clamp(add,0.,.97));
    vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;c+=(n-.5)*.014;gl_FragColor=vec4(c,1.);}`,hb=`uniform float uT;uniform float uO;uniform vec3 uC1;uniform vec3 uC2;varying vec2 vUv;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);float R=.12+.2*uO;vec2 w=vec2(cos(a+r*7.-uT*5.),sin(a+r*7.-uT*5.));float n=vn(w*2.6+r*5.-uT*2.)*.6+vn(w*6.-uT*3.)*.4;
    float core=exp(-pow(r/(R*.75),2.)*1.4)*2.4;float shell=exp(-pow((r-R*(.95+.35*n))/.035,2.))*1.5;float arms=pow(n,3.)*smoothstep(1.,.15,r)*smoothstep(0.,.25,r)*1.7;
    float ring=exp(-pow((r-(1.-fract(uT*1.4))*.9)/.03,2.))*smoothstep(1.,.5,r)*.6;vec3 c=vec3(1.)*core+mix(uC2,vec3(1.),.35)*shell+mix(uC1,uC2,n)*arms*1.4+uC2*ring;gl_FragColor=vec4(c*uO*smoothstep(1.,.8,r),1.);}`;function gv({renderer:e,scene:t,camera:n,bgScene:i,bgCam:s,bgU:r,sky:a,floorU:l,RM:o,still:c,water:d=null,fluid:f=null}){let h={uC1:{value:a.c1},uC2:{value:a.c2}},x=new De(8,8),v={value:x},M=new An(8,8,{type:Nn,minFilter:ia,magFilter:Un,generateMipmaps:!0});Object.assign(l,{uRp:{value:Array.from({length:8},()=>new Zt(0,0,-9,0))},tR:{value:M.texture},uRS:v,uRO:{value:0},tW:{value:null},uWB:{value:new Zt(0,0,1,1)},uWPx:{value:new De(1,1)},uWO:{value:0},uPi:{value:0},uPc:{value:new F(1,1,1)},uFl:{value:0}});let m={on:!c,q:0.5,every:2,n:0,w:8,h:8,ts:1},p=new F,b=new sn;function E(Y,re){m.w=Y,m.h=re,x.set(Y,re),M.setSize(Math.max(2,Math.round(Y*m.q)),Math.max(2,Math.round(re*m.q)))}function C(Y){if(l.uRO.value=m.on?1:0,!m.on||m.n++%m.every)return;p.copy(n.position),p.z-=1e5,p.project(n);let re=p.y*0.5+0.5,Ie=Y.map((de)=>de&&de.visible);Y.forEach((de)=>{if(de)de.visible=!1});let te=e.getRenderTarget(),Z=e.autoClear,w=r.uV.value,{x:oe,y:_e}=w;if(M.scissorTest=!0,M.scissor.set(0,0,M.width,Math.min(M.height,Math.ceil(M.height*(re+0.03)))),e.autoClear=!1,e.setRenderTarget(M),e.clear(),w.set(M.width,M.height),x.set(M.width,M.height),r.uH.value=re,f)f.view.material.uniforms.uH.value=re;if(m.before)m.before(!0);if(e.render(i,s),t.matrixAutoUpdate=!1,t.matrix.copy(o),t.matrixWorldNeedsUpdate=!0,e.render(t,n),t.matrix.copy(b),t.matrixWorldNeedsUpdate=!0,t.updateMatrixWorld(),w.set(oe,_e),x.set(m.w,m.h),r.uH.value=-1,f)f.view.material.uniforms.uH.value=-1;if(m.before)m.before(!1);e.setRenderTarget(te),e.autoClear=Z,Y.forEach((de,Se)=>{if(de)de.visible=Ie[Se]})}let P=0,I=0;function g(Y,re,Ie=1){if(d&&d.on){d.drop(Y,re,(9+9*Ie)*k.k,1.5*Ie);return}let te=performance.now()/1000;if(Ie<1&&te-I<0.07)return;I=te,l.uRp.value[P++%8].set(Y,re,te,Ie)}let T=130,D=Array.from({length:T},()=>({p:new F,v:new F,r:new F,w:new F,s:new F,age:9,life:0,m:0,hit:!1})),G=null,B=null,V=[],z=null,X=[],fe=0,U=0,k=null,L=null,ie=new Zn,me=(Y)=>Y(new Dt({transparent:!0,depthWrite:!1,vertexShader:ob,fragmentShader:lb,uniforms:{tSky:a.bgExtra.tSky,uRS:v,uT:{value:0},...h}}));function Re(Y){k=Y;let{add:re,G:Ie,M:te,shell:Z,scrGeo:w,PH:oe,D:_e,zS:de,k:Se}=Y,Xe=Ie(new Er(1,0)),Fe=Xe.attributes.position,ut={};for(let Ee=0;Ee<Fe.count;Ee++){let Ce=[Fe.getX(Ee),Fe.getY(Ee),Fe.getZ(Ee)].map((R)=>R.toFixed(2)).join(),ft=ut[Ce]||(ut[Ce]=[0.6+Math.random()*0.7,0.75+Math.random()*0.6,0.55+Math.random()*0.7]);Fe.setXYZ(Ee,Fe.getX(Ee)*ft[0],Fe.getY(Ee)*ft[1],Fe.getZ(Ee)*ft[2])}B=re(t,new Hs(Xe,me(te),T)),B.instanceMatrix.setUsage(Zi),B.frustumCulled=!1,B.renderOrder=30,B.visible=!1,D.forEach((Ee)=>Ee.age=Ee.life+9),ie.scale.setScalar(0.0001),ie.updateMatrix();for(let Ee=0;Ee<T;Ee++)B.setMatrixAt(Ee,ie.matrix);B.instanceMatrix.needsUpdate=!0,z=te(new Dt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:ab,uniforms:{uF:{value:0},uCr:{value:new F(0,0,9)},uT:{value:0},uC2:h.uC2}}));let W=new Ge(w,z);W.position.z=de+2.2*Se,W.renderOrder=17,(Y.front||Z).add(W);let kt=new Ge(w,z);kt.position.z=-_e/2-0.5*Se,kt.rotation.y=Math.PI,kt.renderOrder=17,Z.add(kt),V=[W,kt],G=re(t,new Ge(Ie(new Wt(300*Se,300*Se)),te(new Dt({transparent:!0,depthWrite:!1,depthTest:!1,blending:zt,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:hb,uniforms:{uT:{value:0},uO:{value:0},uC1:{value:new ct},uC2:{value:new ct}}})))),G.renderOrder=45,G.visible=!1;let ue=60,$e=Ie(new rn),he=new Float32Array((ue+1)*4),ot=[];for(let Ee=0;Ee<=ue;Ee++)if(he.set([Ee/ue,-1,Ee/ue,1],Ee*4),Ee<ue)ot.push(Ee*2,Ee*2+1,Ee*2+2,Ee*2+1,Ee*2+3,Ee*2+2);$e.setAttribute("st",new vt(he,2)),$e.setAttribute("position",new vt(new Float32Array((ue+1)*6),3)),$e.setIndex(ot),X=Array.from({length:7},()=>{let Ee=re(t,new Ge($e,te(new Dt({transparent:!0,depthWrite:!1,blending:zt,side:Ln,vertexShader:cb,fragmentShader:ub,uniforms:{uA:{value:new F},uB:{value:new F},uSeed:{value:0},uW:{value:7*Se},uO:{value:0},uC2:h.uC2}}))));return Ee.frustumCulled=!1,Ee.renderOrder=31,Ee.visible=!1,Ee.userData={t:9,n:0,d:0.3,wait:0},Ee})}function ce(Y,re,{w:Ie=0,h:te=0,speed:Z=600,size:w=[5,17],up:oe=120,out:_e=0.7,lite:de=!1}={}){if(c||!B)return;let{k:Se}=k;if(de)re=Math.ceil(re*0.35);for(let Xe=0;Xe<re;Xe++){let Fe=D[fe++%T],ut=Math.random()*Math.PI*2,W=Math.random()*2-1,kt=Math.sqrt(1-W*W);Fe.p.set(Y.x+(Math.random()-0.5)*Ie,Y.y+(Math.random()-0.5)*te,Y.z+(Math.random()-0.5)*20*Se),Fe.v.set(kt*Math.cos(ut)+(Ie?(Fe.p.x-Y.x)/Ie:0),W*0.8+(te?(Fe.p.y-Y.y)/te:0),kt*Math.sin(ut)*_e+0.25).normalize().multiplyScalar(Z*Se*(0.35+0.75*Math.random())),Fe.v.y+=oe*Se;let ue=(w[0]+(w[1]-w[0])*Math.pow(Math.random(),2.2))*Se;Fe.s.set(ue*(0.35+Math.random()*0.5),ue*(0.8+Math.random()*0.9),ue*(0.2+Math.random()*0.35)),Fe.r.set(Math.random()*6.3,Math.random()*6.3,Math.random()*6.3),Fe.w.set((Math.random()-0.5)*16,(Math.random()-0.5)*16,(Math.random()-0.5)*16),Fe.age=0,Fe.life=3.2+Math.random()*2,Fe.hit=!1,Fe.rest=!1}B.visible=!0}function q(Y,re){if(!B||!B.visible)return;let{k:Ie}=k;U=0;let te=Math.exp(-Y*0.55);for(let Z=0;Z<T;Z++){let w=D[Z];if(w.age>w.life+1.2){if(w.m)ie.scale.setScalar(0.0001),ie.position.set(0,-90000,0),ie.updateMatrix(),B.setMatrixAt(Z,ie.matrix),w.m=0;continue}if(U++,w.m=1,w.age+=Y,!w.rest){if(m.pull){let Se=m.pull,Xe=Se.x-w.p.x,Fe=Se.y-w.p.y,ut=Se.z-w.p.z,W=Xe*Xe+Fe*Fe+ut*ut,kt=Se.g/(W+2500*Ie*Ie)*Y;if(w.v.x+=(Xe-Fe*0.8)*kt,w.v.y+=(Fe+Xe*0.8)*kt+1150*Ie*Y,w.v.z+=ut*kt,W<900*Ie*Ie){w.age=w.life+1.3;continue}}w.v.y-=1250*Ie*Y,w.v.x*=te,w.v.z*=te,w.p.addScaledVector(w.v,Y),w.r.addScaledVector(w.w,Y);let de=re+w.s.z*0.8;if(w.p.y<de&&w.v.y<0){w.p.y=de;let Se=-w.v.y;if(!w.hit){if(w.hit=!0,g(w.p.x,w.p.z,Math.min(0.9,0.25+Se/1600)),L)L(Se)}if(Se>90*Ie)w.v.y=Se*0.32,w.v.x*=0.7,w.v.z*=0.7,w.w.multiplyScalar(0.55);else if(w.v.y=0,w.v.x*=0.9,w.v.z*=0.9,w.w.multiplyScalar(0.8),Math.abs(w.v.x)+Math.abs(w.v.z)<5)w.rest=!0;w.r.x+=(Math.round(w.r.x/Math.PI-0.5)*Math.PI+Math.PI/2-w.r.x)*0.3}}let oe=Math.min(1,Math.max(0,(w.age-w.life)/1.2)),_e=1-oe*oe;ie.position.copy(w.p),ie.rotation.set(w.r.x,w.r.y,w.r.z),ie.scale.set(w.s.x*_e,w.s.y*_e,w.s.z*_e*_e+0.001),ie.updateMatrix(),B.setMatrixAt(Z,ie.matrix)}if(B.instanceMatrix.needsUpdate=!0,!U)B.visible=!1}function se(Y,re,Ie=0.32,te=0){let Z=X.find((oe)=>oe.userData.t>=oe.userData.d);if(!Z||c)return;let w=Z.material.uniforms;w.uA.value.copy(Y),w.uB.value.copy(re),Z.userData.t=-te,Z.userData.d=Ie}function ge(Y){X.forEach((re)=>{let Ie=re.userData;if(Ie.t>=Ie.d){re.visible=!1;return}if(Ie.t+=Y,Ie.t<0)return;if(re.visible=Ie.t<Ie.d,Ie.n+=Y,Ie.n>0.045)Ie.n=0,re.material.uniforms.uSeed.value=Math.random();re.material.uniforms.uO.value=(1-Ie.t/Ie.d)*(0.55+0.45*Math.random())*1.5})}function xe(Y,re){if(!z)return;z.uniforms.uF.value=Y,z.uniforms.uT.value=re;let Ie=Y>0.001||z.uniforms.uCr.value.z<1.7;V[0].visible=Ie,V[1].visible=Y>0.001}function Ue(Y,re){if(z&&!c)z.uniforms.uCr.value.set(Y,re,0)}function Pe(Y,re,Ie,te){if(z&&z.uniforms.uCr.value.z<9)z.uniforms.uCr.value.z+=Y*Math.max(m.ts,0.3);xe(Ie,re),q(Y*m.ts,te),ge(Y)}function Ve(Y,re,Ie,te,Z){if(!G)return;if(G.visible=Y>0.01,Y>0.01){if(te)G.material.uniforms.uC1.value.copy(te),G.material.uniforms.uC2.value.copy(Z);G.position.copy(re),G.material.uniforms.uO.value=Y,G.material.uniforms.uT.value=Ie}}return{st:m,ball:Ve,iceMat:me,resize:E,reflect:C,ripple:g,build:Re,shatter:ce,arc:se,crack:Ue,frame:Pe,set onHit(Y){L=Y},S:D}}function vv(e){let t=null,n=null,i=null,s=!1,r=null,a=null,l=null,o=null,c={},d=0,f=0,h=0,x=0,v=[],M=(U)=>{let k=t.createBuffer(1,t.sampleRate*U,t.sampleRate),L=k.getChannelData(0);for(let ie=0;ie<L.length;ie++)L[ie]=Math.random()*2-1;return k};function m(U){t=U||new(e||window.AudioContext||window.webkitAudioContext);let k=t.createDynamicsCompressor();k.threshold.value=-16,k.ratio.value=5,k.attack.value=0.004,k.release.value=0.18,n=t.createGain(),n.gain.value=U?1.3:0.0001,n.connect(k);let L=t.createWaveShaper(),ie=new Float32Array(1025);for(let ge=0;ge<1025;ge++){let xe=ge/512-1;ie[ge]=Math.abs(xe)<0.6?xe:Math.sign(xe)*(0.6+0.36*Math.tanh((Math.abs(xe)-0.6)/0.36))}L.curve=ie,k.connect(L),L.connect(t.destination);let me=2.8,Re=t.createBuffer(2,t.sampleRate*me,t.sampleRate);for(let ge=0;ge<2;ge++){let xe=Re.getChannelData(ge);for(let Ue=0;Ue<xe.length;Ue++)xe[Ue]=(Math.random()*2-1)*Math.pow(1-Ue/xe.length,3)}let ce=t.createConvolver();ce.buffer=Re,i=t.createGain(),i.gain.value=0.32,i.connect(ce),ce.connect(n),r=M(2),a=t.createGain(),a.gain.value=0.5,a.connect(n),l=t.createGain(),l.connect(a),o=t.createDelay(1),o.delayTime.value=60/C*0.75;let q=t.createGain(),se=t.createBiquadFilter();q.gain.value=0.42,se.frequency.value=2600,o.connect(se),se.connect(q),q.connect(o),se.connect(l),f=t.currentTime+0.08}let p=(U,k,L,ie,me)=>{U.gain.setValueAtTime(0.0001,k),U.gain.exponentialRampToValueAtTime(me,k+L),U.gain.exponentialRampToValueAtTime(0.0001,k+L+ie)};function b(U,k,L,ie,me,Re,ce,q=0.5,se=0,ge=null){let xe=t.currentTime+se,Ue=t.createBufferSource(),Pe=t.createBiquadFilter(),Ve=t.createGain();if(Ue.buffer=r,Ue.loop=!0,Pe.type=U,Pe.Q.value=ie,Pe.frequency.setValueAtTime(k,xe),Pe.frequency.exponentialRampToValueAtTime(L,xe+me+Re),p(Ve,xe,me,Re,ce),Ue.connect(Pe),Pe.connect(Ve),Ve.connect(ge||n),q&&!ge)Ve.connect(i);Ue.start(xe,Math.random()),Ue.stop(xe+me+Re+0.05)}function E(U,k,L,ie,me,Re="sine",ce=0){let q=t.currentTime+ce,se=t.createOscillator(),ge=t.createGain();se.type=Re,se.frequency.setValueAtTime(U,q),se.frequency.exponentialRampToValueAtTime(k,q+L+ie),p(ge,q,L,ie,me),se.connect(ge),ge.connect(n),ge.connect(i),se.start(q),se.stop(q+L+ie+0.05)}let C=104,P=60/C/4,I=(U)=>440*Math.pow(2,(U-69)/12),g=[[57,60,64,67,71],[53,57,60,64,67],[48,55,60,64,67],[55,59,62,67,69]],T=[33,29,36,31],D=[0,2,4,3,1,4,2,3,0,3,4,1,2,4,3,2],G=[[0,76],[6,79],[12,83],[24,81],[32,79],[38,76],[48,74],[56,71]];function B(U,k,L,ie,me,Re,ce,q=1,se=0){let ge=t.createOscillator(),xe=t.createGain(),Ue=t.createBiquadFilter();ge.type=me,ge.frequency.value=k,ge.detune.value=se,Ue.type="lowpass",Ue.Q.value=q,Ue.frequency.setValueAtTime(Re,U),Ue.frequency.exponentialRampToValueAtTime(Math.max(120,Re*0.3),U+L),xe.gain.setValueAtTime(0.0001,U),xe.gain.exponentialRampToValueAtTime(ie,U+0.006),xe.gain.exponentialRampToValueAtTime(0.0001,U+L),ge.connect(Ue),Ue.connect(xe),ce.forEach((Pe)=>xe.connect(Pe)),ge.start(U),ge.stop(U+L+0.03)}function V(U,k,L,ie){k.forEach((me,Re)=>[-7,7].forEach((ce)=>{let q=t.createOscillator(),se=t.createGain(),ge=t.createBiquadFilter();q.type="sawtooth",q.frequency.value=I(me),q.detune.value=ce+Re,ge.type="lowpass",ge.frequency.setValueAtTime(420+500*x,U),ge.frequency.linearRampToValueAtTime(700+1300*x,U+L*0.6),ge.frequency.linearRampToValueAtTime(420+400*x,U+L),se.gain.setValueAtTime(0.0001,U),se.gain.linearRampToValueAtTime(ie,U+L*0.22),se.gain.linearRampToValueAtTime(0.0001,U+L*1.12),q.connect(ge),ge.connect(se),se.connect(l),se.connect(i),q.start(U),q.stop(U+L*1.14)}))}function z(U){let k=h>>4&3,L=h&15,ie=g[k],me=x;if(!L)V(U,ie,P*16,0.021);if(me>0.06||!(L&1))B(U,I(ie[D[L]%5]+12),0.22,0.05+0.025*me,"triangle",1500+2600*me+700*Math.sin(h*0.13),[l,o],3);if(me>0.16&&!(L&1))B(U,I(T[k]+(L===14?12:0)),P*1.7,0.2,"sawtooth",260+420*me,[l],5);if(me>0.16&&!(L&3)){let ce=t.createOscillator(),q=t.createGain();if(ce.frequency.setValueAtTime(150,U),ce.frequency.exponentialRampToValueAtTime(43,U+0.11),q.gain.setValueAtTime(0.0001,U),q.gain.exponentialRampToValueAtTime(0.62,U+0.004),q.gain.exponentialRampToValueAtTime(0.0001,U+0.3),ce.connect(q),q.connect(a),ce.start(U),ce.stop(U+0.32),l.gain.setValueAtTime(0.38,U),l.gain.linearRampToValueAtTime(1,U+P*3),v.push(U),v.length>12)v.shift()}let Re=U-t.currentTime;if(me>0.4&&(L&3)===2)b("highpass",7800,9000,0.7,0.001,0.05,0.075,0,Re,a);if(me>0.4&&me<2&&L&1)b("highpass",9500,9800,0.7,0.001,0.022,0.03,0,Re,a);if(me>0.4&&(L===4||L===12))b("bandpass",1900,1500,0.8,0.001,0.16,0.2,0,Re,a),b("highpass",4200,3000,0.5,0.001,0.09,0.08,0,Re,a);if(me>0.7)G.forEach(([ce,q])=>{if(ce===(h&63))B(U,I(q),0.9,0.075,"sine",5200,[l,o,i]),B(U,I(q+12),0.35,0.03,"sine",6000,[o])});h++}function X(U=0.2){if(!t)return;let k=t.currentTime+U;if(f<t.currentTime-0.3)f=t.currentTime+0.05;while(f<k)z(f),f+=P}let fe={boom(){E(120,30,0.005,1.2,0.8),b("lowpass",900,80,0.6,0.005,1,0.5)},whoosh(){b("bandpass",260,1500,1.1,0.22,0.42,0.7)},ding(){[880,1318.5,1760].forEach((U,k)=>E(U,U*0.998,0.004,0.7-k*0.15,0.17/(k+1),"sine",k*0.05))},crack(){b("highpass",2600,5200,0.8,0.001,0.09,0.5),b("bandpass",3400,1400,4,0.001,0.16,0.4),[2300,3100,4300].forEach((U,k)=>E(U,U*0.97,0.001,0.22,0.05,"triangle",0.02+k*0.03)),E(150,60,0.002,0.12,0.3)},tinkle(){let U=2200+Math.random()*2600;E(U,U*0.985,0.001,0.16+Math.random()*0.2,0.08)},zap(){b("bandpass",1800,5200,2.5,0.002,0.2,0.8),E(90,60,0.002,0.18,0.24,"sawtooth")},charge(){E(70,420,0.5,0.5,0.14,"sawtooth")},pick(){E(520,1040,0.004,0.16,0.2,"triangle"),E(1560,2080,0.004,0.22,0.09,"sine",0.05)},thunder(){b("highpass",3200,900,0.6,0.001,0.12,0.75),b("lowpass",1500,60,0.5,0.004,1.9,0.8),E(70,26,0.004,1.6,0.55);for(let U=0;U<5;U++)b("lowpass",500,90,0.7,0.01,0.25+Math.random()*0.3,0.3,0.5,0.15+Math.random()*0.9)},far(){b("lowpass",320,50,0.6,0.35,2.4,0.7)},fire(){b("lowpass",380,1500,0.8,0.1,0.9,0.4),b("bandpass",900,420,0.7,0.16,1.1,0.2);for(let U=0;U<9;U++)b("highpass",2500,3500,1,0.001,0.02,0.22,0.1,0.1+Math.random()*1.1)},freeze(){b("highpass",7000,3400,1.2,0.05,0.7,0.16);for(let U=0;U<9;U++){let k=1700+U*330+Math.random()*160;E(k,k*1.01,0.002,0.4,0.028,"sine",U*0.035)}},grav(){E(46,118,0.5,0.35,0.4,"sine"),E(92,30,0.3,0.8,0.22,"sawtooth"),b("bandpass",200,2200,3,0.6,0.12,0.2)},nova(){b("lowpass",7000,120,0.6,0.003,1.8,0.7),E(210,24,0.003,1.9,0.7),[523,784,1046,1568].forEach((U,k)=>E(U,U*0.5,0.003,1.4,0.04,"sine",k*0.02))},chime(){[1046.5,1318.5,1568,2093,2637].forEach((U,k)=>{E(U,U,0.002,0.9-k*0.1,0.075,"sine",k*0.055),E(U*2.76,U*2.76,0.001,0.2,0.014,"sine",k*0.055)})},splash(){b("bandpass",700,2100,0.9,0.008,0.26,0.62),b("highpass",2400,5200,0.7,0.03,0.34,0.2)},rise(){E(55,330,2.6,0.3,0.2,"sawtooth"),b("bandpass",200,5200,1.4,2.7,0.2,0.22)}};return{toggle(){if(!t)m();if(s=!s,t.resume(),n.gain.cancelScheduledValues(t.currentTime),n.gain.setTargetAtTime(s?1.3:0.0001,t.currentTime,0.12),clearInterval(d),s)f=t.currentTime+0.06,d=setInterval(X,60);return s},hide(U){if(t)U||!s?t.suspend():t.resume()},level(U){x+=(U-x)*0.03},beat(){if(!s||!t)return 0;let U=t.currentTime,k=0;for(let L of v)if(L<=U)k=Math.max(k,Math.exp(-(U-L)*7));return k},play(U,k=0.05){if(!s||!t||!fe[U])return;let L=t.currentTime;if(L-(c[U]||-9)<k)return;c[U]=L;try{fe[U]()}catch(ie){}},_test(U,k,L,ie){m(U),x=k,s=!0;while(f<L)z(f),f+=P;if(ie)fe[ie]()}}}var xv="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",la=14,_v=`uniform int uN;uniform vec4 uS[${la}];uniform vec4 uC[${la}];uniform float uAsp;uniform float uRad;
  vec4 splats(vec2 u){vec4 o=vec4(0.);for(int i=0;i<${la};i++){if(i>=uN)break;vec2 d=(u-uS[i].xy)*vec2(uAsp,1.);o+=uC[i]*exp(-dot(d,d)/(uS[i].z*uS[i].z*uRad));}return o;}`;function yv({renderer:e,bgCam:t,asp:n}){let i={type:Nn,minFilter:Un,magFilter:Un,depthBuffer:!1},s=()=>new An(8,8,i),r=()=>{let ce=s(),q=s();return{get r(){return ce.texture},get w(){return q},get a(){return ce},swap(){let se=ce;ce=q,q=se},size(se,ge){ce.setSize(se,ge),q.setSize(se,ge)}}},a=r(),l=r(),o=r(),c=s(),d=s(),f=new De,h={value:n},x=new ns,v=new Ge(new Wt(2,2));v.frustumCulled=!1,x.add(v);let M=(ce,q)=>new Dt({depthTest:!1,depthWrite:!1,uniforms:{uPx:{value:f},uAsp:h,...q},vertexShader:xv,fragmentShader:"varying vec2 vUv;uniform vec2 uPx;"+ce}),m=Array.from({length:la},()=>new Zt),p=Array.from({length:la},()=>new Zt),b=Array.from({length:la},()=>new Zt),E=(ce,q)=>`float L=texture2D(${ce},vUv-vec2(uPx.x,0.)).${q},R=texture2D(${ce},vUv+vec2(uPx.x,0.)).${q},B=texture2D(${ce},vUv-vec2(0.,uPx.y)).${q},T=texture2D(${ce},vUv+vec2(0.,uPx.y)).${q};`,C=M("uniform sampler2D tV;void main(){float L=texture2D(tV,vUv-vec2(uPx.x,0.)).y,R=texture2D(tV,vUv+vec2(uPx.x,0.)).y,B=texture2D(tV,vUv-vec2(0.,uPx.y)).x,T=texture2D(tV,vUv+vec2(0.,uPx.y)).x;gl_FragColor=vec4(.5*(R-L-T+B),0.,0.,1.);}",{tV:{value:null}}),P=M(`uniform sampler2D tV;uniform sampler2D tC;uniform sampler2D tD;uniform float uDt;uniform vec3 uBu;uniform float uCu;uniform vec2 uUp;${_v}
    void main(){vec2 c=vUv-uDt*texture2D(tV,vUv).xy/vec2(uAsp,1.);vec2 v=texture2D(tV,c).xy;${E("tC","x")}float C=texture2D(tC,vUv).x;
      vec2 f=vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=uCu*C;f.y*=-1.;v+=f*uDt;vec4 d=texture2D(tD,vUv);v+=uUp*(d.a*uBu.x+dot(d.rgb,vec3(.33))*uBu.y)*uDt;
      v=clamp(v/(1.+uBu.z*uDt)+splats(vUv).xy,-7.,7.);gl_FragColor=vec4(v,0.,1.);}`,{tV:{value:null},tC:{value:null},tD:{value:null},uDt:{value:0},uBu:{value:null},uCu:{value:10},uUp:{value:new De(0,1)},uN:{value:0},uS:{value:m},uC:{value:p},uRad:{value:1}}),I=M("uniform sampler2D tV;void main(){float L=texture2D(tV,vUv-vec2(uPx.x,0.)).x,R=texture2D(tV,vUv+vec2(uPx.x,0.)).x,B=texture2D(tV,vUv-vec2(0.,uPx.y)).y,T=texture2D(tV,vUv+vec2(0.,uPx.y)).y;gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}",{tV:{value:null}}),g=M(`uniform sampler2D tP;uniform sampler2D tD;uniform float uM;void main(){${E("tP","x")}gl_FragColor=vec4(((L+R+B+T)*uM-texture2D(tD,vUv).x)*.25,0.,0.,1.);}`,{tP:{value:null},tD:{value:null},uM:{value:1}}),T=M(`uniform sampler2D tP;uniform sampler2D tV;void main(){${E("tP","x")}gl_FragColor=vec4(texture2D(tV,vUv).xy-vec2(R-L,T-B)*.9,0.,1.);}`,{tP:{value:null},tV:{value:null}}),D=M(`uniform sampler2D tV;uniform sampler2D tD;uniform float uDt;uniform vec2 uDs;${_v}
    void main(){vec4 d=texture2D(tD,vUv-uDt*texture2D(tV,vUv).xy/vec2(uAsp,1.));d.rgb/=1.+uDs.x*uDt;d.a=max(0.,d.a/(1.+uDs.y*uDt)-uDt*.1);gl_FragColor=min(d+splats(vUv),vec4(3.5));}`,{tV:{value:null},tD:{value:null},uDt:{value:0},uDs:{value:new De(1,2.7)},uN:{value:0},uS:{value:m},uC:{value:b},uRad:{value:1}});P.uniforms.uBu.value=new Zt(3.2,0,0.55);let G=new Ge(new Wt(2,2),new Dt({transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,vertexShader:xv,uniforms:{tD:{value:null},uPx:{value:new De},uO:{value:1},uH:{value:-1},uT:{value:0},uAs:h},fragmentShader:`varying vec2 vUv;uniform sampler2D tD;uniform vec2 uPx;uniform float uO;uniform float uH;uniform float uT;uniform float uAs;
    float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
    void main(){vec2 u=vUv;if(uH>=0.)u.y=2.*uH-u.y;if(u.y>1.||u.y<0.)discard;vec4 d=texture2D(tD,u);float s=d.r+d.g+d.b+d.a;if(s<.004)discard;
      vec3 w=vec3(.34);float l0=dot(d.rgb,w),l=dot(texture2D(tD,u-vec2(uPx.x,0.)).rgb,w),r=dot(texture2D(tD,u+vec2(uPx.x,0.)).rgb,w),b=dot(texture2D(tD,u-vec2(0.,uPx.y)).rgb,w),t=dot(texture2D(tD,u+vec2(0.,uPx.y)).rgb,w);
      vec3 n=normalize(vec3(l-r,b-t,.16));float lit=clamp(dot(n,normalize(vec3(-.4,.6,.7)))*1.15,.35,1.25);
      float h=d.a;if(h>.02){vec2 q=u*vec2(uAs,1.)*9.+n.xy*.8-vec2(0.,uT*2.6);float tb=vn(q+vn(q*1.7+uT)*1.3)*.62+vn(q*2.7-vec2(0.,uT*2.))*.38;h=min(h*(.34+1.32*tb*tb+.35*tb),2.5);}vec3 f=vec3(.5,.028,.002)*smoothstep(.02,.3,h)+vec3(.62,.17,.008)*smoothstep(.22,.85,h)+vec3(.3,.34,.05)*smoothstep(.85,2.,h)+vec3(.14,.3,.24)*smoothstep(2.1,3.4,h);float al=clamp(.82*smoothstep(.06,.8,h)+.3*min(1.,l0*1.2),0.,.88);
      vec3 m=d.rgb/(1.+.55*max(d.r,max(d.g,d.b)));gl_FragColor=vec4((m*m*.6+m*.22)*lit*uO+f*uO,al*uO);}`}));G.frustumCulled=!1,G.renderOrder=48,G.visible=!1;let B=[],V=0,z=!0,X=128,fe=400,U=!1;function k(ce,q=1){h.value=ce,X=Math.round(128*q),fe=Math.round(420*q);let se=(ge,xe)=>Math.max(xe,Math.round(ge*ce));a.size(se(X,40),X),o.size(se(X,40),X),c.setSize(se(X,40),X),d.setSize(se(X,40),X),l.size(se(fe,120),fe),G.material.uniforms.uPx.value.set(1.5/l.a.width,1.5/l.a.height),V=0}k(n);let L=(ce,q)=>{v.material=ce,e.setRenderTarget(q),e.render(x,t)};function ie(ce,q,se,ge,xe,Ue=0,Pe=0.035){if(!z)return;if(B.length>=la*2)B.shift();B.push([ce,q,se,ge,xe,Ue,Pe])}function me(ce,q,se,ge,xe=0,Ue=8,Pe=0.05){for(let Ve=0;Ve<Ue;Ve++){let Y=Ve/Ue*6.283+Math.random()*0.5;ie(ce+Math.cos(Y)*Pe*0.5/h.value,q+Math.sin(Y)*Pe*0.5,Math.cos(Y)*se,Math.sin(Y)*se,Array.isArray(ge[0])?ge[Ve%ge.length]:ge,xe,Pe)}}function Re(ce){if(!z){G.visible=!1;return}let q=Math.min(la,B.length);if(q)V=1;else V-=ce*0.22;if(V<=0){if(U){U=!1;let Ue=e.getClearAlpha();e.setClearAlpha(0),[a,l,o].forEach((Pe)=>{for(let Ve=0;Ve<2;Ve++)e.setRenderTarget(Pe.w),e.clear(),Pe.swap()}),e.setClearAlpha(Ue),e.setRenderTarget(null)}G.visible=!1;return}U=!0,ce=Math.min(0.033,Math.max(0.006,ce));for(let Ue=0;Ue<q;Ue++){let[Pe,Ve,Y,re,Ie,te,Z]=B.shift();m[Ue].set(Pe,Ve,Z,0),p[Ue].set(Y,re,0,0),b[Ue].set(Ie[0],Ie[1],Ie[2],te)}let se=e.getRenderTarget(),ge=e.autoClear;e.autoClear=!1,f.set(1/a.a.width,1/a.a.height),C.uniforms.tV.value=a.r,L(C,c);let xe=P.uniforms;xe.tV.value=a.r,xe.tC.value=c.texture,xe.tD.value=l.r,xe.uDt.value=ce,xe.uN.value=q,L(P,a.w),a.swap(),I.uniforms.tV.value=a.r,L(I,d),xe=g.uniforms,xe.tD.value=d.texture;for(let Ue=0;Ue<9;Ue++)xe.uM.value=Ue?1:0.8,xe.tP.value=o.r,L(g,o.w),o.swap();T.uniforms.tP.value=o.r,T.uniforms.tV.value=a.r,L(T,a.w),a.swap(),xe=D.uniforms,xe.tV.value=a.r,xe.tD.value=l.r,xe.uDt.value=ce,xe.uN.value=q,L(D,l.w),l.swap(),e.setRenderTarget(se),e.autoClear=ge,G.visible=!0,G.material.uniforms.uT.value=(G.material.uniforms.uT.value+ce)%500,G.material.uniforms.tD.value=l.r,G.material.uniforms.uO.value=Math.min(1,V*3)}return{add:ie,blast:me,step:Re,size:k,view:G,get vel(){return a.r},get dye(){return l.r},get active(){return z&&V>0},set on(ce){if(z=ce,!ce)V=0,G.visible=!1},get on(){return z},up(ce,q){P.uniforms.uUp.value.set(ce,q)},mood(ce,q,se){P.uniforms.uBu.value.set(ce,q,0.55),D.uniforms.uDs.value.x=se}}}var hl=12;function Mv({renderer:e,bgCam:t}){let n=()=>new An(8,8,{type:Nn,minFilter:Un,magFilter:Un,depthBuffer:!1}),i=n(),s=n(),r=0,a=!0,l=[],o=Array.from({length:hl},()=>new Zt),c=Array.from({length:hl},()=>new Zt),d={tS:{value:null},uPx:{value:new De},uB:{value:new Zt(0,0,1,1)},uD:{value:o},uE:{value:c},uN:{value:0},uM:{value:0.001},uCell:{value:4},uKeep:{value:0.994},uSd:{value:0}},f=new Dt({depthTest:!1,depthWrite:!1,uniforms:d,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tS;uniform vec2 uPx;uniform vec4 uB;uniform vec4 uD[${hl}];uniform vec4 uE[${hl}];uniform int uN;uniform float uM;uniform float uCell;uniform float uKeep;uniform float uSd;
    float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    void main(){vec2 P=uB.xy+vUv*uB.zw;vec4 s=texture2D(tS,vUv),l=texture2D(tS,vUv-vec2(uPx.x,0.)),r=texture2D(tS,vUv+vec2(uPx.x,0.)),d=texture2D(tS,vUv-vec2(0.,uPx.y)),t=texture2D(tS,vUv+vec2(0.,uPx.y));
      float ic=smoothstep(0.,.2,s.b);float v=(s.g+((l.r+r.r+d.r+t.r)*.25-s.r)*.92)*(.989-.3*ic);float h=(s.r+v)*(.9985-.15*ic);
      float go=step(.5,h2(floor(vUv/uPx)*.0173+uSd));float z=max(s.b,go*max(max(l.b,r.b),max(d.b,t.b))-.010-.05*h2(floor(P/(uCell*2.6))));z=max(0.,z-uM);                                        // ice runs outwards with a ragged edge, then melts back
      float q=mix(s.a,(l.a+r.a+d.a+t.a)*.25,.4)*uKeep;
      for(int i=0;i<${hl};i++){if(i>=uN)break;vec2 e=P-uD[i].xy;float g=exp(-dot(e,e)/(uD[i].z*uD[i].z));h-=uD[i].w*g;z=max(z,uE[i].x*step(.45,g));q=max(q,uE[i].y*g);z*=1.-uE[i].z*g;}
      vec2 ed=min(vUv,1.-vUv);h*=mix(.9,1.,smoothstep(0.,.06,min(ed.x,ed.y)));gl_FragColor=vec4(clamp(h,-6.,6.),clamp(v,-6.,6.),min(z,2.),min(q,2.));}`}),h=new ns,x=new Ge(new Wt(2,2),f);x.frustumCulled=!1,h.add(x);function v(b,E){let C=-E,P=-720*b,I=2*E,g=1250*b,T=4.4*b,D=Math.min(420,Math.round(I/T)),G=Math.round(g/T);i.setSize(D,G),s.setSize(D,G),d.uPx.value.set(1/D,1/G),d.uB.value.set(C,P,I,g),d.uCell.value=T,M()}function M(){let b=e.getRenderTarget(),E=e.getClearAlpha();e.setClearAlpha(0),[i,s].forEach((C)=>{e.setRenderTarget(C),e.clear()}),e.setClearAlpha(E),e.setRenderTarget(b)}function m(b,E,C,P,I=0,g=0,T=0){if(!a)return;if(l.length>40)l.shift();l.push([b,E,C,P,I,g,T])}function p(b){if(!a)return;r=Math.min(r+b,0.03333333333333333);let E=e.getRenderTarget(),C=e.autoClear;e.autoClear=!1;while(r>=0.008){r-=0.008333333333333333;let P=Math.min(hl,l.length);for(let g=0;g<P;g++){let[T,D,G,B,V,z,X]=l.shift();o[g].set(T,D,G,B),c[g].set(V,z,X,0)}d.uSd.value=Math.random()*7,d.uN.value=P,d.tS.value=i.texture,e.setRenderTarget(s),e.render(h,t);let I=i;i=s,s=I}e.setRenderTarget(E),e.autoClear=C}return{build:v,drop:m,step:p,clear:M,get tex(){return i.texture},box:d.uB.value,px:d.uPx.value,melt(b){d.uM.value=b},get on(){return a},set on(b){a=b}}}var ca=64,Ap=5,fl=20,fb=ca+Ap*fl;function Sv({scene:e,col:t,count:n=7}){let i=[],s=[],r=(M,m)=>{for(let p=0;p<m-1;p++){let b=(M+p)*2;s.push(b,b+1,b+2,b+1,b+3,b+2)}};r(0,ca);for(let M=0;M<Ap;M++)r(ca+M*fl,fl);for(let M=0;M<n;M++){let m=new rn,p=(I,g)=>{let T=new vt(new Float32Array(fb*2*g),g);return T.setUsage(Zi),m.setAttribute(I,T),T},b=p("position",3),E=p("nx",3),C=p("st",3);m.setIndex(s);let P=new Ge(m,new Dt({transparent:!0,depthWrite:!1,blending:zt,side:Ln,uniforms:{uO:{value:0},uP:{value:0},uW:{value:6},uC:{value:t}},vertexShader:"attribute vec3 nx;attribute vec3 st;uniform float uW;varying vec3 vS;void main(){vec4 a=modelViewMatrix*vec4(position,1.),b=modelViewMatrix*vec4(nx,1.);vec2 d=b.xy-a.xy;d/=max(length(d),1e-5);a.xy+=vec2(-d.y,d.x)*st.y*uW*st.z;vS=st;gl_Position=projectionMatrix*a;}",fragmentShader:"uniform float uO;uniform float uP;uniform vec3 uC;varying vec3 vS;void main(){if(vS.x>uP)discard;float e=abs(vS.y);float c=smoothstep(.22,.03,e);float g=pow(max(0.,1.-e),2.6);gl_FragColor=vec4((vec3(1.)*c*2.6+mix(uC,vec3(.8,.88,1.),.35)*g*.75)*uO*min(1.,.35+vS.z*.65),1.);}"}));P.frustumCulled=!1,P.renderOrder=32,P.visible=!1,e.add(P),i.push({m:P,p:b,q:E,s:C,t:9,d:0.5,n:0,a:new F,b:new F,hit:null,w:1})}let a=()=>new F,l=Array.from({length:ca+1},a),o=a(),c=a(),d=a();function f(M,m,p,b,E){E[0].copy(M),E[p].copy(m);for(let C=p;C>1;C>>=1)for(let P=0;P<p;P+=C){let I=E[P],g=E[P+C],T=E[P+(C>>1)],D=I.distanceTo(g)*b;T.addVectors(I,g).multiplyScalar(0.5),T.x+=(Math.random()-0.5)*D,T.y+=(Math.random()-0.5)*D*0.5,T.z+=(Math.random()-0.5)*D*0.6}}function h(M,m,p,b,E,C,P,I){let g=M.p.array,T=M.q.array,D=M.s.array;for(let G=0;G<p;G++){let B=b[G],V=b[G+1]||b[G],z=V===B?b[G-1]:B,X=G/(p-1),fe=P+(I-P)*X;for(let U=0;U<2;U++){let k=(m+G)*2+U,L=k*3;g[L]=B.x,g[L+1]=B.y,g[L+2]=B.z,T[L]=B.x+V.x-z.x,T[L+1]=B.y+V.y-z.y,T[L+2]=B.z+V.z-z.z,D[L]=E+(C-E)*X,D[L+1]=U?1:-1,D[L+2]=fe}}}let x=Array.from({length:17},a);function v(M){f(M.a,M.b,ca,0.3,l);let m=M.a.distanceTo(M.b);h(M,0,ca,l,0,1,M.w,M.w*0.6);for(let p=0;p<Ap;p++){let b=6+(Math.random()*44|0),E=m*(0.14+Math.random()*0.3);o.subVectors(l[b+2],l[b]).normalize(),c.set((Math.random()-0.5)*2.2,(Math.random()-0.6)*0.8,Math.random()-0.5).add(o).normalize().multiplyScalar(E),f(l[b],d.addVectors(l[b],c),16,0.34,x);let C=b/ca,P=x.slice(0,17);while(P.length<fl)P.push(x[16]);h(M,ca+p*fl,fl,P,C,Math.min(1,C+0.3),M.w*0.5,0.05)}M.p.needsUpdate=M.q.needsUpdate=M.s.needsUpdate=!0}return{strike(M,m,{w:p=1,width:b=7,d:E=0.5,hit:C=null,lead:P=0.07}={}){let I=i.find((g)=>g.t>=g.d)||i[0];I.a.copy(M),I.b.copy(m),I.t=0,I.d=E,I.n=0,I.hit=C,I.lead=P,I.w=p,I.m.material.uniforms.uW.value=b,v(I)},step(M){for(let m of i){if(m.t>=m.d){m.m.visible=!1;continue}m.t+=M,m.m.visible=!0;let p=m.m.material.uniforms,b=m.lead;if(m.t<b){p.uP.value=m.t/b,p.uO.value=0.45;continue}if(m.hit){let C=m.hit;m.hit=null,C()}if(p.uP.value=2,m.n+=M,m.n>0.055&&m.t<m.d*0.6)m.n=0,v(m);let E=(m.t-b)/(m.d-b);p.uO.value=Math.pow(1-Math.min(1,E),1.3)*(E<0.55?0.55+0.65*Math.random():0.5)*1.7}},list:i}}function bv({G:e,M:t,MAT:n,shell:i,front:s,k:r,PW:a,PH:l,D:o,BS:c,RAD:d,zS:f,rrShape:h,scrGeo:x,mkC:v,ctex:M,snowflake:m}){let p=7,b=()=>(p=p*16807%2147483647,p/2147483647);function E(ue,$e){let ot=Math.round(256*$e/ue),[Ee,Ce]=v(256,ot),[ft,R]=v(256,ot);Ce.fillStyle="#0c3b36",Ce.fillRect(0,0,256,ot),R.fillStyle="#000",R.fillRect(0,0,256,ot);for(let S=0;S<60;S++)Ce.fillStyle=`rgba(20,90,84,${0.05+b()*0.1})`,Ce.fillRect(b()*256,b()*ot,20+b()*90,10+b()*60);for(let S=0;S<74;S++){let j=Math.round(b()*32)*8,ve=Math.round(b()*ot/8)*8;Ce.beginPath(),R.beginPath(),Ce.moveTo(j,ve),R.moveTo(j,ve);for(let pe=0;pe<4;pe++){let qe=(2+Math.floor(b()*9))*8*(b()<0.5?-1:1),Ke=b();if(Ke<0.42)j+=qe;else if(Ke<0.84)ve+=qe;else j+=qe*0.5,ve+=Math.abs(qe)*0.5;Ce.lineTo(j,ve),R.lineTo(j,ve)}Ce.strokeStyle=`rgba(214,170,82,${0.45+b()*0.5})`,Ce.lineWidth=R.lineWidth=b()<0.2?3:1.6,Ce.stroke(),R.strokeStyle="#fff",R.stroke(),Ce.fillStyle="#e6c275",Ce.beginPath(),Ce.arc(j,ve,3.2,0,7),Ce.fill()}for(let S=0;S<46;S++){let j=b()*256,ve=b()*ot,pe=5+b()*8,qe=b()<0.5;Ce.fillStyle="#cfd3da",Ce.fillRect(j,ve,qe?pe*1.9:pe,qe?pe:pe*1.9),Ce.fillStyle="#2a2d33",Ce.fillRect(j+(qe?pe*0.45:0),ve+(qe?0:pe*0.45),qe?pe:pe,qe?pe:pe)}return Ce.strokeStyle="#caa14a",Ce.lineWidth=5,Ce.strokeRect(3,3,250,ot-6),[M(Ee),M(ft,!1)]}let C=(ue,$e)=>t(new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{t:{value:ue},uT:{value:0},uO:{value:0},uK:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D t;uniform float uT;uniform float uO;uniform float uK;varying vec2 vUv;void main(){float m=texture2D(t,vUv).r;float a=pow(fract(vUv.y*${$e}+vUv.x*1.3-uT*.55),7.)+pow(fract(vUv.y*-1.4+vUv.x*2.1-uT*.38+.4),9.);gl_FragColor=vec4(mix(vec3(.15,.9,1.),vec3(1.,.95,.8),a*.4)*m*(.22+a*2.6)*uO*uK,1.);}`})),P=[],I=[],g=new Yn;i.add(g),g.visible=!1;let T=(ue)=>t(new zn(ue)),D=(ue,$e,he,ot,Ee,Ce)=>{let ft=new Yn;ft.position.set(he*r,ot*r,f),g.add(ft);let R={name:ue,say:$e,g:ft,lift:Ee,delay:Ce,hop:0,hv:0,hit:[]};return P.push(R),R},G=(ue,$e,he,ot,Ee,Ce=0,ft=2)=>{let R=new Ge(e(new co($e*r,he*r,ot*r,3,Math.min(ft,ot*0.45)*r)),Ee);return R.position.z=Ce*r,ue.g.add(R),ue.hit.push(R),R},B=(ue,$e,he,ot,Ee,Ce=256,ft=0,R=0)=>{let[S,j]=v(Ce,Math.round(Ce*he/$e));Ee(j,S.width,S.height);let ve=new Ge(e(new Wt($e*r,he*r)),t(new zn({map:t(M(S)),transparent:!0,roughness:0.5,metalness:0.1,depthWrite:!1})));return ve.position.set(ft*r,R*r,ot*r),ve.renderOrder=1,ue.g.add(ve),ve},V=T({color:1316379,roughness:0.42,metalness:0.35}),z=T({color:658191,roughness:0.25,metalness:0.5}),X=T({color:11120571,roughness:0.24,metalness:1}),fe=T({color:14199118,roughness:0.3,metalness:1}),[U,k]=v(256,530);k.fillStyle="#15171d",k.fillRect(0,0,256,530);for(let ue=0;ue<530;ue+=2)k.fillStyle=`rgba(255,255,255,${0.012+b()*0.02})`,k.fillRect(0,ue,256,1);k.strokeStyle="rgba(160,170,190,.35)",k.lineWidth=3,[[14,60,108,118],[134,30,108,104],[14,190,108,266],[134,146,108,294],[14,468,108,50],[134,468,108,50]].forEach(([ue,$e,he,ot])=>{k.beginPath(),k.roundRect(ue,$e,he,ot,12),k.stroke()}),[[16,40],[240,18],[16,180],[128,180],[240,142],[16,462],[128,462],[240,462]].forEach(([ue,$e])=>{k.fillStyle="#8d94a3",k.beginPath(),k.arc(ue,$e,5,0,7),k.fill(),k.fillStyle="#1c1e24",k.fillRect(ue-3,$e-0.8,6,1.6)});let L=new Ge(x,t(new zn({map:t(M(U)),roughness:0.55,metalness:0.6})));L.position.z=f+0.05*r,g.add(L);let ie=D("Battery","That's the battery!",-38,-22,20,0.06);G(ie,68,176,4.2,V,2.2,1.6),B(ie,60,150,4.5,(ue,$e,he)=>{ue.fillStyle="#1b1e26",ue.fillRect(0,0,$e,he),ue.strokeStyle="#5d6679",ue.lineWidth=3,ue.strokeRect(8,8,$e-16,he-16),m(ue,$e/2,he*0.26,46,"#dfe8ff",8),ue.fillStyle="#e8edff",ue.font="800 44px Inter, Arial, sans-serif",ue.textAlign="center",ue.fillText("ICE",$e/2,he*0.47),ue.font="600 20px Inter, Arial, sans-serif",ue.fillStyle="#98a3bd",ue.fillText("BATTERY",$e/2,he*0.53),ue.font="800 60px Inter, Arial, sans-serif",ue.fillText("+",$e*0.26,he*0.92),ue.fillText("−",$e*0.74,he*0.92)});let me=[0,1,2,3,4].map((ue)=>{let $e=new Ge(e(new Wt(38*r,8*r)),t(new Qt({color:3797152,transparent:!0,opacity:0.1,blending:zt,depthWrite:!1})));return $e.position.set(0,(-46+ue*11)*r,4.8*r),$e.renderOrder=2,ie.g.add($e),$e});ie.hit.push(...me);let[Re,ce]=E(68,188),q=D("Circuit board","Signals running! That's the board.",38,-16,40,0.14);t(Re),t(ce),G(q,68,188,1.5,T({color:731944,roughness:0.5,metalness:0.3}),0.8,0.6);let se=(ue,$e,he,ot,Ee,Ce)=>{let ft=new Ge(e(new Wt($e*r,he*r)),T({map:ot,roughness:0.4,metalness:0.45}));ft.position.z=1.62*r,ue.g.add(ft),ue.hit.push(ft);let R=new Ge(ft.geometry,C(Ee,Ce));R.position.z=1.8*r,R.renderOrder=2,ue.g.add(R),I.push(R.material)};se(q,68,188,Re,ce,"3.");let ge=G(q,32,32,2.6,z,2.8,1);ge.position.y=34*r,B(q,28,28,4.25,(ue,$e,he)=>{let ot=ue.createLinearGradient(0,0,$e,he);ot.addColorStop(0,"#2a2f3c"),ot.addColorStop(1,"#10131b"),ue.fillStyle=ot,ue.fillRect(0,0,$e,he),m(ue,$e/2,he*0.42,62,"#bfefff",10),ue.fillStyle="#dff6ff",ue.font="800 46px Inter, Arial, sans-serif",ue.textAlign="center",ue.fillText("ICE",$e/2,he*0.9)},256,0,34),[[-16,-8,22,26],[16,-10,24,22],[-14,-46,26,30],[18,-48,18,34],[0,74,46,16]].forEach(([ue,$e,he,ot])=>{let Ee=G(q,he,ot,1.9,b()<0.35?X:z,2.5,0.8);Ee.position.x=ue*r,Ee.position.y=$e*r});let xe=new Ge(e(new Wt(74*r,74*r)),t(new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uO:{value:0},uT:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uO;uniform float uT;varying vec2 vUv;void main(){vec2 p=abs(vUv-.5)*2.;float d=max(p.x,p.y);float r=fract(uT*.7);float a=exp(-pow((d-.42)/.035,2.))*.9+exp(-pow((d-.42-r*.55)/.04,2.))*(1.-r)*.8+exp(-max(d-.42,0.)*7.)*.22*step(.42,d);gl_FragColor=vec4(vec3(.25,.85,1.)*a*uO,1.);}"})));xe.position.set(0,34*r,2.1*r),xe.renderOrder=3,q.g.add(xe);let[Ue,Pe]=E(68,78),Ve=D("Radio board","Ooh, more chips!",-38,112,34,0.1);t(Ue),t(Pe),G(Ve,68,78,1.5,T({color:731944,roughness:0.5,metalness:0.3}),0.8,0.6),se(Ve,68,78,Ue,Pe,"2."),[[-14,14,28,26],[18,16,18,20],[6,-20,42,18]].forEach(([ue,$e,he,ot],Ee)=>{let Ce=G(Ve,he,ot,2,Ee===2?X:z,2.5,0.8);Ce.position.x=ue*r,Ce.position.y=$e*r});let Y=D("Cameras","Say cheese! Those are the cameras.",38,131,54,0.2);G(Y,62,62,3,V,1.4,1.4),[[13,13],[-14,13],[13,-14]].forEach(([ue,$e])=>{let he=new Ge(e(new $i(11*r,12*r,8*r,40)),X);he.rotation.x=Math.PI/2,he.position.set(ue*r,$e*r,6*r),Y.g.add(he),Y.hit.push(he);let ot=new Ge(e(new is(8.6*r,36)),n.lensGlass);ot.position.set(ue*r,$e*r,10.1*r),Y.g.add(ot)});let re=D("Vibration motor","Bzzz! That one shakes the phone.",-38,-140,28,0.02);G(re,64,34,4.8,X,2.5,1.6),B(re,34,14,5,(ue,$e,he)=>{ue.fillStyle="#7d8594",ue.font="700 90px Inter, Arial, sans-serif",ue.textAlign="center",ue.fillText("BZZZ",$e/2,he*0.78)});let Ie=D("Speaker","La la la! That's the speaker.",38,-140,30,0.04);G(Ie,64,34,4.4,V,2.3,1.6),B(Ie,50,22,4.6,(ue,$e,he)=>{for(let ot=0;ot<5;ot++)for(let Ee=0;Ee<13;Ee++)ue.fillStyle="#04050a",ue.beginPath(),ue.arc(12+Ee*19,12+ot*21,6,0,7),ue.fill(),ue.strokeStyle="#5b6374",ue.lineWidth=1.5,ue.stroke()});let[te,Z]=v(64,128);Z.fillStyle="#b5651d",Z.fillRect(0,0,64,128);for(let ue=5;ue<64;ue+=7)Z.fillStyle="#f0c27a",Z.fillRect(ue,0,3,128);let w=T({map:t(M(te)),roughness:0.4,metalness:0.4,side:Ln,emissive:3807748}),oe=e(new Wt(13*r,1));oe.translate(0,0.5,0);let _e=[[8,62],[-20,-114]].map(([ue,$e])=>{let he=new Ge(oe,w);return he.rotation.x=Math.PI/2,he.position.set(ue*r,$e*r,f),g.add(he),he}),de=new Ge(e(new eo(24*r,54*r,96,1)),t(new Dt({side:Ln,transparent:!0,uniforms:{uT:{value:0},uO:{value:0},uK:{value:r}},vertexShader:"varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uT;uniform float uO;uniform float uK;varying vec2 vP;void main(){float r=length(vP)/uK,a=atan(vP.y,vP.x);float w=abs(sin(r*1.75));float s=pow(abs(cos(a-.7)),14.)+.6*pow(abs(cos(a+.9)),20.);vec3 c=vec3(.62,.27,.12)*(.25+.55*w)+vec3(1.,.74,.5)*s*w*.9;float p=exp(-pow((r-24.-30.*fract(uT*.8))/2.2,2.));c+=vec3(.3,.9,1.)*p*.9;gl_FragColor=vec4(c,uO*smoothstep(.0,.25,w));}"})));i.add(de),de.position.y=-6*r,de.visible=!1;let Se=e(new Ws(h(a-5*r,l-5*r,d-2*r),{depth:0.8*r,bevelEnabled:!0,bevelThickness:0.5*r,bevelSize:0.5*r,bevelSegments:2,curveSegments:12})),Xe=new Ge(Se,n.backGlass);i.add(Xe),Xe.visible=!1;let Fe=new Ge(e(new Ws(h(a-2*c,l-2*c,d-c),{depth:1.5*r,bevelEnabled:!1,curveSegments:14})),T({color:658192,roughness:0.22,metalness:0.5}));Fe.position.z=f-1.55*r,s.add(Fe),Fe.visible=!1;let ut=(ue)=>{ue=Math.min(1,Math.max(0,ue));let $e=1.25;return 1+($e+1)*(ue-1)**3+$e*(ue-1)**2},W=0;function kt(ue,$e,he){let ot=ue>0.004;g.visible=de.visible=Xe.visible=Fe.visible=ot;let Ee=ot?ut(ue*1.25-0.25)*132*r*Math.min(1,ue*6):0;if(s.position.z=Math.max(0,Ee),!ot)return s.position.z;return W=Math.max(0,W-he*0.7),P.forEach((Ce)=>{let ft=Math.max(0,ut(ue*1.3-Ce.delay));Ce.hv+=(-90*Ce.hop-9*Ce.hv)*he,Ce.hop+=Ce.hv*he,Ce.g.position.z=f+(0.3+Ce.lift*ft+Ce.hop)*r,Ce.g.rotation.z=Ce.hop*0.004}),me.forEach((Ce,ft)=>{Ce.material.opacity=ue*(0.12+0.75*Math.max(0,Math.min(1,$e*1.1%1.7*4-ft))*(1+W))}),I.forEach((Ce)=>{Ce.uniforms.uT.value=$e,Ce.uniforms.uO.value=ue,Ce.uniforms.uK.value=1+W*2}),xe.material.uniforms.uO.value=ue,xe.material.uniforms.uT.value=$e,de.position.z=-o/2-27*r*ut(ue*1.2-0.05),de.material.uniforms.uT.value=$e,de.material.uniforms.uO.value=Math.min(1,ue*3),Xe.position.z=-o/2-1.2*r-56*r*ut(ue*1.15),_e.forEach((Ce,ft)=>{let R=f+(ft?28:40)*r*ue;Ce.position.z=R,Ce.scale.y=Math.max(0.01,s.position.z+f-R)}),s.position.z}return{update:kt,list:P,root:g,tap(ue){ue.hv+=150,W=1},get lift(){return s.position.z}}}var db=[new ct(0.5,0.8,1.05),new ct(0.85,0.9,1.2),new ct(0.95,0.3,0.05),new ct(1.1,0.55,1.15),new ct(1.05,0.66,0.2)],pb=[[12576511,4165584,0.9,0.1,0.12],[16777215,8952319,1,0,0.4],[2756358,16730640,1.5,0,0.9],[1706032,9055487,1,0,0.5],[16758579,5910528,0.8,1,0.2]],uo=Math.PI*2,ua=(e,t,n)=>e<t?t:e>n?n:e,ke=Math.random,dl=(e)=>e.map((t)=>new ct(t)),Ep=[{id:"ice",name:"Ice",say:"Ice! Hold, then let go.",pal:["cyan","white","violet"],c:dl(["#5ab8ff","#a8ecff","#ffffff"]),mix:0,dye:[0.2,0.42,0.62],heat:0,air:[3.2,-0.35,1.25],svg:'<path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M12 6l-2.500-2M12 6l2.500-2M12 18l-2.500 2M12 18l2.500 2M6.800 9L3.700 9.400M6.800 9L5.600 6M17.200 15l3.100-.4M17.200 15l1.200 3M17.200 9l3.100.4M17.200 9l1.200-3M6.800 15l-3.100-.4M6.800 15l-1.200 3"/>'},{id:"storm",name:"Lightning",say:"Lightning! Tap anywhere.",pal:["plasma","white","cyan"],c:dl(["#4338e8","#8fc8ff","#b9a6ff"]),mix:0.62,dye:[0.3,0.26,0.75],heat:0,air:[3.2,0.1,1.9],svg:'<path d="M13 2L4.500 13.500H11L10 22l8.500-11.500H12L13 2z" fill="currentColor" stroke-linejoin="round"/>'},{id:"fire",name:"Fire",say:"Fire! Swipe the flames.",pal:["fire","gold","ember"],c:dl(["#d3240a","#ff7a1c","#ffb347"]),mix:0.74,dye:[0.1,0.035,0.012],heat:0.62,air:[3.7,0.35,1.7],svg:'<path d="M12 2.500c.6 3.300 5.800 5.700 5.800 11.200A5.800 5.800 0 0 1 12 21.500a5.800 5.800 0 0 1-5.800-7.800c.5 1.300 1.400 2 2.300 2.200C7.700 11.500 10.800 8.500 12 2.500z" fill="currentColor"/>'},{id:"void",name:"Black hole",say:"Black hole! Hold and drag.",pal:["violet","mag","white"],c:dl(["#7a1cff","#ff58c8","#4a34ff"]),mix:0.66,dye:[0.36,0.1,0.55],heat:0,air:[3.2,0,1.1],svg:'<circle cx="12" cy="12" r="4.200" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="3.400" transform="rotate(-18 12 12)"/>'},{id:"gold",name:"Gold",say:"Gold! Touch my phone.",pal:["gold","amber","white"],c:dl(["#c77a08","#ffd672","#ff8a2a"]),mix:0.7,dye:[0.36,0.2,0.035],heat:0,air:[3.2,-0.55,1.2],svg:'<circle cx="12" cy="12" r="9.200"/><path d="M12 7v10M7.700 9.500l8.600 5M16.300 9.500l-8.600 5"/>'}];function wv(e){let{scene:t,camera:n,root:i,spawn:s,burst:r,PAL:a,real:l,fluid:o,water:c,bolts:d,play:f,buzz:h,kick:x,shockAt:v,waveAt:M,flashAt:m,sweepNow:p,slowmo:b,bear:E,floorU:C,fu:P,bgU:I,coinBurst:g,expo:T,gsap:D,view:G,still:B}=e,V=new F,z=new F,X=new F,fe=new F,U=new De(0.5,0.5),k=new Zn,L={cur:0,mix:0,hot:0,burn:0,zap:0,glitch:0,frost:0,bh:{v:0,x:0.5,y:0.5,r:0.05},bhW:new F,flash:0,glare:0,midas:{r:0,k:0,c:new F},ult:0,busy:!1,demo:!1,cols:dl(["#000","#000","#000"])},ie=new Set,me=P.uSW.value,Re=0,ce=null,q=[],se=null,ge=null,xe=0,Ue=0.5,Pe=0.5,Ve=0,Y=()=>Ep[L.cur],re=()=>e.W/e.H,Ie=(ne,Le)=>(fe.copy(ne).project(n),Le.set(fe.x*0.5+0.5,fe.y*0.5+0.5)),te=(ne,Le)=>fe.set(ne*2-1,Le*2-1,0.5).unproject(n).sub(n.position).normalize(),Z=(ne,Le,Te,tt=0)=>(te(ne,Le),Te.copy(n.position).addScaledVector(fe,(tt-n.position.z)/fe.z)),w=(ne,Le,Te)=>{if(te(ne,Le),fe.y>-0.02)return null;let tt=(e.FY-n.position.y)/fe.y;return Te.copy(n.position).addScaledVector(fe,tt),Te.z>-760*e.k&&Te.z<560*e.k?Te:null},oe=(ne)=>Math.abs(ne.x)<e.PW*0.5+70*e.k&&Math.abs(ne.y-(i.position.y-e.py))<e.PH*0.5+60*e.k,_e=(ne,Le)=>Le.set(ne.x,e.FY,ua(ne.z,-120*e.k,260*e.k));function de(ne,Le,Te=1,tt=1.1,at=1.1){let yt=me[Re++%3];yt.set(ne,Le,0,Te),D.killTweensOf(yt),D.to(yt,{z:at,duration:tt,ease:"power2.out"}),D.to(yt,{w:0,duration:tt,ease:"power1.in"})}function Se(ne,Le,Te){I.uFl.value.set(ne,Le,Te),L.flash=Math.max(L.flash,Te)}function Xe(ne,Le=22,Te=["cyan","white"],tt=1){for(let at=0;at<Le;at++){let yt=ke()*uo,Be=(50+ke()*120)*e.k;s(ne.x+Math.cos(yt)*8,e.FY+3,ne.z+Math.sin(yt)*8,Math.cos(yt)*Be,(190+ke()*300)*tt*e.k,Math.sin(yt)*Be,0.55+ke()*0.5,(1.6+ke()*2.4)*e.k,a[Te[ke()*Te.length|0]],0.6,900*e.k,1.5)}}let Fe=(ne=1,Le=0)=>{let Te=Y().dye,tt=ne*(0.8+ke()*0.4);return Le?[Te[2]*tt,Te[1]*tt*0.8,Te[0]*tt]:[Te[0]*tt,Te[1]*tt,Te[2]*tt]};function ut(ne,Le=1,Te=null){let tt=e.H*0.62+60;z.set(ne.x+(ke()-0.5)*260*e.k,tt,-260*e.k+ke()*120);let at=ne.clone();d.strike(z,at,{w:Le,width:9*e.k,d:0.45+0.25*Le,hit:()=>{if(Ie(at,U),Se(U.x,0.85,1.1*Le),r(at,Math.round(46*Le),{speed:420,life:[0.35,1],size:[1.8,4.6],pal:Y().pal,grav:420}),de(U.x,U.y,0.55*Le,0.8,0.7),Te)Te();f("thunder",0.12),h(16)}})}function W(ne=3.2){L.burn=Math.max(L.burn,ne)}function kt(ne=1.4){L.zap=Math.max(L.zap,ne),L.glitch=1}function ue(ne=1){L.frost=Math.max(L.frost,ne)}function $e(ne,Le=!1){if(Le)e.spin();e.phoneLocal(ne,L.midas.c),D.killTweensOf(L.midas),L.midas.k=1,D.fromTo(L.midas,{r:0},{r:560*e.k,duration:1.5,ease:"power1.in"}),D.to(L.midas,{k:0,duration:1.6,delay:6.5,ease:"power1.inOut",onComplete:()=>L.midas.r=0})}function he(ne,Le,Te){if(B)return;let tt=ne*innerWidth,at=(1-Le)*innerHeight+e.vrTop;e.letters().forEach((yt)=>{let Be=yt.getBoundingClientRect();if(!Be.width||Be.bottom<0||Be.top>innerHeight)return;let y=Be.left+Be.width/2-tt,O=Be.top+Be.height/2-at,Q=Math.hypot(y,O)+40,K=Te*9000/(Q+60),J=y/Q*K,We=O/Q*K-10*Te,ye=(ke()-0.5)*90*Te*Math.min(1,160/Q);if(yt.animate)yt.animate([{translate:"0 0",rotate:"0deg"},{translate:`${J}px ${We}px`,rotate:`${ye}deg`,offset:0.16,easing:"cubic-bezier(.3,0,.3,1)"},{translate:`${-J*0.16}px ${-We*0.16}px`,rotate:`${-ye*0.2}deg`,offset:0.62,easing:"ease-in-out"},{translate:"0 0",rotate:"0deg"}],{duration:1150+ke()*350,easing:"cubic-bezier(.1,.8,.3,1)"})})}let ot=null;function Ee(ne,Le,Te){if(B)return;if(ne<=0){if(ot)ot.forEach((Be)=>{Be.el.style.translate=Be.el.style.rotate=Be.el.style.scale=""}),ot=null;return}if(!ot)ot=e.letters().map((Be)=>{let y=Be.getBoundingClientRect();return{el:Be,x:y.left+y.width/2,y:y.top+y.height/2,w:y.width}}).filter((Be)=>Be.w&&Be.y>-40&&Be.y<innerHeight+40);let tt=Le*innerWidth,at=(1-Te)*innerHeight+e.vrTop,yt=innerHeight*0.75;ot.forEach((Be)=>{let y=tt-Be.x,O=at-Be.y,Q=Math.hypot(y,O),K=ua((ne*1.45-Q/yt)*1.5,0,1),J=K*K*(3-2*K),We=J*2.2,ye=Math.cos(We),He=Math.sin(We),Ye=y*J,_t=O*J,Mt=1-J;Be.el.style.translate=`${(Ye+-O*He*Mt*0.5).toFixed(1)}px ${(_t+y*He*Mt*0.5).toFixed(1)}px`,Be.el.style.rotate=`${(J*220).toFixed(1)}deg`,Be.el.style.scale=Math.max(0.02,1-J*0.98).toFixed(3)})}let Ce=null,ft=null,R=null,S=[],j=null,ve=null,pe=30,qe=Array.from({length:pe},(ne,Le)=>({a:Le/pe*uo,r:0.7+ke()*0.9,h:(ke()-0.5)*0.9,s:0.5+ke(),w:1.6+ke()*1.8,q:ke()*6}));function Ke({add:ne,G:Le,M:Te,scrGeo:tt,front:at,zS:yt,glowTex:Be}){let{k:y}=e;ft={uT:{value:0},uAmp:{value:0.2}};let O=Te(new zn({color:16758579,metalness:1,roughness:0.1,envMapIntensity:1.5,emissive:4858368,emissiveIntensity:0.35}));O.onBeforeCompile=(Ye)=>{Object.assign(Ye.uniforms,ft),Ye.vertexShader=Ye.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;uniform float uAmp;float bw(vec3 p){return sin(p.x*2.6+uT*3.1)*sin(p.y*2.3-uT*2.4)*sin(p.z*2.9+uT*2.)+.45*sin(p.x*5.3-uT*4.)*sin(p.y*4.7+uT*3.3+p.z*3.);}
vec3 bd(vec3 p){return p*(1.+uAmp*bw(p));}`).replace("#include <beginnormal_vertex>","vec3 bt=normalize(cross(normal,vec3(.12,.99,.07)));vec3 bb=cross(normal,bt);vec3 b0=bd(position);vec3 objectNormal=normalize(cross(bd(normalize(position+bt*.02))-b0,bd(normalize(position+bb*.02))-b0));if(dot(objectNormal,normal)<0.)objectNormal=-objectNormal;").replace("#include <begin_vertex>","vec3 transformed=bd(position);")},Ce=ne(t,new Ge(Le(new to(1,72,48)),O)),Ce.visible=!1,R=ne(t,new Hs(Le(new Er(1,0)),l.iceMat(Te),pe)),R.instanceMatrix.setUsage(Zi),R.frustumCulled=!1,R.renderOrder=46,R.visible=!1;let Q=Le(new Er(1,1)),K=Q.attributes.position;for(let Ye=0;Ye<K.count;Ye++){let _t=K.getX(Ye),Mt=K.getY(Ye),Vt=K.getZ(Ye),St=0.8+0.34*Math.abs(Math.sin(_t*5.1+Mt*3.7)*Math.cos(Vt*4.3-_t*2.9));K.setXYZ(Ye,_t*St,Mt*St,Vt*St)}Q.computeVertexNormals(),S=[0,1,2,3].map(()=>{let Ye=ne(t,new Ge(Le(new Wt(70*y,70*y)),Te(new Qt({map:Be,transparent:!0,blending:zt,depthWrite:!1,depthTest:!1}))));Ye.visible=!1,Ye.renderOrder=44;let _t=ne(t,new Ge(Le(new Er(9*y,2)),Te(new zn({color:16777215,roughness:0.85}))));_t.visible=!1;let Mt=ne(t,new Ge(Q,Te(new zn({color:16777215,roughness:0.4,flatShading:!0}))));return Mt.visible=!1,Mt.renderOrder=45,{m:Ye,s:_t,r:Mt,rk:0,on:!1,t:0,d:1,a:new F,b:new F,arc:0,hit:null,p:new F,pal:null,sc:1}});let J=460,We=new Float32Array(J*3),ye=new Float32Array(J*4);for(let Ye=0;Ye<J*4;Ye++)ye[Ye]=ke();let He=Le(new rn);He.setAttribute("position",new vt(We,3)),He.setAttribute("s",new vt(ye,4)),j=ne(t,new Li(He,Te(new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uT:{value:0},uM:{value:0},uO:{value:0},uD:{value:1},uBx:{value:new F},uK:{value:y},uSl:{value:0},uA:{value:new ct},uB:{value:new ct}},vertexShader:`attribute vec4 s;uniform float uT;uniform int uM;uniform float uO;uniform float uD;uniform vec3 uBx;uniform float uK;uniform float uSl;uniform vec3 uA;uniform vec3 uB;varying float vA;varying vec3 vC;varying float vR;varying float vS;
      void main(){float H=uBx.y-uBx.z;vec3 p=vec3((s.x-.5)*2.*uBx.x,0.,mix(-420.,520.,s.z)*uK);float z=2.;vR=0.;vC=mix(uA,uB,s.w);vA=1.;float b=s.y*H;
        if(uM==0){p.y=mod(b-uT*(26.+46.*s.w)*uK,H);p.x+=sin(uT*(.5+s.x)+s.y*30.)*22.*uK;z=2.2+5.*s.w*s.w*s.w;vA=.5+.4*s.w;vC=vec3(.8,.93,1.);}
        else if(uM==1){p.y=mod(b-uT*(1250.+500.*s.w)*uK,H);p.x-=p.y*.06;z=34.;vR=1.;vA=.3*step(s.w,.86);vC=vec3(.62,.74,1.);}
        else if(uM==2){p.y=mod(b+uT*(46.+120.*s.w)*uK,H);p.x+=sin(uT*(1.3+s.x*2.)+s.y*40.)*(14.+20.*p.y/H)*uK;z=1.8+3.4*s.w*s.w;vA=(1.-p.y/H)*(.55+.45*sin(uT*(5.+9.*s.x)+s.w*50.));}
        else if(uM==3){float r=mix(.15,1.05,fract(s.y-uT*.035*(.5+s.w)))*uBx.x*1.5,a=s.x*6.283+uT*.1+900.*uK/(r+60.*uK);p=vec3(cos(a)*r,H*.55+sin(a)*r*.95,mix(-300.,200.,s.z)*uK);z=1.6+3.*s.w*s.w;vA=.75*smoothstep(.12,.4,r/uBx.x);}
        else{p.y=mod(b-uT*(16.+30.*s.w)*uK,H);p.x+=sin(uT*.6+s.y*30.)*16.*uK;z=1.8+4.4*s.w*s.w;vA=.25+1.1*pow(.5+.5*sin(uT*(2.+3.*s.x)+s.w*60.),8.);}
        vS=uSl-.06;if(uM!=3)p.x+=(p.y-H*.45)*uSl;p.y+=uBx.z;vA*=uO*smoothstep(0.,.06,(p.y-uBx.z)/H)*smoothstep(1.,.9,(p.y-uBx.z)/H);vec4 m=viewMatrix*modelMatrix*vec4(p,1.);gl_PointSize=min(z*uK*uD*(1000./-m.z),90.);gl_Position=projectionMatrix*m;}`,fragmentShader:"varying float vA;varying vec3 vC;varying float vR;varying float vS;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float g=max(0.,1.-r);g=vR>.5?smoothstep(.045,.0,abs(p.x+p.y*vS))*smoothstep(.5,.1,abs(p.y)):g*g*1.3+smoothstep(.5,0.,r)*.7;gl_FragColor=vec4(vC*g*vA*1.35,1.);}"})))),j.frustumCulled=!1,j.renderOrder=41,ve=new Ge(tt,Te(new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uT:{value:0},uG:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uT;uniform float uG;varying vec2 vUv;float h(float n){return fract(sin(n*127.1)*43758.5453);}void main(){float t=floor(uT*22.),b=floor(vUv.y*34.+h(t)*20.),s=step(1.-uG*.42,h(b+t*3.7));float x=vUv.x+h(b*7.+t)*.6;vec3 c=vec3(step(.5,fract(x*3.1)),step(.55,fract(x*4.3+.3)),step(.45,fract(x*3.7+.6)))*s*(.25+.75*h(b+t));c+=vec3(.55,.75,1.)*(.5+.5*sin(vUv.y*520.))*.10*uG+vec3(.8,.9,1.)*step(.985,h(floor(vUv.x*90.)+floor(vUv.y*180.)*113.+t))*uG;gl_FragColor=vec4(c*uG*.8,1.);}"}))),ve.position.z=yt+1.95*y,ve.renderOrder=16,ve.visible=!1,at.add(ve)}function be(ne,Le,{d:Te=0.6,arc:tt=90,pal:at=Y().pal,sc:yt=1,solid:Be=!1,rk:y=0,hit:O=null}={}){let Q=S.find((J)=>!J.on);if(!Q)return;if(Q.on=!0,Q.t=0,Q.d=Te,Q.a.copy(ne),Q.b.copy(Le),Q.arc=tt*e.k,Q.pal=at,Q.sc=yt,Q.hit=O,Q.solid=Be,Q.rk=y,y){let J=Q.r.material,We=pb[L.cur];J.color.setHex(We[0]),J.emissive.setHex(We[1]),J.emissiveIntensity=We[2],J.metalness=We[3],J.roughness=We[4],Q.r.scale.setScalar(y*e.k)}Q.m.material.opacity=y?0.34:1;let K=a[at[0]];Q.m.material.color.setRGB(K[0]*1.8,K[1]*1.8,K[2]*1.8),Q.p.copy(ne)}let Ae=-99,it=()=>performance.now()/1000,At=()=>it()-Ae<9;function H(ne,Le,Te=1){for(let tt=0;tt<4;tt++)D.delayedCall(tt*0.1,()=>o.blast(ne+(ke()-0.5)*0.14,Le+tt*0.012,0.5*Te,[0.12,0.14,0.165],0,6,0.055));f("freeze"),f("splash")}function we(ne,Le=!0){if(Ae=-99,l.shatter(ne,60,{w:150*e.k,h:16*e.k,speed:460,size:[5,22],up:460,lite:e.lite}),c.drop(ne.x,ne.z,130*e.k,5,0,1.2,1),f("crack"),f("tinkle"),Le)e.say("Smashed the ice!")}function Oe(ne,Le,Te){Ie(ne,U);let{x:tt,y:at}=U,yt=L.cur;if(x(1,Le*260),x(0,Te*170),x(4,-0.9),yt===0&&L.burn>0.2)L.burn=0,H(tt,at),e.say("Fire out!");if(yt===2&&L.frost>0.08)L.frost=0,H(tt,at,0.8);if(yt===0)l.crack(Le*0.5+0.5,Te*0.5+0.5),l.shatter(ne,18,{w:14*e.k,h:14*e.k,speed:340,size:[3,9],up:90,out:1,lite:e.lite}),ue(0.42),o.blast(tt,at,0.8,[0.16,0.3,0.42],0,7,0.03),f("crack");if(yt===1)ut(ne,0.8,()=>{kt(1.3),x(3,160)});if(yt===2)W(3.4),o.blast(tt,at,1.1,[0.12,0.04,0.01],1.1,8,0.035),r(ne,50,{speed:300,life:[0.6,1.4],size:[1.8,4.6],pal:Y().pal,grav:-70}),f("fire");if(yt===3){de(tt,at,-0.9,0.5,0.28),D.fromTo(L.bh,{v:0.55,r:0.035},{v:0,duration:0.55,ease:"power2.in"}),L.bh.x=tt,L.bh.y=at;for(let Be=0;Be<26;Be++){let y=ke()*uo,O=(90+ke()*90)*e.k;s(ne.x+Math.cos(y)*O,ne.y+Math.sin(y)*O,ne.z+20,-Math.cos(y)*O/0.45-Math.sin(y)*90,-Math.sin(y)*O/0.45+Math.cos(y)*90,0,0.45,(2+ke()*2.4)*e.k,a[Y().pal[Be%3]],0,0,1.7,1)}D.delayedCall(0.5,()=>{r(ne,60,{speed:420,life:[0.4,1],pal:Y().pal}),de(tt,at,0.8,0.8,0.7),x(4,1.4)}),f("grav")}if(yt===4)$e(ne,!0),g(ne,12,420),o.blast(tt,at,0.7,[0.3,0.17,0.03],0,7,0.03),r(ne,40,{speed:280,life:[0.5,1.1],pal:Y().pal}),f("chime");if(yt!==0)o.blast(tt,at,0.6,Fe(0.6),0,5,0.03);p(),h(14),Ve=0}function et(ne,Le,Te){let tt=L.cur,{k:at}=e;if(c.drop(ne.x,ne.z,26*at,3.4),Xe(ne,26,Y().pal),f("splash",0.04),Ve=0,tt===0)Ae=it(),c.drop(ne.x,ne.z,26*at,1,1.15),l.shatter(ne,9,{w:20*at,speed:240,size:[3,8],up:240,lite:e.lite}),f("freeze",0.2);if(tt===1)ut(ne,0.85,()=>{if(At())we(ne);c.drop(ne.x,ne.z,70*at,3,0,1.3),Xe(ne,30,["plasma","white"],1.4)});if(tt===2){if(At())H(Le,Te),e.say("Steam!");c.drop(ne.x,ne.z,60*at,0.5,0,1.25,1),o.blast(Le,Te,0.7,[0.12,0.04,0.01],1.25,8,0.04),f("fire",0.15)}if(tt===3)c.drop(ne.x,ne.z,70*at,5.5,0,1.2,1),o.blast(Le,Te,-0.8,Fe(0.7),0,8,0.06),f("grav",0.3);if(tt===4)c.drop(ne.x,ne.z,75*at,1.5,0,1.3,1),g(ne,5,200,420),f("chime",0.15)}function ht(ne,Le){let Te=L.cur;if(Ve=0,Z(ne,Le,V,120*e.k),Te===1){X.set(V.x,e.FY,ua(V.z,-200,60));let Be=X.clone();ut(Be,1.1,()=>{if(At())we(Be);c.drop(Be.x,Be.z,60*e.k,4,0,1.2),Xe(Be,34,Y().pal,1.4)}),Se(ne,Le,0.8);return}if(Te===3){D.fromTo(L.bh,{v:0.7,r:0.04},{v:0,duration:0.8,ease:"power2.in"}),L.bh.x=ne,L.bh.y=Le,D.delayedCall(0.75,()=>{Z(ne,Le,z),r(z,120,{speed:520,life:[0.5,1.4],pal:Y().pal}),de(ne,Le,0.9,1,0.9),o.blast(ne,Le,1.2,Fe(0.8),0,9,0.05),f("nova",0.3)}),f("grav");return}let tt=ne<0.5?1:-1,at=new F(ua(V.x*0.5+tt*95*e.k,-150*e.k,150*e.k),e.FY,110*e.k),yt=(e.H*0.5+170*e.k-V.y)/Math.max(60*e.k,V.y-at.y);z.copy(V).addScaledVector(X.copy(V).sub(at),Math.max(0.35,yt)),be(z,at,{d:0.85,arc:0,sc:1.7,rk:15,hit:()=>{if(Ie(at,U),Te===2&&At())we(at,!1),H(U.x,U.y,1.2),e.say("Steam!");if(Te===0)Ae=it();if(c.drop(at.x,at.z,42*e.k,5.5,Te===0?1.35:0,Te?1.35:0,Te?0.5:0),Xe(at,60,Y().pal,1.7),r(at,60,{speed:420,life:[0.4,1.1],pal:Y().pal,grav:300}),de(U.x,U.y,0.8,0.9,0.8),o.blast(U.x,U.y,1,Fe(0.9),Y().heat*1.8,9,0.045),Te===0)l.shatter(at,30,{speed:460,size:[4,14],up:380,lite:e.lite});if(Te===4)g(at,14,260,520);f("boom",0.2),f("splash"),h(18)}}),f("whoosh",0.15)}let je=new F,nt=0;function rt(ne,Le,Te,tt,at){if(B||at<=0)return;let yt=ua(Te*re()/at,-5,5),Be=ua(tt/at,-5,5),y=Math.hypot(yt,Be);if(y<0.05)return;let O=Math.min(1,y*0.45),Q=Math.min(4,1+Math.floor(Math.hypot(Te*re(),tt)/0.03));Ve=0;for(let J=0;J<Q;J++){let We=(J+1)/Q;o.add(ne-Te*(1-We),Le-tt*(1-We),yt*1.15,Be*1.15,Fe(O*0.55,J&1),Y().heat*O*0.9,0.026+0.018*O)}let K=w(ne,Le,z);if(K){if(c.drop(K.x,K.z,13*e.k,0.9+1.1*O,L.cur===0?0.4*O:0,L.cur?0.85*O:0),ke()<O*0.6)Xe(K,3,Y().pal,0.55*O+0.2)}if(Z(ne,Le,X,30*e.k),ke()<O*0.8)s(X.x,X.y,X.z,yt*90+(ke()-0.5)*60,Be*90+(ke()-0.5)*60,(ke()-0.5)*60,0.5+ke()*0.7,(1.6+ke()*2.6)*e.k,a[Y().pal[ke()*3|0]],1.8,L.cur===2?-120:90,1.6);if(L.cur===1){if(nt+=Math.hypot(Te*re(),tt),nt>0.07){if(je.lengthSq())l.arc(je,X,0.2);je.copy(X),nt=0}}else je.set(0,0,0)}function Ct(ne,Le,Te,tt,at){if(xe=Te,Te<=0)return;Z(tt,at,V,40*e.k);let yt=L.cur,{k:Be}=e;if(Ve=0,yt===0){if(ke()<ne*26*Te)o.add(tt+(ke()-0.5)*0.1,at+(ke()-0.5)*0.06,(ke()-0.5)*0.6,(ke()-0.5)*0.6,[0.1,0.2,0.3],0,0.035);let y=w(tt,at,z)||_e(V,z);if(ke()<ne*16)c.drop(y.x+(ke()-0.5)*60*Be*Te,y.z+(ke()-0.5)*60*Be*Te,16*Be,0.2,0.25+0.5*Te)}if(yt===1&&ke()<ne*(2+9*Te)){let y=ke()*uo,O=(70+110*Te)*Be;if(z.set(V.x+Math.cos(y)*O,V.y+Math.sin(y)*O,V.z),l.arc(V,z,0.16),ke()<0.28*Te)z.set(V.x+(ke()-0.5)*300*Be,e.H*0.62,-200*Be),d.strike(z,V.clone(),{w:0.55,width:7*Be,d:0.3}),Se(tt,0.9,0.5),f("zap",0.12)}if(yt===2){for(let y=0;y<2;y++){let O=ke()*uo,Q=0.012+0.03*Te*ke();o.add(tt+Math.cos(O)*Q/re(),at+Math.sin(O)*Q,Math.cos(O)*0.25*Te,0.25+0.4*Te,[0.05,0.016,0.004],0.28+0.75*Te,0.022+0.035*Te)}if(ke()<ne*60*Te){let y=ke()*uo;s(V.x+Math.cos(y)*20*Be,V.y+Math.sin(y)*20*Be,V.z,Math.cos(y)*60,80+ke()*130,Math.sin(y)*60,0.8+ke(),(1.4+ke()*2.4)*Be,a[Y().pal[ke()*3|0]],0.8,-60,1.7)}}if(yt===3){L.bh.x=tt,L.bh.y=at,L.bhW.copy(V);for(let O=0;O<2;O++){let Q=Le*3+O*Math.PI,K=0.07+0.07*Te;o.add(tt+Math.cos(Q)*K/re(),at+Math.sin(Q)*K,(-Math.sin(Q)*1.5-Math.cos(Q)*1.1)*Te,(Math.cos(Q)*1.5-Math.sin(Q)*1.1)*Te,Fe(0.16),0,0.05)}let y=_e(V,z);if(ke()<ne*14)c.drop(y.x,y.z,(50+60*Te)*Be,0.55*Te,0,0.3*Te)}if(yt===4){if(ke()<ne*26*Te){let y=ke()*uo,O=(90+ke()*130)*Be;s(V.x+Math.cos(y)*O,V.y+Math.sin(y)*O,V.z,-Math.cos(y)*O/0.5,-Math.sin(y)*O/0.5,0,0.5,(2.4+ke()*3)*Be,a.gold,0,0,1.8,1)}if(ke()<ne*5*Te){s(V.x+(ke()-0.5)*24*Be,V.y-26*Be*Te,V.z,0,-20,0,0.9,5*Be,a.gold,0,520*Be,1.5);let y=_e(V,z);D.delayedCall(0.6,()=>c.drop(y.x,y.z,16*Be,1,0,0.8))}}}function dt(ne,Le,Te){xe=0,Z(Le,Te,V,40*e.k);let tt=L.cur,{k:at}=e,yt=oe(V),Be=(w(Le,Te,z)||_e(V,z)).clone(),y=V.clone(),O=0.5+0.5*ne;if(Ve=0,!L.demo&&ne>0.5)Jt(tt);let Q=(K=null)=>{L.glare=Math.max(L.glare,0.5+0.5*ne),v(0.3,2+2.2*ne,K),de(Le,Te,0.7+0.6*ne,1.2,1.3),he(Le,Te,O),m(1.2+1.5*ne,db[tt]),e.rays(1+ne),x(0,(0.5-Te)*260*ne),x(1,(Le-0.5)*-420*ne),x(4,1.8*ne),h(Math.round(20+45*ne)),E.hop()};if(tt===0){if(Ae=it(),L.burn>0.2)L.burn=0,D.delayedCall(0.25,()=>H(Le,Te,1.4));if(Q(),b(0.08,0.2+0.22*ne,0.5,0.1),l.shatter(y,Math.round(34+80*ne),{w:40*at,h:40*at,speed:430+420*ne,size:[4,17],up:170,lite:e.lite}),r(y,Math.round(140+200*ne),{speed:420+380*ne,life:[0.6,1.6],size:[2,5.6],pal:Y().pal,drag:1.9,grav:90}),o.blast(Le,Te,1.5*O,[0.3,0.5,0.66],0,10,0.06),c.drop(Be.x,Be.z,40*at,3.5,1.1+0.9*ne),yt)ue(1.05);f("crack"),f("freeze"),f("boom")}if(tt===1){let K=2+Math.round(3*ne);Q(new ct(0.8,0.85,1).multiplyScalar(2));for(let J=0;J<K;J++)D.delayedCall(J*0.11,()=>{let We=J?new F(ua(y.x+(ke()-0.5)*420*at,-230*at,230*at),e.FY,(ke()-0.6)*260*at):y;ut(We,J?0.8:1.35,()=>{let ye=J?We:Be;if(At())we(ye,!1);c.drop(ye.x,ye.z,(J?60:130)*at,4.5,0,1.4),Xe(ye,30,Y().pal,1.3)})});if(o.blast(Le,Te,1.4,[0.3,0.3,0.8],0,9,0.05),yt)kt(2.4);b(0.12,0.12,0.4,0.12)}if(tt===2){if(At())D.delayedCall(0.3,()=>{Ie(Be,U),H(U.x,U.y,1.3)});if(Q(new ct(1,0.45,0.1).multiplyScalar(2)),b(0.12,0.16,0.5,0.12),o.blast(Le,Te,2.2*O,[0.1,0.03,0.008],1.15,12,0.06),D.delayedCall(0.07,()=>o.blast(Le,Te,1.3,[0.06,0.02,0.006],0.7,10,0.1)),r(y,Math.round(200+260*ne),{speed:480+420*ne,life:[0.7,2.1],size:[2,6],pal:Y().pal,drag:1.7,grav:-40,hdr:1.8}),c.drop(Be.x,Be.z,(90+90*ne)*at,3,0,1.4,1),yt)W(5);f("boom"),f("fire")}if(tt===3){D.killTweensOf(L.bh);let K=L.bh.v;D.timeline().to(L.bh,{v:K*1.2,duration:0.12}).to(L.bh,{v:0,duration:0.16,ease:"power3.in"}),f("grav"),D.delayedCall(0.27,()=>{Ee(0),Q(new ct(1,0.6,1).multiplyScalar(2)),D.delayedCall(0.16,()=>de(Le,Te,0.9,1.5,1.5)),b(0.06,0.24+0.2*ne,0.6,0.1),r(y,Math.round(260+340*ne),{speed:620+520*ne,life:[0.8,2.2],size:[2,6.6],pal:["violet","mag","white","cyan","gold"],drag:1.6,grav:40,hdr:1.8}),l.shatter(y,Math.round(20+50*ne),{speed:700,size:[3,12],up:100,lite:e.lite}),o.blast(Le,Te,2.4*O,[[0.5,0.12,0.7],[0.7,0.2,0.5],[0.2,0.3,0.8]],0,12,0.07),c.drop(Be.x,Be.z,90*at,-5,0,1.2,1),M(),Se(Le,Te,1.4),f("nova"),f("boom")})}if(tt===4){if(Q(new ct(1,0.75,0.3).multiplyScalar(2)),b(0.1,0.2,0.5,0.12),g(y,Math.round(24+50*ne),520+260*ne,300),r(y,Math.round(160+220*ne),{speed:460+360*ne,life:[0.7,1.8],size:[2,6],pal:Y().pal,drag:1.9,grav:170}),o.blast(Le,Te,1.4*O,[0.5,0.28,0.05],0,11,0.06),c.drop(Be.x,Be.z,(120+90*ne)*at,3.5,0,1.4,1),yt)$e(y,!0);f("chime"),f("boom")}}function lt(ne,Le=!0){L.cur=ne;let Te=Y();if(o.mood(...Te.air),C.uPi.value=ne,C.uPc.value.set(Te.c[1].r,Te.c[1].g,Te.c[1].b),q.forEach((tt,at)=>{tt.setAttribute("aria-pressed",at===ne)}),ce.style.setProperty("--pc","#"+Te.c[1].getHexString()),Le){if(e.say(Te.say),h(10),f("pick",0.02),Ie(z.set(0,i.position.y-e.py,0),U),de(U.x,U.y,0.5,0.9,0.9),o.blast(U.x,U.y,1.3,Fe(0.55),Te.heat*1.2,10,0.08),v(0.5,2.6,Te.c[1].clone().multiplyScalar(2)),e.rays(1),ne===1)Se(0.3+ke()*0.4,0.85,0.9);if(ne===4)$e(z.set(0,i.position.y-e.py-e.PH/2,0),!0);if(ne===2)W(1.6);if(ne===0)ue(0.5);if(ne===3)L.bh.x=U.x,L.bh.y=0.8,D.fromTo(L.bh,{v:0,r:0.035},{v:0.8,duration:0.5,yoyo:!0,repeat:1,ease:"power2.out"});Ve=0}}function Jt(ne){if(ie.has(ne))return;if(ie.add(ne),q[ne].classList.add("done"),ie.size===5&&se)se.hidden=!1,D.fromTo(se,{scale:0,rotate:-180},{scale:1,rotate:0,duration:1,ease:"elastic.out(1,.5)"}),e.say("All five! Press the star!"),f("chime"),h([20,40,20]);else if(ie.size<5)e.say(`${ie.size} of 5 powers used!`)}function Fn(){if(ce=document.createElement("div"),ce.id="pw",ce.setAttribute("role","toolbar"),ce.setAttribute("aria-label","Pick a power"),ce.innerHTML=Ep.map((ne,Le)=>`<button type="button" data-p="${Le}" aria-label="${ne.name}" aria-pressed="${!Le}" style="--bc:#${ne.c[1].getHexString()}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" aria-hidden="true">${ne.svg}</svg></button>`).join("")+'<button type="button" id="ult" aria-label="Use all five powers at once" hidden><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 1.500l2.700 7.200 7.700.3-6 4.800 2.100 7.400L12 17l-6.500 4.200 2.100-7.400-6-4.800 7.700-.3z"/></svg></button>',G.appendChild(ce),q=[...ce.querySelectorAll("[data-p]")],se=ce.querySelector("#ult"),q.forEach((ne,Le)=>ne.addEventListener("click",()=>{e.touched(),lt(Le)})),se.addEventListener("click",()=>{e.touched(),ri()}),ge=document.createElement("div"),ge.id="ultx",ge.setAttribute("aria-live","polite"),ge.innerHTML=`<b class="serif">Power needs <i>control.</i></b><span>That's why we teach first. Free.</span>`,G.appendChild(ge),!B)D.from(q,{y:70,opacity:0,duration:0.9,stagger:0.07,delay:3,ease:"back.out(1.8)"})}function ri(){if(L.busy||B)return;L.busy=!0;let ne=()=>(Ie(z.set(0,i.position.y-e.py,0),U),U),{k:Le}=e,Te=new F(0,i.position.y-e.py,40*Le);ne();let{x:tt,y:at}=U;e.say("Hold on tight!"),h([30,60,30,60,90]),f("rise"),L.cur=3,C.uPi.value=3,ce.classList.add("off"),L.bh.x=tt,L.bh.y=at,L.bhW.copy(Te);let yt=D.timeline({onComplete:()=>{L.busy=!1,ce.classList.remove("off"),lt(0,!1),ie.clear(),q.forEach((Be)=>Be.classList.remove("done")),se.hidden=!0}});yt.to(T,{v:0.72,duration:1.2},0),[0,1,2,4].forEach((Be,y)=>yt.call(()=>{let O=Ep[Be],Q=y*1.57+0.4;if(o.blast(tt+Math.cos(Q)*0.22/re(),at+Math.sin(Q)*0.2,1,O.dye.map((K)=>K*1.1),O.heat*1.8,8,0.05),Be===1)for(let K=0;K<3;K++)D.delayedCall(K*0.12,()=>ut(new F((ke()-0.5)*320*Le,e.FY,-100*ke()*Le),1));if(Be===0)ue(1);if(Be===2)W(2);if(Be===4)g(Te,40,420,200)},null,0.1+y*0.32)),yt.fromTo(L.bh,{v:0,r:0.13},{v:1,duration:1.9,ease:"power2.in"},1.1).to(L,{ult:1,duration:1.7,ease:"power2.in"},1.2).call(()=>f("grav"),null,1.2).call(()=>f("grav"),null,2.1).to(T,{v:0.3,duration:0.5},2.6).to(L.bh,{v:0,duration:0.22,ease:"power4.in"},3.05).to(T,{v:0.02,duration:0.16},3.1).call(()=>{L.ult=0,L.nova=1,L.glare=1.6,T.v=1.12,D.to(T,{v:0.92,duration:0.5}),D.to(T,{v:1,duration:1.4,delay:1}),Ee(0),f("nova"),f("boom"),f("thunder"),h([60,30,120]),b(0.05,0.5,1,0.16),Se(tt,0.8,1.8),m(2.3),de(tt,at,1.5,1.5,1.7),D.delayedCall(0.2,()=>de(tt,at,1.1,1.6,1.7)),D.delayedCall(0.45,()=>de(tt,at,0.8,1.6,1.7)),he(tt,at,1.3),v(0.2,4.4),D.delayedCall(0.12,()=>v(0.2,3.8,new ct(1,0.75,0.3).multiplyScalar(2.2))),D.delayedCall(0.26,()=>v(0.2,3.2,new ct(1,0.5,0.9).multiplyScalar(2.2))),M(),D.delayedCall(0.35,M),e.rays(2.2),x(4,3.2),x(1,1500),l.shatter(Te,130,{w:e.PW,h:e.PH,speed:900,size:[5,22],up:220,lite:e.lite}),g(Te,90,820,420),r(Te,620,{speed:980,life:[0.9,2.6],size:[2.2,7],pal:["gold","cyan","violet","white","mag","fire"],drag:1.6,grav:90,hdr:1.6}),o.blast(tt,at,3,[[0.08,0.26,0.42],[0.26,0.08,0.42],[0.4,0.12,0.03],[0.42,0.25,0.03]],0.34,14,0.06),c.drop(0,0,130*Le,6,0,0,1),L.cur=0,C.uPi.value=0,D.delayedCall(0.5,()=>{c.drop(0,40*Le,60*Le,3,2),$e(Te)}),[0.1,0.22,0.4,0.62,0.9].forEach((Be,y)=>D.delayedCall(Be,()=>ut(new F((y-2)*120*Le,e.FY,-140*Le),1.2))),e.poke("WOOOW!")},null,3.5).call(()=>{ge.classList.add("on")},null,4.6).call(()=>{L.nova=0,ge.classList.remove("on")},null,9.4).to({},{duration:0.1},9.8)}let Ii=-9;function ha(){let ne=performance.now()/1000;if(ne-Ii<2.2||L.busy)return;Ii=ne;let{k:Le}=e,Te=new F(0,i.position.y-e.py,0);e.say("EARTHQUAKE!"),E.hop();for(let tt=0;tt<9;tt++)D.delayedCall(tt*0.06,()=>{x(0,(ke()-0.5)*520),x(1,(ke()-0.5)*620),x(2,(ke()-0.5)*420),c.drop((ke()-0.5)*460*Le,(ke()-0.5)*500*Le,(18+ke()*40)*Le,2.5+ke()*3)});if(Ie(Te,U),de(U.x,U.y,1,1.2,1.3),he(0.5,0.3,0.8),r(Te,160,{speed:520,pal:Y().pal}),l.shatter(Te,34,{w:e.PW,h:e.PH,speed:480,up:200,lite:e.lite}),g(Te,16,420,320),o.blast(U.x,U.y,1.4,Fe(1),Y().heat*1.6,10,0.08),f("boom"),f("crack"),h([40,30,40,30,60]),L.cur===1)for(let tt=0;tt<3;tt++)D.delayedCall(tt*0.15,()=>ut(new F((ke()-0.5)*360*Le,e.FY,-80*Le),1))}function fa(){let ne=e.bearUV();Z(ne.x,ne.y,z,220*e.k),X.set((ke()-0.5)*e.PW*0.5,i.position.y-e.py+(ke()-0.3)*e.PH*0.5,e.D);let Le=X.clone();f("whoosh",0.1),be(z,Le,{d:0.62,arc:120,solid:L.cur===0,sc:0.9,hit:()=>{if(e.throwHit(Le),L.cur===0)r(Le,70,{speed:260,life:[0.5,1.2],size:[2,6],pal:["white","cyan"],grav:260}),Ie(Le,U),o.blast(U.x,U.y,0.9,[0.42,0.5,0.56],0,9,0.045),ue(0.8)}})}let gi=0,fi=0,ai=null,ls=0,Rr=3,Ji=0,ho=new ct;function fo(ne,Le,{p:Te,age:tt,vis:at}){let yt=Y(),{k:Be}=e;L.mix+=(yt.mix-L.mix)*(1-Math.exp(-ne*3)),L.cols.forEach((ye,He)=>ye.lerp(yt.c[He],1-Math.exp(-ne*4))),L.flash*=Math.exp(-ne*(7+6*ke())),I.uFl.value.z=L.flash,C.uFl.value=L.flash,L.glitch=Math.max(0,L.glitch-ne*0.9),L.frost=Math.max(0,L.frost-ne*0.3),L.glare=Math.max(xe*0.75,L.glare-ne*0.8),L.burn=Math.max(0,L.burn-ne);let y=Math.min(1,L.burn*0.9);if(L.hot+=(y-L.hot)*(1-Math.exp(-ne*5)),L.burn>0&&e.bodyOn)for(let ye=0;ye<6;ye++){let He=ke();if(He<0.42)z.set((ke()-0.5)*e.PW,e.PH/2,0);else if(He<0.92)z.set((ke()<0.5?-1:1)*e.PW/2,(ke()-0.5)*e.PH,0);else z.set((ke()-0.5)*e.PW,-e.PH/2,0);if(e.phoneRoot.localToWorld(z),Ie(z,U),o.add(U.x,U.y,(ke()-0.5)*0.3,0.2+ke()*0.4,[0.03,0.009,0.002],(0.34+0.3*ke())*y,0.017+0.012*ke()),ke()<ne*16)s(z.x,z.y,z.z,(ke()-0.5)*60,90+ke()*160,(ke()-0.5)*60,0.9+ke(),(1.3+ke()*2.2)*Be,a[yt.pal[ke()*3|0]]||a.fire,0.8,-50,1.8)}if(L.zap=Math.max(0,L.zap-ne),L.zap>0&&ke()<ne*22){let ye=()=>{let He=new F;if(ke()<0.6)He.set((ke()<0.5?-1:1)*e.PW/2,(ke()-0.5)*e.PH,e.D*0.6);else He.set((ke()-0.5)*e.PW,(ke()<0.5?-1:1)*e.PH/2,e.D*0.6);return e.phoneRoot.localToWorld(He)};l.arc(ye(),ye(),0.15),L.glitch=Math.max(L.glitch,0.6)}if(ve.visible=L.glitch>0.01,ve.material.uniforms.uG.value=L.glitch,ve.material.uniforms.uT.value=Le,L.cur===3&&xe>0)L.bh.v+=(Math.min(1,xe*1.15)-L.bh.v)*(1-Math.exp(-ne*9)),L.bh.r=0.05+0.05*xe,Ee(xe,L.bh.x,L.bh.y);else if(L.busy&&L.bh.v>0.02)Ee(L.bh.v*1.2,L.bh.x,L.bh.y);else if(ot&&!L.busy&&L.bh.v<0.02)Ee(0);P.uBH.value.set(L.bh.x,L.bh.y,L.bh.r,L.bh.v),P.uBC.value.set(yt.c[1].r,yt.c[1].g*0.8+0.1,yt.c[1].b);let O=L.bh.v>0.12&&(xe>0||L.busy)?{x:L.bhW.x,y:L.bhW.y,z:L.bhW.z,g:550000*Be*Be*L.bh.v}:null;if(l.st.pull=O,e.pull=O,P.uHz.value=o.active?1:0,o.active)P.tF.value=o.dye;P.uDim.value=1;let Q=L.cur===4?xe:0;if(Ce.visible=Q>0.01,Ce.visible)Ce.position.copy(V),Ce.scale.setScalar((9+34*Q)*Be),ft.uT.value=Le*1.3,ft.uAmp.value=0.13+0.12*Q;let K=L.cur===0?xe:0;if(R.visible=K>0.01,R.visible)qe.forEach((ye,He)=>{let Ye=ye.a+Le*ye.w*(1.2+K*2.4),_t=(30+62*ye.r*(1.35-K*0.5))*Be,Mt=ua(K*3-He/pe*2,0,1);k.position.set(V.x+Math.cos(Ye)*_t,V.y+Math.sin(Ye)*_t*0.82+ye.h*14*Be,V.z+Math.sin(Ye+ye.q)*34*Be),k.rotation.set(Le*3+ye.q,Le*2*ye.w,ye.q);let Vt=(2.4+4.6*ye.s)*Be*Mt;k.scale.set(Vt*0.5+0.001,Vt*1.5+0.001,Vt*0.4+0.001),k.updateMatrix(),R.setMatrixAt(He,k.matrix)}),R.instanceMatrix.needsUpdate=!0;l.ball(L.cur===3||L.cur===4?0:xe*(L.cur===2?0.55:1),V,Le,yt.c[0],yt.c[1]),S.forEach((ye)=>{if(!ye.on)return;ye.t+=ne;let He=Math.min(1,ye.t/ye.d),Ye=ye.p.x,_t=ye.p.y;if(ye.p.lerpVectors(ye.a,ye.b,He),ye.p.y+=Math.sin(He*Math.PI)*ye.arc,ye.m.visible=!0,ye.m.position.copy(ye.p),ye.m.scale.setScalar(ye.sc*(1+0.15*Math.sin(Le*40))),ye.s.visible=ye.solid,ye.r.visible=ye.rk>0,ye.rk)ye.r.position.copy(ye.p),ye.r.rotation.set(ye.t*5.2,ye.t*6.7,1);if(ye.solid)ye.s.position.copy(ye.p),ye.s.rotation.set(Le*9,Le*7,0);Ie(ye.p,U),o.add(U.x,U.y,(ye.p.x-Ye)/e.H/Math.max(ne,0.008)*0.35,(ye.p.y-_t)/e.H/Math.max(ne,0.008)*0.35,Fe(ye.rk?0.75:0.3),yt.heat*(ye.rk?1.5:0.9),(ye.rk?0.015:0.018)*ye.sc);for(let Mt=0;Mt<(ye.rk?9:3);Mt++)s(ye.p.x+(ke()-0.5)*8,ye.p.y+(ke()-0.5)*8,ye.p.z,(ke()-0.5)*70,(ke()-0.5)*70,(ke()-0.5)*70,0.4+ke()*0.6,(1.8+ke()*3.4)*Be*ye.sc,a[ye.pal[ke()*ye.pal.length|0]],1.5,60,1.7);if(He>=1){if(ye.on=ye.m.visible=ye.s.visible=ye.r.visible=!1,ye.hit)ye.hit()}});let J=j.material.uniforms,We=Math.max(260*Be,e.W*0.85);if(J.uM.value!==L.cur){if(J.uO.value-=ne*2.5,J.uO.value<=0)J.uO.value=0,J.uM.value=L.cur}else J.uO.value=Math.min(at*(L.cur?1:0.8),J.uO.value+ne*1.2);if(J.uT.value=Le,J.uD.value=e.dpr,J.uSl.value=e.slant,J.uBx.value.set(We,e.H*0.72,e.FY),J.uA.value.copy(yt.c[0]),J.uB.value.copy(yt.c[1]),j.geometry.setDrawRange(0,e.lite?130:460),L.cur===1){ls+=ne*26;while(ls>1)ls--,c.drop((ke()-0.5)*520*Be,(ke()-0.45)*760*Be,6*Be,0.8);if(Rr-=ne,Rr<0){Rr=3.5+ke()*6;let ye=ke(),He=e.H;Se(ye,0.8,0.45+ke()*0.5),z.set((ye-0.5)*e.W*1.8,He*0.75,-700*Be),X.set(z.x+(ke()-0.5)*200,-10,-760*Be),d.strike(z.clone(),X.clone(),{w:0.5,width:9*Be,d:0.5}),D.delayedCall(0.5+ke()*0.6,()=>f("far"))}}else if(ls+=ne*0.55,ls>1)ls=0,c.drop((ke()-0.5)*460*Be,(ke()-0.4)*700*Be,9*Be,1.5);if(Ji+=ne,Ji>2.6)Ji=0,c.drop(0,0,60*Be,0.9);if(Ve+=ne,!B&&e.idle&&Te<0.03&&tt>6&&Ve>4.5&&!L.busy&&!document.hidden&&fi<6)qs()}function qs(){Ve=-6;let ne=[0,1,2,3,4][fi++%5];if(fi>1)lt(ne,!0);let Le=ne%2?0.3:0.7,Te=[0.42,0.5,0.4,0.6,0.45][ne];if(!ai)ai=document.createElement("div"),ai.id="ghost",ai.innerHTML="<i></i>",G.appendChild(ai);ai.style.left=Le*100+"%",ai.style.top=(1-Te)*100+"%",D.timeline().fromTo(ai,{opacity:0,scale:1.8},{opacity:1,scale:1,duration:0.5,delay:fi>1?1:0}).call(()=>{if(e.idle)e.demoHold(Le,Te,!0)}).to({},{duration:1.5}).call(()=>{e.demoHold(Le,Te,!1)}).to(ai,{opacity:0,scale:2.2,duration:0.4})}return{S:L,ui:Fn,build:Ke,select:lt,onPhone:Oe,onWater:et,onSky:ht,trail:rt,holding:Ct,release:dt,ultimate:ri,quake:ha,bearThrow:fa,frame:fo,wet:w,world:Z,uvOf:Ie,blowText:he,bend:de,fly:be,get cur(){return L.cur},get wx(){return j},get mood(){return{cols:L.cols,mix:L.mix}},off(){if(ai)D.to(ai,{opacity:0,duration:0.2})}}}(()=>{let e=window.P;if(!e)return;let{ease:t,lerp:n,seg:i,clamp:s,$:r,win:a,ptr:l,still:o}=e,c=Math.PI/180,d=(u)=>(u=s(u,0,1),u*u*u*(u*(u*6-15)+10)),f=(u,_=1.2)=>(u=s(u,0,1),1+(_+1)*(u-1)**3+_*(u-1)**2),h=r("gl"),x=null;try{x=new Sp({canvas:h,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(u){x=null}let v=window.ICE_MODE==="coin",M=(u)=>u<0.8?0.025:u<0.92?0.62+(u-0.8)/0.12*0.28:0.9+(u-0.92)/0.08*0.1,m=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
    void main(){vec2 uv=(gl_FragCoord.xy-.5*uV)/uV.y;
      vec2 q=vec2(fbm(uv*2.+uT*.05),fbm(uv*2.+vec2(5.2,1.3)-uT*.04));float f=fbm(uv*2.4+q*2.2+uT*.03);
      vec3 col=mix(vec3(.018,.01,.004),vec3(.3,.17,.04),f*f*1.3);col+=vec3(1.,.68,.22)*pow(f,5.)*1.2;
      col+=vec3(1.,.72,.3)*exp(-dot(uv,uv)*7.)*(.14+uA*.22);
      float tr=uK.z;if(tr>0.&&tr<1.5){vec2 tp=(uK.xy*uV-.5*uV)/uV.y;col+=vec3(1.,.75,.35)*exp(-pow((length(uv-tp)-tr*.6)/.03,2.))*(1.-tr/1.5)*.3;}
      col*=1.-.5*smoothstep(.4,1.,length(uv));gl_FragColor=vec4(pow(col,vec3(2.2)),1.);}`;if(!x||!x.capabilities.isWebGL2){if(window.ICE_FALLBACK)location.replace(window.ICE_FALLBACK);else document.documentElement.classList.add("nogl");return}let p=e.smooth();e.band();let b=window.ICE_LOGOS??"logos/",E=window.ICE_BEAR??"",C=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],P=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","“Why did gold go up today?”","5m"]],I=(u)=>`${b}${u}.jpg`;r("bgrid").innerHTML=C.map(([u,_,A])=>`<a href="${A}" target="_blank" rel="noopener sponsored" aria-label="${u}"><img src="${I(_)}" alt="${u}" loading="lazy"></a>`).join("");let g=0.5,T=0.7,D=0.615,G=(u)=>u<g?u*D/g:u<T?D:D+(u-T)*(1-D)/(1-T),B=(u)=>u<=D?u*g/D:T+(u-D)*(1-T)/(1-D),V=[["Start",0],["Spin",B(0.045)],["Alerts",B(0.17)],["Inside",B(0.33)],["3D",g+0.015],["Brokers",B(0.665)],["Join",B(0.935)]],z=e.goldDays(),X=[{k:"instagram",name:"Instagram",bg:"linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)",fg:"#ffffff",color:"#e1306c",full:!1,svg:'<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',url:"https://www.instagram.com/nanayawasmahannan/"},{k:"facebook",name:"Facebook",bg:"#ffffff",fg:"#1877f2",color:"#1877f2",full:!0,svg:'<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',url:"https://www.facebook.com/profile.php?id=61595902044097"},{k:"youtube",name:"YouTube",bg:"#ff0000",fg:"#ffffff",color:"#ff3b3b",full:!1,svg:'<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor"/><path fill="#ff0000" d="M10 9.2v5.6l5-2.8z"/>',url:"https://www.youtube.com/@nanayawasmahannan"},{k:"whatsapp",name:"WhatsApp",bg:"#25d366",fg:"#ffffff",color:"#25d366",full:!1,svg:'<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',url:"https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P"},{k:"telegram",name:"Telegram",bg:"#ffffff",fg:"#26a5e4",color:"#26a5e4",full:!0,svg:'<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',url:"https://t.me/iceupdate100"}],fe=(u)=>{let _=u.b.slice(-16);return Math.max(..._.map((A)=>A[1]))-Math.min(..._.map((A)=>A[2]))},U=z.length?z.slice().sort((u,_)=>fe(_)-fe(u))[0]:null,k=0,L=6,ie=1,me=null,Re=0,ce={},q=(u)=>ce[u]||(ce[u]=r(u)),se={};function ge(u,_,A=16){if(_=Math.round(s(_,0,1)*400)/400,se[u]===_)return;se[u]=_;let N=q(u);N.style.opacity=_,N.style.transform=_>=1?"none":`translateY(${(1-_)*A}px)`}let xe=(u,_)=>{if(_=Math.round(s(_,0,1)*400)/400,se[u]===_)return;se[u]=_,q(u).style.opacity=_},Ue=r("stage"),Pe=r("view"),Ve=r("chap"),Y=Pe.clientWidth||innerWidth,re=Pe.clientHeight||innerHeight,Ie=Math.min(devicePixelRatio||1,2),te=Math.min(Ie,1.5),Z=!1,w=1,oe=172,_e=356,de=15,Se=3.5,Xe=30,Fe=-300,ut=140,W=116,kt=70,ue=330,$e=190,he=7.5,ot=40,Ee=()=>re/(2*Math.tan(ot/2*c));x.setPixelRatio(te),x.setSize(Y,re,!1),x.toneMapping=Za,x.toneMappingExposure=o?0.95:0.1;let Ce=new wp(x,new An(Y*te,re*te,{type:Nn,samples:2}));Ce.setPixelRatio(te),Ce.setSize(Y,re);let ft=new Ri(ot,Y/re,5,20000);ft.position.set(0,0,Ee());let R=new ns,S=new ns,j=new oa(-1,1,1,-1,0,1),ve={uV:{value:new De(Y*te,re*te)},uT:{value:0},uA:{value:0},uK:{value:new F(0,0,9)}},pe=v?null:fv({renderer:x,bgCam:j,still:o});if(pe)Object.assign(ve,pe.bgExtra),pe.resize(Y*te,re*te);S.add(new Ge(new Wt(2,2),new Dt({uniforms:ve,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:v?m:hv})));let qe=new Th(R,ft);qe.clear=!1,qe.clearDepth=!0;let Ke=new lo(new De(Y,re),0.55,0.5,0.92),be=Ke.setSize.bind(Ke);Ke.setSize=(u,_)=>be(Math.round(u*0.6),Math.round(_*0.6));let Ae=new yc({uniforms:{tDiffuse:{value:null},uT:{value:0},tB:{value:null},tH:{value:null},uSun:{value:new F},uL:{value:0},uAsp:{value:Y/re},tF:{value:null},uBH:{value:new Zt(0.5,0.5,0.05,0)},uBC:{value:new F(1,0.5,1)},uSW:{value:[new Zt,new Zt,new Zt]},uHz:{value:0},uDim:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:v?`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`:mv});Ce.addPass(new Th(S,j)),Ce.addPass(qe),Ce.addPass(Ke),Ce.addPass(new Tp),Ce.addPass(Ae);let it=new al(x),At=new ns;At.add(new Ge(new to(100,48,24),new Dt({side:Mi,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let H=(u,_,A,N,le,ee,Me)=>{let Je=new Ge(new Wt(u,_),new Qt({color:new ct(ee).multiplyScalar(Me),side:Ln}));Je.position.set(A,N,le),Je.lookAt(0,0,0),At.add(Je)};H(80,18,0,78,20,16777215,4),H(14,80,88,5,15,14085375,2.2),H(14,80,-88,5,25,15130879,1.6),H(60,30,10,25,-88,16777215,0.8),R.environment=it.fromScene(At,0.02,0.1,1000).texture,R.add(new mh(9476280,0.18));let we=new ph(16777215,1.1);we.position.set(-300,600,800),R.add(we);let Oe=new ao(12101887,0.75,0,0),et=new ao(11070719,0.75,0,0);if(R.add(Oe,et),v){let u=new ao(16766362,0.55,0,0),_=new ao(16760944,0.3,0,0);u.position.set(-300,460,760),_.position.set(340,-120,520),R.add(u,_)}let ht=Math.min(8,x.capabilities.getMaxAnisotropy()),je=(u,_)=>{let A=document.createElement("canvas");return A.width=u,A.height=_,[A,A.getContext("2d")]},nt=(u,_=!0,A=!0)=>{let N=new nh(u);if(_)N.colorSpace=rc;if(N.anisotropy=ht,!A)N.generateMipmaps=!1,N.minFilter=Un;return N},rt="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",Ct=(u,_)=>`${u} ${_}px ${rt}`,dt=(u,_,A,N,le,ee)=>{u.beginPath(),u.roundRect(_,A,N,le,ee)};function lt(u,_,A,N,le,ee){u.save(),u.strokeStyle=le,u.lineWidth=ee,u.lineCap="round";for(let Me=0;Me<6;Me++)u.save(),u.translate(_,A),u.rotate(Me*Math.PI/3),u.beginPath(),u.moveTo(0,0),u.lineTo(0,-N),u.moveTo(-N*0.3,-N*0.72),u.lineTo(0,-N*0.48),u.lineTo(N*0.3,-N*0.72),u.stroke(),u.restore();u.restore()}let Jt=(u,_,A,N,le)=>{u.fillStyle=le,u.beginPath(),u.moveTo(_-N*0.35,A-N*0.45),u.lineTo(_+N*0.5,A),u.lineTo(_-N*0.35,A+N*0.45),u.closePath(),u.fill()},Fn=(u,_,A,N,le)=>{u.fillStyle=le,u.beginPath(),u.moveTo(_,A-N*0.55),u.lineTo(_+N*0.45,A),u.lineTo(_,A+N*0.55),u.lineTo(_-N*0.45,A),u.closePath(),u.fill()};function ri(u,_=256){let[A,N]=je(_,_),le=N.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);return u.forEach(([ee,Me])=>le.addColorStop(ee,Me)),N.fillStyle=le,N.fillRect(0,0,_,_),nt(A,!1)}let Ii=ri([[0,"rgba(255,255,255,1)"],[0.25,"rgba(255,255,255,.45)"],[0.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),ha=ri([[0,"rgba(0,0,0,.9)"],[0.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function fa(u,_,A,N){let[le,ee]=je(u,_);return ee.shadowColor="#ffffff",ee.shadowBlur=A*0.8,ee.strokeStyle="#ffffff",ee.lineWidth=3,dt(ee,A,A,u-A*2,_-A*2,N),ee.stroke(),ee.stroke(),nt(le,!1)}let gi={cardFrame:fa(256,160,16,30),phoneFrame:fa(256,530,12,40),holoFrame:(()=>{let[u,_]=je(256,512);return _.fillStyle="rgba(255,255,255,.08)",dt(_,4,4,248,504,20),_.fill(),_.strokeStyle="#fff",_.lineWidth=3,_.stroke(),nt(u,!1)})(),roundA:(()=>{let[u,_]=je(256,154);return _.fillStyle="#000",_.fillRect(0,0,256,154),_.fillStyle="#fff",dt(_,0,0,256,154,30),_.fill(),nt(u,!1)})(),snowMask:(()=>{let[u,_]=je(256,256);return _.fillStyle="#000",_.fillRect(0,0,256,256),lt(_,128,128,92,"#ffffff",15),nt(u,!1)})(),bar:(()=>{let[u,_]=je(256,8),A=_.createLinearGradient(0,0,256,0);return A.addColorStop(0,"#8f7dff"),A.addColorStop(1,"#5ee7ff"),_.fillStyle=A,_.fillRect(0,0,256,8),nt(u)})()},fi=3.103030303030303;function ai(u){let _=u.createLinearGradient(0,0,204.8,1083);_.addColorStop(0,"#141a33"),_.addColorStop(0.6,"#0a0d1a"),_.addColorStop(1,"#121a33"),u.fillStyle=_,u.fillRect(0,0,512,1083);let A=fi;u.fillStyle="#e9edff",u.textBaseline="middle",u.font=Ct(600,10*A),u.fillText("9:41",20*A,17*A);for(let N=0;N<4;N++)dt(u,(118+N*4)*A,(18-N*1.4)*A,2.6*A,(2+N*1.4)*A,0.6*A),u.fill();u.strokeStyle="rgba(233,237,255,.7)",u.lineWidth=0.8*A,dt(u,138*A,13.5*A,15*A,7*A,2*A),u.stroke(),dt(u,139.4*A,14.9*A,9.5*A,4.2*A,1.2*A),u.fill(),dt(u,153.6*A,15.8*A,1.2*A,2.4*A,0.5*A),u.fill()}let[ls,Rr]=je(512,1083),Ji=nt(ls);function ho(){let u=Rr,_=fi;ai(u),u.textBaseline="top",u.fillStyle="rgba(233,237,255,.8)",u.font=Ct(600,10*_),u.fillText("Ice Update",16*_,31*_),lt(u,512-18*_,36*_,5*_,"rgba(233,237,255,.8)",1.2*_),u.fillStyle="rgba(233,237,255,.66)",u.fillText("Gold · XAUUSD",16*_,47*_);let A=z[k];if(u.textBaseline="bottom",u.font=Ct(600,8*_),u.fillStyle="rgba(233,237,255,.5)",A)u.fillText("Replay of real gold · "+e.dateOf(A.t),16*_,1083-9*_);Ji.needsUpdate=!0}let[fo,qs]=je(512,1083),ne=nt(fo);function Le(){let u=qs,_=fi;ai(u),u.textBaseline="top",u.fillStyle="#e9edff",u.font=Ct(800,20*_),u.fillText("Brokers",16*_,36*_),u.fillStyle="rgba(233,237,255,.66)",u.font=Ct(600,10*_),u.fillText("8 trusted brokers",16*_,62*_),ne.needsUpdate=!0}let[Te,tt]=je(512,133),at=nt(Te,!0,!1),yt="—",Be="",y="#3ee6a4",O=!0,Q=0,[K,J]=je(512,512),We=nt(K,!0,!0);function ye(){let u=J;u.clearRect(0,0,512,512),u.textAlign="center",u.textBaseline="middle",u.shadowColor="rgba(255,190,100,.7)",u.shadowBlur=16,u.font="700 25px Inter, system-ui, sans-serif",u.fillStyle="rgba(255,236,200,.9)",u.fillText("GOLD · XAUUSD",256,168),u.font="800 88px Inter, system-ui, sans-serif",u.fillStyle="#fff8ea",u.fillText(yt,256,246),u.font="700 30px Inter, system-ui, sans-serif",u.fillStyle=y,u.fillText(Be,256,312);let _=z[k].b.slice(0,Math.max(2,L)),A=Math.min(..._.map((ee)=>ee[2])),N=Math.max(..._.map((ee)=>ee[1])),le=_.length;u.shadowBlur=12,u.shadowColor=y,u.strokeStyle=y,u.lineWidth=4,u.lineJoin="round",u.beginPath(),_.forEach((ee,Me)=>{let Je=166+Me/Math.max(1,z[k].b.length-1)*180,ze=392-(ee[3]-A)/Math.max(0.01,N-A)*46;Me?u.lineTo(Je,ze):u.moveTo(Je,ze)}),u.stroke(),u.shadowBlur=0,We.needsUpdate=!0}function He(){let u=tt,_=fi;if(u.clearRect(0,0,512,133),u.textBaseline="top",u.font=Ct(800,22*_),u.fillStyle="#ffffff",u.fillText(yt,16*_,2*_),u.font=Ct(600,10*_),u.fillStyle=y,u.fillText(Be,16*_,29*_),at.needsUpdate=!0,O=!1,v)ye()}let[Ye,_t]=je(512,680),Mt=nt(Ye),Vt=[],St=C.map(([u,_],A)=>{let N=new Image,le=new ni(N);return le.colorSpace=rc,le.anisotropy=ht,N.onload=()=>{le.needsUpdate=!0;try{x.initTexture(le)}catch(ee){}jt()},N.src=I(_),Vt[A]=N,le});function jt(){let u=_t;u.clearRect(0,0,512,680),Vt.forEach((ee,Me)=>{if(!ee||!ee.complete||!ee.naturalWidth)return;let Je=Me%2*274.432,ze=Math.floor(Me/2)*179.15306666666666;u.save(),dt(u,Je,ze,237.568,142.5408,26),u.clip(),u.drawImage(ee,Je,ze,237.568,142.5408),u.restore()}),Mt.needsUpdate=!0}let[On,Mn]=je(512,123),gn=nt(On,!0,!1),fn={e:0,msg:"",dirty:!0};function bt(u=0){let _=Mn,N=s(fn.e,0,1.2),le=n(53,148,N)*3.4133333333333336,ee=n(15.5,30,Math.min(1,N))*3.4133333333333336;if(_.clearRect(0,0,512,123),dt(_,256-le/2,61.5-ee/2,le,ee,ee/2),_.fillStyle="#000",_.fill(),N>0.55){let Me=s((N-0.55)/0.4,0,1);_.globalAlpha=Me,_.textBaseline="middle";let Je=256-le/2+47.78666666666667;_.fillStyle="#f3c969",_.beginPath(),_.arc(Je,61.5,(2.2+0.6*Math.sin(u*6))*3.4133333333333336,0,Math.PI*2),_.fill(),_.font=Ct(700,29.013333333333335),_.fillText(fn.msg.startsWith("Gold")?"LIVE":"ICE",Je+20.48,62),_.fillStyle="#ffffff",_.font=Ct(600,30.720000000000002),_.textAlign="right",_.fillText(fn.msg,256+le/2-40.96,62),_.textAlign="left",_.globalAlpha=1}gn.needsUpdate=!0,fn.dirty=!1}let[di,dn]=je(384,288),cs=nt(di,!0,!1);function jn(u){let _=z[k];if(!_)return;let A=dn,N=384,le=288,ee=_.b.slice(0,L),Me=_.b.length,Je=2.526315789473684,ze=1/0,Ne=-1/0;_.b.forEach((mn)=>{ze=Math.min(ze,mn[2]),Ne=Math.max(Ne,mn[1])});let wt=(mn)=>6*Je+(Ne-mn)/(Ne-ze)*(le-12*Je),pt=N/Me;A.clearRect(0,0,N,le),A.strokeStyle="rgba(255,255,255,.07)",A.lineWidth=2;for(let mn=1;mn<4;mn++)A.beginPath(),A.moveTo(0,le*mn/4),A.lineTo(N,le*mn/4),A.stroke();ee.forEach(([mn,zi,hn,Tn],Qn)=>{let In=Qn===ee.length-1,Vn=In?u:1,cn=pt*Qn+pt/2,mi=Tn>=mn?"#3ee6a4":"#ff6a86",ir=wt(Math.min(mn,Tn)),ki=wt(Math.max(mn,Tn)),Gi=wt(hn),sr=wt(zi);A.globalAlpha=In?0.4+0.6*Vn:1,A.strokeStyle=A.fillStyle=mi,A.lineWidth=2,A.beginPath(),A.moveTo(cn,Gi),A.lineTo(cn,Gi-(Gi-sr)*Vn),A.stroke();let rr=Math.max(3,ir-ki)*Vn;A.fillRect(cn-pt*0.32,ir-rr,pt*0.64,rr),A.globalAlpha=1});let qt=ee[ee.length-1][3],mt=_.b[0][0],Yt=qt-mt;A.setLineDash([6,6]),A.strokeStyle="rgba(255,255,255,.3)",A.lineWidth=2,A.beginPath(),A.moveTo(0,wt(qt)),A.lineTo(N,wt(qt)),A.stroke(),A.setLineDash([]),cs.needsUpdate=!0;let Pn=me==null?qt:me;if(yt="$"+(Pn+(qt-Pn)*t(u)).toFixed(2),u>=1)me=qt;if(Be=(Yt>=0?"▲ +":"▼ ")+Yt.toFixed(2)+" today",y=Yt>=0?"#3ee6a4":"#ff6a86",O=!0,fn.e>0.5&&fn.msg.startsWith("Gold"))fn.msg="Gold "+yt,fn.dirty=!0}let da=3.4594594594594597,[ws,Ys]=je(512,173),ln=nt(ws);function $n(){let u=Ys,_=da;u.clearRect(0,0,512,173),dt(u,0,0,512,173,14*_),u.fillStyle="rgba(246,246,250,.96)",u.fill(),dt(u,12*_,10*_,30*_,30*_,10*_),u.fillStyle="#6a4cff",u.fill(),Jt(u,27*_,25*_,13*_,"#fff"),u.textBaseline="top",u.fillStyle="#17132a",u.font=Ct(600,10.5*_),u.fillText("Lesson 12",52*_,9*_),u.fillStyle="#6a6480",u.font=Ct(500,10*_),u.fillText("Support and resistance",52*_,22*_),dt(u,52*_,37*_,84*_,4*_,2*_),u.fillStyle="#e4e1f2",u.fill(),ln.needsUpdate=!0}let[Ni,En]=je(512,173),kn=nt(Ni,!0,!1),vi="",Zs=!1,Cp=-1;function po(u=0){let _=En,A=da;if(_.clearRect(0,0,512,173),dt(_,0,0,512,173,14*A),_.fillStyle="rgba(246,246,250,.96)",_.fill(),dt(_,12*A,10*A,30*A,30*A,10*A),_.fillStyle="#17132a",_.fill(),lt(_,27*A,25*A,8*A,"#fff",1.8*A),_.textBaseline="top",_.fillStyle="#17132a",_.font=Ct(600,10.5*A),_.fillText("Ask Ice",52*A,11*A),_.fillStyle="#6a6480",_.font=Ct(500,10*A),Zs){_.fillText("Ice is typing",52*A,25*A);let N=52*A+_.measureText("Ice is typing ").width;for(let le=0;le<3;le++){let ee=Math.max(0,Math.sin(u*7-le*0.9));_.globalAlpha=0.4+0.6*ee,_.beginPath(),_.arc(N+le*7*A,31*A-ee*2*A,1.7*A,0,Math.PI*2),_.fill()}_.globalAlpha=1}else{let N=vi;while(N.length>1&&_.measureText(N).width>90*A)N=N.slice(0,-1);_.fillText(N,52*A,25*A)}kn.needsUpdate=!0}function Rp([u,_,A,N,le]){let[ze,Ne]=je(660,120);dt(Ne,2,2,656,116,36),Ne.fillStyle="rgba(24,26,40,.95)",Ne.fill(),Ne.strokeStyle="rgba(255,255,255,.12)",Ne.lineWidth=2,Ne.stroke(),dt(Ne,24,28,64,64,20),Ne.fillStyle=u,Ne.fill();let wt=56,pt=60;if(_==="play")Jt(Ne,wt,pt,26,"#fff");else if(_==="diamond")Fn(Ne,wt,pt,28,"#fff");else lt(Ne,wt,pt,16,"#fff",4.4);return Ne.textBaseline="alphabetic",Ne.fillStyle="#f1f2ff",Ne.font=Ct(600,24),Ne.fillText(A,108,54),Ne.fillStyle="#9aa0c2",Ne.font=Ct(500,22),Ne.fillText(N,108,86),Ne.fillStyle="#8a85a0",Ne.font=Ct(500,20),Ne.textAlign="right",Ne.fillText(le,636,44),Ne.textAlign="left",nt(ze)}let bc=P.map(Rp);function Pp(){ho(),Le(),$n(),po(),jn(1),He(),jt(),bt(),P.forEach((u,_)=>{let A=Rp(u);bc[_].image=A.image,bc[_].needsUpdate=!0,A.dispose()})}if(Pp(),document.fonts&&document.fonts.ready)document.fonts.ready.then(Pp);let us=(u)=>new ct(6219775).multiplyScalar(u),wc=(u)=>new ct(16761946).multiplyScalar(u),Ut={titanium:new zn({color:9211802,metalness:1,roughness:0.3,envMapIntensity:1}),band:new zn({color:1842466,metalness:0.1,roughness:0.6}),backGlass:new zn({color:3882571,metalness:0,roughness:0.48,envMapIntensity:1.05}),bump:new zn({color:3816777,metalness:0,roughness:0.14,envMapIntensity:1.15}),lensRing:new zn({color:10790834,metalness:1,roughness:0.14,envMapIntensity:1.1}),lensGlass:new aa({color:329224,metalness:0,roughness:0.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new zn({color:131587,roughness:0.1,metalness:0,emissive:1120836,emissiveIntensity:0.5}),dark:new zn({color:328967,roughness:0.4,metalness:0}),flash:new Qt({color:new ct(16774108)}),logo:new zn({color:13948896,metalness:1,roughness:0.1,envMapIntensity:1.3,alphaMap:gi.snowMask,alphaTest:0.45}),scrA:new Qt({map:Ji}),scrB:new Qt({map:ne,transparent:!0,opacity:0,depthWrite:!1}),price:new Qt({map:at,transparent:!0,depthWrite:!1}),island:new Qt({map:gn,transparent:!0,depthWrite:!1}),mini:new Qt({map:Mt,transparent:!0,opacity:0,depthWrite:!1}),chart:new Qt({map:cs,transparent:!0,depthWrite:!1}),lesson:new Qt({map:ln,transparent:!0,depthWrite:!1}),ask:new Qt({map:kn,transparent:!0,depthWrite:!1}),bar:new Qt({map:gi.bar,transparent:!0,depthWrite:!1}),glow:new Qt({color:new ct(13221119),transparent:!0,opacity:0,blending:zt,depthWrite:!1}),glass:new zn({color:0,metalness:0,roughness:0.05,envMapIntensity:1.2,transparent:!0,depthWrite:!1,...v?{blending:zt}:{blending:Bu,blendSrc:zu,blendDst:ku}}),scan:new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new zn({color:15317321,metalness:1,roughness:0.24,envMapIntensity:1.25}),sweep:new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uS:{value:-1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}"})};Ut.glass.onBeforeCompile=(u)=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
vec3 gc=gl_FragColor.rgb;gl_FragColor.rgb=mix(gc,vec3(.3)+.26*(1.-exp(-(gc-.3)*2.2)),step(.3,gc));`)};let Pr={uGd:{value:new Zt(0,0,0,0)},uGk:{value:0},uPI:{value:new sn}},Tc=new sn;if(!v)[Ut.titanium,Ut.backGlass,Ut.bump,Ut.lensRing,Ut.logo,Ut.band].forEach((u)=>{u.onBeforeCompile=(_)=>{Object.assign(_.uniforms,Pr),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPI;varying vec3 vGp;`).replace("#include <project_vertex>",`#include <project_vertex>
vGp=(uPI*modelMatrix*vec4(transformed,1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uGd;uniform float uGk;varying vec3 vGp;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
float gR=length(vGp-uGd.xyz)+sin(vGp.y*.11+vGp.x*.07)*9.+sin(vGp.y*.27-vGp.x*.19)*5.;float gA=smoothstep(uGd.w,uGd.w-14.,gR)*uGk;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.5,.13),gA);metalnessFactor=mix(metalnessFactor,1.,gA);roughnessFactor=mix(roughnessFactor,.24,gA);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.55,.12)*exp(-pow((gR-uGd.w)/16.,2.))*1.3*uGk*step(1.,uGd.w)+vec3(.15,.055,.006)*gA*(.6+.4*sin(vGp.y*.03+vGp.x*.045+sin(vGp.x*.05-vGp.y*.021)*2.4));`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
vec3 gH=vec3(1.45,1.,.46);gl_FragColor.rgb=mix(gl_FragColor.rgb,gH*(1.-exp(-gl_FragColor.rgb/gH)),gA);`)},u.customProgramCacheKey=()=>"gold"});let Tv=new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uT:{value:0},uO:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=${v?"mix(vec3(1.,.6,.2),vec3(1.,.86,.5),.5+.5*sin(a*2.+uT*.1))":"mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1))"};
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`}),Ah={};[["up",6219775],["dn",16738984]].forEach(([u,_])=>{let A=new ct(_);Ah[u]={fill:new Qt({color:A.clone().multiplyScalar(0.9),transparent:!0,opacity:0.22,blending:zt,depthWrite:!1}),edge:new il({color:A.clone().multiplyScalar(1.6),transparent:!0,opacity:0.9,blending:zt,depthWrite:!1}),wick:new Qt({color:A.clone().multiplyScalar(1.3),transparent:!0,opacity:0.85,blending:zt,depthWrite:!1})}});let Ac={up:new zn({color:3136668,emissive:3136668,emissiveIntensity:0.45,roughness:0.35,metalness:0.25}),dn:new zn({color:15751039,emissive:15751039,emissiveIntensity:0.45,roughness:0.35,metalness:0.25})},Ui=1600,xt={pos:new Float32Array(Ui*3),vel:new Float32Array(Ui*3),col:new Float32Array(Ui*3),size:new Float32Array(Ui),alpha:new Float32Array(Ui),life:new Float32Array(Ui),max:new Float32Array(Ui),drag:new Float32Array(Ui),grav:new Float32Array(Ui),s0:new Float32Array(Ui),kind:new Float32Array(Ui),head:0,dirtyCol:!1},pa=new rn,xi={v:new vt(xt.vel,3),p:new vt(xt.pos,3),c:new vt(xt.col,3),s:new vt(xt.size,1),a:new vt(xt.alpha,1)};Object.values(xi).forEach((u)=>u.setUsage(Zi)),xt.vel=xi.v.array,xt.pos=xi.p.array,xt.col=xi.c.array,xt.size=xi.s.array,xt.alpha=xi.a.array,pa.setAttribute("position",xi.p),pa.setAttribute("color",xi.c),pa.setAttribute("size",xi.s),pa.setAttribute("alpha",xi.a),pa.setAttribute("vel",xi.v);let Eh=`attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;uniform float uRef;uniform float uFY;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;if(uRef>.5){float hh=position.y-uFY;vA*=hh>0.?exp(-hh/240.)*.4:0.;}if(vA<.015){gl_PointSize=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(90.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,Ch=`varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`,ma=new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uD:{value:te},uRes:{value:new De(800,1600)},uSt:{value:0.055},uRef:{value:0},uFY:{value:0}},vertexShader:Eh,fragmentShader:Ch}),Ip=new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uD:ma.uniforms.uD,uRes:ma.uniforms.uRes,uSt:ma.uniforms.uSt,uRef:{value:1},uFY:{value:0}},vertexShader:Eh,fragmentShader:Ch}),pl=new Li(pa,ma);pl.frustumCulled=!1,pl.renderOrder=50,pl.visible=!1,R.add(pl);let Ts=new Li(pa,Ip);Ts.frustumCulled=!1,Ts.renderOrder=49,Ts.matrixAutoUpdate=!1,Ts.visible=!1,R.add(Ts);let oi={gold:[1,0.78,0.35],cyan:[0.37,0.9,1],violet:[0.62,0.52,1],pink:[1,0.42,0.66],white:[1,1,1],green:[0.2,0.95,0.6],amber:[1,0.58,0.18],plasma:[0.62,0.68,1],fire:[1,0.4,0.07],ember:[1,0.18,0.03],mag:[1,0.28,0.8],instagram:[1,0.3,0.55],facebook:[0.2,0.55,1],youtube:[1,0.25,0.25],whatsapp:[0.2,0.9,0.45],telegram:[0.25,0.7,1]},vn={x:0,y:1,rx:0,ry:1,tx:0,ty:1,sl:0,on:!1};function ga(u,_,A,N,le,ee,Me,Je,ze,Ne=2,wt=0,pt=1.5,qt=0){if(v&&(ze===oi.cyan||ze===oi.violet||ze===oi.green||ze===oi.pink))ze=Math.random()<0.55?oi.gold:oi.amber;let mt=xt.head;xt.head=(xt.head+1)%Ui;let Yt=mt*3;xt.pos[Yt]=u,xt.pos[Yt+1]=_,xt.pos[Yt+2]=A,xt.vel[Yt]=N,xt.vel[Yt+1]=le,xt.vel[Yt+2]=ee,xt.col[Yt]=ze[0]*pt,xt.col[Yt+1]=ze[1]*pt,xt.col[Yt+2]=ze[2]*pt,xt.life[mt]=0,xt.max[mt]=Me,xt.drag[mt]=Ne,xt.grav[mt]=wt,xt.s0[mt]=Je,xt.size[mt]=Je,xt.alpha[mt]=0,xt.kind[mt]=qt,xt.dirtyCol=!0}function Jn(u,_,A={}){if(o)return;let{speed:N=320,life:le=[0.6,1.3],size:ee=[2.5,6],pal:Me=["gold","cyan","violet"],drag:Je=2.4,grav:ze=160,hdr:Ne=1.5}=A,wt=Z?Math.ceil(_*0.4):_;for(let pt=0;pt<wt;pt++){let qt=Math.random()*2-1,mt=Math.random()*Math.PI*2,Yt=Math.sqrt(1-qt*qt),Pn=N*(0.35+Math.random()*0.65);ga(u.x,u.y,u.z,Yt*Math.cos(mt)*Pn,qt*Pn,Yt*Math.sin(mt)*Pn,n(le[0],le[1],Math.random()),n(ee[0],ee[1],Math.random())*w,oi[Me[Math.random()*Me.length|0]],Je,ze,Ne)}}function Av(u){let _=0;for(let A=0;A<Ui;A++){if(xt.max[A]<=0)continue;_++,xt.life[A]+=u;let N=xt.life[A]/xt.max[A],le=A*3;if(N>=1){xt.max[A]=0,xt.alpha[A]=0,xt.size[A]=0,xt.vel[le]=xt.vel[le+1]=xt.vel[le+2]=0;continue}if(ci&&xt.kind[A]!==1){let Me=ci.x-xt.pos[le],Je=ci.y-xt.pos[le+1],ze=ci.z-xt.pos[le+2],Ne=Me*Me+Je*Je+ze*ze,wt=ci.g/(Ne+2500*w*w)*u;if(xt.vel[le]+=(Me-Je*0.9)*wt,xt.vel[le+1]+=(Je+Me*0.9)*wt,xt.vel[le+2]+=ze*wt,Ne<500*w*w){xt.life[A]=xt.max[A];continue}}let ee=Math.exp(-xt.drag[A]*u);if(xt.vel[le]=xt.vel[le]*ee-xt.grav[A]*vn.x*u,xt.vel[le+1]=xt.vel[le+1]*ee-xt.grav[A]*vn.y*u,xt.vel[le+2]*=ee,xt.pos[le]+=xt.vel[le]*u,xt.pos[le+1]+=xt.vel[le+1]*u,xt.pos[le+2]+=xt.vel[le+2]*u,xt.kind[A]===1)xt.alpha[A]=Math.min(1,N*5)*(0.45+0.45*N)*Math.min(1,(1-N)*7),xt.size[A]=xt.s0[A]*(1+N*0.5);else xt.alpha[A]=Math.min(1,N*12)*Math.pow(1-N,1.4),xt.size[A]=xt.s0[A]*(1-N*0.45)}if(_)xi.v.needsUpdate=!0,xi.p.needsUpdate=!0,xi.s.needsUpdate=!0,xi.a.needsUpdate=!0;if(xt.dirtyCol)xi.c.needsUpdate=!0,xt.dirtyCol=!1;if(pl.visible=_>0,Ts.visible=_>0&&!Z&&!(Pt&&Pt.st.on),Ts.visible)Ts.matrix.copy(Ir),Ts.matrixWorldNeedsUpdate=!0,Ip.uniforms.uFY.value=Fe}let $s={uT:{value:0},uW:{value:new Zt(-9,-9,-9,-9)},uC1:{value:pe?pe.c1:new ct},uC2:{value:pe?pe.c2:new ct}},va=new Ge(new Wt(7000,7000),new Dt({transparent:!0,depthWrite:!1,uniforms:$s,vertexShader:dv,fragmentShader:!v?pv:`uniform float uT;uniform vec4 uW;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vW;float fh(float n){return fract(sin(n*91.7)*4375.85);}void main(){float d=length(vW.xz);
      vec2 g=vW.xz/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));
      float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){wave+=exp(-pow((d-age*620.)/55.,2.))*(1.-age/2.4);}}
      vec2 li=floor(g+.5);float rz=pow(fract(vW.z/760.-uT*(.16+.2*fh(li.x))+fh(li.x+3.)),14.)*step(q.x,1.6)*step(.55,fh(li.x+8.));float rx=pow(fract(vW.x/760.+uT*(.14+.16*fh(li.y+5.))+fh(li.y)),14.)*step(q.y,1.6)*step(.7,fh(li.y+2.));float run=rz+rx;
      vec3 lc=${v?"vec3(1.,.68,.26)":"mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003))"};
      vec3 col=${v?"vec3(.007,.004,.002)+vec3(.1,.065,.025)*exp(-d*d/90000.)+lc*line*fl*(.045+wave*1.5)+lc*wave*fl*.12":"vec3(.005,.005,.012)+vec3(.05,.047,.09)*exp(-d*d/90000.)+lc*line*fl*(.2+wave*1.8+run*2.2)+lc*wave*fl*.1"};
      gl_FragColor=vec4(col,max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}`}));if(va.rotation.x=-Math.PI/2,va.renderOrder=1,R.add(va),!v)va.scale.setScalar(3.6);let Ir=new sn,Dp=new ct(16777215),li=pe?yv({renderer:x,bgCam:j,asp:Y/re}):null,Fi=pe?Mv({renderer:x,bgCam:j}):null;if(li)R.add(li.view);let Pt=pe?gv({renderer:x,scene:R,camera:ft,bgScene:S,bgCam:j,bgU:ve,sky:pe,floorU:$s,RM:Ir,still:o,water:Fi,fluid:li}):null,Lp=pe?Sv({scene:R,col:pe.c2}):null,Np={v:1},ci=null,Lt=null,Js=v?null:vv(),Sn=(u,_)=>{if(Js)Js.play(u,_)},As=(u)=>{try{if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(u)}catch(_){}};if(Pt)Pt.resize(Y*te,re*te),Pt.onHit=()=>Sn("tinkle",0.035);let Kt=new Yn;R.add(Kt);let Rh=[],Ec=[],It=(u)=>(Ec.push(u),u),nn=(u)=>(Ec.push(u),u);function ml(u,_,A,N){let le=document.createElement("canvas");le.width=u,le.height=_;let ee=le.getContext("2d");A(ee,u,_);let Me=ee.getImageData(0,0,u,_).data,Je=ee.createImageData(u,_),ze=Je.data,Ne=(wt,pt)=>Me[(Math.min(_-1,Math.max(0,pt))*u+(wt+u)%u)*4]/255;for(let wt=0;wt<_;wt++)for(let pt=0;pt<u;pt++){let qt=(Ne(pt+1,wt)-Ne(pt-1,wt))*N,mt=(Ne(pt,wt+1)-Ne(pt,wt-1))*N,Yt=Math.hypot(qt,mt,1),Pn=(wt*u+pt)*4;ze[Pn]=(-qt/Yt*0.5+0.5)*255,ze[Pn+1]=(mt/Yt*0.5+0.5)*255,ze[Pn+2]=(1/Yt*0.5+0.5)*255,ze[Pn+3]=255}return ee.putImageData(Je,0,0),nt(le,!1)}function Up(u,_,A,N,le){u.save(),u.translate(_,_),u.fillStyle="#dcdcdc",u.font=`800 ${le}px Arial, sans-serif`,u.textAlign="center",u.textBaseline="middle";for(let ee=0;ee<N.length;ee++)u.save(),u.rotate(ee/N.length*Math.PI*2),u.translate(0,-A),u.fillText(N[ee],0,0),u.restore();u.restore()}function Fp(u,_,A,N,le){for(let ee=0;ee<N;ee++){let Me=ee/N*Math.PI*2;u.fillStyle="#b4b4b4",u.beginPath(),u.arc(_+Math.cos(Me)*A,_+Math.sin(Me)*A,le,0,7),u.fill()}}let Op=null,Ev=()=>Op||(Op={front:ml(640,640,(u,_)=>{let A=_/2;u.fillStyle="#000",u.fillRect(0,0,_,_),u.save(),u.translate(A,A);for(let N=0;N<200;N++)u.rotate(Math.PI/100),u.fillStyle=N%2?"#161616":"#030303",u.fillRect(0,-1.3,A*0.7,2.6);u.restore(),u.filter="blur(1px)",u.strokeStyle="#a0a0a0",u.lineWidth=5,u.beginPath(),u.arc(A,A,A*0.71,0,7),u.stroke(),Fp(u,A,A*0.955,90,4),Up(u,A,A*0.835,"ICE UPDATE • FREE TRADING LESSONS • REAL GOLD • ",33)},6),back:ml(640,640,(u,_)=>{let A=_/2;u.fillStyle="#000",u.fillRect(0,0,_,_),u.save(),u.translate(A,A);for(let N=0;N<48;N++)u.rotate(Math.PI/24),u.fillStyle="#121212",u.beginPath(),u.moveTo(0,0),u.lineTo(A*0.7,-6),u.lineTo(A*0.7,6),u.fill();u.restore(),u.filter="blur(1.2px)",u.fillStyle="#e6e6e6",u.textAlign="center",u.textBaseline="middle",u.font="700 270px Georgia, serif",u.fillText("❄",A,A*0.96),u.strokeStyle="#a0a0a0",u.lineWidth=5,u.beginPath(),u.arc(A,A,A*0.71,0,7),u.stroke(),Fp(u,A,A*0.955,90,4),Up(u,A,A*0.835,"LEARN • PRACTISE • GROW • ICE UPDATE • ",33)},6),edge:ml(1024,8,(u,_,A)=>{for(let N=0;N<_;N++){let le=128+127*Math.sin(N/_*Math.PI*2*150);u.fillStyle=`rgb(${le},${le},${le})`,u.fillRect(N,0,1,A)}},3)}),Bp=null,zp=()=>Bp||(Bp={face:ml(256,256,(u,_)=>{u.fillStyle="#000",u.fillRect(0,0,_,_),u.filter="blur(1.5px)",u.fillStyle="#fff",u.beginPath(),u.arc(128,128,126,0,7),u.fill(),u.fillStyle="#1a1a1a",u.beginPath(),u.arc(128,128,110,0,7),u.fill(),u.strokeStyle="#707070",u.lineWidth=3,u.beginPath(),u.arc(128,128,101,0,7),u.stroke();for(let A=0;A<48;A++){let N=A/48*Math.PI*2;u.fillStyle="#888",u.beginPath(),u.arc(128+Math.cos(N)*93,128+Math.sin(N)*93,2.2,0,7),u.fill()}u.fillStyle="#f0f0f0",u.textAlign="center",u.textBaseline="middle",u.font="700 88px Georgia, serif",u.fillText("❄",128,112),u.font="800 34px Arial, sans-serif",u.fillText("ICE",128,178)},5),edge:ml(512,8,(u,_,A)=>{for(let N=0;N<_;N++){let le=128+127*Math.sin(N/_*Math.PI*2*90);u.fillStyle=`rgb(${le},${le},${le})`,u.fillRect(N,0,1,A)}},3)}),bn=(u,_)=>(u.add(_),Rh.push(_),_);function gl(u,_,A){let N=new sl,le=-u/2,ee=-_/2;return N.moveTo(le+A,ee),N.lineTo(le+u-A,ee),N.absarc(le+u-A,ee+A,A,-Math.PI/2,0,!1),N.lineTo(le+u,ee+_-A),N.absarc(le+u-A,ee+_-A,A,0,Math.PI/2,!1),N.lineTo(le+A,ee+_),N.absarc(le+A,ee+_-A,A,Math.PI/2,Math.PI,!1),N.lineTo(le,ee+A),N.absarc(le+A,ee+A,A,Math.PI,Math.PI*1.5,!1),N}function Cv(u,_,A){let N=new dc(gl(u,_,A),14),le=N.attributes.position,ee=N.attributes.uv;for(let Me=0;Me<le.count;Me++)ee.setXY(Me,le.getX(Me)/u+0.5,le.getY(Me)/_+0.5);return ee.needsUpdate=!0,N}let xa=null,_a=null,Ks=null,Cn,wn,bi,Dr,Lr=[],Xt={},vl,xl=[],mo=null,ya,Ma,hs,Sa=[],_l=[],mb=[],Nr=[],ba=null,Es=null,Cc=[],Oi=null,go=null,fs=null,js=null,vo=[],Ph=[],Rc=0,xo=10,Ih=140,kp=24,_o=[],yl=!1,Qs=null,Ur=null,wa=null,Gp=[],Ta,Ml,yo,Sl,Aa,Mo,bl,Cs,Fr,ds,Ea=20,Hp=v?60:110,Dh=Array.from({length:Hp},()=>({p:new F,v:new F,r:new F,w:new F,age:9,life:0,fy:0}));function Lh(){Rh.forEach((Qe)=>Qe.parent&&Qe.parent.remove(Qe)),Rh=[],Ec.forEach((Qe)=>Qe.dispose&&Qe.dispose()),Ec=[],w=Math.min(Y/390,re/800,1.6),oe=172*w,_e=356*w,de=15*w,Se=3.5*w,Xe=30*w,he=de/2,Kt.position.y=re*0.03,Fe=Kt.position.y-_e/2-80*w,Ir.makeTranslation(0,Fe,0).multiply(new sn().makeScale(1,-1,1)).multiply(new sn().makeTranslation(0,-Fe,0)),va.position.y=Fe,Cn=bn(Kt,new Yn),Cn.rotation.order="XZY",wn=new Yn,Cn.add(wn);let u=4*w,_=It(new Ws(gl(oe,_e,Xe),{depth:de-2*u,bevelEnabled:!0,bevelThickness:u,bevelSize:Se,bevelOffset:-Se,bevelSegments:5,curveSegments:14}));_.translate(0,0,-(de-2*u)/2),Dr=new Ge(_,[Ut.backGlass,Ut.titanium]),wn.add(Dr);let A=It(new Pi(1.4*w,1.3*w,de*0.62)),N=It(new Pi(1.3*w,1.4*w,de*0.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([Qe,Gt])=>{let Ht=new Ge(A,Ut.band);Ht.position.set(Qe*(oe/2+0.05*w),Gt*(_e/2-46*w),0),wn.add(Ht)}),[[-1,-1],[1,-1]].forEach(([Qe,Gt])=>{let Ht=new Ge(N,Ut.band);Ht.position.set(Qe*(oe/2-34*w),Gt*(_e/2+0.05*w),0),wn.add(Ht)});let le=(Qe,Gt,Ht)=>{let un=new Ge(It(new co(2.4*w,Qe*w,5.5*w,2,1*w)),Ut.titanium);un.position.set(Gt,Ht,0),wn.add(un)};le(32,oe/2+0.5*w,_e*0.16),le(22,-oe/2-0.5*w,_e*0.26),le(22,-oe/2-0.5*w,_e*0.14),le(12,-oe/2-0.5*w,_e*0.36);let ee=new Ge(It(new co(14*w,1.2*w,4*w,2,0.5*w)),Ut.dark);ee.position.set(0,-_e/2+0.2*w,0),wn.add(ee);let Me=It(new $i(0.9*w,0.9*w,1.2*w,10));for(let Qe=0;Qe<6;Qe++){let Gt=new Ge(Me,Ut.dark);Gt.position.set((18+Qe*3.4)*w,-_e/2+0.2*w,0),wn.add(Gt);let Ht=Gt.clone();Ht.position.x*=-1,wn.add(Ht)}let Je=oe-2*Se,ze=_e-2*Se,Ne=Xe-Se,wt=It(Cv(Je,ze,Ne)),pt=(Qe)=>_e/2-Se-Qe*w;Xt.A=new Ge(wt,Ut.scrA),Xt.A.position.z=he+0.2*w,wn.add(Xt.A),Xt.B=new Ge(wt,Ut.scrB),Xt.B.position.z=he+0.3*w,Xt.B.renderOrder=2,wn.add(Xt.B);let qt=Je*133/512;Xt.price=new Ge(It(new Wt(Je,qt)),Ut.price),Xt.price.position.set(0,pt(60)-qt/2,he+0.35*w),Xt.price.renderOrder=2,wn.add(Xt.price);let mt=Je*0.84*680/512;if(Xt.mini=new Ge(It(new Wt(Je*0.84,mt)),Ut.mini),Xt.mini.position.set(0,pt(84)-mt/2,he+0.4*w),Xt.mini.renderOrder=3,wn.add(Xt.mini),Xt.island=new Ge(It(new Wt(150*w,36*w)),Ut.island),Xt.island.position.set(0,pt(17),he+0.45*w),Xt.island.renderOrder=4,wn.add(Xt.island),Xt.scan=new Ge(wt,Ut.scan),Xt.scan.position.z=he+0.5*w,Xt.scan.renderOrder=5,wn.add(Xt.scan),Xt.glow=new Ge(wt,Ut.glow),Xt.glow.position.z=he+0.55*w,Xt.glow.renderOrder=5,wn.add(Xt.glow),Xt.glass=new Ge(wt,Ut.glass),Xt.glass.position.z=he+1.9*w,Xt.glass.renderOrder=12,wn.add(Xt.glass),Xt.sweep=new Ge(wt,Ut.sweep),Xt.sweep.position.z=he+2*w,Xt.sweep.renderOrder=13,wn.add(Xt.sweep),!v)xa=new Yn,wn.add(xa),[Xt.A,Xt.B,Xt.price,Xt.mini,Xt.island,Xt.scan,Xt.glow,Xt.glass,Xt.sweep].forEach((Qe)=>xa.add(Qe)),_a=bv({G:It,M:nn,MAT:Ut,shell:wn,front:xa,k:w,PW:oe,PH:_e,D:de,BS:Se,RAD:Xe,zS:he,rrShape:gl,scrGeo:wt,mkC:je,ctex:nt,snowflake:lt});Lr=[["chart",152,114,161,Ut.chart],["lesson",148,50,253.5,Ut.lesson],["ask",148,50,311.5,Ut.ask]].map(([Qe,Gt,Ht,un,an],Hn)=>{let ti=Gt*w,Wi=Ht*w,Ei=new Yn;Ei.position.set(0,pt(un),he+(0.8+Hn*0.25)*w);let Qi=new Ge(It(new Wt(ti,Wi)),an);Qi.renderOrder=6+Hn,Ei.add(Qi),Cn.add(Ei);let Vi=null;if(Hn)Vi=new Ge(It(new Wt(ti*1.15,Wi*1.5)),nn(new Qt({map:ha,transparent:!0,opacity:0,depthWrite:!1}))),Vi.position.set(0,pt(un)-4*w,he+0.42*w),Vi.renderOrder=3,Cn.add(Vi);return{grp:Ei,mesh:Qi,w:ti,h:Wi,shadow:Vi,i:Hn}});let Yt=84*w,Pn=It(new Wt(Yt,4*w));Pn.translate(Yt/2,0,0),vl=new Ge(Pn,Ut.bar),vl.position.set(-74*w+52*w,25*w-39*w,0.3*w),vl.renderOrder=10,Lr[1].grp.add(vl);let pi=-de/2,mn=new Yn;mn.position.set(oe/2-47*w,_e/2-47*w,pi),wn.add(mn);let zi=It(new Ws(gl(70*w,70*w,22*w),{depth:1.2*w,bevelEnabled:!0,bevelThickness:1.4*w,bevelSize:1.4*w,bevelOffset:-1.4*w,bevelSegments:4,curveSegments:12}));zi.translate(0,0,-2.6*w),mn.add(new Ge(zi,Ut.bump));let hn=-4*w,Tn=It(new $i(10.5*w,10.5*w,2.4*w,40));Tn.rotateX(Math.PI/2);let Qn=It(new is(8.3*w,40)),In=It(new is(3.4*w,28)),Vn=It(new is(3*w,24)),cn=It(new is(1*w,12));[[12,12],[-14,12],[12,-14]].forEach(([Qe,Gt])=>{let Ht=new Ge(Tn,Ut.lensRing);Ht.position.set(Qe*w,Gt*w,hn-1.2*w),mn.add(Ht);let un=new Ge(Qn,Ut.lensGlass);un.position.set(Qe*w,Gt*w,hn-2.45*w),un.rotation.y=Math.PI,mn.add(un);let an=new Ge(In,Ut.pupil);an.position.set(Qe*w,Gt*w,hn-2.5*w),an.rotation.y=Math.PI,mn.add(an)});let mi=new Ge(It(new is(3.6*w,24)),Ut.flash);mi.position.set(-14*w,-6*w,hn-0.1*w),mi.rotation.y=Math.PI,mn.add(mi);let ir=new Ge(Vn,Ut.dark);ir.position.set(-14*w,-18*w,hn-0.1*w),ir.rotation.y=Math.PI,mn.add(ir);let ki=new Ge(cn,Ut.dark);ki.position.set(-1*w,-1*w,hn-0.1*w),ki.rotation.y=Math.PI,mn.add(ki);let Gi=new Ge(It(new Wt(42*w,42*w)),Ut.logo);Gi.position.set(0,-14*w,pi-0.15*w),Gi.rotation.y=Math.PI,wn.add(Gi),bi=bn(R,wn.clone(!0)),bi.matrixAutoUpdate=!1,bi.visible=!Z,Aa=bn(R,new Ge(It(new Wt(oe*2.2,oe*0.9)),nn(new Qt({map:ha,transparent:!0,opacity:0.6,depthWrite:!1})))),Aa.rotation.x=-Math.PI/2,Aa.position.set(0,Fe+0.5,0),Aa.renderOrder=3,Mo=bn(R,new Ge(It(new Wt(oe*3.4,oe*1.4)),nn(new Qt({map:Ii,color:new ct(10463487).multiplyScalar(0.35),transparent:!0,opacity:0.8,blending:zt,depthWrite:!1})))),Mo.rotation.x=-Math.PI/2,Mo.position.set(0,Fe+0.8,0),Mo.renderOrder=4;let sr=re*1.5,rr=oe*1.9;bl=bn(R,new Ge(It(new uc(rr,sr,48,1,!0)),nn(new Dt({transparent:!0,depthWrite:!1,blending:zt,side:Ln,uniforms:{uO:{value:1},uH:{value:sr}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),bl.position.set(0,Fe+sr/2,-40*w),bl.renderOrder=8;let hi=300,ei=new Float32Array(hi*3),Hi=new Float32Array(hi);for(let Qe=0;Qe<hi;Qe++)ei[Qe*3]=(Math.random()-0.5)*Y*1.2,ei[Qe*3+1]=Fe+Math.random()*re*1.4,ei[Qe*3+2]=(Math.random()-0.5)*900,Hi[Qe]=Math.random();let Yr=It(new rn);Yr.setAttribute("position",new vt(ei,3)),Yr.setAttribute("seed",new vt(Hi,1)),Cs=bn(R,new Li(Yr,nn(new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uT:{value:0},uF:{value:new F(0,0,0)},uFS:{value:0},uS:{value:1.6*te},uFY:{value:Fe},uHt:{value:re*1.4},uR:{value:rr},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),Cs.frustumCulled=!1,Cs.renderOrder=9;let Do=9,Lo=new Float32Array(Do*3),Xn=new Float32Array(Do);for(let Qe=0;Qe<Do;Qe++)Lo[Qe*3]=(Qe%2?1:-1)*Y*(0.25+Math.random()*0.35),Lo[Qe*3+1]=(Math.random()-0.3)*re*0.9,Lo[Qe*3+2]=450+Math.random()*350,Xn[Qe]=Math.random();let Bn=It(new rn);Bn.setAttribute("position",new vt(Lo,3)),Bn.setAttribute("seed",new vt(Xn,1)),Fr=bn(R,new Li(Bn,nn(new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uT:{value:0},uS:{value:70*te},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),Fr.frustumCulled=!1,Fr.renderOrder=40;let ar=Math.max(Y,re)*1.1;if(yo=bn(Kt,new Ge(It(new Wt(ar,ar)),nn(new Qt({map:Ii,color:new ct(6969560).multiplyScalar(0.42),transparent:!0,opacity:0.8,blending:zt,depthWrite:!1})))),yo.position.z=-320*w,Sl=bn(Kt,new Ge(It(new Wt(oe/0.906,_e/0.955)),nn(new Qt({map:gi.phoneFrame,color:us(1.3),transparent:!0,opacity:0,blending:zt,depthWrite:!1})))),Sl.position.z=30*w,xl=[],mo=null,ya=Ma=hs=null,U){let Qe=U.b.slice(-16),Gt=Qe.length,Ht=1/0,un=-1/0;Qe.forEach((Ze)=>{Ht=Math.min(Ht,Ze[2]),un=Math.max(un,Ze[1])}),$e=190*w;let an=$e/(un-Ht),Hn=_e-50*w,ti=Hn/Gt,Wi=Math.min(15*w,ti*0.7),Ei=8*w;ya=new Ge(wt,nn(new Qt({map:Ii,color:us(0.8),transparent:!0,opacity:0,blending:zt,depthWrite:!1}))),ya.position.z=he+1*w,ya.renderOrder=13,Cn.add(ya),Ma=new Ge(It(new Wt(oe-26*w,Hn)),nn(new Qt({map:gi.holoFrame,color:us(0.8),transparent:!0,opacity:0,blending:zt,depthWrite:!1,side:Ln}))),Ma.renderOrder=14,Cn.add(Ma);let Qi=It(new Pi(1,1,1)),Vi=It(new ah(Qi));Qe.forEach(([Ze,Tt,Ft,Et],Nt)=>{let Dn=Et>=Ze?Ah.up:Ah.dn,Di=(Math.min(Ze,Et)-Ht)*an,cr=Math.max(3*w,Math.abs(Et-Ze)*an),Dl=Math.max(2,(Tt-Ft)*an),ur=new Yn;ur.position.set(0,ti*(Nt+0.5)-Hn/2,he+1*w),ur.scale.z=0.001,ur.visible=!1;let Kr=new Ge(Qi,Dn.fill);Kr.scale.set(Wi,Wi,cr),Kr.position.z=Ei+Di+cr/2,Kr.renderOrder=15;let Ba=new cc(Vi,Dn.edge);Ba.scale.copy(Kr.scale),Ba.position.copy(Kr.position),Ba.renderOrder=16;let za=new Ge(Qi,Dn.wick);za.scale.set(1.6*w,1.6*w,Dl),za.position.z=Ei+((Tt+Ft)/2-Ht)*an,za.renderOrder=15,ur.add(Kr,Ba,za),Cn.add(ur);let ka={grp:ur,i:Nt,top:Ei+(Tt-Ht)*an,up:Et>=Ze,g:0,popped:!1,hop:0,b:[Ze,Tt,Ft,Et]};if(xl.push(ka),Tt===un)mo=ka});let xs=120,Ls=new Float32Array(xs*3),ae=new Float32Array(xs);for(let Ze=0;Ze<xs;Ze++)Ls[Ze*3]=(Math.random()-0.5)*(Je-20*w),Ls[Ze*3+1]=(Math.random()-0.5)*(_e-60*w),ae[Ze]=Math.random();let st=It(new rn);st.setAttribute("position",new vt(Ls,3)),st.setAttribute("seed",new vt(ae,1)),hs=new Li(st,nn(new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uT:{value:0},uH:{value:$e},uZ0:{value:he+2*w},uOp:{value:0},uS:{value:2.6*w*te},uC:{value:us(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),hs.frustumCulled=!1,hs.visible=!1,hs.renderOrder=17,Cn.add(hs),r("hiv").textContent="$"+un.toFixed(2),r("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${e.dateOf(U.t)}.`}ue=Math.min(330,Y*0.86);let Il=ue*120/660;_l=bc.map((Qe,Gt)=>{let Ht=bn(Kt,new Ge(It(new Wt(ue,Il)),nn(new Qt({map:Qe,transparent:!0,opacity:0,depthWrite:!1,side:Ln}))));return Ht.renderOrder=30+Gt,Ht.visible=!1,{m:Ht,i:Gt,flip:0,z:0}}),W=116*w,kt=W*0.6,ut=Math.min(140*w,Y*0.33),Sa=C.map(([Qe,Gt,Ht],un)=>{let an=bn(Kt,new Yn);an.visible=!1,an.rotation.order="YXZ";let Hn=new Ge(It(new Wt(W/0.875,kt/0.8)),nn(new Qt({map:gi.cardFrame,color:us(1.2),transparent:!0,opacity:0,blending:zt,depthWrite:!1})));Hn.position.z=-0.6*w,an.add(Hn);let ti=new Ge(It(new Wt(W,kt)),nn(new Qt({map:St[un],alphaMap:gi.roundA,transparent:!0})));return ti.userData.url=Ht,an.add(ti),{grp:an,card:ti,glow:Hn,i:un,n:Qe,u:Ht}}),Ta=bn(Kt,new Ge(It(new rl(ut*1.2,0.8*w,8,200)),nn(new Qt({color:us(1.3),transparent:!0,opacity:0,blending:zt,depthWrite:!1})))),Ta.rotation.x=Math.PI/2,Ml=bn(Kt,new Ge(It(new Wt(ut*3.4,ut*3.4)),nn(new Qt({map:Ii,color:us(0.3),transparent:!0,opacity:0,blending:zt,depthWrite:!1})))),Ml.rotation.x=-Math.PI/2,Nr=[];for(let Qe=0;Qe<8;Qe++){let Gt=Qe%3!==1,Ht=(16+Qe*7%20)*w,un=9*w,an=bn(Kt,new Yn);an.add(new Ge(It(new Pi(un,Ht,un)),Gt?Ac.up:Ac.dn),new Ge(It(new Pi(1.5*w,Ht+14*w,1.5*w)),Gt?Ac.up:Ac.dn)),Nr.push({grp:an,i:Qe,col:Gt?oi.green:oi.pink,sp:0.7+Qe%3*0.15,dead:0,sv:1,svv:0,yo:(Qe*37%60-30)*w,hist:[]})}let Zr=8*Ea,$r=It(new rn);Es={p:new vt(new Float32Array(Zr*3),3),c:new vt(new Float32Array(Zr*3),3),s:new vt(new Float32Array(Zr),1),a:new vt(new Float32Array(Zr),1)},Object.values(Es).forEach((Qe)=>Qe.setUsage(Zi)),Nr.forEach((Qe)=>{for(let Gt=0;Gt<Ea;Gt++){let Ht=(Qe.i*Ea+Gt)*3;Es.c.array[Ht]=Qe.col[0]*1.3,Es.c.array[Ht+1]=Qe.col[1]*1.3,Es.c.array[Ht+2]=Qe.col[2]*1.3}}),$r.setAttribute("position",Es.p),$r.setAttribute("color",Es.c),$r.setAttribute("size",Es.s),$r.setAttribute("alpha",Es.a),ba=bn(R,new Li($r,nn(new Dt({transparent:!0,depthWrite:!1,blending:zt,uniforms:{uD:{value:te}},vertexShader:Eh,fragmentShader:Ch})))),ba.frustumCulled=!1,ba.renderOrder=45,Cc=[0,1,2].map(()=>{let Qe=bn(Kt,new Ge(It(new rl(1,0.012,8,96)),nn(new Qt({color:us(2),transparent:!0,opacity:0,blending:zt,depthWrite:!1}))));return Qe.visible=!1,Qe}),Qs=bn(Kt,new Ge(It(new Wt(1,1)),nn(new Qt({map:Ii,color:new ct(1,0.96,1).multiplyScalar(1.2),transparent:!0,opacity:0,blending:zt,depthWrite:!1})))),Qs.position.z=60*w,Qs.renderOrder=60;let or=Math.min(Y,re)*1.9;Ur=bn(Kt,new Ge(It(new Wt(or,or)),Tv)),Ur.position.z=-140*w,Ur.renderOrder=-2;let lr=It(new rn);lr.setAttribute("position",new vt(new Float32Array(72),3)),lr.attributes.position.setUsage(Zi),wa=new cc(lr,nn(new il({color:us(1.6),transparent:!0,opacity:0,blending:zt,depthWrite:!1}))),wa.frustumCulled=!1,wa.renderOrder=11,Cn.add(wa),Gp=[0,1,2].map(()=>{let Qe=new Ge(It(new eo(oe*0.47,oe*0.5,72)),nn(new Qt({color:us(1.3),transparent:!0,opacity:0,blending:zt,depthWrite:!1})));return Qe.position.z=he+1.5*w,Qe.renderOrder=14,Qe.visible=!1,Cn.add(Qe),Qe});let Jr=zp(),Fa=nn(Ut.coin.clone()),No=nn(Ut.coin.clone());if(Fa.normalMap=Jr.edge,No.normalMap=Jr.face,No.roughness=0.2,ds=bn(Kt,new Hs(It(new $i(1,1,0.16,48)),[Fa,No,No],Hp)),ds.instanceMatrix.setUsage(Zi),ds.visible=!1,ds.frustumCulled=!1,v){if(wn.traverse((qn)=>qn.layers.set(1)),bi)bi.traverse((qn)=>qn.layers.set(1));let Qe=Math.min(Y*0.32,136*w),Gt=Qe*0.17;Ih=Qe,kp=Gt,Oi=bn(Cn,new Yn);let Ht=Ev(),un=nn(new aa({color:14921029,metalness:1,roughness:0.26,envMapIntensity:0.95,clearcoat:0.15,clearcoatRoughness:0.35})),an=nn(un.clone());an.side=Ln,an.roughness=0.2;let Hn=nn(un.clone());Hn.normalMap=Ht.front,Hn.roughness=0.32;let ti=nn(un.clone());ti.normalMap=Ht.back,ti.roughness=0.32;let Wi=nn(un.clone());Wi.normalMap=Ht.edge,Wi.roughness=0.22;let Ei=new Ge(It(new $i(Qe,Qe,Gt*0.7,180,1,!0)),Wi);Ei.rotation.x=Math.PI/2,Oi.add(Ei);let Qi=It(new fc([[Qe*0.85,0],[Qe*0.872,Gt*0.12],[Qe*0.93,Gt*0.165],[Qe*0.985,Gt*0.13],[Qe,Gt*0.05],[Qe,0]].map(([qn,Ci])=>new De(qn,Ci)),180)),Vi=new Ge(Qi,an);Vi.rotation.x=Math.PI/2,Vi.position.z=Gt*0.35,Oi.add(Vi);let xs=new Ge(Qi,an);xs.rotation.x=-Math.PI/2,xs.position.z=-Gt*0.35,Oi.add(xs);let Ls=It(new is(Qe*0.86,160)),ae=new Ge(Ls,Hn);ae.position.z=Gt*0.35,Oi.add(ae);let st=new Ge(Ls,ti);st.position.z=-Gt*0.35,st.rotation.y=Math.PI,Oi.add(st);let Ze=new Ge(It(new Wt(Qe*1.3,Qe*1.3)),nn(new Qt({map:We,transparent:!0,depthWrite:!1,toneMapped:!1})));Ze.position.z=Gt*0.35+0.7*w,Ze.renderOrder=6,Oi.add(Ze);let Tt=new Ge(It(new $i(Qe,Qe,Gt,32)),nn(new Qt({visible:!1})));Tt.rotation.x=Math.PI/2,Oi.add(Tt),Dr=Tt,go=bn(R,Oi.clone(!0)),go.matrixAutoUpdate=!1,go.visible=!Z;let Ft=z[0],Et=Ft.b.map((qn,Ci)=>({c:qn[3],t:Ft.t+Ci*300000})).filter((qn,Ci)=>Ci%4===0),Nt=Math.min(...Et.map((qn)=>qn.c)),Dn=Math.max(...Et.map((qn)=>qn.c)),Di=Et.length,cr=Math.min(Y*0.9,620*w),Dl=cr/Di;xo=Dl*0.4;let ur=xo*0.56,Kr=Fe-Kt.position.y;Rc=60*w,vo=[],Et.forEach((qn,Ci)=>{let hr=3+Math.round((qn.c-Nt)/(Dn-Nt||1)*14);for(let Ll=0;Ll<hr;Ll++)vo.push({i:Ci,j:Ll,x:-cr/2+Dl*(Ci+0.5),y:Kr+ur*(Ll+0.5),top:Ll===hr-1,landed:!1,rot:Math.random()*6.28})}),vo.slice().sort((qn,Ci)=>qn.j-Ci.j||qn.i-Ci.i).forEach((qn,Ci,hr)=>qn.k=Ci/hr.length);let Ba=zp(),za=nn(un.clone()),ka=nn(un.clone());za.normalMap=Ba.edge,ka.normalMap=Ba.face,ka.roughness=0.3,fs=bn(Kt,new Hs(It(new $i(xo,xo,ur*0.92,40)),[za,ka,ka],vo.length)),fs.instanceMatrix.setUsage(Zi),fs.frustumCulled=!1,fs.visible=!1,js=bn(R,new Hs(fs.geometry,fs.material,vo.length)),js.instanceMatrix=fs.instanceMatrix,js.matrixAutoUpdate=!1,js.frustumCulled=!1,js.visible=!1;let ff=document.getElementById("stacks");if(Ph=[],ff)ff.innerHTML="",Ph=Et.map((qn,Ci)=>{let hr=document.createElement("div");return hr.className="tm",hr.textContent=new Date(qn.t).toISOString().slice(11,16),ff.appendChild(hr),{el:hr,x:-cr/2+Dl*(Ci+0.5)}});let bm=document.getElementById("src");if(bm)bm.textContent=`Real gold price · ${e.dateOf(Ft.t)} · ${new Date(Et[0].t).toISOString().slice(11,16)}–${new Date(Et[Di-1].t).toISOString().slice(11,16)} GMT`;ye()}let Ds=46*w,Oa=It(new Ws(gl(Ds,Ds,Ds*0.24),{depth:6*w,bevelEnabled:!0,bevelThickness:2*w,bevelSize:2*w,bevelSegments:4,curveSegments:10})),hf=It(new Wt(Ds,Ds));if(Oa.translate(0,0,-3*w),_o=X.map((Qe,Gt)=>{let Ht=bn(Kt,new Yn);Ht.visible=!1;let un=new Ge(Oa,nn(new aa({color:new ct(Qe.color).multiplyScalar(0.6),metalness:0.25,roughness:0.3,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.15}))),an=new Ge(hf,nn(new aa({map:Rv(Qe),roughness:0.2,metalness:0,clearcoat:1,clearcoatRoughness:0.03,transparent:!0,envMapIntensity:0.9})));an.position.z=5.3*w,un.userData.url=an.userData.url=Qe.url,Ht.add(un,an);let Hn=bn(R,Ht.clone(!0));return Hn.matrixAutoUpdate=!1,Hn.visible=!1,{k:Qe.k,url:Qe.url,grp:Ht,side:un,face:an,mir:Hn,a:0,t0:0,popped:!1}}),pe)pe.build({add:bn,G:It,M:nn,root:Kt,phoneRoot:Cn,PW:oe,PH:_e,k:w,RAD:Xe,D:de,floorY:Fe-Kt.position.y});if(Pt){if(Pt.build({add:bn,G:It,M:nn,shell:wn,front:xa,scrGeo:wt,PH:_e,D:de,zS:he,k:w}),Fi.build(w,s(Ee()*Math.tan(20*c)*Y/re*1.35,300*w,950*w)),$s.uWB.value.copy(Fi.box),$s.uWPx.value.copy(Fi.px),Lt)Lt.build({add:bn,G:It,M:nn,scrGeo:wt,front:xa,zS:he,glowTex:Ii});Ks=new Ge(wt,nn(new Dt({transparent:!0,depthWrite:!1,uniforms:{uC:{value:new Zt},uT:{value:0},uS:{value:new De(oe-2*Se,_e-2*Se)},uK:{value:w}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec4 uC;uniform float uT;uniform vec2 uS;uniform float uK;varying vec2 vUv;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
        float hh(vec2 q){vec2 w=q*.034/uK;for(int i=0;i<4;i++){float j=float(i);w+=vec2(sin(w.y*1.5+uT*(.9-.13*j)+j*2.1),cos(w.x*1.4-uT*(.7+.11*j)+j*1.3))*(.72-.1*j);}return (.5+.5*sin(w.x*1.1+w.y*.8))*.8;}
        void main(){vec2 p=(vUv-.5)*uS;float n=vn(p*.05/uK+vec2(0.,uT*.6));float d=length(p-uC.xy)+n*26.*uK;float a=smoothstep(uC.w,uC.w-10.*uK,d)*smoothstep(uC.w-190.*uK,uC.w-95.*uK,d+vn(vec2(p.x*.09/uK,1.))*70.*uK);if(a<.01)discard;
          vec2 e=vec2(2.2*uK,0.);float g0=hh(p),gx=hh(p+e)-g0,gy=hh(p+e.yx)-g0;vec3 N=normalize(vec3(-gx,-gy,.10)),r=reflect(vec3(0.,0.,-1.),N);                        // liquid metal: it mirrors a studio with a big light above and one at the side
          float ev=.05+.34*smoothstep(-.5,.9,r.y)+1.15*smoothstep(.5,.62,r.y)*smoothstep(.97,.85,r.y)+.8*smoothstep(.42,.5,r.x)*smoothstep(.86,.74,r.x)+.25*smoothstep(-.5,-.62,r.x);
          vec3 c=vec3(1.,.5,.085)*ev*.74+vec3(1.,.84,.55)*pow(min(ev,1.4),5.)*.13+vec3(1.,.5,.1)*exp(-pow((d-uC.w)/(6.*uK),2.))*.7;gl_FragColor=vec4(c,a);}`}))),Ks.position.z=he+2.1*w,Ks.renderOrder=15,Ks.visible=!1,xa.add(Ks)}am()}function Rv(u){let _=document.createElement("canvas");_.width=_.height=256;let A=_.getContext("2d"),N=nt(_),le=(Me)=>{if(A.clearRect(0,0,256,256),A.save(),dt(A,0,0,256,256,60),A.clip(),u.bg.indexOf("gradient")>=0){let ze=A.createLinearGradient(0,256,256,0);[["#feda75",0],["#fa7e1e",0.25],["#d62976",0.5],["#962fbf",0.75],["#4f5bd5",1]].forEach(([Ne,wt])=>ze.addColorStop(wt,Ne)),A.fillStyle=ze}else A.fillStyle=u.bg;A.fillRect(0,0,256,256);let Je=A.createLinearGradient(0,0,0,256);if(Je.addColorStop(0,"rgba(255,255,255,.2)"),Je.addColorStop(0.45,"rgba(255,255,255,0)"),Je.addColorStop(1,"rgba(0,0,0,.12)"),A.fillStyle=Je,A.fillRect(0,0,256,256),Me){let ze=u.full?22:58;A.drawImage(Me,ze,ze,256-2*ze,256-2*ze)}A.restore(),N.needsUpdate=!0};le(null);let ee=new Image;return ee.onload=()=>le(ee),ee.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256" color="'+u.fg+'">'+u.svg+"</svg>"),N}let Pv=0,So=0,ps=0,Nh=0;function Rs(u=0.55,_=3.1,A=null){if(o||!Cc.length)return;let N=Cc[Pv++%Cc.length];if(N.visible=!0,N.position.set(0,-So,30*w),A)N.material.color.copy(A);else N.material.color.copy(v?wc(2.1):us(2));gsap.fromTo(N.scale,{x:oe*u,y:oe*u,z:oe*u},{x:oe*_,y:oe*_,z:oe*_,duration:1.15,ease:"power2.out",overwrite:!0}),gsap.fromTo(N.material,{opacity:0.85},{opacity:0,duration:1.15,ease:"power2.out",overwrite:!0,onComplete:()=>N.visible=!1})}function Ca(){let u=$s.uW.value;u.set(performance.now()/1000,u.x,u.y,u.z)}function Pc(u=3,_=null){if(o||!Qs)return;if(Qs.position.y=-So,_)Qs.material.color.copy(_);else Qs.material.color.setRGB(1.2,1.152,1.2);gsap.fromTo(Qs.scale,{x:1,y:1},{x:oe*u,y:oe*u,duration:0.6,ease:"power2.out",overwrite:!0}),gsap.fromTo(Qs.material,{opacity:0.7},{opacity:0,duration:0.75,ease:"power2.out",overwrite:!0})}let wl=()=>{if(!o)gsap.fromTo(Ut.sweep.uniforms.uS,{value:-0.25},{value:1.25,duration:0.9,ease:"power2.inOut",overwrite:!0})},Rt=new F,Or=new F,er=new F,Uh=(u=0.07,_=0.38,A=0.7,N=0.12)=>{if(Pt&&!o)gsap.killTweensOf(Pt.st),Pt.st.ts=1,gsap.timeline().to(Pt.st,{ts:u,duration:0.09,delay:N}).to(Pt.st,{ts:1,duration:A,delay:_,ease:"power2.in"})},Br=new F,bo=new F;function Fh(u,_=1.7,A=0.34){if(!Pt||o)return;Cn.updateMatrixWorld();for(let N=0;N<u;N++){let le=Math.random()<0.5?-1:1;if(Br.set(le*oe/2,(Math.random()-0.5)*_e*0.9,0),Cn.localToWorld(Br),N%3===2)bo.set(Br.x+le*oe*(0.2+Math.random()*0.7),Fe,Br.z+(Math.random()-0.4)*oe),Pt.ripple(bo.x,bo.z,1);else bo.set(Br.x+le*oe*(0.35+Math.random()*0.6)*_*0.8,Br.y+(Math.random()-0.4)*_e*0.5,Br.z+(Math.random()-0.5)*oe);Pt.arc(Br,bo,A*(0.7+Math.random()*0.6),N*0.045),Jn(bo,8,{speed:150,life:[0.25,0.6],size:[1.6,3.4],pal:["cyan","white"],grav:60})}Sn("zap",0.1)}let Wp=0,Ki={x:null,v:[0,0,0,0,0,0]},ms=(u,_)=>{if(!o)Ki.v[u]+=_};function Iv(u){if(Pt)Fh(4),Sn("whoosh"),Sn("boom",0.4),ms(0,(Math.random()<0.5?-1:1)*70),ms(4,0.9);ps=Math.max(ps,0.9),Rs(),Ca(),wl(),Jn(u,150,{speed:420,life:[0.55,1.3],size:[2.2,5.8],pal:["gold","cyan","violet","white"],drag:2.5,grav:90})}function Dv(u){if(o)return;let _=Z?80:200,A=Math.max(Y,re);for(let N=0;N<_;N++){let le=Math.random()*2-1,ee=Math.random()*Math.PI*2,Me=Math.sqrt(1-le*le),Je=A*(0.55+Math.random()*0.35),ze=Me*Math.cos(ee),Ne=le,wt=Me*Math.sin(ee)*0.5;ga(u.x+ze*Je,u.y+Ne*Je,u.z+wt*Je,-ze*Je/0.62,-Ne*Je/0.62,-wt*Je/0.62,0.62,(2+Math.random()*2.6)*w,oi[["cyan","violet","white","gold"][N%4]],0,0,1.6,1)}}function Lv(u){if(Pt)Uh(0.055,0.42,0.8,0.13),Pt.shatter(u,100,{w:oe,h:_e,speed:760,size:[5,21],up:170,lite:Z}),Sn("boom"),Sn("crack"),gsap.delayedCall(0.1,()=>Fh(5,2)),ms(4,1.6);Pc(3.2),Rs(0.4,3.6),ps=1.6,gsap.delayedCall(0.14,()=>Rs(0.3,2.7,wc(2.2))),Ca(),wl(),Jn(u,320,{speed:560,life:[0.8,1.8],size:[2.2,6.5],pal:["gold","cyan","violet","white","pink"],drag:1.9,grav:110,hdr:1.6})}function Nv(){[[0,["gold","white"]],[0.45,["cyan","violet"]],[0.9,["pink","gold"]],[1.35,["violet","cyan","white"]]].forEach(([u,_])=>gsap.delayedCall(u,()=>{er.set((Math.random()-0.5)*Y*0.6,Kt.position.y+re*(0.1+Math.random()*0.22),(Math.random()-0.5)*200),Jn(er,150,{speed:430,life:[1.1,2.1],size:[2.2,5.5],pal:_,drag:1.5,grav:170,hdr:1.6})}))}function Oh(u,_){for(let A=0;A<u;A++){if(v){let le=Math.random()*Math.PI*2;Rt.set(Math.cos(le)*Ih,Math.sin(le)*Ih,(Math.random()-0.5)*kp)}else if(Math.random()<0.5)Rt.set((Math.random()<0.5?-1:1)*oe/2,(Math.random()-0.5)*_e,(Math.random()-0.5)*de);else Rt.set((Math.random()-0.5)*oe,(Math.random()<0.5?-1:1)*_e/2,(Math.random()-0.5)*de);Cn.localToWorld(Rt),Or.copy(Rt).sub(er.set(0,Kt.position.y-So,0)).normalize();let N=90+Math.random()*140;ga(Rt.x,Rt.y,Rt.z,Or.x*N,Or.y*N+30,Or.z*N,0.5+Math.random()*0.5,(1.8+Math.random()*2.6)*w,oi[_[Math.random()*_.length|0]],2.5,60,1.5)}}setInterval(()=>{let u=k;if(++L>z[k].b.length)k=(k+1)%z.length,L=6,me=null;if(k!==u)ho();Re=performance.now(),ie=0;let _=z[k].b,A=_[L-1][3]>=(_[L-2]||_[L-1])[3];if(!o)gsap.fromTo(Ut.price.color,A?{r:0.55,g:1,b:0.8}:{r:1,g:0.55,b:0.65},{r:1,g:1,b:1,duration:0.9,overwrite:!0})},o?4000:700);let Ic="“Why did gold go up today?”",Bh=0,Tl=0,Al=0;function Uv(u){if(o){if(vi!==Ic)vi=Ic,Zs=!1,po();return}if(u<Tl){if(Zs&&Math.floor(u*10)!==Cp)Cp=Math.floor(u*10),po(u);return}if(Al===0){if(vi=Ic.slice(0,++Bh),Zs=!1,po(u),Tl=u+0.06,Bh>=Ic.length)Al=1,Tl=u+1.3}else if(Al===1)Zs=!0,po(u),Al=2,Tl=u+2.2;else Zs=!1,Bh=0,Al=0,vi="",po(u),Tl=u+0.3}let Vp={f:0.62};if(!o)gsap.fromTo(Vp,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function Dc(u){if(o)return;fn.msg=u,gsap.killTweensOf(fn),gsap.timeline().to(fn,{e:1,duration:0.6,ease:"back.out(1.7)",onUpdate:()=>fn.dirty=!0}).to(fn,{e:0,duration:0.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>fn.dirty=!0})}if(!o)setInterval(()=>{if(!document.hidden)Dc("Gold "+yt)},8000);let Gn=(()=>{let u=r("bearc"),_=u.getContext("2d"),A=Math.min(2,devicePixelRatio||1);if(u.width=96*A,u.height=136*A,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let N=BD.atlas.map((hn,Tn)=>{if(Tn>1&&Tn!==5)return{ok:!1};let Qn={img:new Image,ok:!1};return Qn.img.onload=()=>Qn.ok=!0,Qn.img.src=E+hn,Qn}),le=(hn)=>{let Tn=0;while(BD.f[hn+Tn])Tn++;return Tn},ee={idle:le("idle"),happy:le("happy"),hello:le("hello"),rw:le("rw")},Me=o||!ee.rw?"hello":"rw",Je=0,ze=0,Ne="idle",wt=null,pt=null,qt=0,mt="";if(Me==="rw")gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:0.9,onComplete:()=>{Me="hello",Je=0}});function Yt(hn){ze+=hn;let Tn=Me==="idle"?10:12;while(ze>1/Tn)if(ze-=1/Tn,++Je>=ee[Me]){if(Je=0,Me!=="rw")Me=Ne}let Qn=Me+Je;if(Qn===mt)return;let In=BD.f[Qn]||BD.f.idle0,Vn=N[In[0]];if(!Vn||!Vn.ok)return;mt=Qn,_.setTransform(1,0,0,1,0,0),_.clearRect(0,0,u.width,u.height);let cn=u.height*0.92/160/(In[0]===5?BD.rwq||1:1);_.translate(u.width/2,u.height-2*A),_.drawImage(Vn.img,In[1],In[2],In[3],In[4],-In[5]*cn,-In[6]*cn,In[3]*cn,In[4]*cn)}function Pn(hn){if(hn===wt)return;wt=hn;let Tn=r("bub");if(pt)pt.kill();if(!hn){gsap.to(Tn,{opacity:0,scale:0.7,duration:0.3});return}Tn.textContent="",gsap.fromTo(Tn,{opacity:0,scale:0.7,y:6},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(1.8)"});let Qn={n:0};pt=gsap.to(Qn,{n:hn.length,duration:o?0:Math.min(0.9,hn.length*0.03),ease:"none",onUpdate:()=>Tn.textContent=hn.slice(0,Math.round(Qn.n))})}function pi(hn,Tn){if(performance.now()<qt)return;if(hn!==Ne){if(Ne=hn,Me==="idle")Me=hn,Je=0}Pn(Tn)}function mn(hn){if(Me!=="rw")Me="happy",Je=0;if(hn)Pn(hn),qt=performance.now()+1800}function zi(){if(!o)gsap.fromTo(u,{y:0},{y:-12,duration:0.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return u.addEventListener("pointerdown",()=>{if(Lt)Oc(),Lt.bearThrow(),mn("Catch!");else mn("Hehe! Tap Join free");zi()}),{frame:Yt,set:pi,poke:mn,hop:zi}})(),zh=r("fx"),tr=zh.getContext("2d"),Ra=[],Lc=[0,0],kh=-9,wi=0,Xp=()=>{let u=Math.min(2,devicePixelRatio||1);zh.width=innerWidth*u,zh.height=innerHeight*u,tr.setTransform(u,0,0,u,0,0)};Xp(),addEventListener("resize",Xp);function Fv(){if(!Ra.length)return;tr.clearRect(0,0,innerWidth,innerHeight);let u=performance.now();for(let _=Ra.length-1;_>=0;_--){let A=Ra[_],N=(u-A.t)/500;if(N>=1){Ra.splice(_,1);continue}let le=1-(1-N)**3,ee=le*30,Me=10*(1-N);tr.strokeStyle=`rgba(190,230,255,${(1-N)*0.8})`,tr.lineWidth=1.6,tr.beginPath(),tr.moveTo(A.x+Math.cos(A.a)*ee,A.y+Math.sin(A.a)*ee),tr.lineTo(A.x+Math.cos(A.a)*(ee+Me),A.y+Math.sin(A.a)*(ee+Me)),tr.stroke()}if(!Ra.length)tr.clearRect(0,0,innerWidth,innerHeight)}let Pa=new vh,Ia=new De,Nc={s:1},Ti=!1,Bi=0,xn=0,zr=0,kr=0,wo=0,To=0,Uc=0,Rn={x:0,y:0,t:-9,s:0},ji=0,gs=-1,ui=!1,Ai=0,Fc=!1,Gh=!0,Oc=()=>{if(Gh){if(Gh=!1,Lt)Lt.off();if(Bc().demo)qp(0,0,!1,!0)}},Bc=()=>Lt?Lt.S:{};function qp(u,_,A,N){if(A)Bc().demo=!0,Rn.x=u*Y,Rn.y=(1-_)*re,ui=!0,Fc=!1;else if(Bc().demo){let le=Ai;if(ui=!1,!N&&le>0.2)Lt.release(le,Rn.x/Y,1-Rn.y/re);Ai=0,Bc().demo=!1}}let vs=new Map,pn={on:!1,x:0,y:0,scr:!1,s0:0,u:0,v:0,has:!1},Yp=0,zc=0,Ps=0,Gr=0,El=0,Da=!1,kc=[0,0,0],Hr=0,Wr=0,Zp=0,$p=0,Gc=0,Jp=0,Kp=()=>{let[u,_]=[...vs.values()];return Math.hypot(u[0]-_[0],u[1]-_[1])||1};function Ov(u){if(!vn.on)return;let _=1-Math.exp(-u*6),A=vn.x;vn.rx+=(vn.tx-vn.rx)*_,vn.ry+=(vn.ty-vn.ry)*_;let N=Math.hypot(vn.rx,vn.ry)||1,le=s((N-0.15)/0.35,0,1);if(vn.x=vn.rx/N*le,vn.y=n(1,vn.ry/N,le),li.up(vn.x,vn.y),vn.sl+=vn.x-A,Math.abs(vn.sl)>0.035){let ee=s(vn.sl,-0.3,0.3)*17;[-260,0,240].forEach((Me)=>{Fi.drop(200*w,Me*w,95*w,ee),Fi.drop(-200*w,Me*w,95*w,-ee)}),vn.sl=0}}function Bv(u){if(!pn.on||!Lt){pn.has=!1;return}let _=pn.x/Y,A=1-(pn.y-(pn.scr?scrollY-pn.s0:0)-wi)/re;if(pn.has)Lt.trail(_,A,_-pn.u,A-pn.v,u);pn.u=_,pn.v=A,pn.has=!0}function jp(u){if(Ps=u?1:0,Jp=Na,u)Sn("whoosh"),Sn("chime",0.3),Gn.poke("Look inside!"),ms(4,1.2);else Sn("crack"),Sn("boom",0.2);As(20)}function zv(u,_){Ia.set(u/Y*2-1,-((_-wi)/re)*2+1),Pa.setFromCamera(Ia,ft);let A=u/Y,N=1-(_-wi)/re,le=performance.now(),ee=(mt)=>mt.length?Pa.intersectObjects(mt,!1)[0]:null,Me=(mt,Yt,Pn)=>{let pi=null,mn=Pn;return mt.forEach((zi)=>{Yt(zi,Rt),Rt.project(ft);let hn=Math.hypot((Rt.x*0.5+0.5)*Y-u,(-Rt.y*0.5+0.5)*re-(_-wi));if(hn<mn)mn=hn,pi=zi}),pi},Je=ee(_o.filter((mt)=>mt.grp.visible&&mt.a>0.6).flatMap((mt)=>[mt.side,mt.face]))||ee(Sa.filter((mt)=>mt.grp.visible).map((mt)=>mt.card));if(Je){window.open(Je.object.userData.url,"_blank","noopener");return}if(o)return;let ze=le-kc[2]<330&&Math.hypot(u-kc[0],_-kc[1])<44;if(kc=[u,_,le],_a&&Gc>0.3){let mt=ee(_a.list.flatMap((Yt)=>Yt.hit));if(mt&&!ze){let Yt=_a.list.find((Pn)=>Pn.hit.includes(mt.object));_a.tap(Yt),Gn.poke(Yt.say),Jn(mt.point,26,{speed:240,life:[0.4,0.9],size:[1.8,4],pal:["cyan","gold","white"],grav:60}),Sn("tinkle"),Sn("zap",0.2),As(12);return}}if($p>0.5){let mt=Me(xl.filter((Yt)=>Yt.grp.visible),(Yt,Pn)=>Yt.grp.localToWorld(Pn.set(0,0,Yt.top*0.6)),30);if(mt){Gv(mt);return}}let Ne=Me(Nr.filter((mt)=>mt.grp.visible&&mt.sv>0.5),(mt,Yt)=>mt.grp.getWorldPosition(Yt),34);if(Ne){Ne.grp.getWorldPosition(Rt),kv(Ne,Rt);return}let wt=ee(_l.filter((mt)=>mt.m.visible&&mt.m.material.opacity>0.5).map((mt)=>mt.m));if(wt){let mt=_l.find((Yt)=>Yt.m===wt.object);gsap.fromTo(mt,{flip:0},{flip:Math.PI*2,duration:0.9,ease:"back.out(1.5)"}),gsap.fromTo(mt,{z:0},{z:70,duration:0.28,yoyo:!0,repeat:1,ease:"power2.out"}),Jn(wt.point,40,{speed:320,life:[0.4,1],size:[1.8,4.4],pal:["cyan","violet","white"],grav:60}),Dc(P[mt.i][2]),Sn("ding"),Lt.bend(A,N,0.4,0.7,0.5),As(12);return}let pt=Dr?Pa.intersectObjects(Gc>0.3?[Dr,Xt.A]:[Dr],!1)[0]:null;if(pt){if(ze){jp(Ps<0.5);return}let mt=wn.worldToLocal(pt.point.clone());gsap.fromTo(Nc,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),Dc("Join Ice Update · free"),Rs(0.5,2.2,Lt.cur?Lt.S.cols[1].clone().multiplyScalar(2):null),Jn(pt.point,40,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80}),Lt.onPhone(pt.point.clone(),s(mt.x/(oe/2),-1,1),s(mt.y/(_e/2),-1,1));return}let qt=Lt.wet(A,N,new F);if(qt)Lt.onWater(qt,A,N);else Lt.onSky(A,N)}function kv(u,_){if(u.dead=1.9+Math.random(),u.sv=0,u.hist.length=0,Jn(_,60,{speed:380,life:[0.4,1.1],size:[2,5],pal:u.col===oi.green?["green","white","gold"]:["pink","white","violet"],grav:120}),u.col===oi.green)em(_,3,240,220);else Pt.shatter(_,8,{speed:300,size:[3,7],up:120,lite:Z});Lt.uvOf(_,nr),Lt.bend(nr.x,nr.y,0.35,0.6,0.4),li.blast(nr.x,nr.y,0.7,u.col===oi.green?[0.05,0.4,0.22]:[0.45,0.1,0.26],0,7,0.03),Sn("pick"),Sn("tinkle"),As(10)}let Qp=["Pick a power, touch anything!","Hold your finger down!","Tap my phone twice!","Tap me, I'll throw one!","Try fire on the ice!","Swipe the water!"],nr=new De,Vr=null,Ao=null,Hh=0;function Gv(u){if(!Vr)Vr=document.createElement("div"),Vr.id="cdl",Pe.appendChild(Vr);let _=(Me)=>"$"+Me.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),[A,N,le,ee]=u.b;Ao=u,Hh=3.6,Vr.innerHTML=`<b>${u.up?"Up candle":"Down candle"}</b><span>Open ${_(A)}</span><span>High ${_(N)}</span><span>Low ${_(le)}</span><span>Close ${_(ee)}</span>`,gsap.fromTo(u,{hop:0},{hop:1,duration:0.22,yoyo:!0,repeat:1,ease:"power2.out"}),Rt.set(0,0,u.top),u.grp.localToWorld(Rt),Jn(Rt,30,{speed:260,life:[0.4,0.9],size:[1.8,4],pal:[u.up?"cyan":"pink","white"],grav:60}),Gn.poke("Real gold price!"),Sn("ding"),As(10)}if(v){if(!o)addEventListener("pointerdown",(u)=>{for(let N=0;N<8;N++)Ra.push({x:u.clientX,y:u.clientY,a:N/8*Math.PI*2,t:performance.now()});Lc=[u.clientX/Y,1-(u.clientY-wi)/re],kh=performance.now()/1000;let _=new F(u.clientX/Y*2-1,-((u.clientY-wi)/re)*2+1,0.5).unproject(ft).sub(ft.position).normalize(),A=-ft.position.z/_.z;Jn(_.multiplyScalar(A).add(ft.position),26,{speed:240,life:[0.35,0.8],size:[1.8,4],pal:["cyan","violet","white"],grav:60})},{passive:!0});h.addEventListener("pointerdown",(u)=>{if(Ti=!0,zr=wo=u.clientX,To=u.clientY,Uc=kr=performance.now(),xn=0,Bi=((Bi+180)%360+360)%360-180,ji=0,Pt&&!o)gs=performance.now(),Rn.x=u.clientX,Rn.y=u.clientY-wi}),addEventListener("pointermove",(u)=>{if(Rn.x=u.clientX,Rn.y=u.clientY-wi,Rn.t=performance.now()/1000,!Ti)return;let _=performance.now(),A=u.clientX-zr;if(!ui&&Math.hypot(u.clientX-wo,u.clientY-To)>10)gs=-1;if(ui){zr=u.clientX;return}Bi=s(Bi+A*0.45,-160,160),xn=A*0.45/Math.max(0.008,(_-kr)/1000),zr=u.clientX,kr=_},{passive:!0}),addEventListener("pointercancel",()=>{Ti=!1,gs=-1,ui=!1}),addEventListener("pointerup",(u)=>{if(!Ti)return;if(Ti=!1,performance.now()-kr>90)xn=0;if(Pt&&Math.abs(xn)>420)ji=Math.sign(xn)*360*s(Math.round(Math.abs(xn)/1100),1,3),xn=s(xn,-1500,1500),Sn("whoosh",0.2);else xn=s(xn,-500,500);if(Math.hypot(u.clientX-wo,u.clientY-To)<8&&performance.now()-Uc<450){Ia.set(u.clientX/Y*2-1,-((u.clientY-wi)/re)*2+1),Pa.setFromCamera(Ia,ft);let _=_o.filter((Me)=>Me.grp.visible&&Me.a>0.6).flatMap((Me)=>[Me.side,Me.face]),A=_.length?Pa.intersectObjects(_,!1)[0]:null;if(A){window.open(A.object.userData.url,"_blank","noopener");return}let N=Sa.filter((Me)=>Me.grp.visible).map((Me)=>Me.card),le=N.length?Pa.intersectObjects(N,!1)[0]:null;if(le){window.open(le.object.userData.url,"_blank","noopener");return}let ee=Dr?Pa.intersectObject(Dr,!1)[0]:null;if(ee&&Pt&&!o){let Me=wn.worldToLocal(ee.point.clone()),Je=s(Me.x/(oe/2),-1,1),ze=s(Me.y/(_e/2),-1,1);if(Me.z>0)Pt.crack(Me.x/(oe-2*Se)+0.5,Me.y/(_e-2*Se)+0.5);ms(1,Je*260),ms(0,ze*170),ms(4,-0.9),Pt.shatter(ee.point,16,{w:14*w,h:14*w,speed:330,size:[3,9],up:90,out:1,lite:Z}),Sn("crack"),As(14)}if(ee&&!o)gsap.fromTo(Nc,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),Dc("Join Ice Update · free"),Rs(0.5,2.2),wl(),Jn(ee.point,40,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80})}})}else{if(!o)addEventListener("pointerdown",(ee)=>{for(let Me=0;Me<8;Me++)Ra.push({x:ee.clientX,y:ee.clientY,a:Me/8*Math.PI*2,t:performance.now()})},{passive:!0});h.addEventListener("contextmenu",(ee)=>ee.preventDefault()),h.addEventListener("touchmove",(ee)=>{if((ui||Da)&&ee.cancelable)ee.preventDefault()},{passive:!1});let u=()=>{pn.on=!1};h.addEventListener("touchend",u,{passive:!0}),h.addEventListener("touchcancel",u,{passive:!0}),h.addEventListener("pointerdown",(ee)=>{Oc(),vs.set(ee.pointerId,[ee.clientX,ee.clientY]);let Me=performance.now();if(Rn.x=ee.clientX,Rn.y=ee.clientY-wi,vs.size===2&&!o){Da=!0,Yp=Kp(),zc=Ps,gs=-1,ui=!1,Ti=!1,pn.on=!1;return}if(Ti=!0,zr=wo=ee.clientX,To=ee.clientY,Uc=kr=Me,xn=0,Wr=0,Bi=((Bi+180)%360+360)%360-180,ji=0,!o)gs=Me;Lc=[ee.clientX/Y,1-(ee.clientY-wi)/re],kh=Me/1000,pn.on=!0,pn.scr=!1,pn.x=ee.clientX,pn.y=ee.clientY,pn.has=!1}),addEventListener("pointermove",(ee)=>{if(Rn.x=ee.clientX,Rn.y=ee.clientY-wi,Rn.t=performance.now()/1000,vs.has(ee.pointerId))vs.set(ee.pointerId,[ee.clientX,ee.clientY]);if(Da&&vs.size===2){Ps=s(zc+(Kp()/Yp-1)*1.15,0,1);return}if(ee.pointerType==="mouse"&&!pn.on&&ee.target===h)pn.on=!0,pn.has=!1,pn.mouse=!0;if(pn.on){if(pn.x=ee.clientX,pn.y=ee.clientY,pn.mouse&&ee.target!==h&&!Ti)pn.on=pn.mouse=!1}if(!Ti)return;let Me=performance.now(),Je=ee.clientX-zr;if(!ui&&Math.hypot(ee.clientX-wo,ee.clientY-To)>10)gs=-1;if(ui){zr=ee.clientX;return}let ze=Je*0.45/Math.max(0.008,(Me-kr)/1000);if(Zp>0.5)Hr-=Je*0.55,Wr=-ze*1.2;else Bi=s(Bi+Je*0.45,-170,170),xn=ze;zr=ee.clientX,kr=Me},{passive:!0}),addEventListener("pointercancel",(ee)=>{if(vs.delete(ee.pointerId),vs.size<2)Da=!1;if(Ti=!1,gs=-1,ui=!1,ee.pointerType==="touch"&&pn.on)pn.scr=!0,pn.s0=scrollY}),addEventListener("pointerup",(ee)=>{if(vs.delete(ee.pointerId),ee.pointerType!=="mouse")pn.on=!1;if(Da){if(vs.size<2){Da=!1;let Me=Ps>(zc>0.5?0.7:0.3);if(Me!==zc>0.5)jp(Me);else Ps=Me?1:0;vs.clear()}return}if(!Ti)return;if(Ti=!1,ui){let Me=Ai;if(ui=!1,gs=-1,Ai=0,xn=0,Me>0.12)Lt.release(Me,Rn.x/Y,1-Rn.y/re);return}if(gs=-1,performance.now()-kr>90)xn=0,Wr=0;if(Math.abs(xn)>420){ji=Math.sign(xn)*360*s(Math.round(Math.abs(xn)/1100),1,3),xn=s(xn,-1500,1500),Sn("whoosh",0.2);let Me=Lt.uvOf(Rt.set(0,Kt.position.y-So,0),nr),Je=Math.sign(xn);for(let ze=0;ze<6;ze++)li.add(Me.x+(Math.random()-0.5)*0.3,Me.y+(ze/5-0.5)*0.36,Je*1.7,(Math.random()-0.5)*0.4,[0.1,0.16,0.22],0,0.04)}else xn=s(xn,-500,500);if(Math.hypot(ee.clientX-wo,ee.clientY-To)<8&&performance.now()-Uc<450)zv(ee.clientX,ee.clientY)});let _=(/iP(hone|ad|od)|Mac/.test(navigator.platform||"")?-1:1)/9.81,A=null,N=0,le=0;if(!o)addEventListener("devicemotion",(ee)=>{let Me=ee.accelerationIncludingGravity;if(!Me||Me.x==null)return;if(Math.abs(Me.x)+Math.abs(Me.y)+Math.abs(Me.z)>3){let Je=(screen.orientation&&screen.orientation.angle||0)*c,ze=Math.cos(Je),Ne=Math.sin(Je),wt=_;vn.on=!0,vn.tx=s((Me.x*ze-Me.y*Ne)*wt,-1.2,1.2),vn.ty=s((Me.x*Ne+Me.y*ze)*wt,-1.2,1.2)}if(A){let Je=Math.abs(Me.x-A[0])+Math.abs(Me.y-A[1])+Math.abs(Me.z-A[2]),ze=performance.now();if(Je>17){if(ze-le>900)N=0;if(le=ze,++N>=5){if(N=0,Ue.getBoundingClientRect().bottom>innerHeight*0.5)Oc(),Lt.quake()}}}A=[Me.x,Me.y,Me.z]},{passive:!0})}let Is=new Zn,Hc=!1;function Hv(){if(o||!ds)return;Hc=!0,ds.visible=!0;let u=Fe-Kt.position.y;Dh.slice(0,60).forEach((_)=>{_.p.set((Math.random()-0.5)*Y*0.95,re*0.55+Math.random()*re*0.45,-380+Math.random()*520),_.v.set((Math.random()-0.5)*70,-Math.random()*180,(Math.random()-0.5)*50),_.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),_.w.set((Math.random()-0.5)*9,(Math.random()-0.5)*5,(Math.random()-0.5)*9),_.age=-Math.random()*1.1,_.life=4.2+Math.random()*1.2,_.fy=u})}function em(u,_,A=480,N=260){if(o||!ds)return;if(Hc=!0,ds.visible=!0,Z)_=Math.ceil(_*0.4);let le=0;for(let ee of Dh){if(le>=_)break;if(ee.age<ee.life)continue;le++;let Me=Math.random()*2-1,Je=Math.random()*6.283,ze=Math.sqrt(1-Me*Me),Ne=A*w*(0.35+0.75*Math.random());ee.p.set(u.x+(Math.random()-0.5)*20*w,u.y-Kt.position.y,u.z+(Math.random()-0.5)*20*w),ee.v.set(ze*Math.cos(Je)*Ne,Me*Ne*0.7+N*w,ze*Math.sin(Je)*Ne*0.7),ee.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),ee.w.set((Math.random()-0.5)*18,(Math.random()-0.5)*10,(Math.random()-0.5)*18),ee.age=0,ee.life=3+Math.random()*1.4,ee.fy=Fe-Kt.position.y}}function Wv(u){if(!Hc)return;let _=9*w,A=0;if(Dh.forEach((N,le)=>{let ee=0;if(N.age<N.life){if(A++,N.age+=u,N.age>0){if(ci){let Je=ci.x-N.p.x,ze=ci.y-Kt.position.y-N.p.y,Ne=ci.z-N.p.z,wt=Je*Je+ze*ze+Ne*Ne,pt=ci.g/(wt+2500*w*w)*u;if(N.v.x+=(Je-ze*0.8)*pt,N.v.y+=(ze+Je*0.8)*pt+1300*u,N.v.z+=Ne*pt,wt<700*w*w)N.age=N.life}N.v.y-=1350*u,N.p.addScaledVector(N.v,u),N.r.x+=N.w.x*u,N.r.y+=N.w.y*u,N.r.z+=N.w.z*u;let Me=N.fy+_*0.16;if(N.p.y<Me){if(N.p.y=Me,Math.abs(N.v.y)>60){if(Pt)Pt.ripple(N.p.x,N.p.z,0.55),Sn("tinkle",0.05);N.v.y=-N.v.y*0.3,N.w.multiplyScalar(0.55)}else N.v.y=0;N.v.x*=0.8,N.v.z*=0.8,N.r.x=n(N.r.x,Math.round(N.r.x/Math.PI)*Math.PI,0.2),N.r.z=n(N.r.z,Math.round(N.r.z/Math.PI)*Math.PI,0.2),N.w.x*=0.8,N.w.z*=0.8}ee=_*s((N.life-N.age)/0.6,0,1)}}Is.position.copy(N.p),Is.rotation.set(N.r.x,N.r.y,N.r.z),Is.scale.setScalar(Math.max(ee,0.0001)),Is.updateMatrix(),ds.setMatrixAt(le,Is.matrix)}),ds.instanceMatrix.needsUpdate=!0,!A)Hc=!1,ds.visible=!1}let tm=["h-a","h-b","h-n","h-h","h-d","h-c"].map((u)=>{let _=r(u).querySelector("h1,h2"),A=[];if(window.SplitText&&!o)try{A=new SplitText(_,{type:"words,chars"}).chars}catch(N){}return{id:u,chars:A,on:!1}}),Vv=(u)=>u.chars.length&&gsap.fromTo(u.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.02,ease:"power3.out",overwrite:!0}),nm=["gold.","lessons.","answers.","brokers."],Wh=0;if(!o)setInterval(()=>{let u=r("rot");if(!u||(se["h-a"]??1)<0.5)return;Wh=(Wh+1)%nm.length,gsap.to(u.children,{yPercent:-60,opacity:0,duration:0.3,stagger:0.015,ease:"power2.in",onComplete:()=>{u.innerHTML=nm[Wh].split("").map((_)=>`<span>${_}</span>`).join(""),gsap.from(u.children,{yPercent:60,opacity:0,duration:0.55,stagger:0.03,ease:"power3.out"})}})},3000);let im="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function sm(u,_,A=0.6){if(o){u.textContent=_;return}let N=performance.now();cancelAnimationFrame(u._sr);let le=()=>{let ee=Math.min(1,(performance.now()-N)/(A*1000)),Me=Math.floor(ee*_.length),Je=_.slice(0,Me);for(let ze=Me;ze<_.length;ze++)Je+=_[ze]===" "?" ":im[Math.random()*im.length|0];if(u.textContent=Je,ee<1)u._sr=requestAnimationFrame(le)};le()}let Xv=["c1","c2","c3"].map((u)=>{let _=r(u).querySelector("b");return{id:u,b:_,text:_.textContent,on:!1}}),rm=[...document.querySelectorAll(".mag,.cta a,.endcta a")];if(rm.forEach((u)=>u.classList.add("mag")),!o)addEventListener("pointermove",(u)=>rm.forEach((_)=>{let A=_.getBoundingClientRect(),N=u.clientX-(A.left+A.width/2),le=u.clientY-(A.top+A.height/2),ee=Math.hypot(N,le)<100;if(ee||_._mag)_._mag=ee,gsap.to(_,{x:ee?N*0.25:0,y:ee?le*0.25:0,duration:0.6,ease:"power3.out"})}),{passive:!0});let qv=r("lines"),Vh="http://www.w3.org/2000/svg",Cl=()=>{let u=document.createElementNS(Vh,"g"),_=document.createElementNS(Vh,"line"),A=document.createElementNS(Vh,"circle");return A.setAttribute("r",3.5),u.append(_,A),qv.appendChild(u),{g:u,l:_,c:A,o:-1}},Eo=[Cl(),Cl(),Cl(),Cl(),Cl()];function Co(u,_,A,N){if(N=Math.round(N*200)/200,N!==u.o)u.o=N,u.g.style.opacity=N;if(N<0.01)return;u.l.setAttribute("x1",_[0].toFixed(1)),u.l.setAttribute("y1",_[1].toFixed(1)),u.l.setAttribute("x2",A[0].toFixed(1)),u.l.setAttribute("y2",A[1].toFixed(1)),u.c.setAttribute("cx",A[0].toFixed(1)),u.c.setAttribute("cy",A[1].toFixed(1))}let Yv=(u,_,A)=>[s(_,u.left+8,u.right-8),s(A,u.top+6,u.bottom-6)],Ro={};function am(){["c1","c2","c3","bk","hi"].forEach((u)=>{let _=q(u);Ro[u]={l:_.offsetLeft,t:_.offsetTop,w:_.offsetWidth}})}let Xr=new F;function Xh(u,_=0,A=0,N=0){return Xr.set(_,A,N),u.localToWorld(Xr),Xr.project(ft),[(Xr.x+1)*0.5*Y,(1-Xr.y)*0.5*re]}function Zv(u,_,A){let N=1e9,le=-1e9,ee=1e9,Me=-1e9;return[[-_/2,-A/2],[_/2,-A/2],[_/2,A/2],[-_/2,A/2]].forEach(([Je,ze])=>{let Ne=Xh(u,Je,ze);N=Math.min(N,Ne[0]),le=Math.max(le,Ne[0]),ee=Math.min(ee,Ne[1]),Me=Math.max(Me,Ne[1])}),{left:N,right:le,top:ee,bottom:Me}}let Rl=null,Wc=0;addEventListener("deviceorientation",(u)=>{if(u.gamma==null||o)return;if(Rl==null)Rl=0,Wc=s(u.beta,15,80);Rl+=(s(u.gamma,-35,35)-Rl)*0.006,Wc+=(s(u.beta,0,95)-Wc)*0.006,l.tx=s((u.gamma-Rl)/42,-0.5,0.5),l.ty=s((u.beta-Wc)/50,-0.45,0.45)},{passive:!0});let om=r("band").querySelector("p");if(om)om.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([u,_,A])=>`<div class="stat"><b data-n="${u}" data-pre="${_}">${_}${u}</b><span>${A}</span></div>`).join("")}</div>`);if(!o&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach((A)=>{let N=+A.dataset.n,le=A.dataset.pre,ee={v:N===0?100:0};A.textContent=le+ee.v,ScrollTrigger.create({trigger:A,start:"top 90%",once:!0,onEnter:()=>gsap.to(ee,{v:N,duration:1.8,ease:"power2.out",onUpdate:()=>A.textContent=le+Math.round(ee.v)})})}),document.querySelectorAll(".band h2").forEach((A)=>{let N=[A];try{N=new SplitText(A,{type:"words"}).words}catch(le){}gsap.from(N,{yPercent:60,opacity:0,stagger:0.06,duration:0.9,ease:"power3.out",scrollTrigger:{trigger:A,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach((A)=>{let N=[];try{N=new SplitText(A,{type:"words"}).words}catch(le){}if(N.length)gsap.fromTo(N,{opacity:0.2},{opacity:1,stagger:0.05,ease:"none",scrollTrigger:{trigger:A,start:"top 90%",end:"bottom 55%",scrub:!0}})});let u=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(u,{opacity:0,y:40}),ScrollTrigger.batch(u,{start:"top 92%",onEnter:(A)=>gsap.to(A,{opacity:1,y:0,stagger:0.08,duration:0.9,ease:"power3.out"})});let _=null;addEventListener("pointermove",(A)=>{let N=A.target.closest?A.target.closest(".item,.step,.stat"):null;if(N){let le=N.getBoundingClientRect(),ee=(A.clientX-le.left)/le.width,Me=(A.clientY-le.top)/le.height;N.style.setProperty("--mx",ee*100+"%"),N.style.setProperty("--my",Me*100+"%"),gsap.to(N,{rotateY:(ee-0.5)*6,rotateX:-(Me-0.5)*6,duration:0.5,ease:"power2.out",transformPerspective:800})}if(_&&_!==N)gsap.to(_,{rotateY:0,rotateX:0,duration:0.7}),_.style.setProperty("--my","-60%");_=N},{passive:!0})}let lm=(u)=>`<div class="tr">${u.concat(u).map(([_,A,N])=>`<a href="${N}" target="_blank" rel="noopener sponsored" aria-label="${_}"><img src="${I(A)}" alt="${_}" loading="lazy"></a>`).join("")}</div>`;r("mq1").innerHTML=lm(C),r("mq2").innerHTML=lm([...C].reverse());let cm=r("mq1").firstChild,$v=r("mq2").firstChild,Vc=0,La=null,Xc=0;addEventListener("resize",()=>{Xc=0,La=null});function Jv(u){if(!Xc)Xc=cm.scrollWidth/2;let _=Xc;if(!_)return;let A=0.45*u*60;if(La===null)La=-_;if(Vc-=A,Vc<-_)Vc+=_;if(La+=A,La>0)La-=_;cm.style.transform=`translate3d(${Vc.toFixed(1)}px,0,0)`,$v.style.transform=`translate3d(${La.toFixed(1)}px,0,0)`}Ve.innerHTML=V.map(([u],_)=>`<button type="button" aria-label="${u}" data-i="${_}"><span>${u}</span></button>`).join(""),Ve.addEventListener("click",(u)=>{let _=u.target.closest("button");if(!_)return;let A=Ue.offsetTop+(V[+_.dataset.i][1]+0.004)*(Ue.offsetHeight-innerHeight);if(p)p.scrollTo(A,{duration:2});else scrollTo({top:A,behavior:o?"auto":"smooth"})});let um=0,hm=null;if(Js){let u=document.createElement("button"),_=(N)=>`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.5z" fill="currentColor"/>${N?'<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`;u.type="button",u.id="snd",u.setAttribute("aria-label","Turn sound on"),u.setAttribute("aria-pressed","false"),u.innerHTML=_(!1),u.addEventListener("click",()=>{let N=Js.toggle();if(u.innerHTML=_(N),u.setAttribute("aria-pressed",N),u.setAttribute("aria-label",N?"Turn sound off":"Turn sound on"),N)Sn("ding")}),document.addEventListener("visibilitychange",()=>Js.hide(document.hidden));let A=document.querySelector("nav");A.insertBefore(u,A.lastElementChild)}Lh();function qh(){let u=[];R.traverse((_)=>{if(!_.visible)u.push(_),_.visible=!0});try{x.compile(R,ft),x.compile(S,j)}catch(_){}u.forEach((_)=>_.visible=!1),[Ji,ne,at,Mt,gn,cs,ln,kn,...bc,Ii,ha,gi.roundA,gi.snowMask,gi.cardFrame,gi.phoneFrame,gi.holoFrame,gi.bar].forEach((_)=>{try{x.initTexture(_)}catch(A){}})}qh();let fm=Y,Yh=re,dm=0;addEventListener("resize",()=>{if(Y=Pe.clientWidth||innerWidth,re=Pe.clientHeight||innerHeight,x.setSize(Y,re,!1),Ce.setSize(Y,re),ft.aspect=Y/re,ft.updateProjectionMatrix(),ve.uV.value.set(Y*te,re*te),pe)pe.resize(Y*te,re*te);if(Pt)Pt.resize(Y*te,re*te);clearTimeout(dm),dm=setTimeout(()=>{if(Math.abs(Y-fm)>2||Math.abs(re-Yh)/Yh>0.15){if(li)li.size(Y/re,Zh>1?0.72:1);fm=Y,Yh=re,Lh(),qh()}else am()},250)});function Po(u){if(pe)pe.resize(Y*u,re*u);if(Pt)Pt.resize(Y*u,re*u);if(te=u,x.setPixelRatio(u),Ce.setPixelRatio(u),Ce.setSize(Y,re),ve.uV.value.set(Y*u,re*u),ma.uniforms.uD.value=u,ma.uniforms.uRes.value.set(Y*u,re*u),ba)ba.material.uniforms.uD.value=u;if(Cs)Cs.material.uniforms.uS.value=1.6*u;if(Fr)Fr.material.uniforms.uS.value=70*u;if(hs)hs.material.uniforms.uS.value=2.6*w*u}function pm(){if(Z=!0,li)li.on=Fi.on=!1;if(Pt)Pt.st.on=!1;if(Ke.enabled=!1,bi)bi.visible=!1;Po(1)}let mm=[()=>Po(Math.min(te,1.3)),()=>{Pt.st.q=0.34,Pt.st.every=3,Pt.resize(Y*te,re*te),li.size(Y/re,0.72)},()=>Po(1),()=>{Pt.st.on=!1},()=>{li.on=!1},()=>{Fi.on=!1,pm()}],Zh=0,Io=(u=1)=>{while(u-- >0&&Zh<mm.length)mm[Zh++]()};function Kv(){if(Pt&&!o)try{li.add(0.5,0.5,0,0,[0,0,0],0,0.01),li.step(0.016),Fi.step(0.016)}catch(N){}if(!Pt||o||/[?&]full\b/.test(location.search))return;let u=x.getContext(),_=new Uint8Array(4),A=()=>{Pt.st.n=0,Pt.reflect([va]),Ce.render(0.016),u.readPixels(0,0,1,1,u.RGBA,u.UNSIGNED_BYTE,_)};try{A(),A();let N=performance.now();A(),A(),A();let le=(performance.now()-N)/3;if(window.__ms=le,le<6.5)Po(Math.min(Ie,2));else if(le>60)Io(6);else if(le>34)Io(4);else if(le>22)Io(3);else if(le>15)Io(2);else if(le>11)Io(1)}catch(N){}}let gm=!1,$h=0,Jh=0,qc=0,vm=0;function jv(u){if(/[?&]full\b/.test(location.search))return;if($h+=u,++Jh<36)return;let _=$h/Jh;if($h=0,Jh=0,_>0.022222222222222223){if(qc=0,gm=!0,Pt)Io();else if(te>1.01)Po(Math.max(1,te-0.25));else if(!Z&&++vm>=2)pm()}else if(_<0.017543859649122806){if(++qc>=4&&Math.abs(Ua)<0.002&&!vm&&!gm&&te<Math.min(Ie,1.75)-0.01)qc=0,Po(Math.min(Ie,1.75,te+0.125))}else qc=0}if(Pt){let u=()=>{let A=[];return tm.forEach((N)=>{if((se[N.id]??(N.id==="h-a"?1:0))<0.3)return;let le=r(N.id);N.chars.forEach((ee)=>{if(ee.isConnected)A.push(ee)}),le.querySelectorAll("#rot,p,.endcta a,.follow a").forEach((ee)=>A.push(ee))}),["c1","c2","c3","bk","hi"].forEach((N)=>{if((se[N]??0)>0.3)A.push(r(N))}),A.slice(0,70)},_=r("bearc");if(Lt=wv({scene:R,camera:ft,root:Kt,spawn:ga,burst:Jn,PAL:oi,real:Pt,fluid:li,water:Fi,bolts:Lp,play:Sn,buzz:As,kick:ms,shockAt:Rs,waveAt:Ca,flashAt:Pc,sweepNow:wl,slowmo:Uh,bear:Gn,floorU:$s,fu:Ae.uniforms,bgU:ve,coinBurst:em,expo:Np,gsap,view:Pe,still:o,letters:u,say:(A)=>Gn.poke(A),poke:(A)=>Gn.poke(A),rays:(A)=>{ps=Math.max(ps,A)},demoHold:qp,touched:Oc,phoneLocal:(A,N)=>{N.copy(A),Cn.updateMatrixWorld(),Cn.worldToLocal(N)},bearUV:()=>{let A=_.getBoundingClientRect();return{x:(A.left+A.width/2)/Y,y:1-(A.top+A.height*0.35-wi)/re}},throwHit:(A)=>{if(ms(1,(Math.random()-0.5)*420),ms(0,-190),ms(4,-1.2),Lt.cur)Lt.onPhone(A,0,0);else Sn("splash"),Rs(0.4,1.8)},get k(){return w},get W(){return Y},get H(){return re},get PW(){return oe},get PH(){return _e},get D(){return de},get FY(){return Fe},get py(){return So},get lite(){return Z},get dpr(){return te},get vrTop(){return wi},get slant(){return s(vn.x/Math.max(0.45,vn.y),-0.9,0.9)},get phoneRoot(){return Cn},get idle(){return Gh},get bodyOn(){return!Z&&Lt.S.ult<0.5},set pull(A){ci=A},spin:()=>{if(!Ti&&!ji)ji=360,xn=420}}),/[?&]full\b/.test(location.search))window.__pow=Lt;if(!o)Lt.ui();if(Lh(),qh(),Pt.st.before=(A)=>{if(Pr.uGk.value>0.001)if(A)Pr.uPI.value.multiplyMatrices(Tc,Ir);else Pr.uPI.value.copy(Tc)},window.BD&&BD.f.happy3){let A=new Image,N=BD.f.happy6||BD.f.happy3;A.onload=()=>pe.readBear(A,N),A.src=E+BD.atlas[N[0]]}Kv()}let Kh=-1,xm=0,jh=0,Qh=!1,ef=!1,tf=!1,nf=!1,sf=0,rf=-1,Pl=!1,_m=0,af=-1,Qv=0,Na=0,Ua=0,Yc=0,qr=0,ym=0,of=0,lf=0,cf=0,Zc=o?0:1,gb=!1,Mm=!1,$c=0,uf=!1,Jc=-1,Sm=0;e.loop((u)=>{let _=Math.min(0.05,u-(_m||u));if(_m=u,Kh<0)Kh=u;let A=Ue.getBoundingClientRect(),N=re,le=A.bottom>0;wi=Math.min(0,A.bottom-re),Fv(),Gn.frame(_);let ee=A.bottom>innerHeight*0.5;if(ee!==hm)hm=ee,Ve.style.opacity=ee?1:0,Ve.style.pointerEvents=ee?"auto":"none";if(A.bottom<innerHeight)Jv(_);if(!le){Gn.set("idle","");return}if(Mm)jv(_);Mm=!0;let Me=e.prog(Ue);if(o)Na=Me;else{let st=Math.exp(-10.5*_),Ze=Na-Me,Tt=(Ua+10.5*Ze)*_;if(Ua=(Ua-10.5*Tt)*st,Na=Me+(Ze+Tt)*st,Math.abs(Me-Na)<0.000001&&Math.abs(Ua)<0.00001)Na=Me,Ua=0}let Je=Na,ze=Je,Ne=v?M(Je):G(Je),wt=v?0:i(Je,g,T),pt=t(i(wt,0,0.14))*(1-t(i(wt,0.86,1)));if(ie<1){if(ie=s((performance.now()-Re)/380,0,1),Qv++%3===0||ie>=1)jn(ie)}if(O&&(++Q%2===0||ie>=1))He();if(fn.dirty||fn.e>0.55&&u-ym>0.05)ym=u,bt(u);Uv(u),vl.scale.x=Math.max(0.001,Vp.f);let qt=u-Kh,mt=o?1:t(s(qt/1.5,0,1));x.toneMappingExposure=(o?0.95:0.12+0.83*t(s(qt/0.5,0,1)))*Np.v;let Yt=Js?Js.beat():0,Pn=o?1:v?f(i(qt,0.1,1.1),1.15):f(i(qt,0.62,1.3),1.5),pi=o?1:i(qt,0.75,1.15);Ut.glow.opacity=o?0:Math.sin(Math.PI*i(qt,0.75,1.5))*0.35;let mn=d(i(Ne,0.035,0.09)),zi=d(i(Ne,0.1,0.145)),hn=v&&Ne<0.145?180*mn+180*zi:0,Tn=v?0:180*mn+180*zi+360*(d(i(Ne,0.275,0.35))+d(i(Ne,0.618,0.69))+d(i(Ne,0.862,0.935))),Qn=hn+Tn,In=t(i(Ne,0.155,0.19))*(1-t(i(Ne,0.27,0.3))),Vn=t(i(Ne,0.3,0.36))*(1-t(i(Ne,0.55,0.61))),cn=t(i(Ne,0.62,0.67))*(1-t(i(Ne,0.86,0.9))),mi=t(i(Ne,0.9,0.95)),ir=v?0:d(i(Ne,0.325,0.4))*(1-d(i(Ne,0.535,0.59))),ki=v?0:s(Gr,0,1)*(1-Vn)*(1-cn)*(1-pt),Gi=0;$p=pt,Zp=cn;let sr=o?0:v?Math.sin(u*0.9)*4:(Math.sin(u*0.8)*4.5+Math.sin(u*1.27+1)*2)*w,rr=o||v?0:(Math.sin(u*0.53)*4+Math.sin(u*0.91+2)*1.5)*w,hi=-18+(o?0:Math.sin(u*0.45)*6)+hn+(o?0:(1-t(i(qt,0.62,1.6)))*120);hi=n(hi,0,Math.max(Vn,cn,mi,In)),hi+=l.x*20*(1-cn)+Tn;let ei=n(6,54,Vn)-l.y*8;ei=n(ei,4,Math.max(cn,In));let Hi=n(0,-30,Vn);if(ei=n(ei,50,ki),Hi=n(Hi,-26,ki),ki)hi=n(hi,Tn,ki);let Yr=v?0:s((800-re)/120,0,1),Do=Yr*(1-Math.max(Vn,cn,In,mi,pt)),Lo=t(i(Ne,0.035,0.09)),Xn=n(1,v?0.9:0.77,Vn)*n(1,0.8,ki)*n(1,0.6,cn)*n(1,n(0.82,0.73,Yr),In)*n(1,n(0.86,0.62,Yr),mi)*(1-0.07*Do)*Math.max(0.001,Pn)*Nc.s,Bn=sr+Vn*(v?10:66*w)+ki*60*w-cn*N*0.05+In*N*n(0.1,0.076,Yr)+Do*n(17,-10,Lo)-mi*N*0.14+(1-mt)*20;if(pt>0){let ae=t(i(wt,0.25,0.82));ei=n(ei,56-l.y*6,pt),hi=n(hi,l.x*10+Tn,pt),Hi=n(Hi,ae*35,pt),Xn=n(Xn,1.06,pt),Bn=n(Bn,N*0.14+sr*0.5,pt)}if(!Ti){if(xn+=(-24*(Bi-ji)-(ji?1.45:2)*Math.sqrt(24)*xn)*_,Bi+=xn*_,ji&&Math.abs(Bi-ji)<0.6&&Math.abs(xn)<6)Bi-=ji,ji=0}if(Pt){if(Ov(_),Bv(_),gs>0&&!ui&&performance.now()-gs>230)ui=!0,Fc=!1;if(Ai=ui?Math.min(1,Ai+_/1.55):0,ui)Rn.t=u;if(ui&&!Fc&&Ai>0.08)Fc=!0,Sn(Lt.cur===3?"grav":"charge",0.5),As(10);if(ui&&Ai>0.3&&Math.random()<_*9)As(4+Math.round(6*Ai));Lt.holding(_,u,Ai,Rn.x/Y,1-Rn.y/re)}if(v){if(ze<0.8){let ae=i(ze,0.14,0.42),st=t(i(ze,0.4,0.5)),Ze=t(i(ze,0.55,0.64));ei=-8+t(ae)*1440-l.y*14,hi=n(o?25:Math.sin(u*0.7)*38,180+(o?0:Math.sin(u*0.6)*12),st)+l.x*26+(o?0:(1-t(i(qt,0.1,1.7)))*220),Hi=0,Bn=-Math.sin(Math.PI*ae)*N*0.24+sr*1.6+(1-mt)*20,Xn=n(1,1.12,st)*Math.max(0.001,1-Ze)*Math.max(0.001,Pn)*Nc.s,sf=st*(1-Ze);let Tt=Math.abs(ei-xm)/Math.max(_,0.001);if(!o&&!Z&&Tt>150&&Xn>0.3)jh+=_*Math.min(70,Tt/16);if(ze>0.45&&!Qh)Qh=!0,tf=!0;else if(ze<0.4)Qh=!1;if(ze>0.565&&!ef)ef=!0,nf=!0;else if(ze<0.5)ef=!1}else Xn*=f(i(ze,0.8,0.835),1.4),sf=0;xm=ei}if(Pt&&!o){let ae=Lt.S.bh.v,st=Lt.S.ult,Ze=rr*(1-cn);if(ae>0.01&&ci){let Et=ci.x,Nt=ci.y-(Kt.position.y-Bn);Ze+=Et*0.34*ae,Bn-=Nt*0.3*ae,hi+=s(Et/(Y*0.5),-1,1)*34*ae,ei-=s(Nt/(re*0.5),-1,1)*24*ae,Xn*=1-0.16*ae}if(st>0)Xn*=Math.pow(1-st,1.6),hi+=st*1080;let Tt=[ei,hi,Hi,Bn,Xn,Ze],Ft=[[11,0.5],[10,0.58],[10,0.55],[10,0.62],[15,0.5],[9,0.55]];if(!Ki.x||Math.abs(Ki.x[1]-hi)>900)Ki.x=Tt.slice(),Ki.v=[0,0,0,0,0,0];for(let Et=0;Et<2;Et++)for(let Nt=0;Nt<6;Nt++){let Dn=_/2;Ki.v[Nt]+=((Tt[Nt]-Ki.x[Nt])*Ft[Nt][0]*Ft[Nt][0]-2*Ft[Nt][1]*Ft[Nt][0]*Ki.v[Nt])*Dn,Ki.x[Nt]+=Ki.v[Nt]*Dn}if([ei,hi,Hi,Bn,Xn,Wp]=Ki.x,Xn=Math.max(0.001,Xn),Hi-=s((Ki.v[1]+xn)*0.011,-9,9),Ai>0.05)ei+=(Math.random()-0.5)*Ai*1.3,Hi+=(Math.random()-0.5)*Ai*1.1,Xn*=1-Ai*0.05}So=Bn,Cn.position.set(Pt&&!o?Wp:rr*(1-cn),-Bn,0),Cn.rotation.set(-ei*c,(hi+Bi)*c,-Hi*c-rr*0.004),Cn.scale.setScalar(Xn),Ut.scan.uniforms.uY.value=1.3-u*0.22%1.3,Ut.scan.uniforms.uO.value=pi;let ar=u*0.18,Il=o?0:Math.sin(u*1.2)*0.5+0.5;if(Oe.position.set(Math.cos(ar)*420,160+Math.sin(ar*0.7)*100,260+Math.sin(ar)*180),Lt){let ae=Lt.S.flash;Oe.intensity=0.75+ae*3.2,et.intensity=0.75+ae*2.4+Lt.S.hot*1.5,Ut.titanium.emissive.setRGB(1,0.2,0.03).multiplyScalar(Lt.S.hot*0.55)}et.position.set(-Math.cos(ar*0.8)*420,-60+Math.cos(ar*0.5)*100,240-Math.sin(ar*0.8)*180);let Zr=Ne>0.35&&Ne<0.57?1:0;yo.material.opacity=(0.5+0.15*Il+Math.max(Zr,cn,pt)*0.2)*mt,yo.position.y=-Bn,yo.scale.setScalar(Xn);let $r=Kt.position.y-Bn-_e/2*Xn-Fe;Aa.material.opacity=0.65*s(1-$r/260,0.15,1)*mt,Aa.scale.set(Xn*(1+$r/400),1,1),Mo.material.opacity=(0.8-Vn*0.3-pt*0.25)*pi,bl.material.uniforms.uO.value=mt*(1-pt*0.5),Ta.material.opacity=cn*(0.55+0.25*Il),Ta.position.y=-(ut*0.42+kt*0.7),Ta.scale.setScalar(n(0.4,1,cn)),Ml.material.opacity=cn*0.6,Ml.position.y=Ta.position.y-0.5,Ml.scale.setScalar(n(0.4,1,cn));let or=0;for(let ae=0;ae<V.length;ae++)if(Je+0.001>=V[ae][1])or=ae;if(or!==af){if(af>=0&&!o)Gn.hop(),uf=!0;[...Ve.children].forEach((ae,st)=>{ae.classList.toggle("on",st===or),ae.classList.toggle("show",st===or)}),clearTimeout(um),um=setTimeout(()=>Ve.querySelectorAll(".show").forEach((ae)=>ae.classList.remove("show")),1600),af=or}let lr=(v?s(1-t(i(ze,0.52,0.58))+t(i(ze,0.92,0.97)),0,1):s(1-t(i(Ne,0.02,0.07))+t(i(Ne,0.92,0.97)),0,1))*mt;Nr.forEach((ae)=>{if(ae.grp.visible=lr>0.01,!ae.grp.visible)return;let st=ae.i/Nr.length*Math.PI*2+(o?0:u*0.32*ae.sp)+Je*6,Ze=oe*0.98*n(0.45,1,lr),Tt=Math.sin(st)*Ze,Ft=Math.cos(st)*Ze*0.8,Et=ae.yo+Math.cos(st)*Ze*0.22+Math.sin(u*1.2+ae.i)*7*w,Nt=0;if(ae.dead>0)ae.dead-=_,ae.sv=ae.svv=0;else ae.svv+=((1-ae.sv)*160-11*ae.svv)*_,ae.sv+=ae.svv*_;if(ae.grp.position.set(Tt,-Et,Ft),Lt&&Lt.S.bh.v>0.02&&ci)Nt=t(s(Lt.S.bh.v*1.9-0.15-ae.i*0.1,0,1)),Rt.set(ci.x,ci.y-Kt.position.y,ci.z),ae.grp.position.lerp(Rt,Nt);ae.grp.rotation.set(0,(o?20:u*50+ae.i*40)*c+Nt*9,-Math.sin(u+ae.i)*12*c),ae.grp.scale.setScalar(Math.max(0.001,lr*Math.max(0,ae.sv)*(1-Nt)))}),_l.forEach((ae)=>{let st=o?In>0.5?1:0:f(i(Ne,0.18+ae.i*0.02,0.215+ae.i*0.02)),Ze=t(i(Ne,0.265+ae.i*0.006,0.295+ae.i*0.006)),Tt=s(st*2,0,1)*(1-Ze);if(ae.a=st,ae.m.visible=Tt>0.001,!ae.m.visible)return;ae.m.material.opacity=Tt;let Ft=n(-_e*0.3,-N*0.3+ae.i*66*w,st)-Ze*N*0.25,Et=n(-40,40+(2-ae.i)*14,st)+Ze*80;ae.m.position.set((ae.i-1)*Ze*100,-Ft,Et+ae.z*w),ae.m.rotation.x=-((1-st)*-40+Ze*12)*c+ae.flip,ae.m.scale.setScalar(n(0.35,1,st))});let Jr=0;if(_a){if(El+=((Ps-Gr)*90-13*El)*_,Gr=Math.max(0,Gr+El*_),Ps===0&&Gr<0.002&&Math.abs(El)<0.02)Gr=El=0;if(pt>0.05||cn>0.2||Ps&&!Da&&Math.abs(Je-Jp)>0.035)Ps=0;Gc=o?ir:Math.max(ir,Gr*(1-pt)),Gi=_a.update(Gc,u,_)}let Fa=t(i(Ne,0.62,0.65))*(1-t(i(Ne,0.88,0.91)));Cn.updateMatrixWorld();let No=Math.abs(Cn.matrixWorld.elements[10])/Math.max(0.001,Xn),Ds=pi*(1-Fa)*(1-pt)*s((No-0.12)/0.25,0,1);Lr.forEach((ae)=>{let st=Ne<0.48?f(i(Ne,0.35+(ae.i+1)*0.014,0.41+(ae.i+1)*0.014)):1-t(i(Ne,0.53,0.57));if(ae.i===2)Jr=st;if(ae.grp.position.z=he+(0.8+ae.i*0.25)*w+Gi+Math.max(0,v?st:Math.max(st,Gr*(1-pt)))*(ae.i+1)*(v?62:36)*w,ae.shadow)ae.shadow.position.z=he+0.42*w+Gi;if(ae.mesh.material.opacity=Ds*(v?s(st*4,0,1):1),ae.shadow)ae.shadow.material.opacity=s(st,0,1)*0.5*Ds,ae.shadow.scale.setScalar(1+Math.max(0,st)*0.3)}),Ut.bar.opacity=Ds*(v?s(Jr*4,0,1):1);let Oa=i(Ne,0.57,0.61);Sl.material.opacity=Oa>0&&Oa<1?(1-Oa)*0.5:0,Sl.scale.setScalar((1+Oa*0.35)*Xn),Sl.position.y=-Bn,Ut.scrA.color.setScalar(pi),Ut.price.opacity=pi*(1-Fa),Ut.island.opacity=pi,Ut.scrB.opacity=Fa*pi;let hf=i(Ne,0.66,0.73),Qe=t(i(Ne,0.85,0.89));if(Ut.mini.opacity=Fa*s(1-t(i(Ne,0.66,0.7))+Qe,0,1),ya)ya.material.opacity=pt*0.7,Ma.material.opacity=pt*0.3,Ma.visible=pt>0.01,Ma.position.z=he+8*w+u*0.3%1*$e,hs.visible=pt>0.01&&!Z,hs.material.uniforms.uOp.value=pt,hs.material.uniforms.uT.value=u,xl.forEach((ae)=>{let st=o?pt>0.5?1:0:f(i(wt,0.12+ae.i*0.018,0.24+ae.i*0.018),1.1)*(1-t(i(wt,0.84,0.95)));if(ae.g=st,ae.grp.visible=st>0.003,ae.grp.visible)ae.grp.scale.set(1+ae.hop*0.5,1+ae.hop*0.5,Math.max(0.001,st*(1+ae.hop*0.16)))});let Gt=a(wt,0.42,0.84,0.04);if(xe("hi",Gt),!v&&cn>0.2){if(!Ti){if(Hr+=-Wr*_,Wr*=Math.exp(-_*1.9),Math.abs(Wr)<40)Wr*=Math.exp(-_*8),Hr+=(Math.round(Hr/45)*45-Hr)*(1-Math.exp(-_*7))}}else if(Hr)Hr=Wr=0;let Ht=t(i(Ne,0.73,0.85))*315+Hr,un=Ne>0.655&&Ne<0.895,an=-1,Hn=-1e9;Sa.forEach((ae)=>{if(ae.grp.visible=un,!un)return;let st=(ae.i*45-Ht)*Math.PI/180,Ze=(o?1:f(i(hf,ae.i*0.06,ae.i*0.06+0.5)))*(1-Qe),Tt=Math.sin(st)*ut,Ft=Math.cos(st)*ut,Et=Math.cos(st)*ut*0.42+10*w+(o?0:Math.sin(u*1.2+ae.i)*2.5*w),Nt=Math.max(0,Math.cos(st))**4;if(ae.grp.position.set(Tt*Ze,-(Et*Ze-(1-Ze)*N*0.02)+Nt*6*w,Ft*Ze),ae.grp.rotation.set(-(1-Ze)*50*c,-Math.sin(st)*22*Ze*c,0),ae.grp.scale.setScalar(n(0.25,1+Nt*0.16,Ze)),ae.card.material.opacity=n(0.2,0.6+0.4*Nt,s(Ze,0,1)),!v)ae.card.material.color.setScalar(0.8);if(ae.pulse=(ae.pulse||0)*Math.exp(-_*3),ae.glow.material.opacity=Nt*s(Ze,0,1)*(v?0.55:0.4)+ae.pulse*(v?0.7:0.35),Ft*Ze>Hn)Hn=Ft*Ze,an=ae.i});let ti=a(Ne,0.72,0.86,0.02);if(xe("bk",ti),ti>0&&an!==rf){if(rf>=0)Jc=an;if(rf=an,sm(r("bkn"),Sa[an].n,0.5),!o)gsap.fromTo("#bkn",{y:8,opacity:0.4},{y:0,opacity:1,duration:0.5,ease:"power3.out",overwrite:!0})}if(Ne>0.935&&!Pl){if(Pl=!0,Hv(),Gn.poke(),Gn.hop(),Pt)Uh(0.1,0.3,0.6,0.16),Pt.shatter(er.set(0,Kt.position.y-Bn,0),80,{w:oe*0.8,h:_e*0.8,speed:640,size:[5,18],up:200,lite:Z}),gsap.delayedCall(0.08,()=>Fh(5,2)),Sn("crack"),Sn("boom"),As([18,40,30]);Rs(0.5,3.6),Ca(),Pc(2.4),Nv()}else if(Ne<0.9)Pl=!1;if(Wv(_),ft.position.set(0,pt*90+cn*30,Ee()*n(1,1.05,mi)*n(1,0.97,pt)),ft.lookAt(0,-pt*20+cn*8,0),ft.updateMatrixWorld(),R.updateMatrixWorld(),bi&&Pt)bi.visible=!Z&&!Pt.st.on;if(bi&&bi.visible)bi.matrix.multiplyMatrices(Ir,wn.matrixWorld),bi.updateMatrixWorld(!0);if(Oi){if(Ke.strength>0.4)Ke.strength=0.36;if(Oi.scale.setScalar(1-0.3*cn-0.2*mi+(o?0:Math.sin(u*1.7)*0.006)),Oi.updateMatrixWorld(!0),go.visible=!Z,!Z)go.matrix.multiplyMatrices(Ir,Oi.matrixWorld),go.updateMatrixWorld(!0)}if(ma.uniforms.uRes.value.set(Y*te,re*te),er.set(0,Kt.position.y-Bn,0),v){while(jh>=1)jh-=1,Oh(1,["gold","white","amber"]);if(er.set(0,Kt.position.y-Bn,0),tf)tf=!1,Rs(0.5,3.4,wc(2.2)),Ca(),wl(),ps=1.3,Jn(er,150,{speed:420,life:[0.5,1.3],size:[2.2,5.6],pal:["gold","amber","white"],drag:2.3,grav:120});if(nf)nf=!1,Pc(2.2),Rs(0.3,3.8,wc(2.4)),Ca(),ps=1.6,Jn(er,320,{speed:600,life:[0.7,1.7],size:[2.2,6.2],pal:["gold","amber","white"],drag:1.8,grav:160,hdr:1.6});if(fs){let ae=ze>0.57&&ze<0.83;if(fs.visible=ae,js.visible=ae&&!Z,ae){let Ze=t(i(ze,0.785,0.81));if(vo.forEach((Tt,Ft)=>{let Et=0.58+Tt.k*0.14,Nt=ze>Et,Dn=o?1:f(i(ze,Et,Et+0.035),1.25);if(Is.position.set(Tt.x,Tt.y+(1-Dn)*N*0.6,Rc),Is.rotation.set(0,Tt.rot,0),Is.scale.setScalar(Nt?Math.max(0.001,1-Ze):0.001),Is.updateMatrix(),fs.setMatrixAt(Ft,Is.matrix),Nt&&Dn>=0.999&&!Tt.landed){if(Tt.landed=!0,Tt.top&&!o){if(Rt.set(Tt.x,Tt.y+xo*0.3,Rc),Kt.localToWorld(Rt),Jn(Rt,22,{speed:200,life:[0.35,0.8],size:[1.8,4],pal:["gold","white"],grav:80,drag:2.6}),Tt.i===0)Ca()}}else if(!Nt)Tt.landed=!1}),fs.instanceMatrix.needsUpdate=!0,js.visible)js.matrix.multiplyMatrices(Ir,Kt.matrixWorld),js.matrixWorldNeedsUpdate=!0}let st=t(i(ze,0.6,0.66))*(1-t(i(ze,0.78,0.8)));Ph.forEach((Ze)=>{if(st>0.01)Rt.set(Ze.x,Fe-Kt.position.y,Rc+xo*1.2),Kt.localToWorld(Rt),Rt.project(ft),Ze.el.style.left=((Rt.x*0.5+0.5)*Y).toFixed(1)+"px",Ze.el.style.top=((-Rt.y*0.5+0.5)*re+8).toFixed(1)+"px";Ze.el.style.opacity=st.toFixed(3)})}}if(!o&&!v){if($c===0)$c=1,Dv(Rt.set(0,Kt.position.y,0));if($c===1&&qt>0.62)$c=2,Lv(Rt.set(0,Kt.position.y,0))}if(uf)uf=!1,Iv(er.set(0,Kt.position.y-Bn,0));_l.forEach((ae)=>{if((ae.a||0)>0.55&&!ae.popped&&ae.m.visible)ae.popped=!0,ae.m.getWorldPosition(Rt),Jn(Rt,26,{speed:220,life:[0.4,0.9],size:[2,4.5],pal:["cyan","violet","white"],grav:40}),Sn("ding",0.1);else if((ae.a||0)<0.1)ae.popped=!1});let Wi=Math.abs(Qn-Sm)/Math.max(_,0.001);if(Sm=Qn,!o&&!Z&&mt>0.9){if(Wi>70)Oh(Math.min(5,Math.floor(Wi/110*_*60+Math.random())),["cyan","violet","gold"]);if(Math.abs(xn)>140)Oh(Math.min(4,Math.floor(Math.abs(xn)/160*_*60+Math.random())),["cyan","white"])}if(!o&&mt>0.5){Nh+=_*(Z?6:16);while(Nh>=1){Nh-=1;let ae=(Math.random()-0.5)*oe*2.4,st=(Math.random()-0.5)*oe*1.4-20*w;ga(ae,Fe+2,st,(Math.random()-0.5)*18,38+Math.random()*62,(Math.random()-0.5)*18,1.8+Math.random()*1.4,(1.3+Math.random()*1.9)*w,oi[["cyan","violet","gold","cyan"][Math.random()*4|0]],0.25,-14,1.3)}}let Ei=s(Jr,0,1)*Ds;if(wa.material.opacity=Ei*0.85,Ei>0.01){let ae=wa.geometry.attributes.position.array,st=0;if(Lr.forEach((Ze)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([Tt,Ft])=>{let Et=Tt*Ze.w/2,Nt=Ze.grp.position.y+Ft*Ze.h/2;ae[st++]=Et,ae[st++]=Nt,ae[st++]=he+0.5*w+Gi,ae[st++]=Et,ae[st++]=Nt,ae[st++]=Ze.grp.position.z})}),wa.geometry.attributes.position.needsUpdate=!0,!Z&&Ei>0.4){Or.set(0,0,1).transformDirection(Cn.matrixWorld),qr=Math.min(6,qr+_*110);while(qr>=1){qr-=1;let Ze=Lr[1+(Math.random()*2|0)],Tt=Math.random()<0.5?-1:1,Ft=Math.random()<0.5?-1:1;Rt.set(Tt*Ze.w/2,Ze.grp.position.y+Ft*Ze.h/2,he+0.5*w+Gi),Cn.localToWorld(Rt);let Et=110+Math.random()*80;ga(Rt.x,Rt.y,Rt.z,Or.x*Et,Or.y*Et,Or.z*Et,0.55+Math.random()*0.4,(1.6+Math.random()*1.8)*w,oi.cyan,0,0,1.6)}}}if(Gp.forEach((ae,st)=>{let Ze=(u*0.45+st/3)%1;ae.visible=pt>0.01,ae.scale.setScalar(0.12+Ze*0.95),ae.material.opacity=(1-Ze)*pt*0.55}),xl.forEach((ae)=>{if(ae.g>0.85&&!ae.popped&&ae.grp.visible)ae.popped=!0,Rt.set(0,0,ae.top),ae.grp.localToWorld(Rt),Jn(Rt,10,{speed:150,life:[0.35,0.7],size:[1.8,3.6],pal:[ae.up?"cyan":"pink","white"],grav:30,drag:2.6});else if(ae.g<0.1)ae.popped=!1}),Jc>=0){Sn("tinkle");let ae=Sa[Jc];ae.card.getWorldPosition(Rt),Jn(Rt,34,{speed:260,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:50}),ae.pulse=1,Jc=-1}if(cn>0.5&&!Z&&!o)for(qr=Math.min(6,qr+_*110);qr>=1;qr--){let ae=Math.random()*Math.PI*2;Rt.set(Math.cos(ae)*ut*1.2,Ta.position.y,Math.sin(ae)*ut*1.2),Kt.localToWorld(Rt),ga(Rt.x,Rt.y,Rt.z,0,50+Math.random()*60,0,1.2+Math.random()*0.6,(1.8+Math.random()*2)*w,oi[Math.random()<0.7?"cyan":"violet"],0.4,-10,1.4)}if(_o.length){if(mi>0.5&&mt>0.9&&!yl){if(yl=!0,_o.forEach((Ze,Tt)=>{Ze.t0=u+0.2+Tt*0.13,Ze.popped=!1}),!o)Jn(Rt.set(0,Kt.position.y-Bn,40*w),60,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["instagram","facebook","youtube","whatsapp","telegram"],grav:40})}else if(mi<0.2&&yl)yl=!1;let st=oe*0.98;_o.forEach((Ze,Tt)=>{Ze.a=yl?o?1:s((u-Ze.t0)/0.75,0,1):Math.max(0,Ze.a-_*3);let Ft=Ze.a,Et=o?Ft>0?1:0:f(Ft,1.6),Nt=o?1:t(Ft);if(Ze.grp.visible=Et>0.01,!Ze.grp.visible){Ze.mir.visible=!1;return}let Dn=(o?0:u*0.3)+Tt*Math.PI*2/5+0.35,Di=st*Nt;if(Ze.grp.position.set(Math.sin(Dn)*Di,-Bn+_e*0.05-Math.cos(Dn)*Di*0.1+(o?0:Math.sin(u*1.2+Tt*1.7)*4*w),Math.cos(Dn)*Di*0.9+12*w),Ze.grp.rotation.set(o?0:Math.sin(u*0.8+Tt)*0.08,-Math.sin(Dn)*0.5+(1-Nt)*3.2,o?0:Math.sin(u*0.6+Tt*2)*0.05),Ze.grp.scale.setScalar(Math.max(Et,0.001)),Ft>=1&&!Ze.popped)Ze.popped=!0,Ze.grp.getWorldPosition(Rt),Jn(Rt,36,{speed:220,life:[0.45,1],size:[2,4.4],pal:[Ze.k,Ze.k,"white"],grav:50});if(Ze.grp.updateMatrixWorld(!0),!Z&&bi&&!(Pt&&Pt.st.on))Ze.mir.visible=!0,Ze.mir.matrix.multiplyMatrices(Ir,Ze.grp.matrixWorld),Ze.mir.updateMatrixWorld(!0);else Ze.mir.visible=!1})}if(ba){let ae=lr>0.01&&!o&&!Z,st=Es;Yc+=_;let Ze=Yc>=0.016129032258064516;if(Ze)Yc=Math.min(Yc-0.016129032258064516,0.016129032258064516);Nr.forEach((Tt)=>{if(ae)if(Tt.grp.getWorldPosition(Rt),Ze||!Tt.hist.length){let Ft=Tt.hist.length>=Ea?Tt.hist.pop():[0,0,0];Ft[0]=Rt.x,Ft[1]=Rt.y,Ft[2]=Rt.z,Tt.hist.unshift(Ft)}else{let Ft=Tt.hist[0];Ft[0]=Rt.x,Ft[1]=Rt.y,Ft[2]=Rt.z}else if(Tt.hist.length)Tt.hist.pop();for(let Ft=0;Ft<Ea;Ft++){let Et=Tt.i*Ea+Ft,Nt=Tt.hist[Ft];if(Nt){st.p.array[Et*3]=Nt[0],st.p.array[Et*3+1]=Nt[1],st.p.array[Et*3+2]=Nt[2];let Dn=1-Ft/Ea;st.s.array[Et]=(1.5+5*Dn)*w,st.a.array[Et]=Dn*Dn*0.55*Math.max(lr,0.25)}else st.a.array[Et]=0,st.s.array[Et]=0}}),st.p.needsUpdate=!0,st.s.needsUpdate=!0,st.a.needsUpdate=!0,ba.visible=Nr.some((Tt)=>Tt.hist.length)}Av(Pt?_*Pt.st.ts:_),Ur.material.uniforms.uT.value=u,ps=Math.max(0,ps-_*1.4),Ur.material.uniforms.uO.value=(v?mt*(0.65+0.35*Math.max(cn,mi,pt,In))*(1-Vn*0.5):0)+ps*mt,Ur.visible=Ur.material.uniforms.uO.value>0.004,Ur.position.y=-Bn,$s.uT.value=u;let Qi=u-Rn.t<0.5;Rn.s=n(Rn.s,Qi?1:0,1-Math.exp(-_*6)),Ia.set(Rn.x/Y*2-1,-(Rn.y/re)*2+1),Xr.set(Ia.x,Ia.y,0.5).unproject(ft).sub(ft.position).normalize();let Vi=-ft.position.z/Xr.z;if(Cs.material.uniforms.uF.value.copy(ft.position).addScaledVector(Xr,Vi),Cs.material.uniforms.uFS.value=Rn.s,Cs.material.uniforms.uT.value=u,Cs.material.uniforms.uO.value=mt,Fr.material.uniforms.uT.value=u,Fr.material.uniforms.uO.value=mt,pe){let ae=(Di,cr=0.03)=>d(i(Je,Di-cr*0.45,Di+cr)),st=ae(V[1][1])+ae(V[2][1])+ae(V[3][1],0.04)+ae(g,0.035)+ae(V[5][1]-0.02,0.035)+ae(V[6][1]-0.012,0.035),Ze=o?1:1-Math.pow(1-i(qt,0.62,2.3),4);of=mi>0.9&&Ne>0.935?of+_:0,lf=s(lf+(of>1.5?_/1.7:-_/0.8),0,1),cf=s(cf+(Lt.S.nova?_/1.1:-_/1.3),0,1);let Tt=n(st+d(lf)*(st>5.98?1:0),7,d(cf));pe.frame({t:u,dt:_,mood:Lt.mood,air:li.active?li.vel:null,hot:Lt.S.hot,stage:Tt,P:Je,vel:Ua,born:Math.max(0.02,Ze),vis:(o?1:t(i(qt,0.6,1.1)))*(1+Yt*0.3)*(1-0.75*Lt.S.ult),py:Bn,glow:Math.max(Jr*Zr,cn,In*0.6,pt),finger:Cs.material.uniforms.uF.value,fingerS:Rn.s,lite:Z,dpr:te,charge:Ai,bodyO:pi*(1-Vn*0.55)*(1-pt*0.6)*(1-ki*0.5)*(0.8+0.2*Il+Yt*0.5)*(1-Lt.S.ult)});{let Di=1-0.55*Math.min(1,Lt.S.glare);Ut.lesson.color.setScalar(Di),Ut.ask.color.setScalar(Di)}let Ft=o?0:Math.max(Lt.S.frost*(1-0.62*pt),(1-t(i(qt,1.15,3.1)))*1.05,t(i(Ne,0.79,0.9))*(Pl?0:1)*(Ne<0.935?1:0));Zc+=(Ft-Zc)*(1-Math.exp(-_*(Pl?26:9))),Lt.frame(_,u,{p:Je,age:qt,vis:o?0:t(i(qt,2,3.4))}),Lp.step(_),li.step(_),Fi.step(_),$s.tW.value=Fi.tex,$s.uWO.value=Fi.on?1:0;let Et=Lt.S.midas;if(Pr.uGk.value=Et.k,Pr.uGd.value.set(Et.c.x,Et.c.y,Et.c.z,Et.r),Ks.visible=Et.k>0.01&&Et.r>1&&Et.r<555*w,Ks.visible)Ks.material.uniforms.uC.value.copy(Pr.uGd.value),Ks.material.uniforms.uT.value=u;if(Et.k>0.001)Tc.copy(Cn.matrixWorld).invert(),Pr.uPI.value.copy(Tc);if(Js)Js.level(Lt.S.busy||Lt.S.nova?1:[0.32,0.5,0.58,0.36,0.72,0.8,1][Math.max(0,or)]);if(Ke.strength=0.55+Yt*0.14,Ao)if(Hh-=_,Hh<=0||!Ao.grp.visible)Ao=null,Vr.classList.remove("on");else Rt.set(0,0,Ao.top),Ao.grp.localToWorld(Rt),Lt.uvOf(Rt,nr),Vr.style.transform=`translate(${s(nr.x*Y,84,Y-84).toFixed(1)}px,${((1-nr.y)*re-14).toFixed(1)}px) translate(-50%,-100%)`,Vr.classList.add("on");Pt.frame(_,u,Zc<0.004?0:Zc,Fe);let Nt=pe.sun(Y/re,Je),Dn=Ae.uniforms;Dn.uSun.value.set(Nt[0],Nt[1],(0.8+0.4*mi+ps*0.18)*(1-Vn*0.3)*(1+Lt.S.nova*0.6||1)),Dn.uAsp.value=Y/re,Dn.uL.value=Z||o?0:mt,Dn.tB.value=Ke.renderTargetsVertical[2].texture,Dn.tH.value=Ke.renderTargetsHorizontal[3].texture,R.environmentRotation.set(0,(o?0:Math.sin(u*0.22)*0.7)+Je*5+l.x*1.2,0),yo.material.color.copy(pe.c1).multiplyScalar(0.36),Oe.color.copy(pe.c1).lerp(Dp,0.45),et.color.copy(pe.c2).lerp(Dp,0.45)}if(v)ge("h-a",1-t(i(ze,0.06,0.16)),-30),ge("h-b",a(ze,0.43,0.57)),ge("h-n",a(ze,0.64,0.79),-16),ge("h-h",0),ge("c1",a(ze,0.17,0.42)),ge("c2",a(ze,0.21,0.42)),ge("c3",a(ze,0.27,0.43)),ge("src",t(i(ze,0.64,0.7))*(1-t(i(ze,0.78,0.8))));else ge("h-a",1-t(i(Ne,0.02,0.06)),-30),ge("h-b",a(Ne,0.05,0.15)),ge("h-n",a(Ne,0.19,0.3)),ge("c1",a(Ne,0.4,0.54)),ge("c2",a(Ne,0.42,0.54)),ge("c3",a(Ne,0.44,0.55)),ge("h-h",a(wt,0.06,0.92),-16);ge("h-d",a(Ne,0.64,0.88),-16),ge("h-c",t(i(Ne,0.93,0.97)));let xs=Ne>0.95;if(q("h-c")._cta!==xs)q("h-c")._cta=xs,r("h-c").querySelectorAll(".endcta,.follow").forEach((ae)=>ae.style.pointerEvents=xs?"auto":"none");if(tm.forEach((ae)=>{let st=se[ae.id]??0;if(st>0.05&&!ae.on)ae.on=!0,Vv(ae);else if(st<0.01)ae.on=!1}),Xv.forEach((ae)=>{let st=se[ae.id]??0;if(st>0.05&&!ae.on)ae.on=!0,sm(ae.b,ae.text,0.7);else if(st<0.01)ae.on=!1}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([ae,st,Ze],Tt)=>{let Ft=se[ae]??0;if(Ft<0.01)return Co(Eo[Tt],0,0,0);let Et=Ro[ae],Nt=[Ze?Et.l+Et.w-34:Et.l+34,Et.t+(1-Ft)*16];Co(Eo[Tt],Nt,Yv(Zv(Lr[st].mesh,Lr[st].w,Lr[st].h),Nt[0],Nt[1]),Ft)}),ti>0.01&&an>=0){let ae=Xh(Sa[an].card,0,-kt/2);Co(Eo[3],[Y/2,Ro.bk.t-6],[ae[0],ae[1]+4],ti)}else Co(Eo[3],0,0,0);if(Gt>0.01&&mo&&mo.grp.visible)Co(Eo[4],[Ro.hi.l+Ro.hi.w-12,Ro.hi.t-4],Xh(mo.grp,0,0,mo.top),Gt);else Co(Eo[4],0,0,0);if(v&&ze<0.8)if(ze<0.06)Gn.set("idle",o||qt>3.3?"Heads or tails? Scroll!":"");else if(ze<0.43)Gn.set("happy","Don't guess. Learn!");else if(ze<0.6)Gn.set("idle","");else Gn.set("happy","Real gold prices!");else if(A.bottom<innerHeight*0.6)Gn.set("idle","");else if(pt>0.3)Gn.set("happy","Real gold candles, in 3D!");else if(Ne<0.04)Gn.set("idle",o||!Lt?o||qt>3.3?"Hi, I'm Ice! Scroll down":"":qt<3.3?"":qt<7?"Hi, I'm Ice! Scroll down":(vn.on?Qp.concat(["Shake your phone!","Tilt your phone!"]):Qp)[Math.floor((qt-7)/4.5)%(vn.on?8:6)]);else if(In>0.3)Gn.set("happy","Lessons come to your phone");else if(Vn>0.3)Gn.set("idle","Real prices, real lessons");else if(cn>0.3)Gn.set("happy","Practise on demo first!");else if(Ne>0.92)Gn.set("hello","");else Gn.set("idle","");xe("hint",Ne<0.02&&qt>1.6?1:0);let Ls=(Je*100).toFixed(1)+"%";if(q("prog")._w!==Ls)q("prog")._w=Ls,q("prog").style.width=Ls;if(ve.uT.value=u,ve.uA.value=v?sf:Math.max(Jr*Zr,cn,In*0.6,pt),ve.uK.value.set(Lc[0],Lc[1],u-kh),Ae.uniforms.uT.value=u,Pt)Pt.reflect([va,Aa,Mo,bi,Fr,Ts,bl,Lt.wx]);Ce.render(_)})})();})();

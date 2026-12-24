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
(()=>{var sp="188";var rp=0,Jh=1,ap=2;var ao=1,op=2,ra=3,aa=0,Bn=1,Xn=2,Ki=0,oo=1,Wt=2,$h=3,Kh=4,lp=5;var oa=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,_p=204,xp=205,vp=206,yp=207,Mp=208,Sp=209,bp=210,wp=211,Tp=212,Ap=213,Ep=214,Rp=0,Cp=1,Ip=2,Qh=3,Pp=4,Lp=5,Dp=6,Np=7,Up=0,Fp=1,Op=2,Ri=0,lo=1,co=2,ho=3,uo=4,fo=5,po=6,ar=7;var or=301,Es=302,mo=303,go=304,Bp=1000,ec=1001,zp=1002,ti=1003,tc=1004;var jh=1005;var Yn=1006,kp=1007;var la=1008;var _i=1009,Gp=1010,Hp=1011,_o=1012,eu=1013,Rs=1014,Ci=1015,Rn=1016,tu=1017,nu=1018,lr=1020,Wp=35902,Vp=35899,Xp=1021,qp=1022,Qi=1023,cr=1026,ji=1027,Yp=1028,iu=1029,hr=1030,su=1031;var ru=1033,nc=33776,ic=33777,sc=33778,rc=33779,au=35840,ou=35841,lu=35842,cu=35843,hu=36196,uu=37492,du=37496,fu=37488,pu=37489,ac=37490,mu=37491,gu=37808,_u=37809,xu=37810,vu=37811,yu=37812,Mu=37813,Su=37814,bu=37815,wu=37816,Tu=37817,Au=37818,Eu=37819,Ru=37820,Cu=37821,Iu=36492,Pu=36494,Lu=36495,Du=36283,Nu=36284,oc=36285,Uu=36286;var Fu=0,Zp=1,ur="",xo="srgb",Ou="srgb-linear",Bu="linear",Jt="srgb";var Jp=512,$p=513,Kp=514,zu=515,Qp=516,jp=517,ku=518,Gu=519;var ca=35048;var Hu="300 es",Wu=2000;function Ng(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Ug={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Ug.Float16Array=Float16Array;function Fg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function no(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function em(){let e=no("canvas");return e.style.display="block",e}var gf={},ia=null;function Vu(...e){let t="THREE."+e.shift();if(ia)ia("log",t,...e);else console.log(t,...e)}function tm(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ct(...e){e=tm(e);let t="THREE."+e.shift();if(ia)ia("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function lt(...e){e=tm(e);let t="THREE."+e.shift();if(ia)ia("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function si(...e){let t=e.join(" ");if(t in gf)return;gf[t]=!0,ct(...e)}function nm(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var im={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class es{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,Jl=180/Math.PI;function ha(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[e&255]+Fn[e>>8&255]+Fn[e>>16&255]+Fn[e>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[n&63|128]+Fn[n>>8&255]+"-"+Fn[n>>16&255]+Fn[n>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function At(e,t,n){return Math.max(t,Math.min(n,e))}function Og(e,t){return(e%t+t)%t}function gh(e,t,n){return(1-n)*e+n*t}function lc(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Xu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bg(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Xu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function zg(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Xu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class fe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ts{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],f=s[r+0],h=s[r+1],_=s[r+2],x=s[r+3];if(d!==x||o!==f||l!==h||c!==_){let S=o*f+l*h+c*_+d*x;if(S<0)f=-f,h=-h,_=-_,x=-x,S=-S;let p=1-a;if(S<0.9995){let m=Math.acos(S),R=Math.sin(m);p=Math.sin(p*m)/R,a=Math.sin(a*m)/R,o=o*p+f*a,l=l*p+h*a,c=c*p+_*a,d=d*p+x*a}else{o=o*p+f*a,l=l*p+h*a,c=c*p+_*a,d=d*p+x*a;let m=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=m,l*=m,c*=m,d*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],d=s[r],f=s[r+1],h=s[r+2],_=s[r+3];return e[t]=a*_+c*d+o*h-l*f,e[t+1]=o*_+c*f+l*d-a*h,e[t+2]=l*_+c*h+a*f-o*d,e[t+3]=c*_-a*d-o*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),d=a(s/2),f=o(n/2),h=o(i/2),_=o(s/2);switch(r){case"XYZ":this._x=f*c*d+l*h*_,this._y=l*h*d-f*c*_,this._z=l*c*_+f*h*d,this._w=l*c*d-f*h*_;break;case"YXZ":this._x=f*c*d+l*h*_,this._y=l*h*d-f*c*_,this._z=l*c*_-f*h*d,this._w=l*c*d+f*h*_;break;case"ZXY":this._x=f*c*d-l*h*_,this._y=l*h*d+f*c*_,this._z=l*c*_+f*h*d,this._w=l*c*d-f*h*_;break;case"ZYX":this._x=f*c*d-l*h*_,this._y=l*h*d+f*c*_,this._z=l*c*_-f*h*d,this._w=l*c*d+f*h*_;break;case"YZX":this._x=f*c*d+l*h*_,this._y=l*h*d+f*c*_,this._z=l*c*_-f*h*d,this._w=l*c*d-f*h*_;break;case"XZY":this._x=f*c*d-l*h*_,this._y=l*h*d-f*c*_,this._z=l*c*_+f*h*d,this._w=l*c*d+f*h*_;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10],f=n+a+d;if(f>0){let h=0.5/Math.sqrt(f+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+o*l+r*d-a*c,this.y=n+o*c+a*l-s*d,this.z=i+o*d+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var _h=new N,_f=new ts;class xt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],d=n[7],f=n[2],h=n[5],_=n[8],x=i[0],S=i[3],p=i[6],m=i[1],R=i[4],E=i[7],T=i[2],C=i[5],I=i[8];return s[0]=r*x+a*m+o*T,s[3]=r*S+a*R+o*C,s[6]=r*p+a*E+o*I,s[1]=l*x+c*m+d*T,s[4]=l*S+c*R+d*C,s[7]=l*p+c*E+d*I,s[2]=f*x+h*m+_*T,s[5]=f*S+h*R+_*C,s[8]=f*p+h*E+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=c*r-a*l,f=a*o-c*s,h=l*s-r*o,_=t*d+n*f+i*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=d*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=f*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=h*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var xh=new xt,xf=new xt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),vf=new xt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function kg(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=na(s.r),s.g=na(s.g),s.b=na(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:xf,fromXYZ:vf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:xf,fromXYZ:vf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var It=kg();function Ji(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function na(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Hr;class qu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Hr===void 0)Hr=no("canvas");Hr.width=e.width,Hr.height=e.height;let i=Hr.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ji(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ji(t[n]/255)*255);else t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Gg=0;class vo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=ha(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(vh(i[r].image));else s.push(vh(i[r]))}else s=vh(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function vh(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return qu.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return ct("Texture: Unable to serialize Texture."),{}}var Hg=0,yh=new N;class Mn extends es{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Mn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ha(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=300;Mn.DEFAULT_ANISOTROPY=1;class en{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],d=o[8],f=o[1],h=o[5],_=o[9],x=o[2],S=o[6],p=o[10];if(Math.abs(c-f)<0.01&&Math.abs(d-x)<0.01&&Math.abs(_-S)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(d+x)<0.1&&Math.abs(_+S)<0.1&&Math.abs(l+h+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,E=(h+1)/2,T=(p+1)/2,C=(c+f)/4,I=(d+x)/4,g=(_+S)/4;if(R>E&&R>T)if(R<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(R),i=C/n,s=I/n;else if(E>T)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=C/i,s=g/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=I/s,i=g/s;return this.set(n,i,s,t),this}let m=Math.sqrt((S-_)*(S-_)+(d-x)*(d-x)+(f-c)*(f-c));if(Math.abs(m)<0.001)m=1;return this.x=(S-_)/m,this.y=(d-x)/m,this.z=(f-c)/m,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yu extends es{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Mn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new vo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Yu{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class cc extends Mn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zu extends Mn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ft{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,d,f,h,_,x,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,d,f,h,_,x,S)}set(e,t,n,i,s,r,a,o,l,c,d,f,h,_,x,S){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=d,p[14]=f,p[3]=h,p[7]=_,p[11]=x,p[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ft().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Wr.setFromMatrixColumn(e,0).length(),s=1/Wr.setFromMatrixColumn(e,1).length(),r=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=r*c,h=r*d,_=a*c,x=a*d;t[0]=o*c,t[4]=-o*d,t[8]=l,t[1]=h+_*l,t[5]=f-x*l,t[9]=-a*o,t[2]=x-f*l,t[6]=_+h*l,t[10]=r*o}else if(e.order==="YXZ"){let f=o*c,h=o*d,_=l*c,x=l*d;t[0]=f+x*a,t[4]=_*a-h,t[8]=r*l,t[1]=r*d,t[5]=r*c,t[9]=-a,t[2]=h*a-_,t[6]=x+f*a,t[10]=r*o}else if(e.order==="ZXY"){let f=o*c,h=o*d,_=l*c,x=l*d;t[0]=f-x*a,t[4]=-r*d,t[8]=_+h*a,t[1]=h+_*a,t[5]=r*c,t[9]=x-f*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let f=r*c,h=r*d,_=a*c,x=a*d;t[0]=o*c,t[4]=_*l-h,t[8]=f*l+x,t[1]=o*d,t[5]=x*l+f,t[9]=h*l-_,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let f=r*o,h=r*l,_=a*o,x=a*l;t[0]=o*c,t[4]=x-f*d,t[8]=_*d+h,t[1]=d,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*d+_,t[10]=f-x*d}else if(e.order==="XZY"){let f=r*o,h=r*l,_=a*o,x=a*l;t[0]=o*c,t[4]=-d,t[8]=l*c,t[1]=f*d+x,t[5]=r*c,t[9]=h*d-_,t[2]=_*d-h,t[6]=a*c,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wg,e,Vg)}lookAt(e,t,n){let i=this.elements;if(jn.subVectors(e,t),jn.lengthSq()===0)jn.z=1;if(jn.normalize(),bs.crossVectors(n,jn),bs.lengthSq()===0){if(Math.abs(n.z)===1)jn.x+=0.0001;else jn.z+=0.0001;jn.normalize(),bs.crossVectors(n,jn)}return bs.normalize(),fl.crossVectors(jn,bs),i[0]=bs.x,i[4]=fl.x,i[8]=jn.x,i[1]=bs.y,i[5]=fl.y,i[9]=jn.y,i[2]=bs.z,i[6]=fl.z,i[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],d=n[5],f=n[9],h=n[13],_=n[2],x=n[6],S=n[10],p=n[14],m=n[3],R=n[7],E=n[11],T=n[15],C=i[0],I=i[4],g=i[8],w=i[12],D=i[1],z=i[5],O=i[9],Y=i[13],G=i[2],k=i[6],j=i[10],ae=i[14],V=i[3],ce=i[7],te=i[11],ie=i[15];return s[0]=r*C+a*D+o*G+l*V,s[4]=r*I+a*z+o*k+l*ce,s[8]=r*g+a*O+o*j+l*te,s[12]=r*w+a*Y+o*ae+l*ie,s[1]=c*C+d*D+f*G+h*V,s[5]=c*I+d*z+f*k+h*ce,s[9]=c*g+d*O+f*j+h*te,s[13]=c*w+d*Y+f*ae+h*ie,s[2]=_*C+x*D+S*G+p*V,s[6]=_*I+x*z+S*k+p*ce,s[10]=_*g+x*O+S*j+p*te,s[14]=_*w+x*Y+S*ae+p*ie,s[3]=m*C+R*D+E*G+T*V,s[7]=m*I+R*z+E*k+T*ce,s[11]=m*g+R*O+E*j+T*te,s[15]=m*w+R*Y+E*ae+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],d=e[6],f=e[10],h=e[14],_=e[3],x=e[7],S=e[11],p=e[15],m=o*h-l*f,R=a*h-l*d,E=a*f-o*d,T=r*h-l*c,C=r*f-o*c,I=r*d-a*c;return t*(x*m-S*R+p*E)-n*(_*m-S*T+p*C)+i*(_*R-x*T+p*I)-s*(_*E-x*C+S*I)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=e[9],f=e[10],h=e[11],_=e[12],x=e[13],S=e[14],p=e[15],m=t*a-n*r,R=t*o-i*r,E=t*l-s*r,T=n*o-i*a,C=n*l-s*a,I=i*l-s*o,g=c*x-d*_,w=c*S-f*_,D=c*p-h*_,z=d*S-f*x,O=d*p-h*x,Y=f*p-h*S,G=m*Y-R*O+E*z+T*D-C*w+I*g;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return e[0]=(a*Y-o*O+l*z)*k,e[1]=(i*O-n*Y-s*z)*k,e[2]=(x*I-S*C+p*T)*k,e[3]=(f*C-d*I-h*T)*k,e[4]=(o*D-r*Y-l*w)*k,e[5]=(t*Y-i*D+s*w)*k,e[6]=(S*E-_*I-p*R)*k,e[7]=(c*I-f*E+h*R)*k,e[8]=(r*O-a*D+l*g)*k,e[9]=(n*D-t*O-s*g)*k,e[10]=(_*C-x*E+p*m)*k,e[11]=(d*E-c*C-h*m)*k,e[12]=(a*w-r*z-o*g)*k,e[13]=(t*z-n*w+i*g)*k,e[14]=(x*R-_*T-S*m)*k,e[15]=(c*T-d*R+f*m)*k,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,d=a+a,f=s*l,h=s*c,_=s*d,x=r*c,S=r*d,p=a*d,m=o*l,R=o*c,E=o*d,{x:T,y:C,z:I}=n;return i[0]=(1-(x+p))*T,i[1]=(h+E)*T,i[2]=(_-R)*T,i[3]=0,i[4]=(h-E)*C,i[5]=(1-(f+p))*C,i[6]=(S+m)*C,i[7]=0,i[8]=(_+R)*I,i[9]=(S-m)*I,i[10]=(1-(f+x))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Wr.set(i[0],i[1],i[2]).length(),a=Wr.set(i[4],i[5],i[6]).length(),o=Wr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;fi.copy(this);let l=1/r,c=1/a,d=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=c,fi.elements[5]*=c,fi.elements[6]*=c,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),_,x;if(o)_=s/(r-s),x=r*s/(r-s);else if(a===2000)_=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)_=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i),_,x;if(o)_=1/(r-s),x=r/(r-s);else if(a===2000)_=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)_=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Wr=new N,fi=new Ft,Wg=new N(0,0,0),Vg=new N(1,1,1),bs=new N,fl=new N,jn=new N,yf=new Ft,Mf=new ts;class $i{constructor(e=0,t=0,n=0,i=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(At(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-At(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(At(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-d,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-At(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(f,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(At(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-At(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class yo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Xg=0,Sf=new N,Vr=new ts,Vi=new Ft,pl=new N,qa=new N,qg=new N,Yg=new ts,bf=new N(1,0,0),wf=new N(0,1,0),Tf=new N(0,0,1),Af={type:"added"},Zg={type:"removed"},Xr={type:"childadded",child:null},Mh={type:"childremoved",child:null},Sh=!0,bh=!0;class Pn extends es{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pn.DEFAULT_UP.clone();let e=new N,t=new $i,n=new ts,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new xt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Sh,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)pl.copy(e);else pl.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Vi.lookAt(qa,pl,this.up);else Vi.lookAt(pl,qa,this.up);if(this.quaternion.setFromRotationMatrix(Vi),i)Vi.extractRotation(i.matrixWorld),Vr.setFromRotationMatrix(Vi),this.quaternion.premultiply(Vr.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return lt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null;else lt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zg),Mh.child=e,this.dispatchEvent(Mh),Mh.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld);return e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,qg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,Yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let d=o[l];s(e.shapes,d)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),d=r(e.shapes),f=r(e.skeletons),h=r(e.animations),_=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(f.length>0)n.skeletons=f;if(h.length>0)n.animations=h;if(_.length>0)n.nodes=_}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=e}}Pn.DEFAULT_UP=new N(0,1,0);class In extends Pn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Jg={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let S=t.getJointPose(x,n),p=this._getHandJoint(l,x);if(S!==null)p.matrix.fromArray(S.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=S.radius;p.visible=S!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=c.position.distanceTo(d.position),h=0.02,_=0.005;if(l.inputState.pinching&&f>h+_)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=h-_)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Jg)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},js={h:0,s:0,l:0};function wh(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=Og(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=wh(r,s,e+0.3333333333333333),this.g=wh(r,s,e),this.b=wh(r,s,e-0.3333333333333333)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ct("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=sm[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else ct("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return It.workingToColorSpace(On.copy(this),e),Math.round(At(On.r*255,0,255))*65536+Math.round(At(On.g*255,0,255))*256+Math.round(At(On.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(On.copy(this),t);let{r:n,g:i,b:s}=On,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=c<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e="srgb"){It.workingToColorSpace(On.copy(this),e);let{r:t,g:n,b:i}=On;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(pi),e.getHSL(js),pi.s===0)pi.h=js.h;if(js.s===0)js.h=pi.h;let n=gh(pi.h,js.h,t),i=gh(pi.s,js.s,t),s=gh(pi.l,js.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var On=new nt;nt.NAMES=sm;class ua extends Pn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var mi=new N,Xi=new N,Th=new N,qi=new N,qr=new N,Yr=new N,Ef=new N,Ah=new N,Eh=new N,Rh=new N,Ch=new en,Ih=new en,Ph=new en;class Ti{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mi.subVectors(e,t),i.cross(mi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){mi.subVectors(i,t),Xi.subVectors(n,t),Th.subVectors(e,t);let r=mi.dot(mi),a=mi.dot(Xi),o=mi.dot(Th),l=Xi.dot(Xi),c=Xi.dot(Th),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(l*o-a*c)*f,_=(r*c-a*o)*f;return s.set(1-h-_,_,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,qi)===null)return!1;return qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,qi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,qi.x),o.addScaledVector(r,qi.y),o.addScaledVector(a,qi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Ch.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Ph.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ch,s.x),r.addScaledVector(Ih,s.y),r.addScaledVector(Ph,s.z),r}static isFrontFacing(e,t,n,i){return mi.subVectors(n,t),Xi.subVectors(e,t),mi.cross(Xi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),mi.cross(Xi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ti.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;qr.subVectors(i,n),Yr.subVectors(s,n),Ah.subVectors(e,n);let o=qr.dot(Ah),l=Yr.dot(Ah);if(o<=0&&l<=0)return t.copy(n);Eh.subVectors(e,i);let c=qr.dot(Eh),d=Yr.dot(Eh);if(c>=0&&d<=c)return t.copy(i);let f=o*d-c*l;if(f<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(qr,r);Rh.subVectors(e,s);let h=qr.dot(Rh),_=Yr.dot(Rh);if(_>=0&&h<=_)return t.copy(s);let x=h*l-o*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Yr,a);let S=c*_-h*d;if(S<=0&&d-c>=0&&h-_>=0)return Ef.subVectors(s,i),a=(d-c)/(d-c+(h-_)),t.copy(i).addScaledVector(Ef,a);let p=1/(S+x+f);return r=x*p,a=f*p,t.copy(n).addScaledVector(qr,r).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ns{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,gi);else gi.fromBufferAttribute(s,r);gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ml.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ml.copy(n.boundingBox)}ml.applyMatrix4(e.matrixWorld),this.union(ml)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ya),gl.subVectors(this.max,Ya),Zr.subVectors(e.a,Ya),Jr.subVectors(e.b,Ya),$r.subVectors(e.c,Ya),!Lh($g,Zr,Jr,$r,gl))return!1;ws.subVectors(Jr,Zr),Ts.subVectors($r,Jr),er.subVectors(Zr,$r);let t=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-er.z,er.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,er.z,0,-er.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-er.y,er.x,0];if(!Lh(t,Zr,Jr,$r,gl))return!1;return _l.crossVectors(ws,Ts),t=[_l.x,_l.y,_l.z],Lh(t,Zr,Jr,$r,gl)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(gi).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Yi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,ml=new ns,Zr=new N,Jr=new N,$r=new N,ws=new N,Ts=new N,er=new N,Ya=new N,gl=new N,_l=new N,tr=new N,$g=[1,0,0,0,1,0,0,0,1];function Lh(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){tr.fromArray(e,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=n.dot(tr),d=i.dot(tr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var xn=new N,xl=new fe,Kg=0;class Ei extends es{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Xu(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zg(e,this.array)}}class hc extends Ei{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uc extends Ei{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends Ei{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Qg=new ns,Za=new N,Dh=new N;class is{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Qg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Za,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(Dh)),this.expandByPoint(Za.copy(e.center).sub(Dh));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var jg=0,ii=new Ft,Nh=new Pn,Kr=new N,ei=new ns,Ja=new ns,Si=new N,vl=new N,yl=new N;class jt extends es{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Ng(e))?uc:hc)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new xt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ns;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(ei.setFromBufferAttribute(s),this.morphTargetsRelative)vl.addVectors(this.boundingBox.min,ei.min),yl.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(vl),this.boundingBox.expandByPoint(yl);else this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new is;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Ja.setFromBufferAttribute(a),this.morphTargetsRelative)vl.addVectors(ei.min,Ja.min),yl.addVectors(ei.max,Ja.max),ei.expandByPoint(vl),ei.expandByPoint(yl);else ei.expandByPoint(Ja.min),ei.expandByPoint(Ja.max)}ei.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Si.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Si));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Si.fromBufferAttribute(a,l),o)Kr.fromBufferAttribute(e,l),Si.add(Kr);i=Math.max(i,n.distanceToSquared(Si))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ei(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new N,o[w]=new N;let c=new N,d=new N,f=new N,h=new fe,_=new fe,x=new fe,S=new N,p=new N;function m(w,D,z){l[w]=l[D]=l[z]=1,c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,D),f.fromBufferAttribute(n,z),h.fromBufferAttribute(s,w),_.fromBufferAttribute(s,D),x.fromBufferAttribute(s,z),d.sub(c),f.sub(c),_.sub(h),x.sub(h);let O=1/(_.x*x.y-x.x*_.y);if(!isFinite(O))return;S.copy(d).multiplyScalar(x.y).addScaledVector(f,-_.y).multiplyScalar(O),p.copy(f).multiplyScalar(_.x).addScaledVector(d,-x.x).multiplyScalar(O),a[w].add(S),a[D].add(S),a[z].add(S),o[w].add(p),o[D].add(p),o[z].add(p)}let R=this.groups;if(R.length===0)R=[{start:0,count:e.count}];for(let w=0,D=R.length;w<D;++w){let z=R[w],{start:O,count:Y}=z;for(let G=O,k=Math.min(e.count,O+Y);G<k;G+=3)m(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let E=new N,T=new N,C=new N,I=new N;function g(w){C.fromBufferAttribute(i,w),I.copy(C);let D=a[w];if(E.copy(D),E.sub(C.multiplyScalar(C.dot(D))).normalize(),E.lengthSq()===0){if(Math.abs(I.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(I,E).normalize()}T.crossVectors(I,D);let O=T.dot(o[w])<0?-1:1;r.setXYZW(w,E.x,E.y,E.z,O)}for(let w=0,D=n.count;w<D;++w)if(l[w])g(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ei(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new N,s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,d=new N;if(e)for(let f=0,h=e.count;f<h;f+=3){let _=e.getX(f+0),x=e.getX(f+1),S=e.getX(f+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),a.add(c),o.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:d}=a,f=new l.constructor(o.length*c),h=0,_=0;for(let x=0,S=o.length;x<S;x++){if(a.isInterleavedBufferAttribute)h=o[x]*a.data.stride+a.offset;else h=o[x]*c;for(let p=0;p<c;p++)f[_++]=l[h++]}return new Ei(f,c,d)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new jt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,d=l.length;c<d;c++){let f=l[c],h=e(f,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];c.push(h.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],d=s[l];for(let f=0,h=d.length;f<h;f++)c.push(d[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Uh=new N,e0=new N,t0=new xt;class wi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Uh.subVectors(n,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Uh),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t0.getNormalMatrix(e),i=this.coplanarPoint(Uh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var n0=0;class ss extends es{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ha(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new nt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new wi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new fe().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Zi=new N,Fh=new N,Ml=new N,Sl=new N;class da{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Fh.copy(e).add(t).multiplyScalar(0.5),Ml.copy(t).sub(e).normalize(),Sl.copy(this.origin).sub(Fh);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ml),a=Sl.dot(this.direction),o=-Sl.dot(Ml),l=Sl.lengthSq(),c=Math.abs(1-r*r),d,f,h,_;if(c>0)if(d=r*o-a,f=r*a-o,_=s*c,d>=0)if(f>=-_)if(f<=_){let x=1/c;d*=x,f*=x,h=d*(d+r*f+2*a)+f*(r*d+f+2*o)+l}else f=s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*o)+l;else f=-s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*o)+l;else if(f<=-_)d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-o),s),h=-d*d+f*(f+2*o)+l;else if(f<=_)d=0,f=Math.min(Math.max(-s,-o),s),h=f*(f+2*o)+l;else d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-o),s),h=-d*d+f*(f+2*o)+l;else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(Fh).addScaledVector(Ml,f);return h}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d;else a=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,d=e.x-r.x,f=e.y-r.y,h=e.z-r.z,_=t.x-r.x,x=t.y-r.y,S=t.z-r.z,p=n.x-r.x,m=n.y-r.y,R=n.z-r.z,E=Math.abs(o),T=Math.abs(l),C=Math.abs(c),I,g,w,D,z,O,Y,G,k,j,ae,V;if(E>=T&&E>=C)if(w=o,O=d,k=_,V=p,o>=0)I=l,g=c,D=f,z=h,Y=x,G=S,j=m,ae=R;else I=c,g=l,D=h,z=f,Y=S,G=x,j=R,ae=m;else if(T>=C)if(w=l,O=f,k=x,V=m,l>=0)I=c,g=o,D=h,z=d,Y=S,G=_,j=R,ae=p;else I=o,g=c,D=d,z=h,Y=_,G=S,j=p,ae=R;else if(w=c,O=h,k=S,V=R,c>=0)I=o,g=l,D=d,z=f,Y=_,G=x,j=p,ae=m;else I=l,g=o,D=f,z=d,Y=x,G=_,j=m,ae=p;if(w===0)return null;let ce=I/w,te=g/w,ie=1/w,Ue=D-ce*O,Le=z-te*O,oe=Y-ce*k,me=G-te*k,He=j-ce*V,je=ae-te*V,Se=He*me-je*oe,he=Ue*je-Le*He,Rt=oe*Le-me*Ue;if(i){if(Se<0||he<0||Rt<0)return null}else if((Se<0||he<0||Rt<0)&&(Se>0||he>0||Rt>0))return null;let et=Se+he+Rt;if(et===0)return null;let We=ie*(Se*O+he*k+Rt*V);if(et>0?We<0:We>0)return null;return this.at(We/et,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt extends ss{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Rf=new Ft,nr=new da,bl=new is,Cf=new N,wl=new N,Tl=new N,Al=new N,If=new N,Pf=new N,Lf=new N,El=new fe,Rl=new fe,Cl=new fe,Oh=new en,Il=new en,Df=new N,Pl=new N;class ze extends Pn{constructor(e=new jt,t=new Dt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Il.setScalar(0);for(let l=0,c=r.length;l<c;l++){let d=o[l];if(d===0)continue;if(Oh.fromBufferAttribute(r[l],t),a)Il.addScaledVector(Oh,d);else Il.addScaledVector(Oh.sub(n),d)}n.add(Il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(bl.copy(n.boundingSphere),bl.applyMatrix4(s),nr.copy(e.ray).recast(e.near),bl.containsPoint(nr.origin)===!1){if(nr.intersectSphere(bl,Cf)===null)return;if(nr.origin.distanceToSquared(Cf)>(e.far-e.near)**2)return}if(Rf.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Rf),n.boundingBox!==null){if(nr.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,nr)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:f,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let _=0,x=f.length;_<x;_++){let S=f[_],p=r[S.materialIndex],m=Math.max(S.start,h.start),R=Math.min(a.count,Math.min(S.start+S.count,h.start+h.count));for(let E=m,T=R;E<T;E+=3){let C=a.getX(E),I=a.getX(E+1),g=a.getX(E+2);if(i=Ll(this,p,e,n,l,c,d,C,I,g),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let _=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let S=_,p=x;S<p;S+=3){let m=a.getX(S),R=a.getX(S+1),E=a.getX(S+2);if(i=Ll(this,r,e,n,l,c,d,m,R,E),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let _=0,x=f.length;_<x;_++){let S=f[_],p=r[S.materialIndex],m=Math.max(S.start,h.start),R=Math.min(o.count,Math.min(S.start+S.count,h.start+h.count));for(let E=m,T=R;E<T;E+=3){let C=E,I=E+1,g=E+2;if(i=Ll(this,p,e,n,l,c,d,C,I,g),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let _=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let S=_,p=x;S<p;S+=3){let m=S,R=S+1,E=S+2;if(i=Ll(this,r,e,n,l,c,d,m,R,E),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function i0(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Pl.copy(o),Pl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Pl);if(c<n.near||c>n.far)return null;return{distance:c,point:Pl.clone(),object:e}}function Ll(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,wl),e.getVertexAttribute("position",l,Tl),e.getVertexAttribute("position",c,Al);let d=i0(e,t,n,i,wl,Tl,Al,Df);if(d){let f=new N;if(Ti.getBarycoord(Df,wl,Tl,Al,f),s)e.getVertexAttribute("uv",o,El),e.getVertexAttribute("uv",l,Rl),e.getVertexAttribute("uv",c,Cl),d.uv=new fe().addScaledVector(El,f.x).addScaledVector(Rl,f.y).addScaledVector(Cl,f.z);if(r)e.getVertexAttribute("uv1",o,El),e.getVertexAttribute("uv1",l,Rl),e.getVertexAttribute("uv1",c,Cl),d.uv1=new fe().addScaledVector(El,f.x).addScaledVector(Rl,f.y).addScaledVector(Cl,f.z);if(a){if(e.getVertexAttribute("normal",o,If),e.getVertexAttribute("normal",l,Pf),e.getVertexAttribute("normal",c,Lf),d.normal=new N().addScaledVector(If,f.x).addScaledVector(Pf,f.y).addScaledVector(Lf,f.z),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new N,materialIndex:0};Ti.getNormal(wl,Tl,Al,h.normal),d.face=h,d.barycoord=f}return d}class dc extends Mn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,d,f){super(null,r,a,o,l,c,i,s,d,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $l extends Ei{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Qr=new Ft,Nf=new Ft,Dl=[],Uf=new ns,s0=new Ft,$a=new ze,Ka=new is;class fc extends ze{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new $l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,s0)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new ns;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Uf.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new is;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Ka.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if($a.geometry=this.geometry,$a.material=this.material,$a.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),e.ray.intersectsSphere(Ka)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Qr),Nf.multiplyMatrices(n,Qr),$a.matrixWorld=Nf,$a.raycast(e,Dl);for(let r=0,a=Dl.length;r<a;r++){let o=Dl[r];o.instanceId=s,o.object=this,t.push(o)}Dl.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new $l(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new dc(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ir=new is,r0=new fe(0.5,0.5),Nl=new N;class sr{constructor(e=new wi,t=new wi,n=new wi,i=new wi,s=new wi,r=new wi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],f=s[6],h=s[7],_=s[8],x=s[9],S=s[10],p=s[11],m=s[12],R=s[13],E=s[14],T=s[15];if(i[0].setComponents(l-r,h-c,p-_,T-m).normalize(),i[1].setComponents(l+r,h+c,p+_,T+m).normalize(),i[2].setComponents(l+a,h+d,p+x,T+R).normalize(),i[3].setComponents(l-a,h-d,p-x,T-R).normalize(),n)i[4].setComponents(o,f,S,E).normalize(),i[5].setComponents(l-o,h-f,p-S,T-E).normalize();else if(i[4].setComponents(l-o,h-f,p-S,T-E).normalize(),t===2000)i[5].setComponents(l+o,h+f,p+S,T+E).normalize();else if(t===2001)i[5].setComponents(o,f,S,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=r0.distanceTo(e.center);return ir.radius=0.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Nl.x=i.normal.x>0?e.max.x:e.min.x,Nl.y=i.normal.y>0?e.max.y:e.min.y,Nl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Ff=new Ft;class pc{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Ff.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new sr;n[i].setFromProjectionMatrix(Ff,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new sr;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new pc().copy(this)}}class fa extends ss{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Kl=new N,Ql=new N,Of=new Ft,Qa=new da,Ul=new is,Bh=new N,Bf=new N;class Ju extends Pn{constructor(e=new jt,t=new fa){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Kl.fromBufferAttribute(t,i-1),Ql.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Kl.distanceTo(Ql);e.setAttribute("lineDistance",new rt(n,1))}else ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ul.copy(n.boundingSphere),Ul.applyMatrix4(i),Ul.radius+=s,e.ray.intersectsSphere(Ul)===!1)return;Of.copy(i).invert(),Qa.copy(e.ray).applyMatrix4(Of);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),_=Math.min(c.count,r.start+r.count);for(let x=h,S=_-1;x<S;x+=l){let p=c.getX(x),m=c.getX(x+1),R=Fl(this,e,Qa,o,p,m,x);if(R)t.push(R)}if(this.isLineLoop){let x=c.getX(_-1),S=c.getX(h),p=Fl(this,e,Qa,o,x,S,_-1);if(p)t.push(p)}}else{let h=Math.max(0,r.start),_=Math.min(f.count,r.start+r.count);for(let x=h,S=_-1;x<S;x+=l){let p=Fl(this,e,Qa,o,x,x+1,x);if(p)t.push(p)}if(this.isLineLoop){let x=Fl(this,e,Qa,o,_-1,h,_-1);if(x)t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Fl(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(Kl.fromBufferAttribute(o,s),Ql.fromBufferAttribute(o,r),n.distanceSqToSegment(Kl,Ql,Bh,Bf)>i)return;Bh.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Bh);if(c<t.near||c>t.far)return;return{distance:c,point:Bf.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var zf=new N,kf=new N;class So extends Ju{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)zf.fromBufferAttribute(t,i),kf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zf.distanceTo(kf);e.setAttribute("lineDistance",new rt(n,1))}else ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $u extends ss{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Gf=new Ft,Vh=new da,Ol=new is,Bl=new N;class rs extends Pn{constructor(e=new jt,t=new $u){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ol.copy(n.boundingSphere),Ol.applyMatrix4(i),Ol.radius+=s,e.ray.intersectsSphere(Ol)===!1)return;Gf.copy(i).invert(),Vh.copy(e.ray).applyMatrix4(Gf);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let _=f,x=h;_<x;_++){let S=l.getX(_);Bl.fromBufferAttribute(d,S),Hf(Bl,S,o,i,e,t,this)}}else{let f=Math.max(0,r.start),h=Math.min(d.count,r.start+r.count);for(let _=f,x=h;_<x;_++)Bl.fromBufferAttribute(d,_),Hf(Bl,_,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hf(e,t,n,i,s,r,a){let o=Vh.distanceSqToPoint(e);if(o<n){let l=new N;Vh.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class mc extends Mn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gc extends Mn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cs extends Mn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _c extends Cs{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xc extends Mn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zn extends jt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],d=[],f=0,h=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(d,2));function _(x,S,p,m,R,E,T,C,I,g,w){let D=E/I,z=T/g,O=E/2,Y=T/2,G=C/2,k=I+1,j=g+1,ae=0,V=0,ce=new N;for(let te=0;te<j;te++){let ie=te*z-Y;for(let Ue=0;Ue<k;Ue++){let Le=Ue*D-O;ce[x]=Le*m,ce[S]=ie*R,ce[p]=G,l.push(ce.x,ce.y,ce.z),ce[x]=0,ce[S]=0,ce[p]=C>0?1:-1,c.push(ce.x,ce.y,ce.z),d.push(Ue/I),d.push(1-te/g),ae+=1}}for(let te=0;te<g;te++)for(let ie=0;ie<I;ie++){let Ue=f+ie+k*te,Le=f+ie+k*(te+1),oe=f+(ie+1)+k*(te+1),me=f+(ie+1)+k*te;o.push(Ue,Le,me),o.push(Le,oe,me),V+=6}a.addGroup(h,V,w),h+=V,f+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ii extends jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new N,c=new fe;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=n+d/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[f]/e+1)/2,c.y=(r[f+1]/e+1)/2,o.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pi extends jt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],f=[],h=[],_=0,x=[],S=n/2,p=0;if(m(),r===!1){if(e>0)R(!0);if(t>0)R(!1)}this.setIndex(c),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(h,2));function m(){let E=new N,T=new N,C=0,I=(t-e)/n;for(let g=0;g<=s;g++){let w=[],D=g/s,z=D*(t-e)+e;for(let O=0;O<=i;O++){let Y=O/i,G=Y*o+a,k=Math.sin(G),j=Math.cos(G);T.x=z*k,T.y=-D*n+S,T.z=z*j,d.push(T.x,T.y,T.z),E.set(k,I,j).normalize(),f.push(E.x,E.y,E.z),h.push(Y,1-D),w.push(_++)}x.push(w)}for(let g=0;g<i;g++)for(let w=0;w<s;w++){let D=x[w][g],z=x[w+1][g],O=x[w+1][g+1],Y=x[w][g+1];if(e>0||w!==0)c.push(D,z,Y),C+=3;if(t>0||w!==s-1)c.push(z,O,Y),C+=3}l.addGroup(p,C,0),p+=C}function R(E){let T=_,C=new fe,I=new N,g=0,w=E===!0?e:t,D=E===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,S*D,0),f.push(0,D,0),h.push(0.5,0.5),_++;let z=_;for(let O=0;O<=i;O++){let G=O/i*o+a,k=Math.cos(G),j=Math.sin(G);I.x=w*j,I.y=S*D,I.z=w*k,d.push(I.x,I.y,I.z),f.push(0,D,0),C.x=k*0.5+0.5,C.y=j*0.5*D+0.5,h.push(C.x,C.y),_++}for(let O=0;O<i;O++){let Y=T+O,G=z+O;if(E===!0)c.push(G,G+1,Y);else c.push(G+1,G,Y);g+=3}l.addGroup(p,g,E===!0?1:2),p+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bo extends Pi{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new bo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}var zl=new N,kl=new N,zh=new N,Gl=new Ti;class vc extends jt{constructor(e=null,t=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Zl*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,l=[0,0,0],c=["a","b","c"],d=[,,,],f=new Map,h=[];for(let _=0;_<o;_+=3){if(r)l[0]=r.getX(_),l[1]=r.getX(_+1),l[2]=r.getX(_+2);else l[0]=_,l[1]=_+1,l[2]=_+2;let{a:x,b:S,c:p}=Gl;if(x.fromBufferAttribute(a,l[0]),S.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Gl.getNormal(zh),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,d[0]===d[1]||d[1]===d[2]||d[2]===d[0])continue;for(let m=0;m<3;m++){let R=(m+1)%3,E=d[m],T=d[R],C=Gl[c[m]],I=Gl[c[R]],g=`${E}_${T}`,w=`${T}_${E}`,D=f.get(w);if(D){if(zh.dot(D.normal)<=s)h.push(C.x,C.y,C.z),h.push(I.x,I.y,I.z);f.set(w,null)}else if(!f.has(g))f.set(g,{index0:l[m],index1:l[R],normal:zh.clone()})}}for(let _ of f.values())if(_){let{index0:x,index1:S}=_;zl.fromBufferAttribute(a,x),kl.fromBufferAttribute(a,S),h.push(zl.x,zl.y,zl.z),h.push(kl.x,kl.y,kl.z)}this.setAttribute("position",new rt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,h=(r-c)/f;return(i+h)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new fe:new N);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],s=[],r=[],a=new N,o=new Ft;for(let h=0;h<=e;h++){let _=h/e;i[h]=this.getTangentAt(_,new N)}s[0]=new N,r[0]=new N;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(d<=l)l=d,n.set(0,1,0);if(f<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(At(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(o.makeRotationAxis(a,_))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(At(s[0].dot(s[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)h=-h;for(let _=1;_<=e;_++)s[_].applyMatrix4(o.makeRotationAxis(i[_],h*_)),r[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class wo extends ri{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new fe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=o-this.aX,h=l-this.aY;o=f*c-h*d+this.aX,l=f*d+h*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ku extends wo{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Qu(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,_=(o-a)/d-(l-a)/(d+f)+(l-o)/f;h*=d,_*=d,s(a,o,h,_)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Wf=new N,Vf=new N,kh=new Qu,Gh=new Qu,Hh=new Qu;class ju extends ri{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Vf.subVectors(i[0],i[1]).add(i[0]),l=Vf;let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Wf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Wf;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?0.5:0.25,_=Math.pow(l.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h),S=Math.pow(f.distanceToSquared(c),h);if(x<0.0001)x=1;if(_<0.0001)_=x;if(S<0.0001)S=x;kh.initNonuniformCatmullRom(l.x,d.x,f.x,c.x,_,x,S),Gh.initNonuniformCatmullRom(l.y,d.y,f.y,c.y,_,x,S),Hh.initNonuniformCatmullRom(l.z,d.z,f.z,c.z,_,x,S)}else if(this.curveType==="catmullrom")kh.initCatmullRom(l.x,d.x,f.x,c.x,this.tension),Gh.initCatmullRom(l.y,d.y,f.y,c.y,this.tension),Hh.initCatmullRom(l.z,d.z,f.z,c.z,this.tension);return n.set(kh.calc(o),Gh.calc(o),Hh.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xf(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function a0(e,t){let n=1-e;return n*n*t}function o0(e,t){return 2*(1-e)*e*t}function l0(e,t){return e*e*t}function eo(e,t,n,i){return a0(e,t)+o0(e,n)+l0(e,i)}function c0(e,t){let n=1-e;return n*n*n*t}function h0(e,t){let n=1-e;return 3*n*n*e*t}function u0(e,t){return 3*(1-e)*e*e*t}function d0(e,t){return e*e*e*t}function to(e,t,n,i,s){return c0(e,t)+h0(e,n)+u0(e,i)+d0(e,s)}class yc extends ri{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(to(e,i.x,s.x,r.x,a.x),to(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ed extends ri{constructor(e=new N,t=new N,n=new N,i=new N){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(to(e,i.x,s.x,r.x,a.x),to(e,i.y,s.y,r.y,a.y),to(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mc extends ri{constructor(e=new fe,t=new fe){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class td extends ri{constructor(e=new N,t=new N){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sc extends ri{constructor(e=new fe,t=new fe,n=new fe){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(eo(e,i.x,s.x,r.x),eo(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nd extends ri{constructor(e=new N,t=new N,n=new N){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(eo(e,i.x,s.x,r.x),eo(e,i.y,s.y,r.y),eo(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bc extends ri{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Xf(a,o.x,l.x,c.x,d.x),Xf(a,o.y,l.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}}var Xh=Object.freeze({__proto__:null,ArcCurve:Ku,CatmullRomCurve3:ju,CubicBezierCurve:yc,CubicBezierCurve3:ed,EllipseCurve:wo,LineCurve:Mc,LineCurve3:td,QuadraticBezierCurve:Sc,QuadraticBezierCurve3:nd,SplineCurve:bc});class id extends ri{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Xh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class jl extends id{constructor(e){super();if(this.type="Path",this.currentPoint=new fe,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mc(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Sc(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new yc(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new wo(e,t,n,i,s,r,a,o);if(this.curves.length>0){let d=l.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class pa extends jl{constructor(e){super(e);this.uuid=ha(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new jl().fromJSON(i))}return this}}function f0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=rm(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=x0(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let d=o,f=l;for(let h=n;h<s;h+=n){let _=e[h],x=e[h+1];if(_<o)o=_;if(x<l)l=x;if(_>d)d=_;if(x>f)f=x}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return io(r,a,n,o,l,c,0),a}function rm(e,t,n,i,s){let r;if(s===C0(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=qf(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=qf(a/i|0,e[a],e[a+1],r);if(r&&sa(r,r.next))ro(r),r=r.next;return r}function rr(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(sa(n,n.next)||fn(n.prev,n,n.next)===0)){if(ro(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function io(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)b0(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?m0(e,i,s,r):p0(e)){t.push(l.i,e.i,c.i),ro(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)io(rr(e),t,n,i,s,r,1);else if(a===1)e=g0(rr(e),t),io(e,t,n,i,s,r,2);else if(a===2)_0(e,t,n,i,s,r);break}}}function p0(e){let t=e.prev,n=e,i=e.next;if(fn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,d=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),_=Math.max(o,l,c),x=i.next;while(x!==t){if(x.x>=d&&x.x<=h&&x.y>=f&&x.y<=_&&ja(s,o,r,l,a,c,x.x,x.y)&&fn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function m0(e,t,n,i){let s=e.prev,r=e,a=e.next;if(fn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,f=r.y,h=a.y,_=Math.min(o,l,c),x=Math.min(d,f,h),S=Math.max(o,l,c),p=Math.max(d,f,h),m=qh(_,x,t,n,i),R=qh(S,p,t,n,i),{prevZ:E,nextZ:T}=e;while(E&&E.z>=m&&T&&T.z<=R){if(E.x>=_&&E.x<=S&&E.y>=x&&E.y<=p&&E!==s&&E!==a&&ja(o,d,l,f,c,h,E.x,E.y)&&fn(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,T.x>=_&&T.x<=S&&T.y>=x&&T.y<=p&&T!==s&&T!==a&&ja(o,d,l,f,c,h,T.x,T.y)&&fn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}while(E&&E.z>=m){if(E.x>=_&&E.x<=S&&E.y>=x&&E.y<=p&&E!==s&&E!==a&&ja(o,d,l,f,c,h,E.x,E.y)&&fn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(T&&T.z<=R){if(T.x>=_&&T.x<=S&&T.y>=x&&T.y<=p&&T!==s&&T!==a&&ja(o,d,l,f,c,h,T.x,T.y)&&fn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function g0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!sa(i,s)&&om(i,n,n.next,s)&&so(i,s)&&so(s,i))t.push(i.i,n.i,s.i),ro(n),ro(n.next),n=e=s;n=n.next}while(n!==e);return rr(n)}function _0(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&A0(a,o)){let l=lm(a,o);a=rr(a,a.next),l=rr(l,l.next),io(a,t,n,i,s,r,0),io(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function x0(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=rm(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(T0(c))}s.sort(v0);for(let r=0;r<s.length;r++)n=y0(s[r],n);return n}function v0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function y0(e,t){let n=M0(e,t);if(!n)return t;let i=lm(n,e);return rr(i,i.next),rr(n,n.next)}function M0(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(sa(e,n))return n;do{if(sa(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r){if(r=f,a=n.x<n.next.x?n:n.next,f===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&am(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);if(so(n,e)&&(f<d||f===d&&(n.x>a.x||n.x===a.x&&S0(a,n))))a=n,d=f}n=n.next}while(n!==o);return a}function S0(e,t){return fn(e.prev,e,t.prev)<0&&fn(t.next,e,e.next)<0}function b0(e,t,n,i){let s=e;do{if(s.z===0)s.z=qh(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,w0(s)}function w0(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function qh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function T0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function am(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function ja(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&am(e,t,n,i,s,r,a,o)}function A0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!E0(e,t)&&(so(e,t)&&so(t,e)&&R0(e,t)&&(fn(e.prev,e,t.prev)||fn(e,t.prev,t))||sa(e,t)&&fn(e.prev,e,e.next)>0&&fn(t.prev,t,t.next)>0)}function fn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function sa(e,t){return e.x===t.x&&e.y===t.y}function om(e,t,n,i){let s=Wl(fn(e,t,n)),r=Wl(fn(e,t,i)),a=Wl(fn(n,i,e)),o=Wl(fn(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Hl(e,n,t))return!0;if(r===0&&Hl(e,i,t))return!0;if(a===0&&Hl(n,e,i))return!0;if(o===0&&Hl(n,t,i))return!0;return!1}function Hl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Wl(e){return e>0?1:e<0?-1:0}function E0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&om(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function so(e,t){return fn(e.prev,e,e.next)<0?fn(e,t,e.next)>=0&&fn(e,e.prev,t)>=0:fn(e,t,e.prev)<0||fn(e,e.next,t)<0}function R0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function lm(e,t){let n=Yh(e.i,e.x,e.y),i=Yh(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function qf(e,t,n,i){let s=Yh(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ro(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Yh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class cm{static triangulate(e,t,n=2){return f0(e,t,n)}}class Ai{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Ai.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Yf(e),Zf(n,e);let r=e.length;t.forEach(Yf);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Zf(n,t[o]);let a=cm.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Yf(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Zf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class dr extends jt{constructor(e=new pa([new fe(0.5,0.5),new fe(-0.5,0.5),new fe(-0.5,-0.5),new fe(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new rt(i,3)),this.setAttribute("uv",new rt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:0.2,_=t.bevelSize!==void 0?t.bevelSize:h-0.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:I0,R,E=!1,T,C,I,g;if(p){R=p.getSpacedPoints(c),E=!0,f=!1;let K=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(c,K),C=new N,I=new N,g=new N}if(!f)S=0,h=0,_=0,x=0;let w=a.extractPoints(l),{shape:D,holes:z}=w;if(!Ai.isClockWise(D))D=D.reverse();for(let K=0,ue=z.length;K<ue;K++){let xe=z[K];if(Ai.isClockWise(xe))z[K]=xe.reverse()}function Y(K){let Ne=K[0];for(let Ge=1;Ge<=K.length;Ge++){let Ve=Ge%K.length,Xe=K[Ve],vt=Xe.x-Ne.x,mt=Xe.y-Ne.y,Nt=vt*vt+mt*mt,U=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Ne.x),Math.abs(Ne.y)),Tt=0.000000000000000000010000000000000001*U*U;if(Nt<=Tt){K.splice(Ve,1),Ge--;continue}Ne=Xe}}Y(D),z.forEach(Y);let G=z.length,k=D;for(let K=0;K<G;K++){let ue=z[K];D=D.concat(ue)}function j(K,ue,xe){if(!ue)lt("ExtrudeGeometry: vec does not exist");return K.clone().addScaledVector(ue,xe)}let ae=D.length;function V(K,ue,xe){let Ne,Ge,Ve,Xe=K.x-ue.x,vt=K.y-ue.y,mt=xe.x-K.x,Nt=xe.y-K.y,U=Xe*Xe+vt*vt,Tt=Xe*Nt-vt*mt;if(Math.abs(Tt)>Number.EPSILON){let gt=Math.sqrt(U),ln=Math.sqrt(mt*mt+Nt*Nt),ve=ue.x-vt/gt,ft=ue.y+Xe/gt,Be=xe.x-Nt/ln,ht=xe.y+mt/ln,pn=((Be-ve)*Nt-(ht-ft)*mt)/(Xe*Nt-vt*mt);Ne=ve+Xe*pn-K.x,Ge=ft+vt*pn-K.y;let A=Ne*Ne+Ge*Ge;if(A<=2)return new fe(Ne,Ge);else Ve=Math.sqrt(A/2)}else{let gt=!1;if(Xe>Number.EPSILON){if(mt>Number.EPSILON)gt=!0}else if(Xe<-Number.EPSILON){if(mt<-Number.EPSILON)gt=!0}else if(Math.sign(vt)===Math.sign(Nt))gt=!0;if(gt)Ne=-vt,Ge=Xe,Ve=Math.sqrt(U);else Ne=Xe,Ge=vt,Ve=Math.sqrt(U/2)}return new fe(Ne/Ve,Ge/Ve)}let ce=[];for(let K=0,ue=k.length,xe=ue-1,Ne=K+1;K<ue;K++,xe++,Ne++){if(xe===ue)xe=0;if(Ne===ue)Ne=0;ce[K]=V(k[K],k[xe],k[Ne])}let te=[],ie,Ue=ce.concat();for(let K=0,ue=G;K<ue;K++){let xe=z[K];ie=[];for(let Ne=0,Ge=xe.length,Ve=Ge-1,Xe=Ne+1;Ne<Ge;Ne++,Ve++,Xe++){if(Ve===Ge)Ve=0;if(Xe===Ge)Xe=0;ie[Ne]=V(xe[Ne],xe[Ve],xe[Xe])}te.push(ie),Ue=Ue.concat(ie)}let Le;if(S===0)Le=Ai.triangulateShape(k,z);else{let K=[],ue=[];for(let xe=0;xe<S;xe++){let Ne=xe/S,Ge=h*Math.cos(Ne*Math.PI/2),Ve=_*Math.sin(Ne*Math.PI/2)+x;for(let Xe=0,vt=k.length;Xe<vt;Xe++){let mt=j(k[Xe],ce[Xe],Ve);if(he(mt.x,mt.y,-Ge),Ne===0)K.push(mt)}for(let Xe=0,vt=G;Xe<vt;Xe++){let mt=z[Xe];ie=te[Xe];let Nt=[];for(let U=0,Tt=mt.length;U<Tt;U++){let gt=j(mt[U],ie[U],Ve);if(he(gt.x,gt.y,-Ge),Ne===0)Nt.push(gt)}if(Ne===0)ue.push(Nt)}}Le=Ai.triangulateShape(K,ue)}let oe=Le.length,me=_+x;for(let K=0;K<ae;K++){let ue=f?j(D[K],Ue[K],me):D[K];if(!E)he(ue.x,ue.y,0);else I.copy(T.normals[0]).multiplyScalar(ue.x),C.copy(T.binormals[0]).multiplyScalar(ue.y),g.copy(R[0]).add(I).add(C),he(g.x,g.y,g.z)}for(let K=1;K<=c;K++)for(let ue=0;ue<ae;ue++){let xe=f?j(D[ue],Ue[ue],me):D[ue];if(!E)he(xe.x,xe.y,d/c*K);else I.copy(T.normals[K]).multiplyScalar(xe.x),C.copy(T.binormals[K]).multiplyScalar(xe.y),g.copy(R[K]).add(I).add(C),he(g.x,g.y,g.z)}for(let K=S-1;K>=0;K--){let ue=K/S,xe=h*Math.cos(ue*Math.PI/2),Ne=_*Math.sin(ue*Math.PI/2)+x;for(let Ge=0,Ve=k.length;Ge<Ve;Ge++){let Xe=j(k[Ge],ce[Ge],Ne);he(Xe.x,Xe.y,d+xe)}for(let Ge=0,Ve=z.length;Ge<Ve;Ge++){let Xe=z[Ge];ie=te[Ge];for(let vt=0,mt=Xe.length;vt<mt;vt++){let Nt=j(Xe[vt],ie[vt],Ne);if(!E)he(Nt.x,Nt.y,d+xe);else he(Nt.x,Nt.y+R[c-1].y,R[c-1].x+xe)}}}He(),je();function He(){let K=i.length/3;if(f){let ue=0,xe=ae*ue;for(let Ne=0;Ne<oe;Ne++){let Ge=Le[Ne];Rt(Ge[2]+xe,Ge[1]+xe,Ge[0]+xe)}ue=c+S*2,xe=ae*ue;for(let Ne=0;Ne<oe;Ne++){let Ge=Le[Ne];Rt(Ge[0]+xe,Ge[1]+xe,Ge[2]+xe)}}else{for(let ue=0;ue<oe;ue++){let xe=Le[ue];Rt(xe[2],xe[1],xe[0])}for(let ue=0;ue<oe;ue++){let xe=Le[ue];Rt(xe[0]+ae*c,xe[1]+ae*c,xe[2]+ae*c)}}n.addGroup(K,i.length/3-K,0)}function je(){let K=i.length/3,ue=0;Se(k,ue),ue+=k.length;for(let xe=0,Ne=z.length;xe<Ne;xe++){let Ge=z[xe];Se(Ge,ue),ue+=Ge.length}n.addGroup(K,i.length/3-K,1)}function Se(K,ue){let xe=K.length;while(--xe>=0){let Ne=xe,Ge=xe-1;if(Ge<0)Ge=K.length-1;for(let Ve=0,Xe=c+S*2;Ve<Xe;Ve++){let vt=ae*Ve,mt=ae*(Ve+1),Nt=ue+Ne+vt,U=ue+Ge+vt,Tt=ue+Ge+mt,gt=ue+Ne+mt;et(Nt,U,Tt,gt)}}}function he(K,ue,xe){o.push(K),o.push(ue),o.push(xe)}function Rt(K,ue,xe){We(K),We(ue),We(xe);let Ne=i.length/3,Ge=m.generateTopUV(n,i,Ne-3,Ne-2,Ne-1);B(Ge[0]),B(Ge[1]),B(Ge[2])}function et(K,ue,xe,Ne){We(K),We(ue),We(Ne),We(ue),We(xe),We(Ne);let Ge=i.length/3,Ve=m.generateSideWallUV(n,i,Ge-6,Ge-3,Ge-2,Ge-1);B(Ve[0]),B(Ve[1]),B(Ve[3]),B(Ve[1]),B(Ve[2]),B(Ve[3])}function We(K){i.push(o[K*3+0]),i.push(o[K*3+1]),i.push(o[K*3+2])}function B(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Xh[i.type]().fromJSON(i);return new dr(n,e.options)}}var I0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new fe(r,a),new fe(o,l),new fe(c,d)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],d=t[i*3+1],f=t[i*3+2],h=t[s*3],_=t[s*3+1],x=t[s*3+2],S=t[r*3],p=t[r*3+1],m=t[r*3+2];if(Math.abs(o-d)<Math.abs(a-c))return[new fe(a,1-l),new fe(c,1-f),new fe(h,1-x),new fe(S,1-m)];else return[new fe(o,1-l),new fe(d,1-f),new fe(_,1-x),new fe(p,1-m)]}};function P0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class To extends jt{constructor(e=[new fe(0,-0.5),new fe(0.5,0),new fe(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=At(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,d=new N,f=new fe,h=new N,_=new N,x=new N,S=0,p=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:S=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,h.x=p*1,h.y=-S,h.z=p*0,x.copy(h),h.normalize(),o.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:S=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,h.x=p*1,h.y=-S,h.z=p*0,_.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),o.push(h.x,h.y,h.z),x.copy(_)}for(let m=0;m<=t;m++){let R=n+m*c*i,E=Math.sin(R),T=Math.cos(R);for(let C=0;C<=e.length-1;C++){d.x=e[C].x*E,d.y=e[C].y,d.z=e[C].x*T,r.push(d.x,d.y,d.z),f.x=m/t,f.y=C/(e.length-1),a.push(f.x,f.y);let I=o[3*C+0]*E,g=o[3*C+1],w=o[3*C+0]*T;l.push(I,g,w)}}for(let m=0;m<t;m++)for(let R=0;R<e.length-1;R++){let E=R+m*e.length,T=E,C=E+e.length,I=E+e.length+1,g=E+1;s.push(T,C,g),s.push(I,g,C)}this.setIndex(s),this.setAttribute("position",new rt(r,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.points,e.segments,e.phiStart,e.phiLength)}}class $t extends jt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,d=e/a,f=t/o,h=[],_=[],x=[],S=[];for(let p=0;p<c;p++){let m=p*f-r;for(let R=0;R<l;R++){let E=R*d-s;_.push(E,-m,0),x.push(0,0,1),S.push(R/a),S.push(1-p/o)}}for(let p=0;p<o;p++)for(let m=0;m<a;m++){let R=m+l*p,E=m+l*(p+1),T=m+1+l*(p+1),C=m+1+l*p;h.push(R,E,C),h.push(E,T,C)}this.setIndex(h),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ao extends jt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],d=e,f=(t-e)/i,h=new N,_=new fe;for(let x=0;x<=i;x++){for(let S=0;S<=n;S++){let p=s+S/n*r;h.x=d*Math.cos(p),h.y=d*Math.sin(p),o.push(h.x,h.y,h.z),l.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,c.push(_.x,_.y)}d+=f}for(let x=0;x<i;x++){let S=x*(n+1);for(let p=0;p<n;p++){let m=p+S,R=m,E=m+n+1,T=m+n+2,C=m+1;a.push(R,E,C),a.push(E,T,C)}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Eo extends jt{constructor(e=new pa([new fe(0,0.5),new fe(-0.5,-0.5),new fe(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,o,c),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new rt(i,3)),this.setAttribute("normal",new rt(s,3)),this.setAttribute("uv",new rt(r,2));function l(c){let d=i.length/3,f=c.extractPoints(t),{shape:h,holes:_}=f;if(Ai.isClockWise(h)===!1)h=h.reverse();for(let S=0,p=_.length;S<p;S++){let m=_[S];if(Ai.isClockWise(m)===!0)_[S]=m.reverse()}let x=Ai.triangulateShape(h,_);for(let S=0,p=_.length;S<p;S++){let m=_[S];h=h.concat(m)}for(let S=0,p=h.length;S<p;S++){let m=h[S];i.push(m.x,m.y,0),s.push(0,0,1),r.push(m.x,m.y)}for(let S=0,p=x.length;S<p;S++){let m=x[S],R=m[0]+d,E=m[1]+d,T=m[2]+d;n.push(R,E,T),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return L0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new Eo(n,e.curveSegments)}}function L0(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class Ro extends jt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],d=new N,f=new N,h=[],_=[],x=[],S=[];for(let p=0;p<=n;p++){let m=[],R=p/n,E=r+R*a,T=e*Math.cos(E),C=Math.sqrt(e*e-T*T),I=0;if(p===0&&r===0)I=0.5/t;else if(p===n&&o===Math.PI)I=-0.5/t;for(let g=0;g<=t;g++){let w=g/t,D=i+w*s;d.x=-C*Math.cos(D),d.y=T,d.z=C*Math.sin(D),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),S.push(w+I,1-R),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let R=c[p][m+1],E=c[p][m],T=c[p+1][m],C=c[p+1][m+1];if(p!==0||r>0)h.push(R,E,C);if(p!==n-1||o<Math.PI)h.push(E,T,C)}this.setIndex(h),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ma extends jt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],d=[],f=new N,h=new N,_=new N;for(let x=0;x<=n;x++){let S=r+x/n*a;for(let p=0;p<=i;p++){let m=p/i*s;h.x=(e+t*Math.cos(S))*Math.cos(m),h.y=(e+t*Math.cos(S))*Math.sin(m),h.z=t*Math.sin(S),l.push(h.x,h.y,h.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),_.subVectors(h,f).normalize(),c.push(_.x,_.y,_.z),d.push(p/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let S=1;S<=i;S++){let p=(i+1)*x+S-1,m=(i+1)*(x-1)+S-1,R=(i+1)*(x-1)+S,E=(i+1)*x+S;o.push(p,m,E),o.push(m,R,E)}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function fr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Jf(s))if(s.isRenderTargetTexture)ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Jf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function zn(e){let t={};for(let n=0;n<e.length;n++){let i=fr(e[n]);for(let s in i)t[s]=i[s]}return t}function Jf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function D0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function sd(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return It.workingColorSpace}var as={clone:fr,merge:zn},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends ss{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=D0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new en().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Co extends Xt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kn extends ss{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pr extends kn{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class rd extends ss{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ad extends ss{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function jr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Vl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class mr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class od extends mr{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,_=(n-t)/(i-t),x=_*_,S=x*_,p=-f*S+2*f*x-f*_,m=(1+f)*S+(-1.5-2*f)*x+(-0.5+f)*_+1,R=(-1-h)*S+(1.5+h)*x+0.5*_,E=h*S-h*x;for(let T=0;T!==a;++T)s[T]=p*r[c+T]+m*r[l+T]+R*r[o+T]+E*r[d+T];return s}}class ld extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),d=1-c;for(let f=0;f!==a;++f)s[f]=r[l+f]*d+r[o+f]*c;return s}}class cd extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class hd extends mr{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let _=(n-t)/(i-t),x=1-_;for(let S=0;S!==a;++S)s[S]=r[l+S]*x+r[o+S]*_;return s}let f=a*2,h=e-1;for(let _=0;_!==a;++_){let x=r[l+_],S=r[o+_],p=h*f+_*2,m=d[p],R=d[p+1],E=e*f+_*2,T=c[E],C=c[E+1],I=O0(n,t,m,T,i);s[_]=hm(I,x,R,C,S)}return s}}function hm(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function F0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function O0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=hm(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=F0(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ai{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Vl(e.settings))n.settings={inTangents:jr(e.settings.inTangents,Array),outTangents:jr(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hd(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Vl(this.settings))$f(this.settings.inTangents,e),$f(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Vl(this.settings))Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)lt("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)lt("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){lt("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){lt("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Fg(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let d=a*n,f=d-n,h=d+n;for(let _=0;_!==n;++_){let x=t[d+_];if(x!==t[f+_]||x!==t[h+_]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let d=a*n,f=r*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Vl(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function $f(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Kf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=2301;class gr extends ai{constructor(e,t,n){super(e,t,n)}}gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=2300;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class ud extends ai{constructor(e,t,n,i){super(e,t,n,i)}}ud.prototype.ValueTypeName="color";class dd extends ai{constructor(e,t,n,i){super(e,t,n,i)}}dd.prototype.ValueTypeName="number";class fd extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)ts.slerpFlat(s,0,r,l-a,r,l,o);return s}}class wc extends ai{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new fd(this.times,this.values,this.getValueSize(),e)}}wc.prototype.ValueTypeName="quaternion";wc.prototype.InterpolantFactoryMethodSmooth=void 0;class _r extends ai{constructor(e,t,n){super(e,t,n)}}_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=2300;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;class pd extends ai{constructor(e,t,n,i){super(e,t,n,i)}}pd.prototype.ValueTypeName="vector";class md{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(c){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],_=l[d+1];if(h.global)h.lastIndex=0;if(h.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var um=new md;class gd{constructor(e){if(this.manager=e!==void 0?e:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}gd.DEFAULT_MATERIAL_NAME="__DEFAULT";class Io extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Wh=new Ft,Qf=new N,jf=new N;class Tc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qf),jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Xl=new N,ql=new ts,bi=new N;class Ac extends Pn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Xl,ql,bi),bi.x===1&&bi.y===1&&bi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Xl,ql,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Xl,ql,bi),bi.x===1&&bi.y===1&&bi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Xl,ql,bi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var As=new N,ep=new fe,tp=new fe;class Vn extends Ac{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Jl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zl*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Zl*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zl*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class dm extends Tc{constructor(){super(new Vn(90,1,0.5,500));this.isPointLightShadow=!0}}class xr extends Io{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new dm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Is extends Ac{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class fm extends Tc{constructor(){super(new Is(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ec extends Io{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new fm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Rc extends Io{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var ea=-90,ta=1;class Po extends Pn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vn(ea,ta,e,t);i.layers=this.layers,this.add(i);let s=new Vn(ea,ta,e,t);s.layers=this.layers,this.add(s);let r=new Vn(ea,ta,e,t);r.layers=this.layers,this.add(r);let a=new Vn(ea,ta,e,t);a.layers=this.layers,this.add(a);let o=new Vn(ea,ta,e,t);o.layers=this.layers,this.add(o);let l=new Vn(ea,ta,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(d,f,h),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class _d extends Vn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Cc{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=B0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function B0(){if(this._document.hidden===!1)this.reset()}var xd="\\[\\]\\.:\\/",z0=new RegExp("["+xd+"]","g"),vd="[^"+xd+"]",k0="[^"+xd.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",vd),H0=/(WCOD+)?/.source.replace("WCOD",k0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vd),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vd),X0=new RegExp("^"+G0+H0+W0+V0+"$"),q0=["material","materials","bones","map"],Yl=["__proto__","constructor","prototype"];class pm{constructor(e,t,n){let i=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Zt{constructor(e,t,n){this.path=t,this.parsedPath=n||Zt.parseTrackName(t),this.node=Zt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Zt(e,t,n);else return new Zt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(q0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Zt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yl.includes(n)||Yl.includes(t.objectIndex)||Yl.includes(i)||Yl.includes(s)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Zt.Composite=pm;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zM=new Float32Array(1);var np=new Ft;class Ic{constructor(e,t,n=0,i=1/0){this.ray=new da(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return np.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(np),this}intersectObject(e,t=!0,n=[]){return Zh(e,this,n,t),n.sort(ip),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Zh(e[i],this,n,t);return n.sort(ip),n}}function ip(e,t){return e.distance-t.distance}function Zh(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Zh(r[a],t,n,!0)}}class mm{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function yd(e,t,n,i){let s=Y0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Y0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ct("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Om(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Z0(e){let t=new WeakMap;function n(l,c){let{array:d,usage:f}=l,h=d.byteLength,_=e.createBuffer();e.bindBuffer(c,_),e.bufferData(c,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=e.HALF_FLOAT;else if(d instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=e.SHORT;else if(d instanceof Uint32Array)x=e.UNSIGNED_INT;else if(d instanceof Int32Array)x=e.INT;else if(d instanceof Int8Array)x=e.BYTE;else if(d instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){let{array:f,updateRanges:h}=c;if(e.bindBuffer(d,l),h.length===0)e.bufferSubData(d,0,f);else{h.sort(s);let _=0;for(let x=1;x<h.length;x++){let S=h[_],p=h[x];if(p.start<=S.start+S.count+1)S.count=Math.max(S.count,p.start+p.count-S.start);else++_,h[_]=p}h.length=_+1;for(let x=0,S=h.length;x<S;x++){let p=h[x];e.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,n_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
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
#endif`,s_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l_=`#ifdef USE_IRIDESCENCE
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
#endif`,c_=`#ifdef USE_BUMPMAP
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x_=`#define PI 3.141592653589793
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
} // validated`,v_=`vec3 transformedNormal = objectNormal;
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
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w_="gl_FragColor = linearToOutputTexel( gl_FragColor );",T_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U_=`#ifdef USE_GRADIENTMAP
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
}`,F_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k_=`#ifdef USE_ANISOTROPY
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
#endif`,G_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X_=`PhysicalMaterial material;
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
#endif`,q_=`uniform sampler2D dfgLUT;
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
}`,Y_=`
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sx=`#if defined( USE_POINTS_UV )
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
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform float backgroundBlurriness;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,nv=`#define DISTANCE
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
}`,iv=`#define DISTANCE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#define LAMBERT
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,pv=`#define NORMAL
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
}`,mv=`#define NORMAL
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
}`,gv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,Mv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:J0,alphahash_pars_fragment:$0,alphamap_fragment:K0,alphamap_pars_fragment:Q0,alphatest_fragment:j0,alphatest_pars_fragment:e_,aomap_fragment:t_,aomap_pars_fragment:n_,batching_pars_vertex:i_,batching_vertex:s_,begin_vertex:r_,beginnormal_vertex:a_,bsdfs:o_,iridescence_fragment:l_,bumpmap_pars_fragment:c_,clipping_planes_fragment:h_,clipping_planes_pars_fragment:u_,clipping_planes_pars_vertex:d_,clipping_planes_vertex:f_,color_fragment:p_,color_pars_fragment:m_,color_pars_vertex:g_,color_vertex:__,common:x_,defaultnormal_vertex:v_,displacementmap_pars_vertex:y_,displacementmap_vertex:M_,emissivemap_fragment:S_,emissivemap_pars_fragment:b_,colorspace_fragment:w_,colorspace_pars_fragment:T_,envmap_fragment:A_,envmap_common_pars_fragment:E_,envmap_pars_fragment:R_,envmap_pars_vertex:C_,envmap_physical_pars_fragment:k_,envmap_vertex:I_,fog_vertex:P_,fog_pars_vertex:L_,fog_fragment:D_,fog_pars_fragment:N_,gradientmap_pars_fragment:U_,lightmap_pars_fragment:F_,lights_lambert_fragment:O_,lights_lambert_pars_fragment:B_,lights_pars_begin:z_,lights_toon_fragment:G_,lights_toon_pars_fragment:H_,lights_phong_fragment:W_,lights_phong_pars_fragment:V_,lights_physical_fragment:X_,lights_physical_pars_fragment:q_,lights_fragment_begin:Y_,lights_fragment_maps:Z_,lights_fragment_end:J_,lightprobes_pars_fragment:$_,logdepthbuf_fragment:K_,logdepthbuf_pars_fragment:Q_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:ex,map_fragment:tx,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:sx,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ax,morphinstance_vertex:ox,morphcolor_vertex:lx,morphnormal_vertex:cx,morphtarget_pars_vertex:hx,morphtarget_vertex:ux,normal_fragment_begin:dx,normal_fragment_maps:fx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:Mx,opaque_fragment:Sx,packing:bx,premultiplied_alpha_fragment:wx,project_vertex:Tx,dithering_fragment:Ax,dithering_pars_fragment:Ex,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Px,shadowmap_vertex:Lx,shadowmask_pars_fragment:Dx,skinbase_vertex:Nx,skinning_pars_vertex:Ux,skinning_vertex:Fx,skinnormal_vertex:Ox,specularmap_fragment:Bx,specularmap_pars_fragment:zx,tonemapping_fragment:kx,tonemapping_pars_fragment:Gx,transmission_fragment:Hx,transmission_pars_fragment:Wx,uv_pars_fragment:Vx,uv_pars_vertex:Xx,uv_vertex:qx,worldpos_vertex:Yx,background_vert:Zx,background_frag:Jx,backgroundCube_vert:$x,backgroundCube_frag:Kx,cube_vert:Qx,cube_frag:jx,depth_vert:ev,depth_frag:tv,distance_vert:nv,distance_frag:iv,equirect_vert:sv,equirect_frag:rv,linedashed_vert:av,linedashed_frag:ov,meshbasic_vert:lv,meshbasic_frag:cv,meshlambert_vert:hv,meshlambert_frag:uv,meshmatcap_vert:dv,meshmatcap_frag:fv,meshnormal_vert:pv,meshnormal_frag:mv,meshphong_vert:gv,meshphong_frag:_v,meshphysical_vert:xv,meshphysical_frag:vv,meshtoon_vert:yv,meshtoon_frag:Mv,points_vert:Sv,points_frag:bv,shadow_vert:wv,shadow_frag:Tv,sprite_vert:Av,sprite_frag:Ev};class Nc extends vn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new mc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zn(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Ki});s.uniforms.tEquirect.value=t;let r=new ze(i,s),a=t.minFilter;if(t.minFilter===la)t.minFilter=Yn;return new Po(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class wd{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Po(1,10,null),this._boxMesh=new ze(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===or||e.mapping===Es){if(this._cubemapMaterial===null)this._cubemapMaterial=_m(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=gm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Dc(e,t,n){return new Nc(e,{minFilter:la,generateMipmaps:t,type:Rn,colorSpace:Ou,depthBuffer:n})}function _a(e,t,n){return new Xt({name:e,uniforms:t,vertexShader:Et.cube_vert,fragmentShader:n,side:Bn,blending:Ki,depthTest:!1,depthWrite:!1})}function gm(e){return _a(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _m(e){return _a(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rv=256,xm=256,Cv=512;class Bm{constructor(e){this._cubeMapGenerator=new wd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(lc(6/s),16),Rv),a=Math.min(2*r,xm),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Dc(r,!1,!1),n.texture.minFilter=Yn;let d=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Iv();let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===or||e.mapping===Es?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(lc(i),xm),Cv);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Dc(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Iv(){return _a("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new fe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Di={basic:{uniforms:zn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:zn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:zn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:zn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:zn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new nt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:zn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:zn([Oe.points,Oe.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:zn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:zn([Oe.common,Oe.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:zn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:zn([Oe.sprite,Oe.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:zn([Oe.common,Oe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:zn([Oe.lights,Oe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Di.physical={uniforms:zn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Pc={r:0,b:0,g:0},Pv=new Ft,zm=new xt;zm.set(-1,0,0,0,1,0,0,0,1);function Lv(e,t,n,i,s,r){let a=new nt(0),o=s===!0?0:1,l,c,d=null,f=0,h=null,_=new WeakMap,x=null;function S(C){let I=C.isScene===!0?C.background:null;if(I&&I.isTexture){let g=I.mapping;if((g===or||g===Es||g===mo||g===go)&&C.backgroundBlurriness>0&&I.isPMREMTexture===!1)I=p(C);else I=t.get(I)}return I}function p(C){let I=C.background,g=_.get(C);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(C,g);let w=C.backgroundBlurriness;if(g.texture!==I||g.version!==I.pmremVersion||g.blurriness!==w){let D=I.image;if(!(D&&(I.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;if(x===null)x=new Bm(e);if(g.renderTarget=x.fromTexture(I,w,g.renderTarget),g.texture!==I){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);I.addEventListener("dispose",g.onTextureDispose),g.texture=I}g.version=I.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function m(C){let I=!1,g=S(C);if(g===null)E(a,o);else if(g&&g.isColor)E(g,1),I=!0;let w=e.xr.getEnvironmentBlendMode();if(w==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(w==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||I)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function R(C,I){let g=S(I);if(g&&g.isCubeTexture){if(c===void 0)c=new ze(new Zn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:fr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(I.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(zm);if(c.material.toneMapped=It.getTransfer(g.colorSpace)!==Jt,d!==g||f!==g.version||h!==e.toneMapping)c.material.needsUpdate=!0,d=g,f=g.version,h=e.toneMapping;c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new ze(new $t(2,2),new Xt({name:"BackgroundMaterial",uniforms:fr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:aa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=It.getTransfer(g.colorSpace)!==Jt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),d!==g||f!==g.version||h!==e.toneMapping)l.material.needsUpdate=!0,d=g,f=g.version,h=e.toneMapping;l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)}}function E(C,I){C.getRGB(Pc,sd(e)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,I,r)}function T(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(_=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(C,I=1){a.set(C),o=I,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:m,addToRenderList:R,dispose:T}}function Dv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(O,Y,G,k,j){let ae=!1,V=f(O,k,G,Y);if(r!==V)r=V,c(r.object);if(ae=_(O,k,G,j),ae)x(O,k,G,j);if(j!==null)t.update(j,e.ELEMENT_ARRAY_BUFFER);if(ae||a){if(a=!1,T(O,Y,G,k),j!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(j).buffer)}}function l(){return e.createVertexArray()}function c(O){return e.bindVertexArray(O)}function d(O){return e.deleteVertexArray(O)}function f(O,Y,G,k){let j=k.wireframe===!0,ae=i[Y.id];if(ae===void 0)ae={},i[Y.id]=ae;let V=O.isInstancedMesh===!0?O.id:0,ce=ae[V];if(ce===void 0)ce={},ae[V]=ce;let te=ce[G.id];if(te===void 0)te={},ce[G.id]=te;let ie=te[j];if(ie===void 0)ie=h(l()),te[j]=ie;return ie}function h(O){let Y=[],G=[],k=[];for(let j=0;j<n;j++)Y[j]=0,G[j]=0,k[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:G,attributeDivisors:k,object:O,attributes:{},index:null}}function _(O,Y,G,k){let j=r.attributes,ae=Y.attributes,V=0,ce=G.getAttributes();for(let te in ce)if(ce[te].location>=0){let Ue=j[te],Le=ae[te];if(Le===void 0){if(te==="instanceMatrix"&&O.instanceMatrix)Le=O.instanceMatrix;if(te==="instanceColor"&&O.instanceColor)Le=O.instanceColor}if(Ue===void 0)return!0;if(Ue.attribute!==Le)return!0;if(Le&&Ue.data!==Le.data)return!0;V++}if(r.attributesNum!==V)return!0;if(r.index!==k)return!0;return!1}function x(O,Y,G,k){let j={},ae=Y.attributes,V=0,ce=G.getAttributes();for(let te in ce)if(ce[te].location>=0){let Ue=ae[te];if(Ue===void 0){if(te==="instanceMatrix"&&O.instanceMatrix)Ue=O.instanceMatrix;if(te==="instanceColor"&&O.instanceColor)Ue=O.instanceColor}let Le={};if(Le.attribute=Ue,Ue&&Ue.data)Le.data=Ue.data;j[te]=Le,V++}r.attributes=j,r.attributesNum=V,r.index=k}function S(){let O=r.newAttributes;for(let Y=0,G=O.length;Y<G;Y++)O[Y]=0}function p(O){m(O,0)}function m(O,Y){let G=r.newAttributes,k=r.enabledAttributes,j=r.attributeDivisors;if(G[O]=1,k[O]===0)e.enableVertexAttribArray(O),k[O]=1;if(j[O]!==Y)e.vertexAttribDivisor(O,Y),j[O]=Y}function R(){let O=r.newAttributes,Y=r.enabledAttributes;for(let G=0,k=Y.length;G<k;G++)if(Y[G]!==O[G])e.disableVertexAttribArray(G),Y[G]=0}function E(O,Y,G,k,j,ae,V){if(V===!0)e.vertexAttribIPointer(O,Y,G,j,ae);else e.vertexAttribPointer(O,Y,G,k,j,ae)}function T(O,Y,G,k){S();let j=k.attributes,ae=G.getAttributes(),V=Y.defaultAttributeValues;for(let ce in ae){let te=ae[ce];if(te.location>=0){let ie=j[ce];if(ie===void 0){if(ce==="instanceMatrix"&&O.instanceMatrix)ie=O.instanceMatrix;if(ce==="instanceColor"&&O.instanceColor)ie=O.instanceColor}if(ie!==void 0){let Ue=ie.normalized,Le=ie.itemSize,oe=t.get(ie);if(oe===void 0)continue;let{buffer:me,type:He,bytesPerElement:je}=oe,Se=He===e.INT||He===e.UNSIGNED_INT||ie.gpuType===eu;if(ie.isInterleavedBufferAttribute){let he=ie.data,Rt=he.isInterleavedBuffer===!0?he.stride:he.itemSize,et=ie.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let We=0;We<te.locationSize;We++)m(te.location+We,he.meshPerAttribute);if(O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=he.meshPerAttribute*he.count}else for(let We=0;We<te.locationSize;We++)p(te.location+We);e.bindBuffer(e.ARRAY_BUFFER,me);for(let We=0;We<te.locationSize;We++)E(te.location+We,Le/te.locationSize,He,Ue,Rt*je,(et+Le/te.locationSize*We)*je,Se)}else{if(ie.isInstancedBufferAttribute){for(let he=0;he<te.locationSize;he++)m(te.location+he,ie.meshPerAttribute);if(O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=ie.meshPerAttribute*ie.count}else for(let he=0;he<te.locationSize;he++)p(te.location+he);e.bindBuffer(e.ARRAY_BUFFER,me);for(let he=0;he<te.locationSize;he++)E(te.location+he,Le/te.locationSize,He,Ue,Le*je,Le/te.locationSize*he*je,Se)}}else if(V!==void 0){let Ue=V[ce];if(Ue!==void 0)switch(Ue.length){case 2:e.vertexAttrib2fv(te.location,Ue);break;case 3:e.vertexAttrib3fv(te.location,Ue);break;case 4:e.vertexAttrib4fv(te.location,Ue);break;default:e.vertexAttrib1fv(te.location,Ue)}}}}R()}function C(){D();for(let O in i){let Y=i[O];for(let G in Y){let k=Y[G];for(let j in k){let ae=k[j];for(let V in ae)d(ae[V].object),delete ae[V];delete k[j]}}delete i[O]}}function I(O){if(i[O.id]===void 0)return;let Y=i[O.id];for(let G in Y){let k=Y[G];for(let j in k){let ae=k[j];for(let V in ae)d(ae[V].object),delete ae[V];delete k[j]}}delete i[O.id]}function g(O){for(let Y in i){let G=i[Y];for(let k in G){let j=G[k];if(j[O.id]===void 0)continue;let ae=j[O.id];for(let V in ae)d(ae[V].object),delete ae[V];delete j[O.id]}}}function w(O){for(let Y in i){let G=i[Y],k=O.isInstancedMesh===!0?O.id:0,j=G[k];if(j===void 0)continue;for(let ae in j){let V=j[ae];for(let ce in V)d(V[ce].object),delete V[ce];delete j[ae]}if(delete G[k],Object.keys(G).length===0)delete i[Y]}}function D(){if(z(),a=!0,r===s)return;r=s,c(r.object)}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:z,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:p,disableUnusedAttributes:R}}function Nv(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,d){if(d===0)return;e.drawArraysInstanced(i,l,c,d),n.update(c,i,d)}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let _=0;_<d;_++)h+=c[_];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Uv(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==Qi&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let w=g===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==_i&&g!==Ci&&!w&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);if(d!==c)ct("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),I=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:_,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:R,maxVaryings:E,maxFragmentUniforms:T,maxSamples:C,samples:I}}function Fv(e){let t=this,n=null,i=0,s=!1,r=!1,a=new wi,o=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let _=f.length!==0||h||i!==0||s;return s=h,i=f.length,_},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){n=d(f,h,0)},this.setState=function(f,h,_){let{clippingPlanes:x,clipIntersection:S,clipShadows:p}=f,m=e.get(f);if(!s||x===null||x.length===0||r&&!p)if(r)d(null);else c();else{let R=r?0:i,E=R*4,T=m.clippingState||null;l.value=T,T=d(x,h,E,_);for(let C=0;C!==E;++C)T[C]=n[C];m.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(f,h,_,x){let S=f!==null?f.length:0,p=null;if(S!==0){if(p=l.value,x!==!0||p===null){let m=_+S*4,R=h.matrixWorldInverse;if(o.getNormalMatrix(R),p===null||p.length<m)p=new Float32Array(m);for(let E=0,T=_;E!==S;++E,T+=4)a.copy(f[E]).applyMatrix4(R,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var vm=256,Ov=3,Bv=20,km=256,Gm=16,zv=3,kv=new N,Gv=new nt;class ga{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=kv}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:d,autoClearColor:f,autoClearDepth:h,autoClearStencil:_}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(Gv);let S=new Po(n,i,c);if(S.position.copy(a),S.update(o,e),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=h,o.autoClearStencil=_,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vm,lc(e))}_fromTexture(e,t){if(e.mapping===or||e.mapping===Es)this._setSize(e.image.length===0?vm:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dc(e,!1,!1),n=Math.log2(e)-Ov;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Dc(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Hv(),this._integrationMaterial=Wv();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Gm);for(let r=0;r<=n;r++){let a=ga.lodToRoughness(r,n);if(r>n-zv)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(km*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Vv();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Hv(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${km}u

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
	`)}function Wv(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gm}},`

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
	`)}function Vv(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bv}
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
	`)}function Xv(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,_=!1){if(h===null||h===void 0)return null;if(_)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let _=h.mapping;if(_===mo||_===go)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let S=new Nc(x.height);return S.fromEquirectangularTexture(e,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let _=h.mapping,x=_===mo||_===go,S=_===or||_===Es;if(x||S){let p=n.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m){if(i===null)i=new ga(e);return p=x?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture}else if(p!==void 0)return p.texture;else{let R=h.image;if(x&&R&&R.height>0||S&&R&&l(R)){if(i===null)i=new ga(e);return p=x?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",d),p.texture}else return null}}}return h}function o(h,_){if(_===mo)h.mapping=or;else if(_===go)h.mapping=Es;return h}function l(h){let _=0,x=6;for(let S=0;S<x;S++)if(h[S]!==void 0)_++;return _===x}function c(h){let _=h.target;_.removeEventListener("dispose",c);let x=t.get(_);if(x!==void 0)t.delete(_),x.dispose()}function d(h){let _=h.target;_.removeEventListener("dispose",d);let x=n.get(_);if(x!==void 0)n.delete(_),x.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function qv(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)si("WebGLRenderer: "+i+" extension not supported.");return s}}}function Yv(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);if(S)t.remove(S),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++,S}function d(x){let S=x.attributes;for(let p in S)t.update(S[p],e.ARRAY_BUFFER)}function f(x){let S=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let R=S!==null?S.count:p.count-1,T=new(p.count>=65535?uc:hc)(Math.ceil(R/3)*6,1),C=T.array;if(S!==null){let g=S.array;m=S.version;for(let w=0,D=0;w<R;w+=3){let z=g[w+0],O=g[w+1],Y=g[w+2];C[D++]=z,C[D++]=O,C[D++]=O,C[D++]=Y,C[D++]=Y,C[D++]=z}}else{m=p.version;for(let g=0,w=0;g<R;g+=3){let D=g+0,z=g+1,O=g+2;C[w++]=D,C[w++]=z,C[w++]=z,C[w++]=O,C[w++]=O,C[w++]=D}}T.version=m;let I=r.get(x);if(I)t.remove(I);r.set(x,T)}function h(x){let S=r.get(x);if(S){let p=x.index;if(p!==null){if(S.version<p.version)f(x)}}else f(x);return r.get(x)}function _(){for(let x in s){let S=s[x].deref();if(S!==void 0)l(S)}}return{get:c,update:d,getWireframeAttribute:h,dispose:_}}function Zv(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){e.drawElements(i,h,r,f*a),n.update(h,i,1)}function c(f,h,_){if(_===0)return;e.drawElementsInstanced(i,h,r,f*a,_),n.update(h,i,_)}function d(f,h,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,_);let S=0;for(let p=0;p<_;p++)S+=h[p];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Jv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function $v(e,t,n){let i=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,h=i.get(o);if(h===void 0||h.count!==f){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};if(h!==void 0)h.texture.dispose();let _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],E=0;if(_===!0)E=1;if(x===!0)E=2;if(S===!0)E=3;let T=o.attributes.position.count*E,C=1;if(T>t.maxTextureSize)C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let I=new Float32Array(T*C*4*f),g=new cc(I,T,C,f);g.type=Ci,g.needsUpdate=!0;let w=E*4;for(let z=0;z<f;z++){let O=p[z],Y=m[z],G=R[z],k=T*C*4*z;for(let j=0;j<O.count;j++){let ae=j*w;if(_===!0)s.fromBufferAttribute(O,j),I[k+ae+0]=s.x,I[k+ae+1]=s.y,I[k+ae+2]=s.z,I[k+ae+3]=0;if(x===!0)s.fromBufferAttribute(Y,j),I[k+ae+4]=s.x,I[k+ae+5]=s.y,I[k+ae+6]=s.z,I[k+ae+7]=0;if(S===!0)s.fromBufferAttribute(G,j),I[k+ae+8]=s.x,I[k+ae+9]=s.y,I[k+ae+10]=s.z,I[k+ae+11]=G.itemSize===4?s.w:1}}h={count:f,texture:g,size:new fe(T,C)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let _=0;for(let S=0;S<c.length;S++)_+=c[S];let x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function Kv(e,t,n,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==d)t.update(h),r.set(h,d);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==d){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,d)}}if(c.isSkinnedMesh){let _=c.skeleton;if(r.get(_)!==d)_.update(),r.set(_,d)}return h}function o(){r=new WeakMap}function l(c){let d=c.target;if(d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null)n.remove(d.instanceColor)}return{update:a,dispose:o}}var Qv={[lo]:"LINEAR_TONE_MAPPING",[co]:"REINHARD_TONE_MAPPING",[ho]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[po]:"AGX_TONE_MAPPING",[ar]:"NEUTRAL_TONE_MAPPING",[fo]:"CUSTOM_TONE_MAPPING"};function jv(e,t,n,i,s,r){let a=new vn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new jt;d.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new rt([0,2,0,0,2,0],2));let f=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ze(d,f),_=new Is(-1,1,1,-1,0,1),x=null,S=null,p=!1,m,R=null,E=[],T=!1,C=performance.now();this.setSize=function(I,g){if(a.setSize(I,g),o!==null)o.setSize(I,g);if(l!==null)l.setSize(I,g);for(let w=0;w<E.length;w++){let D=E[w];if(D.setSize)D.setSize(I,g)}},this.setEffects=function(I){E=I,T=E.length>0&&E[0].isRenderPass===!0;let{width:g,height:w}=a;if(E.length>0&&o===null)o=new vn(g,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(g,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1});let D=s===!0&&E.some((z)=>z.needsDepthTexture===!0);if(D!==(a.depthTexture!==null)){if(D===!0&&c===null){if(c=new Cs(g,w),r===!0)c.format=ji,c.type=lr}a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D}for(let z=0;z<E.length;z++){let O=E[z];if(O.setSize)O.setSize(g,w);if(D&&O.needsDepthTexture===!0&&O.setDepthTexture)O.setDepthTexture(c)}},this.begin=function(I,g){if(p)return!1;if(I.toneMapping===Ri&&E.length===0)return!1;if(R=g,g!==null){let{width:w,height:D}=g;if(a.width!==w||a.height!==D)this.setSize(w,D)}if(T===!1)I.setRenderTarget(a);return m=I.toneMapping,I.toneMapping=Ri,!0},this.hasRenderPass=function(){return T},this.end=function(I){I.toneMapping=m,p=!0;let g=performance.now(),w=(g-C)/1000;C=g;let D=a,z=o;for(let O=0;O<E.length;O++){let Y=E[O];if(Y.enabled===!1)continue;if(Y.render(I,z,D,w),Y.needsSwap!==!1)D=z,z=z===o?l:o}if(x!==I.outputColorSpace||S!==I.toneMapping){if(x=I.outputColorSpace,S=I.toneMapping,f.defines={},It.getTransfer(x)===Jt)f.defines.SRGB_TRANSFER="";let O=Qv[S];if(O)f.defines[O]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,I.setRenderTarget(R),I.render(h,_),R=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();d.dispose(),f.dispose()}}var Hm=new Mn,Wm=new Cs(1,1),Vm=new _c(1),Xm=new cc,qm=new Zu,Ym=new mc,ym=[],Mm=[],Sm=new Float32Array(16),bm=new Float32Array(9),wm=new Float32Array(4);function xa(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=ym[s];if(r===void 0)r=new Float32Array(s),ym[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Sn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function bn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Uc(e,t){let n=Mm[t];if(n===void 0)n=new Int32Array(t),Mm[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function ey(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function ty(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Sn(n,t))return;e.uniform2fv(this.addr,t),bn(n,t)}}function ny(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Sn(n,t))return;e.uniform3fv(this.addr,t),bn(n,t)}}function iy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Sn(n,t))return;e.uniform4fv(this.addr,t),bn(n,t)}}function sy(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bn(n,t)}else{if(Sn(n,i))return;wm.set(i),e.uniformMatrix2fv(this.addr,!1,wm),bn(n,i)}}function ry(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bn(n,t)}else{if(Sn(n,i))return;bm.set(i),e.uniformMatrix3fv(this.addr,!1,bm),bn(n,i)}}function ay(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bn(n,t)}else{if(Sn(n,i))return;Sm.set(i),e.uniformMatrix4fv(this.addr,!1,Sm),bn(n,i)}}function oy(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function ly(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Sn(n,t))return;e.uniform2iv(this.addr,t),bn(n,t)}}function cy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Sn(n,t))return;e.uniform3iv(this.addr,t),bn(n,t)}}function hy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Sn(n,t))return;e.uniform4iv(this.addr,t),bn(n,t)}}function uy(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function dy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Sn(n,t))return;e.uniform2uiv(this.addr,t),bn(n,t)}}function fy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Sn(n,t))return;e.uniform3uiv(this.addr,t),bn(n,t)}}function py(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Sn(n,t))return;e.uniform4uiv(this.addr,t),bn(n,t)}}function Fc(e){if(e.version===0)e.compareFunction=Gu,e.needsUpdate=!0;return e}function my(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Fc(Wm);else r=Hm;n.setTexture2D(t||r,s)}function gy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||qm,s)}function _y(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Fc(Vm);else r=Ym;n.setTextureCube(t||r,s)}function xy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Xm,s)}function vy(e){switch(e){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return xy}}function yy(e,t){e.uniform1fv(this.addr,t)}function My(e,t){let n=xa(t,this.size,2);e.uniform2fv(this.addr,n)}function Sy(e,t){let n=xa(t,this.size,3);e.uniform3fv(this.addr,n)}function by(e,t){let n=xa(t,this.size,4);e.uniform4fv(this.addr,n)}function wy(e,t){let n=xa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ty(e,t){let n=xa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ay(e,t){let n=xa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ey(e,t){e.uniform1iv(this.addr,t)}function Ry(e,t){e.uniform2iv(this.addr,t)}function Cy(e,t){e.uniform3iv(this.addr,t)}function Iy(e,t){e.uniform4iv(this.addr,t)}function Py(e,t){e.uniform1uiv(this.addr,t)}function Ly(e,t){e.uniform2uiv(this.addr,t)}function Dy(e,t){e.uniform3uiv(this.addr,t)}function Ny(e,t){e.uniform4uiv(this.addr,t)}function Uy(e,t,n){let i=this.cache,s=t.length,r=Uc(n,s);if(!Sn(i,r))e.uniform1iv(this.addr,r),bn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Fc(Wm);else a=Hm;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Fy(e,t,n){let i=this.cache,s=t.length,r=Uc(n,s);if(!Sn(i,r))e.uniform1iv(this.addr,r),bn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||qm,r[a])}function Oy(e,t,n){let i=this.cache,s=t.length,r=Uc(n,s);if(!Sn(i,r))e.uniform1iv(this.addr,r),bn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Fc(Vm);else a=Ym;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function By(e,t,n){let i=this.cache,s=t.length,r=Uc(n,s);if(!Sn(i,r))e.uniform1iv(this.addr,r),bn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Xm,r[a])}function zy(e){switch(e){case 5126:return yy;case 35664:return My;case 35665:return Sy;case 35666:return by;case 35674:return wy;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ey;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Iy;case 5125:return Py;case 36294:return Ly;case 36295:return Dy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}class Zm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vy(t.type)}}class Jm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zy(t.type)}}class $m{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Md=/(\w+)(\])?(\[|\.)?/g;function Tm(e,t){e.seq.push(t),e.map[t.id]=t}function ky(e,t,n){let i=e.name,s=i.length;Md.lastIndex=0;while(!0){let r=Md.exec(i),a=Md.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Tm(n,c===void 0?new Zm(o,e,t):new Jm(o,e,t));break}else{let f=n.map[o];if(f===void 0)f=new $m(o),Tm(n,f);n=f}}}class No{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);ky(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Am(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Gy=37297,Hy=0;function Wy(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Em=new xt;function Vy(e){It._getMatrix(Em,It.workingColorSpace,e);let t=`mat3( ${Em.elements.map((n)=>n.toFixed(4))} )`;switch(It.getTransfer(e)){case Bu:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Rm(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Wy(e.getShaderSource(t),o)}else return r}function Xy(e,t){let n=Vy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qy={[lo]:"Linear",[co]:"Reinhard",[ho]:"Cineon",[uo]:"ACESFilmic",[po]:"AgX",[ar]:"Neutral",[fo]:"Custom"};function Yy(e,t){let n=qy[t];if(n===void 0)return ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lc=new N;function Zy(){It.getLuminanceCoefficients(Lc);let e=Lc.x.toFixed(4),t=Lc.y.toFixed(4),n=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Jy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function $y(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Ky(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Do(e){return e!==""}function Cm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Im(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(e){return e.replace(Qy,jy)}function jy(e,t){let n=Et[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bd(n)}var eM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(e){return e.replace(eM,tM)}function tM(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var nM={[ao]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function iM(e){return nM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sM={[Es]:"ENVMAP_MODE_REFRACTION"};function rM(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return sM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aM={[Up]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Op]:"ENVMAP_BLENDING_ADD"};function oM(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return aM[e.combine]||"ENVMAP_BLENDING_NONE"}function lM(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=iM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=rM(n),f=oM(n),h=Jy(n),_=$y(r),x=s.createProgram(),S,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Do).join(`
`),S.length>0)S+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Do).join(`
`),p.length>0)p+=`
`}else S=[Lm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),p=[Lm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ri?"#define TONE_MAPPING":"",n.toneMapping!==Ri?Et.tonemapping_pars_fragment:"",n.toneMapping!==Ri?Yy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Xy("linearToOutputTexel",n.outputColorSpace),Zy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Do).join(`
`);if(a=bd(a),a=Cm(a,n),a=Im(a,n),o=bd(o),o=Cm(o,n),o=Im(o,n),a=Pm(a),o=Pm(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",n.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let R=m+S+a,E=m+p+o,T=Am(s,s.VERTEX_SHADER,R),C=Am(s,s.FRAGMENT_SHADER,E);if(s.attachShader(x,T),s.attachShader(x,C),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function I(z){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(C)||"",k=O.trim(),j=Y.trim(),ae=G.trim(),V=!0,ce=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,T,C);else{let te=Rm(s,T,"vertex"),ie=Rm(s,C,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+k+`
`+te+`
`+ie)}else if(k!=="")ct("WebGLProgram: Program Info Log:",k);else if(j===""||ae==="")ce=!1;if(ce)z.diagnostics={runnable:V,programLog:k,vertexShader:{log:j,prefix:S},fragmentShader:{log:ae,prefix:p}}}s.deleteShader(T),s.deleteShader(C),g=new No(s,x),w=Ky(s,x)}let g;this.getUniforms=function(){if(g===void 0)I(this);return g};let w;this.getAttributes=function(){if(w===void 0)I(this);return w};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(D===!1)D=s.getProgramParameter(x,Gy);return D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=C,this}var cM=0;class Km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Qm(e),t.set(e,n);return n}}class Qm{constructor(e){this.id=cM++,this.code=e,this.usedTimes=0}}function hM(e){return e===hr||e===ac||e===oc}function uM(e,t,n,i,s,r){let a=new yo,o=new Km,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,w,D,z,O,Y){let G=z.fog,k=O.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?z.environment:null,ae=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||j,ae),ce=h[g.type],te=i.precision;if(g.precision!==null){if(te=i.getMaxPrecision(g.precision),te!==g.precision)ct("WebGLProgram.getParameters:",g.precision,"not supported, using",te,"instead.")}let ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ue=ie!==void 0?ie.length:0,Le=0;if(k.morphAttributes.position!==void 0)Le=1;if(k.morphAttributes.normal!==void 0)Le=2;if(k.morphAttributes.color!==void 0)Le=3;let oe,me,He,je;if(ce){let De=Di[ce];oe=De.vertexShader,me=De.fragmentShader}else{oe=g.vertexShader,me=g.fragmentShader;let De=o.getVertexShaderStage(g),Mt=o.getFragmentShaderStage(g);o.update(g,De,Mt),He=De.id,je=Mt.id}let Se=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Rt=O.isInstancedMesh===!0,et=O.isBatchedMesh===!0,We=!!g.map,B=!!g.matcap,K=!!V,ue=K&&V.isPMREMTexture===!0,xe=!!g.aoMap,Ne=!!g.lightMap,Ge=!!g.bumpMap&&g.wireframe===!1,Ve=!!g.normalMap,Xe=!!g.displacementMap,vt=!!g.emissiveMap,mt=!!g.metalnessMap,Nt=!!g.roughnessMap,U=g.anisotropy>0,Tt=g.clearcoat>0,gt=g.diffuseRoughness>0,ln=g.dispersion>0,ve=g.retroreflectivity>0,ft=g.iridescence>0,Be=g.sheen>0,ht=g.transmission>0,pn=U&&!!g.anisotropyMap,A=Tt&&!!g.clearcoatMap,y=Tt&&!!g.clearcoatNormalMap,W=Tt&&!!g.clearcoatRoughnessMap,de=gt&&!!g.diffuseRoughnessMap,le=ft&&!!g.iridescenceMap,Te=ft&&!!g.iridescenceThicknessMap,Re=Be&&!!g.sheenColorMap,Q=Be&&!!g.sheenRoughnessMap,se=!!g.specularMap,Ee=!!g.specularColorMap,it=!!g.specularIntensityMap,L=ht&&!!g.transmissionMap,Z=ht&&!!g.thicknessMap,ne=!!g.gradientMap,be=!!g.alphaMap,ye=g.alphaTest>0,Me=!!g.alphaHash,ke=!!g.extensions,Ae=Ri;if(g.toneMapped){if(Se===null||Se.isXRRenderTarget===!0)Ae=e.toneMapping}let yt=ue?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,$e={shaderID:ce,shaderType:g.type,shaderName:g.name,vertexShader:oe,fragmentShader:me,defines:g.defines,customVertexShaderID:He,customFragmentShaderID:je,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:te,batching:et,batchingColor:et&&O._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&O.instanceColor!==null,instancingMorph:Rt&&O.morphTexture!==null,outputColorSpace:Se===null?e.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:We,matcap:B,envMap:K,envMapMode:K&&V.mapping,envMapPMREM:ue,envMapMaxLod:ue?yt.length-1:null,envMapSize:ue?yt[0].width:null,aoMap:xe,lightMap:Ne,bumpMap:Ge,normalMap:Ve,displacementMap:Xe,emissiveMap:vt,normalMapObjectSpace:Ve&&g.normalMapType===Zp,normalMapTangentSpace:Ve&&g.normalMapType===Fu,packedNormalMap:Ve&&g.normalMapType===Fu&&hM(g.normalMap.format),metalnessMap:mt,roughnessMap:Nt,anisotropy:U,anisotropyMap:pn,clearcoat:Tt,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:gt,diffuseRoughnessMap:de,dispersion:ln,retroreflection:ve,iridescence:ft,iridescenceMap:le,iridescenceThicknessMap:Te,sheen:Be,sheenColorMap:Re,sheenRoughnessMap:Q,specularMap:se,specularColorMap:Ee,specularIntensityMap:it,transmission:ht,transmissionMap:L,thicknessMap:Z,gradientMap:ne,opaque:g.transparent===!1&&g.blending===oo&&g.alphaToCoverage===!1,alphaMap:be,alphaTest:ye,alphaHash:Me,combine:g.combine,mapUv:We&&_(g.map.channel),aoMapUv:xe&&_(g.aoMap.channel),lightMapUv:Ne&&_(g.lightMap.channel),bumpMapUv:Ge&&_(g.bumpMap.channel),normalMapUv:Ve&&_(g.normalMap.channel),displacementMapUv:Xe&&_(g.displacementMap.channel),emissiveMapUv:vt&&_(g.emissiveMap.channel),metalnessMapUv:mt&&_(g.metalnessMap.channel),roughnessMapUv:Nt&&_(g.roughnessMap.channel),anisotropyMapUv:pn&&_(g.anisotropyMap.channel),clearcoatMapUv:A&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:le&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&_(g.sheenRoughnessMap.channel),specularMapUv:se&&_(g.specularMap.channel),specularColorMapUv:Ee&&_(g.specularColorMap.channel),specularIntensityMapUv:it&&_(g.specularIntensityMap.channel),transmissionMapUv:L&&_(g.transmissionMap.channel),thicknessMapUv:Z&&_(g.thicknessMap.channel),alphaMapUv:be&&_(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ve||U),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(We||be),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&Ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter((De)=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:We&&g.map.isVideoTexture===!0&&It.getTransfer(g.map.colorSpace)===Jt,decodeVideoTextureEmissive:vt&&g.emissiveMap.isVideoTexture===!0&&It.getTransfer(g.emissiveMap.colorSpace)===Jt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xn,flipSided:g.side===Bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ke&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&g.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function S(g){let w=[];if(g.shaderID)w.push(g.shaderID);else w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let D in g.defines)w.push(D),w.push(g.defines[D]);if(g.isRawShaderMaterial===!1)p(w,g),m(w,g);return w.push(g.customProgramCacheKey),w.join()}function p(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){if(a.disableAll(),w.instancing)a.enable(0);if(w.instancingColor)a.enable(1);if(w.instancingMorph)a.enable(2);if(w.matcap)a.enable(3);if(w.envMap)a.enable(4);if(w.normalMapObjectSpace)a.enable(5);if(w.normalMapTangentSpace)a.enable(6);if(w.clearcoat)a.enable(7);if(w.iridescence)a.enable(8);if(w.alphaTest)a.enable(9);if(w.vertexColors)a.enable(10);if(w.vertexAlphas)a.enable(11);if(w.vertexUv1s)a.enable(12);if(w.vertexUv2s)a.enable(13);if(w.vertexUv3s)a.enable(14);if(w.vertexTangents)a.enable(15);if(w.anisotropy)a.enable(16);if(w.alphaHash)a.enable(17);if(w.batching)a.enable(18);if(w.dispersion)a.enable(19);if(w.retroreflection)a.enable(24);if(w.diffuseRoughness)a.enable(25);if(w.batchingColor)a.enable(20);if(w.gradientMap)a.enable(21);if(w.packedNormalMap)a.enable(22);if(w.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),w.fog)a.enable(0);if(w.useFog)a.enable(1);if(w.flatShading)a.enable(2);if(w.logarithmicDepthBuffer)a.enable(3);if(w.reversedDepthBuffer)a.enable(4);if(w.skinning)a.enable(5);if(w.morphTargets)a.enable(6);if(w.morphNormals)a.enable(7);if(w.morphColors)a.enable(8);if(w.premultipliedAlpha)a.enable(9);if(w.shadowMapEnabled)a.enable(10);if(w.doubleSided)a.enable(11);if(w.flipSided)a.enable(12);if(w.useDepthPacking)a.enable(13);if(w.dithering)a.enable(14);if(w.transmission)a.enable(15);if(w.sheen)a.enable(16);if(w.opaque)a.enable(17);if(w.pointsUvs)a.enable(18);if(w.decodeVideoTexture)a.enable(19);if(w.decodeVideoTextureEmissive)a.enable(20);if(w.alphaToCoverage)a.enable(21);if(w.numLightProbeGrids>0)a.enable(22);if(w.hasPositionAttribute)a.enable(23);g.push(a.mask)}function R(g){let w=h[g.type],D;if(w){let z=Di[w];D=as.clone(z.uniforms)}else D=g.uniforms;return D}function E(g,w){let D=d.get(w);if(D!==void 0)++D.usedTimes;else D=new lM(e,w,g,s),c.push(D),d.set(w,D);return D}function T(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function I(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:R,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:I}}function dM(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function fM(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Dm(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Nm(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let _=0;if(h.isInstancedMesh)_+=2;if(h.isSkinnedMesh)_+=1;return _}function o(h,_,x,S,p,m){let R=e[t];if(R===void 0)R={id:h.id,object:h,geometry:_,material:x,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:p,group:m},e[t]=R;else R.id=h.id,R.object=h,R.geometry=_,R.material=x,R.materialVariant=a(h),R.groupOrder=S,R.renderOrder=h.renderOrder,R.z=p,R.group=m;return t++,R}function l(h,_,x,S,p,m,R){if(R.reversedDepth===!0)p=-p;let E=o(h,_,x,S,p,m);if(x.transmission>0)i.push(E);else if(x.transparent===!0)s.push(E);else n.push(E)}function c(h,_,x,S,p,m){let R=o(h,_,x,S,p,m);if(x.transmission>0)i.unshift(R);else if(x.transparent===!0)s.unshift(R);else n.unshift(R)}function d(h,_){if(n.length>1)n.sort(h||fM);if(i.length>1)i.sort(_||Dm);if(s.length>1)s.sort(_||Dm)}function f(){for(let h=t,_=e.length;h<_;h++){let x=e[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function pM(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Nm,e.set(i,[a]);else if(s>=r.length)a=new Nm,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function mM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new nt};break;case"SpotLight":n={position:new N,direction:new N,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=n,n}}}function gM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var _M=0;function xM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function vM(e){let t=new mM,n=gM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ft,a=new Ft;function o(c){let d=0,f=0,h=0,_=0,x=0,S=0,p=0,m=0,R=0,E=0,T=0,C=0,I=0,g=0,w=0,D=0;c.sort(xM);for(let O=0,Y=c.length;O<Y;O++){let G=c[O],{color:k,intensity:j,distance:ae}=G,V=null;if(G.shadow&&G.shadow.map)if(G.shadow.map.texture.format===hr)V=G.shadow.map.texture;else V=G.shadow.map.depthTexture||G.shadow.map.texture;if(G.isAmbientLight)d+=k.r*j,f+=k.g*j,h+=k.b*j;else if(G.isSunLight){let ce=t.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let te=G.shadow,ie=n.get(G);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[x]=ie,i.sunShadowMap[x]=V;let Ue=te.getViewportCount();for(let Le=0;Le<Ue;Le++)i.sunShadowMatrix[S+Le]=te.getMatrix(Le),i.sunShadowCascade[S+Le]=te._cascadeData[Le];S+=Ue,x++}i.sun[_]=ce,_++}else if(G.isDirectionalLight){let ce=t.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let te=G.shadow,ie=n.get(G);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=G.shadow.matrix,C++}i.directional[p]=ce,p++}else if(G.isSpotLight){let ce=t.get(G);ce.position.setFromMatrixPosition(G.matrixWorld),ce.color.copy(k).multiplyScalar(j),ce.distance=ae,ce.coneCos=Math.cos(G.angle),ce.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ce.decay=G.decay,i.spot[R]=ce;let te=G.shadow;if(G.map){if(i.spotLightMap[w]=G.map,w++,te.updateMatrices(G),G.castShadow)D++}if(i.spotLightMatrix[R]=te.matrix,G.castShadow){let ie=n.get(G);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.spotShadow[R]=ie,i.spotShadowMap[R]=V,g++}R++}else if(G.isRectAreaLight){let ce=t.get(G);ce.color.copy(k).multiplyScalar(j),ce.halfWidth.set(G.width*0.5,0,0),ce.halfHeight.set(0,G.height*0.5,0),i.rectArea[E]=ce,E++}else if(G.isPointLight){let ce=t.get(G);if(ce.color.copy(G.color).multiplyScalar(G.intensity),ce.distance=G.distance,ce.decay=G.decay,G.castShadow){let te=G.shadow,ie=n.get(G);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=G.shadow.matrix,I++}i.point[m]=ce,m++}else if(G.isHemisphereLight){let ce=t.get(G);ce.skyColor.copy(G.color).multiplyScalar(j),ce.groundColor.copy(G.groundColor).multiplyScalar(j),i.hemi[T]=ce,T++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2;else i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;let z=i.hash;if(z.sunLength!==_||z.directionalLength!==p||z.pointLength!==m||z.spotLength!==R||z.rectAreaLength!==E||z.hemiLength!==T||z.numSunShadows!==x||z.numDirectionalShadows!==C||z.numPointShadows!==I||z.numSpotShadows!==g||z.numSpotMaps!==w)i.sun.length=_,i.directional.length=p,i.spot.length=R,i.rectArea.length=E,i.point.length=m,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,z.sunLength=_,z.directionalLength=p,z.pointLength=m,z.spotLength=R,z.rectAreaLength=E,z.hemiLength=T,z.numSunShadows=x,z.numDirectionalShadows=C,z.numPointShadows=I,z.numSpotShadows=g,z.numSpotMaps=w,i.version=_M++}function l(c,d){let f=0,h=0,_=0,x=0,S=0,p=0,m=d.matrixWorldInverse;for(let R=0,E=c.length;R<E;R++){let T=c[R];if(T.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(m),f++}else if(T.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(T.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(T.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(T.width*0.5,0,0),C.halfHeight.set(0,T.height*0.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let C=i.point[_];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),_++}else if(T.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Um(e){let t=new vM(e),n=[],i=[],s=[];function r(f){d.camera=f,n.length=0,i.length=0,s.length=0}function a(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(n,f)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yM(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Um(e),t.set(s,[o]);else if(r>=a.length)o=new Um(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`,bM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],wM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Fm=new Ft,Lo=new N,Sd=new N;function TM(e,t,n){let i=new sr,s=new fe,r=new fe,a=new en,o=new rd,l=new ad,c={},d=n.maxTextureSize,f={[aa]:Bn,[Bn]:aa,[Xn]:Xn},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:MM,fragmentShader:SM}),_=h.clone();_.defines.HORIZONTAL_PASS=1;let x=new jt;x.setAttribute("position",new Ei(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new ze(x,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let m=this.type;this.render=function(I,g,w){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(I.length===0)return;if(this.type===op)ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao;let D=e.getRenderTarget(),z=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),Y=e.state;if(Y.setBlending(Ki),Y.buffers.depth.getReversed()===!0)Y.buffers.color.setClear(0,0,0,0);else Y.buffers.color.setClear(1,1,1,1);Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let G=m!==this.type;if(G)g.traverse(function(k){if(k.material)if(Array.isArray(k.material))k.material.forEach((j)=>j.needsUpdate=!0);else k.material.needsUpdate=!0});for(let k=0,j=I.length;k<j;k++){let ae=I[k],V=ae.shadow;if(V===void 0){ct("WebGLShadowMap:",ae,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ce=V.getFrameExtents();if(s.multiply(ce),r.copy(V.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/ce.x),s.x=r.x*ce.x,V.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/ce.y),s.y=r.y*ce.y,V.mapSize.y=r.y}let te=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=te,V.map===null||G===!0){if(V.map!==null){if(V.map.depthTexture!==null)V.map.depthTexture.dispose(),V.map.depthTexture=null;V.map.dispose()}if(this.type===ra){if(ae.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new vn(s.x,s.y,{format:hr,type:Rn,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),V.map.texture.name=ae.name+".shadowMap",V.map.depthTexture=new Cs(s.x,s.y,Ci),V.map.depthTexture.name=ae.name+".shadowMapDepth",V.map.depthTexture.format=cr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ti,V.map.depthTexture.magFilter=ti}else{if(ae.isPointLight)V.map=new Nc(s.x),V.map.depthTexture=new _c(s.x,Rs);else V.map=new vn(s.x,s.y),V.map.depthTexture=new Cs(s.x,s.y,Rs);if(V.map.depthTexture.name=ae.name+".shadowMap",V.map.depthTexture.format=cr,this.type===ao)V.map.depthTexture.compareFunction=te?ku:zu,V.map.depthTexture.minFilter=Yn,V.map.depthTexture.magFilter=Yn;else V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ti,V.map.depthTexture.magFilter=ti}V.camera.updateProjectionMatrix()}if(V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y))V.map.setSize(s.x,s.y);let ie=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();if(ae.isPointLight!==!0)V.updateMatrices(ae,w);let Ue=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let Le=0;Le<ie;Le++){let oe=V.getCamera(Le);if(ae.isPointLight){let{camera:me,matrix:He}=V,je=ae.distance||me.far;if(je!==me.far)me.far=je,me.updateProjectionMatrix();Lo.setFromMatrixPosition(ae.matrixWorld),me.position.copy(Lo),Sd.copy(me.position),Sd.add(bM[Le]),me.up.copy(wM[Le]),me.lookAt(Sd),me.updateMatrixWorld(),He.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Fm.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Fm,me.coordinateSystem,me.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Le),e.clear();else{if(Le===0)e.setRenderTarget(V.map),e.clear();let me=V.getViewport(Le);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),Y.viewport(a)}i=V.getFrustum(Le),T(g,w,oe,ae,Ue,this.type)}if(V.isPointLightShadow!==!0&&this.type===ra)R(V,w);V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(D,z,O)};function R(I,g){let w=t.update(S);if(h.defines.VSM_SAMPLES!==I.blurSamples)h.defines.VSM_SAMPLES=I.blurSamples,_.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new vn(s.x,s.y,{format:hr,type:Rn});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);h.uniforms.shadow_pass.value=I.map.depthTexture,h.uniforms.resolution.value.set(I.map.width,I.map.height),h.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(g,null,w,h,S,null),_.uniforms.shadow_pass.value=I.mapPass.texture,_.uniforms.resolution.value.set(I.map.width,I.map.height),_.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(g,null,w,_,S,null)}function E(I,g,w,D){let z=null,O=w.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)z=O;else if(z=w.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Y=z.uuid,G=g.uuid,k=c[Y];if(k===void 0)k={},c[Y]=k;let j=k[G];if(j===void 0)j=z.clone(),k[G]=j,g.addEventListener("dispose",C);z=j}if(z.visible=g.visible,z.wireframe=g.wireframe,D===ra)z.side=g.shadowSide!==null?g.shadowSide:g.side;else z.side=g.shadowSide!==null?g.shadowSide:f[g.side];if(z.alphaMap=g.alphaMap,z.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,z.map=g.map,z.clipShadows=g.clipShadows,z.clippingPlanes=g.clippingPlanes,z.clipIntersection=g.clipIntersection,z.displacementMap=g.displacementMap,z.displacementScale=g.displacementScale,z.displacementBias=g.displacementBias,z.wireframeLinewidth=g.wireframeLinewidth,z.linewidth=g.linewidth,w.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let Y=e.properties.get(z);Y.light=w}return z}function T(I,g,w,D,z,O){if(I.visible===!1)return;if(I.layers.test(z)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&O===ra)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld);let k=t.update(I),j=I.material;if(Array.isArray(j)){let ae=k.groups;for(let V=0,ce=ae.length;V<ce;V++){let te=ae[V],ie=j[te.materialIndex];if(ie&&ie.visible){let Ue=E(I,ie,D,O);I.onBeforeShadow(e,I,g,w,k,Ue,te),e.renderBufferDirect(w,null,k,Ue,I,te),I.onAfterShadow(e,I,g,w,k,Ue,te)}}}else if(j.visible){let ae=E(I,j,D,O);I.onBeforeShadow(e,I,g,w,k,ae,null),e.renderBufferDirect(w,null,k,ae,I,null),I.onAfterShadow(e,I,g,w,k,ae,null)}}}let G=I.children;for(let k=0,j=G.length;k<j;k++)T(G[k],g,w,D,z,O)}function C(I){I.target.removeEventListener("dispose",C);for(let w in c){let D=c[w],z=I.target.uuid;if(z in D)D[z].dispose(),delete D[z]}}}function AM(e,t){function n(){let L=!1,Z=new en,ne=null,be=new en(0,0,0,0);return{setMask:function(ye){if(ne!==ye&&!L)e.colorMask(ye,ye,ye,ye),ne=ye},setLocked:function(ye){L=ye},setClear:function(ye,Me,ke,Ae,yt){if(yt===!0)ye*=Ae,Me*=Ae,ke*=Ae;if(Z.set(ye,Me,ke,Ae),be.equals(Z)===!1)e.clearColor(ye,Me,ke,Ae),be.copy(Z)},reset:function(){L=!1,ne=null,be.set(-1,0,0,0)}}}function i(){let L=!1,Z=!1,ne=null,be=null,ye=null;return{setReversed:function(Me){if(Z!==Me){let ke=t.get("EXT_clip_control");if(Me)ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT);else ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);Z=Me;let Ae=ye;ye=null,this.setClear(Ae)}},getReversed:function(){return Z},setTest:function(Me){if(Me)he(e.DEPTH_TEST);else Rt(e.DEPTH_TEST)},setMask:function(Me){if(ne!==Me&&!L)e.depthMask(Me),ne=Me},setFunc:function(Me){if(Z)Me=im[Me];if(be!==Me){switch(Me){case Rp:e.depthFunc(e.NEVER);break;case Cp:e.depthFunc(e.ALWAYS);break;case Ip:e.depthFunc(e.LESS);break;case Qh:e.depthFunc(e.LEQUAL);break;case Pp:e.depthFunc(e.EQUAL);break;case Lp:e.depthFunc(e.GEQUAL);break;case Dp:e.depthFunc(e.GREATER);break;case Np:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}be=Me}},setLocked:function(Me){L=Me},setClear:function(Me){if(ye!==Me){if(ye=Me,Z)Me=1-Me;e.clearDepth(Me)}},reset:function(){L=!1,ne=null,be=null,ye=null,Z=!1}}}function s(){let L=!1,Z=null,ne=null,be=null,ye=null,Me=null,ke=null,Ae=null,yt=null;return{setTest:function($e){if(!L)if($e)he(e.STENCIL_TEST);else Rt(e.STENCIL_TEST)},setMask:function($e){if(Z!==$e&&!L)e.stencilMask($e),Z=$e},setFunc:function($e,De,Mt){if(ne!==$e||be!==De||ye!==Mt)e.stencilFunc($e,De,Mt),ne=$e,be=De,ye=Mt},setOp:function($e,De,Mt){if(Me!==$e||ke!==De||Ae!==Mt)e.stencilOp($e,De,Mt),Me=$e,ke=De,Ae=Mt},setLocked:function($e){L=$e},setClear:function($e){if(yt!==$e)e.clearStencil($e),yt=$e},reset:function(){L=!1,Z=null,ne=null,be=null,ye=null,Me=null,ke=null,Ae=null,yt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,d={},f={},h={},_=new WeakMap,x=[],S=null,p=!1,m=null,R=null,E=null,T=null,C=null,I=null,g=null,w=new nt(0,0,0),D=0,z=!1,O=null,Y=null,G=null,k=null,j=null,ae=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ce=0,te=e.getParameter(e.VERSION);if(te.indexOf("WebGL")!==-1)ce=parseFloat(/^WebGL (\d)/.exec(te)[1]),V=ce>=1;else if(te.indexOf("OpenGL ES")!==-1)ce=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),V=ce>=2;let ie=null,Ue={},Le=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),me=new en().fromArray(Le),He=new en().fromArray(oe);function je(L,Z,ne,be){let ye=new Uint8Array(4),Me=e.createTexture();e.bindTexture(L,Me),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ke=0;ke<ne;ke++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(Z,0,e.RGBA,1,1,be,0,e.RGBA,e.UNSIGNED_BYTE,ye);else e.texImage2D(Z+ke,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ye);return Me}let Se={};Se[e.TEXTURE_2D]=je(e.TEXTURE_2D,e.TEXTURE_2D,1),Se[e.TEXTURE_CUBE_MAP]=je(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[e.TEXTURE_2D_ARRAY]=je(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Se[e.TEXTURE_3D]=je(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(e.DEPTH_TEST),a.setFunc(Qh),Ve(!1),Xe(Jh),he(e.CULL_FACE),Ne(Ki);function he(L){if(d[L]!==!0)e.enable(L),d[L]=!0}function Rt(L){if(d[L]!==!1)e.disable(L),d[L]=!1}function et(L,Z){if(L===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===Z&&h[e.READ_FRAMEBUFFER]===Z)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Z),h[e.DRAW_FRAMEBUFFER]=Z,h[e.READ_FRAMEBUFFER]=Z,!0}if(h[L]===Z)return!1;return e.bindFramebuffer(L,Z),h[L]=Z,!0}function We(L){if(L===e.FRAMEBUFFER)L=e.DRAW_FRAMEBUFFER;return h[L]||null}function B(L,Z){let ne=x,be=!1;if(L){if(ne=_.get(Z),ne===void 0)ne=[],_.set(Z,ne);let ye=L.textures;if(ne.length!==ye.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,ke=ye.length;Me<ke;Me++)ne[Me]=e.COLOR_ATTACHMENT0+Me;ne.length=ye.length,be=!0}}else if(ne[0]!==e.BACK)ne[0]=e.BACK,be=!0;if(be)e.drawBuffers(ne)}function K(L){if(S!==L)return e.useProgram(L),S=L,!0;return!1}let ue={[oa]:e.FUNC_ADD,[cp]:e.FUNC_SUBTRACT,[hp]:e.FUNC_REVERSE_SUBTRACT};ue[up]=e.MIN,ue[dp]=e.MAX;let xe={[fp]:e.ZERO,[pp]:e.ONE,[mp]:e.SRC_COLOR,[_p]:e.SRC_ALPHA,[bp]:e.SRC_ALPHA_SATURATE,[Mp]:e.DST_COLOR,[vp]:e.DST_ALPHA,[gp]:e.ONE_MINUS_SRC_COLOR,[xp]:e.ONE_MINUS_SRC_ALPHA,[Sp]:e.ONE_MINUS_DST_COLOR,[yp]:e.ONE_MINUS_DST_ALPHA,[wp]:e.CONSTANT_COLOR,[Tp]:e.ONE_MINUS_CONSTANT_COLOR,[Ap]:e.CONSTANT_ALPHA,[Ep]:e.ONE_MINUS_CONSTANT_ALPHA};function Ne(L,Z,ne,be,ye,Me,ke,Ae,yt,$e){if(L===Ki){if(p===!0)Rt(e.BLEND),p=!1;return}if(p===!1)he(e.BLEND),p=!0;if(L!==lp){if(L!==m||$e!==z){if(R!==oa||C!==oa)e.blendEquation(e.FUNC_ADD),R=oa,C=oa;if($e)switch(L){case oo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wt:e.blendFunc(e.ONE,e.ONE);break;case $h:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Kh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",L);break}else switch(L){case oo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $h:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",L);break}E=null,T=null,I=null,g=null,w.set(0,0,0),D=0,m=L,z=$e}return}if(ye=ye||Z,Me=Me||ne,ke=ke||be,Z!==R||ye!==C)e.blendEquationSeparate(ue[Z],ue[ye]),R=Z,C=ye;if(ne!==E||be!==T||Me!==I||ke!==g)e.blendFuncSeparate(xe[ne],xe[be],xe[Me],xe[ke]),E=ne,T=be,I=Me,g=ke;if(Ae.equals(w)===!1||yt!==D)e.blendColor(Ae.r,Ae.g,Ae.b,yt),w.copy(Ae),D=yt;m=L,z=!1}function Ge(L,Z){L.side===Xn?Rt(e.CULL_FACE):he(e.CULL_FACE);let ne=L.side===Bn;if(Z)ne=!ne;Ve(ne),L.blending===oo&&L.transparent===!1?Ne(Ki):Ne(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let be=L.stencilWrite;if(o.setTest(be),be)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);mt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Rt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(L){if(O!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);O=L}}function Xe(L){if(L!==rp){if(he(e.CULL_FACE),L!==Y)if(L===Jh)e.cullFace(e.BACK);else if(L===ap)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Rt(e.CULL_FACE);Y=L}function vt(L){if(L!==G){if(V)e.lineWidth(L);G=L}}function mt(L,Z,ne){if(L){if(he(e.POLYGON_OFFSET_FILL),k!==Z||j!==ne){if(k=Z,j=ne,a.getReversed())Z=-Z,ne=-ne;e.polygonOffset(Z,ne)}}else Rt(e.POLYGON_OFFSET_FILL)}function Nt(L){if(L)he(e.SCISSOR_TEST);else Rt(e.SCISSOR_TEST)}function U(L){if(L===void 0)L=e.TEXTURE0+ae-1;if(ie!==L)e.activeTexture(L),ie=L}function Tt(L,Z,ne){if(ne===void 0)if(ie===null)ne=e.TEXTURE0+ae-1;else ne=ie;let be=Ue[ne];if(be===void 0)be={type:void 0,texture:void 0},Ue[ne]=be;if(be.type!==L||be.texture!==Z){if(ie!==ne)e.activeTexture(ne),ie=ne;e.bindTexture(L,Z||Se[L]),be.type=L,be.texture=Z}}function gt(){let L=Ue[ie];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function ln(){try{e.compressedTexImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function ft(){try{e.texSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function Be(){try{e.texSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function ht(){try{e.compressedTexSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function pn(){try{e.compressedTexSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function A(){try{e.texStorage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function y(){try{e.texStorage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function W(){try{e.texImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function de(){try{e.texImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function le(L){if(f[L]!==void 0)return f[L];else return e.getParameter(L)}function Te(L,Z){if(f[L]!==Z)e.pixelStorei(L,Z),f[L]=Z}function Re(L){if(me.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),me.copy(L)}function Q(L){if(He.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),He.copy(L)}function se(L,Z){let ne=c.get(Z);if(ne===void 0)ne=new WeakMap,c.set(Z,ne);let be=ne.get(L);if(be===void 0)be=e.getUniformBlockIndex(Z,L.name),e.uniformBlockBinding(Z,be,be),ne.set(L,be)}function Ee(L,Z,ne){let ye=c.get(Z).get(L);if(l[ye]!==ne)e.bindBufferBase(e.UNIFORM_BUFFER,ye,ne),l[ye]=ne}function it(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},ie=null,Ue={},h={},l={},_=new WeakMap,x=[],S=null,p=!1,m=null,R=null,E=null,T=null,C=null,I=null,g=null,w=new nt(0,0,0),D=0,z=!1,O=null,Y=null,G=null,k=null,j=null,me.set(0,0,e.canvas.width,e.canvas.height),He.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Rt,bindFramebuffer:et,getBoundFramebuffer:We,drawBuffers:B,useProgram:K,setBlending:Ne,setMaterial:Ge,setFlipSided:Ve,setCullFace:Xe,setLineWidth:vt,setPolygonOffset:mt,setScissorTest:Nt,activeTexture:U,bindTexture:Tt,unbindTexture:gt,compressedTexImage2D:ln,compressedTexImage3D:ve,texImage2D:W,texImage3D:de,pixelStorei:Te,getParameter:le,updateUBOMapping:se,uniformBlockBinding:Ee,texStorage2D:A,texStorage3D:y,texSubImage2D:ft,texSubImage3D:Be,compressedTexSubImage2D:ht,compressedTexSubImage3D:pn,scissor:Re,viewport:Q,reset:it}}function EM(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,d=new WeakMap,f=new Set,h,_=new WeakMap,x=new Set,S=new FinalizationRegistry((A)=>x.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function m(A,y){return p?new OffscreenCanvas(A,y):no("canvas")}function R(A,y,W){let de=1,le=pn(A);if(le.width>W||le.height>W)de=W/Math.max(le.width,le.height);if(de<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Te=Math.floor(de*le.width),Re=Math.floor(de*le.height);if(h===void 0)h=m(Te,Re);let Q=y?m(Te,Re):h;return Q.width=Te,Q.height=Re,Q.getContext("2d").drawImage(A,0,0,Te,Re),ct("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Te+"x"+Re+")."),Q}else{if("data"in A)ct("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+").");return A}return A}function E(A){if(A.type===Ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function T(A){e.generateMipmap(A)}function C(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function I(A,y,W,de,le,Te=!1){if(A!==null){if(e[A]!==void 0)return e[A];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Re;if(de){if(Re=t.get("EXT_texture_norm16"),!Re)ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q=y;if(y===e.RED){if(W===e.FLOAT)Q=e.R32F;if(W===e.HALF_FLOAT)Q=e.R16F;if(W===e.UNSIGNED_BYTE)Q=e.R8;if(W===e.UNSIGNED_SHORT&&Re)Q=Re.R16_EXT;if(W===e.SHORT&&Re)Q=Re.R16_SNORM_EXT}if(y===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.R8UI;if(W===e.UNSIGNED_SHORT)Q=e.R16UI;if(W===e.UNSIGNED_INT)Q=e.R32UI;if(W===e.BYTE)Q=e.R8I;if(W===e.SHORT)Q=e.R16I;if(W===e.INT)Q=e.R32I}if(y===e.RG){if(W===e.FLOAT)Q=e.RG32F;if(W===e.HALF_FLOAT)Q=e.RG16F;if(W===e.UNSIGNED_BYTE)Q=e.RG8;if(W===e.UNSIGNED_SHORT&&Re)Q=Re.RG16_EXT;if(W===e.SHORT&&Re)Q=Re.RG16_SNORM_EXT}if(y===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RG8UI;if(W===e.UNSIGNED_SHORT)Q=e.RG16UI;if(W===e.UNSIGNED_INT)Q=e.RG32UI;if(W===e.BYTE)Q=e.RG8I;if(W===e.SHORT)Q=e.RG16I;if(W===e.INT)Q=e.RG32I}if(y===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RGB8UI;if(W===e.UNSIGNED_SHORT)Q=e.RGB16UI;if(W===e.UNSIGNED_INT)Q=e.RGB32UI;if(W===e.BYTE)Q=e.RGB8I;if(W===e.SHORT)Q=e.RGB16I;if(W===e.INT)Q=e.RGB32I}if(y===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)Q=e.RGBA16UI;if(W===e.UNSIGNED_INT)Q=e.RGBA32UI;if(W===e.BYTE)Q=e.RGBA8I;if(W===e.SHORT)Q=e.RGBA16I;if(W===e.INT)Q=e.RGBA32I}if(y===e.RGB){if(W===e.UNSIGNED_SHORT&&Re)Q=Re.RGB16_EXT;if(W===e.SHORT&&Re)Q=Re.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)Q=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)Q=e.R11F_G11F_B10F}if(y===e.RGBA){let se=Te?Bu:It.getTransfer(le);if(W===e.FLOAT)Q=e.RGBA32F;if(W===e.HALF_FLOAT)Q=e.RGBA16F;if(W===e.UNSIGNED_BYTE)Q=se===Jt?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&Re)Q=Re.RGBA16_EXT;if(W===e.SHORT&&Re)Q=Re.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)Q=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)Q=e.RGB5_A1}if(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)t.get("EXT_color_buffer_float");return Q}function g(A,y){let W;if(A){if(y===null||y===Rs||y===lr)W=e.DEPTH24_STENCIL8;else if(y===Ci)W=e.DEPTH32F_STENCIL8;else if(y===_o)W=e.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===Rs||y===lr)W=e.DEPTH_COMPONENT24;else if(y===Ci)W=e.DEPTH_COMPONENT32F;else if(y===_o)W=e.DEPTH_COMPONENT16;return W}function w(A,y){if(E(A)===!0||A.isFramebufferTexture&&A.minFilter!==ti&&A.minFilter!==Yn)return Math.log2(Math.max(y.width,y.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return y.mipmaps.length;else return 1}function D(A){let y=new WeakRef(A);i.get(A).__ref=y,x.add(y),S.register(A,y,y)}function z(A){let y=i.get(A).__ref;if(y===void 0)return;x.delete(y),S.unregister(y)}function O(A){G(A.target)}function Y(A){k(A.target)}function G(A){if(A.removeEventListener("dispose",O),z(A),ae(A),A.isVideoTexture)d.delete(A);if(A.isHTMLTexture)f.delete(A)}function k(A){A.removeEventListener("dispose",Y),z(A),ce(A)}function j(){for(let A of x){let y=A.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)k(y);else G(y)}x.clear(),f.clear()}function ae(A){let y=i.get(A);if(y.__webglInit===void 0)return;let W=A.source,de=_.get(W);if(de){let le=de[y.__cacheKey];if(le.usedTimes--,le.usedTimes===0)V(A);if(Object.keys(de).length===0)_.delete(W)}i.remove(A)}function V(A){let y=i.get(A);e.deleteTexture(y.__webglTexture);let W=A.source,de=_.get(W);delete de[y.__cacheKey],a.memory.textures--}function ce(A){let y=i.get(A);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A)G(W);if(A.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(y.__webglFramebuffer[le]))for(let Te=0;Te<y.__webglFramebuffer[le].length;Te++)e.deleteFramebuffer(y.__webglFramebuffer[le][Te]);else e.deleteFramebuffer(y.__webglFramebuffer[le]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[le])}else{if(Array.isArray(y.__webglFramebuffer))for(let le=0;le<y.__webglFramebuffer.length;le++)e.deleteFramebuffer(y.__webglFramebuffer[le]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let le=0;le<y.__webglColorRenderbuffer.length;le++)if(y.__webglColorRenderbuffer[le])e.deleteRenderbuffer(y.__webglColorRenderbuffer[le])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let de=A.textures;for(let le=0,Te=de.length;le<Te;le++){let Re=i.get(de[le]);if(Re.__webglTexture)e.deleteTexture(Re.__webglTexture),a.memory.textures--;i.remove(de[le])}i.remove(A)}let te=0;function ie(){te=0}function Ue(){return te}function Le(A){te=A}function oe(){let A=te;if(A>=s.maxTextures)ct("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return te+=1,A}function me(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function He(A,y){let W=i.get(A);if(A.isVideoTexture)Be(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let de=A.image;if(de===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(W,A,y);return}}else if(A.isExternalTexture)W.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+y)}function je(A,y){let W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Ne(W,A,y);return}else if(A.isExternalTexture)W.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+y)}function Se(A,y){let W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Ne(W,A,y);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+y)}function he(A,y){let W=i.get(A);if(A.version>0&&W.__version!==A.version){Ge(W,A,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+y)}let Rt={[Bp]:e.REPEAT,[ec]:e.CLAMP_TO_EDGE,[zp]:e.MIRRORED_REPEAT},et={[ti]:e.NEAREST,[tc]:e.NEAREST_MIPMAP_NEAREST,[jh]:e.NEAREST_MIPMAP_LINEAR,[Yn]:e.LINEAR,[kp]:e.LINEAR_MIPMAP_NEAREST,[la]:e.LINEAR_MIPMAP_LINEAR},We={[Jp]:e.NEVER,[Gu]:e.ALWAYS,[$p]:e.LESS,[zu]:e.LEQUAL,[Kp]:e.EQUAL,[ku]:e.GEQUAL,[Qp]:e.GREATER,[jp]:e.NOTEQUAL};function B(A,y){let{magFilter:W,minFilter:de}=y;if(y.type===Ci&&y.format!==cr&&y.format!==ji&&t.has("OES_texture_float_linear")===!1){if(W!==ti||de!==ti&&de!==tc)si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=ti,de=de!==ti&&de!==Yn&&y.mipmaps.length>0?tc:ti}if(e.texParameteri(A,e.TEXTURE_WRAP_S,Rt[y.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,Rt[y.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,Rt[y.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,et[W]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,et[de]),y.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,We[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ti)return;if(y.minFilter!==jh&&y.minFilter!==la)return;if(y.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let le=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function K(A,y){let W=!1;if(A.__webglInit===void 0)A.__webglInit=!0,y.addEventListener("dispose",O),D(y);let de=y.source,le=_.get(de);if(le===void 0)le={},_.set(de,le);let Te=me(y);if(Te!==A.__cacheKey){if(le[Te]===void 0)le[Te]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0;le[Te].usedTimes++;let Re=le[A.__cacheKey];if(Re!==void 0){if(le[A.__cacheKey].usedTimes--,Re.usedTimes===0)V(y)}A.__cacheKey=Te,A.__webglTexture=le[Te].texture}return W}function ue(A,y,W){return Math.floor(Math.floor(A/W)/y)}function xe(A,y,W,de){let Te=A.updateRanges;if(Te.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,W,de,y.data);else{Te.sort((it,L)=>it.start-L.start);let Re=0;for(let it=1;it<Te.length;it++){let L=Te[Re],Z=Te[it],ne=L.start+L.count,be=ue(Z.start,y.width,4),ye=ue(L.start,y.width,4);if(Z.start<=ne+1&&be===ye&&ue(Z.start+Z.count-1,y.width,4)===be)L.count=Math.max(L.count,Z.start+Z.count-L.start);else++Re,Te[Re]=Z}Te.length=Re+1;let Q=n.getParameter(e.UNPACK_ROW_LENGTH),se=n.getParameter(e.UNPACK_SKIP_PIXELS),Ee=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let it=0,L=Te.length;it<L;it++){let Z=Te[it],ne=Math.floor(Z.start/4),be=Math.ceil(Z.count/4),ye=ne%y.width,Me=Math.floor(ne/y.width),ke=be,Ae=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(e.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(e.TEXTURE_2D,0,ye,Me,ke,1,W,de,y.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,se),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ee)}}function Ne(A,y,W){let de=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)de=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)de=e.TEXTURE_3D;let le=K(A,y),Te=y.source;n.bindTexture(de,A.__webglTexture,e.TEXTURE0+W);let Re=i.get(Te);if(Te.version!==Re.__version||le===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Ae=It.getPrimaries(It.workingColorSpace),yt=y.colorSpace===ur?null:It.getPrimaries(y.colorSpace),$e=y.colorSpace===ur||Ae===yt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let se=R(y.image,!1,s.maxTextureSize);se=ht(y,se);let Ee=r.convert(y.format,y.colorSpace),it=r.convert(y.type),L=I(y.internalFormat,Ee,it,y.normalized,y.colorSpace,y.isVideoTexture);B(de,y);let Z,ne=y.mipmaps,be=y.isVideoTexture!==!0,ye=Re.__version===void 0||le===!0,Me=Te.dataReady,ke=w(y,se);if(y.isDepthTexture){if(L=g(y.format===ji,y.type),ye)if(be)n.texStorage2D(e.TEXTURE_2D,1,L,se.width,se.height);else n.texImage2D(e.TEXTURE_2D,0,L,se.width,se.height,0,Ee,it,null)}else if(y.isDataTexture)if(ne.length>0){if(be&&ye)n.texStorage2D(e.TEXTURE_2D,ke,L,ne[0].width,ne[0].height);for(let Ae=0,yt=ne.length;Ae<yt;Ae++)if(Z=ne[Ae],be){if(Me)n.texSubImage2D(e.TEXTURE_2D,Ae,0,0,Z.width,Z.height,Ee,it,Z.data)}else n.texImage2D(e.TEXTURE_2D,Ae,L,Z.width,Z.height,0,Ee,it,Z.data);y.generateMipmaps=!1}else if(be){if(ye)n.texStorage2D(e.TEXTURE_2D,ke,L,se.width,se.height);if(Me)xe(y,se,Ee,it)}else n.texImage2D(e.TEXTURE_2D,0,L,se.width,se.height,0,Ee,it,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(be&&ye)n.texStorage3D(e.TEXTURE_2D_ARRAY,ke,L,ne[0].width,ne[0].height,se.depth);for(let Ae=0,yt=ne.length;Ae<yt;Ae++)if(Z=ne[Ae],y.format!==Qi)if(Ee!==null)if(be){if(Me)if(y.layerUpdates.size>0){let $e=yd(Z.width,Z.height,y.format,y.type);for(let De of y.layerUpdates){let Mt=Z.data.subarray(De*$e/Z.data.BYTES_PER_ELEMENT,(De+1)*$e/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ae,0,0,De,Z.width,Z.height,1,Ee,Mt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ae,0,0,0,Z.width,Z.height,se.depth,Ee,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Ae,L,Z.width,Z.height,se.depth,0,Z.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(be){if(Me)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Ae,0,0,0,Z.width,Z.height,se.depth,Ee,it,Z.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Ae,L,Z.width,Z.height,se.depth,0,Ee,it,Z.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(be&&ye)n.texStorage2D(e.TEXTURE_2D,ke,L,ne[0].width,ne[0].height);for(let Ae=0,yt=ne.length;Ae<yt;Ae++)if(Z=ne[Ae],y.format!==Qi)if(Ee!==null)if(be){if(Me)n.compressedTexSubImage2D(e.TEXTURE_2D,Ae,0,0,Z.width,Z.height,Ee,Z.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Ae,L,Z.width,Z.height,0,Z.data);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(be){if(Me)n.texSubImage2D(e.TEXTURE_2D,Ae,0,0,Z.width,Z.height,Ee,it,Z.data)}else n.texImage2D(e.TEXTURE_2D,Ae,L,Z.width,Z.height,0,Ee,it,Z.data)}else if(y.isDataArrayTexture)if(be){if(ye)n.texStorage3D(e.TEXTURE_2D_ARRAY,ke,L,se.width,se.height,se.depth);if(Me)if(y.layerUpdates.size>0){let Ae=yd(se.width,se.height,y.format,y.type);for(let yt of y.layerUpdates){let $e=se.data.subarray(yt*Ae/se.data.BYTES_PER_ELEMENT,(yt+1)*Ae/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,yt,se.width,se.height,1,Ee,it,$e)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ee,it,se.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,L,se.width,se.height,se.depth,0,Ee,it,se.data);else if(y.isData3DTexture)if(be){if(ye)n.texStorage3D(e.TEXTURE_3D,ke,L,se.width,se.height,se.depth);if(Me)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ee,it,se.data)}else n.texImage3D(e.TEXTURE_3D,0,L,se.width,se.height,se.depth,0,Ee,it,se.data);else if(y.isFramebufferTexture){if(ye)if(be)n.texStorage2D(e.TEXTURE_2D,ke,L,se.width,se.height);else{let Ae=se.width,yt=se.height;for(let $e=0;$e<ke;$e++)n.texImage2D(e.TEXTURE_2D,$e,L,Ae,yt,0,Ee,it,null),Ae>>=1,yt>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Ae=e.canvas;if(Ae.getAttribute("content")!=="drawable")Ae.setAttribute("content","drawable");if(!se.hasAttribute("drawable"))se.setAttribute("drawable","");if(se.parentNode!==Ae){Ae.appendChild(se),f.add(y),Ae.onpaint=(Mt)=>{let hn=Mt.changedElements;for(let sn of f)if(hn.includes(sn.image))sn.needsUpdate=!0},Ae.requestPaint();return}let yt;try{yt=Ae.getElementImageDefaultSize(se)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;Ae.requestPaint();return}let $e=Math.ceil(yt.width),De=Math.ceil(yt.height);if($e===0||De===0)return;if(ye||A.__width!==$e||A.__height!==De)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,$e,De,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=$e,A.__height=De;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,se,{width:$e,height:De}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(be&&ye){let Ae=pn(ne[0]);n.texStorage2D(e.TEXTURE_2D,ke,L,Ae.width,Ae.height)}for(let Ae=0,yt=ne.length;Ae<yt;Ae++)if(Z=ne[Ae],be){if(Me)n.texSubImage2D(e.TEXTURE_2D,Ae,0,0,Ee,it,Z)}else n.texImage2D(e.TEXTURE_2D,Ae,L,Ee,it,Z);y.generateMipmaps=!1}else if(be){if(ye){let Ae=pn(se);n.texStorage2D(e.TEXTURE_2D,ke,L,Ae.width,Ae.height)}if(Me)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ee,it,se)}else n.texImage2D(e.TEXTURE_2D,0,L,Ee,it,se);if(E(y)&&y.mipmapsAutoUpdate===!0)T(de);if(Re.__version=Te.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function Ge(A,y,W){if(y.image.length!==6)return;let de=K(A,y),le=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+W);let Te=i.get(le);if(le.version!==Te.__version||de===!0){n.activeTexture(e.TEXTURE0+W);let Re=It.getPrimaries(It.workingColorSpace),Q=y.colorSpace===ur?null:It.getPrimaries(y.colorSpace),se=y.colorSpace===ur||Re===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ee=y.isCompressedTexture||y.image[0].isCompressedTexture,it=y.image[0]&&y.image[0].isDataTexture,L=[];for(let De=0;De<6;De++){if(!Ee&&!it)L[De]=R(y.image[De],!0,s.maxCubemapSize);else L[De]=it?y.image[De].image:y.image[De];L[De]=ht(y,L[De])}let Z=L[0],ne=r.convert(y.format,y.colorSpace),be=r.convert(y.type),ye=I(y.internalFormat,ne,be,y.normalized,y.colorSpace),Me=y.isVideoTexture!==!0,ke=Te.__version===void 0||de===!0,Ae=le.dataReady,yt=w(y,Z);B(e.TEXTURE_CUBE_MAP,y);let $e;if(y.isDepthTexture){if(ye=g(y.format===ji,y.type),ke)if(Me)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ye,Z.width,Z.height);else for(let De=0;De<6;De++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,Z.width,Z.height,0,ne,be,null)}else if(Ee){if(Me&&ke)n.texStorage2D(e.TEXTURE_CUBE_MAP,yt,ye,Z.width,Z.height);for(let De=0;De<6;De++){$e=L[De].mipmaps;for(let Mt=0;Mt<$e.length;Mt++){let hn=$e[Mt];if(y.format!==Qi)if(ne!==null)if(Me){if(Ae)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,0,0,hn.width,hn.height,ne,hn.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,ye,hn.width,hn.height,0,hn.data);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Me){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,0,0,hn.width,hn.height,ne,be,hn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,ye,hn.width,hn.height,0,ne,be,hn.data)}}}else{if($e=y.mipmaps,Me&&ke){if($e.length>0)yt++;let De=pn(L[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,yt,ye,De.width,De.height)}for(let De=0;De<6;De++)if(it){if(Me){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,L[De].width,L[De].height,ne,be,L[De].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,L[De].width,L[De].height,0,ne,be,L[De].data);for(let Mt=0;Mt<$e.length;Mt++){let sn=$e[Mt].image[De].image;if(Me){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,0,0,sn.width,sn.height,ne,be,sn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,ye,sn.width,sn.height,0,ne,be,sn.data)}}else{if(Me){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ne,be,L[De])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,ne,be,L[De]);for(let Mt=0;Mt<$e.length;Mt++){let hn=$e[Mt];if(Me){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,0,0,ne,be,hn.image[De])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,ye,ne,be,hn.image[De])}}}if(E(y)&&y.mipmapsAutoUpdate===!0)T(e.TEXTURE_CUBE_MAP);if(Te.__version=le.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function Ve(A,y,W,de,le,Te){let Re=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),se=I(W.internalFormat,Re,Q,W.normalized,W.colorSpace),Ee=i.get(y),it=i.get(W);if(it.__renderTarget=y,!Ee.__hasExternalTextures){let L=Math.max(1,y.width>>Te),Z=Math.max(1,y.height>>Te);if(le===e.TEXTURE_3D||le===e.TEXTURE_2D_ARRAY)n.texImage3D(le,Te,se,L,Z,y.depth,0,Re,Q,null);else n.texImage2D(le,Te,se,L,Z,0,Re,Q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),ft(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,le,it.__webglTexture,0,ve(y));else if(le===e.TEXTURE_2D||le>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,de,le,it.__webglTexture,Te);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xe(A,y,W){if(e.bindRenderbuffer(e.RENDERBUFFER,A),y.depthBuffer){let de=y.depthTexture,le=de&&de.isDepthTexture?de.type:null,Te=g(y.stencilBuffer,le),Re=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ft(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(y),Te,y.width,y.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(y),Te,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,Te,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Re,e.RENDERBUFFER,A)}else{let de=y.textures;for(let le=0;le<de.length;le++){let Te=de[le],Re=r.convert(Te.format,Te.colorSpace),Q=r.convert(Te.type),se=I(Te.internalFormat,Re,Q,Te.normalized,Te.colorSpace);if(ft(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(y),se,y.width,y.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(y),se,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,se,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function vt(A,y,W){let de=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(y.depthTexture);le.__renderTarget=y;let Te=de?y.depthTexture.image[0]:y.depthTexture.image;if(!le.__webglTexture||Te.width!==y.width||Te.height!==y.height)Te.width=y.width,Te.height=y.height,y.depthTexture.needsUpdate=!0;if(de)he(y.depthTexture,0);else He(y.depthTexture,0);let Re=le.__webglTexture,Q=ve(y),se=de?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Ee=y.depthTexture.format===ji?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===cr)if(ft(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,se,Re,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,Ee,se,Re,0);else if(y.depthTexture.format===ji)if(ft(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,se,Re,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,Ee,se,Re,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(A){let y=i.get(A),W=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let de=A.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(de){let le=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),y.__depthDisposeCallback=le}y.__boundDepthTexture=de}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let de=0;de<6;de++)vt(y.__webglFramebuffer[de],A,de);else if(A.texture.mipmaps.length>0)vt(y.__webglFramebuffer[0],A,0);else vt(y.__webglFramebuffer,A,0);else if(W){y.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[de]),y.__webglDepthbuffer[de]===void 0)y.__webglDepthbuffer[de]=e.createRenderbuffer(),Xe(y.__webglDepthbuffer[de],A,!1);else{let le=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=y.__webglDepthbuffer[de];e.bindRenderbuffer(e.RENDERBUFFER,Te),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,Te)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Xe(y.__webglDepthbuffer,A,!1);else{let le=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Te),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,Te)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Nt(A,y,W){let de=i.get(A);if(y!==void 0)Ve(de.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)mt(A)}function U(A){let y=A.texture,W=i.get(A),de=i.get(y);A.addEventListener("dispose",Y),D(A);let le=A.textures,Te=A.isWebGLCubeRenderTarget===!0,Re=le.length>1;if(!Re){if(de.__webglTexture===void 0)de.__webglTexture=e.createTexture();de.__version=y.version,a.memory.textures++}if(Te){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let se=0;se<y.mipmaps.length;se++)W.__webglFramebuffer[Q][se]=e.createFramebuffer()}else W.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)W.__webglFramebuffer[Q]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(Re)for(let Q=0,se=le.length;Q<se;Q++){let Ee=i.get(le[Q]);if(Ee.__webglTexture===void 0)Ee.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&ft(A)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<le.length;Q++){let se=le[Q];W.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let Ee=r.convert(se.format,se.colorSpace),it=r.convert(se.type),L=I(se.internalFormat,Ee,it,se.normalized,se.colorSpace,A.isXRRenderTarget===!0),Z=ve(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,L,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),Xe(W.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Te){n.bindTexture(e.TEXTURE_CUBE_MAP,de.__webglTexture),B(e.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)Ve(W.__webglFramebuffer[Q][se],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,se);else Ve(W.__webglFramebuffer[Q],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);if(E(y))T(e.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(Re){for(let Q=0,se=le.length;Q<se;Q++){let Ee=le[Q],it=i.get(Ee),L=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)L=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(L,it.__webglTexture),B(L,Ee),Ve(W.__webglFramebuffer,A,Ee,e.COLOR_ATTACHMENT0+Q,L,0),E(Ee))T(L)}n.unbindTexture()}else{let Q=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Q=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,de.__webglTexture),B(Q,y),y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)Ve(W.__webglFramebuffer[se],A,y,e.COLOR_ATTACHMENT0,Q,se);else Ve(W.__webglFramebuffer,A,y,e.COLOR_ATTACHMENT0,Q,0);if(E(y))T(Q);else if(y.mipmaps.length>0)e.texParameteri(Q,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)mt(A)}function Tt(A){let y=A.textures;for(let W=0,de=y.length;W<de;W++){let le=y[W];if(E(le)&&le.mipmapsAutoUpdate===!0){let Te=C(A),Re=i.get(le).__webglTexture;n.bindTexture(Te,Re),T(Te),n.unbindTexture()}}}let gt=[];function ln(A){if(A.samples>0){if(ft(A)===!1){let{textures:y,width:W,height:de}=A,le=e.COLOR_BUFFER_BIT,Te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Re=i.get(A),Q=y.length>1;if(Q)for(let Ee=0;Ee<y.length;Ee++)n.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<y.length;Ee++){if(A.resolveDepthBuffer){if(A.depthBuffer)le|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)le|=e.STENCIL_BUFFER_BIT}if(Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let it=i.get(y[Ee]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,it,0)}if(e.blitFramebuffer(0,0,W,de,0,0,W,de,le,e.NEAREST),l===!0){if(gt.length=0,gt.push(e.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)gt.push(Te);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,gt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let Ee=0;Ee<y.length;Ee++){n.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let it=i.get(y[Ee]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,it,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function ve(A){return Math.min(s.maxSamples,A.samples)}function ft(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Be(A){let y=a.render.frame;if(d.get(A)!==y)d.set(A,y),A.update()}function ht(A,y){let{colorSpace:W,format:de,type:le}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return y;if(W!==Ou&&W!==ur)if(It.getTransfer(W)===Jt){if(de!==Qi||le!==_i)ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else lt("WebGLTextures: Unsupported texture color space:",W);return y}function pn(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=oe,this.resetTextureUnits=ie,this.getTextureUnits=Ue,this.setTextureUnits=Le,this.setTexture2D=He,this.setTexture2DArray=je,this.setTexture3D=Se,this.setTextureCube=he,this.rebindTextures=Nt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=ft,this.dispose=j}function RM(e,t){function n(i,s=ur){let r,a=It.getTransfer(s);if(i===_i)return e.UNSIGNED_BYTE;if(i===tu)return e.UNSIGNED_SHORT_4_4_4_4;if(i===nu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Wp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Vp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gp)return e.BYTE;if(i===Hp)return e.SHORT;if(i===_o)return e.UNSIGNED_SHORT;if(i===eu)return e.INT;if(i===Rs)return e.UNSIGNED_INT;if(i===Ci)return e.FLOAT;if(i===Rn)return e.HALF_FLOAT;if(i===Xp)return e.ALPHA;if(i===qp)return e.RGB;if(i===Qi)return e.RGBA;if(i===cr)return e.DEPTH_COMPONENT;if(i===ji)return e.DEPTH_STENCIL;if(i===Yp)return e.RED;if(i===iu)return e.RED_INTEGER;if(i===hr)return e.RG;if(i===su)return e.RG_INTEGER;if(i===ru)return e.RGBA_INTEGER;if(i===nc||i===ic||i===sc||i===rc)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===ou||i===lu||i===cu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ou)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hu||i===uu||i===du||i===fu||i===pu||i===ac||i===mu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hu||i===uu)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===du)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fu)return r.COMPRESSED_R11_EAC;if(i===pu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ac)return r.COMPRESSED_RG11_EAC;if(i===mu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gu||i===_u||i===xu||i===vu||i===yu||i===Mu||i===Su||i===bu||i===wu||i===Tu||i===Au||i===Eu||i===Ru||i===Cu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_u)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Su)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Au)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ru)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cu)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Iu||i===Pu||i===Lu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Iu)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Du||i===Nu||i===oc||i===Uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Du)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===lr)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var CM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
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

}`;class jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xc(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:CM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new $t(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eg extends es{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,d=null,f=null,h=null,_=null,x=typeof XRWebGLBinding<"u",S=new jm,p={},m=t.getContextAttributes(),R=null,E=null,T=[],C=[],I=new fe,g=null,w=null,D=new Vn;D.viewport=new en;let z=new Vn;z.viewport=new en;let O=[D,z],Y=new _d,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let me=T[oe];if(me===void 0)me=new Mo,T[oe]=me;return me.getTargetRaySpace()},this.getControllerGrip=function(oe){let me=T[oe];if(me===void 0)me=new Mo,T[oe]=me;return me.getGripSpace()},this.getHand=function(oe){let me=T[oe];if(me===void 0)me=new Mo,T[oe]=me;return me.getHandSpace()};function j(oe){let me=C.indexOf(oe.inputSource);if(me===-1)return;let He=T[me];if(He!==void 0)He.update(oe.inputSource,oe.frame,l||r),He.dispatchEvent({type:oe.type,data:oe.inputSource})}function ae(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",ae),i.removeEventListener("inputsourceschange",V);for(let oe=0;oe<T.length;oe++){let me=C[oe];if(me===null)continue;C[oe]=null,T[oe].disconnect(me)}G=null,k=null,S.reset();for(let oe in p)delete p[oe];if(e.setRenderTarget(R),h=null,f=null,d=null,i=null,E=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(I.width,I.height,!1),w!==null){let oe=w.camera;oe.fov=w.fov,oe.zoom=w.zoom,oe.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){if(s=oe,n.isPresenting===!0)ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){if(a=oe,n.isPresenting===!0)ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){if(d===null&&x)d=new XRWebGLBinding(i,t);return d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(oe){if(i=oe,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",ae),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(I),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let He={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,He),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new vn(h.framebufferWidth,h.framebufferHeight,{format:Qi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let He=null,je=null,Se=null;if(m.depth)Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=m.stencil?ji:cr,je=m.stencil?lr:Rs;let he={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(he),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new vn(f.textureWidth,f.textureHeight,{format:Qi,type:_i,depthTexture:new Cs(f.textureWidth,f.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function V(oe){for(let me=0;me<oe.removed.length;me++){let He=oe.removed[me],je=C.indexOf(He);if(je>=0)C[je]=null,T[je].disconnect(He)}for(let me=0;me<oe.added.length;me++){let He=oe.added[me],je=C.indexOf(He);if(je===-1){for(let he=0;he<T.length;he++)if(he>=C.length){C.push(He),je=he;break}else if(C[he]===null){C[he]=He,je=he;break}if(je===-1)break}let Se=T[je];if(Se)Se.connect(He)}}function ce(oe,me){if(me===null)oe.matrixWorld.copy(oe.matrix);else oe.matrixWorld.multiplyMatrices(me.matrixWorld,oe.matrix);oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(i===null)return;let{near:me,far:He}=oe;if(S.texture!==null){if(S.depthNear>0)me=S.depthNear;if(S.depthFar>0)He=S.depthFar}if(Y.near=z.near=D.near=me,Y.far=z.far=D.far=He,G!==Y.near||k!==Y.far)i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),G=Y.near,k=Y.far;Y.layers.mask=oe.layers.mask|6,D.layers.mask=Y.layers.mask&-5,z.layers.mask=Y.layers.mask&-3;let je=oe.parent,Se=Y.cameras;ce(Y,je);for(let he=0;he<Se.length;he++)ce(Se[he],je);if(Y.projectionMatrix.copy(D.projectionMatrix),Y.projectionMatrixInverse.copy(D.projectionMatrixInverse),w===null&&oe.isPerspectiveCamera)w={camera:oe,fov:oe.fov,zoom:oe.zoom};te(oe,Y,je)};function te(oe,me,He){if(He===null)oe.matrix.copy(me.matrixWorld);else oe.matrix.copy(He.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(me.matrixWorld);if(oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(me.projectionMatrix),oe.projectionMatrixInverse.copy(me.projectionMatrixInverse),oe.isPerspectiveCamera)oe.fov=Jl*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1}this.getCamera=function(){return Y},this.getFoveation=function(){if(f===null&&h===null)return;return o},this.setFoveation=function(oe){if(o=oe,f!==null)f.fixedFoveation=oe;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=oe},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(Y)},this.getCameraTexture=function(oe){return p[oe]};let ie=null;function Ue(oe,me){if(c=me.getViewerPose(l||r),_=me,c!==null){let He=c.views;if(h!==null)e.setRenderTargetFramebuffer(E,h.framebuffer),e.setRenderTarget(E);let je=!1;if(He.length!==Y.cameras.length)Y.cameras.length=0,je=!0;for(let et=0;et<He.length;et++){let We=He[et],B=null;if(h!==null)B=h.getViewport(We);else{let ue=d.getViewSubImage(f,We);if(B=ue.viewport,et===0)e.setRenderTargetTextures(E,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(E)}let K=O[et];if(K===void 0)K=new Vn,K.layers.enable(et),K.viewport=new en,O[et]=K;if(K.matrix.fromArray(We.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(We.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(B.x,B.y,B.width,B.height),et===0)Y.matrix.copy(K.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale);if(je===!0)Y.cameras.push(K)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let et=d.getDepthInformation(He[0]);if(et&&et.isValid&&et.texture)S.init(et,i.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let et=0;et<He.length;et++){let We=He[et].camera;if(We){let B=p[We];if(!B)B=new xc,p[We]=B;let K=d.getCameraImage(We);B.sourceTexture=K}}}}for(let He=0;He<T.length;He++){let je=C[He],Se=T[He];if(je!==null&&Se!==void 0)Se.update(je,me,l||r)}if(ie)ie(oe,me);if(me.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:me});_=null}let Le=new Om;Le.setAnimationLoop(Ue),this.setAnimationLoop=function(oe){ie=oe},this.dispose=function(){}}}var PM=new Ft,tg=new xt;tg.set(-1,0,0,0,1,0,0,0,1);function LM(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,sd(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,R,E,T){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),f(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),d(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),h(p,m),m.isMeshPhysicalMaterial)_(p,m,T)}else if(m.isMeshMatcapMaterial)r(p,m),x(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),S(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(a(p,m),m.isLineDashedMaterial)o(p,m)}else if(m.isPointsMaterial)l(p,m,R,E);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Bn)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Bn)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let R=t.get(m),{envMap:E,envMapRotation:T}=R;if(E){if(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(PM.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(tg);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function a(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,R,E){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*R,p.scale.value=E*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function f(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function h(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function _(p,m,R){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bn)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,m){if(m.matcap)p.matcap.value=m.matcap}function S(p,m){let R=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DM(e,t,n,i){let s={},r={};function a(R,E){let T=E.program;i.uniformBlockBinding(R,T,s[R.id])}function o(R,E){let T=s[R.id];if(T===void 0)x(R),T=l(R),s[R.id]=T,R.addEventListener("dispose",p);let C=E.program;i.updateUBOMapping(R,C);let I=t.render.frame;if(r[R.id]!==I)c(R),r[R.id]=I}function l(R){let E=e.createBuffer(),{__size:T,usage:C}=R;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,T,C),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(R){let E=s[R.id],{uniforms:T,__cache:C}=R;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let I=0,g=T.length;I<g;I++){let w=T[I];if(Array.isArray(w))for(let D=0,z=w.length;D<z;D++)d(w[D],I,D,C);else d(w,I,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(R,E,T,C){if(h(R,E,T,C)===!0){let{__offset:I,value:g}=R;if(Array.isArray(g)){let w=0;for(let D=0;D<g.length;D++){let z=g[D],O=S(z,!0);f(z,R.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,R.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,I,R.__data)}}function f(R,E,T){if(typeof R==="number"||typeof R==="boolean")E[T]=R;else if(R.isMatrix3)E[T]=R.elements[0],E[T+1]=R.elements[1],E[T+2]=R.elements[2],E[T+3]=0,E[T+4]=R.elements[3],E[T+5]=R.elements[4],E[T+6]=R.elements[5],E[T+7]=0,E[T+8]=R.elements[6],E[T+9]=R.elements[7],E[T+10]=R.elements[8],E[T+11]=0;else if(ArrayBuffer.isView(R))E.set(R.subarray(0,E.length-T),T);else R.toArray(E,T)}function h(R,E,T,C){let I=R.value,g=E+"_"+T;if(Array.isArray(I)){if(C[g]===void 0)C[g]=[];let w=C[g],D=!1;for(let z=0;z<I.length;z++)if(_(I[z],w,z)===!0)D=!0;return D}return _(I,C,g)}function _(R,E,T){if(E[T]===void 0){if(typeof R==="number"||typeof R==="boolean")E[T]=R;else if(ArrayBuffer.isView(R))E[T]=R.slice();else E[T]=R.clone();return!0}else{let C=E[T];if(typeof R==="number"||typeof R==="boolean"){if(C!==R)return E[T]=R,!0}else if(ArrayBuffer.isView(R))return!0;else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function x(R){let E=R.uniforms,T=0,C=16;for(let g=0,w=E.length;g<w;g++){let D=Array.isArray(E[g])?E[g]:[E[g]];for(let z=0,O=D.length;z<O;z++){let Y=D[z],G=Array.isArray(Y.value)?Y.value:[Y.value],k=Array.isArray(E[g])||Array.isArray(Y.value),j=T;for(let V=0,ce=G.length;V<ce;V++){let te=G[V],ie=S(te,k),Ue=T%C,Le=Ue%ie.boundary,oe=Ue+Le;if(T+=Le,oe!==0&&C-oe<ie.storage)T+=C-oe;if(V===0)j=T;T+=ie.storage}let ae=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ae((T-j)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=j}}let I=T%C;if(I>0)T+=C-I;return R.__size=T,R.__cache={},this}function S(R,E){let T={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")T.boundary=4,T.storage=4;else if(R.isVector2)T.boundary=8,T.storage=8;else if(R.isVector3||R.isColor)T.boundary=16,T.storage=12;else if(R.isVector4)T.boundary=16,T.storage=16;else if(R.isMatrix3)T.boundary=16,T.storage=48;else if(R.isMatrix4)T.boundary=16,T.storage=64;else if(R.isTexture)ct("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(R))T.boundary=16,T.storage=R.byteLength;else ct("WebGLRenderer: Unsupported uniform value type.",R);if(E===!0)T.boundary=16,T.storage=Math.ceil(T.storage/16)*16;return T}function p(R){let E=R.target;E.removeEventListener("dispose",p),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let R in s)e.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:o,dispose:m}}var NM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function UM(){if(Li===null)Li=new dc(NM,16,16,hr,Rn),Li.name="DFG_LUT",Li.minFilter=Yn,Li.magFilter=Yn,Li.wrapS=ec,Li.wrapT=ec,Li.generateMipmaps=!1,Li.needsUpdate=!0;return Li}class Td{constructor(e={}){let{canvas:t=em(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=_i}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let x=h,S=new Set([ru,su,iu]),p=new Set([_i,Rs,_o,lr,tu,nu]),m=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,C=null,I=[],g=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,z=!1,O=null,Y=null,G=null,k=null;this._outputColorSpace=xo;let j=0,ae=0,V=null,ce=-1,te=null,ie=new en,Ue=new en,Le=null,oe=new nt(0),me=0,{width:He,height:je}=t,Se=1,he=null,Rt=null,et=new en(0,0,He,je),We=new en(0,0,He,je),B=!1,K=new sr,ue=new pc,xe=!1,Ne=!1,Ge=new Ft,Ve=new N,Xe=new en,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Nt(){return V===null?Se:1}let U=n;function Tt(M,F){return t.getContext(M,F)}let gt,ln,ve,ft,Be,ht,pn,A,y,W,de,le,Te,Re,Q,se,Ee,it,L,Z,ne,be,ye;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${sp}`);if(t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",$e,!1),U===null){if(U=Tt("webgl2",M),U===null)if(Tt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(M){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),lt("WebGLRenderer: "+M.message),M}function Me(){if(gt=new qv(U),gt.init(),ne=new RM(U,gt),ln=new Uv(U,gt,e,ne),ve=new AM(U,gt),ln.reversedDepthBuffer&&f)ve.buffers.depth.setReversed(!0);Y=U.createFramebuffer(),G=U.createFramebuffer(),k=U.createFramebuffer(),ft=new Jv(U),Be=new dM,ht=new EM(U,gt,ve,Be,ln,ne,ft),pn=new Xv(D),A=new Z0(U),be=new Dv(U,A),y=new Yv(U,A,ft,be),W=new Kv(U,y,A,be,ft),it=new $v(U,ln,ht),Q=new Fv(Be),de=new uM(D,pn,gt,ln,be,Q),le=new LM(D,Be),Te=new pM,Re=new yM(gt),Ee=new Lv(D,pn,ve,W,_,o),se=new TM(D,W,ln),ye=new DM(U,ft,ln,ve),L=new Nv(U,gt,ft),Z=new Zv(U,gt,ft),ft.programs=de.programs,D.capabilities=ln,D.extensions=gt,D.properties=Be,D.renderLists=Te,D.shadowMap=se,D.state=ve,D.info=ft}if(x!==_i)w=new jv(x,t.width,t.height,a,i,s);let ke=new eg(D,U);this.xr=ke,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(M){if(M===void 0||M===Se)return;Se=M,this.setSize(He,je,!1)},this.getSize=function(M){return M.set(He,je)},this.setSize=function(M,F,J=!0){if(ke.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}if(He=M,je=F,t.width=Math.floor(M*Se),t.height=Math.floor(F*Se),J===!0)t.style.width=M+"px",t.style.height=F+"px";if(w!==null)w.setSize(t.width,t.height);this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(He*Se,je*Se).floor()},this.setDrawingBufferSize=function(M,F,J){if(He=M,je=F,Se=J,t.width=Math.floor(M*J),t.height=Math.floor(F*J),w!==null)w.setSize(t.width,t.height);this.setViewport(0,0,M,F)},this.setEffects=function(M){if(x===_i){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(et)},this.setViewport=function(M,F,J,X){if(M.isVector4)et.set(M.x,M.y,M.z,M.w);else et.set(M,F,J,X);ve.viewport(ie.copy(et).multiplyScalar(Nt()).round())},this.getScissor=function(M){return M.copy(We)},this.setScissor=function(M,F,J,X){if(M.isVector4)We.set(M.x,M.y,M.z,M.w);else We.set(M,F,J,X);ve.scissor(Ue.copy(We).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(M){ve.setScissorTest(B=M)},this.setOpaqueSort=function(M){he=M},this.setTransparentSort=function(M){Rt=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,J=!0){let X=0;if(M){let q=!1;if(V!==null){let Pe=V.texture.format;q=S.has(Pe)}if(q){let Pe=V.texture.type,qe=p.has(Pe),Ce=Ee.getClearColor(),Fe=Ee.getClearAlpha(),{r:st,g:ut,b:Ct}=Ce;if(qe)m[0]=st,m[1]=ut,m[2]=Ct,m[3]=Fe,U.clearBufferuiv(U.COLOR,0,m);else R[0]=st,R[1]=ut,R[2]=Ct,R[3]=Fe,U.clearBufferiv(U.COLOR,0,R)}else X|=U.COLOR_BUFFER_BIT}if(F)X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),w!==null)w.dispose();Ee.dispose(),Te.dispose(),Re.dispose(),ht.dispose(),Be.dispose(),pn.dispose(),W.dispose(),y.dispose(),be.dispose(),ye.dispose(),de.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",ko),ke.removeEventListener("sessionend",Go),ci.stop()};function Ae(M){M.preventDefault(),Vu("WebGLRenderer: Context Lost."),z=!0}function yt(){Vu("WebGLRenderer: Context Restored."),z=!1;let M=ft.autoReset,F=se.enabled,J=se.autoUpdate,X=se.needsUpdate,q=se.type;Me(),ft.autoReset=M,se.enabled=F,se.autoUpdate=J,se.needsUpdate=X,se.type=q}function $e(M){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function De(M){let F=M.target;F.removeEventListener("dispose",De),Mt(F)}function Mt(M){hn(M),Be.remove(M)}function hn(M){let F=Be.get(M).programs;if(F!==void 0){if(F.forEach(function(J){de.releaseProgram(J)}),M.isShaderMaterial||M.isNodeMaterial)de.releaseShaderCache(M)}}this.renderBufferDirect=function(M,F,J,X,q,Pe){if(F===null)F=vt;let qe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Ce=Ls(M,F,J,X,q);ve.setMaterial(X,qe);let Fe=J.index,st=1;if(X.wireframe===!0){if(Fe=y.getWireframeAttribute(J),Fe===void 0)return;st=2}let ut=J.drawRange,Ct=J.attributes.position,Je=ut.start*st,at=(ut.start+ut.count)*st;if(Pe!==null)Je=Math.max(Je,Pe.start*st),at=Math.min(at,(Pe.start+Pe.count)*st);if(Fe!==null)Je=Math.max(Je,0),at=Math.min(at,Fe.count);else if(Ct!==void 0&&Ct!==null)Je=Math.max(Je,0),at=Math.min(at,Ct.count);let rn=at-Je;if(rn<0||rn===1/0)return;be.setup(q,X,Ce,J,Fe);let Kt,Yt=L;if(Fe!==null)Kt=A.get(Fe),Yt=Z,Yt.setIndex(Kt);if(q.isMesh)if(X.wireframe===!0)ve.setLineWidth(X.wireframeLinewidth*Nt()),Yt.setMode(U.LINES);else Yt.setMode(U.TRIANGLES);else if(q.isLine){let mn=X.linewidth;if(mn===void 0)mn=1;if(ve.setLineWidth(mn*Nt()),q.isLineSegments)Yt.setMode(U.LINES);else if(q.isLineLoop)Yt.setMode(U.LINE_LOOP);else Yt.setMode(U.LINE_STRIP)}else if(q.isPoints)Yt.setMode(U.POINTS);else if(q.isSprite)Yt.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(!gt.get("WEBGL_multi_draw")){let{_multiDrawStarts:mn,_multiDrawCounts:Ye,_multiDrawCount:wn}=q,Gt=Fe?A.get(Fe).bytesPerElement:1,Ni=Be.get(X).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)Ni.setValue(U,"_gl_DrawID",gn),Yt.render(mn[gn]/Gt,Ye[gn])}else Yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Yt.renderInstances(Je,rn,q.count);else if(J.isInstancedBufferGeometry){let mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ye=Math.min(J.instanceCount,mn);Yt.renderInstances(Je,rn,Ye)}else Yt.render(Je,rn)};function sn(M,F,J,X){if(O!==null&&M.isNodeMaterial)O.setObject(X,M);if(xe===!0)Q.setState(M,J,!1);if(M.transparent===!0&&M.side===Xn&&M.forceSinglePass===!1)M.side=Bn,M.needsUpdate=!0,Ps(M,F,X),M.side=aa,M.needsUpdate=!0,Ps(M,F,X),M.side=Xn;else Ps(M,F,X)}this.compile=function(M,F,J=null){if(J===null)J=M;if(O!==null)O.renderStart(M,F,J);if(C=Re.get(J),C.init(F),g.push(C),J.traverseVisible(function(q){if(q.isLight&&q.layers.test(F.layers)){if(C.pushLight(q),q.castShadow)C.pushShadow(q)}}),M!==J)M.traverseVisible(function(q){if(q.isLight&&q.layers.test(F.layers)){if(C.pushLight(q),q.castShadow)C.pushShadow(q)}});if(C.setupLights(),O!==null)O.updateLights(C.state.lightsArray);if(Ne=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,Ne),xe===!0)Q.setGlobalState(this.clippingPlanes,F);if(O!==null)se.render(C.state.shadowsArray,J,F);let X=new Set;if(M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Pe=q.material;if(Pe)if(Array.isArray(Pe))for(let qe=0;qe<Pe.length;qe++){let Ce=Pe[qe];sn(Ce,J,F,q),X.add(Ce)}else sn(Pe,J,F,q),X.add(Pe)}),C=g.pop(),O!==null)O.renderEnd();return X},this.compileAsync=function(M,F,J=null){let X=this.compile(M,F,J);return new Promise((q)=>{function Pe(){if(X.forEach(function(qe){let Fe=Be.get(qe).currentProgram;if(Fe===void 0||Fe.isReady())X.delete(qe)}),X.size===0){q(M);return}setTimeout(Pe,10)}if(gt.get("KHR_parallel_shader_compile")!==null)Pe();else setTimeout(Pe,10)})};let os=null;function zo(M){if(os)os(M)}function ko(){ci.stop()}function Go(){ci.start()}let ci=new Om;if(ci.setAnimationLoop(zo),typeof self<"u")ci.setContext(self);this.setAnimationLoop=function(M){os=M,ke.setAnimationLoop(M),M===null?ci.stop():ci.start()},ke.addEventListener("sessionstart",ko),ke.addEventListener("sessionend",Go),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(O!==null)O.renderStart(M,F);let J=ke.enabled===!0&&ke.isPresenting===!0,X=w!==null&&(V===null||J)&&w.begin(D,V);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(ke.enabled===!0&&ke.isPresenting===!0&&(w===null||w.isCompositing()===!1)){if(ke.cameraAutoUpdate===!0)ke.updateCamera(F);F=ke.getCamera()}if(M.isScene===!0)M.onBeforeRender(D,M,F,V);if(C=Re.get(M,g.length),C.init(F),C.state.textureUnits=ht.getTextureUnits(),g.push(C),Ge.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)ue.setFromArrayCamera(F);else K.setFromProjectionMatrix(Ge,Wu,F.reversedDepth);if(Ne=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,Ne),T=Te.get(M,I.length),T.init(),I.push(T),this.info.render.frame++,ke.enabled===!0&&ke.isPresenting===!0){let qe=D.xr.getDepthSensingMesh();if(qe!==null)Mr(qe,F,-1/0,D.sortObjects)}if(Mr(M,F,0,D.sortObjects),T.finish(),O!==null)O.updateLights(C.state.lightsArray);if(D.sortObjects===!0)T.sort(he,Rt);if(mt=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,mt)Ee.addToRenderList(T,M);if(this.info.autoReset===!0)this.info.reset();if(xe===!0)Q.beginShadows();let q=C.state.shadowsArray;if(se.render(q,M,F),xe===!0)Q.endShadows();if((X&&w.hasRenderPass())===!1){let qe=T.opaque,Ce=T.transmissive;if(C.setupLights(),F.isArrayCamera){let Fe=F.cameras;if(Ce.length>0)for(let st=0,ut=Fe.length;st<ut;st++){let Ct=Fe[st];Wo(qe,Ce,M,Ct)}if(mt)Ee.render(M);for(let st=0,ut=Fe.length;st<ut;st++){let Ct=Fe[st];Ho(T,M,Ct,Ct.viewport)}}else{if(Ce.length>0)Wo(qe,Ce,M,F);if(mt)Ee.render(M);Ho(T,M,F)}}if(V!==null&&ae===0)ht.updateMultisampleRenderTarget(V),ht.updateRenderTargetMipmap(V);if(X)w.end(D);if(M.isScene===!0)M.onAfterRender(D,M,F);if(be.resetDefaultState(),ce=-1,te=null,g.pop(),g.length>0){if(C=g[g.length-1],ht.setTextureUnits(C.state.textureUnits),xe===!0)Q.setGlobalState(D.clippingPlanes,C.state.camera)}else C=null;if(I.pop(),I.length>0)T=I[I.length-1];else T=null;if(O!==null)O.renderEnd()};function Mr(M,F,J,X){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(F)}else if(M.isLight){if(C.pushLight(M),M.castShadow)C.pushShadow(M)}else if(M.isSprite){let qe=F.isArrayCamera?ue:K;if(!M.frustumCulled||M.intersectsFrustum(qe)){if(X)Xe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ge);let Ce=W.update(M),Fe=M.material;if(Fe.visible)T.push(M,Ce,Fe,J,Xe.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let qe=F.isArrayCamera?ue:K;if(!M.frustumCulled||M.intersectsFrustum(qe)){let Ce=W.update(M),Fe=M.material;if(X){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();Xe.copy(M.boundingSphere.center)}else{if(Ce.boundingSphere===null)Ce.computeBoundingSphere();Xe.copy(Ce.boundingSphere.center)}Xe.applyMatrix4(M.matrixWorld).applyMatrix4(Ge)}if(Array.isArray(Fe)){let st=Ce.groups;for(let ut=0,Ct=st.length;ut<Ct;ut++){let Je=st[ut],at=Fe[Je.materialIndex];if(at&&at.visible)T.push(M,Ce,at,J,Xe.z,Je,F)}}else if(Fe.visible)T.push(M,Ce,Fe,J,Xe.z,null,F)}}}let Pe=M.children;for(let qe=0,Ce=Pe.length;qe<Ce;qe++)Mr(Pe[qe],F,J,X)}function Ho(M,F,J,X){let{opaque:q,transmissive:Pe,transparent:qe}=M;if(C.setupLightsView(J),xe===!0)Q.setGlobalState(D.clippingPlanes,J);if(X)ve.viewport(ie.copy(X));if(q.length>0)ls(q,F,J);if(Pe.length>0)ls(Pe,F,J);if(qe.length>0)ls(qe,F,J);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Wo(M,F,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[X.id]===void 0){let Je=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:Je?Rn:_i,minFilter:la,samples:Math.max(4,ln.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Pe=C.state.transmissionRenderTarget[X.id],qe=X.viewport||ie;Pe.setSize(qe.z*D.transmissionResolutionScale,qe.w*D.transmissionResolutionScale);let Ce=D.getRenderTarget(),Fe=D.getActiveCubeFace(),st=D.getActiveMipmapLevel();if(D.setRenderTarget(Pe),D.getClearColor(oe),me=D.getClearAlpha(),me<1)D.setClearColor(16777215,0.5);if(D.clear(),mt)Ee.render(J);let ut=D.toneMapping;D.toneMapping=Ri;let Ct=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(C.setupLightsView(X),xe===!0)Q.setGlobalState(D.clippingPlanes,X);if(ls(M,J,X),ht.updateMultisampleRenderTarget(Pe),ht.updateRenderTargetMipmap(Pe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let at=0,rn=F.length;at<rn;at++){let Kt=F[at],{object:Yt,geometry:mn,material:Ye,group:wn}=Kt;if(Ye.side===Xn&&Yt.layers.test(X.layers)){let Gt=Ye.side;Ye.side=Bn,Ye.needsUpdate=!0,Vo(Yt,J,X,mn,Ye,wn),Ye.side=Gt,Ye.needsUpdate=!0,Je=!0}}if(Je===!0)ht.updateMultisampleRenderTarget(Pe),ht.updateRenderTargetMipmap(Pe)}if(D.setRenderTarget(Ce,Fe,st),D.setClearColor(oe,me),Ct!==void 0)X.viewport=Ct;D.toneMapping=ut}function ls(M,F,J){let X=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Pe=M.length;q<Pe;q++){let qe=M[q],{object:Ce,geometry:Fe,group:st}=qe,ut=qe.material;if(ut.allowOverride===!0&&X!==null)ut=X;if(Ce.layers.test(J.layers))Vo(Ce,F,J,Fe,ut,st)}}function Vo(M,F,J,X,q,Pe){if(O!==null&&q.isNodeMaterial)O.setObject(M,q);if(M.onBeforeRender(D,F,J,X,q,Pe),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(D,F,J,X,M,Pe),q.transparent===!0&&q.side===Xn&&q.forceSinglePass===!1)q.side=Bn,q.needsUpdate=!0,D.renderBufferDirect(J,F,X,q,M,Pe),q.side=aa,q.needsUpdate=!0,D.renderBufferDirect(J,F,X,q,M,Pe),q.side=Xn;else D.renderBufferDirect(J,F,X,q,M,Pe);M.onAfterRender(D,F,J,X,q,Pe)}function Xo(M){let F=0;for(let J of M)if(J.texture!==null)F++;return F}function Ps(M,F,J){if(F.isScene!==!0)F=vt;let X=Be.get(M),q=C.state.lights,Pe=C.state.shadowsArray,qe=q.state.version,Ce=de.getParameters(M,q.state,Pe,F,J,C.state.lightProbeGridArray),Fe=de.getProgramCacheKey(Ce),st=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let ut=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(X.envMap=pn.get(M.envMap||X.environment,ut),X.envMapRotation=X.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,st===void 0)M.addEventListener("dispose",De),st=new Map,X.programs=st,X.programVariants=new Map;let Ct=st.get(Fe);if(Ct!==void 0){if(X.currentProgram===Ct&&X.lightsStateVersion===qe)return Sr(M,Ce),Ct}else{if(Ce.uniforms=de.getUniforms(M),O!==null&&M.isNodeMaterial)O.build(M,J,Ce);M.onBeforeCompile(Ce,D),Ct=de.acquireProgram(Ce,Fe),st.set(Fe,Ct),X.uniforms=Ce.uniforms}let Je=X.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)Je.clippingPlanes=Q.uniform;if(Sr(M,Ce),X.needsLights=zc(M),X.lightsStateVersion=qe,X.needsLights)Je.ambientLightColor.value=q.state.ambient,Je.sunLights.value=q.state.sun,Je.sunLightShadows.value=q.state.sunShadow,Je.directionalLights.value=q.state.directional,Je.directionalLightShadows.value=q.state.directionalShadow,Je.spotLights.value=q.state.spot,Je.spotLightShadows.value=q.state.spotShadow,Je.rectAreaLights.value=q.state.rectArea,Je.ltc_1.value=q.state.rectAreaLTC1,Je.ltc_2.value=q.state.rectAreaLTC2,Je.pointLights.value=q.state.point,Je.pointLightShadows.value=q.state.pointShadow,Je.hemisphereLights.value=q.state.hemi,Je.sunShadowMatrix.value=q.state.sunShadowMatrix,Je.sunShadowCascade.value=q.state.sunShadowCascade,Je.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Je.spotLightMatrix.value=q.state.spotLightMatrix,Je.spotLightMap.value=q.state.spotLightMap,Je.pointShadowMatrix.value=q.state.pointShadowMatrix;return X.numLightProbeGrids=Xo(C.state.lightProbeGridArray),X.currentProgram=Ct,X.uniformsList=null,Ct}function ya(M,F,J,X,q){let Pe=Be.get(M),qe=Pe.currentProgram.id+","+X+","+q,Ce=Pe.programVariants.get(qe);if(Ce===void 0)Ce=Ps(M,F,J),Pe.programVariants.set(qe,Ce);else Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=X,Pe.toneMapping=q;return Ce}function cs(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=No.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Sr(M,F){let J=Be.get(M);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Ls(M,F,J,X,q){if(F.isScene!==!0)F=vt;ht.resetTextureUnits();let Pe=F.fog,qe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Ce=V===null?D.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:It.workingColorSpace,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,st=pn.get(X.envMap||qe,Fe),ut=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ct=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Je=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,rn=!!J.morphAttributes.color,Kt=Ri;if(X.toneMapped){if(V===null||V.isXRRenderTarget===!0)Kt=D.toneMapping}let Yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mn=Yt!==void 0?Yt.length:0,Ye=Be.get(X),wn=C.state.lights;if(xe===!0){if(Ne===!0||M!==te){let Qt=M===te&&X.id===ce;Q.setState(X,M,Qt)}}let Gt=!1,Ni=!1;if(X.version===Ye.__version){if(Ye.needsLights&&Ye.lightsStateVersion!==wn.state.version)Gt=!0;else if(q.isBatchedMesh&&Ye.batching===!1)Gt=!0;else if(!q.isBatchedMesh&&Ye.batching===!0)Gt=!0;else if(q.isBatchedMesh&&Ye.batchingColor===!0&&q._colorsTexture===null)Gt=!0;else if(q.isBatchedMesh&&Ye.batchingColor===!1&&q._colorsTexture!==null)Gt=!0;else if(q.isInstancedMesh&&Ye.instancing===!1)Gt=!0;else if(!q.isInstancedMesh&&Ye.instancing===!0)Gt=!0;else if(q.isSkinnedMesh&&Ye.skinning===!1)Gt=!0;else if(!q.isSkinnedMesh&&Ye.skinning===!0)Gt=!0;else if(q.isInstancedMesh&&Ye.instancingColor===!0&&q.instanceColor===null)Gt=!0;else if(q.isInstancedMesh&&Ye.instancingColor===!1&&q.instanceColor!==null)Gt=!0;else if(q.isInstancedMesh&&Ye.instancingMorph===!0&&q.morphTexture===null)Gt=!0;else if(q.isInstancedMesh&&Ye.instancingMorph===!1&&q.morphTexture!==null)Gt=!0;else if(Ye.envMap!==st)Gt=!0;else if(X.fog===!0&&Ye.fog!==Pe)Gt=!0;else if(Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Q.numPlanes||Ye.numIntersection!==Q.numIntersection))Gt=!0;else if(Ye.vertexAlphas!==ut)Gt=!0;else if(Ye.vertexTangents!==Ct)Gt=!0;else if(Ye.morphTargets!==Je)Gt=!0;else if(Ye.morphNormals!==at)Gt=!0;else if(Ye.morphColors!==rn)Gt=!0;else if(Ye.morphTargetsCount!==mn)Gt=!0;else if(Ye.numLightProbeGrids!==Xo(C.state.lightProbeGridArray))Gt=!0;else if(Ye.outputColorSpace!==Ce||Ye.toneMapping!==Kt)Ni=!0}else Gt=!0,Ye.__version=X.version;let gn=Ye.currentProgram;if(Gt===!0||Ni===!0){if(gn=Ni===!0?ya(X,F,q,Ce,Kt):Ps(X,F,q),O&&X.isNodeMaterial)O.onUpdateProgram(X,gn,Ye)}let br=!1,xi=!1,Ui=!1,Pt=gn.getUniforms(),cn=Ye.uniforms;if(ve.useProgram(gn.program))br=!0,xi=!0,Ui=!0;if(X.id!==ce)ce=X.id,xi=!0;if(br||te!==M){if(ve.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();Pt.setValue(U,"projectionMatrix",M.projectionMatrix),Pt.setValue(U,"viewMatrix",M.matrixWorldInverse);let tn=Pt.map.cameraPosition;if(tn!==void 0)tn.setValue(U,Ve.setFromMatrixPosition(M.matrixWorld));if(ln.logarithmicDepthBuffer)Pt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)Pt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0);if(te!==M)te=M,xi=!0,Ui=!0}if(Ye.needsLights){if(wn.state.sunShadowMap.length>0)Pt.setValue(U,"sunShadowMap",wn.state.sunShadowMap,ht);if(wn.state.directionalShadowMap.length>0)Pt.setValue(U,"directionalShadowMap",wn.state.directionalShadowMap,ht);if(wn.state.spotShadowMap.length>0)Pt.setValue(U,"spotShadowMap",wn.state.spotShadowMap,ht);if(wn.state.pointShadowMap.length>0)Pt.setValue(U,"pointShadowMap",wn.state.pointShadowMap,ht)}if(q.isSkinnedMesh){Pt.setOptional(U,q,"bindMatrix"),Pt.setOptional(U,q,"bindMatrixInverse");let Qt=q.skeleton;if(Qt){if(Qt.boneTexture===null)Qt.computeBoneTexture();Pt.setValue(U,"boneTexture",Qt.boneTexture,ht)}}if(q.isBatchedMesh){if(Pt.setOptional(U,q,"batchingTexture"),Pt.setValue(U,"batchingTexture",q._matricesTexture,ht),Pt.setOptional(U,q,"batchingIdTexture"),Pt.setValue(U,"batchingIdTexture",q._indirectTexture,ht),Pt.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null)Pt.setValue(U,"batchingColorTexture",q._colorsTexture,ht)}let Tn=J.morphAttributes;if(Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)it.update(q,J,gn);if(xi||Ye.receiveShadow!==q.receiveShadow)Ye.receiveShadow=q.receiveShadow,Pt.setValue(U,"receiveShadow",q.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null)cn.envMapIntensity.value=F.environmentIntensity;if(cn.dfgLUT!==void 0)cn.dfgLUT.value=UM();if(xi){if(Pt.setValue(U,"toneMappingExposure",D.toneMappingExposure),Ye.needsLights)Ma(cn,Ui);if(Pe&&X.fog===!0)le.refreshFogUniforms(cn,Pe);if(le.refreshMaterialUniforms(cn,X,Se,je,C.state.transmissionRenderTarget[M.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Qt=E,tn=0;for(let Jn of C.state.lightProbeGridArray){if(Jn.texture===null)continue;Qt.textures[tn]=Jn.texture,Qt.min[tn]=Jn.boundingBox.min,Qt.max[tn]=Jn.boundingBox.max,Qt.resolution[tn]=Jn.resolution,Qt.intensity[tn]=Jn.intensity,tn++}for(let Jn in Qt)Qt[Jn].length=tn;cn.probesSH.value=Qt.textures,cn.probesMin.value=Qt.min,cn.probesMax.value=Qt.max,cn.probesResolution.value=Qt.resolution,cn.probesIntensity.value=Qt.intensity}No.upload(U,cs(Ye),cn,ht)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)No.upload(U,cs(Ye),cn,ht),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)Pt.setValue(U,"center",q.center);if(Pt.setValue(U,"modelViewMatrix",q.modelViewMatrix),Pt.setValue(U,"normalMatrix",q.normalMatrix),Pt.setValue(U,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Qt=X.uniformsGroups;for(let tn=0,Jn=Qt.length;tn<Jn;tn++){let Ds=Qt[tn];ye.update(Ds,gn),ye.bind(Ds,gn)}}return gn}function Ma(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function zc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,F,J){let X=Be.get(M);if(X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;Be.get(M.texture).__webglTexture=F,Be.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let J=Be.get(M);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,J=0){V=M,j=F,ae=J;let X=null,q=!1,Pe=!1;if(M){let Ce=Be.get(M);if(Ce.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(U.FRAMEBUFFER,Ce.__webglFramebuffer),ie.copy(M.viewport),Ue.copy(M.scissor),Le=M.scissorTest,ve.viewport(ie),ve.scissor(Ue),ve.setScissorTest(Le),ce=-1;return}else if(Ce.__webglFramebuffer===void 0)ht.setupRenderTarget(M);else if(Ce.__hasExternalTextures)ht.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ut=M.depthTexture;if(Ce.__boundDepthTexture!==ut){if(ut!==null&&Be.has(ut)&&(M.width!==ut.image.width||M.height!==ut.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(M)}}let Fe=M.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)Pe=!0;let st=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(st[F]))X=st[F][J];else X=st[F];q=!0}else if(M.samples>0&&ht.useMultisampledRTT(M)===!1)X=Be.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(st))X=st[J];else X=st;ie.copy(M.viewport),Ue.copy(M.scissor),Le=M.scissorTest}else ie.copy(et).multiplyScalar(Se).round(),Ue.copy(We).multiplyScalar(Se).round(),Le=B;if(J!==0)X=Y;if(ve.bindFramebuffer(U.FRAMEBUFFER,X))ve.drawBuffers(M,X);if(ve.viewport(ie),ve.scissor(Ue),ve.setScissorTest(Le),q){let Ce=Be.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ce.__webglTexture,J)}else if(Pe){let Ce=F;for(let Fe=0;Fe<M.textures.length;Fe++){let st=Be.get(M.textures[Fe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Fe,st.__webglTexture,J,Ce)}}else if(M!==null&&J!==0){let Ce=Be.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ce.__webglTexture,J)}ce=-1};function qo(M){let F=Be.get(M);if(F.__readFormat!==M.format||F.__readType!==M.type)F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=ln.textureFormatReadable(M.format),F.__typeReadable=ln.textureTypeReadable(M.type);return F}if(this.readRenderTargetPixels=function(M,F,J,X,q,Pe,qe,Ce=0){if(!(M&&M.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&qe!==void 0)Fe=Fe[qe];if(Array.isArray(Fe))Fe=Fe[0];if(Fe){let st=ve.getBoundFramebuffer(U.READ_FRAMEBUFFER);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Fe);try{let ut=M.textures[Ce],{format:Ct,type:Je}=ut;if(M.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+Ce);let at=qo(ut);if(at.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=M.width-X&&(J>=0&&J<=M.height-q))U.readPixels(F,J,X,q,ne.convert(Ct),ne.convert(Je),Pe)}finally{ve.bindFramebuffer(U.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(M,F,J,X,q,Pe,qe,Ce=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&qe!==void 0)Fe=Fe[qe];if(Array.isArray(Fe))Fe=Fe[0];if(Fe)if(F>=0&&F<=M.width-X&&(J>=0&&J<=M.height-q)){let st=ve.getBoundFramebuffer(U.READ_FRAMEBUFFER);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Fe);let ut=M.textures[Ce],{format:Ct,type:Je}=ut;if(M.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+Ce);let at=qo(ut);if(at.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,rn),U.bufferData(U.PIXEL_PACK_BUFFER,Pe.byteLength,U.STREAM_READ),U.readPixels(F,J,X,q,ne.convert(Ct),ne.convert(Je),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(U.READ_FRAMEBUFFER,st);let Kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nm(U,Kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,rn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(rn),U.deleteSync(Kt),Pe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,J=0){let X=Math.pow(2,-J),q=Math.floor(M.image.width*X),Pe=Math.floor(M.image.height*X),qe=F!==null?F.x:0,Ce=F!==null?F.y:0;ht.setTexture2D(M,0),ve.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,qe,Ce,q,Pe),ve.unbindTexture()},this.copyTextureToTexture=function(M,F,J=null,X=null,q=0,Pe=0){let qe,Ce,Fe,st,ut,Ct,Je,at,rn,Kt=M.isCompressedTexture?M.mipmaps[Pe]:M.image;if(J!==null)qe=J.max.x-J.min.x,Ce=J.max.y-J.min.y,Fe=J.isBox3?J.max.z-J.min.z:1,st=J.min.x,ut=J.min.y,Ct=J.isBox3?J.min.z:0;else{let Pt=Math.pow(2,-q);if(qe=Math.floor(M.width*Pt),Ce=Math.floor(M.height*Pt),M.isDataArrayTexture)Fe=Kt.depth;else if(M.isData3DTexture)Fe=Math.floor(Kt.depth*Pt);else Fe=1;st=0,ut=0,Ct=0}if(X!==null)Je=X.x,at=X.y,rn=X.z;else Je=0,at=0,rn=0;let Yt=ne.convert(F.format),mn=ne.convert(F.type),Ye;if(F.isData3DTexture)ht.setTexture3D(F,0),Ye=U.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)ht.setTexture2DArray(F,0),Ye=U.TEXTURE_2D_ARRAY;else ht.setTexture2D(F,0),Ye=U.TEXTURE_2D;ve.activeTexture(U.TEXTURE0),ve.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let wn=ve.getParameter(U.UNPACK_ROW_LENGTH),Gt=ve.getParameter(U.UNPACK_IMAGE_HEIGHT),Ni=ve.getParameter(U.UNPACK_SKIP_PIXELS),gn=ve.getParameter(U.UNPACK_SKIP_ROWS),br=ve.getParameter(U.UNPACK_SKIP_IMAGES);ve.pixelStorei(U.UNPACK_ROW_LENGTH,Kt.width),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kt.height),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,st),ve.pixelStorei(U.UNPACK_SKIP_ROWS,ut),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct);let xi=M.isDataArrayTexture||M.isData3DTexture,Ui=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let Pt=Be.get(M),cn=Be.get(F),Tn=Be.get(Pt.__renderTarget),Qt=Be.get(cn.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let tn=0;tn<Fe;tn++){if(xi)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,q,Ct+tn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(F).__webglTexture,Pe,rn+tn);U.blitFramebuffer(st,ut,st+qe,ut+Ce,Je,at,Je+qe,at+Ce,U.DEPTH_BUFFER_BIT,U.NEAREST)}ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Be.has(M)){let Pt=Be.get(M),cn=Be.get(F);ve.bindFramebuffer(U.READ_FRAMEBUFFER,G),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Tn=0;Tn<Fe;Tn++){if(xi)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.__webglTexture,q,Ct+Tn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,q);if(Ui)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,Pe,rn+Tn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,Pe);if(q!==0)U.blitFramebuffer(st,ut,st+qe,ut+Ce,Je,at,Je+qe,at+Ce,U.COLOR_BUFFER_BIT,U.NEAREST);else if(Ui)U.copyTexSubImage3D(Ye,Pe,Je,at,rn+Tn,st,ut,qe,Ce);else U.copyTexSubImage2D(Ye,Pe,Je,at,st,ut,qe,Ce)}ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Ui)if(M.isDataTexture||M.isData3DTexture)U.texSubImage3D(Ye,Pe,Je,at,rn,qe,Ce,Fe,Yt,mn,Kt.data);else if(F.isCompressedArrayTexture)U.compressedTexSubImage3D(Ye,Pe,Je,at,rn,Kt.width,Kt.height,Fe,Yt,Kt.data);else U.texSubImage3D(Ye,Pe,Je,at,rn,qe,Ce,Fe,Yt,mn,Kt);else if(M.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,Pe,Je,at,qe,Ce,Yt,mn,Kt.data);else if(M.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,Pe,Je,at,Kt.width,Kt.height,Yt,Kt.data);else U.texSubImage2D(U.TEXTURE_2D,Pe,Je,at,qe,Ce,Yt,mn,Kt);if(ve.pixelStorei(U.UNPACK_ROW_LENGTH,wn),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Gt),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,Ni),ve.pixelStorei(U.UNPACK_SKIP_ROWS,gn),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,br),Pe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)U.generateMipmap(Ye);ve.unbindTexture()},this.initRenderTarget=function(M){if(Be.get(M).__webglFramebuffer===void 0)ht.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)ht.setTextureCube(M,0);else if(M.isData3DTexture)ht.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)ht.setTexture2DArray(M,0);else ht.setTexture2D(M,0);ve.unbindTexture()},this.resetState=function(){j=0,ae=0,V=null,ve.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}var va={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class oi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var FM=new Is(-1,1,1,-1,0,1);class ng extends jt{constructor(){super();this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}var OM=new ng;class vr{constructor(e){this._mesh=new ze(OM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,FM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Uo extends oi{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=as.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new vr(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Oc extends oi{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Ad extends oi{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ed{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Uo(va),this.copyPass.material.blending=Ki,this.timer=new Cc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(Oc!==void 0){if(r instanceof Oc)n=!0;else if(r instanceof Ad)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Bc extends oi{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new nt}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var ig={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class yr extends oi{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(s,r,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new vn(s,r,{type:Rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new vn(s,r,{type:Rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}let a=ig;this.highPassUniforms=as.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new fe(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=as.clone(va.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader,premultipliedAlpha:!0,blending:Wt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new nt,this._oldClearAlpha=1,this._basic=new Dt,this._fsQuad=new vr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new fe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=yr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=yr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new Xt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new fe(0.5,0.5)},direction:{value:new fe(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}yr.BlurDirectionX=new fe(1,0);yr.BlurDirectionY=new fe(0,1);var Fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Rd extends oi{constructor(){super();this.isOutputPass=!0,this.uniforms=as.clone(Fo.uniforms),this.material=new Co({name:Fo.name,uniforms:this.uniforms,vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader}),this._fsQuad=new vr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},It.getTransfer(this._outputColorSpace)===Jt)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===lo)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===co)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===ho)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===uo)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===po)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===ar)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===fo)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var Oo=new N;function li(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(t),Oo[i]=0,Oo.normalize();let c=0.5*a/(a+o),d=1-Oo.angleTo(e)/l;if(Math.sign(Oo[n])===1)return d*c;else return o/(a+o)+c+c*(1-d)}class Bo extends Zn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,_=d.length/6,x=new N,S=0.5/r;for(let p=0,m=0;p<d.length;p+=3,m+=2)switch(o.fromArray(d,p),l.copy(o),l.x-=Math.sign(l.x)*S,l.y-=Math.sign(l.y)*S,l.z-=Math.sign(l.z)*S,l.normalize(),d[p+0]=c.x*Math.sign(o.x)+l.x*s,d[p+1]=c.y*Math.sign(o.y)+l.y*s,d[p+2]=c.z*Math.sign(o.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/_)){case 0:x.set(1,0,0),h[m+0]=li(x,l,"z","y",s,n),h[m+1]=1-li(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),h[m+0]=1-li(x,l,"z","y",s,n),h[m+1]=1-li(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),h[m+0]=1-li(x,l,"x","z",s,e),h[m+1]=li(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),h[m+0]=1-li(x,l,"x","z",s,e),h[m+1]=1-li(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),h[m+0]=1-li(x,l,"x","y",s,e),h[m+1]=1-li(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),h[m+0]=li(x,l,"x","y",s,e),h[m+1]=1-li(x,l,"y","x",s,t);break}}static fromJSON(e){return new Bo(e.width,e.height,e.depth,e.segments,e.radius)}}(()=>{let e=window.P;if(!e)return;let{ease:t,lerp:n,seg:i,clamp:s,$:r,win:a,ptr:o,still:l}=e,c=Math.PI/180,d=(u,v=1.2)=>(u=s(u,0,1),1+(v+1)*(u-1)**3+v*(u-1)**2),f=r("gl"),h=null;try{h=new Td({canvas:f,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(u){h=null}let _=window.ICE_MODE==="coin";if(!h||!h.capabilities.isWebGL2){if(window.ICE_FALLBACK)location.replace(window.ICE_FALLBACK);else document.documentElement.classList.add("nogl");return}let x=e.smooth();e.band();let S=window.ICE_LOGOS??"logos/",p=window.ICE_BEAR??"",m=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],R=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","“Why did gold go up today?”","5m"]],E=(u)=>`${S}${u}.jpg`;r("bgrid").innerHTML=m.map(([u,v,b])=>`<a href="${b}" target="_blank" rel="noopener sponsored" aria-label="${u}"><img src="${E(v)}" alt="${u}" loading="lazy"></a>`).join("");let T=0.5,C=0.7,I=0.615,g=(u)=>u<T?u*I/T:u<C?I:I+(u-C)*(1-I)/(1-C),w=(u)=>u<=I?u*T/I:C+(u-I)*(1-C)/(1-I),D=[["Start",0],["Spin",w(0.045)],["Alerts",w(0.17)],["Inside",w(0.33)],["3D",T+0.015],["Brokers",w(0.665)],["Join",w(0.935)]],z=e.goldDays(),O=[{k:"instagram",name:"Instagram",bg:"linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)",fg:"#ffffff",color:"#e1306c",full:!1,svg:'<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',url:"https://www.instagram.com/nanayawasmahannan/"},{k:"facebook",name:"Facebook",bg:"#ffffff",fg:"#1877f2",color:"#1877f2",full:!0,svg:'<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',url:"https://www.facebook.com/profile.php?id=61595902044097"},{k:"youtube",name:"YouTube",bg:"#ff0000",fg:"#ffffff",color:"#ff3b3b",full:!1,svg:'<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor"/><path fill="#ff0000" d="M10 9.2v5.6l5-2.8z"/>',url:"https://www.youtube.com/@nanayawasmahannan"},{k:"whatsapp",name:"WhatsApp",bg:"#25d366",fg:"#ffffff",color:"#25d366",full:!1,svg:'<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',url:"https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P"},{k:"telegram",name:"Telegram",bg:"#ffffff",fg:"#26a5e4",color:"#26a5e4",full:!0,svg:'<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',url:"https://t.me/iceupdate100"}],Y=(u)=>{let v=u.b.slice(-16);return Math.max(...v.map((b)=>b[1]))-Math.min(...v.map((b)=>b[2]))},G=z.length?z.slice().sort((u,v)=>Y(v)-Y(u))[0]:null,k=0,j=6,ae=1,V=null,ce=0,te={},ie=(u)=>te[u]||(te[u]=r(u)),Ue={};function Le(u,v,b=16){if(v=Math.round(s(v,0,1)*400)/400,Ue[u]===v)return;Ue[u]=v;let P=ie(u);P.style.opacity=v,P.style.transform=v>=1?"none":`translateY(${(1-v)*b}px)`}let oe=(u,v)=>{if(v=Math.round(s(v,0,1)*400)/400,Ue[u]===v)return;Ue[u]=v,ie(u).style.opacity=v},me=r("stage"),He=r("view"),je=r("chap"),Se=He.clientWidth||innerWidth,he=He.clientHeight||innerHeight,Rt=Math.min(devicePixelRatio||1,2),et=Math.min(Rt,1.5),We=!1,B=1,K=172,ue=356,xe=15,Ne=3.5,Ge=30,Ve=-300,Xe=140,vt=116,mt=70,Nt=330,U=190,Tt=7.5,gt=40,ln=()=>he/(2*Math.tan(gt/2*c));h.setPixelRatio(et),h.setSize(Se,he,!1),h.toneMapping=ar,h.toneMappingExposure=l?0.95:0.1;let ve=new Ed(h,new vn(Se*et,he*et,{type:Rn,samples:2}));ve.setPixelRatio(et),ve.setSize(Se,he);let ft=new Vn(gt,Se/he,5,20000);ft.position.set(0,0,ln());let Be=new ua,ht=new ua,pn=new Is(-1,1,1,-1,0,1),A={uV:{value:new fe(Se*et,he*et)},uT:{value:0},uA:{value:0},uK:{value:new N(0,0,9)}};ht.add(new ze(new $t(2,2),new Xt({uniforms:A,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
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
      gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`})));let y=new Bc(Be,ft);y.clear=!1,y.clearDepth=!0;let W=new yr(new fe(Se,he),0.55,0.5,0.92),de=W.setSize.bind(W);W.setSize=(u,v)=>de(Math.round(u*0.6),Math.round(v*0.6));let le=new Uo({uniforms:{tDiffuse:{value:null},uT:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`});ve.addPass(new Bc(ht,pn)),ve.addPass(y),ve.addPass(W),ve.addPass(new Rd),ve.addPass(le);let Te=new ga(h),Re=new ua;Re.add(new ze(new Ro(100,48,24),new Xt({side:Bn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let Q=(u,v,b,P,ee,re,Ie)=>{let tt=new ze(new $t(u,v),new Dt({color:new nt(re).multiplyScalar(Ie),side:Xn}));tt.position.set(b,P,ee),tt.lookAt(0,0,0),Re.add(tt)};Q(80,18,0,78,20,16777215,4),Q(14,80,88,5,15,14085375,2.2),Q(14,80,-88,5,25,15130879,1.6),Q(60,30,10,25,-88,16777215,0.8),Be.environment=Te.fromScene(Re,0.02,0.1,1000).texture,Be.add(new Rc(9476280,0.18));let se=new Ec(16777215,1.1);se.position.set(-300,600,800),Be.add(se);let Ee=new xr(12101887,0.75,0,0),it=new xr(11070719,0.75,0,0);if(Be.add(Ee,it),_){let u=new xr(16766362,0.55,0,0),v=new xr(16760944,0.3,0,0);u.position.set(-300,460,760),v.position.set(340,-120,520),Be.add(u,v)}let L=Math.min(8,h.capabilities.getMaxAnisotropy()),Z=(u,v)=>{let b=document.createElement("canvas");return b.width=u,b.height=v,[b,b.getContext("2d")]},ne=(u,v=!0,b=!0)=>{let P=new gc(u);if(v)P.colorSpace=xo;if(P.anisotropy=L,!b)P.generateMipmaps=!1,P.minFilter=Yn;return P},be="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",ye=(u,v)=>`${u} ${v}px ${be}`,Me=(u,v,b,P,ee,re)=>{u.beginPath(),u.roundRect(v,b,P,ee,re)};function ke(u,v,b,P,ee,re){u.save(),u.strokeStyle=ee,u.lineWidth=re,u.lineCap="round";for(let Ie=0;Ie<6;Ie++)u.save(),u.translate(v,b),u.rotate(Ie*Math.PI/3),u.beginPath(),u.moveTo(0,0),u.lineTo(0,-P),u.moveTo(-P*0.3,-P*0.72),u.lineTo(0,-P*0.48),u.lineTo(P*0.3,-P*0.72),u.stroke(),u.restore();u.restore()}let Ae=(u,v,b,P,ee)=>{u.fillStyle=ee,u.beginPath(),u.moveTo(v-P*0.35,b-P*0.45),u.lineTo(v+P*0.5,b),u.lineTo(v-P*0.35,b+P*0.45),u.closePath(),u.fill()},yt=(u,v,b,P,ee)=>{u.fillStyle=ee,u.beginPath(),u.moveTo(v,b-P*0.55),u.lineTo(v+P*0.45,b),u.lineTo(v,b+P*0.55),u.lineTo(v-P*0.45,b),u.closePath(),u.fill()};function $e(u,v=256){let[b,P]=Z(v,v),ee=P.createRadialGradient(v/2,v/2,0,v/2,v/2,v/2);return u.forEach(([re,Ie])=>ee.addColorStop(re,Ie)),P.fillStyle=ee,P.fillRect(0,0,v,v),ne(b,!1)}let De=$e([[0,"rgba(255,255,255,1)"],[0.25,"rgba(255,255,255,.45)"],[0.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),Mt=$e([[0,"rgba(0,0,0,.9)"],[0.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function hn(u,v,b,P){let[ee,re]=Z(u,v);return re.shadowColor="#ffffff",re.shadowBlur=b*0.8,re.strokeStyle="#ffffff",re.lineWidth=3,Me(re,b,b,u-b*2,v-b*2,P),re.stroke(),re.stroke(),ne(ee,!1)}let sn={cardFrame:hn(256,160,16,30),phoneFrame:hn(256,530,12,40),holoFrame:(()=>{let[u,v]=Z(256,512);return v.fillStyle="rgba(255,255,255,.08)",Me(v,4,4,248,504,20),v.fill(),v.strokeStyle="#fff",v.lineWidth=3,v.stroke(),ne(u,!1)})(),roundA:(()=>{let[u,v]=Z(256,154);return v.fillStyle="#000",v.fillRect(0,0,256,154),v.fillStyle="#fff",Me(v,0,0,256,154,30),v.fill(),ne(u,!1)})(),snowMask:(()=>{let[u,v]=Z(256,256);return v.fillStyle="#000",v.fillRect(0,0,256,256),ke(v,128,128,92,"#ffffff",15),ne(u,!1)})(),bar:(()=>{let[u,v]=Z(256,8),b=v.createLinearGradient(0,0,256,0);return b.addColorStop(0,"#8f7dff"),b.addColorStop(1,"#5ee7ff"),v.fillStyle=b,v.fillRect(0,0,256,8),ne(u)})()},os=3.103030303030303;function zo(u){let v=u.createLinearGradient(0,0,204.8,1083);v.addColorStop(0,"#141a33"),v.addColorStop(0.6,"#0a0d1a"),v.addColorStop(1,"#121a33"),u.fillStyle=v,u.fillRect(0,0,512,1083);let b=os;u.fillStyle="#e9edff",u.textBaseline="middle",u.font=ye(600,10*b),u.fillText("9:41",20*b,17*b);for(let P=0;P<4;P++)Me(u,(118+P*4)*b,(18-P*1.4)*b,2.6*b,(2+P*1.4)*b,0.6*b),u.fill();u.strokeStyle="rgba(233,237,255,.7)",u.lineWidth=0.8*b,Me(u,138*b,13.5*b,15*b,7*b,2*b),u.stroke(),Me(u,139.4*b,14.9*b,9.5*b,4.2*b,1.2*b),u.fill(),Me(u,153.6*b,15.8*b,1.2*b,2.4*b,0.5*b),u.fill()}let[ko,Go]=Z(512,1083),ci=ne(ko);function Mr(){let u=Go,v=os;zo(u),u.textBaseline="top",u.fillStyle="rgba(233,237,255,.8)",u.font=ye(600,10*v),u.fillText("Ice Update",16*v,31*v),ke(u,512-18*v,36*v,5*v,"rgba(233,237,255,.8)",1.2*v),u.fillStyle="rgba(233,237,255,.66)",u.fillText("Gold · XAUUSD",16*v,47*v);let b=z[k];if(u.textBaseline="bottom",u.font=ye(600,8*v),u.fillStyle="rgba(233,237,255,.5)",b)u.fillText("Replay of real gold · "+e.dateOf(b.t),16*v,1083-9*v);ci.needsUpdate=!0}let[Ho,Wo]=Z(512,1083),ls=ne(Ho);function Vo(){let u=Wo,v=os;zo(u),u.textBaseline="top",u.fillStyle="#e9edff",u.font=ye(800,20*v),u.fillText("Brokers",16*v,36*v),u.fillStyle="rgba(233,237,255,.66)",u.font=ye(600,10*v),u.fillText("8 trusted brokers",16*v,62*v),ls.needsUpdate=!0}let[Xo,Ps]=Z(512,133),ya=ne(Xo,!0,!1),cs="—",Sr="",Ls="#3ee6a4",Ma=!0,zc=0,[qo,M]=Z(512,512),F=ne(qo,!0,!0);function J(){let u=M;u.clearRect(0,0,512,512),u.textAlign="center",u.textBaseline="middle",u.shadowColor="rgba(255,190,100,.7)",u.shadowBlur=16,u.font="700 25px Inter, system-ui, sans-serif",u.fillStyle="rgba(255,236,200,.9)",u.fillText("GOLD · XAUUSD",256,168),u.font="800 88px Inter, system-ui, sans-serif",u.fillStyle="#fff8ea",u.fillText(cs,256,246),u.font="700 30px Inter, system-ui, sans-serif",u.fillStyle=Ls,u.fillText(Sr,256,312);let v=z[k].b.slice(0,Math.max(2,j)),b=Math.min(...v.map((re)=>re[2])),P=Math.max(...v.map((re)=>re[1])),ee=v.length;u.shadowBlur=12,u.shadowColor=Ls,u.strokeStyle=Ls,u.lineWidth=4,u.lineJoin="round",u.beginPath(),v.forEach((re,Ie)=>{let tt=166+Ie/Math.max(1,z[k].b.length-1)*180,we=392-(re[3]-b)/Math.max(0.01,P-b)*46;Ie?u.lineTo(tt,we):u.moveTo(tt,we)}),u.stroke(),u.shadowBlur=0,F.needsUpdate=!0}function X(){let u=Ps,v=os;if(u.clearRect(0,0,512,133),u.textBaseline="top",u.font=ye(800,22*v),u.fillStyle="#ffffff",u.fillText(cs,16*v,2*v),u.font=ye(600,10*v),u.fillStyle=Ls,u.fillText(Sr,16*v,29*v),ya.needsUpdate=!0,Ma=!1,_)J()}let[q,Pe]=Z(512,680),qe=ne(q),Ce=[],Fe=m.map(([u,v],b)=>{let P=new Image,ee=new Mn(P);return ee.colorSpace=xo,ee.anisotropy=L,P.onload=()=>{ee.needsUpdate=!0;try{h.initTexture(ee)}catch(re){}st()},P.src=E(v),Ce[b]=P,ee});function st(){let u=Pe;u.clearRect(0,0,512,680),Ce.forEach((re,Ie)=>{if(!re||!re.complete||!re.naturalWidth)return;let tt=Ie%2*274.432,we=Math.floor(Ie/2)*179.15306666666666;u.save(),Me(u,tt,we,237.568,142.5408,26),u.clip(),u.drawImage(re,tt,we,237.568,142.5408),u.restore()}),qe.needsUpdate=!0}let[ut,Ct]=Z(512,123),Je=ne(ut,!0,!1),at={e:0,msg:"",dirty:!0};function rn(u=0){let v=Ct,P=s(at.e,0,1.2),ee=n(53,148,P)*3.4133333333333336,re=n(15.5,30,Math.min(1,P))*3.4133333333333336;if(v.clearRect(0,0,512,123),Me(v,256-ee/2,61.5-re/2,ee,re,re/2),v.fillStyle="#000",v.fill(),P>0.55){let Ie=s((P-0.55)/0.4,0,1);v.globalAlpha=Ie,v.textBaseline="middle";let tt=256-ee/2+47.78666666666667;v.fillStyle="#f3c969",v.beginPath(),v.arc(tt,61.5,(2.2+0.6*Math.sin(u*6))*3.4133333333333336,0,Math.PI*2),v.fill(),v.font=ye(700,29.013333333333335),v.fillText(at.msg.startsWith("Gold")?"LIVE":"ICE",tt+20.48,62),v.fillStyle="#ffffff",v.font=ye(600,30.720000000000002),v.textAlign="right",v.fillText(at.msg,256+ee/2-40.96,62),v.textAlign="left",v.globalAlpha=1}Je.needsUpdate=!0,at.dirty=!1}let[Kt,Yt]=Z(384,288),mn=ne(Kt,!0,!1);function Ye(u){let v=z[k];if(!v)return;let b=Yt,P=384,ee=288,re=v.b.slice(0,j),Ie=v.b.length,tt=2.526315789473684,we=1/0,Qe=-1/0;v.b.forEach((qt)=>{we=Math.min(we,qt[2]),Qe=Math.max(Qe,qt[1])});let Ze=(qt)=>6*tt+(Qe-qt)/(Qe-we)*(ee-12*tt),_t=P/Ie;b.clearRect(0,0,P,ee),b.strokeStyle="rgba(255,255,255,.07)",b.lineWidth=2;for(let qt=1;qt<4;qt++)b.beginPath(),b.moveTo(0,ee*qt/4),b.lineTo(P,ee*qt/4),b.stroke();re.forEach(([qt,Dn,Lt,wt],on)=>{let An=on===re.length-1,Nn=An?u:1,Un=_t*on+_t/2,Hi=wt>=qt?"#3ee6a4":"#ff6a86",Gn=Ze(Math.min(qt,wt)),En=Ze(Math.max(qt,wt)),qn=Ze(Lt),ps=Ze(Dn);b.globalAlpha=An?0.4+0.6*Nn:1,b.strokeStyle=b.fillStyle=Hi,b.lineWidth=2,b.beginPath(),b.moveTo(Un,qn),b.lineTo(Un,qn-(qn-ps)*Nn),b.stroke();let ms=Math.max(3,Gn-En)*Nn;b.fillRect(Un-_t*0.32,Gn-ms,_t*0.64,ms),b.globalAlpha=1});let Bt=re[re.length-1][3],an=v.b[0][0],Ht=Bt-an;b.setLineDash([6,6]),b.strokeStyle="rgba(255,255,255,.3)",b.lineWidth=2,b.beginPath(),b.moveTo(0,Ze(Bt)),b.lineTo(P,Ze(Bt)),b.stroke(),b.setLineDash([]),mn.needsUpdate=!0;let yn=V==null?Bt:V;if(cs="$"+(yn+(Bt-yn)*t(u)).toFixed(2),u>=1)V=Bt;if(Sr=(Ht>=0?"▲ +":"▼ ")+Ht.toFixed(2)+" today",Ls=Ht>=0?"#3ee6a4":"#ff6a86",Ma=!0,at.e>0.5&&at.msg.startsWith("Gold"))at.msg="Gold "+cs,at.dirty=!0}let wn=3.4594594594594597,[Gt,Ni]=Z(512,173),gn=ne(Gt);function br(){let u=Ni,v=wn;u.clearRect(0,0,512,173),Me(u,0,0,512,173,14*v),u.fillStyle="rgba(246,246,250,.96)",u.fill(),Me(u,12*v,10*v,30*v,30*v,10*v),u.fillStyle="#6a4cff",u.fill(),Ae(u,27*v,25*v,13*v,"#fff"),u.textBaseline="top",u.fillStyle="#17132a",u.font=ye(600,10.5*v),u.fillText("Lesson 12",52*v,9*v),u.fillStyle="#6a6480",u.font=ye(500,10*v),u.fillText("Support and resistance",52*v,22*v),Me(u,52*v,37*v,84*v,4*v,2*v),u.fillStyle="#e4e1f2",u.fill(),gn.needsUpdate=!0}let[xi,Ui]=Z(512,173),Pt=ne(xi,!0,!1),cn="",Tn=!1,Qt=-1;function tn(u=0){let v=Ui,b=wn;if(v.clearRect(0,0,512,173),Me(v,0,0,512,173,14*b),v.fillStyle="rgba(246,246,250,.96)",v.fill(),Me(v,12*b,10*b,30*b,30*b,10*b),v.fillStyle="#17132a",v.fill(),ke(v,27*b,25*b,8*b,"#fff",1.8*b),v.textBaseline="top",v.fillStyle="#17132a",v.font=ye(600,10.5*b),v.fillText("Ask Ice",52*b,11*b),v.fillStyle="#6a6480",v.font=ye(500,10*b),Tn){v.fillText("Ice is typing",52*b,25*b);let P=52*b+v.measureText("Ice is typing ").width;for(let ee=0;ee<3;ee++){let re=Math.max(0,Math.sin(u*7-ee*0.9));v.globalAlpha=0.4+0.6*re,v.beginPath(),v.arc(P+ee*7*b,31*b-re*2*b,1.7*b,0,Math.PI*2),v.fill()}v.globalAlpha=1}else{let P=cn;while(P.length>1&&v.measureText(P).width>90*b)P=P.slice(0,-1);v.fillText(P,52*b,25*b)}Pt.needsUpdate=!0}function Jn([u,v,b,P,ee]){let[we,Qe]=Z(660,120);Me(Qe,2,2,656,116,36),Qe.fillStyle="rgba(24,26,40,.95)",Qe.fill(),Qe.strokeStyle="rgba(255,255,255,.12)",Qe.lineWidth=2,Qe.stroke(),Me(Qe,24,28,64,64,20),Qe.fillStyle=u,Qe.fill();let Ze=56,_t=60;if(v==="play")Ae(Qe,Ze,_t,26,"#fff");else if(v==="diamond")yt(Qe,Ze,_t,28,"#fff");else ke(Qe,Ze,_t,16,"#fff",4.4);return Qe.textBaseline="alphabetic",Qe.fillStyle="#f1f2ff",Qe.font=ye(600,24),Qe.fillText(b,108,54),Qe.fillStyle="#9aa0c2",Qe.font=ye(500,22),Qe.fillText(P,108,86),Qe.fillStyle="#8a85a0",Qe.font=ye(500,20),Qe.textAlign="right",Qe.fillText(ee,636,44),Qe.textAlign="left",ne(we)}let Ds=R.map(Jn);function Cd(){Mr(),Vo(),br(),tn(),Ye(1),X(),st(),rn(),R.forEach((u,v)=>{let b=Jn(u);Ds[v].image=b.image,Ds[v].needsUpdate=!0,b.dispose()})}if(Cd(),document.fonts&&document.fonts.ready)document.fonts.ready.then(Cd);let hi=(u)=>new nt(6219775).multiplyScalar(u),sg=(u)=>new nt(16761946).multiplyScalar(u),bt={titanium:new kn({color:9211802,metalness:1,roughness:0.3,envMapIntensity:1}),band:new kn({color:1842466,metalness:0.1,roughness:0.6}),backGlass:new kn({color:3882571,metalness:0,roughness:0.48,envMapIntensity:1.05}),bump:new kn({color:3816777,metalness:0,roughness:0.14,envMapIntensity:1.15}),lensRing:new kn({color:10790834,metalness:1,roughness:0.14,envMapIntensity:1.1}),lensGlass:new pr({color:329224,metalness:0,roughness:0.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new kn({color:131587,roughness:0.1,metalness:0,emissive:1120836,emissiveIntensity:0.5}),dark:new kn({color:328967,roughness:0.4,metalness:0}),flash:new Dt({color:new nt(16774108)}),logo:new kn({color:13948896,metalness:1,roughness:0.1,envMapIntensity:1.3,alphaMap:sn.snowMask,alphaTest:0.45}),scrA:new Dt({map:ci}),scrB:new Dt({map:ls,transparent:!0,opacity:0,depthWrite:!1}),price:new Dt({map:ya,transparent:!0,depthWrite:!1}),island:new Dt({map:Je,transparent:!0,depthWrite:!1}),mini:new Dt({map:qe,transparent:!0,opacity:0,depthWrite:!1}),chart:new Dt({map:mn,transparent:!0,depthWrite:!1}),lesson:new Dt({map:gn,transparent:!0,depthWrite:!1}),ask:new Dt({map:Pt,transparent:!0,depthWrite:!1}),bar:new Dt({map:sn.bar,transparent:!0,depthWrite:!1}),glow:new Dt({color:new nt(13221119),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}),glass:new kn({color:0,metalness:0,roughness:0.05,envMapIntensity:1.2,transparent:!0,blending:Wt,depthWrite:!1}),scan:new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new kn({color:15317321,metalness:1,roughness:0.24,envMapIntensity:1.25}),sweep:new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uS:{value:-1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}"})},rg=new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uT:{value:0},uO:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1));
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`}),kc={};[["up",6219775],["dn",16738984]].forEach(([u,v])=>{let b=new nt(v);kc[u]={fill:new Dt({color:b.clone().multiplyScalar(0.9),transparent:!0,opacity:0.22,blending:Wt,depthWrite:!1}),edge:new fa({color:b.clone().multiplyScalar(1.6),transparent:!0,opacity:0.9,blending:Wt,depthWrite:!1}),wick:new Dt({color:b.clone().multiplyScalar(1.3),transparent:!0,opacity:0.85,blending:Wt,depthWrite:!1})}});let Yo={up:new kn({color:3136668,emissive:3136668,emissiveIntensity:0.45,roughness:0.35,metalness:0.25}),dn:new kn({color:15751039,emissive:15751039,emissiveIntensity:0.45,roughness:0.35,metalness:0.25})},$n=1600,Ke={pos:new Float32Array($n*3),vel:new Float32Array($n*3),col:new Float32Array($n*3),size:new Float32Array($n),alpha:new Float32Array($n),life:new Float32Array($n),max:new Float32Array($n),drag:new Float32Array($n),grav:new Float32Array($n),s0:new Float32Array($n),kind:new Float32Array($n),head:0,dirtyCol:!1},Ns=new jt,Ln={v:new rt(Ke.vel,3),p:new rt(Ke.pos,3),c:new rt(Ke.col,3),s:new rt(Ke.size,1),a:new rt(Ke.alpha,1)};Object.values(Ln).forEach((u)=>u.setUsage(ca)),Ke.vel=Ln.v.array,Ke.pos=Ln.p.array,Ke.col=Ln.c.array,Ke.size=Ln.s.array,Ke.alpha=Ln.a.array,Ns.setAttribute("position",Ln.p),Ns.setAttribute("color",Ln.c),Ns.setAttribute("size",Ln.s),Ns.setAttribute("alpha",Ln.a),Ns.setAttribute("vel",Ln.v);let Gc=`attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;uniform float uRef;uniform float uFY;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;if(uRef>.5){float hh=position.y-uFY;vA*=hh>0.?exp(-hh/240.)*.4:0.;}if(vA<.015){gl_PointSize=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(90.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,Hc=`varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`,Us=new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uD:{value:et},uRes:{value:new fe(800,1600)},uSt:{value:0.055},uRef:{value:0},uFY:{value:0}},vertexShader:Gc,fragmentShader:Hc}),Id=new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uD:Us.uniforms.uD,uRes:Us.uniforms.uRes,uSt:Us.uniforms.uSt,uRef:{value:1},uFY:{value:0}},vertexShader:Gc,fragmentShader:Hc}),Sa=new rs(Ns,Us);Sa.frustumCulled=!1,Sa.renderOrder=50,Sa.visible=!1,Be.add(Sa);let Fi=new rs(Ns,Id);Fi.frustumCulled=!1,Fi.renderOrder=49,Fi.matrixAutoUpdate=!1,Fi.visible=!1,Be.add(Fi);let hs={gold:[1,0.78,0.35],cyan:[0.37,0.9,1],violet:[0.62,0.52,1],pink:[1,0.42,0.66],white:[1,1,1],green:[0.2,0.95,0.6],instagram:[1,0.3,0.55],facebook:[0.2,0.55,1],youtube:[1,0.25,0.25],whatsapp:[0.2,0.9,0.45],telegram:[0.25,0.7,1]};function wr(u,v,b,P,ee,re,Ie,tt,we,Qe=2,Ze=0,_t=1.5,Bt=0){let an=Ke.head;Ke.head=(Ke.head+1)%$n;let Ht=an*3;Ke.pos[Ht]=u,Ke.pos[Ht+1]=v,Ke.pos[Ht+2]=b,Ke.vel[Ht]=P,Ke.vel[Ht+1]=ee,Ke.vel[Ht+2]=re,Ke.col[Ht]=we[0]*_t,Ke.col[Ht+1]=we[1]*_t,Ke.col[Ht+2]=we[2]*_t,Ke.life[an]=0,Ke.max[an]=Ie,Ke.drag[an]=Qe,Ke.grav[an]=Ze,Ke.s0[an]=tt,Ke.size[an]=tt,Ke.alpha[an]=0,Ke.kind[an]=Bt,Ke.dirtyCol=!0}function vi(u,v,b={}){if(l)return;let{speed:P=320,life:ee=[0.6,1.3],size:re=[2.5,6],pal:Ie=["gold","cyan","violet"],drag:tt=2.4,grav:we=160,hdr:Qe=1.5}=b,Ze=We?Math.ceil(v*0.4):v;for(let _t=0;_t<Ze;_t++){let Bt=Math.random()*2-1,an=Math.random()*Math.PI*2,Ht=Math.sqrt(1-Bt*Bt),yn=P*(0.35+Math.random()*0.65);wr(u.x,u.y,u.z,Ht*Math.cos(an)*yn,Bt*yn,Ht*Math.sin(an)*yn,n(ee[0],ee[1],Math.random()),n(re[0],re[1],Math.random())*B,hs[Ie[Math.random()*Ie.length|0]],tt,we,Qe)}}function ag(u){let v=0;for(let b=0;b<$n;b++){if(Ke.max[b]<=0)continue;v++,Ke.life[b]+=u;let P=Ke.life[b]/Ke.max[b],ee=b*3;if(P>=1){Ke.max[b]=0,Ke.alpha[b]=0,Ke.size[b]=0,Ke.vel[ee]=Ke.vel[ee+1]=Ke.vel[ee+2]=0;continue}let re=Math.exp(-Ke.drag[b]*u);if(Ke.vel[ee]*=re,Ke.vel[ee+1]=Ke.vel[ee+1]*re-Ke.grav[b]*u,Ke.vel[ee+2]*=re,Ke.pos[ee]+=Ke.vel[ee]*u,Ke.pos[ee+1]+=Ke.vel[ee+1]*u,Ke.pos[ee+2]+=Ke.vel[ee+2]*u,Ke.kind[b]===1)Ke.alpha[b]=Math.min(1,P*5)*(0.45+0.45*P)*Math.min(1,(1-P)*7),Ke.size[b]=Ke.s0[b]*(1+P*0.5);else Ke.alpha[b]=Math.min(1,P*12)*Math.pow(1-P,1.4),Ke.size[b]=Ke.s0[b]*(1-P*0.45)}if(v)Ln.v.needsUpdate=!0,Ln.p.needsUpdate=!0,Ln.s.needsUpdate=!0,Ln.a.needsUpdate=!0;if(Ke.dirtyCol)Ln.c.needsUpdate=!0,Ke.dirtyCol=!1;if(Sa.visible=v>0,Fi.visible=v>0&&!We,Fi.visible)Fi.matrix.copy(ba),Fi.matrixWorldNeedsUpdate=!0,Id.uniforms.uFY.value=Ve}let Wc={uT:{value:0},uW:{value:new en(-9,-9,-9,-9)}},Zo=new ze(new $t(7000,7000),new Xt({transparent:!0,depthWrite:!1,uniforms:Wc,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float uT;uniform vec4 uW;varying vec3 vW;void main(){float d=length(vW.xz);
      vec2 g=vW.xz/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));
      float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){wave+=exp(-pow((d-age*620.)/55.,2.))*(1.-age/2.4);}}
      vec3 lc=mix(vec3(.56,.49,1.),vec3(.37,.9,1.),.5+.5*sin(vW.x*.004+vW.z*.003));
      vec3 col=vec3(.005,.005,.012)+vec3(.05,.047,.09)*exp(-d*d/90000.)+lc*line*fl*(.2+wave*1.8)+lc*wave*fl*.1;
      gl_FragColor=vec4(col,max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}`}));Zo.rotation.x=-Math.PI/2,Zo.renderOrder=1,Be.add(Zo);let ba=new Ft,nn=new In;Be.add(nn);let Vc=[],Jo=[],ot=(u)=>(Jo.push(u),u),Vt=(u)=>(Jo.push(u),u);function wa(u,v,b,P){let ee=document.createElement("canvas");ee.width=u,ee.height=v;let re=ee.getContext("2d");b(re,u,v);let Ie=re.getImageData(0,0,u,v).data,tt=re.createImageData(u,v),we=tt.data,Qe=(Ze,_t)=>Ie[(Math.min(v-1,Math.max(0,_t))*u+(Ze+u)%u)*4]/255;for(let Ze=0;Ze<v;Ze++)for(let _t=0;_t<u;_t++){let Bt=(Qe(_t+1,Ze)-Qe(_t-1,Ze))*P,an=(Qe(_t,Ze+1)-Qe(_t,Ze-1))*P,Ht=Math.hypot(Bt,an,1),yn=(Ze*u+_t)*4;we[yn]=(-Bt/Ht*0.5+0.5)*255,we[yn+1]=(an/Ht*0.5+0.5)*255,we[yn+2]=(1/Ht*0.5+0.5)*255,we[yn+3]=255}return re.putImageData(tt,0,0),ne(ee,!1)}function Pd(u,v,b,P,ee){u.save(),u.translate(v,v),u.fillStyle="#dcdcdc",u.font=`800 ${ee}px Arial, sans-serif`,u.textAlign="center",u.textBaseline="middle";for(let re=0;re<P.length;re++)u.save(),u.rotate(re/P.length*Math.PI*2),u.translate(0,-b),u.fillText(P[re],0,0),u.restore();u.restore()}function Ld(u,v,b,P,ee){for(let re=0;re<P;re++){let Ie=re/P*Math.PI*2;u.fillStyle="#b4b4b4",u.beginPath(),u.arc(v+Math.cos(Ie)*b,v+Math.sin(Ie)*b,ee,0,7),u.fill()}}let Dd=null,og=()=>Dd||(Dd={front:wa(640,640,(u,v)=>{let b=v/2;u.fillStyle="#000",u.fillRect(0,0,v,v),u.save(),u.translate(b,b);for(let P=0;P<200;P++)u.rotate(Math.PI/100),u.fillStyle=P%2?"#161616":"#030303",u.fillRect(0,-1.3,b*0.7,2.6);u.restore(),u.filter="blur(1px)",u.strokeStyle="#a0a0a0",u.lineWidth=5,u.beginPath(),u.arc(b,b,b*0.71,0,7),u.stroke(),Ld(u,b,b*0.955,90,4),Pd(u,b,b*0.835,"ICE UPDATE • FREE TRADING LESSONS • REAL GOLD • ",33)},6),back:wa(640,640,(u,v)=>{let b=v/2;u.fillStyle="#000",u.fillRect(0,0,v,v),u.save(),u.translate(b,b);for(let P=0;P<48;P++)u.rotate(Math.PI/24),u.fillStyle="#121212",u.beginPath(),u.moveTo(0,0),u.lineTo(b*0.7,-6),u.lineTo(b*0.7,6),u.fill();u.restore(),u.filter="blur(1.2px)",u.fillStyle="#e6e6e6",u.textAlign="center",u.textBaseline="middle",u.font="700 270px Georgia, serif",u.fillText("❄",b,b*0.96),u.strokeStyle="#a0a0a0",u.lineWidth=5,u.beginPath(),u.arc(b,b,b*0.71,0,7),u.stroke(),Ld(u,b,b*0.955,90,4),Pd(u,b,b*0.835,"LEARN • PRACTISE • GROW • ICE UPDATE • ",33)},6),edge:wa(1024,8,(u,v,b)=>{for(let P=0;P<v;P++){let ee=128+127*Math.sin(P/v*Math.PI*2*150);u.fillStyle=`rgb(${ee},${ee},${ee})`,u.fillRect(P,0,1,b)}},3)}),Nd=null,lg=()=>Nd||(Nd={face:wa(256,256,(u,v)=>{u.fillStyle="#000",u.fillRect(0,0,v,v),u.filter="blur(1.5px)",u.fillStyle="#fff",u.beginPath(),u.arc(128,128,126,0,7),u.fill(),u.fillStyle="#1a1a1a",u.beginPath(),u.arc(128,128,110,0,7),u.fill(),u.strokeStyle="#707070",u.lineWidth=3,u.beginPath(),u.arc(128,128,101,0,7),u.stroke();for(let b=0;b<48;b++){let P=b/48*Math.PI*2;u.fillStyle="#888",u.beginPath(),u.arc(128+Math.cos(P)*93,128+Math.sin(P)*93,2.2,0,7),u.fill()}u.fillStyle="#f0f0f0",u.textAlign="center",u.textBaseline="middle",u.font="700 88px Georgia, serif",u.fillText("❄",128,112),u.font="800 34px Arial, sans-serif",u.fillText("ICE",128,178)},5),edge:wa(512,8,(u,v,b)=>{for(let P=0;P<v;P++){let ee=128+127*Math.sin(P/v*Math.PI*2*90);u.fillStyle=`rgb(${ee},${ee},${ee})`,u.fillRect(P,0,1,b)}},3)}),un=(u,v)=>(u.add(v),Vc.push(v),v);function $o(u,v,b){let P=new pa,ee=-u/2,re=-v/2;return P.moveTo(ee+b,re),P.lineTo(ee+u-b,re),P.absarc(ee+u-b,re+b,b,-Math.PI/2,0,!1),P.lineTo(ee+u,re+v-b),P.absarc(ee+u-b,re+v-b,b,0,Math.PI/2,!1),P.lineTo(ee+b,re+v),P.absarc(ee+b,re+v-b,b,Math.PI/2,Math.PI,!1),P.lineTo(ee,re+b),P.absarc(ee+b,re+b,b,Math.PI,Math.PI*1.5,!1),P}function cg(u,v,b){let P=new Eo($o(u,v,b),14),ee=P.attributes.position,re=P.attributes.uv;for(let Ie=0;Ie<ee.count;Ie++)re.setXY(Ie,ee.getX(Ie)/u+0.5,ee.getY(Ie)/v+0.5);return re.needsUpdate=!0,P}let _n,dn,ni,Ta,us=[],Ut={},Aa,Ko=[],Tr=null,Fs,Os,ui,Ar=[],Xc=[],BM=[],Bs=[],zs=null,yi=null,Qo=[],Kn=null,Er=null,qc=140,Ud=24,Ea=[],Ra=!1,ks=null,Rr=null,Gs=null,Fd=[],Hs,Ca,Ia,Pa,Cr,La,jo,Oi,Ws,Bi,Vs=20,Od=60,Bd=Array.from({length:Od},()=>({p:new N,v:new N,r:new N,w:new N,age:9,life:0,fy:0}));function zd(){Vc.forEach((_e)=>_e.parent&&_e.parent.remove(_e)),Vc=[],Jo.forEach((_e)=>_e.dispose&&_e.dispose()),Jo=[],B=Math.min(Se/390,he/800,1.6),K=172*B,ue=356*B,xe=15*B,Ne=3.5*B,Ge=30*B,Tt=xe/2,nn.position.y=he*0.03,Ve=nn.position.y-ue/2-80*B,ba.makeTranslation(0,Ve,0).multiply(new Ft().makeScale(1,-1,1)).multiply(new Ft().makeTranslation(0,-Ve,0)),Zo.position.y=Ve,_n=un(nn,new In),_n.rotation.order="XZY",dn=new In,_n.add(dn);let u=4*B,v=ot(new dr($o(K,ue,Ge),{depth:xe-2*u,bevelEnabled:!0,bevelThickness:u,bevelSize:Ne,bevelOffset:-Ne,bevelSegments:5,curveSegments:14}));v.translate(0,0,-(xe-2*u)/2),Ta=new ze(v,[bt.backGlass,bt.titanium]),dn.add(Ta);let b=ot(new Zn(1.4*B,1.3*B,xe*0.62)),P=ot(new Zn(1.3*B,1.4*B,xe*0.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([_e,pt])=>{let H=new ze(b,bt.band);H.position.set(_e*(K/2+0.05*B),pt*(ue/2-46*B),0),dn.add(H)}),[[-1,-1],[1,-1]].forEach(([_e,pt])=>{let H=new ze(P,bt.band);H.position.set(_e*(K/2-34*B),pt*(ue/2+0.05*B),0),dn.add(H)});let ee=(_e,pt,H)=>{let ge=new ze(ot(new Bo(2.4*B,_e*B,5.5*B,2,1*B)),bt.titanium);ge.position.set(pt,H,0),dn.add(ge)};ee(32,K/2+0.5*B,ue*0.16),ee(22,-K/2-0.5*B,ue*0.26),ee(22,-K/2-0.5*B,ue*0.14),ee(12,-K/2-0.5*B,ue*0.36);let re=new ze(ot(new Bo(14*B,1.2*B,4*B,2,0.5*B)),bt.dark);re.position.set(0,-ue/2+0.2*B,0),dn.add(re);let Ie=ot(new Pi(0.9*B,0.9*B,1.2*B,10));for(let _e=0;_e<6;_e++){let pt=new ze(Ie,bt.dark);pt.position.set((18+_e*3.4)*B,-ue/2+0.2*B,0),dn.add(pt);let H=pt.clone();H.position.x*=-1,dn.add(H)}let tt=K-2*Ne,we=ue-2*Ne,Qe=Ge-Ne,Ze=ot(cg(tt,we,Qe)),_t=(_e)=>ue/2-Ne-_e*B;Ut.A=new ze(Ze,bt.scrA),Ut.A.position.z=Tt+0.2*B,dn.add(Ut.A),Ut.B=new ze(Ze,bt.scrB),Ut.B.position.z=Tt+0.3*B,Ut.B.renderOrder=2,dn.add(Ut.B);let Bt=tt*133/512;Ut.price=new ze(ot(new $t(tt,Bt)),bt.price),Ut.price.position.set(0,_t(60)-Bt/2,Tt+0.35*B),Ut.price.renderOrder=2,dn.add(Ut.price);let an=tt*0.84*680/512;Ut.mini=new ze(ot(new $t(tt*0.84,an)),bt.mini),Ut.mini.position.set(0,_t(84)-an/2,Tt+0.4*B),Ut.mini.renderOrder=3,dn.add(Ut.mini),Ut.island=new ze(ot(new $t(150*B,36*B)),bt.island),Ut.island.position.set(0,_t(17),Tt+0.45*B),Ut.island.renderOrder=4,dn.add(Ut.island),Ut.scan=new ze(Ze,bt.scan),Ut.scan.position.z=Tt+0.5*B,Ut.scan.renderOrder=5,dn.add(Ut.scan),Ut.glow=new ze(Ze,bt.glow),Ut.glow.position.z=Tt+0.55*B,Ut.glow.renderOrder=5,dn.add(Ut.glow),Ut.glass=new ze(Ze,bt.glass),Ut.glass.position.z=Tt+1.9*B,Ut.glass.renderOrder=12,dn.add(Ut.glass),Ut.sweep=new ze(Ze,bt.sweep),Ut.sweep.position.z=Tt+2*B,Ut.sweep.renderOrder=13,dn.add(Ut.sweep),us=[["chart",152,114,161,bt.chart],["lesson",148,50,253.5,bt.lesson],["ask",148,50,311.5,bt.ask]].map(([_e,pt,H,ge,pe],dt)=>{let St=pt*B,zt=H*B,kt=new In;kt.position.set(0,_t(ge),Tt+(0.8+dt*0.25)*B);let Hn=new ze(ot(new $t(St,zt)),pe);Hn.renderOrder=6+dt,kt.add(Hn),_n.add(kt);let Wn=null;if(dt)Wn=new ze(ot(new $t(St*1.15,zt*1.5)),Vt(new Dt({map:Mt,transparent:!0,opacity:0,depthWrite:!1}))),Wn.position.set(0,_t(ge)-4*B,Tt+0.42*B),Wn.renderOrder=3,_n.add(Wn);return{grp:kt,mesh:Hn,w:St,h:zt,shadow:Wn,i:dt}});let Ht=84*B,yn=ot(new $t(Ht,4*B));yn.translate(Ht/2,0,0),Aa=new ze(yn,bt.bar),Aa.position.set(-74*B+52*B,25*B-39*B,0.3*B),Aa.renderOrder=10,us[1].grp.add(Aa);let qs=-xe/2,qt=new In;qt.position.set(K/2-47*B,ue/2-47*B,qs),dn.add(qt);let Dn=ot(new dr($o(70*B,70*B,22*B),{depth:1.2*B,bevelEnabled:!0,bevelThickness:1.4*B,bevelSize:1.4*B,bevelOffset:-1.4*B,bevelSegments:4,curveSegments:12}));Dn.translate(0,0,-2.6*B),qt.add(new ze(Dn,bt.bump));let Lt=-4*B,wt=ot(new Pi(10.5*B,10.5*B,2.4*B,40));wt.rotateX(Math.PI/2);let on=ot(new Ii(8.3*B,40)),An=ot(new Ii(3.4*B,28)),Nn=ot(new Ii(3*B,24)),Un=ot(new Ii(1*B,12));[[12,12],[-14,12],[12,-14]].forEach(([_e,pt])=>{let H=new ze(wt,bt.lensRing);H.position.set(_e*B,pt*B,Lt-1.2*B),qt.add(H);let ge=new ze(on,bt.lensGlass);ge.position.set(_e*B,pt*B,Lt-2.45*B),ge.rotation.y=Math.PI,qt.add(ge);let pe=new ze(An,bt.pupil);pe.position.set(_e*B,pt*B,Lt-2.5*B),pe.rotation.y=Math.PI,qt.add(pe)});let Hi=new ze(ot(new Ii(3.6*B,24)),bt.flash);Hi.position.set(-14*B,-6*B,Lt-0.1*B),Hi.rotation.y=Math.PI,qt.add(Hi);let Gn=new ze(Nn,bt.dark);Gn.position.set(-14*B,-18*B,Lt-0.1*B),Gn.rotation.y=Math.PI,qt.add(Gn);let En=new ze(Un,bt.dark);En.position.set(-1*B,-1*B,Lt-0.1*B),En.rotation.y=Math.PI,qt.add(En);let qn=new ze(ot(new $t(42*B,42*B)),bt.logo);qn.position.set(0,-14*B,qs-0.15*B),qn.rotation.y=Math.PI,dn.add(qn),ni=un(Be,dn.clone(!0)),ni.matrixAutoUpdate=!1,ni.visible=!We,Cr=un(Be,new ze(ot(new $t(K*2.2,K*0.9)),Vt(new Dt({map:Mt,transparent:!0,opacity:0.6,depthWrite:!1})))),Cr.rotation.x=-Math.PI/2,Cr.position.set(0,Ve+0.5,0),Cr.renderOrder=3,La=un(Be,new ze(ot(new $t(K*3.4,K*1.4)),Vt(new Dt({map:De,color:new nt(10463487).multiplyScalar(0.35),transparent:!0,opacity:0.8,blending:Wt,depthWrite:!1})))),La.rotation.x=-Math.PI/2,La.position.set(0,Ve+0.8,0),La.renderOrder=4;let ps=he*1.5,ms=K*1.9;jo=un(Be,new ze(ot(new bo(ms,ps,48,1,!0)),Vt(new Xt({transparent:!0,depthWrite:!1,blending:Wt,side:Xn,uniforms:{uO:{value:1},uH:{value:ps}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),jo.position.set(0,Ve+ps/2,-40*B),jo.renderOrder=8;let Fr=300,Mi=new Float32Array(Fr*3),gs=new Float32Array(Fr);for(let _e=0;_e<Fr;_e++)Mi[_e*3]=(Math.random()-0.5)*Se*1.2,Mi[_e*3+1]=Ve+Math.random()*he*1.4,Mi[_e*3+2]=(Math.random()-0.5)*900,gs[_e]=Math.random();let _s=ot(new jt);_s.setAttribute("position",new rt(Mi,3)),_s.setAttribute("seed",new rt(gs,1)),Oi=un(Be,new rs(_s,Vt(new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uT:{value:0},uF:{value:new N(0,0,0)},uFS:{value:0},uS:{value:1.6*et},uFY:{value:Ve},uHt:{value:he*1.4},uR:{value:ms},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),Oi.frustumCulled=!1,Oi.renderOrder=9;let xs=9,Or=new Float32Array(xs*3),Ys=new Float32Array(xs);for(let _e=0;_e<xs;_e++)Or[_e*3]=(_e%2?1:-1)*Se*(0.25+Math.random()*0.35),Or[_e*3+1]=(Math.random()-0.3)*he*0.9,Or[_e*3+2]=450+Math.random()*350,Ys[_e]=Math.random();let vs=ot(new jt);vs.setAttribute("position",new rt(Or,3)),vs.setAttribute("seed",new rt(Ys,1)),Ws=un(Be,new rs(vs,Vt(new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uT:{value:0},uS:{value:70*et},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),Ws.frustumCulled=!1,Ws.renderOrder=40;let ll=Math.max(Se,he)*1.1;if(Ia=un(nn,new ze(ot(new $t(ll,ll)),Vt(new Dt({map:De,color:new nt(6969560).multiplyScalar(0.42),transparent:!0,opacity:0.8,blending:Wt,depthWrite:!1})))),Ia.position.z=-320*B,Pa=un(nn,new ze(ot(new $t(K/0.906,ue/0.955)),Vt(new Dt({map:sn.phoneFrame,color:hi(1.3),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})))),Pa.position.z=30*B,Ko=[],Tr=null,Fs=Os=ui=null,G){let _e=G.b.slice(-16),pt=_e.length,H=1/0,ge=-1/0;_e.forEach((Cn)=>{H=Math.min(H,Cn[2]),ge=Math.max(ge,Cn[1])}),U=190*B;let pe=U/(ge-H),dt=ue-50*B,St=dt/pt,zt=Math.min(15*B,St*0.7),kt=8*B;Fs=new ze(Ze,Vt(new Dt({map:De,color:hi(0.8),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}))),Fs.position.z=Tt+1*B,Fs.renderOrder=13,_n.add(Fs),Os=new ze(ot(new $t(K-26*B,dt)),Vt(new Dt({map:sn.holoFrame,color:hi(0.8),transparent:!0,opacity:0,blending:Wt,depthWrite:!1,side:Xn}))),Os.renderOrder=14,_n.add(Os);let Hn=ot(new Zn(1,1,1)),Wn=ot(new vc(Hn));_e.forEach(([Cn,Ms,Ss,zr],ff)=>{let mh=zr>=Cn?kc.up:kc.dn,Lg=(Math.min(Cn,zr)-H)*pe,pf=Math.max(3*B,Math.abs(zr-Cn)*pe),Dg=Math.max(2,(Ms-Ss)*pe),kr=new In;kr.position.set(0,St*(ff+0.5)-dt/2,Tt+1*B),kr.scale.z=0.001,kr.visible=!1;let Gr=new ze(Hn,mh.fill);Gr.scale.set(zt,zt,pf),Gr.position.z=kt+Lg+pf/2,Gr.renderOrder=15;let ul=new So(Wn,mh.edge);ul.scale.copy(Gr.scale),ul.position.copy(Gr.position),ul.renderOrder=16;let dl=new ze(Hn,mh.wick);dl.scale.set(1.6*B,1.6*B,Dg),dl.position.z=kt+((Ms+Ss)/2-H)*pe,dl.renderOrder=15,kr.add(Gr,ul,dl),_n.add(kr);let mf={grp:kr,i:ff,top:kt+(Ms-H)*pe,up:zr>=Cn,g:0,popped:!1};if(Ko.push(mf),Ms===ge)Tr=mf});let Ks=120,Br=new Float32Array(Ks*3),Xa=new Float32Array(Ks);for(let Cn=0;Cn<Ks;Cn++)Br[Cn*3]=(Math.random()-0.5)*(tt-20*B),Br[Cn*3+1]=(Math.random()-0.5)*(ue-60*B),Xa[Cn]=Math.random();let Qs=ot(new jt);Qs.setAttribute("position",new rt(Br,3)),Qs.setAttribute("seed",new rt(Xa,1)),ui=new rs(Qs,Vt(new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uT:{value:0},uH:{value:U},uZ0:{value:Tt+2*B},uOp:{value:0},uS:{value:2.6*B*et},uC:{value:hi(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),ui.frustumCulled=!1,ui.visible=!1,ui.renderOrder=17,_n.add(ui),r("hiv").textContent="$"+ge.toFixed(2),r("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${e.dateOf(G.t)}.`}Nt=Math.min(330,Se*0.86);let cl=Nt*120/660;Xc=Ds.map((_e,pt)=>{let H=un(nn,new ze(ot(new $t(Nt,cl)),Vt(new Dt({map:_e,transparent:!0,opacity:0,depthWrite:!1}))));return H.renderOrder=30+pt,H.visible=!1,{m:H,i:pt}}),vt=116*B,mt=vt*0.6,Xe=Math.min(140*B,Se*0.33),Ar=m.map(([_e,pt,H],ge)=>{let pe=un(nn,new In);pe.visible=!1,pe.rotation.order="YXZ";let dt=new ze(ot(new $t(vt/0.875,mt/0.8)),Vt(new Dt({map:sn.cardFrame,color:hi(1.2),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})));dt.position.z=-0.6*B,pe.add(dt);let St=new ze(ot(new $t(vt,mt)),Vt(new Dt({map:Fe[ge],alphaMap:sn.roundA,transparent:!0})));return St.userData.url=H,pe.add(St),{grp:pe,card:St,glow:dt,i:ge,n:_e,u:H}}),Hs=un(nn,new ze(ot(new ma(Xe*1.2,0.8*B,8,200)),Vt(new Dt({color:hi(1.3),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})))),Hs.rotation.x=Math.PI/2,Ca=un(nn,new ze(ot(new $t(Xe*3.4,Xe*3.4)),Vt(new Dt({map:De,color:hi(0.3),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})))),Ca.rotation.x=-Math.PI/2,Bs=[];for(let _e=0;_e<8;_e++){let pt=_e%3!==1,H=(16+_e*7%20)*B,ge=9*B,pe=un(nn,new In);pe.add(new ze(ot(new Zn(ge,H,ge)),pt?Yo.up:Yo.dn),new ze(ot(new Zn(1.5*B,H+14*B,1.5*B)),pt?Yo.up:Yo.dn)),Bs.push({grp:pe,i:_e,col:pt?hs.green:hs.pink,sp:0.7+_e%3*0.15,yo:(_e*37%60-30)*B,hist:[]})}let ys=8*Vs,Zs=ot(new jt);yi={p:new rt(new Float32Array(ys*3),3),c:new rt(new Float32Array(ys*3),3),s:new rt(new Float32Array(ys),1),a:new rt(new Float32Array(ys),1)},Object.values(yi).forEach((_e)=>_e.setUsage(ca)),Bs.forEach((_e)=>{for(let pt=0;pt<Vs;pt++){let H=(_e.i*Vs+pt)*3;yi.c.array[H]=_e.col[0]*1.3,yi.c.array[H+1]=_e.col[1]*1.3,yi.c.array[H+2]=_e.col[2]*1.3}}),Zs.setAttribute("position",yi.p),Zs.setAttribute("color",yi.c),Zs.setAttribute("size",yi.s),Zs.setAttribute("alpha",yi.a),zs=un(Be,new rs(Zs,Vt(new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uD:{value:et}},vertexShader:Gc,fragmentShader:Hc})))),zs.frustumCulled=!1,zs.renderOrder=45,Qo=[0,1,2].map(()=>{let _e=un(nn,new ze(ot(new ma(1,0.012,8,96)),Vt(new Dt({color:hi(2),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}))));return _e.visible=!1,_e}),ks=un(nn,new ze(ot(new $t(1,1)),Vt(new Dt({map:De,color:new nt(1,0.96,1).multiplyScalar(1.2),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})))),ks.position.z=60*B,ks.renderOrder=60;let Wa=Math.min(Se,he)*1.9;Rr=un(nn,new ze(ot(new $t(Wa,Wa)),rg)),Rr.position.z=-140*B,Rr.renderOrder=-2;let di=ot(new jt);di.setAttribute("position",new rt(new Float32Array(72),3)),di.attributes.position.setUsage(ca),Gs=new So(di,Vt(new fa({color:hi(1.6),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}))),Gs.frustumCulled=!1,Gs.renderOrder=11,_n.add(Gs),Fd=[0,1,2].map(()=>{let _e=new ze(ot(new Ao(K*0.47,K*0.5,72)),Vt(new Dt({color:hi(1.3),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})));return _e.position.z=Tt+1.5*B,_e.renderOrder=14,_e.visible=!1,_n.add(_e),_e});let Va=lg(),Js=Vt(bt.coin.clone()),$s=Vt(bt.coin.clone());if(Js.normalMap=Va.edge,$s.normalMap=Va.face,$s.roughness=0.2,Bi=un(nn,new fc(ot(new Pi(1,1,0.16,48)),[Js,$s,$s],Od)),Bi.instanceMatrix.setUsage(ca),Bi.visible=!1,Bi.frustumCulled=!1,_){if(dn.traverse((Ss)=>Ss.layers.set(1)),ni)ni.traverse((Ss)=>Ss.layers.set(1));let _e=Math.min(Se*0.32,136*B),pt=_e*0.17;qc=_e,Ud=pt,Kn=un(_n,new In);let H=og(),ge=Vt(new pr({color:14921029,metalness:1,roughness:0.26,envMapIntensity:0.95,clearcoat:0.15,clearcoatRoughness:0.35})),pe=Vt(ge.clone());pe.side=Xn,pe.roughness=0.2;let dt=Vt(ge.clone());dt.normalMap=H.front,dt.roughness=0.32;let St=Vt(ge.clone());St.normalMap=H.back,St.roughness=0.32;let zt=Vt(ge.clone());zt.normalMap=H.edge,zt.roughness=0.22;let kt=new ze(ot(new Pi(_e,_e,pt*0.7,180,1,!0)),zt);kt.rotation.x=Math.PI/2,Kn.add(kt);let Hn=ot(new To([[_e*0.85,0],[_e*0.872,pt*0.12],[_e*0.93,pt*0.165],[_e*0.985,pt*0.13],[_e,pt*0.05],[_e,0]].map(([Ss,zr])=>new fe(Ss,zr)),180)),Wn=new ze(Hn,pe);Wn.rotation.x=Math.PI/2,Wn.position.z=pt*0.35,Kn.add(Wn);let Ks=new ze(Hn,pe);Ks.rotation.x=-Math.PI/2,Ks.position.z=-pt*0.35,Kn.add(Ks);let Br=ot(new Ii(_e*0.86,160)),Xa=new ze(Br,dt);Xa.position.z=pt*0.35,Kn.add(Xa);let Qs=new ze(Br,St);Qs.position.z=-pt*0.35,Qs.rotation.y=Math.PI,Kn.add(Qs);let Cn=new ze(ot(new $t(_e*1.3,_e*1.3)),Vt(new Dt({map:F,transparent:!0,depthWrite:!1,toneMapped:!1})));Cn.position.z=pt*0.35+0.7*B,Cn.renderOrder=6,Kn.add(Cn);let Ms=new ze(ot(new Pi(_e,_e,pt,32)),Vt(new Dt({visible:!1})));Ms.rotation.x=Math.PI/2,Kn.add(Ms),Ta=Ms,Er=un(Be,Kn.clone(!0)),Er.matrixAutoUpdate=!1,Er.visible=!We,J()}let Wi=46*B,hl=ot(new dr($o(Wi,Wi,Wi*0.24),{depth:6*B,bevelEnabled:!0,bevelThickness:2*B,bevelSize:2*B,bevelSegments:4,curveSegments:10})),ph=ot(new $t(Wi,Wi));hl.translate(0,0,-3*B),Ea=O.map((_e,pt)=>{let H=un(nn,new In);H.visible=!1;let ge=new ze(hl,Vt(new pr({color:new nt(_e.color).multiplyScalar(0.6),metalness:0.25,roughness:0.3,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.15}))),pe=new ze(ph,Vt(new pr({map:hg(_e),roughness:0.2,metalness:0,clearcoat:1,clearcoatRoughness:0.03,transparent:!0,envMapIntensity:0.9})));pe.position.z=5.3*B,ge.userData.url=pe.userData.url=_e.url,H.add(ge,pe);let dt=un(Be,H.clone(!0));return dt.matrixAutoUpdate=!1,dt.visible=!1,{k:_e.k,url:_e.url,grp:H,side:ge,face:pe,mir:dt,a:0,t0:0,popped:!1}}),ef()}function hg(u){let v=document.createElement("canvas");v.width=v.height=256;let b=v.getContext("2d"),P=ne(v),ee=(Ie)=>{if(b.clearRect(0,0,256,256),b.save(),Me(b,0,0,256,256,60),b.clip(),u.bg.indexOf("gradient")>=0){let we=b.createLinearGradient(0,256,256,0);[["#feda75",0],["#fa7e1e",0.25],["#d62976",0.5],["#962fbf",0.75],["#4f5bd5",1]].forEach(([Qe,Ze])=>we.addColorStop(Ze,Qe)),b.fillStyle=we}else b.fillStyle=u.bg;b.fillRect(0,0,256,256);let tt=b.createLinearGradient(0,0,0,256);if(tt.addColorStop(0,"rgba(255,255,255,.2)"),tt.addColorStop(0.45,"rgba(255,255,255,0)"),tt.addColorStop(1,"rgba(0,0,0,.12)"),b.fillStyle=tt,b.fillRect(0,0,256,256),Ie){let we=u.full?22:58;b.drawImage(Ie,we,we,256-2*we,256-2*we)}b.restore(),P.needsUpdate=!0};ee(null);let re=new Image;return re.onload=()=>ee(re),re.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256" color="'+u.fg+'">'+u.svg+"</svg>"),P}let ug=0,el=0,Ir=0,Yc=0;function Da(u=0.55,v=3.1,b=null){if(l||!Qo.length)return;let P=Qo[ug++%Qo.length];if(P.visible=!0,P.position.set(0,-el,30*B),b)P.material.color.copy(b);else P.material.color.copy(hi(2));gsap.fromTo(P.scale,{x:K*u,y:K*u,z:K*u},{x:K*v,y:K*v,z:K*v,duration:1.15,ease:"power2.out",overwrite:!0}),gsap.fromTo(P.material,{opacity:0.85},{opacity:0,duration:1.15,ease:"power2.out",overwrite:!0,onComplete:()=>P.visible=!1})}function Zc(){let u=Wc.uW.value;u.set(performance.now()/1000,u.x,u.y,u.z)}function kd(u=3){if(l||!ks)return;ks.position.y=-el,gsap.fromTo(ks.scale,{x:1,y:1},{x:K*u,y:K*u,duration:0.6,ease:"power2.out",overwrite:!0}),gsap.fromTo(ks.material,{opacity:0.7},{opacity:0,duration:0.75,ease:"power2.out",overwrite:!0})}let Jc=()=>{if(!l)gsap.fromTo(bt.sweep.uniforms.uS,{value:-0.25},{value:1.25,duration:0.9,ease:"power2.inOut",overwrite:!0})},Ot=new N,ds=new N,Na=new N;function dg(u){Ir=Math.max(Ir,0.9),Da(),Zc(),Jc(),vi(u,150,{speed:420,life:[0.55,1.3],size:[2.2,5.8],pal:["gold","cyan","violet","white"],drag:2.5,grav:90})}function fg(u){if(l)return;let v=We?80:200,b=Math.max(Se,he);for(let P=0;P<v;P++){let ee=Math.random()*2-1,re=Math.random()*Math.PI*2,Ie=Math.sqrt(1-ee*ee),tt=b*(0.55+Math.random()*0.35),we=Ie*Math.cos(re),Qe=ee,Ze=Ie*Math.sin(re)*0.5;wr(u.x+we*tt,u.y+Qe*tt,u.z+Ze*tt,-we*tt/0.62,-Qe*tt/0.62,-Ze*tt/0.62,0.62,(2+Math.random()*2.6)*B,hs[["cyan","violet","white","gold"][P%4]],0,0,1.6,1)}}function pg(u){kd(3.2),Da(0.4,3.6),Ir=1.6,gsap.delayedCall(0.14,()=>Da(0.3,2.7,sg(2.2))),Zc(),Jc(),vi(u,320,{speed:560,life:[0.8,1.8],size:[2.2,6.5],pal:["gold","cyan","violet","white","pink"],drag:1.9,grav:110,hdr:1.6})}function mg(){[[0,["gold","white"]],[0.45,["cyan","violet"]],[0.9,["pink","gold"]],[1.35,["violet","cyan","white"]]].forEach(([u,v])=>gsap.delayedCall(u,()=>{Na.set((Math.random()-0.5)*Se*0.6,nn.position.y+he*(0.1+Math.random()*0.22),(Math.random()-0.5)*200),vi(Na,150,{speed:430,life:[1.1,2.1],size:[2.2,5.5],pal:v,drag:1.5,grav:170,hdr:1.6})}))}function Gd(u,v){for(let b=0;b<u;b++){if(_){let ee=Math.random()*Math.PI*2;Ot.set(Math.cos(ee)*qc,Math.sin(ee)*qc,(Math.random()-0.5)*Ud)}else if(Math.random()<0.5)Ot.set((Math.random()<0.5?-1:1)*K/2,(Math.random()-0.5)*ue,(Math.random()-0.5)*xe);else Ot.set((Math.random()-0.5)*K,(Math.random()<0.5?-1:1)*ue/2,(Math.random()-0.5)*xe);_n.localToWorld(Ot),ds.copy(Ot).sub(Na.set(0,nn.position.y-el,0)).normalize();let P=90+Math.random()*140;wr(Ot.x,Ot.y,Ot.z,ds.x*P,ds.y*P+30,ds.z*P,0.5+Math.random()*0.5,(1.8+Math.random()*2.6)*B,hs[v[Math.random()*v.length|0]],2.5,60,1.5)}}setInterval(()=>{let u=k;if(++j>z[k].b.length)k=(k+1)%z.length,j=6,V=null;if(k!==u)Mr();ce=performance.now(),ae=0;let v=z[k].b,b=v[j-1][3]>=(v[j-2]||v[j-1])[3];if(!l)gsap.fromTo(bt.price.color,b?{r:0.55,g:1,b:0.8}:{r:1,g:0.55,b:0.65},{r:1,g:1,b:1,duration:0.9,overwrite:!0})},l?4000:700);let tl="“Why did gold go up today?”",$c=0,Ua=0,Fa=0;function gg(u){if(l){if(cn!==tl)cn=tl,Tn=!1,tn();return}if(u<Ua){if(Tn&&Math.floor(u*10)!==Qt)Qt=Math.floor(u*10),tn(u);return}if(Fa===0){if(cn=tl.slice(0,++$c),Tn=!1,tn(u),Ua=u+0.06,$c>=tl.length)Fa=1,Ua=u+1.3}else if(Fa===1)Tn=!0,tn(u),Fa=2,Ua=u+2.2;else Tn=!1,$c=0,Fa=0,cn="",tn(u),Ua=u+0.3}let Hd={f:0.62};if(!l)gsap.fromTo(Hd,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function Wd(u){if(l)return;at.msg=u,gsap.killTweensOf(at),gsap.timeline().to(at,{e:1,duration:0.6,ease:"back.out(1.7)",onUpdate:()=>at.dirty=!0}).to(at,{e:0,duration:0.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>at.dirty=!0})}if(!l)setInterval(()=>{if(!document.hidden)Wd("Gold "+cs)},8000);let Qn=(()=>{let u=r("bearc"),v=u.getContext("2d"),b=Math.min(2,devicePixelRatio||1);if(u.width=96*b,u.height=136*b,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let P=BD.atlas.map((Lt,wt)=>{if(wt>1&&wt!==5)return{ok:!1};let on={img:new Image,ok:!1};return on.img.onload=()=>on.ok=!0,on.img.src=p+Lt,on}),ee=(Lt)=>{let wt=0;while(BD.f[Lt+wt])wt++;return wt},re={idle:ee("idle"),happy:ee("happy"),hello:ee("hello"),rw:ee("rw")},Ie=l||!re.rw?"hello":"rw",tt=0,we=0,Qe="idle",Ze=null,_t=null,Bt=0,an="";if(Ie==="rw")gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:0.9,onComplete:()=>{Ie="hello",tt=0}});function Ht(Lt){we+=Lt;let wt=Ie==="idle"?10:12;while(we>1/wt)if(we-=1/wt,++tt>=re[Ie]){if(tt=0,Ie!=="rw")Ie=Qe}let on=Ie+tt;if(on===an)return;let An=BD.f[on]||BD.f.idle0,Nn=P[An[0]];if(!Nn||!Nn.ok)return;an=on,v.setTransform(1,0,0,1,0,0),v.clearRect(0,0,u.width,u.height);let Un=u.height*0.92/160/(An[0]===5?BD.rwq||1:1);v.translate(u.width/2,u.height-2*b),v.drawImage(Nn.img,An[1],An[2],An[3],An[4],-An[5]*Un,-An[6]*Un,An[3]*Un,An[4]*Un)}function yn(Lt){if(Lt===Ze)return;Ze=Lt;let wt=r("bub");if(_t)_t.kill();if(!Lt){gsap.to(wt,{opacity:0,scale:0.7,duration:0.3});return}wt.textContent="",gsap.fromTo(wt,{opacity:0,scale:0.7,y:6},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(1.8)"});let on={n:0};_t=gsap.to(on,{n:Lt.length,duration:l?0:Math.min(0.9,Lt.length*0.03),ease:"none",onUpdate:()=>wt.textContent=Lt.slice(0,Math.round(on.n))})}function qs(Lt,wt){if(performance.now()<Bt)return;if(Lt!==Qe){if(Qe=Lt,Ie==="idle")Ie=Lt,tt=0}yn(wt)}function qt(Lt){if(Ie!=="rw")Ie="happy",tt=0;if(Lt)yn(Lt),Bt=performance.now()+1800}function Dn(){if(!l)gsap.fromTo(u,{y:0},{y:-12,duration:0.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return u.addEventListener("pointerdown",()=>{qt("Hehe! Tap Join free"),Dn()}),{frame:Ht,set:qs,poke:qt,hop:Dn}})(),Kc=r("fx"),zi=Kc.getContext("2d"),Pr=[],Qc=[0,0],Vd=-9,Oa=0,Xd=()=>{let u=Math.min(2,devicePixelRatio||1);Kc.width=innerWidth*u,Kc.height=innerHeight*u,zi.setTransform(u,0,0,u,0,0)};Xd(),addEventListener("resize",Xd);function _g(){if(!Pr.length)return;zi.clearRect(0,0,innerWidth,innerHeight);let u=performance.now();for(let v=Pr.length-1;v>=0;v--){let b=Pr[v],P=(u-b.t)/500;if(P>=1){Pr.splice(v,1);continue}let ee=1-(1-P)**3,re=ee*30,Ie=10*(1-P);zi.strokeStyle=`rgba(190,230,255,${(1-P)*0.8})`,zi.lineWidth=1.6,zi.beginPath(),zi.moveTo(b.x+Math.cos(b.a)*re,b.y+Math.sin(b.a)*re),zi.lineTo(b.x+Math.cos(b.a)*(re+Ie),b.y+Math.sin(b.a)*(re+Ie)),zi.stroke()}if(!Pr.length)zi.clearRect(0,0,innerWidth,innerHeight)}let nl=new Ic,Ba=new fe,qd={s:1},Lr=!1,za=0,ki=0,jc=0,eh=0,Yd=0,Zd=0,Jd=0,Gi={x:0,y:0,t:-9,s:0};if(!l)addEventListener("pointerdown",(u)=>{for(let P=0;P<8;P++)Pr.push({x:u.clientX,y:u.clientY,a:P/8*Math.PI*2,t:performance.now()});Qc=[u.clientX/Se,1-(u.clientY-Oa)/he],Vd=performance.now()/1000;let v=new N(u.clientX/Se*2-1,-((u.clientY-Oa)/he)*2+1,0.5).unproject(ft).sub(ft.position).normalize(),b=-ft.position.z/v.z;vi(v.multiplyScalar(b).add(ft.position),26,{speed:240,life:[0.35,0.8],size:[1.8,4],pal:["cyan","violet","white"],grav:60})},{passive:!0});f.addEventListener("pointerdown",(u)=>{Lr=!0,jc=Yd=u.clientX,Zd=u.clientY,Jd=eh=performance.now(),ki=0}),addEventListener("pointermove",(u)=>{if(Gi.x=u.clientX,Gi.y=u.clientY-Oa,Gi.t=performance.now()/1000,!Lr)return;let v=performance.now(),b=u.clientX-jc;za=s(za+b*0.45,-160,160),ki=b*0.45/Math.max(0.008,(v-eh)/1000),jc=u.clientX,eh=v},{passive:!0}),addEventListener("pointercancel",()=>{Lr=!1}),addEventListener("pointerup",(u)=>{if(!Lr)return;if(Lr=!1,ki=s(ki,-500,500),Math.hypot(u.clientX-Yd,u.clientY-Zd)<8&&performance.now()-Jd<450){Ba.set(u.clientX/Se*2-1,-((u.clientY-Oa)/he)*2+1),nl.setFromCamera(Ba,ft);let v=Ea.filter((Ie)=>Ie.grp.visible&&Ie.a>0.6).flatMap((Ie)=>[Ie.side,Ie.face]),b=v.length?nl.intersectObjects(v,!1)[0]:null;if(b){window.open(b.object.userData.url,"_blank","noopener");return}let P=Ar.filter((Ie)=>Ie.grp.visible).map((Ie)=>Ie.card),ee=P.length?nl.intersectObjects(P,!1)[0]:null;if(ee){window.open(ee.object.userData.url,"_blank","noopener");return}let re=Ta?nl.intersectObject(Ta,!1)[0]:null;if(re&&!l)gsap.fromTo(qd,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),Wd("Join Ice Update · free"),Da(0.5,2.2),Jc(),vi(re.point,40,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80})}});let ka=new Pn,th=!1;function xg(){if(l||!Bi)return;th=!0,Bi.visible=!0;let u=Ve-nn.position.y;Bd.forEach((v)=>{v.p.set((Math.random()-0.5)*Se*0.95,he*0.55+Math.random()*he*0.45,-380+Math.random()*520),v.v.set((Math.random()-0.5)*70,-Math.random()*180,(Math.random()-0.5)*50),v.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),v.w.set((Math.random()-0.5)*9,(Math.random()-0.5)*5,(Math.random()-0.5)*9),v.age=-Math.random()*1.1,v.life=4.2+Math.random()*1.2,v.fy=u})}function vg(u){if(!th)return;let v=9*B,b=0;if(Bd.forEach((P,ee)=>{let re=0;if(P.age<P.life){if(b++,P.age+=u,P.age>0){P.v.y-=1350*u,P.p.addScaledVector(P.v,u),P.r.x+=P.w.x*u,P.r.y+=P.w.y*u,P.r.z+=P.w.z*u;let Ie=P.fy+v*0.16;if(P.p.y<Ie){if(P.p.y=Ie,Math.abs(P.v.y)>60)P.v.y=-P.v.y*0.3,P.w.multiplyScalar(0.55);else P.v.y=0;P.v.x*=0.8,P.v.z*=0.8,P.r.x=n(P.r.x,Math.round(P.r.x/Math.PI)*Math.PI,0.2),P.r.z=n(P.r.z,Math.round(P.r.z/Math.PI)*Math.PI,0.2),P.w.x*=0.8,P.w.z*=0.8}re=v*s((P.life-P.age)/0.6,0,1)}}ka.position.copy(P.p),ka.rotation.set(P.r.x,P.r.y,P.r.z),ka.scale.setScalar(Math.max(re,0.0001)),ka.updateMatrix(),Bi.setMatrixAt(ee,ka.matrix)}),Bi.instanceMatrix.needsUpdate=!0,!b)th=!1,Bi.visible=!1}let yg=["h-a","h-b","h-n","h-h","h-d","h-c"].map((u)=>{let v=r(u).querySelector("h1,h2"),b=[];if(window.SplitText&&!l)try{b=new SplitText(v,{type:"words,chars"}).chars}catch(P){}return{id:u,chars:b,on:!1}}),Mg=(u)=>u.chars.length&&gsap.fromTo(u.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.02,ease:"power3.out",overwrite:!0}),$d=["gold.","lessons.","answers.","brokers."],nh=0;if(!l)setInterval(()=>{let u=r("rot");if((Ue["h-a"]??1)<0.5)return;nh=(nh+1)%$d.length,gsap.to(u.children,{yPercent:-60,opacity:0,duration:0.3,stagger:0.015,ease:"power2.in",onComplete:()=>{u.innerHTML=$d[nh].split("").map((v)=>`<span>${v}</span>`).join(""),gsap.from(u.children,{yPercent:60,opacity:0,duration:0.55,stagger:0.03,ease:"power3.out"})}})},3000);let Kd="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function Qd(u,v,b=0.6){if(l){u.textContent=v;return}let P=performance.now();cancelAnimationFrame(u._sr);let ee=()=>{let re=Math.min(1,(performance.now()-P)/(b*1000)),Ie=Math.floor(re*v.length),tt=v.slice(0,Ie);for(let we=Ie;we<v.length;we++)tt+=v[we]===" "?" ":Kd[Math.random()*Kd.length|0];if(u.textContent=tt,re<1)u._sr=requestAnimationFrame(ee)};ee()}let Sg=["c1","c2","c3"].map((u)=>{let v=r(u).querySelector("b");return{id:u,b:v,text:v.textContent,on:!1}}),jd=[...document.querySelectorAll(".mag,.cta a,.endcta a")];if(jd.forEach((u)=>u.classList.add("mag")),!l)addEventListener("pointermove",(u)=>jd.forEach((v)=>{let b=v.getBoundingClientRect(),P=u.clientX-(b.left+b.width/2),ee=u.clientY-(b.top+b.height/2),re=Math.hypot(P,ee)<100;if(re||v._mag)v._mag=re,gsap.to(v,{x:re?P*0.25:0,y:re?ee*0.25:0,duration:0.6,ease:"power3.out"})}),{passive:!0});let bg=r("lines"),ih="http://www.w3.org/2000/svg",Ga=()=>{let u=document.createElementNS(ih,"g"),v=document.createElementNS(ih,"line"),b=document.createElementNS(ih,"circle");return b.setAttribute("r",3.5),u.append(v,b),bg.appendChild(u),{g:u,l:v,c:b,o:-1}},Dr=[Ga(),Ga(),Ga(),Ga(),Ga()];function Nr(u,v,b,P){if(P=Math.round(P*200)/200,P!==u.o)u.o=P,u.g.style.opacity=P;if(P<0.01)return;u.l.setAttribute("x1",v[0].toFixed(1)),u.l.setAttribute("y1",v[1].toFixed(1)),u.l.setAttribute("x2",b[0].toFixed(1)),u.l.setAttribute("y2",b[1].toFixed(1)),u.c.setAttribute("cx",b[0].toFixed(1)),u.c.setAttribute("cy",b[1].toFixed(1))}let wg=(u,v,b)=>[s(v,u.left+8,u.right-8),s(b,u.top+6,u.bottom-6)],Ur={};function ef(){["c1","c2","c3","bk","hi"].forEach((u)=>{let v=ie(u);Ur[u]={l:v.offsetLeft,t:v.offsetTop,w:v.offsetWidth}})}let fs=new N;function sh(u,v=0,b=0,P=0){return fs.set(v,b,P),u.localToWorld(fs),fs.project(ft),[(fs.x+1)*0.5*Se,(1-fs.y)*0.5*he]}function Tg(u,v,b){let P=1e9,ee=-1e9,re=1e9,Ie=-1e9;return[[-v/2,-b/2],[v/2,-b/2],[v/2,b/2],[-v/2,b/2]].forEach(([tt,we])=>{let Qe=sh(u,tt,we);P=Math.min(P,Qe[0]),ee=Math.max(ee,Qe[0]),re=Math.min(re,Qe[1]),Ie=Math.max(Ie,Qe[1])}),{left:P,right:ee,top:re,bottom:Ie}}addEventListener("deviceorientation",(u)=>{if(u.gamma==null||l)return;o.tx=s(u.gamma/50,-0.4,0.4),o.ty=s((u.beta-50)/60,-0.4,0.4)},{passive:!0});let tf=r("band").querySelector("p");if(tf)tf.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([u,v,b])=>`<div class="stat"><b data-n="${u}" data-pre="${v}">${v}${u}</b><span>${b}</span></div>`).join("")}</div>`);if(!l&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach((b)=>{let P=+b.dataset.n,ee=b.dataset.pre,re={v:P===0?100:0};b.textContent=ee+re.v,ScrollTrigger.create({trigger:b,start:"top 90%",once:!0,onEnter:()=>gsap.to(re,{v:P,duration:1.8,ease:"power2.out",onUpdate:()=>b.textContent=ee+Math.round(re.v)})})}),document.querySelectorAll(".band h2").forEach((b)=>{let P=[b];try{P=new SplitText(b,{type:"words"}).words}catch(ee){}gsap.from(P,{yPercent:60,opacity:0,stagger:0.06,duration:0.9,ease:"power3.out",scrollTrigger:{trigger:b,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach((b)=>{let P=[];try{P=new SplitText(b,{type:"words"}).words}catch(ee){}if(P.length)gsap.fromTo(P,{opacity:0.2},{opacity:1,stagger:0.05,ease:"none",scrollTrigger:{trigger:b,start:"top 90%",end:"bottom 55%",scrub:!0}})});let u=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(u,{opacity:0,y:40}),ScrollTrigger.batch(u,{start:"top 92%",onEnter:(b)=>gsap.to(b,{opacity:1,y:0,stagger:0.08,duration:0.9,ease:"power3.out"})});let v=null;addEventListener("pointermove",(b)=>{let P=b.target.closest?b.target.closest(".item,.step,.stat"):null;if(P){let ee=P.getBoundingClientRect(),re=(b.clientX-ee.left)/ee.width,Ie=(b.clientY-ee.top)/ee.height;P.style.setProperty("--mx",re*100+"%"),P.style.setProperty("--my",Ie*100+"%"),gsap.to(P,{rotateY:(re-0.5)*6,rotateX:-(Ie-0.5)*6,duration:0.5,ease:"power2.out",transformPerspective:800})}if(v&&v!==P)gsap.to(v,{rotateY:0,rotateX:0,duration:0.7}),v.style.setProperty("--my","-60%");v=P},{passive:!0})}let nf=(u)=>`<div class="tr">${u.concat(u).map(([v,b,P])=>`<a href="${P}" target="_blank" rel="noopener sponsored" aria-label="${v}"><img src="${E(b)}" alt="${v}" loading="lazy"></a>`).join("")}</div>`;r("mq1").innerHTML=nf(m),r("mq2").innerHTML=nf([...m].reverse());let sf=r("mq1").firstChild,Ag=r("mq2").firstChild,il=0,Xs=null,sl=0;addEventListener("resize",()=>{sl=0,Xs=null});function Eg(u){if(!sl)sl=sf.scrollWidth/2;let v=sl;if(!v)return;let b=0.45*u*60;if(Xs===null)Xs=-v;if(il-=b,il<-v)il+=v;if(Xs+=b,Xs>0)Xs-=v;sf.style.transform=`translate3d(${il.toFixed(1)}px,0,0)`,Ag.style.transform=`translate3d(${Xs.toFixed(1)}px,0,0)`}je.innerHTML=D.map(([u],v)=>`<button type="button" aria-label="${u}" data-i="${v}"><span>${u}</span></button>`).join(""),je.addEventListener("click",(u)=>{let v=u.target.closest("button");if(!v)return;let b=me.offsetTop+(D[+v.dataset.i][1]+0.004)*(me.offsetHeight-innerHeight);if(x)x.scrollTo(b,{duration:2});else scrollTo({top:b,behavior:l?"auto":"smooth"})});let rf=0,af=null;zd();function of(){let u=[];Be.traverse((v)=>{if(!v.visible)u.push(v),v.visible=!0});try{h.compile(Be,ft),h.compile(ht,pn)}catch(v){}u.forEach((v)=>v.visible=!1),[ci,ls,ya,qe,Je,mn,gn,Pt,...Ds,De,Mt,sn.roundA,sn.snowMask,sn.cardFrame,sn.phoneFrame,sn.holoFrame,sn.bar].forEach((v)=>{try{h.initTexture(v)}catch(b){}})}of();let lf=Se,rh=he,cf=0;addEventListener("resize",()=>{Se=He.clientWidth||innerWidth,he=He.clientHeight||innerHeight,h.setSize(Se,he,!1),ve.setSize(Se,he),ft.aspect=Se/he,ft.updateProjectionMatrix(),A.uV.value.set(Se*et,he*et),clearTimeout(cf),cf=setTimeout(()=>{if(Math.abs(Se-lf)>2||Math.abs(he-rh)/rh>0.15)lf=Se,rh=he,zd(),of();else ef()},250)});function ah(u){if(et=u,h.setPixelRatio(u),ve.setPixelRatio(u),ve.setSize(Se,he),A.uV.value.set(Se*u,he*u),Us.uniforms.uD.value=u,Us.uniforms.uRes.value.set(Se*u,he*u),zs)zs.material.uniforms.uD.value=u;if(Oi)Oi.material.uniforms.uS.value=1.6*u;if(Ws)Ws.material.uniforms.uS.value=70*u;if(ui)ui.material.uniforms.uS.value=2.6*B*u}function Rg(){if(We=!0,W.enabled=!1,ni)ni.visible=!1;ah(1)}let oh=0,lh=0,rl=0,Cg=0;function Ig(u){if(/[?&]full\b/.test(location.search))return;if(oh+=u,++lh<50)return;let v=oh/lh;if(oh=0,lh=0,v>0.022222222222222223){if(rl=0,et>1.01)ah(Math.max(1,et-0.25));else if(!We&&++Cg>=2)Rg()}else if(v<0.017543859649122806){if(++rl>=4&&et<Math.min(Rt,1.75)-0.01)rl=0,ah(Math.min(Rt,1.75,et+0.125))}else rl=0}let ch=-1,hh=-1,uh=!1,hf=0,dh=-1,Pg=0,Ha=0,uf=!1,al=0,fh=!1,ol=-1,df=0;e.loop((u)=>{let v=Math.min(0.05,u-(hf||u));if(hf=u,ch<0)ch=u;let b=me.getBoundingClientRect(),P=he,ee=b.bottom>0;Oa=Math.min(0,b.bottom-he),_g(),Qn.frame(v);let re=b.bottom>innerHeight*0.5;if(re!==af)af=re,je.style.opacity=re?1:0,je.style.pointerEvents=re?"auto":"none";if(b.bottom<innerHeight)Eg(v);if(!ee){Qn.set("idle","");return}if(uf)Ig(v);uf=!0;let Ie=e.prog(me);if(Ha+=(Ie-Ha)*(1-Math.exp(-v*8)),Math.abs(Ie-Ha)<0.00001)Ha=Ie;let tt=Ha,we=g(tt),Qe=i(tt,T,C),Ze=t(i(Qe,0,0.14))*(1-t(i(Qe,0.86,1)));if(ae<1){if(ae=s((performance.now()-ce)/380,0,1),Pg++%3===0||ae>=1)Ye(ae)}if(Ma&&(++zc%2===0||ae>=1))X();if(at.dirty||at.e>0.55)rn(u);gg(u),Aa.scale.x=Math.max(0.001,Hd.f);let _t=u-ch,Bt=l?1:t(s(_t/1.5,0,1));h.toneMappingExposure=l?0.95:0.12+0.83*t(s(_t/0.5,0,1));let an=l?1:d(i(_t,0.62,1.3),1.5),Ht=l?1:i(_t,0.75,1.15);bt.glow.opacity=l?0:Math.sin(Math.PI*i(_t,0.75,1.5))*0.35;let yn=t(i(we,0.04,0.085)),qs=t(i(we,0.105,0.14)),qt=we<0.14?180*yn+180*qs:0,Dn=t(i(we,0.155,0.19))*(1-t(i(we,0.27,0.3))),Lt=t(i(we,0.3,0.36))*(1-t(i(we,0.55,0.61))),wt=t(i(we,0.62,0.67))*(1-t(i(we,0.86,0.9))),on=t(i(we,0.9,0.95)),An=l?0:Math.sin(u*0.9)*4,Nn=-18+(l?0:Math.sin(u*0.45)*6)+qt+(l?0:(1-t(i(_t,0.62,1.6)))*120);Nn=n(Nn,0,Math.max(Lt,wt,on,Dn)),Nn+=o.x*20*(1-wt);let Un=n(6,54,Lt)-o.y*8;Un=n(Un,4,Math.max(wt,Dn));let Hi=n(0,-30,Lt),Gn=n(1,0.9,Lt)*n(1,0.6,wt)*n(1,0.82,Dn)*n(1,0.86,on)*Math.max(0.001,an)*qd.s,En=An+Lt*10-wt*P*0.05+Dn*P*0.1-on*P*0.14+(1-Bt)*20;if(Ze>0){let H=t(i(Qe,0.25,0.82));Un=n(Un,56-o.y*6,Ze),Nn=n(Nn,o.x*10,Ze),Hi=n(Hi,H*35,Ze),Gn=n(Gn,1.06,Ze),En=n(En,P*0.14+An*0.5,Ze)}if(!Lr)ki+=(-24*za-2*Math.sqrt(24)*ki)*v,za+=ki*v;el=En,_n.position.set(0,-En,0),_n.rotation.set(-Un*c,(Nn+za)*c,-Hi*c),_n.scale.setScalar(Gn),bt.scan.uniforms.uY.value=1.3-u*0.22%1.3,bt.scan.uniforms.uO.value=Ht;let qn=u*0.18,ps=l?0:Math.sin(u*1.2)*0.5+0.5;Ee.position.set(Math.cos(qn)*420,160+Math.sin(qn*0.7)*100,260+Math.sin(qn)*180),it.position.set(-Math.cos(qn*0.8)*420,-60+Math.cos(qn*0.5)*100,240-Math.sin(qn*0.8)*180);let ms=we>0.35&&we<0.57?1:0;Ia.material.opacity=(0.5+0.15*ps+Math.max(ms,wt,Ze)*0.2)*Bt,Ia.position.y=-En,Ia.scale.setScalar(Gn);let Fr=nn.position.y-En-ue/2*Gn-Ve;Cr.material.opacity=0.65*s(1-Fr/260,0.15,1)*Bt,Cr.scale.set(Gn*(1+Fr/400),1,1),La.material.opacity=(0.8-Lt*0.3-Ze*0.25)*Ht,jo.material.uniforms.uO.value=Bt*(1-Ze*0.5),Hs.material.opacity=wt*(0.55+0.25*ps),Hs.position.y=-(Xe*0.42+mt*0.7),Hs.scale.setScalar(n(0.4,1,wt)),Ca.material.opacity=wt*0.6,Ca.position.y=Hs.position.y-0.5,Ca.scale.setScalar(n(0.4,1,wt));let Mi=0;for(let H=0;H<D.length;H++)if(tt+0.001>=D[H][1])Mi=H;if(Mi!==dh){if(dh>=0&&!l)Qn.hop(),fh=!0;[...je.children].forEach((H,ge)=>{H.classList.toggle("on",ge===Mi),H.classList.toggle("show",ge===Mi)}),clearTimeout(rf),rf=setTimeout(()=>je.querySelectorAll(".show").forEach((H)=>H.classList.remove("show")),1600),dh=Mi}let gs=s(1-t(i(we,0.02,0.07))+t(i(we,0.92,0.97)),0,1)*Bt;Bs.forEach((H)=>{if(H.grp.visible=gs>0.01,!H.grp.visible)return;let ge=H.i/Bs.length*Math.PI*2+(l?0:u*0.32*H.sp)+tt*6,pe=K*0.98*n(0.45,1,gs),dt=Math.sin(ge)*pe,St=Math.cos(ge)*pe*0.8,zt=H.yo+Math.cos(ge)*pe*0.22+Math.sin(u*1.2+H.i)*7*B;H.grp.position.set(dt,-zt,St),H.grp.rotation.set(0,(l?20:u*50+H.i*40)*c,-Math.sin(u+H.i)*12*c),H.grp.scale.setScalar(gs)}),Xc.forEach((H)=>{let ge=l?Dn>0.5?1:0:d(i(we,0.18+H.i*0.02,0.215+H.i*0.02)),pe=t(i(we,0.265+H.i*0.006,0.295+H.i*0.006)),dt=s(ge*2,0,1)*(1-pe);if(H.a=ge,H.m.visible=dt>0.001,!H.m.visible)return;H.m.material.opacity=dt;let St=n(-ue*0.3,-P*0.3+H.i*66*B,ge)-pe*P*0.25,zt=n(-40,40+(2-H.i)*14,ge)+pe*80;H.m.position.set((H.i-1)*pe*100,-St,zt),H.m.rotation.x=-((1-ge)*-40+pe*12)*c,H.m.scale.setScalar(n(0.35,1,ge))});let _s=0,xs=t(i(we,0.62,0.65))*(1-t(i(we,0.88,0.91)));_n.updateMatrixWorld();let Or=Math.abs(_n.matrixWorld.elements[10])/Math.max(0.001,Gn),Ys=Ht*(1-xs)*(1-Ze)*s((Or-0.12)/0.25,0,1);us.forEach((H)=>{let ge=we<0.48?d(i(we,0.35+(H.i+1)*0.014,0.41+(H.i+1)*0.014)):1-t(i(we,0.53,0.57));if(H.i===2)_s=ge;if(H.grp.position.z=Tt+(0.8+H.i*0.25)*B+Math.max(0,ge)*(H.i+1)*62*B,H.mesh.material.opacity=Ys*(_?s(ge*4,0,1):1),H.shadow)H.shadow.material.opacity=s(ge,0,1)*0.5*Ys,H.shadow.scale.setScalar(1+Math.max(0,ge)*0.3)}),bt.bar.opacity=Ys*(_?s(_s*4,0,1):1);let vs=i(we,0.57,0.61);Pa.material.opacity=vs>0&&vs<1?(1-vs)*0.5:0,Pa.scale.setScalar((1+vs*0.35)*Gn),Pa.position.y=-En,bt.scrA.color.setScalar(Ht),bt.price.opacity=Ht*(1-xs),bt.island.opacity=Ht,bt.scrB.opacity=xs*Ht;let ll=i(we,0.66,0.73),cl=t(i(we,0.85,0.89));if(bt.mini.opacity=xs*s(1-t(i(we,0.66,0.7))+cl,0,1),Fs)Fs.material.opacity=Ze*0.7,Os.material.opacity=Ze*0.3,Os.visible=Ze>0.01,Os.position.z=Tt+8*B+u*0.3%1*U,ui.visible=Ze>0.01&&!We,ui.material.uniforms.uOp.value=Ze,ui.material.uniforms.uT.value=u,Ko.forEach((H)=>{let ge=l?Ze>0.5?1:0:d(i(Qe,0.12+H.i*0.018,0.24+H.i*0.018),1.1)*(1-t(i(Qe,0.84,0.95)));if(H.g=ge,H.grp.visible=ge>0.003,H.grp.visible)H.grp.scale.z=Math.max(0.001,ge)});let ys=a(Qe,0.42,0.84,0.04);oe("hi",ys);let Zs=t(i(we,0.73,0.85))*315,Wa=we>0.655&&we<0.895,di=-1,Va=-1e9;Ar.forEach((H)=>{if(H.grp.visible=Wa,!Wa)return;let ge=(H.i*45-Zs)*Math.PI/180,pe=(l?1:d(i(ll,H.i*0.06,H.i*0.06+0.5)))*(1-cl),dt=Math.sin(ge)*Xe,St=Math.cos(ge)*Xe,zt=Math.cos(ge)*Xe*0.42+10*B+(l?0:Math.sin(u*1.2+H.i)*2.5*B),kt=Math.max(0,Math.cos(ge))**4;if(H.grp.position.set(dt*pe,-(zt*pe-(1-pe)*P*0.02)+kt*6*B,St*pe),H.grp.rotation.set(-(1-pe)*50*c,-Math.sin(ge)*22*pe*c,0),H.grp.scale.setScalar(n(0.25,1+kt*0.16,pe)),H.card.material.opacity=n(0.2,0.6+0.4*kt,s(pe,0,1)),H.pulse=(H.pulse||0)*Math.exp(-v*3),H.glow.material.opacity=kt*s(pe,0,1)*0.55+H.pulse*0.7,St*pe>Va)Va=St*pe,di=H.i});let Js=a(we,0.72,0.86,0.02);if(oe("bk",Js),Js>0&&di!==hh){if(hh>=0)ol=di;if(hh=di,Qd(r("bkn"),Ar[di].n,0.5),!l)gsap.fromTo("#bkn",{y:8,opacity:0.4},{y:0,opacity:1,duration:0.5,ease:"power3.out",overwrite:!0})}if(we>0.935&&!uh)uh=!0,xg(),Qn.poke(),Qn.hop(),Da(0.5,3.6),Zc(),kd(2.4),mg();else if(we<0.9)uh=!1;if(vg(v),ft.position.set(0,Ze*90+wt*30,ln()*n(1,1.05,on)*n(1,0.97,Ze)),ft.lookAt(0,-Ze*20+wt*8,0),ft.updateMatrixWorld(),Be.updateMatrixWorld(),ni&&ni.visible)ni.matrix.multiplyMatrices(ba,dn.matrixWorld),ni.updateMatrixWorld(!0);if(Kn){if(W.strength>0.4)W.strength=0.36;if(Kn.scale.setScalar(1-0.3*wt-0.2*on+(l?0:Math.sin(u*1.7)*0.006)),Kn.updateMatrixWorld(!0),Er.visible=!We,!We)Er.matrix.multiplyMatrices(ba,Kn.matrixWorld),Er.updateMatrixWorld(!0)}if(Us.uniforms.uRes.value.set(Se*et,he*et),Na.set(0,nn.position.y-En,0),!l){if(al===0)al=1,fg(Ot.set(0,nn.position.y,0));if(al===1&&_t>0.62)al=2,pg(Ot.set(0,nn.position.y,0))}if(fh)fh=!1,dg(Na.set(0,nn.position.y-En,0));Xc.forEach((H)=>{if((H.a||0)>0.55&&!H.popped&&H.m.visible)H.popped=!0,H.m.getWorldPosition(Ot),vi(Ot,26,{speed:220,life:[0.4,0.9],size:[2,4.5],pal:["cyan","violet","white"],grav:40});else if((H.a||0)<0.1)H.popped=!1});let $s=Math.abs(qt-df)/Math.max(v,0.001);if(df=qt,!l&&!We&&Bt>0.9){if($s>70)Gd(Math.min(5,Math.round($s/110+Math.random())),["cyan","violet","gold"]);if(Math.abs(ki)>140)Gd(Math.min(4,Math.round(Math.abs(ki)/160+Math.random())),["cyan","white"])}if(!l&&Bt>0.5){Yc+=v*(We?6:16);while(Yc>=1){Yc-=1;let H=(Math.random()-0.5)*K*2.4,ge=(Math.random()-0.5)*K*1.4-20*B;wr(H,Ve+2,ge,(Math.random()-0.5)*18,38+Math.random()*62,(Math.random()-0.5)*18,1.8+Math.random()*1.4,(1.3+Math.random()*1.9)*B,hs[["cyan","violet","gold","cyan"][Math.random()*4|0]],0.25,-14,1.3)}}let Wi=s(_s,0,1)*Ys;if(Gs.material.opacity=Wi*0.85,Wi>0.01){let H=Gs.geometry.attributes.position.array,ge=0;if(us.forEach((pe)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([dt,St])=>{let zt=dt*pe.w/2,kt=pe.grp.position.y+St*pe.h/2;H[ge++]=zt,H[ge++]=kt,H[ge++]=Tt+0.5*B,H[ge++]=zt,H[ge++]=kt,H[ge++]=pe.grp.position.z})}),Gs.geometry.attributes.position.needsUpdate=!0,!We&&Wi>0.4){ds.set(0,0,1).transformDirection(_n.matrixWorld);for(let pe=0;pe<2;pe++){let dt=us[1+(Math.random()*2|0)],St=Math.random()<0.5?-1:1,zt=Math.random()<0.5?-1:1;Ot.set(St*dt.w/2,dt.grp.position.y+zt*dt.h/2,Tt+0.5*B),_n.localToWorld(Ot);let kt=110+Math.random()*80;wr(Ot.x,Ot.y,Ot.z,ds.x*kt,ds.y*kt,ds.z*kt,0.55+Math.random()*0.4,(1.6+Math.random()*1.8)*B,hs.cyan,0,0,1.6)}}}if(Fd.forEach((H,ge)=>{let pe=(u*0.45+ge/3)%1;H.visible=Ze>0.01,H.scale.setScalar(0.12+pe*0.95),H.material.opacity=(1-pe)*Ze*0.55}),Ko.forEach((H)=>{if(H.g>0.85&&!H.popped&&H.grp.visible)H.popped=!0,Ot.set(0,0,H.top),H.grp.localToWorld(Ot),vi(Ot,10,{speed:150,life:[0.35,0.7],size:[1.8,3.6],pal:[H.up?"cyan":"pink","white"],grav:30,drag:2.6});else if(H.g<0.1)H.popped=!1}),ol>=0){let H=Ar[ol];H.card.getWorldPosition(Ot),vi(Ot,34,{speed:260,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:50}),H.pulse=1,ol=-1}if(wt>0.5&&!We&&!l)for(let H=0;H<2;H++){let ge=Math.random()*Math.PI*2;Ot.set(Math.cos(ge)*Xe*1.2,Hs.position.y,Math.sin(ge)*Xe*1.2),nn.localToWorld(Ot),wr(Ot.x,Ot.y,Ot.z,0,50+Math.random()*60,0,1.2+Math.random()*0.6,(1.8+Math.random()*2)*B,hs[Math.random()<0.7?"cyan":"violet"],0.4,-10,1.4)}if(Ea.length){if(on>0.5&&Bt>0.9&&!Ra){if(Ra=!0,Ea.forEach((pe,dt)=>{pe.t0=u+0.2+dt*0.13,pe.popped=!1}),!l)vi(Ot.set(0,nn.position.y-En,40*B),60,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["instagram","facebook","youtube","whatsapp","telegram"],grav:40})}else if(on<0.2&&Ra)Ra=!1;let ge=K*0.98;Ea.forEach((pe,dt)=>{pe.a=Ra?l?1:s((u-pe.t0)/0.75,0,1):Math.max(0,pe.a-v*3);let St=pe.a,zt=l?St>0?1:0:d(St,1.6),kt=l?1:t(St);if(pe.grp.visible=zt>0.01,!pe.grp.visible){pe.mir.visible=!1;return}let Hn=(l?0:u*0.3)+dt*Math.PI*2/5+0.35,Wn=ge*kt;if(pe.grp.position.set(Math.sin(Hn)*Wn,-En+ue*0.05-Math.cos(Hn)*Wn*0.1+(l?0:Math.sin(u*1.2+dt*1.7)*4*B),Math.cos(Hn)*Wn*0.9+12*B),pe.grp.rotation.set(l?0:Math.sin(u*0.8+dt)*0.08,-Math.sin(Hn)*0.5+(1-kt)*3.2,l?0:Math.sin(u*0.6+dt*2)*0.05),pe.grp.scale.setScalar(Math.max(zt,0.001)),St>=1&&!pe.popped)pe.popped=!0,pe.grp.getWorldPosition(Ot),vi(Ot,36,{speed:220,life:[0.45,1],size:[2,4.4],pal:[pe.k,pe.k,"white"],grav:50});if(pe.grp.updateMatrixWorld(!0),!We&&ni)pe.mir.visible=!0,pe.mir.matrix.multiplyMatrices(ba,pe.grp.matrixWorld),pe.mir.updateMatrixWorld(!0);else pe.mir.visible=!1})}if(zs){let H=gs>0.01&&!l&&!We,ge=yi;Bs.forEach((pe)=>{if(H){if(pe.grp.getWorldPosition(Ot),pe.hist.unshift([Ot.x,Ot.y,Ot.z]),pe.hist.length>Vs)pe.hist.pop()}else if(pe.hist.length)pe.hist.pop();for(let dt=0;dt<Vs;dt++){let St=pe.i*Vs+dt,zt=pe.hist[dt];if(zt){ge.p.array[St*3]=zt[0],ge.p.array[St*3+1]=zt[1],ge.p.array[St*3+2]=zt[2];let kt=1-dt/Vs;ge.s.array[St]=(1.5+5*kt)*B,ge.a.array[St]=kt*kt*0.55*Math.max(gs,0.25)}else ge.a.array[St]=0,ge.s.array[St]=0}}),ge.p.needsUpdate=!0,ge.s.needsUpdate=!0,ge.a.needsUpdate=!0,zs.visible=Bs.some((pe)=>pe.hist.length)}ag(v),Rr.material.uniforms.uT.value=u,Ir=Math.max(0,Ir-v*1.4),Rr.material.uniforms.uO.value=Bt*(0.65+0.35*Math.max(wt,on,Ze,Dn))*(1-Lt*0.5)+Ir*Bt,Rr.position.y=-En,Wc.uT.value=u;let hl=u-Gi.t<0.5;Gi.s=n(Gi.s,hl?1:0,1-Math.exp(-v*6)),Ba.set(Gi.x/Se*2-1,-(Gi.y/he)*2+1),fs.set(Ba.x,Ba.y,0.5).unproject(ft).sub(ft.position).normalize();let ph=-ft.position.z/fs.z;Oi.material.uniforms.uF.value.copy(ft.position).addScaledVector(fs,ph),Oi.material.uniforms.uFS.value=Gi.s,Oi.material.uniforms.uT.value=u,Oi.material.uniforms.uO.value=Bt,Ws.material.uniforms.uT.value=u,Ws.material.uniforms.uO.value=Bt,Le("h-a",1-t(i(we,0.02,0.06)),-30),Le("h-b",a(we,0.05,0.15)),Le("h-n",a(we,0.19,0.3)),Le("c1",a(we,0.4,0.54)),Le("c2",a(we,0.42,0.54)),Le("c3",a(we,0.44,0.55)),Le("h-h",a(Qe,0.06,0.92),-16),Le("h-d",a(we,0.64,0.88),-16),Le("h-c",t(i(we,0.93,0.97)));let _e=we>0.95;if(ie("h-c")._cta!==_e)ie("h-c")._cta=_e,r("h-c").querySelectorAll(".endcta,.follow").forEach((H)=>H.style.pointerEvents=_e?"auto":"none");if(yg.forEach((H)=>{let ge=Ue[H.id]??0;if(ge>0.05&&!H.on)H.on=!0,Mg(H);else if(ge<0.01)H.on=!1}),Sg.forEach((H)=>{let ge=Ue[H.id]??0;if(ge>0.05&&!H.on)H.on=!0,Qd(H.b,H.text,0.7);else if(ge<0.01)H.on=!1}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([H,ge,pe],dt)=>{let St=Ue[H]??0;if(St<0.01)return Nr(Dr[dt],0,0,0);let zt=Ur[H],kt=[pe?zt.l+zt.w-34:zt.l+34,zt.t+(1-St)*16];Nr(Dr[dt],kt,wg(Tg(us[ge].mesh,us[ge].w,us[ge].h),kt[0],kt[1]),St)}),Js>0.01&&di>=0){let H=sh(Ar[di].card,0,-mt/2);Nr(Dr[3],[Se/2,Ur.bk.t-6],[H[0],H[1]+4],Js)}else Nr(Dr[3],0,0,0);if(ys>0.01&&Tr&&Tr.grp.visible)Nr(Dr[4],[Ur.hi.l+Ur.hi.w-12,Ur.hi.t-4],sh(Tr.grp,0,0,Tr.top),ys);else Nr(Dr[4],0,0,0);if(b.bottom<innerHeight*0.6)Qn.set("idle","");else if(Ze>0.3)Qn.set("happy","Real gold candles, in 3D!");else if(we<0.04)Qn.set("idle",l||_t>3.3?"Hi, I'm Ice! Scroll down":"");else if(Dn>0.3)Qn.set("happy","Lessons come to your phone");else if(Lt>0.3)Qn.set("idle","Real prices, real lessons");else if(wt>0.3)Qn.set("happy","Practise on demo first!");else if(we>0.92)Qn.set("hello","");else Qn.set("idle","");oe("hint",we<0.02&&_t>1.6?1:0);let pt=(tt*100).toFixed(1)+"%";if(ie("prog")._w!==pt)ie("prog")._w=pt,ie("prog").style.width=pt;A.uT.value=u,A.uA.value=Math.max(_s*ms,wt,Dn*0.6,Ze),A.uK.value.set(Qc[0],Qc[1],u-Vd),le.uniforms.uT.value=u,ve.render(v)})})();})();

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
(()=>{var Yf="188";var Zf=0,kh=1,Jf=2;var Xa=1,$f=2,Xr=3,qr=0,Fn=1,Vn=2,Zi=0,qa=1,Wt=2,Gh=3,Hh=4,Kf=5;var Yr=100,Qf=101,jf=102,ep=103,tp=104,np=200,ip=201,sp=202,rp=203,ap=204,op=205,lp=206,cp=207,hp=208,up=209,dp=210,fp=211,pp=212,mp=213,gp=214,_p=0,xp=1,vp=2,Wh=3,yp=4,Mp=5,Sp=6,bp=7,wp=0,Tp=1,Ap=2,Ri=0,Ya=1,Za=2,Ja=3,$a=4,Ka=5,Qa=6,Js=7;var $s=301,vs=302,ja=303,eo=304,Ep=1000,Hl=1001,Rp=1002,Qn=1003,Wl=1004;var Vh=1005;var Xn=1006,Cp=1007;var Zr=1008;var gi=1009,Ip=1010,Pp=1011,to=1012,Xh=1013,ys=1014,Ci=1015,Tn=1016,qh=1017,Yh=1018,Ks=1020,Lp=35902,Dp=35899,Np=1021,Up=1022,Ji=1023,Qs=1026,$i=1027,Fp=1028,Zh=1029,js=1030,Jh=1031;var $h=1033,Vl=33776,Xl=33777,ql=33778,Yl=33779,Kh=35840,Qh=35841,jh=35842,eu=35843,tu=36196,nu=37492,iu=37496,su=37488,ru=37489,Zl=37490,au=37491,ou=37808,lu=37809,cu=37810,hu=37811,uu=37812,du=37813,fu=37814,pu=37815,mu=37816,gu=37817,_u=37818,xu=37819,vu=37820,yu=37821,Mu=36492,Su=36494,bu=36495,wu=36283,Tu=36284,Jl=36285,Au=36286;var Eu=0,Op=1,er="",no="srgb",Ru="srgb-linear",Cu="linear",$t="srgb";var Bp=512,zp=513,kp=514,Iu=515,Gp=516,Hp=517,Pu=518,Lu=519;var Jr=35048;var Du="300 es",Nu=2000;function yg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Mg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Mg.Float16Array=Float16Array;function Sg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ga(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Wp(){let e=Ga("canvas");return e.style.display="block",e}var rf={},Wr=null;function Uu(...e){let t="THREE."+e.shift();if(Wr)Wr("log",t,...e);else console.log(t,...e)}function Vp(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ct(...e){e=Vp(e);let t="THREE."+e.shift();if(Wr)Wr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function lt(...e){e=Vp(e);let t="THREE."+e.shift();if(Wr)Wr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ti(...e){let t=e.join(" ");if(t in rf)return;rf[t]=!0,ct(...e)}function Xp(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var qp={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ki{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fl=Math.PI/180,Ol=180/Math.PI;function $r(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[e&255]+Dn[e>>8&255]+Dn[e>>16&255]+Dn[e>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[n&63|128]+Dn[n>>8&255]+"-"+Dn[n>>16&255]+Dn[n>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function At(e,t,n){return Math.max(t,Math.min(n,e))}function bg(e,t){return(e%t+t)%t}function oh(e,t,n){return(1-n)*e+n*t}function $l(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Fu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wg(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Fu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Tg(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Fu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class de{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],_=s[r+2],x=s[r+3];if(u!==x||o!==d||l!==h||c!==_){let S=o*d+l*h+c*_+u*x;if(S<0)d=-d,h=-h,_=-_,x=-x,S=-S;let f=1-a;if(S<0.9995){let g=Math.acos(S),R=Math.sin(g);f=Math.sin(f*g)/R,a=Math.sin(a*g)/R,o=o*f+d*a,l=l*f+h*a,c=c*f+_*a,u=u*f+x*a}else{o=o*f+d*a,l=l*f+h*a,c=c*f+_*a,u=u*f+x*a;let g=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=g,l*=g,c*=g,u*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],d=s[r+1],h=s[r+2],_=s[r+3];return e[t]=a*_+c*u+o*h-l*d,e[t+1]=o*_+c*d+l*u-a*h,e[t+2]=l*_+c*h+a*d-o*u,e[t+3]=c*_-a*u-o*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),d=o(n/2),h=o(i/2),_=o(s/2);switch(r){case"XYZ":this._x=d*c*u+l*h*_,this._y=l*h*u-d*c*_,this._z=l*c*_+d*h*u,this._w=l*c*u-d*h*_;break;case"YXZ":this._x=d*c*u+l*h*_,this._y=l*h*u-d*c*_,this._z=l*c*_-d*h*u,this._w=l*c*u+d*h*_;break;case"ZXY":this._x=d*c*u-l*h*_,this._y=l*h*u+d*c*_,this._z=l*c*_+d*h*u,this._w=l*c*u-d*h*_;break;case"ZYX":this._x=d*c*u-l*h*_,this._y=l*h*u+d*c*_,this._z=l*c*_-d*h*u,this._w=l*c*u+d*h*_;break;case"YZX":this._x=d*c*u+l*h*_,this._y=l*h*u+d*c*_,this._z=l*c*_-d*h*u,this._w=l*c*u-d*h*_;break;case"XZY":this._x=d*c*u-l*h*_,this._y=l*h*u-d*c*_,this._z=l*c*_+d*h*u,this._w=l*c*u+d*h*_;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],d=n+a+u;if(d>0){let h=0.5/Math.sqrt(d+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var lh=new U,af=new Qi;class _t{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],_=n[8],x=i[0],S=i[3],f=i[6],g=i[1],R=i[4],E=i[7],w=i[2],C=i[5],I=i[8];return s[0]=r*x+a*g+o*w,s[3]=r*S+a*R+o*C,s[6]=r*f+a*E+o*I,s[1]=l*x+c*g+u*w,s[4]=l*S+c*R+u*C,s[7]=l*f+c*E+u*I,s[2]=d*x+h*g+_*w,s[5]=d*S+h*R+_*C,s[8]=d*f+h*E+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,d=a*o-c*s,h=l*s-r*o,_=t*u+n*d+i*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=d*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=h*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(e,t)),this}rotate(e){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ch=new _t,of=new _t().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),lf=new _t().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Ag(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:of,fromXYZ:lf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:of,fromXYZ:lf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Rt=Ag();function qi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Hr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Rr;class Ou{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Rr===void 0)Rr=Ga("canvas");Rr.width=e.width,Rr.height=e.height;let i=Rr.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=qi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(qi(t[n]/255)*255);else t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Eg=0;class io{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(hh(i[r].image));else s.push(hh(i[r]))}else s=hh(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function hh(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Ou.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return ct("Texture: Unable to serialize Texture."),{}}var Rg=0,uh=new U;class yn extends Ki{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=yn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=$r(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=300;yn.DEFAULT_ANISOTROPY=1;class jt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],u=o[8],d=o[1],h=o[5],_=o[9],x=o[2],S=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(u-x)<0.01&&Math.abs(_-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(u+x)<0.1&&Math.abs(_+S)<0.1&&Math.abs(l+h+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,E=(h+1)/2,w=(f+1)/2,C=(c+d)/4,I=(u+x)/4,m=(_+S)/4;if(R>E&&R>w)if(R<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(R),i=C/n,s=I/n;else if(E>w)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=C/i,s=m/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=I/s,i=m/s;return this.set(n,i,s,t),this}let g=Math.sqrt((S-_)*(S-_)+(u-x)*(u-x)+(d-c)*(d-c));if(Math.abs(g)<0.001)g=1;return this.x=(S-_)/g,this.y=(u-x)/g,this.z=(d-c)/g,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bu extends Ki{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new yn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new io(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends Bu{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Kl extends yn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zu extends yn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Nt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,u,d,h,_,x,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,d,h,_,x,S)}set(e,t,n,i,s,r,a,o,l,c,u,d,h,_,x,S){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=u,f[14]=d,f[3]=h,f[7]=_,f[11]=x,f[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Cr.setFromMatrixColumn(e,0).length(),s=1/Cr.setFromMatrixColumn(e,1).length(),r=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*c,h=r*u,_=a*c,x=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=h+_*l,t[5]=d-x*l,t[9]=-a*o,t[2]=x-d*l,t[6]=_+h*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,h=o*u,_=l*c,x=l*u;t[0]=d+x*a,t[4]=_*a-h,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=h*a-_,t[6]=x+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,h=o*u,_=l*c,x=l*u;t[0]=d-x*a,t[4]=-r*u,t[8]=_+h*a,t[1]=h+_*a,t[5]=r*c,t[9]=x-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,h=r*u,_=a*c,x=a*u;t[0]=o*c,t[4]=_*l-h,t[8]=d*l+x,t[1]=o*u,t[5]=x*l+d,t[9]=h*l-_,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,h=r*l,_=a*o,x=a*l;t[0]=o*c,t[4]=x-d*u,t[8]=_*u+h,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*u+_,t[10]=d-x*u}else if(e.order==="XZY"){let d=r*o,h=r*l,_=a*o,x=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=d*u+x,t[5]=r*c,t[9]=h*u-_,t[2]=_*u-h,t[6]=a*c,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Ig)}lookAt(e,t,n){let i=this.elements;if($n.subVectors(e,t),$n.lengthSq()===0)$n.z=1;if($n.normalize(),ms.crossVectors(n,$n),ms.lengthSq()===0){if(Math.abs(n.z)===1)$n.x+=0.0001;else $n.z+=0.0001;$n.normalize(),ms.crossVectors(n,$n)}return ms.normalize(),tl.crossVectors($n,ms),i[0]=ms.x,i[4]=tl.x,i[8]=$n.x,i[1]=ms.y,i[5]=tl.y,i[9]=$n.y,i[2]=ms.z,i[6]=tl.z,i[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],_=n[2],x=n[6],S=n[10],f=n[14],g=n[3],R=n[7],E=n[11],w=n[15],C=i[0],I=i[4],m=i[8],b=i[12],L=i[1],G=i[5],B=i[9],Y=i[13],k=i[2],z=i[6],Q=i[10],se=i[14],X=i[3],oe=i[7],K=i[11],te=i[15];return s[0]=r*C+a*L+o*k+l*X,s[4]=r*I+a*G+o*z+l*oe,s[8]=r*m+a*B+o*Q+l*K,s[12]=r*b+a*Y+o*se+l*te,s[1]=c*C+u*L+d*k+h*X,s[5]=c*I+u*G+d*z+h*oe,s[9]=c*m+u*B+d*Q+h*K,s[13]=c*b+u*Y+d*se+h*te,s[2]=_*C+x*L+S*k+f*X,s[6]=_*I+x*G+S*z+f*oe,s[10]=_*m+x*B+S*Q+f*K,s[14]=_*b+x*Y+S*se+f*te,s[3]=g*C+R*L+E*k+w*X,s[7]=g*I+R*G+E*z+w*oe,s[11]=g*m+R*B+E*Q+w*K,s[15]=g*b+R*Y+E*se+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],d=e[10],h=e[14],_=e[3],x=e[7],S=e[11],f=e[15],g=o*h-l*d,R=a*h-l*u,E=a*d-o*u,w=r*h-l*c,C=r*d-o*c,I=r*u-a*c;return t*(x*g-S*R+f*E)-n*(_*g-S*w+f*C)+i*(_*R-x*w+f*I)-s*(_*E-x*C+S*I)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],d=e[10],h=e[11],_=e[12],x=e[13],S=e[14],f=e[15],g=t*a-n*r,R=t*o-i*r,E=t*l-s*r,w=n*o-i*a,C=n*l-s*a,I=i*l-s*o,m=c*x-u*_,b=c*S-d*_,L=c*f-h*_,G=u*S-d*x,B=u*f-h*x,Y=d*f-h*S,k=g*Y-R*B+E*G+w*L-C*b+I*m;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/k;return e[0]=(a*Y-o*B+l*G)*z,e[1]=(i*B-n*Y-s*G)*z,e[2]=(x*I-S*C+f*w)*z,e[3]=(d*C-u*I-h*w)*z,e[4]=(o*L-r*Y-l*b)*z,e[5]=(t*Y-i*L+s*b)*z,e[6]=(S*E-_*I-f*R)*z,e[7]=(c*I-d*E+h*R)*z,e[8]=(r*B-a*L+l*m)*z,e[9]=(n*L-t*B-s*m)*z,e[10]=(_*C-x*E+f*g)*z,e[11]=(u*E-c*C-h*g)*z,e[12]=(a*b-r*G-o*m)*z,e[13]=(t*G-n*b+i*m)*z,e[14]=(x*R-_*w-S*g)*z,e[15]=(c*w-u*R+d*g)*z,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,d=s*l,h=s*c,_=s*u,x=r*c,S=r*u,f=a*u,g=o*l,R=o*c,E=o*u,{x:w,y:C,z:I}=n;return i[0]=(1-(x+f))*w,i[1]=(h+E)*w,i[2]=(_-R)*w,i[3]=0,i[4]=(h-E)*C,i[5]=(1-(d+f))*C,i[6]=(S+g)*C,i[7]=0,i[8]=(_+R)*I,i[9]=(S-g)*I,i[10]=(1-(d+x))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Cr.set(i[0],i[1],i[2]).length(),a=Cr.set(i[4],i[5],i[6]).length(),o=Cr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;di.copy(this);let l=1/r,c=1/a,u=1/o;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=c,di.elements[5]*=c,di.elements[6]*=c,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),_,x;if(o)_=s/(r-s),x=r*s/(r-s);else if(a===2000)_=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)_=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),_,x;if(o)_=1/(r-s),x=r/(r-s);else if(a===2000)_=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)_=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Cr=new U,di=new Nt,Cg=new U(0,0,0),Ig=new U(1,1,1),ms=new U,tl=new U,$n=new U,cf=new Nt,hf=new Qi;class Yi{constructor(e=0,t=0,n=0,i=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],d=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(At(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-At(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(At(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(At(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-At(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hf.setFromEuler(this),this.setFromQuaternion(hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class so{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Pg=0,uf=new U,Ir=new Qi,Gi=new Nt,nl=new U,Pa=new U,Lg=new U,Dg=new Qi,df=new U(1,0,0),ff=new U(0,1,0),pf=new U(0,0,1),mf={type:"added"},Ng={type:"removed"},Pr={type:"childadded",child:null},dh={type:"childremoved",child:null},fh=!0,ph=!0;class Rn extends Ki{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();let e=new U,t=new Yi,n=new Qi,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new _t}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=fh,this.matrixWorldAutoUpdate=ph,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(ff,e)}rotateZ(e){return this.rotateOnAxis(pf,e)}translateOnAxis(e,t){return uf.copy(e).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(ff,e)}translateZ(e){return this.translateOnAxis(pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)nl.copy(e);else nl.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Gi.lookAt(Pa,nl,this.up);else Gi.lookAt(nl,Pa,this.up);if(this.quaternion.setFromRotationMatrix(Gi),i)Gi.extractRotation(i.matrixWorld),Ir.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ir.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return lt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mf),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null;else lt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ng),dh.child=e,this.dispatchEvent(dh),dh.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld);return e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mf),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,Lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),d=r(e.skeletons),h=r(e.animations),_=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(_.length>0)n.nodes=_}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ph=e}}Rn.DEFAULT_UP=new U(0,1,0);class Un extends Rn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Ug={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let S=t.getJointPose(x,n),f=this._getHandJoint(l,x);if(S!==null)f.matrix.fromArray(S.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=S.radius;f.visible=S!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=0.02,_=0.005;if(l.inputState.pinching&&d>h+_)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=h-_)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Ug)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function mh(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Rt.workingColorSpace){if(e=bg(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=mh(r,s,e+0.3333333333333333),this.g=mh(r,s,e),this.b=mh(r,s,e-0.3333333333333333)}return Rt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ct("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Yp[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else ct("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Rt.workingToColorSpace(Nn.copy(this),e),Math.round(At(Nn.r*255,0,255))*65536+Math.round(At(Nn.g*255,0,255))*256+Math.round(At(Nn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Nn.copy(this),t);let{r:n,g:i,b:s}=Nn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e="srgb"){Rt.workingToColorSpace(Nn.copy(this),e);let{r:t,g:n,b:i}=Nn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(fi),e.getHSL(Hs),fi.s===0)fi.h=Hs.h;if(Hs.s===0)Hs.h=fi.h;let n=oh(fi.h,Hs.h,t),i=oh(fi.s,Hs.s,t),s=oh(fi.l,Hs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Nn=new et;et.NAMES=Yp;class Kr extends Rn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var pi=new U,Hi=new U,gh=new U,Wi=new U,Lr=new U,Dr=new U,gf=new U,_h=new U,xh=new U,vh=new U,yh=new jt,Mh=new jt,Sh=new jt;class Ti{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pi.subVectors(e,t),i.cross(pi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){pi.subVectors(i,t),Hi.subVectors(n,t),gh.subVectors(e,t);let r=pi.dot(pi),a=pi.dot(Hi),o=pi.dot(gh),l=Hi.dot(Hi),c=Hi.dot(gh),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*o-a*c)*d,_=(r*c-a*o)*d;return s.set(1-h-_,_,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Wi)===null)return!1;return Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Wi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Wi.x),o.addScaledVector(r,Wi.y),o.addScaledVector(a,Wi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return yh.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),yh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,n),Sh.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(yh,s.x),r.addScaledVector(Mh,s.y),r.addScaledVector(Sh,s.z),r}static isFrontFacing(e,t,n,i){return pi.subVectors(n,t),Hi.subVectors(e,t),pi.cross(Hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),pi.cross(Hi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ti.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Lr.subVectors(i,n),Dr.subVectors(s,n),_h.subVectors(e,n);let o=Lr.dot(_h),l=Dr.dot(_h);if(o<=0&&l<=0)return t.copy(n);xh.subVectors(e,i);let c=Lr.dot(xh),u=Dr.dot(xh);if(c>=0&&u<=c)return t.copy(i);let d=o*u-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Lr,r);vh.subVectors(e,s);let h=Lr.dot(vh),_=Dr.dot(vh);if(_>=0&&h<=_)return t.copy(s);let x=h*l-o*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Dr,a);let S=c*_-h*u;if(S<=0&&u-c>=0&&h-_>=0)return gf.subVectors(s,i),a=(u-c)/(u-c+(h-_)),t.copy(i).addScaledVector(gf,a);let f=1/(S+x+d);return r=x*f,a=d*f,t.copy(n).addScaledVector(Lr,r).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ji{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,mi);else mi.fromBufferAttribute(s,r);mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();il.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();il.copy(n.boundingBox)}il.applyMatrix4(e.matrixWorld),this.union(il)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(La),sl.subVectors(this.max,La),Nr.subVectors(e.a,La),Ur.subVectors(e.b,La),Fr.subVectors(e.c,La),!bh(Fg,Nr,Ur,Fr,sl))return!1;gs.subVectors(Ur,Nr),_s.subVectors(Fr,Ur),Ws.subVectors(Nr,Fr);let t=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Ws.z,Ws.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Ws.z,0,-Ws.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Ws.y,Ws.x,0];if(!bh(t,Nr,Ur,Fr,sl))return!1;return rl.crossVectors(gs,_s),t=[rl.x,rl.y,rl.z],bh(t,Nr,Ur,Fr,sl)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(mi).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Vi=[new U,new U,new U,new U,new U,new U,new U,new U],mi=new U,il=new ji,Nr=new U,Ur=new U,Fr=new U,gs=new U,_s=new U,Ws=new U,La=new U,sl=new U,rl=new U,Vs=new U,Fg=[1,0,0,0,1,0,0,0,1];function bh(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Vs.fromArray(e,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=n.dot(Vs),u=i.dot(Vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var gn=new U,al=new de,Og=0;class Ei extends Ki{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Fu(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tg(e,this.array)}}class Ql extends Ei{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class jl extends Ei{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Ei{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Bg=new ji,Da=new U,wh=new U;class es{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Bg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Da.subVectors(e,this.center);let t=Da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Da,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Da.copy(e.center).add(wh)),this.expandByPoint(Da.copy(e.center).sub(wh));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var zg=0,ei=new Nt,Th=new Rn,Or=new U,Kn=new ji,Na=new ji,Si=new U,ol=new U,ll=new U;class en extends Ki{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((yg(e))?jl:Ql)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new _t().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ji;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Kn.setFromBufferAttribute(s),this.morphTargetsRelative)ol.addVectors(this.boundingBox.min,Kn.min),ll.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(ol),this.boundingBox.expandByPoint(ll);else this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new es;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Na.setFromBufferAttribute(a),this.morphTargetsRelative)ol.addVectors(Kn.min,Na.min),ll.addVectors(Kn.max,Na.max),Kn.expandByPoint(ol),Kn.expandByPoint(ll);else Kn.expandByPoint(Na.min),Kn.expandByPoint(Na.max)}Kn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Si.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Si));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Si.fromBufferAttribute(a,l),o)Or.fromBufferAttribute(e,l),Si.add(Or);i=Math.max(i,n.distanceToSquared(Si))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ei(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new U,o[b]=new U;let c=new U,u=new U,d=new U,h=new de,_=new de,x=new de,S=new U,f=new U;function g(b,L,G){l[b]=l[L]=l[G]=1,c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,G),h.fromBufferAttribute(s,b),_.fromBufferAttribute(s,L),x.fromBufferAttribute(s,G),u.sub(c),d.sub(c),_.sub(h),x.sub(h);let B=1/(_.x*x.y-x.x*_.y);if(!isFinite(B))return;S.copy(u).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(B),f.copy(d).multiplyScalar(_.x).addScaledVector(u,-x.x).multiplyScalar(B),a[b].add(S),a[L].add(S),a[G].add(S),o[b].add(f),o[L].add(f),o[G].add(f)}let R=this.groups;if(R.length===0)R=[{start:0,count:e.count}];for(let b=0,L=R.length;b<L;++b){let G=R[b],{start:B,count:Y}=G;for(let k=B,z=Math.min(e.count,B+Y);k<z;k+=3)g(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new U,w=new U,C=new U,I=new U;function m(b){C.fromBufferAttribute(i,b),I.copy(C);let L=a[b];if(E.copy(L),E.sub(C.multiplyScalar(C.dot(L))).normalize(),E.lengthSq()===0){if(Math.abs(I.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(I,E).normalize()}w.crossVectors(I,L);let B=w.dot(o[b])<0?-1:1;r.setXYZW(b,E.x,E.y,E.z,B)}for(let b=0,L=n.count;b<L;++b)if(l[b])m(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ei(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U;if(e)for(let d=0,h=e.count;d<h;d+=3){let _=e.getX(d+0),x=e.getX(d+1),S=e.getX(d+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),a.add(c),o.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,d=new l.constructor(o.length*c),h=0,_=0;for(let x=0,S=o.length;x<S;x++){if(a.isInterleavedBufferAttribute)h=o[x]*a.data.stride+a.offset;else h=o[x]*c;for(let f=0;f<c;f++)d[_++]=l[h++]}return new Ei(d,c,u)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new en,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=e(d,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ah=new U,kg=new U,Gg=new _t;class wi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ah.subVectors(n,t).cross(kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ah),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gg.getNormalMatrix(e),i=this.coplanarPoint(Ah).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Hg=0;class ts extends Ki{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new et().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new wi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new de().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Xi=new U,Eh=new U,cl=new U,hl=new U;class Qr{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Eh.copy(e).add(t).multiplyScalar(0.5),cl.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(Eh);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(cl),a=hl.dot(this.direction),o=-hl.dot(cl),l=hl.lengthSq(),c=Math.abs(1-r*r),u,d,h,_;if(c>0)if(u=r*o-a,d=r*a-o,_=s*c,u>=0)if(d>=-_)if(d<=_){let x=1/c;u*=x,d*=x,h=u*(u+r*d+2*a)+d*(r*u+d+2*o)+l}else d=s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else d=-s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else if(d<=-_)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else if(d<=_)u=0,d=Math.min(Math.max(-s,-o),s),h=d*(d+2*o)+l;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Eh).addScaledVector(cl,d);return h}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u;else a=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-r.x,d=e.y-r.y,h=e.z-r.z,_=t.x-r.x,x=t.y-r.y,S=t.z-r.z,f=n.x-r.x,g=n.y-r.y,R=n.z-r.z,E=Math.abs(o),w=Math.abs(l),C=Math.abs(c),I,m,b,L,G,B,Y,k,z,Q,se,X;if(E>=w&&E>=C)if(b=o,B=u,z=_,X=f,o>=0)I=l,m=c,L=d,G=h,Y=x,k=S,Q=g,se=R;else I=c,m=l,L=h,G=d,Y=S,k=x,Q=R,se=g;else if(w>=C)if(b=l,B=d,z=x,X=g,l>=0)I=c,m=o,L=h,G=u,Y=S,k=_,Q=R,se=f;else I=o,m=c,L=u,G=h,Y=_,k=S,Q=f,se=R;else if(b=c,B=h,z=S,X=R,c>=0)I=o,m=l,L=u,G=d,Y=_,k=x,Q=f,se=g;else I=l,m=o,L=d,G=u,Y=x,k=_,Q=g,se=f;if(b===0)return null;let oe=I/b,K=m/b,te=1/b,Ue=L-oe*B,Fe=G-K*B,re=Y-oe*z,pe=k-K*z,ke=Q-oe*X,Se=se-K*X,_e=ke*pe-Se*re,Oe=Ue*Se-Fe*ke,it=re*Fe-pe*Ue;if(i){if(_e<0||Oe<0||it<0)return null}else if((_e<0||Oe<0||it<0)&&(_e>0||Oe>0||it>0))return null;let st=_e+Oe+it;if(st===0)return null;let F=te*(_e*B+Oe*z+it*X);if(st>0?F<0:F>0)return null;return this.at(F/st,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut extends ts{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var _f=new Nt,Xs=new Qr,ul=new es,xf=new U,dl=new U,fl=new U,pl=new U,vf=new U,yf=new U,Mf=new U,ml=new de,gl=new de,_l=new de,Rh=new jt,xl=new jt,Sf=new U,vl=new U;class Ve extends Rn{constructor(e=new en,t=new Ut){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){xl.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(Rh.fromBufferAttribute(r[l],t),a)xl.addScaledVector(Rh,u);else xl.addScaledVector(Rh.sub(n),u)}n.add(xl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ul.copy(n.boundingSphere),ul.applyMatrix4(s),Xs.copy(e.ray).recast(e.near),ul.containsPoint(Xs.origin)===!1){if(Xs.intersectSphere(ul,xf)===null)return;if(Xs.origin.distanceToSquared(xf)>(e.far-e.near)**2)return}if(_f.copy(s).invert(),Xs.copy(e.ray).applyMatrix4(_f),n.boundingBox!==null){if(Xs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Xs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let _=0,x=d.length;_<x;_++){let S=d[_],f=r[S.materialIndex],g=Math.max(S.start,h.start),R=Math.min(a.count,Math.min(S.start+S.count,h.start+h.count));for(let E=g,w=R;E<w;E+=3){let C=a.getX(E),I=a.getX(E+1),m=a.getX(E+2);if(i=yl(this,f,e,n,l,c,u,C,I,m),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let _=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let S=_,f=x;S<f;S+=3){let g=a.getX(S),R=a.getX(S+1),E=a.getX(S+2);if(i=yl(this,r,e,n,l,c,u,g,R,E),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let _=0,x=d.length;_<x;_++){let S=d[_],f=r[S.materialIndex],g=Math.max(S.start,h.start),R=Math.min(o.count,Math.min(S.start+S.count,h.start+h.count));for(let E=g,w=R;E<w;E+=3){let C=E,I=E+1,m=E+2;if(i=yl(this,f,e,n,l,c,u,C,I,m),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let _=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let S=_,f=x;S<f;S+=3){let g=S,R=S+1,E=S+2;if(i=yl(this,r,e,n,l,c,u,g,R,E),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function Wg(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;vl.copy(o),vl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vl);if(c<n.near||c>n.far)return null;return{distance:c,point:vl.clone(),object:e}}function yl(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,dl),e.getVertexAttribute("position",l,fl),e.getVertexAttribute("position",c,pl);let u=Wg(e,t,n,i,dl,fl,pl,Sf);if(u){let d=new U;if(Ti.getBarycoord(Sf,dl,fl,pl,d),s)e.getVertexAttribute("uv",o,ml),e.getVertexAttribute("uv",l,gl),e.getVertexAttribute("uv",c,_l),u.uv=new de().addScaledVector(ml,d.x).addScaledVector(gl,d.y).addScaledVector(_l,d.z);if(r)e.getVertexAttribute("uv1",o,ml),e.getVertexAttribute("uv1",l,gl),e.getVertexAttribute("uv1",c,_l),u.uv1=new de().addScaledVector(ml,d.x).addScaledVector(gl,d.y).addScaledVector(_l,d.z);if(a){if(e.getVertexAttribute("normal",o,vf),e.getVertexAttribute("normal",l,yf),e.getVertexAttribute("normal",c,Mf),u.normal=new U().addScaledVector(vf,d.x).addScaledVector(yf,d.y).addScaledVector(Mf,d.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new U,materialIndex:0};Ti.getNormal(dl,fl,pl,h.normal),u.face=h,u.barycoord=d}return u}class ec extends yn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,u,d){super(null,r,a,o,l,c,i,s,u,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bl extends Ei{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Br=new Nt,bf=new Nt,Ml=[],wf=new ji,Vg=new Nt,Ua=new Ve,Fa=new es;class tc extends Ve{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new ji;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),wf.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new es;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Fa.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Fa.copy(this.boundingSphere),Fa.applyMatrix4(n),e.ray.intersectsSphere(Fa)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Br),bf.multiplyMatrices(n,Br),Ua.matrixWorld=bf,Ua.raycast(e,Ml);for(let r=0,a=Ml.length;r<a;r++){let o=Ml[r];o.instanceId=s,o.object=this,t.push(o)}Ml.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ec(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var qs=new es,Xg=new de(0.5,0.5),Sl=new U;class Ys{constructor(e=new wi,t=new wi,n=new wi,i=new wi,s=new wi,r=new wi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],_=s[8],x=s[9],S=s[10],f=s[11],g=s[12],R=s[13],E=s[14],w=s[15];if(i[0].setComponents(l-r,h-c,f-_,w-g).normalize(),i[1].setComponents(l+r,h+c,f+_,w+g).normalize(),i[2].setComponents(l+a,h+u,f+x,w+R).normalize(),i[3].setComponents(l-a,h-u,f-x,w-R).normalize(),n)i[4].setComponents(o,d,S,E).normalize(),i[5].setComponents(l-o,h-d,f-S,w-E).normalize();else if(i[4].setComponents(l-o,h-d,f-S,w-E).normalize(),t===2000)i[5].setComponents(l+o,h+d,f+S,w+E).normalize();else if(t===2001)i[5].setComponents(o,d,S,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=Xg.distanceTo(e.center);return qs.radius=0.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Sl.x=i.normal.x>0?e.max.x:e.min.x,Sl.y=i.normal.y>0?e.max.y:e.min.y,Sl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Tf=new Nt;class nc{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Tf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ys;n[i].setFromProjectionMatrix(Tf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ys;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new nc().copy(this)}}class jr extends ts{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var zl=new U,kl=new U,Af=new Nt,Oa=new Qr,bl=new es,Ch=new U,Ef=new U;class ku extends Rn{constructor(e=new en,t=new jr){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)zl.fromBufferAttribute(t,i-1),kl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=zl.distanceTo(kl);e.setAttribute("lineDistance",new at(n,1))}else ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(bl.copy(n.boundingSphere),bl.applyMatrix4(i),bl.radius+=s,e.ray.intersectsSphere(bl)===!1)return;Af.copy(i).invert(),Oa.copy(e.ray).applyMatrix4(Af);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),_=Math.min(c.count,r.start+r.count);for(let x=h,S=_-1;x<S;x+=l){let f=c.getX(x),g=c.getX(x+1),R=wl(this,e,Oa,o,f,g,x);if(R)t.push(R)}if(this.isLineLoop){let x=c.getX(_-1),S=c.getX(h),f=wl(this,e,Oa,o,x,S,_-1);if(f)t.push(f)}}else{let h=Math.max(0,r.start),_=Math.min(d.count,r.start+r.count);for(let x=h,S=_-1;x<S;x+=l){let f=wl(this,e,Oa,o,x,x+1,x);if(f)t.push(f)}if(this.isLineLoop){let x=wl(this,e,Oa,o,_-1,h,_-1);if(x)t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wl(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(zl.fromBufferAttribute(o,s),kl.fromBufferAttribute(o,r),n.distanceSqToSegment(zl,kl,Ch,Ef)>i)return;Ch.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ch);if(c<t.near||c>t.far)return;return{distance:c,point:Ef.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Rf=new U,Cf=new U;class ao extends ku{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Rf.fromBufferAttribute(t,i),Cf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rf.distanceTo(Cf);e.setAttribute("lineDistance",new at(n,1))}else ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gu extends ts{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var If=new Nt,Uh=new Qr,Tl=new es,Al=new U;class ns extends Rn{constructor(e=new en,t=new Gu){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Tl.copy(n.boundingSphere),Tl.applyMatrix4(i),Tl.radius+=s,e.ray.intersectsSphere(Tl)===!1)return;If.copy(i).invert(),Uh.copy(e.ray).applyMatrix4(If);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let _=d,x=h;_<x;_++){let S=l.getX(_);Al.fromBufferAttribute(u,S),Pf(Al,S,o,i,e,t,this)}}else{let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let _=d,x=h;_<x;_++)Al.fromBufferAttribute(u,_),Pf(Al,_,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Pf(e,t,n,i,s,r,a){let o=Uh.distanceSqToPoint(e);if(o<n){let l=new U;Uh.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ic extends yn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sc extends yn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ms extends yn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class rc extends Ms{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ac extends yn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qn extends en{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],d=0,h=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2));function _(x,S,f,g,R,E,w,C,I,m,b){let L=E/I,G=w/m,B=E/2,Y=w/2,k=C/2,z=I+1,Q=m+1,se=0,X=0,oe=new U;for(let K=0;K<Q;K++){let te=K*G-Y;for(let Ue=0;Ue<z;Ue++){let Fe=Ue*L-B;oe[x]=Fe*g,oe[S]=te*R,oe[f]=k,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[S]=0,oe[f]=C>0?1:-1,c.push(oe.x,oe.y,oe.z),u.push(Ue/I),u.push(1-K/m),se+=1}}for(let K=0;K<m;K++)for(let te=0;te<I;te++){let Ue=d+te+z*K,Fe=d+te+z*(K+1),re=d+(te+1)+z*(K+1),pe=d+(te+1)+z*K;o.push(Ue,Fe,pe),o.push(Fe,re,pe),X+=6}a.addGroup(h,X,b),h+=X,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class is extends en{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new U,c=new de;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,d=3;u<=t;u++,d+=3){let h=n+u/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ss extends en{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],d=[],h=[],_=0,x=[],S=n/2,f=0;if(g(),r===!1){if(e>0)R(!0);if(t>0)R(!1)}this.setIndex(c),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(h,2));function g(){let E=new U,w=new U,C=0,I=(t-e)/n;for(let m=0;m<=s;m++){let b=[],L=m/s,G=L*(t-e)+e;for(let B=0;B<=i;B++){let Y=B/i,k=Y*o+a,z=Math.sin(k),Q=Math.cos(k);w.x=G*z,w.y=-L*n+S,w.z=G*Q,u.push(w.x,w.y,w.z),E.set(z,I,Q).normalize(),d.push(E.x,E.y,E.z),h.push(Y,1-L),b.push(_++)}x.push(b)}for(let m=0;m<i;m++)for(let b=0;b<s;b++){let L=x[b][m],G=x[b+1][m],B=x[b+1][m+1],Y=x[b][m+1];if(e>0||b!==0)c.push(L,G,Y),C+=3;if(t>0||b!==s-1)c.push(G,B,Y),C+=3}l.addGroup(f,C,0),f+=C}function R(E){let w=_,C=new de,I=new U,m=0,b=E===!0?e:t,L=E===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,S*L,0),d.push(0,L,0),h.push(0.5,0.5),_++;let G=_;for(let B=0;B<=i;B++){let k=B/i*o+a,z=Math.cos(k),Q=Math.sin(k);I.x=b*Q,I.y=S*L,I.z=b*z,u.push(I.x,I.y,I.z),d.push(0,L,0),C.x=z*0.5+0.5,C.y=Q*0.5*L+0.5,h.push(C.x,C.y),_++}for(let B=0;B<i;B++){let Y=w+B,k=G+B;if(E===!0)c.push(k,k+1,Y);else c.push(k+1,k,Y);m+=3}l.addGroup(f,m,E===!0?1:2),f+=m}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oo extends Ss{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new oo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}var El=new U,Rl=new U,Ih=new U,Cl=new Ti;class oc extends en{constructor(e=null,t=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Fl*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,l=[0,0,0],c=["a","b","c"],u=[,,,],d=new Map,h=[];for(let _=0;_<o;_+=3){if(r)l[0]=r.getX(_),l[1]=r.getX(_+1),l[2]=r.getX(_+2);else l[0]=_,l[1]=_+1,l[2]=_+2;let{a:x,b:S,c:f}=Cl;if(x.fromBufferAttribute(a,l[0]),S.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),Cl.getNormal(Ih),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[0]===u[1]||u[1]===u[2]||u[2]===u[0])continue;for(let g=0;g<3;g++){let R=(g+1)%3,E=u[g],w=u[R],C=Cl[c[g]],I=Cl[c[R]],m=`${E}_${w}`,b=`${w}_${E}`,L=d.get(b);if(L){if(Ih.dot(L.normal)<=s)h.push(C.x,C.y,C.z),h.push(I.x,I.y,I.z);d.set(b,null)}else if(!d.has(m))d.set(m,{index0:l[g],index1:l[R],normal:Ih.clone()})}}for(let _ of d.values())if(_){let{index0:x,index1:S}=_;El.fromBufferAttribute(a,x),Rl.fromBufferAttribute(a,S),h.push(El.x,El.y,El.z),h.push(Rl.x,Rl.y,Rl.z)}this.setAttribute("position",new at(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,h=(r-c)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new de:new U);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],r=[],a=new U,o=new Nt;for(let h=0;h<=e;h++){let _=h/e;i[h]=this.getTangentAt(_,new U)}s[0]=new U,r[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(At(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(o.makeRotationAxis(a,_))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(At(s[0].dot(s[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)h=-h;for(let _=1;_<=e;_++)s[_].applyMatrix4(o.makeRotationAxis(i[_],h*_)),r[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class lo extends ni{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new de){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,h=l-this.aY;o=d*c-h*u+this.aX,l=d*u+h*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hu extends lo{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Wu(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,_=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,_*=u,s(a,o,h,_)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Lf=new U,Df=new U,Ph=new Wu,Lh=new Wu,Dh=new Wu;class Vu extends ni{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Df.subVectors(i[0],i[1]).add(i[0]),l=Df;let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Lf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Lf;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?0.5:0.25,_=Math.pow(l.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(d),h),S=Math.pow(d.distanceToSquared(c),h);if(x<0.0001)x=1;if(_<0.0001)_=x;if(S<0.0001)S=x;Ph.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,_,x,S),Lh.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,_,x,S),Dh.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,_,x,S)}else if(this.curveType==="catmullrom")Ph.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),Lh.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Dh.initCatmullRom(l.z,u.z,d.z,c.z,this.tension);return n.set(Ph.calc(o),Lh.calc(o),Dh.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Nf(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function qg(e,t){let n=1-e;return n*n*t}function Yg(e,t){return 2*(1-e)*e*t}function Zg(e,t){return e*e*t}function za(e,t,n,i){return qg(e,t)+Yg(e,n)+Zg(e,i)}function Jg(e,t){let n=1-e;return n*n*n*t}function $g(e,t){let n=1-e;return 3*n*n*e*t}function Kg(e,t){return 3*(1-e)*e*e*t}function Qg(e,t){return e*e*e*t}function ka(e,t,n,i,s){return Jg(e,t)+$g(e,n)+Kg(e,i)+Qg(e,s)}class lc extends ni{constructor(e=new de,t=new de,n=new de,i=new de){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ka(e,i.x,s.x,r.x,a.x),ka(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xu extends ni{constructor(e=new U,t=new U,n=new U,i=new U){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ka(e,i.x,s.x,r.x,a.x),ka(e,i.y,s.y,r.y,a.y),ka(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cc extends ni{constructor(e=new de,t=new de){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qu extends ni{constructor(e=new U,t=new U){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hc extends ni{constructor(e=new de,t=new de,n=new de){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(za(e,i.x,s.x,r.x),za(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yu extends ni{constructor(e=new U,t=new U,n=new U){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(za(e,i.x,s.x,r.x),za(e,i.y,s.y,r.y),za(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uc extends ni{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Nf(a,o.x,l.x,c.x,u.x),Nf(a,o.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}}var Fh=Object.freeze({__proto__:null,ArcCurve:Hu,CatmullRomCurve3:Vu,CubicBezierCurve:lc,CubicBezierCurve3:Xu,EllipseCurve:lo,LineCurve:cc,LineCurve3:qu,QuadraticBezierCurve:hc,QuadraticBezierCurve3:Yu,SplineCurve:uc});class Zu extends ni{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Fh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Gl extends Zu{constructor(e){super();if(this.type="Path",this.currentPoint=new de,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cc(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new hc(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new lc(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new lo(e,t,n,i,s,r,a,o);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ea extends Gl{constructor(e){super(e);this.uuid=$r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Gl().fromJSON(i))}return this}}function jg(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Zp(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=s0(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let u=o,d=l;for(let h=n;h<s;h+=n){let _=e[h],x=e[h+1];if(_<o)o=_;if(x<l)l=x;if(_>u)u=_;if(x>d)d=x}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ha(r,a,n,o,l,c,0),a}function Zp(e,t,n,i,s){let r;if(s===m0(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Uf(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Uf(a/i|0,e[a],e[a+1],r);if(r&&Vr(r,r.next))Va(r),r=r.next;return r}function Zs(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Vr(n,n.next)||cn(n.prev,n,n.next)===0)){if(Va(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ha(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)c0(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?t0(e,i,s,r):e0(e)){t.push(l.i,e.i,c.i),Va(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Ha(Zs(e),t,n,i,s,r,1);else if(a===1)e=n0(Zs(e),t),Ha(e,t,n,i,s,r,2);else if(a===2)i0(e,t,n,i,s,r);break}}}function e0(e){let t=e.prev,n=e,i=e.next;if(cn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),_=Math.max(o,l,c),x=i.next;while(x!==t){if(x.x>=u&&x.x<=h&&x.y>=d&&x.y<=_&&Ba(s,o,r,l,a,c,x.x,x.y)&&cn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function t0(e,t,n,i){let s=e.prev,r=e,a=e.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,_=Math.min(o,l,c),x=Math.min(u,d,h),S=Math.max(o,l,c),f=Math.max(u,d,h),g=Oh(_,x,t,n,i),R=Oh(S,f,t,n,i),{prevZ:E,nextZ:w}=e;while(E&&E.z>=g&&w&&w.z<=R){if(E.x>=_&&E.x<=S&&E.y>=x&&E.y<=f&&E!==s&&E!==a&&Ba(o,u,l,d,c,h,E.x,E.y)&&cn(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,w.x>=_&&w.x<=S&&w.y>=x&&w.y<=f&&w!==s&&w!==a&&Ba(o,u,l,d,c,h,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(E&&E.z>=g){if(E.x>=_&&E.x<=S&&E.y>=x&&E.y<=f&&E!==s&&E!==a&&Ba(o,u,l,d,c,h,E.x,E.y)&&cn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(w&&w.z<=R){if(w.x>=_&&w.x<=S&&w.y>=x&&w.y<=f&&w!==s&&w!==a&&Ba(o,u,l,d,c,h,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function n0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Vr(i,s)&&$p(i,n,n.next,s)&&Wa(i,s)&&Wa(s,i))t.push(i.i,n.i,s.i),Va(n),Va(n.next),n=e=s;n=n.next}while(n!==e);return Zs(n)}function i0(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&d0(a,o)){let l=Kp(a,o);a=Zs(a,a.next),l=Zs(l,l.next),Ha(a,t,n,i,s,r,0),Ha(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function s0(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Zp(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(u0(c))}s.sort(r0);for(let r=0;r<s.length;r++)n=a0(s[r],n);return n}function r0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function a0(e,t){let n=o0(e,t);if(!n)return t;let i=Kp(n,e);return Zs(i,i.next),Zs(n,n.next)}function o0(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Vr(e,n))return n;do{if(Vr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Jp(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(Wa(n,e)&&(d<u||d===u&&(n.x>a.x||n.x===a.x&&l0(a,n))))a=n,u=d}n=n.next}while(n!==o);return a}function l0(e,t){return cn(e.prev,e,t.prev)<0&&cn(t.next,e,e.next)<0}function c0(e,t,n,i){let s=e;do{if(s.z===0)s.z=Oh(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,h0(s)}function h0(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Oh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function u0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Jp(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Ba(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Jp(e,t,n,i,s,r,a,o)}function d0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!f0(e,t)&&(Wa(e,t)&&Wa(t,e)&&p0(e,t)&&(cn(e.prev,e,t.prev)||cn(e,t.prev,t))||Vr(e,t)&&cn(e.prev,e,e.next)>0&&cn(t.prev,t,t.next)>0)}function cn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Vr(e,t){return e.x===t.x&&e.y===t.y}function $p(e,t,n,i){let s=Pl(cn(e,t,n)),r=Pl(cn(e,t,i)),a=Pl(cn(n,i,e)),o=Pl(cn(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Il(e,n,t))return!0;if(r===0&&Il(e,i,t))return!0;if(a===0&&Il(n,e,i))return!0;if(o===0&&Il(n,t,i))return!0;return!1}function Il(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Pl(e){return e>0?1:e<0?-1:0}function f0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&$p(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Wa(e,t){return cn(e.prev,e,e.next)<0?cn(e,t,e.next)>=0&&cn(e,e.prev,t)>=0:cn(e,t,e.prev)<0||cn(e,e.next,t)<0}function p0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Kp(e,t){let n=Bh(e.i,e.x,e.y),i=Bh(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Uf(e,t,n,i){let s=Bh(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Va(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Bh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Qp{static triangulate(e,t,n=2){return jg(e,t,n)}}class Ai{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Ai.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Ff(e),Of(n,e);let r=e.length;t.forEach(Ff);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Of(n,t[o]);let a=Qp.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Ff(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Of(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class tr extends en{constructor(e=new ea([new de(0.5,0.5),new de(-0.5,0.5),new de(-0.5,-0.5),new de(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:0.2,_=t.bevelSize!==void 0?t.bevelSize:h-0.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:g0,R,E=!1,w,C,I,m;if(f){R=f.getSpacedPoints(c),E=!0,d=!1;let ee=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(c,ee),C=new U,I=new U,m=new U}if(!d)S=0,h=0,_=0,x=0;let b=a.extractPoints(l),{shape:L,holes:G}=b;if(!Ai.isClockWise(L))L=L.reverse();for(let ee=0,me=G.length;ee<me;ee++){let ve=G[ee];if(Ai.isClockWise(ve))G[ee]=ve.reverse()}function Y(ee){let Be=ee[0];for(let Ie=1;Ie<=ee.length;Ie++){let Xe=Ie%ee.length,$e=ee[Xe],xt=$e.x-Be.x,yt=$e.y-Be.y,Pt=xt*xt+yt*yt,N=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(Be.x),Math.abs(Be.y)),hn=0.000000000000000000010000000000000001*N*N;if(Pt<=hn){ee.splice(Xe,1),Ie--;continue}Be=$e}}Y(L),G.forEach(Y);let k=G.length,z=L;for(let ee=0;ee<k;ee++){let me=G[ee];L=L.concat(me)}function Q(ee,me,ve){if(!me)lt("ExtrudeGeometry: vec does not exist");return ee.clone().addScaledVector(me,ve)}let se=L.length;function X(ee,me,ve){let Be,Ie,Xe,$e=ee.x-me.x,xt=ee.y-me.y,yt=ve.x-ee.x,Pt=ve.y-ee.y,N=$e*$e+xt*xt,hn=$e*Pt-xt*yt;if(Math.abs(hn)>Number.EPSILON){let pt=Math.sqrt(N),Bt=Math.sqrt(yt*yt+Pt*Pt),fe=me.x-xt/pt,ht=me.y+$e/pt,rt=ve.x-Pt/Bt,dt=ve.y+yt/Bt,tn=((rt-fe)*Pt-(dt-ht)*yt)/($e*Pt-xt*yt);Be=fe+$e*tn-ee.x,Ie=ht+xt*tn-ee.y;let A=Be*Be+Ie*Ie;if(A<=2)return new de(Be,Ie);else Xe=Math.sqrt(A/2)}else{let pt=!1;if($e>Number.EPSILON){if(yt>Number.EPSILON)pt=!0}else if($e<-Number.EPSILON){if(yt<-Number.EPSILON)pt=!0}else if(Math.sign(xt)===Math.sign(Pt))pt=!0;if(pt)Be=-xt,Ie=$e,Xe=Math.sqrt(N);else Be=$e,Ie=xt,Xe=Math.sqrt(N/2)}return new de(Be/Xe,Ie/Xe)}let oe=[];for(let ee=0,me=z.length,ve=me-1,Be=ee+1;ee<me;ee++,ve++,Be++){if(ve===me)ve=0;if(Be===me)Be=0;oe[ee]=X(z[ee],z[ve],z[Be])}let K=[],te,Ue=oe.concat();for(let ee=0,me=k;ee<me;ee++){let ve=G[ee];te=[];for(let Be=0,Ie=ve.length,Xe=Ie-1,$e=Be+1;Be<Ie;Be++,Xe++,$e++){if(Xe===Ie)Xe=0;if($e===Ie)$e=0;te[Be]=X(ve[Be],ve[Xe],ve[$e])}K.push(te),Ue=Ue.concat(te)}let Fe;if(S===0)Fe=Ai.triangulateShape(z,G);else{let ee=[],me=[];for(let ve=0;ve<S;ve++){let Be=ve/S,Ie=h*Math.cos(Be*Math.PI/2),Xe=_*Math.sin(Be*Math.PI/2)+x;for(let $e=0,xt=z.length;$e<xt;$e++){let yt=Q(z[$e],oe[$e],Xe);if(Oe(yt.x,yt.y,-Ie),Be===0)ee.push(yt)}for(let $e=0,xt=k;$e<xt;$e++){let yt=G[$e];te=K[$e];let Pt=[];for(let N=0,hn=yt.length;N<hn;N++){let pt=Q(yt[N],te[N],Xe);if(Oe(pt.x,pt.y,-Ie),Be===0)Pt.push(pt)}if(Be===0)me.push(Pt)}}Fe=Ai.triangulateShape(ee,me)}let re=Fe.length,pe=_+x;for(let ee=0;ee<se;ee++){let me=d?Q(L[ee],Ue[ee],pe):L[ee];if(!E)Oe(me.x,me.y,0);else I.copy(w.normals[0]).multiplyScalar(me.x),C.copy(w.binormals[0]).multiplyScalar(me.y),m.copy(R[0]).add(I).add(C),Oe(m.x,m.y,m.z)}for(let ee=1;ee<=c;ee++)for(let me=0;me<se;me++){let ve=d?Q(L[me],Ue[me],pe):L[me];if(!E)Oe(ve.x,ve.y,u/c*ee);else I.copy(w.normals[ee]).multiplyScalar(ve.x),C.copy(w.binormals[ee]).multiplyScalar(ve.y),m.copy(R[ee]).add(I).add(C),Oe(m.x,m.y,m.z)}for(let ee=S-1;ee>=0;ee--){let me=ee/S,ve=h*Math.cos(me*Math.PI/2),Be=_*Math.sin(me*Math.PI/2)+x;for(let Ie=0,Xe=z.length;Ie<Xe;Ie++){let $e=Q(z[Ie],oe[Ie],Be);Oe($e.x,$e.y,u+ve)}for(let Ie=0,Xe=G.length;Ie<Xe;Ie++){let $e=G[Ie];te=K[Ie];for(let xt=0,yt=$e.length;xt<yt;xt++){let Pt=Q($e[xt],te[xt],Be);if(!E)Oe(Pt.x,Pt.y,u+ve);else Oe(Pt.x,Pt.y+R[c-1].y,R[c-1].x+ve)}}}ke(),Se();function ke(){let ee=i.length/3;if(d){let me=0,ve=se*me;for(let Be=0;Be<re;Be++){let Ie=Fe[Be];it(Ie[2]+ve,Ie[1]+ve,Ie[0]+ve)}me=c+S*2,ve=se*me;for(let Be=0;Be<re;Be++){let Ie=Fe[Be];it(Ie[0]+ve,Ie[1]+ve,Ie[2]+ve)}}else{for(let me=0;me<re;me++){let ve=Fe[me];it(ve[2],ve[1],ve[0])}for(let me=0;me<re;me++){let ve=Fe[me];it(ve[0]+se*c,ve[1]+se*c,ve[2]+se*c)}}n.addGroup(ee,i.length/3-ee,0)}function Se(){let ee=i.length/3,me=0;_e(z,me),me+=z.length;for(let ve=0,Be=G.length;ve<Be;ve++){let Ie=G[ve];_e(Ie,me),me+=Ie.length}n.addGroup(ee,i.length/3-ee,1)}function _e(ee,me){let ve=ee.length;while(--ve>=0){let Be=ve,Ie=ve-1;if(Ie<0)Ie=ee.length-1;for(let Xe=0,$e=c+S*2;Xe<$e;Xe++){let xt=se*Xe,yt=se*(Xe+1),Pt=me+Be+xt,N=me+Ie+xt,hn=me+Ie+yt,pt=me+Be+yt;st(Pt,N,hn,pt)}}}function Oe(ee,me,ve){o.push(ee),o.push(me),o.push(ve)}function it(ee,me,ve){F(ee),F(me),F(ve);let Be=i.length/3,Ie=g.generateTopUV(n,i,Be-3,Be-2,Be-1);He(Ie[0]),He(Ie[1]),He(Ie[2])}function st(ee,me,ve,Be){F(ee),F(me),F(Be),F(me),F(ve),F(Be);let Ie=i.length/3,Xe=g.generateSideWallUV(n,i,Ie-6,Ie-3,Ie-2,Ie-1);He(Xe[0]),He(Xe[1]),He(Xe[3]),He(Xe[1]),He(Xe[2]),He(Xe[3])}function F(ee){i.push(o[ee*3+0]),i.push(o[ee*3+1]),i.push(o[ee*3+2])}function He(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Fh[i.type]().fromJSON(i);return new tr(n,e.options)}}var g0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new de(r,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[s*3],_=t[s*3+1],x=t[s*3+2],S=t[r*3],f=t[r*3+1],g=t[r*3+2];if(Math.abs(o-u)<Math.abs(a-c))return[new de(a,1-l),new de(c,1-d),new de(h,1-x),new de(S,1-g)];else return[new de(o,1-l),new de(u,1-d),new de(_,1-x),new de(f,1-g)]}};function _0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Qt extends en{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,d=t/o,h=[],_=[],x=[],S=[];for(let f=0;f<c;f++){let g=f*d-r;for(let R=0;R<l;R++){let E=R*u-s;_.push(E,-g,0),x.push(0,0,1),S.push(R/a),S.push(1-f/o)}}for(let f=0;f<o;f++)for(let g=0;g<a;g++){let R=g+l*f,E=g+l*(f+1),w=g+1+l*(f+1),C=g+1+l*f;h.push(R,E,C),h.push(E,w,C)}this.setIndex(h),this.setAttribute("position",new at(_,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.widthSegments,e.heightSegments)}}class co extends en{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=e,d=(t-e)/i,h=new U,_=new de;for(let x=0;x<=i;x++){for(let S=0;S<=n;S++){let f=s+S/n*r;h.x=u*Math.cos(f),h.y=u*Math.sin(f),o.push(h.x,h.y,h.z),l.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,c.push(_.x,_.y)}u+=d}for(let x=0;x<i;x++){let S=x*(n+1);for(let f=0;f<n;f++){let g=f+S,R=g,E=g+n+1,w=g+n+2,C=g+1;a.push(R,E,C),a.push(E,w,C)}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ho extends en{constructor(e=new ea([new de(0,0.5),new de(-0.5,-0.5),new de(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,o,c),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new at(i,3)),this.setAttribute("normal",new at(s,3)),this.setAttribute("uv",new at(r,2));function l(c){let u=i.length/3,d=c.extractPoints(t),{shape:h,holes:_}=d;if(Ai.isClockWise(h)===!1)h=h.reverse();for(let S=0,f=_.length;S<f;S++){let g=_[S];if(Ai.isClockWise(g)===!0)_[S]=g.reverse()}let x=Ai.triangulateShape(h,_);for(let S=0,f=_.length;S<f;S++){let g=_[S];h=h.concat(g)}for(let S=0,f=h.length;S<f;S++){let g=h[S];i.push(g.x,g.y,0),s.push(0,0,1),r.push(g.x,g.y)}for(let S=0,f=x.length;S<f;S++){let g=x[S],R=g[0]+u,E=g[1]+u,w=g[2]+u;n.push(R,E,w),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return x0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new ho(n,e.curveSegments)}}function x0(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class uo extends en{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new U,d=new U,h=[],_=[],x=[],S=[];for(let f=0;f<=n;f++){let g=[],R=f/n,E=r+R*a,w=e*Math.cos(E),C=Math.sqrt(e*e-w*w),I=0;if(f===0&&r===0)I=0.5/t;else if(f===n&&o===Math.PI)I=-0.5/t;for(let m=0;m<=t;m++){let b=m/t,L=i+b*s;u.x=-C*Math.cos(L),u.y=w,u.z=C*Math.sin(L),_.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),S.push(b+I,1-R),g.push(l++)}c.push(g)}for(let f=0;f<n;f++)for(let g=0;g<t;g++){let R=c[f][g+1],E=c[f][g],w=c[f+1][g],C=c[f+1][g+1];if(f!==0||r>0)h.push(R,E,C);if(f!==n-1||o<Math.PI)h.push(E,w,C)}this.setIndex(h),this.setAttribute("position",new at(_,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ta extends en{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],u=[],d=new U,h=new U,_=new U;for(let x=0;x<=n;x++){let S=r+x/n*a;for(let f=0;f<=i;f++){let g=f/i*s;h.x=(e+t*Math.cos(S))*Math.cos(g),h.y=(e+t*Math.cos(S))*Math.sin(g),h.z=t*Math.sin(S),l.push(h.x,h.y,h.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),_.subVectors(h,d).normalize(),c.push(_.x,_.y,_.z),u.push(f/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let S=1;S<=i;S++){let f=(i+1)*x+S-1,g=(i+1)*(x-1)+S-1,R=(i+1)*(x-1)+S,E=(i+1)*x+S;o.push(f,g,E),o.push(g,R,E)}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function nr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Bf(s))if(s.isRenderTargetTexture)ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function On(e){let t={};for(let n=0;n<e.length;n++){let i=nr(e[n]);for(let s in i)t[s]=i[s]}return t}function Bf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function v0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ju(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Rt.workingColorSpace}var ss={clone:nr,merge:On},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends ts{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(i.value);break;case"v2":this.uniforms[n].value=new de().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class fo extends Xt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bn extends ts{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class na extends Bn{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $u extends ts{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ku extends ts{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function zr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Ll(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ir{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Qu extends ir{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,_=(n-t)/(i-t),x=_*_,S=x*_,f=-d*S+2*d*x-d*_,g=(1+d)*S+(-1.5-2*d)*x+(-0.5+d)*_+1,R=(-1-h)*S+(1.5+h)*x+0.5*_,E=h*S-h*x;for(let w=0;w!==a;++w)s[w]=f*r[c+w]+g*r[l+w]+R*r[o+w]+E*r[u+w];return s}}class ju extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*u+r[o+d]*c;return s}}class ed extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class td extends ir{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let _=(n-t)/(i-t),x=1-_;for(let S=0;S!==a;++S)s[S]=r[l+S]*x+r[o+S]*_;return s}let d=a*2,h=e-1;for(let _=0;_!==a;++_){let x=r[l+_],S=r[o+_],f=h*d+_*2,g=u[f],R=u[f+1],E=e*d+_*2,w=c[E],C=c[E+1],I=b0(n,t,g,w,i);s[_]=jp(I,x,R,C,S)}return s}}function jp(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function S0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function b0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=jp(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=S0(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ii{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Ll(e.settings))n.settings={inTangents:zr(e.settings.inTangents,Array),outTangents:zr(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new td(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Ll(this.settings))zf(this.settings.inTangents,e),zf(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Ll(this.settings))kf(this.settings.inTangents,e),kf(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)lt("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)lt("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){lt("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){lt("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Sg(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,d=u-n,h=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[d+_]||x!==t[h+_]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Ll(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function zf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function kf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=2301;class sr extends ii{constructor(e,t,n){super(e,t,n)}}sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=2300;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;class nd extends ii{constructor(e,t,n,i){super(e,t,n,i)}}nd.prototype.ValueTypeName="color";class id extends ii{constructor(e,t,n,i){super(e,t,n,i)}}id.prototype.ValueTypeName="number";class sd extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Qi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class dc extends ii{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new sd(this.times,this.values,this.getValueSize(),e)}}dc.prototype.ValueTypeName="quaternion";dc.prototype.InterpolantFactoryMethodSmooth=void 0;class rr extends ii{constructor(e,t,n){super(e,t,n)}}rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=2300;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;class rd extends ii{constructor(e,t,n,i){super(e,t,n,i)}}rd.prototype.ValueTypeName="vector";class ad{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],_=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var em=new ad;class od{constructor(e){if(this.manager=e!==void 0?e:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}od.DEFAULT_MATERIAL_NAME="__DEFAULT";class po extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Nh=new Nt,Gf=new U,Hf=new U;class fc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Dl=new U,Nl=new Qi,bi=new U;class pc extends Rn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Nl,bi),bi.x===1&&bi.y===1&&bi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Dl,Nl,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Dl,Nl,bi),bi.x===1&&bi.y===1&&bi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Dl,Nl,bi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var xs=new U,Wf=new de,Vf=new de;class kn extends pc{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Ol*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fl*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(Fl*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,Wf,Vf),t.subVectors(Vf,Wf)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fl*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class tm extends fc{constructor(){super(new kn(90,1,0.5,500));this.isPointLightShadow=!0}}class mo extends po{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bs extends pc{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class nm extends fc{constructor(){super(new bs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class mc extends po{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new nm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class gc extends po{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var kr=-90,Gr=1;class go extends Rn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kn(kr,Gr,e,t);i.layers=this.layers,this.add(i);let s=new kn(kr,Gr,e,t);s.layers=this.layers,this.add(s);let r=new kn(kr,Gr,e,t);r.layers=this.layers,this.add(r);let a=new kn(kr,Gr,e,t);a.layers=this.layers,this.add(a);let o=new kn(kr,Gr,e,t);o.layers=this.layers,this.add(o);let l=new kn(kr,Gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,d,h),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ld extends kn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class _c{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=w0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function w0(){if(this._document.hidden===!1)this.reset()}var cd="\\[\\]\\.:\\/",T0=new RegExp("["+cd+"]","g"),hd="[^"+cd+"]",A0="[^"+cd.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",hd),R0=/(WCOD+)?/.source.replace("WCOD",A0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),P0=new RegExp("^"+E0+R0+C0+I0+"$"),L0=["material","materials","bones","map"],Ul=["__proto__","constructor","prototype"];class im{constructor(e,t,n){let i=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Jt{constructor(e,t,n){this.path=t,this.parsedPath=n||Jt.parseTrackName(t),this.node=Jt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Jt(e,t,n);else return new Jt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let t=P0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(L0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Jt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ul.includes(n)||Ul.includes(t.objectIndex)||Ul.includes(i)||Ul.includes(s)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Jt.Composite=im;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var Xf=new Nt;class xc{constructor(e,t,n=0,i=1/0){this.ray=new Qr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new so,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(qf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)zh(e[i],this,n,t);return n.sort(qf),n}}function qf(e,t){return e.distance-t.distance}function zh(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],t,n,!0)}}class sm{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function ud(e,t,n,i){let s=D0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function D0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ct("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Am(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function N0(e){let t=new WeakMap;function n(l,c){let{array:u,usage:d}=l,h=u.byteLength,_=e.createBuffer();e.bindBuffer(c,_),e.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=e.HALF_FLOAT;else if(u instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=e.SHORT;else if(u instanceof Uint32Array)x=e.UNSIGNED_INT;else if(u instanceof Int32Array)x=e.INT;else if(u instanceof Int8Array)x=e.BYTE;else if(u instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let{array:d,updateRanges:h}=c;if(e.bindBuffer(u,l),h.length===0)e.bufferSubData(u,0,d);else{h.sort(s);let _=0;for(let x=1;x<h.length;x++){let S=h[_],f=h[x];if(f.start<=S.start+S.count+1)S.count=Math.max(S.count,f.start+f.count-S.start);else++_,h[_]=f}h.length=_+1;for(let x=0,S=h.length;x<S;x++){let f=h[x];e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,J0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s_=`#define PI 3.141592653589793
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
} // validated`,r_=`vec3 transformedNormal = objectNormal;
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
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h_="gl_FragColor = linearToOutputTexel( gl_FragColor );",u_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M_=`#ifdef USE_GRADIENTMAP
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
}`,S_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A_=`#ifdef USE_ANISOTROPY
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
#endif`,E_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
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
#endif`,L_=`uniform sampler2D dfgLUT;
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
}`,D_=`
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V_=`#if defined( USE_POINTS_UV )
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
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z_=`#if defined( USE_MORPHCOLORS )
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
#endif`,J_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`#ifdef USE_MORPHTARGETS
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
#endif`,K_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform float backgroundBlurriness;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,Wx=`#define DISTANCE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,ev=`#define NORMAL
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
}`,tv=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,av=`#define TOON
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
}`,ov=`#define TOON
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
}`,lv=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:U0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:B0,alphatest_fragment:z0,alphatest_pars_fragment:k0,aomap_fragment:G0,aomap_pars_fragment:H0,batching_pars_vertex:W0,batching_vertex:V0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:Z0,bumpmap_pars_fragment:J0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:j0,color_fragment:e_,color_pars_fragment:t_,color_pars_vertex:n_,color_vertex:i_,common:s_,defaultnormal_vertex:r_,displacementmap_pars_vertex:a_,displacementmap_vertex:o_,emissivemap_fragment:l_,emissivemap_pars_fragment:c_,colorspace_fragment:h_,colorspace_pars_fragment:u_,envmap_fragment:d_,envmap_common_pars_fragment:f_,envmap_pars_fragment:p_,envmap_pars_vertex:m_,envmap_physical_pars_fragment:A_,envmap_vertex:g_,fog_vertex:__,fog_pars_vertex:x_,fog_fragment:v_,fog_pars_fragment:y_,gradientmap_pars_fragment:M_,lightmap_pars_fragment:S_,lights_lambert_fragment:b_,lights_lambert_pars_fragment:w_,lights_pars_begin:T_,lights_toon_fragment:E_,lights_toon_pars_fragment:R_,lights_phong_fragment:C_,lights_phong_pars_fragment:I_,lights_physical_fragment:P_,lights_physical_pars_fragment:L_,lights_fragment_begin:D_,lights_fragment_maps:N_,lights_fragment_end:U_,lightprobes_pars_fragment:F_,logdepthbuf_fragment:O_,logdepthbuf_pars_fragment:B_,logdepthbuf_pars_vertex:z_,logdepthbuf_vertex:k_,map_fragment:G_,map_pars_fragment:H_,map_particle_fragment:W_,map_particle_pars_fragment:V_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:q_,morphinstance_vertex:Y_,morphcolor_vertex:Z_,morphnormal_vertex:J_,morphtarget_pars_vertex:$_,morphtarget_vertex:K_,normal_fragment_begin:Q_,normal_fragment_maps:j_,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:dx,dithering_pars_fragment:fx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:_x,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:Mx,skinning_vertex:Sx,skinnormal_vertex:bx,specularmap_fragment:wx,specularmap_pars_fragment:Tx,tonemapping_fragment:Ax,tonemapping_pars_fragment:Ex,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Ix,uv_pars_vertex:Px,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Nx,background_frag:Ux,backgroundCube_vert:Fx,backgroundCube_frag:Ox,cube_vert:Bx,cube_frag:zx,depth_vert:kx,depth_frag:Gx,distance_vert:Hx,distance_frag:Wx,equirect_vert:Vx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Yx,meshbasic_vert:Zx,meshbasic_frag:Jx,meshlambert_vert:$x,meshlambert_frag:Kx,meshmatcap_vert:Qx,meshmatcap_frag:jx,meshnormal_vert:ev,meshnormal_frag:tv,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:ov,points_vert:lv,points_frag:cv,shadow_vert:hv,shadow_frag:uv,sprite_vert:dv,sprite_frag:fv};class Sc extends _n{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ic(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qn(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Zi});s.uniforms.tEquirect.value=t;let r=new Ve(i,s),a=t.minFilter;if(t.minFilter===Zr)t.minFilter=Xn;return new go(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class md{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new go(1,10,null),this._boxMesh=new Ve(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===$s||e.mapping===vs){if(this._cubemapMaterial===null)this._cubemapMaterial=am(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=rm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=am(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=rm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Mc(e,t,n){return new Sc(e,{minFilter:Zr,generateMipmaps:t,type:Tn,colorSpace:Ru,depthBuffer:n})}function sa(e,t,n){return new Xt({name:e,uniforms:t,vertexShader:wt.cube_vert,fragmentShader:n,side:Fn,blending:Zi,depthTest:!1,depthWrite:!1})}function rm(e){return sa(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function am(e){return sa(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pv=256,om=256,mv=512;class Em{constructor(e){this._cubeMapGenerator=new md(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max($l(6/s),16),pv),a=Math.min(2*r,om),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Mc(r,!1,!1),n.texture.minFilter=Xn;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=gv();let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===$s||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max($l(i),om),mv);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Mc(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function gv(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new de(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Pi={basic:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:On([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:On([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new et(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:On([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:On([ze.points,ze.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:On([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:On([ze.common,ze.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:On([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:On([ze.sprite,ze.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:On([ze.common,ze.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:On([ze.lights,ze.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Pi.physical={uniforms:On([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var vc={r:0,b:0,g:0},_v=new Nt,Rm=new _t;Rm.set(-1,0,0,0,1,0,0,0,1);function xv(e,t,n,i,s,r){let a=new et(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,_=new WeakMap,x=null;function S(C){let I=C.isScene===!0?C.background:null;if(I&&I.isTexture){let m=I.mapping;if((m===$s||m===vs||m===ja||m===eo)&&C.backgroundBlurriness>0&&I.isPMREMTexture===!1)I=f(C);else I=t.get(I)}return I}function f(C){let I=C.background,m=_.get(C);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(C,m);let b=C.backgroundBlurriness;if(m.texture!==I||m.version!==I.pmremVersion||m.blurriness!==b){let L=I.image;if(!(L&&(I.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;if(x===null)x=new Em(e);if(m.renderTarget=x.fromTexture(I,b,m.renderTarget),m.texture!==I){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);I.addEventListener("dispose",m.onTextureDispose),m.texture=I}m.version=I.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function g(C){let I=!1,m=S(C);if(m===null)E(a,o);else if(m&&m.isColor)E(m,1),I=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||I)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function R(C,I){let m=S(I);if(m&&m.isCubeTexture){if(c===void 0)c=new Ve(new qn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:nr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(I.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Rm);if(c.material.toneMapped=Rt.getTransfer(m.colorSpace)!==$t,u!==m||d!==m.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=m,d=m.version,h=e.toneMapping;c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new Ve(new Qt(2,2),new Xt({name:"BackgroundMaterial",uniforms:nr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(m.colorSpace)!==$t,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),u!==m||d!==m.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=m,d=m.version,h=e.toneMapping;l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)}}function E(C,I){C.getRGB(vc,Ju(e)),n.buffers.color.setClear(vc.r,vc.g,vc.b,I,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(_=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(C,I=1){a.set(C),o=I,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:g,addToRenderList:R,dispose:w}}function vv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(B,Y,k,z,Q){let se=!1,X=d(B,z,k,Y);if(r!==X)r=X,c(r.object);if(se=_(B,z,k,Q),se)x(B,z,k,Q);if(Q!==null)t.update(Q,e.ELEMENT_ARRAY_BUFFER);if(se||a){if(a=!1,w(B,Y,k,z),Q!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer)}}function l(){return e.createVertexArray()}function c(B){return e.bindVertexArray(B)}function u(B){return e.deleteVertexArray(B)}function d(B,Y,k,z){let Q=z.wireframe===!0,se=i[Y.id];if(se===void 0)se={},i[Y.id]=se;let X=B.isInstancedMesh===!0?B.id:0,oe=se[X];if(oe===void 0)oe={},se[X]=oe;let K=oe[k.id];if(K===void 0)K={},oe[k.id]=K;let te=K[Q];if(te===void 0)te=h(l()),K[Q]=te;return te}function h(B){let Y=[],k=[],z=[];for(let Q=0;Q<n;Q++)Y[Q]=0,k[Q]=0,z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:k,attributeDivisors:z,object:B,attributes:{},index:null}}function _(B,Y,k,z){let Q=r.attributes,se=Y.attributes,X=0,oe=k.getAttributes();for(let K in oe)if(oe[K].location>=0){let Ue=Q[K],Fe=se[K];if(Fe===void 0){if(K==="instanceMatrix"&&B.instanceMatrix)Fe=B.instanceMatrix;if(K==="instanceColor"&&B.instanceColor)Fe=B.instanceColor}if(Ue===void 0)return!0;if(Ue.attribute!==Fe)return!0;if(Fe&&Ue.data!==Fe.data)return!0;X++}if(r.attributesNum!==X)return!0;if(r.index!==z)return!0;return!1}function x(B,Y,k,z){let Q={},se=Y.attributes,X=0,oe=k.getAttributes();for(let K in oe)if(oe[K].location>=0){let Ue=se[K];if(Ue===void 0){if(K==="instanceMatrix"&&B.instanceMatrix)Ue=B.instanceMatrix;if(K==="instanceColor"&&B.instanceColor)Ue=B.instanceColor}let Fe={};if(Fe.attribute=Ue,Ue&&Ue.data)Fe.data=Ue.data;Q[K]=Fe,X++}r.attributes=Q,r.attributesNum=X,r.index=z}function S(){let B=r.newAttributes;for(let Y=0,k=B.length;Y<k;Y++)B[Y]=0}function f(B){g(B,0)}function g(B,Y){let k=r.newAttributes,z=r.enabledAttributes,Q=r.attributeDivisors;if(k[B]=1,z[B]===0)e.enableVertexAttribArray(B),z[B]=1;if(Q[B]!==Y)e.vertexAttribDivisor(B,Y),Q[B]=Y}function R(){let B=r.newAttributes,Y=r.enabledAttributes;for(let k=0,z=Y.length;k<z;k++)if(Y[k]!==B[k])e.disableVertexAttribArray(k),Y[k]=0}function E(B,Y,k,z,Q,se,X){if(X===!0)e.vertexAttribIPointer(B,Y,k,Q,se);else e.vertexAttribPointer(B,Y,k,z,Q,se)}function w(B,Y,k,z){S();let Q=z.attributes,se=k.getAttributes(),X=Y.defaultAttributeValues;for(let oe in se){let K=se[oe];if(K.location>=0){let te=Q[oe];if(te===void 0){if(oe==="instanceMatrix"&&B.instanceMatrix)te=B.instanceMatrix;if(oe==="instanceColor"&&B.instanceColor)te=B.instanceColor}if(te!==void 0){let Ue=te.normalized,Fe=te.itemSize,re=t.get(te);if(re===void 0)continue;let{buffer:pe,type:ke,bytesPerElement:Se}=re,_e=ke===e.INT||ke===e.UNSIGNED_INT||te.gpuType===Xh;if(te.isInterleavedBufferAttribute){let Oe=te.data,it=Oe.isInterleavedBuffer===!0?Oe.stride:Oe.itemSize,st=te.offset;if(Oe.isInstancedInterleavedBuffer||Oe.isInstancedBufferAttribute){for(let F=0;F<K.locationSize;F++)g(K.location+F,Oe.meshPerAttribute);if(B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=Oe.meshPerAttribute*Oe.count}else for(let F=0;F<K.locationSize;F++)f(K.location+F);e.bindBuffer(e.ARRAY_BUFFER,pe);for(let F=0;F<K.locationSize;F++)E(K.location+F,Fe/K.locationSize,ke,Ue,it*Se,(st+Fe/K.locationSize*F)*Se,_e)}else{if(te.isInstancedBufferAttribute){for(let Oe=0;Oe<K.locationSize;Oe++)g(K.location+Oe,te.meshPerAttribute);if(B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=te.meshPerAttribute*te.count}else for(let Oe=0;Oe<K.locationSize;Oe++)f(K.location+Oe);e.bindBuffer(e.ARRAY_BUFFER,pe);for(let Oe=0;Oe<K.locationSize;Oe++)E(K.location+Oe,Fe/K.locationSize,ke,Ue,Fe*Se,Fe/K.locationSize*Oe*Se,_e)}}else if(X!==void 0){let Ue=X[oe];if(Ue!==void 0)switch(Ue.length){case 2:e.vertexAttrib2fv(K.location,Ue);break;case 3:e.vertexAttrib3fv(K.location,Ue);break;case 4:e.vertexAttrib4fv(K.location,Ue);break;default:e.vertexAttrib1fv(K.location,Ue)}}}}R()}function C(){L();for(let B in i){let Y=i[B];for(let k in Y){let z=Y[k];for(let Q in z){let se=z[Q];for(let X in se)u(se[X].object),delete se[X];delete z[Q]}}delete i[B]}}function I(B){if(i[B.id]===void 0)return;let Y=i[B.id];for(let k in Y){let z=Y[k];for(let Q in z){let se=z[Q];for(let X in se)u(se[X].object),delete se[X];delete z[Q]}}delete i[B.id]}function m(B){for(let Y in i){let k=i[Y];for(let z in k){let Q=k[z];if(Q[B.id]===void 0)continue;let se=Q[B.id];for(let X in se)u(se[X].object),delete se[X];delete Q[B.id]}}}function b(B){for(let Y in i){let k=i[Y],z=B.isInstancedMesh===!0?B.id:0,Q=k[z];if(Q===void 0)continue;for(let se in Q){let X=Q[se];for(let oe in X)u(X[oe].object),delete X[oe];delete Q[se]}if(delete k[z],Object.keys(k).length===0)delete i[Y]}}function L(){if(G(),a=!0,r===s)return;r=s,c(r.object)}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:G,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:f,disableUnusedAttributes:R}}function yv(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let _=0;_<u;_++)h+=c[_];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mv(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){if(m!==Ji&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(m){let b=m===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(m!==gi&&m!==Ci&&!b&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)ct("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),I=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:R,maxVaryings:E,maxFragmentUniforms:w,maxSamples:C,samples:I}}function Sv(e){let t=this,n=null,i=0,s=!1,r=!1,a=new wi,o=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let _=d.length!==0||h||i!==0||s;return s=h,i=d.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,_){let{clippingPlanes:x,clipIntersection:S,clipShadows:f}=d,g=e.get(d);if(!s||x===null||x.length===0||r&&!f)if(r)u(null);else c();else{let R=r?0:i,E=R*4,w=g.clippingState||null;l.value=w,w=u(x,h,E,_);for(let C=0;C!==E;++C)w[C]=n[C];g.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(d,h,_,x){let S=d!==null?d.length:0,f=null;if(S!==0){if(f=l.value,x!==!0||f===null){let g=_+S*4,R=h.matrixWorldInverse;if(o.getNormalMatrix(R),f===null||f.length<g)f=new Float32Array(g);for(let E=0,w=_;E!==S;++E,w+=4)a.copy(d[E]).applyMatrix4(R,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var lm=256,bv=3,wv=20,Cm=256,Im=16,Tv=3,Av=new U,Ev=new et;class ia{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new md(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Av}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:d,autoClearDepth:h,autoClearStencil:_}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(Ev);let S=new go(n,i,c);if(S.position.copy(a),S.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=h,o.autoClearStencil=_,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lm,$l(e))}_fromTexture(e,t){if(e.mapping===$s||e.mapping===vs)this._setSize(e.image.length===0?lm:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mc(e,!1,!1),n=Math.log2(e)-bv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Mc(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Rv(),this._integrationMaterial=Cv();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Im);for(let r=0;r<=n;r++){let a=ia.lodToRoughness(r,n);if(r>n-Tv)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Cm*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Iv();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Rv(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cm}u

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
	`)}function Cv(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Im}},`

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
	`)}function Iv(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wv}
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
	`)}function Pv(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,_=!1){if(h===null||h===void 0)return null;if(_)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let _=h.mapping;if(_===ja||_===eo)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let S=new Sc(x.height);return S.fromEquirectangularTexture(e,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let _=h.mapping,x=_===ja||_===eo,S=_===$s||_===vs;if(x||S){let f=n.get(h),g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g){if(i===null)i=new ia(e);return f=x?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,n.set(h,f),f.texture}else if(f!==void 0)return f.texture;else{let R=h.image;if(x&&R&&R.height>0||S&&R&&l(R)){if(i===null)i=new ia(e);return f=x?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,n.set(h,f),h.addEventListener("dispose",u),f.texture}else return null}}}return h}function o(h,_){if(_===ja)h.mapping=$s;else if(_===eo)h.mapping=vs;return h}function l(h){let _=0,x=6;for(let S=0;S<x;S++)if(h[S]!==void 0)_++;return _===x}function c(h){let _=h.target;_.removeEventListener("dispose",c);let x=t.get(_);if(x!==void 0)t.delete(_),x.dispose()}function u(h){let _=h.target;_.removeEventListener("dispose",u);let x=n.get(_);if(x!==void 0)n.delete(_),x.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Lv(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ti("WebGLRenderer: "+i+" extension not supported.");return s}}}function Dv(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);if(S)t.remove(S),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++,S}function u(x){let S=x.attributes;for(let f in S)t.update(S[f],e.ARRAY_BUFFER)}function d(x){let S=x.index,f=x.attributes.position,g=0;if(f===void 0)return;let R=S!==null?S.count:f.count-1,w=new(f.count>=65535?jl:Ql)(Math.ceil(R/3)*6,1),C=w.array;if(S!==null){let m=S.array;g=S.version;for(let b=0,L=0;b<R;b+=3){let G=m[b+0],B=m[b+1],Y=m[b+2];C[L++]=G,C[L++]=B,C[L++]=B,C[L++]=Y,C[L++]=Y,C[L++]=G}}else{g=f.version;for(let m=0,b=0;m<R;m+=3){let L=m+0,G=m+1,B=m+2;C[b++]=L,C[b++]=G,C[b++]=G,C[b++]=B,C[b++]=B,C[b++]=L}}w.version=g;let I=r.get(x);if(I)t.remove(I);r.set(x,w)}function h(x){let S=r.get(x);if(S){let f=x.index;if(f!==null){if(S.version<f.version)d(x)}}else d(x);return r.get(x)}function _(){for(let x in s){let S=s[x].deref();if(S!==void 0)l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:_}}function Nv(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){e.drawElements(i,h,r,d*a),n.update(h,i,1)}function c(d,h,_){if(_===0)return;e.drawElementsInstanced(i,h,r,d*a,_),n.update(h,i,_)}function u(d,h,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,_);let S=0;for(let f=0;f<_;f++)S+=h[f];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Uv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Fv(e,t,n){let i=new WeakMap,s=new jt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let L=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",L)};if(h!==void 0)h.texture.dispose();let _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],E=0;if(_===!0)E=1;if(x===!0)E=2;if(S===!0)E=3;let w=o.attributes.position.count*E,C=1;if(w>t.maxTextureSize)C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let I=new Float32Array(w*C*4*d),m=new Kl(I,w,C,d);m.type=Ci,m.needsUpdate=!0;let b=E*4;for(let G=0;G<d;G++){let B=f[G],Y=g[G],k=R[G],z=w*C*4*G;for(let Q=0;Q<B.count;Q++){let se=Q*b;if(_===!0)s.fromBufferAttribute(B,Q),I[z+se+0]=s.x,I[z+se+1]=s.y,I[z+se+2]=s.z,I[z+se+3]=0;if(x===!0)s.fromBufferAttribute(Y,Q),I[z+se+4]=s.x,I[z+se+5]=s.y,I[z+se+6]=s.z,I[z+se+7]=0;if(S===!0)s.fromBufferAttribute(k,Q),I[z+se+8]=s.x,I[z+se+9]=s.y,I[z+se+10]=s.z,I[z+se+11]=k.itemSize===4?s.w:1}}h={count:d,texture:m,size:new de(w,C)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let _=0;for(let S=0;S<c.length;S++)_+=c[S];let x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function Ov(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u)t.update(h),r.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let _=c.skeleton;if(r.get(_)!==u)_.update(),r.set(_,u)}return h}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var Bv={[Ya]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[Ja]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[Js]:"NEUTRAL_TONE_MAPPING",[Ka]:"CUSTOM_TONE_MAPPING"};function zv(e,t,n,i,s,r){let a=new _n(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new en;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let d=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ve(u,d),_=new bs(-1,1,1,-1,0,1),x=null,S=null,f=!1,g,R=null,E=[],w=!1,C=performance.now();this.setSize=function(I,m){if(a.setSize(I,m),o!==null)o.setSize(I,m);if(l!==null)l.setSize(I,m);for(let b=0;b<E.length;b++){let L=E[b];if(L.setSize)L.setSize(I,m)}},this.setEffects=function(I){E=I,w=E.length>0&&E[0].isRenderPass===!0;let{width:m,height:b}=a;if(E.length>0&&o===null)o=new _n(m,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(m,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1});let L=s===!0&&E.some((G)=>G.needsDepthTexture===!0);if(L!==(a.depthTexture!==null)){if(L===!0&&c===null){if(c=new Ms(m,b),r===!0)c.format=$i,c.type=Ks}a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L}for(let G=0;G<E.length;G++){let B=E[G];if(B.setSize)B.setSize(m,b);if(L&&B.needsDepthTexture===!0&&B.setDepthTexture)B.setDepthTexture(c)}},this.begin=function(I,m){if(f)return!1;if(I.toneMapping===Ri&&E.length===0)return!1;if(R=m,m!==null){let{width:b,height:L}=m;if(a.width!==b||a.height!==L)this.setSize(b,L)}if(w===!1)I.setRenderTarget(a);return g=I.toneMapping,I.toneMapping=Ri,!0},this.hasRenderPass=function(){return w},this.end=function(I){I.toneMapping=g,f=!0;let m=performance.now(),b=(m-C)/1000;C=m;let L=a,G=o;for(let B=0;B<E.length;B++){let Y=E[B];if(Y.enabled===!1)continue;if(Y.render(I,G,L,b),Y.needsSwap!==!1)L=G,G=G===o?l:o}if(x!==I.outputColorSpace||S!==I.toneMapping){if(x=I.outputColorSpace,S=I.toneMapping,d.defines={},Rt.getTransfer(x)===$t)d.defines.SRGB_TRANSFER="";let B=Bv[S];if(B)d.defines[B]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,I.setRenderTarget(R),I.render(h,_),R=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),d.dispose()}}var Pm=new yn,Lm=new Ms(1,1),Dm=new rc(1),Nm=new Kl,Um=new zu,Fm=new ic,cm=[],hm=[],um=new Float32Array(16),dm=new Float32Array(9),fm=new Float32Array(4);function ra(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=cm[s];if(r===void 0)r=new Float32Array(s),cm[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Mn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Sn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function bc(e,t){let n=hm[t];if(n===void 0)n=new Int32Array(t),hm[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function kv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Gv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Mn(n,t))return;e.uniform2fv(this.addr,t),Sn(n,t)}}function Hv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Mn(n,t))return;e.uniform3fv(this.addr,t),Sn(n,t)}}function Wv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Mn(n,t))return;e.uniform4fv(this.addr,t),Sn(n,t)}}function Vv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Mn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sn(n,t)}else{if(Mn(n,i))return;fm.set(i),e.uniformMatrix2fv(this.addr,!1,fm),Sn(n,i)}}function Xv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Mn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sn(n,t)}else{if(Mn(n,i))return;dm.set(i),e.uniformMatrix3fv(this.addr,!1,dm),Sn(n,i)}}function qv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Mn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sn(n,t)}else{if(Mn(n,i))return;um.set(i),e.uniformMatrix4fv(this.addr,!1,um),Sn(n,i)}}function Yv(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Zv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Mn(n,t))return;e.uniform2iv(this.addr,t),Sn(n,t)}}function Jv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Mn(n,t))return;e.uniform3iv(this.addr,t),Sn(n,t)}}function $v(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Mn(n,t))return;e.uniform4iv(this.addr,t),Sn(n,t)}}function Kv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Qv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Mn(n,t))return;e.uniform2uiv(this.addr,t),Sn(n,t)}}function jv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Mn(n,t))return;e.uniform3uiv(this.addr,t),Sn(n,t)}}function ey(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Mn(n,t))return;e.uniform4uiv(this.addr,t),Sn(n,t)}}function wc(e){if(e.version===0)e.compareFunction=Lu,e.needsUpdate=!0;return e}function ty(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=wc(Lm);else r=Pm;n.setTexture2D(t||r,s)}function ny(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Um,s)}function iy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=wc(Dm);else r=Fm;n.setTextureCube(t||r,s)}function sy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Nm,s)}function ry(e){switch(e){case 5126:return kv;case 35664:return Gv;case 35665:return Hv;case 35666:return Wv;case 35674:return Vv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return $v;case 5125:return Kv;case 36294:return Qv;case 36295:return jv;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(e,t){e.uniform1fv(this.addr,t)}function oy(e,t){let n=ra(t,this.size,2);e.uniform2fv(this.addr,n)}function ly(e,t){let n=ra(t,this.size,3);e.uniform3fv(this.addr,n)}function cy(e,t){let n=ra(t,this.size,4);e.uniform4fv(this.addr,n)}function hy(e,t){let n=ra(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uy(e,t){let n=ra(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dy(e,t){let n=ra(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fy(e,t){e.uniform1iv(this.addr,t)}function py(e,t){e.uniform2iv(this.addr,t)}function my(e,t){e.uniform3iv(this.addr,t)}function gy(e,t){e.uniform4iv(this.addr,t)}function _y(e,t){e.uniform1uiv(this.addr,t)}function xy(e,t){e.uniform2uiv(this.addr,t)}function vy(e,t){e.uniform3uiv(this.addr,t)}function yy(e,t){e.uniform4uiv(this.addr,t)}function My(e,t,n){let i=this.cache,s=t.length,r=bc(n,s);if(!Mn(i,r))e.uniform1iv(this.addr,r),Sn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=wc(Lm);else a=Pm;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Sy(e,t,n){let i=this.cache,s=t.length,r=bc(n,s);if(!Mn(i,r))e.uniform1iv(this.addr,r),Sn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Um,r[a])}function by(e,t,n){let i=this.cache,s=t.length,r=bc(n,s);if(!Mn(i,r))e.uniform1iv(this.addr,r),Sn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=wc(Dm);else a=Fm;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function wy(e,t,n){let i=this.cache,s=t.length,r=bc(n,s);if(!Mn(i,r))e.uniform1iv(this.addr,r),Sn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Nm,r[a])}function Ty(e){switch(e){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return _y;case 36294:return xy;case 36295:return vy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return wy}}class Om{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}}class Bm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}}class zm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var dd=/(\w+)(\])?(\[|\.)?/g;function pm(e,t){e.seq.push(t),e.map[t.id]=t}function Ay(e,t,n){let i=e.name,s=i.length;dd.lastIndex=0;while(!0){let r=dd.exec(i),a=dd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){pm(n,c===void 0?new Om(o,e,t):new Bm(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new zm(o),pm(n,d);n=d}}}class vo{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Ay(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function mm(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Ey=37297,Ry=0;function Cy(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var gm=new _t;function Iy(e){Rt._getMatrix(gm,Rt.workingColorSpace,e);let t=`mat3( ${gm.elements.map((n)=>n.toFixed(4))} )`;switch(Rt.getTransfer(e)){case Cu:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function _m(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Cy(e.getShaderSource(t),o)}else return r}function Py(e,t){let n=Iy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[Ya]:"Linear",[Za]:"Reinhard",[Ja]:"Cineon",[$a]:"ACESFilmic",[Qa]:"AgX",[Js]:"Neutral",[Ka]:"Custom"};function Dy(e,t){let n=Ly[t];if(n===void 0)return ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var yc=new U;function Ny(){Rt.getLuminanceCoefficients(yc);let e=yc.x.toFixed(4),t=yc.y.toFixed(4),n=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Uy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Fy(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Oy(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xo(e){return e!==""}function xm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(e){return e.replace(By,zy)}function zy(e,t){let n=wt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pd(n)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(e){return e.replace(ky,Gy)}function Gy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Hy={[Xa]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function Wy(e){return Hy[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vy={[vs]:"ENVMAP_MODE_REFRACTION"};function Xy(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Vy[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[wp]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function Yy(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return qy[e.combine]||"ENVMAP_BLENDING_NONE"}function Zy(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Wy(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xy(n),d=Yy(n),h=Uy(n),_=Fy(r),x=s.createProgram(),S,f,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(xo).join(`
`),S.length>0)S+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(xo).join(`
`),f.length>0)f+=`
`}else S=[Mm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),f=[Mm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ri?"#define TONE_MAPPING":"",n.toneMapping!==Ri?wt.tonemapping_pars_fragment:"",n.toneMapping!==Ri?Dy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Py("linearToOutputTexel",n.outputColorSpace),Ny(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xo).join(`
`);if(a=pd(a),a=xm(a,n),a=vm(a,n),o=pd(o),o=xm(o,n),o=vm(o,n),a=ym(a),o=ym(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",n.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let R=g+S+a,E=g+f+o,w=mm(s,s.VERTEX_SHADER,R),C=mm(s,s.FRAGMENT_SHADER,E);if(s.attachShader(x,w),s.attachShader(x,C),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function I(G){if(e.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(C)||"",z=B.trim(),Q=Y.trim(),se=k.trim(),X=!0,oe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,w,C);else{let K=_m(s,w,"vertex"),te=_m(s,C,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+z+`
`+K+`
`+te)}else if(z!=="")ct("WebGLProgram: Program Info Log:",z);else if(Q===""||se==="")oe=!1;if(oe)G.diagnostics={runnable:X,programLog:z,vertexShader:{log:Q,prefix:S},fragmentShader:{log:se,prefix:f}}}s.deleteShader(w),s.deleteShader(C),m=new vo(s,x),b=Oy(s,x)}let m;this.getUniforms=function(){if(m===void 0)I(this);return m};let b;this.getAttributes=function(){if(b===void 0)I(this);return b};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=s.getProgramParameter(x,Ey);return L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=C,this}var Jy=0;class km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Gm(e),t.set(e,n);return n}}class Gm{constructor(e){this.id=Jy++,this.code=e,this.usedTimes=0}}function $y(e){return e===js||e===Zl||e===Jl}function Ky(e,t,n,i,s,r){let a=new so,o=new km,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function x(m,b,L,G,B,Y){let k=G.fog,z=B.geometry,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?G.environment:null,se=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,X=t.get(m.envMap||Q,se),oe=h[m.type],K=i.precision;if(m.precision!==null){if(K=i.getMaxPrecision(m.precision),K!==m.precision)ct("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead.")}let te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ue=te!==void 0?te.length:0,Fe=0;if(z.morphAttributes.position!==void 0)Fe=1;if(z.morphAttributes.normal!==void 0)Fe=2;if(z.morphAttributes.color!==void 0)Fe=3;let re,pe,ke,Se;if(oe){let De=Pi[oe];re=De.vertexShader,pe=De.fragmentShader}else{re=m.vertexShader,pe=m.fragmentShader;let De=o.getVertexShaderStage(m),Mt=o.getFragmentShaderStage(m);o.update(m,De,Mt),ke=De.id,Se=Mt.id}let _e=e.getRenderTarget(),Oe=e.state.buffers.depth.getReversed(),it=B.isInstancedMesh===!0,st=B.isBatchedMesh===!0,F=!!m.map,He=!!m.matcap,ee=!!X,me=ee&&X.isPMREMTexture===!0,ve=!!m.aoMap,Be=!!m.lightMap,Ie=!!m.bumpMap&&m.wireframe===!1,Xe=!!m.normalMap,$e=!!m.displacementMap,xt=!!m.emissiveMap,yt=!!m.metalnessMap,Pt=!!m.roughnessMap,N=m.anisotropy>0,hn=m.clearcoat>0,pt=m.diffuseRoughness>0,Bt=m.dispersion>0,fe=m.retroreflectivity>0,ht=m.iridescence>0,rt=m.sheen>0,dt=m.transmission>0,tn=N&&!!m.anisotropyMap,A=hn&&!!m.clearcoatMap,v=hn&&!!m.clearcoatNormalMap,W=hn&&!!m.clearcoatRoughnessMap,he=pt&&!!m.diffuseRoughnessMap,ae=ht&&!!m.iridescenceMap,be=ht&&!!m.iridescenceThicknessMap,we=rt&&!!m.sheenColorMap,j=rt&&!!m.sheenRoughnessMap,ne=!!m.specularMap,Te=!!m.specularColorMap,tt=!!m.specularIntensityMap,P=dt&&!!m.transmissionMap,Z=dt&&!!m.thicknessMap,le=!!m.gradientMap,ue=!!m.alphaMap,xe=m.alphaTest>0,Le=!!m.alphaHash,Ge=!!m.extensions,Ae=Ri;if(m.toneMapped){if(_e===null||_e.isXRRenderTarget===!0)Ae=e.toneMapping}let vt=me?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,We={shaderID:oe,shaderType:m.type,shaderName:m.name,vertexShader:re,fragmentShader:pe,defines:m.defines,customVertexShaderID:ke,customFragmentShaderID:Se,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:st,batchingColor:st&&B._colorsTexture!==null,instancing:it,instancingColor:it&&B.instanceColor!==null,instancingMorph:it&&B.morphTexture!==null,outputColorSpace:_e===null?e.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:F,matcap:He,envMap:ee,envMapMode:ee&&X.mapping,envMapPMREM:me,envMapMaxLod:me?vt.length-1:null,envMapSize:me?vt[0].width:null,aoMap:ve,lightMap:Be,bumpMap:Ie,normalMap:Xe,displacementMap:$e,emissiveMap:xt,normalMapObjectSpace:Xe&&m.normalMapType===Op,normalMapTangentSpace:Xe&&m.normalMapType===Eu,packedNormalMap:Xe&&m.normalMapType===Eu&&$y(m.normalMap.format),metalnessMap:yt,roughnessMap:Pt,anisotropy:N,anisotropyMap:tn,clearcoat:hn,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:pt,diffuseRoughnessMap:he,dispersion:Bt,retroreflection:fe,iridescence:ht,iridescenceMap:ae,iridescenceThicknessMap:be,sheen:rt,sheenColorMap:we,sheenRoughnessMap:j,specularMap:ne,specularColorMap:Te,specularIntensityMap:tt,transmission:dt,transmissionMap:P,thicknessMap:Z,gradientMap:le,opaque:m.transparent===!1&&m.blending===qa&&m.alphaToCoverage===!1,alphaMap:ue,alphaTest:xe,alphaHash:Le,combine:m.combine,mapUv:F&&_(m.map.channel),aoMapUv:ve&&_(m.aoMap.channel),lightMapUv:Be&&_(m.lightMap.channel),bumpMapUv:Ie&&_(m.bumpMap.channel),normalMapUv:Xe&&_(m.normalMap.channel),displacementMapUv:$e&&_(m.displacementMap.channel),emissiveMapUv:xt&&_(m.emissiveMap.channel),metalnessMapUv:yt&&_(m.metalnessMap.channel),roughnessMapUv:Pt&&_(m.roughnessMap.channel),anisotropyMapUv:tn&&_(m.anisotropyMap.channel),clearcoatMapUv:A&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:be&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&_(m.sheenRoughnessMap.channel),specularMapUv:ne&&_(m.specularMap.channel),specularColorMapUv:Te&&_(m.specularColorMap.channel),specularIntensityMapUv:tt&&_(m.specularIntensityMap.channel),transmissionMapUv:P&&_(m.transmissionMap.channel),thicknessMapUv:Z&&_(m.thicknessMap.channel),alphaMapUv:ue&&_(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Xe||N),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(F||ue),fog:!!k,useFog:m.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&Xe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Oe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter((De)=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:F&&m.map.isVideoTexture===!0&&Rt.getTransfer(m.map.colorSpace)===$t,decodeVideoTextureEmissive:xt&&m.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(m.emissiveMap.colorSpace)===$t,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Vn,flipSided:m.side===Fn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ge&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&m.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function S(m){let b=[];if(m.shaderID)b.push(m.shaderID);else b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let L in m.defines)b.push(L),b.push(m.defines[L]);if(m.isRawShaderMaterial===!1)f(b,m),g(b,m);return b.push(m.customProgramCacheKey),b.join()}function f(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function g(m,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(m.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);m.push(a.mask)}function R(m){let b=h[m.type],L;if(b){let G=Pi[b];L=ss.clone(G.uniforms)}else L=m.uniforms;return L}function E(m,b){let L=u.get(b);if(L!==void 0)++L.usedTimes;else L=new Zy(e,b,m,s),c.push(L),u.set(b,L);return L}function w(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function I(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:R,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:I}}function Qy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function jy(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Sm(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function bm(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let _=0;if(h.isInstancedMesh)_+=2;if(h.isSkinnedMesh)_+=1;return _}function o(h,_,x,S,f,g){let R=e[t];if(R===void 0)R={id:h.id,object:h,geometry:_,material:x,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:f,group:g},e[t]=R;else R.id=h.id,R.object=h,R.geometry=_,R.material=x,R.materialVariant=a(h),R.groupOrder=S,R.renderOrder=h.renderOrder,R.z=f,R.group=g;return t++,R}function l(h,_,x,S,f,g,R){if(R.reversedDepth===!0)f=-f;let E=o(h,_,x,S,f,g);if(x.transmission>0)i.push(E);else if(x.transparent===!0)s.push(E);else n.push(E)}function c(h,_,x,S,f,g){let R=o(h,_,x,S,f,g);if(x.transmission>0)i.unshift(R);else if(x.transparent===!0)s.unshift(R);else n.unshift(R)}function u(h,_){if(n.length>1)n.sort(h||jy);if(i.length>1)i.sort(_||Sm);if(s.length>1)s.sort(_||Sm)}function d(){for(let h=t,_=e.length;h<_;h++){let x=e[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function eM(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new bm,e.set(i,[a]);else if(s>=r.length)a=new bm,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function tM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new et};break;case"SpotLight":n={position:new U,direction:new U,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new et,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new et,groundColor:new et};break;case"RectAreaLight":n={color:new et,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function nM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var iM=0;function sM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function rM(e){let t=new tM,n=nM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Nt,a=new Nt;function o(c){let u=0,d=0,h=0,_=0,x=0,S=0,f=0,g=0,R=0,E=0,w=0,C=0,I=0,m=0,b=0,L=0;c.sort(sM);for(let B=0,Y=c.length;B<Y;B++){let k=c[B],{color:z,intensity:Q,distance:se}=k,X=null;if(k.shadow&&k.shadow.map)if(k.shadow.map.texture.format===js)X=k.shadow.map.texture;else X=k.shadow.map.depthTexture||k.shadow.map.texture;if(k.isAmbientLight)u+=z.r*Q,d+=z.g*Q,h+=z.b*Q;else if(k.isSunLight){let oe=t.get(k);if(oe.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,te=n.get(k);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[x]=te,i.sunShadowMap[x]=X;let Ue=K.getViewportCount();for(let Fe=0;Fe<Ue;Fe++)i.sunShadowMatrix[S+Fe]=K.getMatrix(Fe),i.sunShadowCascade[S+Fe]=K._cascadeData[Fe];S+=Ue,x++}i.sun[_]=oe,_++}else if(k.isDirectionalLight){let oe=t.get(k);if(oe.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,te=n.get(k);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[f]=te,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=k.shadow.matrix,C++}i.directional[f]=oe,f++}else if(k.isSpotLight){let oe=t.get(k);oe.position.setFromMatrixPosition(k.matrixWorld),oe.color.copy(z).multiplyScalar(Q),oe.distance=se,oe.coneCos=Math.cos(k.angle),oe.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),oe.decay=k.decay,i.spot[R]=oe;let K=k.shadow;if(k.map){if(i.spotLightMap[b]=k.map,b++,K.updateMatrices(k),k.castShadow)L++}if(i.spotLightMatrix[R]=K.matrix,k.castShadow){let te=n.get(k);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[R]=te,i.spotShadowMap[R]=X,m++}R++}else if(k.isRectAreaLight){let oe=t.get(k);oe.color.copy(z).multiplyScalar(Q),oe.halfWidth.set(k.width*0.5,0,0),oe.halfHeight.set(0,k.height*0.5,0),i.rectArea[E]=oe,E++}else if(k.isPointLight){let oe=t.get(k);if(oe.color.copy(k.color).multiplyScalar(k.intensity),oe.distance=k.distance,oe.decay=k.decay,k.castShadow){let K=k.shadow,te=n.get(k);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=k.shadow.matrix,I++}i.point[g]=oe,g++}else if(k.isHemisphereLight){let oe=t.get(k);oe.skyColor.copy(k.color).multiplyScalar(Q),oe.groundColor.copy(k.groundColor).multiplyScalar(Q),i.hemi[w]=oe,w++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2;else i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let G=i.hash;if(G.sunLength!==_||G.directionalLength!==f||G.pointLength!==g||G.spotLength!==R||G.rectAreaLength!==E||G.hemiLength!==w||G.numSunShadows!==x||G.numDirectionalShadows!==C||G.numPointShadows!==I||G.numSpotShadows!==m||G.numSpotMaps!==b)i.sun.length=_,i.directional.length=f,i.spot.length=R,i.rectArea.length=E,i.point.length=g,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,G.sunLength=_,G.directionalLength=f,G.pointLength=g,G.spotLength=R,G.rectAreaLength=E,G.hemiLength=w,G.numSunShadows=x,G.numDirectionalShadows=C,G.numPointShadows=I,G.numSpotShadows=m,G.numSpotMaps=b,i.version=iM++}function l(c,u){let d=0,h=0,_=0,x=0,S=0,f=0,g=u.matrixWorldInverse;for(let R=0,E=c.length;R<E;R++){let w=c[R];if(w.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),h++}else if(w.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(w.width*0.5,0,0),C.halfHeight.set(0,w.height*0.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let C=i.point[_];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),_++}else if(w.isHemisphereLight){let C=i.hemi[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function wm(e){let t=new rM(e),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function aM(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new wm(e),t.set(s,[o]);else if(r>=a.length)o=new wm(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var oM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lM=`uniform sampler2D shadow_pass;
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
}`,cM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],hM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Tm=new Nt,_o=new U,fd=new U;function uM(e,t,n){let i=new Ys,s=new de,r=new de,a=new jt,o=new $u,l=new Ku,c={},u=n.maxTextureSize,d={[qr]:Fn,[Fn]:qr,[Vn]:Vn},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:oM,fragmentShader:lM}),_=h.clone();_.defines.HORIZONTAL_PASS=1;let x=new en;x.setAttribute("position",new Ei(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new Ve(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let g=this.type;this.render=function(I,m,b){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(I.length===0)return;if(this.type===$f)ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xa;let L=e.getRenderTarget(),G=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),Y=e.state;if(Y.setBlending(Zi),Y.buffers.depth.getReversed()===!0)Y.buffers.color.setClear(0,0,0,0);else Y.buffers.color.setClear(1,1,1,1);Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let k=g!==this.type;if(k)m.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((Q)=>Q.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,Q=I.length;z<Q;z++){let se=I[z],X=se.shadow;if(X===void 0){ct("WebGLShadowMap:",se,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let oe=X.getFrameExtents();if(s.multiply(oe),r.copy(X.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,X.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,X.mapSize.y=r.y}let K=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||k===!0){if(X.map!==null){if(X.map.depthTexture!==null)X.map.depthTexture.dispose(),X.map.depthTexture=null;X.map.dispose()}if(this.type===Xr){if(se.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new _n(s.x,s.y,{format:js,type:Tn,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),X.map.texture.name=se.name+".shadowMap",X.map.depthTexture=new Ms(s.x,s.y,Ci),X.map.depthTexture.name=se.name+".shadowMapDepth",X.map.depthTexture.format=Qs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn}else{if(se.isPointLight)X.map=new Sc(s.x),X.map.depthTexture=new rc(s.x,ys);else X.map=new _n(s.x,s.y),X.map.depthTexture=new Ms(s.x,s.y,ys);if(X.map.depthTexture.name=se.name+".shadowMap",X.map.depthTexture.format=Qs,this.type===Xa)X.map.depthTexture.compareFunction=K?Pu:Iu,X.map.depthTexture.minFilter=Xn,X.map.depthTexture.magFilter=Xn;else X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn}X.camera.updateProjectionMatrix()}if(X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y))X.map.setSize(s.x,s.y);let te=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();if(se.isPointLight!==!0)X.updateMatrices(se,b);let Ue=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Fe=0;Fe<te;Fe++){let re=X.getCamera(Fe);if(se.isPointLight){let{camera:pe,matrix:ke}=X,Se=se.distance||pe.far;if(Se!==pe.far)pe.far=Se,pe.updateProjectionMatrix();_o.setFromMatrixPosition(se.matrixWorld),pe.position.copy(_o),fd.copy(pe.position),fd.add(cM[Fe]),pe.up.copy(hM[Fe]),pe.lookAt(fd),pe.updateMatrixWorld(),ke.makeTranslation(-_o.x,-_o.y,-_o.z),Tm.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Tm,pe.coordinateSystem,pe.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,Fe),e.clear();else{if(Fe===0)e.setRenderTarget(X.map),e.clear();let pe=X.getViewport(Fe);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),Y.viewport(a)}i=X.getFrustum(Fe),w(m,b,re,se,Ue,this.type)}if(X.isPointLightShadow!==!0&&this.type===Xr)R(X,b);X.needsUpdate=!1}g=this.type,f.needsUpdate=!1,e.setRenderTarget(L,G,B)};function R(I,m){let b=t.update(S);if(h.defines.VSM_SAMPLES!==I.blurSamples)h.defines.VSM_SAMPLES=I.blurSamples,_.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new _n(s.x,s.y,{format:js,type:Tn});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);h.uniforms.shadow_pass.value=I.map.depthTexture,h.uniforms.resolution.value.set(I.map.width,I.map.height),h.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(m,null,b,h,S,null),_.uniforms.shadow_pass.value=I.mapPass.texture,_.uniforms.resolution.value.set(I.map.width,I.map.height),_.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(m,null,b,_,S,null)}function E(I,m,b,L){let G=null,B=b.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(B!==void 0)G=B;else if(G=b.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let Y=G.uuid,k=m.uuid,z=c[Y];if(z===void 0)z={},c[Y]=z;let Q=z[k];if(Q===void 0)Q=G.clone(),z[k]=Q,m.addEventListener("dispose",C);G=Q}if(G.visible=m.visible,G.wireframe=m.wireframe,L===Xr)G.side=m.shadowSide!==null?m.shadowSide:m.side;else G.side=m.shadowSide!==null?m.shadowSide:d[m.side];if(G.alphaMap=m.alphaMap,G.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,G.map=m.map,G.clipShadows=m.clipShadows,G.clippingPlanes=m.clippingPlanes,G.clipIntersection=m.clipIntersection,G.displacementMap=m.displacementMap,G.displacementScale=m.displacementScale,G.displacementBias=m.displacementBias,G.wireframeLinewidth=m.wireframeLinewidth,G.linewidth=m.linewidth,b.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let Y=e.properties.get(G);Y.light=b}return G}function w(I,m,b,L,G,B){if(I.visible===!1)return;if(I.layers.test(G)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&B===Xr)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,I.matrixWorld);let z=t.update(I),Q=I.material;if(Array.isArray(Q)){let se=z.groups;for(let X=0,oe=se.length;X<oe;X++){let K=se[X],te=Q[K.materialIndex];if(te&&te.visible){let Ue=E(I,te,L,B);I.onBeforeShadow(e,I,m,b,z,Ue,K),e.renderBufferDirect(b,null,z,Ue,I,K),I.onAfterShadow(e,I,m,b,z,Ue,K)}}}else if(Q.visible){let se=E(I,Q,L,B);I.onBeforeShadow(e,I,m,b,z,se,null),e.renderBufferDirect(b,null,z,se,I,null),I.onAfterShadow(e,I,m,b,z,se,null)}}}let k=I.children;for(let z=0,Q=k.length;z<Q;z++)w(k[z],m,b,L,G,B)}function C(I){I.target.removeEventListener("dispose",C);for(let b in c){let L=c[b],G=I.target.uuid;if(G in L)L[G].dispose(),delete L[G]}}}function dM(e,t){function n(){let P=!1,Z=new jt,le=null,ue=new jt(0,0,0,0);return{setMask:function(xe){if(le!==xe&&!P)e.colorMask(xe,xe,xe,xe),le=xe},setLocked:function(xe){P=xe},setClear:function(xe,Le,Ge,Ae,vt){if(vt===!0)xe*=Ae,Le*=Ae,Ge*=Ae;if(Z.set(xe,Le,Ge,Ae),ue.equals(Z)===!1)e.clearColor(xe,Le,Ge,Ae),ue.copy(Z)},reset:function(){P=!1,le=null,ue.set(-1,0,0,0)}}}function i(){let P=!1,Z=!1,le=null,ue=null,xe=null;return{setReversed:function(Le){if(Z!==Le){let Ge=t.get("EXT_clip_control");if(Le)Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT);else Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);Z=Le;let Ae=xe;xe=null,this.setClear(Ae)}},getReversed:function(){return Z},setTest:function(Le){if(Le)Oe(e.DEPTH_TEST);else it(e.DEPTH_TEST)},setMask:function(Le){if(le!==Le&&!P)e.depthMask(Le),le=Le},setFunc:function(Le){if(Z)Le=qp[Le];if(ue!==Le){switch(Le){case _p:e.depthFunc(e.NEVER);break;case xp:e.depthFunc(e.ALWAYS);break;case vp:e.depthFunc(e.LESS);break;case Wh:e.depthFunc(e.LEQUAL);break;case yp:e.depthFunc(e.EQUAL);break;case Mp:e.depthFunc(e.GEQUAL);break;case Sp:e.depthFunc(e.GREATER);break;case bp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=Le}},setLocked:function(Le){P=Le},setClear:function(Le){if(xe!==Le){if(xe=Le,Z)Le=1-Le;e.clearDepth(Le)}},reset:function(){P=!1,le=null,ue=null,xe=null,Z=!1}}}function s(){let P=!1,Z=null,le=null,ue=null,xe=null,Le=null,Ge=null,Ae=null,vt=null;return{setTest:function(We){if(!P)if(We)Oe(e.STENCIL_TEST);else it(e.STENCIL_TEST)},setMask:function(We){if(Z!==We&&!P)e.stencilMask(We),Z=We},setFunc:function(We,De,Mt){if(le!==We||ue!==De||xe!==Mt)e.stencilFunc(We,De,Mt),le=We,ue=De,xe=Mt},setOp:function(We,De,Mt){if(Le!==We||Ge!==De||Ae!==Mt)e.stencilOp(We,De,Mt),Le=We,Ge=De,Ae=Mt},setLocked:function(We){P=We},setClear:function(We){if(vt!==We)e.clearStencil(We),vt=We},reset:function(){P=!1,Z=null,le=null,ue=null,xe=null,Le=null,Ge=null,Ae=null,vt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},_=new WeakMap,x=[],S=null,f=!1,g=null,R=null,E=null,w=null,C=null,I=null,m=null,b=new et(0,0,0),L=0,G=!1,B=null,Y=null,k=null,z=null,Q=null,se=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,oe=0,K=e.getParameter(e.VERSION);if(K.indexOf("WebGL")!==-1)oe=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=oe>=1;else if(K.indexOf("OpenGL ES")!==-1)oe=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=oe>=2;let te=null,Ue={},Fe=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),pe=new jt().fromArray(Fe),ke=new jt().fromArray(re);function Se(P,Z,le,ue){let xe=new Uint8Array(4),Le=e.createTexture();e.bindTexture(P,Le),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ge=0;Ge<le;Ge++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(Z,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,xe);else e.texImage2D(Z+Ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return Le}let _e={};_e[e.TEXTURE_2D]=Se(e.TEXTURE_2D,e.TEXTURE_2D,1),_e[e.TEXTURE_CUBE_MAP]=Se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[e.TEXTURE_2D_ARRAY]=Se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),_e[e.TEXTURE_3D]=Se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Oe(e.DEPTH_TEST),a.setFunc(Wh),Xe(!1),$e(kh),Oe(e.CULL_FACE),Be(Zi);function Oe(P){if(u[P]!==!0)e.enable(P),u[P]=!0}function it(P){if(u[P]!==!1)e.disable(P),u[P]=!1}function st(P,Z){if(P===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===Z&&h[e.READ_FRAMEBUFFER]===Z)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Z),h[e.DRAW_FRAMEBUFFER]=Z,h[e.READ_FRAMEBUFFER]=Z,!0}if(h[P]===Z)return!1;return e.bindFramebuffer(P,Z),h[P]=Z,!0}function F(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return h[P]||null}function He(P,Z){let le=x,ue=!1;if(P){if(le=_.get(Z),le===void 0)le=[],_.set(Z,le);let xe=P.textures;if(le.length!==xe.length||le[0]!==e.COLOR_ATTACHMENT0){for(let Le=0,Ge=xe.length;Le<Ge;Le++)le[Le]=e.COLOR_ATTACHMENT0+Le;le.length=xe.length,ue=!0}}else if(le[0]!==e.BACK)le[0]=e.BACK,ue=!0;if(ue)e.drawBuffers(le)}function ee(P){if(S!==P)return e.useProgram(P),S=P,!0;return!1}let me={[Yr]:e.FUNC_ADD,[Qf]:e.FUNC_SUBTRACT,[jf]:e.FUNC_REVERSE_SUBTRACT};me[ep]=e.MIN,me[tp]=e.MAX;let ve={[np]:e.ZERO,[ip]:e.ONE,[sp]:e.SRC_COLOR,[ap]:e.SRC_ALPHA,[dp]:e.SRC_ALPHA_SATURATE,[hp]:e.DST_COLOR,[lp]:e.DST_ALPHA,[rp]:e.ONE_MINUS_SRC_COLOR,[op]:e.ONE_MINUS_SRC_ALPHA,[up]:e.ONE_MINUS_DST_COLOR,[cp]:e.ONE_MINUS_DST_ALPHA,[fp]:e.CONSTANT_COLOR,[pp]:e.ONE_MINUS_CONSTANT_COLOR,[mp]:e.CONSTANT_ALPHA,[gp]:e.ONE_MINUS_CONSTANT_ALPHA};function Be(P,Z,le,ue,xe,Le,Ge,Ae,vt,We){if(P===Zi){if(f===!0)it(e.BLEND),f=!1;return}if(f===!1)Oe(e.BLEND),f=!0;if(P!==Kf){if(P!==g||We!==G){if(R!==Yr||C!==Yr)e.blendEquation(e.FUNC_ADD),R=Yr,C=Yr;if(We)switch(P){case qa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wt:e.blendFunc(e.ONE,e.ONE);break;case Gh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Hh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",P);break}else switch(P){case qa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Gh:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",P);break}E=null,w=null,I=null,m=null,b.set(0,0,0),L=0,g=P,G=We}return}if(xe=xe||Z,Le=Le||le,Ge=Ge||ue,Z!==R||xe!==C)e.blendEquationSeparate(me[Z],me[xe]),R=Z,C=xe;if(le!==E||ue!==w||Le!==I||Ge!==m)e.blendFuncSeparate(ve[le],ve[ue],ve[Le],ve[Ge]),E=le,w=ue,I=Le,m=Ge;if(Ae.equals(b)===!1||vt!==L)e.blendColor(Ae.r,Ae.g,Ae.b,vt),b.copy(Ae),L=vt;g=P,G=!1}function Ie(P,Z){P.side===Vn?it(e.CULL_FACE):Oe(e.CULL_FACE);let le=P.side===Fn;if(Z)le=!le;Xe(le),P.blending===qa&&P.transparent===!1?Be(Zi):Be(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;if(o.setTest(ue),ue)o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);yt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Oe(e.SAMPLE_ALPHA_TO_COVERAGE):it(e.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(P){if(B!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);B=P}}function $e(P){if(P!==Zf){if(Oe(e.CULL_FACE),P!==Y)if(P===kh)e.cullFace(e.BACK);else if(P===Jf)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else it(e.CULL_FACE);Y=P}function xt(P){if(P!==k){if(X)e.lineWidth(P);k=P}}function yt(P,Z,le){if(P){if(Oe(e.POLYGON_OFFSET_FILL),z!==Z||Q!==le){if(z=Z,Q=le,a.getReversed())Z=-Z,le=-le;e.polygonOffset(Z,le)}}else it(e.POLYGON_OFFSET_FILL)}function Pt(P){if(P)Oe(e.SCISSOR_TEST);else it(e.SCISSOR_TEST)}function N(P){if(P===void 0)P=e.TEXTURE0+se-1;if(te!==P)e.activeTexture(P),te=P}function hn(P,Z,le){if(le===void 0)if(te===null)le=e.TEXTURE0+se-1;else le=te;let ue=Ue[le];if(ue===void 0)ue={type:void 0,texture:void 0},Ue[le]=ue;if(ue.type!==P||ue.texture!==Z){if(te!==le)e.activeTexture(le),te=le;e.bindTexture(P,Z||_e[P]),ue.type=P,ue.texture=Z}}function pt(){let P=Ue[te];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function Bt(){try{e.compressedTexImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function ht(){try{e.texSubImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function rt(){try{e.texSubImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function dt(){try{e.compressedTexSubImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function tn(){try{e.compressedTexSubImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function A(){try{e.texStorage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function v(){try{e.texStorage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function W(){try{e.texImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function he(){try{e.texImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function ae(P){if(d[P]!==void 0)return d[P];else return e.getParameter(P)}function be(P,Z){if(d[P]!==Z)e.pixelStorei(P,Z),d[P]=Z}function we(P){if(pe.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),pe.copy(P)}function j(P){if(ke.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),ke.copy(P)}function ne(P,Z){let le=c.get(Z);if(le===void 0)le=new WeakMap,c.set(Z,le);let ue=le.get(P);if(ue===void 0)ue=e.getUniformBlockIndex(Z,P.name),e.uniformBlockBinding(Z,ue,ue),le.set(P,ue)}function Te(P,Z,le){let xe=c.get(Z).get(P);if(l[xe]!==le)e.bindBufferBase(e.UNIFORM_BUFFER,xe,le),l[xe]=le}function tt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,Ue={},h={},l={},_=new WeakMap,x=[],S=null,f=!1,g=null,R=null,E=null,w=null,C=null,I=null,m=null,b=new et(0,0,0),L=0,G=!1,B=null,Y=null,k=null,z=null,Q=null,pe.set(0,0,e.canvas.width,e.canvas.height),ke.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Oe,disable:it,bindFramebuffer:st,getBoundFramebuffer:F,drawBuffers:He,useProgram:ee,setBlending:Be,setMaterial:Ie,setFlipSided:Xe,setCullFace:$e,setLineWidth:xt,setPolygonOffset:yt,setScissorTest:Pt,activeTexture:N,bindTexture:hn,unbindTexture:pt,compressedTexImage2D:Bt,compressedTexImage3D:fe,texImage2D:W,texImage3D:he,pixelStorei:be,getParameter:ae,updateUBOMapping:ne,uniformBlockBinding:Te,texStorage2D:A,texStorage3D:v,texSubImage2D:ht,texSubImage3D:rt,compressedTexSubImage2D:dt,compressedTexSubImage3D:tn,scissor:we,viewport:j,reset:tt}}function fM(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,d=new Set,h,_=new WeakMap,x=new Set,S=new FinalizationRegistry((A)=>x.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function g(A,v){return f?new OffscreenCanvas(A,v):Ga("canvas")}function R(A,v,W){let he=1,ae=tn(A);if(ae.width>W||ae.height>W)he=W/Math.max(ae.width,ae.height);if(he<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let be=Math.floor(he*ae.width),we=Math.floor(he*ae.height);if(h===void 0)h=g(be,we);let j=v?g(be,we):h;return j.width=be,j.height=we,j.getContext("2d").drawImage(A,0,0,be,we),ct("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+be+"x"+we+")."),j}else{if("data"in A)ct("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return A}return A}function E(A){if(A.type===Ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function w(A){e.generateMipmap(A)}function C(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function I(A,v,W,he,ae,be=!1){if(A!==null){if(e[A]!==void 0)return e[A];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let we;if(he){if(we=t.get("EXT_texture_norm16"),!we)ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=v;if(v===e.RED){if(W===e.FLOAT)j=e.R32F;if(W===e.HALF_FLOAT)j=e.R16F;if(W===e.UNSIGNED_BYTE)j=e.R8;if(W===e.UNSIGNED_SHORT&&we)j=we.R16_EXT;if(W===e.SHORT&&we)j=we.R16_SNORM_EXT}if(v===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)j=e.R8UI;if(W===e.UNSIGNED_SHORT)j=e.R16UI;if(W===e.UNSIGNED_INT)j=e.R32UI;if(W===e.BYTE)j=e.R8I;if(W===e.SHORT)j=e.R16I;if(W===e.INT)j=e.R32I}if(v===e.RG){if(W===e.FLOAT)j=e.RG32F;if(W===e.HALF_FLOAT)j=e.RG16F;if(W===e.UNSIGNED_BYTE)j=e.RG8;if(W===e.UNSIGNED_SHORT&&we)j=we.RG16_EXT;if(W===e.SHORT&&we)j=we.RG16_SNORM_EXT}if(v===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)j=e.RG8UI;if(W===e.UNSIGNED_SHORT)j=e.RG16UI;if(W===e.UNSIGNED_INT)j=e.RG32UI;if(W===e.BYTE)j=e.RG8I;if(W===e.SHORT)j=e.RG16I;if(W===e.INT)j=e.RG32I}if(v===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)j=e.RGB8UI;if(W===e.UNSIGNED_SHORT)j=e.RGB16UI;if(W===e.UNSIGNED_INT)j=e.RGB32UI;if(W===e.BYTE)j=e.RGB8I;if(W===e.SHORT)j=e.RGB16I;if(W===e.INT)j=e.RGB32I}if(v===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)j=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)j=e.RGBA16UI;if(W===e.UNSIGNED_INT)j=e.RGBA32UI;if(W===e.BYTE)j=e.RGBA8I;if(W===e.SHORT)j=e.RGBA16I;if(W===e.INT)j=e.RGBA32I}if(v===e.RGB){if(W===e.UNSIGNED_SHORT&&we)j=we.RGB16_EXT;if(W===e.SHORT&&we)j=we.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)j=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)j=e.R11F_G11F_B10F}if(v===e.RGBA){let ne=be?Cu:Rt.getTransfer(ae);if(W===e.FLOAT)j=e.RGBA32F;if(W===e.HALF_FLOAT)j=e.RGBA16F;if(W===e.UNSIGNED_BYTE)j=ne===$t?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&we)j=we.RGBA16_EXT;if(W===e.SHORT&&we)j=we.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)j=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)j=e.RGB5_A1}if(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)t.get("EXT_color_buffer_float");return j}function m(A,v){let W;if(A){if(v===null||v===ys||v===Ks)W=e.DEPTH24_STENCIL8;else if(v===Ci)W=e.DEPTH32F_STENCIL8;else if(v===to)W=e.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===ys||v===Ks)W=e.DEPTH_COMPONENT24;else if(v===Ci)W=e.DEPTH_COMPONENT32F;else if(v===to)W=e.DEPTH_COMPONENT16;return W}function b(A,v){if(E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qn&&A.minFilter!==Xn)return Math.log2(Math.max(v.width,v.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return v.mipmaps.length;else return 1}function L(A){let v=new WeakRef(A);i.get(A).__ref=v,x.add(v),S.register(A,v,v)}function G(A){let v=i.get(A).__ref;if(v===void 0)return;x.delete(v),S.unregister(v)}function B(A){k(A.target)}function Y(A){z(A.target)}function k(A){if(A.removeEventListener("dispose",B),G(A),se(A),A.isVideoTexture)u.delete(A);if(A.isHTMLTexture)d.delete(A)}function z(A){A.removeEventListener("dispose",Y),G(A),oe(A)}function Q(){for(let A of x){let v=A.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)z(v);else k(v)}x.clear(),d.clear()}function se(A){let v=i.get(A);if(v.__webglInit===void 0)return;let W=A.source,he=_.get(W);if(he){let ae=he[v.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)X(A);if(Object.keys(he).length===0)_.delete(W)}i.remove(A)}function X(A){let v=i.get(A);e.deleteTexture(v.__webglTexture);let W=A.source,he=_.get(W);delete he[v.__cacheKey],a.memory.textures--}function oe(A){let v=i.get(A);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A)k(W);if(A.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(v.__webglFramebuffer[ae]))for(let be=0;be<v.__webglFramebuffer[ae].length;be++)e.deleteFramebuffer(v.__webglFramebuffer[ae][be]);else e.deleteFramebuffer(v.__webglFramebuffer[ae]);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer[ae])}else{if(Array.isArray(v.__webglFramebuffer))for(let ae=0;ae<v.__webglFramebuffer.length;ae++)e.deleteFramebuffer(v.__webglFramebuffer[ae]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)e.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let ae=0;ae<v.__webglColorRenderbuffer.length;ae++)if(v.__webglColorRenderbuffer[ae])e.deleteRenderbuffer(v.__webglColorRenderbuffer[ae])}if(v.__webglDepthRenderbuffer)e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let he=A.textures;for(let ae=0,be=he.length;ae<be;ae++){let we=i.get(he[ae]);if(we.__webglTexture)e.deleteTexture(we.__webglTexture),a.memory.textures--;i.remove(he[ae])}i.remove(A)}let K=0;function te(){K=0}function Ue(){return K}function Fe(A){K=A}function re(){let A=K;if(A>=s.maxTextures)ct("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return K+=1,A}function pe(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ke(A,v){let W=i.get(A);if(A.isVideoTexture)rt(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let he=A.image;if(he===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(W,A,v);return}}else if(A.isExternalTexture)W.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+v)}function Se(A,v){let W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Be(W,A,v);return}else if(A.isExternalTexture)W.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+v)}function _e(A,v){let W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Be(W,A,v);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+v)}function Oe(A,v){let W=i.get(A);if(A.version>0&&W.__version!==A.version){Ie(W,A,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+v)}let it={[Ep]:e.REPEAT,[Hl]:e.CLAMP_TO_EDGE,[Rp]:e.MIRRORED_REPEAT},st={[Qn]:e.NEAREST,[Wl]:e.NEAREST_MIPMAP_NEAREST,[Vh]:e.NEAREST_MIPMAP_LINEAR,[Xn]:e.LINEAR,[Cp]:e.LINEAR_MIPMAP_NEAREST,[Zr]:e.LINEAR_MIPMAP_LINEAR},F={[Bp]:e.NEVER,[Lu]:e.ALWAYS,[zp]:e.LESS,[Iu]:e.LEQUAL,[kp]:e.EQUAL,[Pu]:e.GEQUAL,[Gp]:e.GREATER,[Hp]:e.NOTEQUAL};function He(A,v){let{magFilter:W,minFilter:he}=v;if(v.type===Ci&&v.format!==Qs&&v.format!==$i&&t.has("OES_texture_float_linear")===!1){if(W!==Qn||he!==Qn&&he!==Wl)ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=Qn,he=he!==Qn&&he!==Xn&&v.mipmaps.length>0?Wl:Qn}if(e.texParameteri(A,e.TEXTURE_WRAP_S,it[v.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,it[v.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,it[v.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,st[W]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,st[he]),v.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,F[v.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qn)return;if(v.minFilter!==Vh&&v.minFilter!==Zr)return;if(v.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ee(A,v){let W=!1;if(A.__webglInit===void 0)A.__webglInit=!0,v.addEventListener("dispose",B),L(v);let he=v.source,ae=_.get(he);if(ae===void 0)ae={},_.set(he,ae);let be=pe(v);if(be!==A.__cacheKey){if(ae[be]===void 0)ae[be]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0;ae[be].usedTimes++;let we=ae[A.__cacheKey];if(we!==void 0){if(ae[A.__cacheKey].usedTimes--,we.usedTimes===0)X(v)}A.__cacheKey=be,A.__webglTexture=ae[be].texture}return W}function me(A,v,W){return Math.floor(Math.floor(A/W)/v)}function ve(A,v,W,he){let be=A.updateRanges;if(be.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,W,he,v.data);else{be.sort((tt,P)=>tt.start-P.start);let we=0;for(let tt=1;tt<be.length;tt++){let P=be[we],Z=be[tt],le=P.start+P.count,ue=me(Z.start,v.width,4),xe=me(P.start,v.width,4);if(Z.start<=le+1&&ue===xe&&me(Z.start+Z.count-1,v.width,4)===ue)P.count=Math.max(P.count,Z.start+Z.count-P.start);else++we,be[we]=Z}be.length=we+1;let j=n.getParameter(e.UNPACK_ROW_LENGTH),ne=n.getParameter(e.UNPACK_SKIP_PIXELS),Te=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let tt=0,P=be.length;tt<P;tt++){let Z=be[tt],le=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),xe=le%v.width,Le=Math.floor(le/v.width),Ge=ue,Ae=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,Le),n.texSubImage2D(e.TEXTURE_2D,0,xe,Le,Ge,1,W,he,v.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(e.UNPACK_SKIP_ROWS,Te)}}function Be(A,v,W){let he=e.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)he=e.TEXTURE_2D_ARRAY;if(v.isData3DTexture)he=e.TEXTURE_3D;let ae=ee(A,v),be=v.source;n.bindTexture(he,A.__webglTexture,e.TEXTURE0+W);let we=i.get(be);if(be.version!==we.__version||ae===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Ae=Rt.getPrimaries(Rt.workingColorSpace),vt=v.colorSpace===er?null:Rt.getPrimaries(v.colorSpace),We=v.colorSpace===er||Ae===vt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment);let ne=R(v.image,!1,s.maxTextureSize);ne=dt(v,ne);let Te=r.convert(v.format,v.colorSpace),tt=r.convert(v.type),P=I(v.internalFormat,Te,tt,v.normalized,v.colorSpace,v.isVideoTexture);He(he,v);let Z,le=v.mipmaps,ue=v.isVideoTexture!==!0,xe=we.__version===void 0||ae===!0,Le=be.dataReady,Ge=b(v,ne);if(v.isDepthTexture){if(P=m(v.format===$i,v.type),xe)if(ue)n.texStorage2D(e.TEXTURE_2D,1,P,ne.width,ne.height);else n.texImage2D(e.TEXTURE_2D,0,P,ne.width,ne.height,0,Te,tt,null)}else if(v.isDataTexture)if(le.length>0){if(ue&&xe)n.texStorage2D(e.TEXTURE_2D,Ge,P,le[0].width,le[0].height);for(let Ae=0,vt=le.length;Ae<vt;Ae++)if(Z=le[Ae],ue){if(Le)n.texSubImage2D(e.TEXTURE_2D,Ae,0,0,Z.width,Z.height,Te,tt,Z.data)}else n.texImage2D(e.TEXTURE_2D,Ae,P,Z.width,Z.height,0,Te,tt,Z.data);v.generateMipmaps=!1}else if(ue){if(xe)n.texStorage2D(e.TEXTURE_2D,Ge,P,ne.width,ne.height);if(Le)ve(v,ne,Te,tt)}else n.texImage2D(e.TEXTURE_2D,0,P,ne.width,ne.height,0,Te,tt,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(ue&&xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,P,le[0].width,le[0].height,ne.depth);for(let Ae=0,vt=le.length;Ae<vt;Ae++)if(Z=le[Ae],v.format!==Ji)if(Te!==null)if(ue){if(Le)if(v.layerUpdates.size>0){let We=ud(Z.width,Z.height,v.format,v.type);for(let De of v.layerUpdates){let Mt=Z.data.subarray(De*We/Z.data.BYTES_PER_ELEMENT,(De+1)*We/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ae,0,0,De,Z.width,Z.height,1,Te,Mt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ae,0,0,0,Z.width,Z.height,ne.depth,Te,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Ae,P,Z.width,Z.height,ne.depth,0,Z.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(Le)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Ae,0,0,0,Z.width,Z.height,ne.depth,Te,tt,Z.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Ae,P,Z.width,Z.height,ne.depth,0,Te,tt,Z.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(ue&&xe)n.texStorage2D(e.TEXTURE_2D,Ge,P,le[0].width,le[0].height);for(let Ae=0,vt=le.length;Ae<vt;Ae++)if(Z=le[Ae],v.format!==Ji)if(Te!==null)if(ue){if(Le)n.compressedTexSubImage2D(e.TEXTURE_2D,Ae,0,0,Z.width,Z.height,Te,Z.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Ae,P,Z.width,Z.height,0,Z.data);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(Le)n.texSubImage2D(e.TEXTURE_2D,Ae,0,0,Z.width,Z.height,Te,tt,Z.data)}else n.texImage2D(e.TEXTURE_2D,Ae,P,Z.width,Z.height,0,Te,tt,Z.data)}else if(v.isDataArrayTexture)if(ue){if(xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,P,ne.width,ne.height,ne.depth);if(Le)if(v.layerUpdates.size>0){let Ae=ud(ne.width,ne.height,v.format,v.type);for(let vt of v.layerUpdates){let We=ne.data.subarray(vt*Ae/ne.data.BYTES_PER_ELEMENT,(vt+1)*Ae/ne.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,vt,ne.width,ne.height,1,Te,tt,We)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Te,tt,ne.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,ne.width,ne.height,ne.depth,0,Te,tt,ne.data);else if(v.isData3DTexture)if(ue){if(xe)n.texStorage3D(e.TEXTURE_3D,Ge,P,ne.width,ne.height,ne.depth);if(Le)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Te,tt,ne.data)}else n.texImage3D(e.TEXTURE_3D,0,P,ne.width,ne.height,ne.depth,0,Te,tt,ne.data);else if(v.isFramebufferTexture){if(xe)if(ue)n.texStorage2D(e.TEXTURE_2D,Ge,P,ne.width,ne.height);else{let Ae=ne.width,vt=ne.height;for(let We=0;We<Ge;We++)n.texImage2D(e.TEXTURE_2D,We,P,Ae,vt,0,Te,tt,null),Ae>>=1,vt>>=1}}else if(v.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Ae=e.canvas;if(Ae.getAttribute("content")!=="drawable")Ae.setAttribute("content","drawable");if(!ne.hasAttribute("drawable"))ne.setAttribute("drawable","");if(ne.parentNode!==Ae){Ae.appendChild(ne),d.add(v),Ae.onpaint=(Mt)=>{let zt=Mt.changedElements;for(let An of d)if(zt.includes(An.image))An.needsUpdate=!0},Ae.requestPaint();return}let vt;try{vt=Ae.getElementImageDefaultSize(ne)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;Ae.requestPaint();return}let We=Math.ceil(vt.width),De=Math.ceil(vt.height);if(We===0||De===0)return;if(xe||A.__width!==We||A.__height!==De)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,We,De,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=We,A.__height=De;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ne,{width:We,height:De}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(le.length>0){if(ue&&xe){let Ae=tn(le[0]);n.texStorage2D(e.TEXTURE_2D,Ge,P,Ae.width,Ae.height)}for(let Ae=0,vt=le.length;Ae<vt;Ae++)if(Z=le[Ae],ue){if(Le)n.texSubImage2D(e.TEXTURE_2D,Ae,0,0,Te,tt,Z)}else n.texImage2D(e.TEXTURE_2D,Ae,P,Te,tt,Z);v.generateMipmaps=!1}else if(ue){if(xe){let Ae=tn(ne);n.texStorage2D(e.TEXTURE_2D,Ge,P,Ae.width,Ae.height)}if(Le)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Te,tt,ne)}else n.texImage2D(e.TEXTURE_2D,0,P,Te,tt,ne);if(E(v)&&v.mipmapsAutoUpdate===!0)w(he);if(we.__version=be.version,v.onUpdate)v.onUpdate(v)}A.__version=v.version}function Ie(A,v,W){if(v.image.length!==6)return;let he=ee(A,v),ae=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+W);let be=i.get(ae);if(ae.version!==be.__version||he===!0){n.activeTexture(e.TEXTURE0+W);let we=Rt.getPrimaries(Rt.workingColorSpace),j=v.colorSpace===er?null:Rt.getPrimaries(v.colorSpace),ne=v.colorSpace===er||we===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Te=v.isCompressedTexture||v.image[0].isCompressedTexture,tt=v.image[0]&&v.image[0].isDataTexture,P=[];for(let De=0;De<6;De++){if(!Te&&!tt)P[De]=R(v.image[De],!0,s.maxCubemapSize);else P[De]=tt?v.image[De].image:v.image[De];P[De]=dt(v,P[De])}let Z=P[0],le=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),xe=I(v.internalFormat,le,ue,v.normalized,v.colorSpace),Le=v.isVideoTexture!==!0,Ge=be.__version===void 0||he===!0,Ae=ae.dataReady,vt=b(v,Z);He(e.TEXTURE_CUBE_MAP,v);let We;if(v.isDepthTexture){if(xe=m(v.format===$i,v.type),Ge)if(Le)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,Z.width,Z.height);else for(let De=0;De<6;De++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,xe,Z.width,Z.height,0,le,ue,null)}else if(Te){if(Le&&Ge)n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,xe,Z.width,Z.height);for(let De=0;De<6;De++){We=P[De].mipmaps;for(let Mt=0;Mt<We.length;Mt++){let zt=We[Mt];if(v.format!==Ji)if(le!==null)if(Le){if(Ae)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,0,0,zt.width,zt.height,le,zt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,xe,zt.width,zt.height,0,zt.data);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Le){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,0,0,zt.width,zt.height,le,ue,zt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,xe,zt.width,zt.height,0,le,ue,zt.data)}}}else{if(We=v.mipmaps,Le&&Ge){if(We.length>0)vt++;let De=tn(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,xe,De.width,De.height)}for(let De=0;De<6;De++)if(tt){if(Le){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,P[De].width,P[De].height,le,ue,P[De].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,xe,P[De].width,P[De].height,0,le,ue,P[De].data);for(let Mt=0;Mt<We.length;Mt++){let An=We[Mt].image[De].image;if(Le){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,0,0,An.width,An.height,le,ue,An.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,xe,An.width,An.height,0,le,ue,An.data)}}else{if(Le){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,le,ue,P[De])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,xe,le,ue,P[De]);for(let Mt=0;Mt<We.length;Mt++){let zt=We[Mt];if(Le){if(Ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,0,0,le,ue,zt.image[De])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,xe,le,ue,zt.image[De])}}}if(E(v)&&v.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(be.__version=ae.version,v.onUpdate)v.onUpdate(v)}A.__version=v.version}function Xe(A,v,W,he,ae,be){let we=r.convert(W.format,W.colorSpace),j=r.convert(W.type),ne=I(W.internalFormat,we,j,W.normalized,W.colorSpace),Te=i.get(v),tt=i.get(W);if(tt.__renderTarget=v,!Te.__hasExternalTextures){let P=Math.max(1,v.width>>be),Z=Math.max(1,v.height>>be);if(ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY)n.texImage3D(ae,be,ne,P,Z,v.depth,0,we,j,null);else n.texImage2D(ae,be,ne,P,Z,0,we,j,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),ht(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,he,ae,tt.__webglTexture,0,fe(v));else if(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,he,ae,tt.__webglTexture,be);n.bindFramebuffer(e.FRAMEBUFFER,null)}function $e(A,v,W){if(e.bindRenderbuffer(e.RENDERBUFFER,A),v.depthBuffer){let he=v.depthTexture,ae=he&&he.isDepthTexture?he.type:null,be=m(v.stencilBuffer,ae),we=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ht(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(v),be,v.width,v.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(v),be,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,be,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,we,e.RENDERBUFFER,A)}else{let he=v.textures;for(let ae=0;ae<he.length;ae++){let be=he[ae],we=r.convert(be.format,be.colorSpace),j=r.convert(be.type),ne=I(be.internalFormat,we,j,be.normalized,be.colorSpace);if(ht(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(v),ne,v.width,v.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(v),ne,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,ne,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xt(A,v,W){let he=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(v.depthTexture);ae.__renderTarget=v;let be=he?v.depthTexture.image[0]:v.depthTexture.image;if(!ae.__webglTexture||be.width!==v.width||be.height!==v.height)be.width=v.width,be.height=v.height,v.depthTexture.needsUpdate=!0;if(he)Oe(v.depthTexture,0);else ke(v.depthTexture,0);let we=ae.__webglTexture,j=fe(v),ne=he?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Te=v.depthTexture.format===$i?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===Qs)if(ht(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Te,ne,we,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,Te,ne,we,0);else if(v.depthTexture.format===$i)if(ht(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Te,ne,we,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,Te,ne,we,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(A){let v=i.get(A),W=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let he=A.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(he){let ae=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),v.__depthDisposeCallback=ae}v.__boundDepthTexture=he}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)xt(v.__webglFramebuffer[he],A,he);else if(A.texture.mipmaps.length>0)xt(v.__webglFramebuffer[0],A,0);else xt(v.__webglFramebuffer,A,0);else if(W){v.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[he]),v.__webglDepthbuffer[he]===void 0)v.__webglDepthbuffer[he]=e.createRenderbuffer(),$e(v.__webglDepthbuffer[he],A,!1);else{let ae=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=v.__webglDepthbuffer[he];e.bindRenderbuffer(e.RENDERBUFFER,be),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,be)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),$e(v.__webglDepthbuffer,A,!1);else{let ae=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,be),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,be)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pt(A,v,W){let he=i.get(A);if(v!==void 0)Xe(he.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)yt(A)}function N(A){let v=A.texture,W=i.get(A),he=i.get(v);A.addEventListener("dispose",Y),L(A);let ae=A.textures,be=A.isWebGLCubeRenderTarget===!0,we=ae.length>1;if(!we){if(he.__webglTexture===void 0)he.__webglTexture=e.createTexture();he.__version=v.version,a.memory.textures++}if(be){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let ne=0;ne<v.mipmaps.length;ne++)W.__webglFramebuffer[j][ne]=e.createFramebuffer()}else W.__webglFramebuffer[j]=e.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)W.__webglFramebuffer[j]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(we)for(let j=0,ne=ae.length;j<ne;j++){let Te=i.get(ae[j]);if(Te.__webglTexture===void 0)Te.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&ht(A)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ae.length;j++){let ne=ae[j];W.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let Te=r.convert(ne.format,ne.colorSpace),tt=r.convert(ne.type),P=I(ne.internalFormat,Te,tt,ne.normalized,ne.colorSpace,A.isXRRenderTarget===!0),Z=fe(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,P,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,W.__webglColorRenderbuffer[j])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),$e(W.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(be){n.bindTexture(e.TEXTURE_CUBE_MAP,he.__webglTexture),He(e.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)Xe(W.__webglFramebuffer[j][ne],A,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ne);else Xe(W.__webglFramebuffer[j],A,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(E(v))w(e.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(we){for(let j=0,ne=ae.length;j<ne;j++){let Te=ae[j],tt=i.get(Te),P=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)P=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,tt.__webglTexture),He(P,Te),Xe(W.__webglFramebuffer,A,Te,e.COLOR_ATTACHMENT0+j,P,0),E(Te))w(P)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)j=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(j,he.__webglTexture),He(j,v),v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)Xe(W.__webglFramebuffer[ne],A,v,e.COLOR_ATTACHMENT0,j,ne);else Xe(W.__webglFramebuffer,A,v,e.COLOR_ATTACHMENT0,j,0);if(E(v))w(j);else if(v.mipmaps.length>0)e.texParameteri(j,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)yt(A)}function hn(A){let v=A.textures;for(let W=0,he=v.length;W<he;W++){let ae=v[W];if(E(ae)&&ae.mipmapsAutoUpdate===!0){let be=C(A),we=i.get(ae).__webglTexture;n.bindTexture(be,we),w(be),n.unbindTexture()}}}let pt=[];function Bt(A){if(A.samples>0){if(ht(A)===!1){let{textures:v,width:W,height:he}=A,ae=e.COLOR_BUFFER_BIT,be=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,we=i.get(A),j=v.length>1;if(j)for(let Te=0;Te<v.length;Te++)n.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Te=0;Te<v.length;Te++){if(A.resolveDepthBuffer){if(A.depthBuffer)ae|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)ae|=e.STENCIL_BUFFER_BIT}if(j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let tt=i.get(v[Te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,tt,0)}if(e.blitFramebuffer(0,0,W,he,0,0,W,he,ae,e.NEAREST),l===!0){if(pt.length=0,pt.push(e.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)pt.push(be);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let Te=0;Te<v.length;Te++){n.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let tt=i.get(v[Te]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,tt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function fe(A){return Math.min(s.maxSamples,A.samples)}function ht(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function rt(A){let v=a.render.frame;if(u.get(A)!==v)u.set(A,v),A.update()}function dt(A,v){let{colorSpace:W,format:he,type:ae}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return v;if(W!==Ru&&W!==er)if(Rt.getTransfer(W)===$t){if(he!==Ji||ae!==gi)ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else lt("WebGLTextures: Unsupported texture color space:",W);return v}function tn(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=re,this.resetTextureUnits=te,this.getTextureUnits=Ue,this.setTextureUnits=Fe,this.setTexture2D=ke,this.setTexture2DArray=Se,this.setTexture3D=_e,this.setTextureCube=Oe,this.rebindTextures=Pt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=hn,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=ht,this.dispose=Q}function pM(e,t){function n(i,s=er){let r,a=Rt.getTransfer(s);if(i===gi)return e.UNSIGNED_BYTE;if(i===qh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Lp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Dp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ip)return e.BYTE;if(i===Pp)return e.SHORT;if(i===to)return e.UNSIGNED_SHORT;if(i===Xh)return e.INT;if(i===ys)return e.UNSIGNED_INT;if(i===Ci)return e.FLOAT;if(i===Tn)return e.HALF_FLOAT;if(i===Np)return e.ALPHA;if(i===Up)return e.RGB;if(i===Ji)return e.RGBA;if(i===Qs)return e.DEPTH_COMPONENT;if(i===$i)return e.DEPTH_STENCIL;if(i===Fp)return e.RED;if(i===Zh)return e.RED_INTEGER;if(i===js)return e.RG;if(i===Jh)return e.RG_INTEGER;if(i===$h)return e.RGBA_INTEGER;if(i===Vl||i===Xl||i===ql||i===Yl)if(a===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kh||i===Qh||i===jh||i===eu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tu||i===nu||i===iu||i===su||i===ru||i===Zl||i===au)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tu||i===nu)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===iu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===su)return r.COMPRESSED_R11_EAC;if(i===ru)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zl)return r.COMPRESSED_RG11_EAC;if(i===au)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ou||i===lu||i===cu||i===hu||i===uu||i===du||i===fu||i===pu||i===mu||i===gu||i===_u||i===xu||i===vu||i===yu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ou)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===du)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_u)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yu)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mu||i===Su||i===bu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mu)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===Tu||i===Jl||i===Au)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ks)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`;class Hm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ac(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Qt(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wm extends Ki{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,d=null,h=null,_=null,x=typeof XRWebGLBinding<"u",S=new Hm,f={},g=t.getContextAttributes(),R=null,E=null,w=[],C=[],I=new de,m=null,b=null,L=new kn;L.viewport=new jt;let G=new kn;G.viewport=new jt;let B=[L,G],Y=new ld,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let pe=w[re];if(pe===void 0)pe=new ro,w[re]=pe;return pe.getTargetRaySpace()},this.getControllerGrip=function(re){let pe=w[re];if(pe===void 0)pe=new ro,w[re]=pe;return pe.getGripSpace()},this.getHand=function(re){let pe=w[re];if(pe===void 0)pe=new ro,w[re]=pe;return pe.getHandSpace()};function Q(re){let pe=C.indexOf(re.inputSource);if(pe===-1)return;let ke=w[pe];if(ke!==void 0)ke.update(re.inputSource,re.frame,l||r),ke.dispatchEvent({type:re.type,data:re.inputSource})}function se(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",se),i.removeEventListener("inputsourceschange",X);for(let re=0;re<w.length;re++){let pe=C[re];if(pe===null)continue;C[re]=null,w[re].disconnect(pe)}k=null,z=null,S.reset();for(let re in f)delete f[re];if(e.setRenderTarget(R),h=null,d=null,u=null,i=null,E=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(I.width,I.height,!1),b!==null){let re=b.camera;re.fov=b.fov,re.zoom=b.zoom,re.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){if(s=re,n.isPresenting===!0)ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){if(a=re,n.isPresenting===!0)ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&x)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",se),i.addEventListener("inputsourceschange",X),g.xrCompatible!==!0)await t.makeXRCompatible();if(m=e.getPixelRatio(),e.getSize(I),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ke={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,ke),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new _n(h.framebufferWidth,h.framebufferHeight,{format:Ji,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ke=null,Se=null,_e=null;if(g.depth)_e=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=g.stencil?$i:Qs,Se=g.stencil?Ks:ys;let Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Oe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new _n(d.textureWidth,d.textureHeight,{format:Ji,type:gi,depthTexture:new Ms(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function X(re){for(let pe=0;pe<re.removed.length;pe++){let ke=re.removed[pe],Se=C.indexOf(ke);if(Se>=0)C[Se]=null,w[Se].disconnect(ke)}for(let pe=0;pe<re.added.length;pe++){let ke=re.added[pe],Se=C.indexOf(ke);if(Se===-1){for(let Oe=0;Oe<w.length;Oe++)if(Oe>=C.length){C.push(ke),Se=Oe;break}else if(C[Oe]===null){C[Oe]=ke,Se=Oe;break}if(Se===-1)break}let _e=w[Se];if(_e)_e.connect(ke)}}function oe(re,pe){if(pe===null)re.matrixWorld.copy(re.matrix);else re.matrixWorld.multiplyMatrices(pe.matrixWorld,re.matrix);re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let{near:pe,far:ke}=re;if(S.texture!==null){if(S.depthNear>0)pe=S.depthNear;if(S.depthFar>0)ke=S.depthFar}if(Y.near=G.near=L.near=pe,Y.far=G.far=L.far=ke,k!==Y.near||z!==Y.far)i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),k=Y.near,z=Y.far;Y.layers.mask=re.layers.mask|6,L.layers.mask=Y.layers.mask&-5,G.layers.mask=Y.layers.mask&-3;let Se=re.parent,_e=Y.cameras;oe(Y,Se);for(let Oe=0;Oe<_e.length;Oe++)oe(_e[Oe],Se);if(Y.projectionMatrix.copy(L.projectionMatrix),Y.projectionMatrixInverse.copy(L.projectionMatrixInverse),b===null&&re.isPerspectiveCamera)b={camera:re,fov:re.fov,zoom:re.zoom};K(re,Y,Se)};function K(re,pe,ke){if(ke===null)re.matrix.copy(pe.matrixWorld);else re.matrix.copy(ke.matrixWorld),re.matrix.invert(),re.matrix.multiply(pe.matrixWorld);if(re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(pe.projectionMatrix),re.projectionMatrixInverse.copy(pe.projectionMatrixInverse),re.isPerspectiveCamera)re.fov=Ol*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1}this.getCamera=function(){return Y},this.getFoveation=function(){if(d===null&&h===null)return;return o},this.setFoveation=function(re){if(o=re,d!==null)d.fixedFoveation=re;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=re},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(Y)},this.getCameraTexture=function(re){return f[re]};let te=null;function Ue(re,pe){if(c=pe.getViewerPose(l||r),_=pe,c!==null){let ke=c.views;if(h!==null)e.setRenderTargetFramebuffer(E,h.framebuffer),e.setRenderTarget(E);let Se=!1;if(ke.length!==Y.cameras.length)Y.cameras.length=0,Se=!0;for(let st=0;st<ke.length;st++){let F=ke[st],He=null;if(h!==null)He=h.getViewport(F);else{let me=u.getViewSubImage(d,F);if(He=me.viewport,st===0)e.setRenderTargetTextures(E,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(E)}let ee=B[st];if(ee===void 0)ee=new kn,ee.layers.enable(st),ee.viewport=new jt,B[st]=ee;if(ee.matrix.fromArray(F.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(F.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(He.x,He.y,He.width,He.height),st===0)Y.matrix.copy(ee.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale);if(Se===!0)Y.cameras.push(ee)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let st=u.getDepthInformation(ke[0]);if(st&&st.isValid&&st.texture)S.init(st,i.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let st=0;st<ke.length;st++){let F=ke[st].camera;if(F){let He=f[F];if(!He)He=new ac,f[F]=He;let ee=u.getCameraImage(F);He.sourceTexture=ee}}}}for(let ke=0;ke<w.length;ke++){let Se=C[ke],_e=w[ke];if(Se!==null&&_e!==void 0)_e.update(Se,pe,l||r)}if(te)te(re,pe);if(pe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:pe});_=null}let Fe=new Am;Fe.setAnimationLoop(Ue),this.setAnimationLoop=function(re){te=re},this.dispose=function(){}}}var _M=new Nt,Vm=new _t;Vm.set(-1,0,0,0,1,0,0,0,1);function xM(e,t){function n(f,g){if(f.matrixAutoUpdate===!0)f.updateMatrix();g.value.copy(f.matrix)}function i(f,g){if(g.color.getRGB(f.fogColor.value,Ju(e)),g.isFog)f.fogNear.value=g.near,f.fogFar.value=g.far;else if(g.isFogExp2)f.fogDensity.value=g.density}function s(f,g,R,E,w){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(f,g);else if(g.isMeshLambertMaterial){if(r(f,g),g.envMap)f.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(f,g),d(f,g);else if(g.isMeshPhongMaterial){if(r(f,g),u(f,g),g.envMap)f.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(f,g),h(f,g),g.isMeshPhysicalMaterial)_(f,g,w)}else if(g.isMeshMatcapMaterial)r(f,g),x(f,g);else if(g.isMeshDepthMaterial)r(f,g);else if(g.isMeshDistanceMaterial)r(f,g),S(f,g);else if(g.isMeshNormalMaterial)r(f,g);else if(g.isLineBasicMaterial){if(a(f,g),g.isLineDashedMaterial)o(f,g)}else if(g.isPointsMaterial)l(f,g,R,E);else if(g.isSpriteMaterial)c(f,g);else if(g.isShadowMaterial)f.color.value.copy(g.color),f.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(f,g){if(f.opacity.value=g.opacity,g.color)f.diffuse.value.copy(g.color);if(g.emissive)f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)f.map.value=g.map,n(g.map,f.mapTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.bumpMap){if(f.bumpMap.value=g.bumpMap,n(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Fn)f.bumpScale.value*=-1}if(g.normalMap){if(f.normalMap.value=g.normalMap,n(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Fn)f.normalScale.value.negate()}if(g.displacementMap)f.displacementMap.value=g.displacementMap,n(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias;if(g.emissiveMap)f.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,f.emissiveMapTransform);if(g.specularMap)f.specularMap.value=g.specularMap,n(g.specularMap,f.specularMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest;let R=t.get(g),{envMap:E,envMapRotation:w}=R;if(E){if(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(Vm);f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio}if(g.lightMap)f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,f.lightMapTransform);if(g.aoMap)f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,f.aoMapTransform)}function a(f,g){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map)f.map.value=g.map,n(g.map,f.mapTransform)}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,R,E){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*R,f.scale.value=E*0.5,g.map)f.map.value=g.map,n(g.map,f.uvTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest}function c(f,g){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map)f.map.value=g.map,n(g.map,f.mapTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,0.0001)}function d(f,g){if(g.gradientMap)f.gradientMap.value=g.gradientMap}function h(f,g){if(f.metalness.value=g.metalness,g.metalnessMap)f.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=g.roughness,g.roughnessMap)f.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,f.roughnessMapTransform);if(g.envMap)f.envMapIntensity.value=g.envMapIntensity}function _(f,g,R){if(f.ior.value=g.ior,g.diffuseRoughness>0){if(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(g.sheen>0){if(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)f.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,f.sheenColorMapTransform);if(g.sheenRoughnessMap)f.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)f.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,f.clearcoatMapTransform);if(g.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(f.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn)f.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)f.dispersion.value=g.dispersion;if(g.retroreflectivity>0)f.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)f.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,f.iridescenceMapTransform);if(g.iridescenceThicknessMap)f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(g.transmission>0){if(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=R.texture,f.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap)f.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=g.thickness,g.thicknessMap)f.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)f.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap)f.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,f.specularColorMapTransform);if(g.specularIntensityMap)f.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,f.specularIntensityMapTransform)}function x(f,g){if(g.matcap)f.matcap.value=g.matcap}function S(f,g){let R=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(R.matrixWorld),f.nearDistance.value=R.shadow.camera.near,f.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vM(e,t,n,i){let s={},r={};function a(R,E){let w=E.program;i.uniformBlockBinding(R,w,s[R.id])}function o(R,E){let w=s[R.id];if(w===void 0)x(R),w=l(R),s[R.id]=w,R.addEventListener("dispose",f);let C=E.program;i.updateUBOMapping(R,C);let I=t.render.frame;if(r[R.id]!==I)c(R),r[R.id]=I}function l(R){let E=e.createBuffer(),{__size:w,usage:C}=R;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,w,C),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(R){let E=s[R.id],{uniforms:w,__cache:C}=R;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let I=0,m=w.length;I<m;I++){let b=w[I];if(Array.isArray(b))for(let L=0,G=b.length;L<G;L++)u(b[L],I,L,C);else u(b,I,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(R,E,w,C){if(h(R,E,w,C)===!0){let{__offset:I,value:m}=R;if(Array.isArray(m)){let b=0;for(let L=0;L<m.length;L++){let G=m[L],B=S(G,!0);d(G,R.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,R.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,I,R.__data)}}function d(R,E,w){if(typeof R==="number"||typeof R==="boolean")E[w]=R;else if(R.isMatrix3)E[w]=R.elements[0],E[w+1]=R.elements[1],E[w+2]=R.elements[2],E[w+3]=0,E[w+4]=R.elements[3],E[w+5]=R.elements[4],E[w+6]=R.elements[5],E[w+7]=0,E[w+8]=R.elements[6],E[w+9]=R.elements[7],E[w+10]=R.elements[8],E[w+11]=0;else if(ArrayBuffer.isView(R))E.set(R.subarray(0,E.length-w),w);else R.toArray(E,w)}function h(R,E,w,C){let I=R.value,m=E+"_"+w;if(Array.isArray(I)){if(C[m]===void 0)C[m]=[];let b=C[m],L=!1;for(let G=0;G<I.length;G++)if(_(I[G],b,G)===!0)L=!0;return L}return _(I,C,m)}function _(R,E,w){if(E[w]===void 0){if(typeof R==="number"||typeof R==="boolean")E[w]=R;else if(ArrayBuffer.isView(R))E[w]=R.slice();else E[w]=R.clone();return!0}else{let C=E[w];if(typeof R==="number"||typeof R==="boolean"){if(C!==R)return E[w]=R,!0}else if(ArrayBuffer.isView(R))return!0;else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function x(R){let E=R.uniforms,w=0,C=16;for(let m=0,b=E.length;m<b;m++){let L=Array.isArray(E[m])?E[m]:[E[m]];for(let G=0,B=L.length;G<B;G++){let Y=L[G],k=Array.isArray(Y.value)?Y.value:[Y.value],z=Array.isArray(E[m])||Array.isArray(Y.value),Q=w;for(let X=0,oe=k.length;X<oe;X++){let K=k[X],te=S(K,z),Ue=w%C,Fe=Ue%te.boundary,re=Ue+Fe;if(w+=Fe,re!==0&&C-re<te.storage)w+=C-re;if(X===0)Q=w;w+=te.storage}let se=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new se((w-Q)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Q}}let I=w%C;if(I>0)w+=C-I;return R.__size=w,R.__cache={},this}function S(R,E){let w={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")w.boundary=4,w.storage=4;else if(R.isVector2)w.boundary=8,w.storage=8;else if(R.isVector3||R.isColor)w.boundary=16,w.storage=12;else if(R.isVector4)w.boundary=16,w.storage=16;else if(R.isMatrix3)w.boundary=16,w.storage=48;else if(R.isMatrix4)w.boundary=16,w.storage=64;else if(R.isTexture)ct("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(R))w.boundary=16,w.storage=R.byteLength;else ct("WebGLRenderer: Unsupported uniform value type.",R);if(E===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function f(R){let E=R.target;E.removeEventListener("dispose",f),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let R in s)e.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:o,dispose:g}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function MM(){if(Ii===null)Ii=new ec(yM,16,16,js,Tn),Ii.name="DFG_LUT",Ii.minFilter=Xn,Ii.magFilter=Xn,Ii.wrapS=Hl,Ii.wrapT=Hl,Ii.generateMipmaps=!1,Ii.needsUpdate=!0;return Ii}class gd{constructor(e={}){let{canvas:t=Wp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=gi}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let x=h,S=new Set([$h,Jh,Zh]),f=new Set([gi,ys,to,Ks,qh,Yh]),g=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,C=null,I=[],m=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,G=!1,B=null,Y=null,k=null,z=null;this._outputColorSpace=no;let Q=0,se=0,X=null,oe=-1,K=null,te=new jt,Ue=new jt,Fe=null,re=new et(0),pe=0,{width:ke,height:Se}=t,_e=1,Oe=null,it=null,st=new jt(0,0,ke,Se),F=new jt(0,0,ke,Se),He=!1,ee=new Ys,me=new nc,ve=!1,Be=!1,Ie=new Nt,Xe=new U,$e=new jt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Pt(){return X===null?_e:1}let N=n;function hn(M,O){return t.getContext(M,O)}let pt,Bt,fe,ht,rt,dt,tn,A,v,W,he,ae,be,we,j,ne,Te,tt,P,Z,le,ue,xe;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Yf}`);if(t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",We,!1),N===null){if(N=hn("webgl2",M),N===null)if(hn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(M){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),lt("WebGLRenderer: "+M.message),M}function Le(){if(pt=new Lv(N),pt.init(),le=new pM(N,pt),Bt=new Mv(N,pt,e,le),fe=new dM(N,pt),Bt.reversedDepthBuffer&&d)fe.buffers.depth.setReversed(!0);Y=N.createFramebuffer(),k=N.createFramebuffer(),z=N.createFramebuffer(),ht=new Uv(N),rt=new Qy,dt=new fM(N,pt,fe,rt,Bt,le,ht),tn=new Pv(L),A=new N0(N),ue=new vv(N,A),v=new Dv(N,A,ht,ue),W=new Ov(N,v,A,ue,ht),tt=new Fv(N,Bt,dt),j=new Sv(rt),he=new Ky(L,tn,pt,Bt,ue,j),ae=new xM(L,rt),be=new eM,we=new aM(pt),Te=new xv(L,tn,fe,W,_,o),ne=new uM(L,W,Bt),xe=new vM(N,ht,Bt,fe),P=new yv(N,pt,ht),Z=new Nv(N,pt,ht),ht.programs=he.programs,L.capabilities=Bt,L.extensions=pt,L.properties=rt,L.renderLists=be,L.shadowMap=ne,L.state=fe,L.info=ht}if(x!==gi)b=new zv(x,t.width,t.height,a,i,s);let Ge=new Wm(L,N);this.xr=Ge,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=pt.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=pt.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(M){if(M===void 0||M===_e)return;_e=M,this.setSize(ke,Se,!1)},this.getSize=function(M){return M.set(ke,Se)},this.setSize=function(M,O,J=!0){if(Ge.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ke=M,Se=O,t.width=Math.floor(M*_e),t.height=Math.floor(O*_e),J===!0)t.style.width=M+"px",t.style.height=O+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(ke*_e,Se*_e).floor()},this.setDrawingBufferSize=function(M,O,J){if(ke=M,Se=O,_e=J,t.width=Math.floor(M*J),t.height=Math.floor(O*J),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,M,O)},this.setEffects=function(M){if(x===gi){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(te)},this.getViewport=function(M){return M.copy(st)},this.setViewport=function(M,O,J,V){if(M.isVector4)st.set(M.x,M.y,M.z,M.w);else st.set(M,O,J,V);fe.viewport(te.copy(st).multiplyScalar(Pt()).round())},this.getScissor=function(M){return M.copy(F)},this.setScissor=function(M,O,J,V){if(M.isVector4)F.set(M.x,M.y,M.z,M.w);else F.set(M,O,J,V);fe.scissor(Ue.copy(F).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(M){fe.setScissorTest(He=M)},this.setOpaqueSort=function(M){Oe=M},this.setTransparentSort=function(M){it=M},this.getClearColor=function(M){return M.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,J=!0){let V=0;if(M){let q=!1;if(X!==null){let Ce=X.texture.format;q=S.has(Ce)}if(q){let Ce=X.texture.type,qe=f.has(Ce),Re=Te.getClearColor(),Me=Te.getClearAlpha(),{r:nt,g:ut,b:Et}=Re;if(qe)g[0]=nt,g[1]=ut,g[2]=Et,g[3]=Me,N.clearBufferuiv(N.COLOR,0,g);else R[0]=nt,R[1]=ut,R[2]=Et,R[3]=Me,N.clearBufferiv(N.COLOR,0,R)}else V|=N.COLOR_BUFFER_BIT}if(O)V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(V!==0)N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),b!==null)b.dispose();Te.dispose(),be.dispose(),we.dispose(),dt.dispose(),rt.dispose(),tn.dispose(),W.dispose(),v.dispose(),ue.dispose(),xe.dispose(),he.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",wo),Ge.removeEventListener("sessionend",cr),_i.stop()};function Ae(M){M.preventDefault(),Uu("WebGLRenderer: Context Lost."),G=!0}function vt(){Uu("WebGLRenderer: Context Restored."),G=!1;let M=ht.autoReset,O=ne.enabled,J=ne.autoUpdate,V=ne.needsUpdate,q=ne.type;Le(),ht.autoReset=M,ne.enabled=O,ne.autoUpdate=J,ne.needsUpdate=V,ne.type=q}function We(M){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function De(M){let O=M.target;O.removeEventListener("dispose",De),Mt(O)}function Mt(M){zt(M),rt.remove(M)}function zt(M){let O=rt.get(M).programs;if(O!==void 0){if(O.forEach(function(J){he.releaseProgram(J)}),M.isShaderMaterial||M.isNodeMaterial)he.releaseShaderCache(M)}}this.renderBufferDirect=function(M,O,J,V,q,Ce){if(O===null)O=xt;let qe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Re=ha(M,O,J,V,q);fe.setMaterial(V,qe);let Me=J.index,nt=1;if(V.wireframe===!0){if(Me=v.getWireframeAttribute(J),Me===void 0)return;nt=2}let ut=J.drawRange,Et=J.attributes.position,Je=ut.start*nt,St=(ut.start+ut.count)*nt;if(Ce!==null)Je=Math.max(Je,Ce.start*nt),St=Math.min(St,(Ce.start+Ce.count)*nt);if(Me!==null)Je=Math.max(Je,0),St=Math.min(St,Me.count);else if(Et!==void 0&&Et!==null)Je=Math.max(Je,0),St=Math.min(St,Et.count);let sn=St-Je;if(sn<0||sn===1/0)return;ue.setup(q,V,Re,J,Me);let Kt,Zt=P;if(Me!==null)Kt=A.get(Me),Zt=Z,Zt.setIndex(Kt);if(q.isMesh)if(V.wireframe===!0)fe.setLineWidth(V.wireframeLinewidth*Pt()),Zt.setMode(N.LINES);else Zt.setMode(N.TRIANGLES);else if(q.isLine){let mn=V.linewidth;if(mn===void 0)mn=1;if(fe.setLineWidth(mn*Pt()),q.isLineSegments)Zt.setMode(N.LINES);else if(q.isLineLoop)Zt.setMode(N.LINE_LOOP);else Zt.setMode(N.LINE_STRIP)}else if(q.isPoints)Zt.setMode(N.POINTS);else if(q.isSprite)Zt.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(!pt.get("WEBGL_multi_draw")){let{_multiDrawStarts:mn,_multiDrawCounts:Ye,_multiDrawCount:En}=q,kt=Me?A.get(Me).bytesPerElement:1,ai=rt.get(V).currentProgram.getUniforms();for(let un=0;un<En;un++)ai.setValue(N,"_gl_DrawID",un),Zt.render(mn[un]/kt,Ye[un])}else Zt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Zt.renderInstances(Je,sn,q.count);else if(J.isInstancedBufferGeometry){let mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ye=Math.min(J.instanceCount,mn);Zt.renderInstances(Je,sn,Ye)}else Zt.render(Je,sn)};function An(M,O,J,V){if(B!==null&&M.isNodeMaterial)B.setObject(V,M);if(ve===!0)j.setState(M,J,!1);if(M.transparent===!0&&M.side===Vn&&M.forceSinglePass===!1)M.side=Fn,M.needsUpdate=!0,Li(M,O,V),M.side=qr,M.needsUpdate=!0,Li(M,O,V),M.side=Vn;else Li(M,O,V)}this.compile=function(M,O,J=null){if(J===null)J=M;if(B!==null)B.renderStart(M,O,J);if(C=we.get(J),C.init(O),m.push(C),J.traverseVisible(function(q){if(q.isLight&&q.layers.test(O.layers)){if(C.pushLight(q),q.castShadow)C.pushShadow(q)}}),M!==J)M.traverseVisible(function(q){if(q.isLight&&q.layers.test(O.layers)){if(C.pushLight(q),q.castShadow)C.pushShadow(q)}});if(C.setupLights(),B!==null)B.updateLights(C.state.lightsArray);if(Be=this.localClippingEnabled,ve=j.init(this.clippingPlanes,Be),ve===!0)j.setGlobalState(this.clippingPlanes,O);if(B!==null)ne.render(C.state.shadowsArray,J,O);let V=new Set;if(M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ce=q.material;if(Ce)if(Array.isArray(Ce))for(let qe=0;qe<Ce.length;qe++){let Re=Ce[qe];An(Re,J,O,q),V.add(Re)}else An(Ce,J,O,q),V.add(Ce)}),C=m.pop(),B!==null)B.renderEnd();return V},this.compileAsync=function(M,O,J=null){let V=this.compile(M,O,J);return new Promise((q)=>{function Ce(){if(V.forEach(function(qe){let Me=rt.get(qe).currentProgram;if(Me===void 0||Me.isReady())V.delete(qe)}),V.size===0){q(M);return}setTimeout(Ce,10)}if(pt.get("KHR_parallel_shader_compile")!==null)Ce();else setTimeout(Ce,10)})};let lr=null;function Ec(M){if(lr)lr(M)}function wo(){_i.stop()}function cr(){_i.start()}let _i=new Am;if(_i.setAnimationLoop(Ec),typeof self<"u")_i.setContext(self);this.setAnimationLoop=function(M){lr=M,Ge.setAnimationLoop(M),M===null?_i.stop():_i.start()},Ge.addEventListener("sessionstart",wo),Ge.addEventListener("sessionend",cr),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(B!==null)B.renderStart(M,O);let J=Ge.enabled===!0&&Ge.isPresenting===!0,V=b!==null&&(X===null||J)&&b.begin(L,X);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Ge.enabled===!0&&Ge.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Ge.cameraAutoUpdate===!0)Ge.updateCamera(O);O=Ge.getCamera()}if(M.isScene===!0)M.onBeforeRender(L,M,O,X);if(C=we.get(M,m.length),C.init(O),C.state.textureUnits=dt.getTextureUnits(),m.push(C),Ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)me.setFromArrayCamera(O);else ee.setFromProjectionMatrix(Ie,Nu,O.reversedDepth);if(Be=this.localClippingEnabled,ve=j.init(this.clippingPlanes,Be),w=be.get(M,I.length),w.init(),I.push(w),this.info.render.frame++,Ge.enabled===!0&&Ge.isPresenting===!0){let qe=L.xr.getDepthSensingMesh();if(qe!==null)oa(qe,O,-1/0,L.sortObjects)}if(oa(M,O,0,L.sortObjects),w.finish(),B!==null)B.updateLights(C.state.lightsArray);if(L.sortObjects===!0)w.sort(Oe,it);if(yt=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,yt)Te.addToRenderList(w,M);if(this.info.autoReset===!0)this.info.reset();if(ve===!0)j.beginShadows();let q=C.state.shadowsArray;if(ne.render(q,M,O),ve===!0)j.endShadows();if((V&&b.hasRenderPass())===!1){let qe=w.opaque,Re=w.transmissive;if(C.setupLights(),O.isArrayCamera){let Me=O.cameras;if(Re.length>0)for(let nt=0,ut=Me.length;nt<ut;nt++){let Et=Me[nt];hr(qe,Re,M,Et)}if(yt)Te.render(M);for(let nt=0,ut=Me.length;nt<ut;nt++){let Et=Me[nt];To(w,M,Et,Et.viewport)}}else{if(Re.length>0)hr(qe,Re,M,O);if(yt)Te.render(M);To(w,M,O)}}if(X!==null&&se===0)dt.updateMultisampleRenderTarget(X),dt.updateRenderTargetMipmap(X);if(V)b.end(L);if(M.isScene===!0)M.onAfterRender(L,M,O);if(ue.resetDefaultState(),oe=-1,K=null,m.pop(),m.length>0){if(C=m[m.length-1],dt.setTextureUnits(C.state.textureUnits),ve===!0)j.setGlobalState(L.clippingPlanes,C.state.camera)}else C=null;if(I.pop(),I.length>0)w=I[I.length-1];else w=null;if(B!==null)B.renderEnd()};function oa(M,O,J,V){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(O)}else if(M.isLight){if(C.pushLight(M),M.castShadow)C.pushShadow(M)}else if(M.isSprite){let qe=O.isArrayCamera?me:ee;if(!M.frustumCulled||M.intersectsFrustum(qe)){if(V)$e.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ie);let Re=W.update(M),Me=M.material;if(Me.visible)w.push(M,Re,Me,J,$e.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let qe=O.isArrayCamera?me:ee;if(!M.frustumCulled||M.intersectsFrustum(qe)){let Re=W.update(M),Me=M.material;if(V){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();$e.copy(M.boundingSphere.center)}else{if(Re.boundingSphere===null)Re.computeBoundingSphere();$e.copy(Re.boundingSphere.center)}$e.applyMatrix4(M.matrixWorld).applyMatrix4(Ie)}if(Array.isArray(Me)){let nt=Re.groups;for(let ut=0,Et=nt.length;ut<Et;ut++){let Je=nt[ut],St=Me[Je.materialIndex];if(St&&St.visible)w.push(M,Re,St,J,$e.z,Je,O)}}else if(Me.visible)w.push(M,Re,Me,J,$e.z,null,O)}}}let Ce=M.children;for(let qe=0,Re=Ce.length;qe<Re;qe++)oa(Ce[qe],O,J,V)}function To(M,O,J,V){let{opaque:q,transmissive:Ce,transparent:qe}=M;if(C.setupLightsView(J),ve===!0)j.setGlobalState(L.clippingPlanes,J);if(V)fe.viewport(te.copy(V));if(q.length>0)ur(q,O,J);if(Ce.length>0)ur(Ce,O,J);if(qe.length>0)ur(qe,O,J);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function hr(M,O,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[V.id]===void 0){let Je=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[V.id]=new _n(1,1,{generateMipmaps:!0,type:Je?Tn:gi,minFilter:Zr,samples:Math.max(4,Bt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Ce=C.state.transmissionRenderTarget[V.id],qe=V.viewport||te;Ce.setSize(qe.z*L.transmissionResolutionScale,qe.w*L.transmissionResolutionScale);let Re=L.getRenderTarget(),Me=L.getActiveCubeFace(),nt=L.getActiveMipmapLevel();if(L.setRenderTarget(Ce),L.getClearColor(re),pe=L.getClearAlpha(),pe<1)L.setClearColor(16777215,0.5);if(L.clear(),yt)Te.render(J);let ut=L.toneMapping;L.toneMapping=Ri;let Et=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(C.setupLightsView(V),ve===!0)j.setGlobalState(L.clippingPlanes,V);if(ur(M,J,V),dt.updateMultisampleRenderTarget(Ce),dt.updateRenderTargetMipmap(Ce),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let St=0,sn=O.length;St<sn;St++){let Kt=O[St],{object:Zt,geometry:mn,material:Ye,group:En}=Kt;if(Ye.side===Vn&&Zt.layers.test(V.layers)){let kt=Ye.side;Ye.side=Fn,Ye.needsUpdate=!0,Ao(Zt,J,V,mn,Ye,En),Ye.side=kt,Ye.needsUpdate=!0,Je=!0}}if(Je===!0)dt.updateMultisampleRenderTarget(Ce),dt.updateRenderTargetMipmap(Ce)}if(L.setRenderTarget(Re,Me,nt),L.setClearColor(re,pe),Et!==void 0)V.viewport=Et;L.toneMapping=ut}function ur(M,O,J){let V=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Ce=M.length;q<Ce;q++){let qe=M[q],{object:Re,geometry:Me,group:nt}=qe,ut=qe.material;if(ut.allowOverride===!0&&V!==null)ut=V;if(Re.layers.test(J.layers))Ao(Re,O,J,Me,ut,nt)}}function Ao(M,O,J,V,q,Ce){if(B!==null&&q.isNodeMaterial)B.setObject(M,q);if(M.onBeforeRender(L,O,J,V,q,Ce),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(L,O,J,V,M,Ce),q.transparent===!0&&q.side===Vn&&q.forceSinglePass===!1)q.side=Fn,q.needsUpdate=!0,L.renderBufferDirect(J,O,V,q,M,Ce),q.side=qr,q.needsUpdate=!0,L.renderBufferDirect(J,O,V,q,M,Ce),q.side=Vn;else L.renderBufferDirect(J,O,V,q,M,Ce);M.onAfterRender(L,O,J,V,q,Ce)}function Eo(M){let O=0;for(let J of M)if(J.texture!==null)O++;return O}function Li(M,O,J){if(O.isScene!==!0)O=xt;let V=rt.get(M),q=C.state.lights,Ce=C.state.shadowsArray,qe=q.state.version,Re=he.getParameters(M,q.state,Ce,O,J,C.state.lightProbeGridArray),Me=he.getProgramCacheKey(Re),nt=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let ut=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(V.envMap=tn.get(M.envMap||V.environment,ut),V.envMapRotation=V.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,nt===void 0)M.addEventListener("dispose",De),nt=new Map,V.programs=nt,V.programVariants=new Map;let Et=nt.get(Me);if(Et!==void 0){if(V.currentProgram===Et&&V.lightsStateVersion===qe)return ca(M,Re),Et}else{if(Re.uniforms=he.getUniforms(M),B!==null&&M.isNodeMaterial)B.build(M,J,Re);M.onBeforeCompile(Re,L),Et=he.acquireProgram(Re,Me),nt.set(Me,Et),V.uniforms=Re.uniforms}let Je=V.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)Je.clippingPlanes=j.uniform;if(ca(M,Re),V.needsLights=Ro(M),V.lightsStateVersion=qe,V.needsLights)Je.ambientLightColor.value=q.state.ambient,Je.sunLights.value=q.state.sun,Je.sunLightShadows.value=q.state.sunShadow,Je.directionalLights.value=q.state.directional,Je.directionalLightShadows.value=q.state.directionalShadow,Je.spotLights.value=q.state.spot,Je.spotLightShadows.value=q.state.spotShadow,Je.rectAreaLights.value=q.state.rectArea,Je.ltc_1.value=q.state.rectAreaLTC1,Je.ltc_2.value=q.state.rectAreaLTC2,Je.pointLights.value=q.state.point,Je.pointLightShadows.value=q.state.pointShadow,Je.hemisphereLights.value=q.state.hemi,Je.sunShadowMatrix.value=q.state.sunShadowMatrix,Je.sunShadowCascade.value=q.state.sunShadowCascade,Je.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Je.spotLightMatrix.value=q.state.spotLightMatrix,Je.spotLightMap.value=q.state.spotLightMap,Je.pointShadowMatrix.value=q.state.pointShadowMatrix;return V.numLightProbeGrids=Eo(C.state.lightProbeGridArray),V.currentProgram=Et,V.uniformsList=null,Et}function dr(M,O,J,V,q){let Ce=rt.get(M),qe=Ce.currentProgram.id+","+V+","+q,Re=Ce.programVariants.get(qe);if(Re===void 0)Re=Li(M,O,J),Ce.programVariants.set(qe,Re);else Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=V,Ce.toneMapping=q;return Re}function la(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=vo.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function ca(M,O){let J=rt.get(M);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function ha(M,O,J,V,q){if(O.isScene!==!0)O=xt;dt.resetTextureUnits();let Ce=O.fog,qe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Re=X===null?L.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Rt.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,nt=tn.get(V.envMap||qe,Me),ut=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Et=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Je=!!J.morphAttributes.position,St=!!J.morphAttributes.normal,sn=!!J.morphAttributes.color,Kt=Ri;if(V.toneMapped){if(X===null||X.isXRRenderTarget===!0)Kt=L.toneMapping}let Zt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mn=Zt!==void 0?Zt.length:0,Ye=rt.get(V),En=C.state.lights;if(ve===!0){if(Be===!0||M!==K){let Ct=M===K&&V.id===oe;j.setState(V,M,Ct)}}let kt=!1,ai=!1;if(V.version===Ye.__version){if(Ye.needsLights&&Ye.lightsStateVersion!==En.state.version)kt=!0;else if(q.isBatchedMesh&&Ye.batching===!1)kt=!0;else if(!q.isBatchedMesh&&Ye.batching===!0)kt=!0;else if(q.isBatchedMesh&&Ye.batchingColor===!0&&q._colorsTexture===null)kt=!0;else if(q.isBatchedMesh&&Ye.batchingColor===!1&&q._colorsTexture!==null)kt=!0;else if(q.isInstancedMesh&&Ye.instancing===!1)kt=!0;else if(!q.isInstancedMesh&&Ye.instancing===!0)kt=!0;else if(q.isSkinnedMesh&&Ye.skinning===!1)kt=!0;else if(!q.isSkinnedMesh&&Ye.skinning===!0)kt=!0;else if(q.isInstancedMesh&&Ye.instancingColor===!0&&q.instanceColor===null)kt=!0;else if(q.isInstancedMesh&&Ye.instancingColor===!1&&q.instanceColor!==null)kt=!0;else if(q.isInstancedMesh&&Ye.instancingMorph===!0&&q.morphTexture===null)kt=!0;else if(q.isInstancedMesh&&Ye.instancingMorph===!1&&q.morphTexture!==null)kt=!0;else if(Ye.envMap!==nt)kt=!0;else if(V.fog===!0&&Ye.fog!==Ce)kt=!0;else if(Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==j.numPlanes||Ye.numIntersection!==j.numIntersection))kt=!0;else if(Ye.vertexAlphas!==ut)kt=!0;else if(Ye.vertexTangents!==Et)kt=!0;else if(Ye.morphTargets!==Je)kt=!0;else if(Ye.morphNormals!==St)kt=!0;else if(Ye.morphColors!==sn)kt=!0;else if(Ye.morphTargetsCount!==mn)kt=!0;else if(Ye.numLightProbeGrids!==Eo(C.state.lightProbeGridArray))kt=!0;else if(Ye.outputColorSpace!==Re||Ye.toneMapping!==Kt)ai=!0}else kt=!0,Ye.__version=V.version;let un=Ye.currentProgram;if(kt===!0||ai===!0){if(un=ai===!0?dr(V,O,q,Re,Kt):Li(V,O,q),B&&V.isNodeMaterial)B.onUpdateProgram(V,un,Ye)}let oi=!1,li=!1,Gn=!1,Lt=un.getUniforms(),ln=Ye.uniforms;if(fe.useProgram(un.program))oi=!0,li=!0,Gn=!0;if(V.id!==oe)oe=V.id,li=!0;if(oi||K!==M){if(fe.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();Lt.setValue(N,"projectionMatrix",M.projectionMatrix),Lt.setValue(N,"viewMatrix",M.matrixWorldInverse);let fn=Lt.map.cameraPosition;if(fn!==void 0)fn.setValue(N,Xe.setFromMatrixPosition(M.matrixWorld));if(Bt.logarithmicDepthBuffer)Lt.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)Lt.setValue(N,"isOrthographic",M.isOrthographicCamera===!0);if(K!==M)K=M,li=!0,Gn=!0}if(Ye.needsLights){if(En.state.sunShadowMap.length>0)Lt.setValue(N,"sunShadowMap",En.state.sunShadowMap,dt);if(En.state.directionalShadowMap.length>0)Lt.setValue(N,"directionalShadowMap",En.state.directionalShadowMap,dt);if(En.state.spotShadowMap.length>0)Lt.setValue(N,"spotShadowMap",En.state.spotShadowMap,dt);if(En.state.pointShadowMap.length>0)Lt.setValue(N,"pointShadowMap",En.state.pointShadowMap,dt)}if(q.isSkinnedMesh){Lt.setOptional(N,q,"bindMatrix"),Lt.setOptional(N,q,"bindMatrixInverse");let Ct=q.skeleton;if(Ct){if(Ct.boneTexture===null)Ct.computeBoneTexture();Lt.setValue(N,"boneTexture",Ct.boneTexture,dt)}}if(q.isBatchedMesh){if(Lt.setOptional(N,q,"batchingTexture"),Lt.setValue(N,"batchingTexture",q._matricesTexture,dt),Lt.setOptional(N,q,"batchingIdTexture"),Lt.setValue(N,"batchingIdTexture",q._indirectTexture,dt),Lt.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null)Lt.setValue(N,"batchingColorTexture",q._colorsTexture,dt)}let Hn=J.morphAttributes;if(Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)tt.update(q,J,un);if(li||Ye.receiveShadow!==q.receiveShadow)Ye.receiveShadow=q.receiveShadow,Lt.setValue(N,"receiveShadow",q.receiveShadow);if((V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null)ln.envMapIntensity.value=O.environmentIntensity;if(ln.dfgLUT!==void 0)ln.dfgLUT.value=MM();if(li){if(Lt.setValue(N,"toneMappingExposure",L.toneMappingExposure),Ye.needsLights)Rc(ln,Gn);if(Ce&&V.fog===!0)ae.refreshFogUniforms(ln,Ce);if(ae.refreshMaterialUniforms(ln,V,_e,Se,C.state.transmissionRenderTarget[M.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Ct=E,fn=0;for(let ot of C.state.lightProbeGridArray){if(ot.texture===null)continue;Ct.textures[fn]=ot.texture,Ct.min[fn]=ot.boundingBox.min,Ct.max[fn]=ot.boundingBox.max,Ct.resolution[fn]=ot.resolution,Ct.intensity[fn]=ot.intensity,fn++}for(let ot in Ct)Ct[ot].length=fn;ln.probesSH.value=Ct.textures,ln.probesMin.value=Ct.min,ln.probesMax.value=Ct.max,ln.probesResolution.value=Ct.resolution,ln.probesIntensity.value=Ct.intensity}vo.upload(N,la(Ye),ln,dt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)vo.upload(N,la(Ye),ln,dt),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)Lt.setValue(N,"center",q.center);if(Lt.setValue(N,"modelViewMatrix",q.modelViewMatrix),Lt.setValue(N,"normalMatrix",q.normalMatrix),Lt.setValue(N,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Ct=V.uniformsGroups;for(let fn=0,ot=Ct.length;fn<ot;fn++){let Io=Ct[fn];xe.update(Io,un),xe.bind(Io,un)}}return un}function Rc(M,O){M.ambientLightColor.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function Ro(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(M,O,J){let V=rt.get(M);if(V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1)V.__useRenderToTexture=!1;rt.get(M.texture).__webglTexture=O,rt.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let J=rt.get(M);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,J=0){X=M,Q=O,se=J;let V=null,q=!1,Ce=!1;if(M){let Re=rt.get(M);if(Re.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,Re.__webglFramebuffer),te.copy(M.viewport),Ue.copy(M.scissor),Fe=M.scissorTest,fe.viewport(te),fe.scissor(Ue),fe.setScissorTest(Fe),oe=-1;return}else if(Re.__webglFramebuffer===void 0)dt.setupRenderTarget(M);else if(Re.__hasExternalTextures)dt.rebindTextures(M,rt.get(M.texture).__webglTexture,rt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ut=M.depthTexture;if(Re.__boundDepthTexture!==ut){if(ut!==null&&rt.has(ut)&&(M.width!==ut.image.width||M.height!==ut.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(M)}}let Me=M.texture;if(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)Ce=!0;let nt=rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(nt[O]))V=nt[O][J];else V=nt[O];q=!0}else if(M.samples>0&&dt.useMultisampledRTT(M)===!1)V=rt.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(nt))V=nt[J];else V=nt;te.copy(M.viewport),Ue.copy(M.scissor),Fe=M.scissorTest}else te.copy(st).multiplyScalar(_e).round(),Ue.copy(F).multiplyScalar(_e).round(),Fe=He;if(J!==0)V=Y;if(fe.bindFramebuffer(N.FRAMEBUFFER,V))fe.drawBuffers(M,V);if(fe.viewport(te),fe.scissor(Ue),fe.setScissorTest(Fe),q){let Re=rt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,J)}else if(Ce){let Re=O;for(let Me=0;Me<M.textures.length;Me++){let nt=rt.get(M.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,nt.__webglTexture,J,Re)}}else if(M!==null&&J!==0){let Re=rt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Re.__webglTexture,J)}oe=-1};function Co(M){let O=rt.get(M);if(O.__readFormat!==M.format||O.__readType!==M.type)O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=Bt.textureFormatReadable(M.format),O.__typeReadable=Bt.textureTypeReadable(M.type);return O}if(this.readRenderTargetPixels=function(M,O,J,V,q,Ce,qe,Re=0){if(!(M&&M.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&qe!==void 0)Me=Me[qe];if(Array.isArray(Me))Me=Me[0];if(Me){let nt=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Me);try{let ut=M.textures[Re],{format:Et,type:Je}=ut;if(M.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+Re);let St=Co(ut);if(St.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=M.width-V&&(J>=0&&J<=M.height-q))N.readPixels(O,J,V,q,le.convert(Et),le.convert(Je),Ce)}finally{fe.bindFramebuffer(N.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(M,O,J,V,q,Ce,qe,Re=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&qe!==void 0)Me=Me[qe];if(Array.isArray(Me))Me=Me[0];if(Me)if(O>=0&&O<=M.width-V&&(J>=0&&J<=M.height-q)){let nt=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Me);let ut=M.textures[Re],{format:Et,type:Je}=ut;if(M.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+Re);let St=Co(ut);if(St.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,sn),N.bufferData(N.PIXEL_PACK_BUFFER,Ce.byteLength,N.STREAM_READ),N.readPixels(O,J,V,q,le.convert(Et),le.convert(Je),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(N.READ_FRAMEBUFFER,nt);let Kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xp(N,Kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,sn),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ce),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(sn),N.deleteSync(Kt),Ce}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,J=0){let V=Math.pow(2,-J),q=Math.floor(M.image.width*V),Ce=Math.floor(M.image.height*V),qe=O!==null?O.x:0,Re=O!==null?O.y:0;dt.setTexture2D(M,0),fe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,qe,Re,q,Ce),fe.unbindTexture()},this.copyTextureToTexture=function(M,O,J=null,V=null,q=0,Ce=0){let qe,Re,Me,nt,ut,Et,Je,St,sn,Kt=M.isCompressedTexture?M.mipmaps[Ce]:M.image;if(J!==null)qe=J.max.x-J.min.x,Re=J.max.y-J.min.y,Me=J.isBox3?J.max.z-J.min.z:1,nt=J.min.x,ut=J.min.y,Et=J.isBox3?J.min.z:0;else{let Lt=Math.pow(2,-q);if(qe=Math.floor(M.width*Lt),Re=Math.floor(M.height*Lt),M.isDataArrayTexture)Me=Kt.depth;else if(M.isData3DTexture)Me=Math.floor(Kt.depth*Lt);else Me=1;nt=0,ut=0,Et=0}if(V!==null)Je=V.x,St=V.y,sn=V.z;else Je=0,St=0,sn=0;let Zt=le.convert(O.format),mn=le.convert(O.type),Ye;if(O.isData3DTexture)dt.setTexture3D(O,0),Ye=N.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)dt.setTexture2DArray(O,0),Ye=N.TEXTURE_2D_ARRAY;else dt.setTexture2D(O,0),Ye=N.TEXTURE_2D;fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);let En=fe.getParameter(N.UNPACK_ROW_LENGTH),kt=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),ai=fe.getParameter(N.UNPACK_SKIP_PIXELS),un=fe.getParameter(N.UNPACK_SKIP_ROWS),oi=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,Kt.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,nt),fe.pixelStorei(N.UNPACK_SKIP_ROWS,ut),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,Et);let li=M.isDataArrayTexture||M.isData3DTexture,Gn=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let Lt=rt.get(M),ln=rt.get(O),Hn=rt.get(Lt.__renderTarget),Ct=rt.get(ln.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Hn.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let fn=0;fn<Me;fn++){if(li)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rt.get(M).__webglTexture,q,Et+fn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rt.get(O).__webglTexture,Ce,sn+fn);N.blitFramebuffer(nt,ut,nt+qe,ut+Re,Je,St,Je+qe,St+Re,N.DEPTH_BUFFER_BIT,N.NEAREST)}fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||rt.has(M)){let Lt=rt.get(M),ln=rt.get(O);fe.bindFramebuffer(N.READ_FRAMEBUFFER,k),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let Hn=0;Hn<Me;Hn++){if(li)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.__webglTexture,q,Et+Hn);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Lt.__webglTexture,q);if(Gn)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ln.__webglTexture,Ce,sn+Hn);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ln.__webglTexture,Ce);if(q!==0)N.blitFramebuffer(nt,ut,nt+qe,ut+Re,Je,St,Je+qe,St+Re,N.COLOR_BUFFER_BIT,N.NEAREST);else if(Gn)N.copyTexSubImage3D(Ye,Ce,Je,St,sn+Hn,nt,ut,qe,Re);else N.copyTexSubImage2D(Ye,Ce,Je,St,nt,ut,qe,Re)}fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Gn)if(M.isDataTexture||M.isData3DTexture)N.texSubImage3D(Ye,Ce,Je,St,sn,qe,Re,Me,Zt,mn,Kt.data);else if(O.isCompressedArrayTexture)N.compressedTexSubImage3D(Ye,Ce,Je,St,sn,Kt.width,Kt.height,Me,Zt,Kt.data);else N.texSubImage3D(Ye,Ce,Je,St,sn,qe,Re,Me,Zt,mn,Kt);else if(M.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,Ce,Je,St,qe,Re,Zt,mn,Kt.data);else if(M.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,Ce,Je,St,Kt.width,Kt.height,Zt,Kt.data);else N.texSubImage2D(N.TEXTURE_2D,Ce,Je,St,qe,Re,Zt,mn,Kt);if(fe.pixelStorei(N.UNPACK_ROW_LENGTH,En),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,kt),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,ai),fe.pixelStorei(N.UNPACK_SKIP_ROWS,un),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,oi),Ce===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)N.generateMipmap(Ye);fe.unbindTexture()},this.initRenderTarget=function(M){if(rt.get(M).__webglFramebuffer===void 0)dt.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)dt.setTextureCube(M,0);else if(M.isData3DTexture)dt.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)dt.setTexture2DArray(M,0);else dt.setTexture2D(M,0);fe.unbindTexture()},this.resetState=function(){Q=0,se=0,X=null,fe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}var aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class si{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var SM=new bs(-1,1,1,-1,0,1);class Xm extends en{constructor(){super();this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}var bM=new Xm;class ar{constructor(e){this._mesh=new Ve(bM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class yo extends si{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=ss.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new ar(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Tc extends si{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class _d extends si{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class xd{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yo(aa),this.copyPass.material.blending=Zi,this.timer=new _c}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(Tc!==void 0){if(r instanceof Tc)n=!0;else if(r instanceof _d)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ac extends si{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new et}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var qm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class or extends si{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(s,r,{type:Tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new _n(s,r,{type:Tn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new _n(s,r,{type:Tn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=qm;this.highPassUniforms=ss.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new de(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ss.clone(aa.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,premultipliedAlpha:!0,blending:Wt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new ar(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=or.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=or.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new Xt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(0.5,0.5)},direction:{value:new de(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}}or.BlurDirectionX=new de(1,0);or.BlurDirectionY=new de(0,1);var Mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class vd extends si{constructor(){super();this.isOutputPass=!0,this.uniforms=ss.clone(Mo.uniforms),this.material=new fo({name:Mo.name,uniforms:this.uniforms,vertexShader:Mo.vertexShader,fragmentShader:Mo.fragmentShader}),this._fsQuad=new ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===$t)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Ya)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Za)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Ja)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===$a)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Qa)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Js)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Ka)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var So=new U;function ri(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;So.copy(t),So[i]=0,So.normalize();let c=0.5*a/(a+o),u=1-So.angleTo(e)/l;if(Math.sign(So[n])===1)return u*c;else return o/(a+o)+c+c*(1-u)}class bo extends qn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,_=u.length/6,x=new U,S=0.5/r;for(let f=0,g=0;f<u.length;f+=3,g+=2)switch(o.fromArray(u,f),l.copy(o),l.x-=Math.sign(l.x)*S,l.y-=Math.sign(l.y)*S,l.z-=Math.sign(l.z)*S,l.normalize(),u[f+0]=c.x*Math.sign(o.x)+l.x*s,u[f+1]=c.y*Math.sign(o.y)+l.y*s,u[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/_)){case 0:x.set(1,0,0),h[g+0]=ri(x,l,"z","y",s,n),h[g+1]=1-ri(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),h[g+0]=1-ri(x,l,"z","y",s,n),h[g+1]=1-ri(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),h[g+0]=1-ri(x,l,"x","z",s,e),h[g+1]=ri(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),h[g+0]=1-ri(x,l,"x","z",s,e),h[g+1]=1-ri(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),h[g+0]=1-ri(x,l,"x","y",s,e),h[g+1]=1-ri(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),h[g+0]=ri(x,l,"x","y",s,e),h[g+1]=1-ri(x,l,"y","x",s,t);break}}static fromJSON(e){return new bo(e.width,e.height,e.depth,e.segments,e.radius)}}(()=>{let e=window.P;if(!e)return;let{ease:t,lerp:n,seg:i,clamp:s,$:r,win:a,ptr:o,still:l}=e,c=Math.PI/180,u=(p,y=1.2)=>(p=s(p,0,1),1+(y+1)*(p-1)**3+y*(p-1)**2),d=r("gl"),h=null;try{h=new gd({canvas:d,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(p){h=null}if(!h||!h.capabilities.isWebGL2){location.replace(window.ICE_FALLBACK||"lite.html");return}let _=e.smooth();e.band();let x=window.ICE_LOGOS??"logos/",S=window.ICE_BEAR??"",f=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],g=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","“Why did gold go up today?”","5m"]],R=(p)=>`${x}${p}.jpg`;r("bgrid").innerHTML=f.map(([p,y,T])=>`<a href="${T}" target="_blank" rel="noopener sponsored" aria-label="${p}"><img src="${R(y)}" alt="${p}" loading="lazy"></a>`).join("");let E=0.5,w=0.7,C=0.615,I=(p)=>p<E?p*C/E:p<w?C:C+(p-w)*(1-C)/(1-w),m=(p)=>p<=C?p*E/C:w+(p-C)*(1-w)/(1-C),b=[["Start",0],["Spin",m(0.045)],["Alerts",m(0.17)],["Inside",m(0.33)],["3D",E+0.015],["Brokers",m(0.665)],["Join",m(0.935)]],L=e.goldDays(),G=[{k:"instagram",name:"Instagram",bg:"linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)",fg:"#ffffff",color:"#e1306c",full:!1,svg:'<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',url:"https://www.instagram.com/nanayawasmahannan/"},{k:"facebook",name:"Facebook",bg:"#ffffff",fg:"#1877f2",color:"#1877f2",full:!0,svg:'<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',url:"https://www.facebook.com/profile.php?id=61595902044097"},{k:"youtube",name:"YouTube",bg:"#ff0000",fg:"#ffffff",color:"#ff3b3b",full:!1,svg:'<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor"/><path fill="#ff0000" d="M10 9.2v5.6l5-2.8z"/>',url:"https://www.youtube.com/@nanayawasmahannan"},{k:"whatsapp",name:"WhatsApp",bg:"#25d366",fg:"#ffffff",color:"#25d366",full:!1,svg:'<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',url:"https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P"},{k:"telegram",name:"Telegram",bg:"#ffffff",fg:"#26a5e4",color:"#26a5e4",full:!0,svg:'<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',url:"https://t.me/iceupdate100"}],B=(p)=>{let y=p.b.slice(-16);return Math.max(...y.map((T)=>T[1]))-Math.min(...y.map((T)=>T[2]))},Y=L.length?L.slice().sort((p,y)=>B(y)-B(p))[0]:null,k=0,z=6,Q=1,se=null,X=0,oe={},K=(p)=>oe[p]||(oe[p]=r(p)),te={};function Ue(p,y,T=16){if(y=Math.round(s(y,0,1)*400)/400,te[p]===y)return;te[p]=y;let D=K(p);D.style.opacity=y,D.style.transform=y>=1?"none":`translateY(${(1-y)*T}px)`}let Fe=(p,y)=>{if(y=Math.round(s(y,0,1)*400)/400,te[p]===y)return;te[p]=y,K(p).style.opacity=y},re=r("stage"),pe=r("view"),ke=r("chap"),Se=pe.clientWidth||innerWidth,_e=pe.clientHeight||innerHeight,Oe=Math.min(devicePixelRatio||1,2),it=Math.min(Oe,1.5),st=!1,F=1,He=172,ee=356,me=15,ve=3.5,Be=30,Ie=-300,Xe=140,$e=116,xt=70,yt=330,Pt=190,N=7.5,hn=40,pt=()=>_e/(2*Math.tan(hn/2*c));h.setPixelRatio(it),h.setSize(Se,_e,!1),h.toneMapping=Js,h.toneMappingExposure=l?0.95:0.1;let Bt=new xd(h,new _n(Se*it,_e*it,{type:Tn,samples:2}));Bt.setPixelRatio(it),Bt.setSize(Se,_e);let fe=new kn(hn,Se/_e,5,20000);fe.position.set(0,0,pt());let ht=new Kr,rt=new Kr,dt=new bs(-1,1,1,-1,0,1),tn={uV:{value:new de(Se*it,_e*it)},uT:{value:0},uA:{value:0},uK:{value:new U(0,0,9)}};rt.add(new Ve(new Qt(2,2),new Xt({uniforms:tn,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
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
      gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`})));let A=new Ac(ht,fe);A.clear=!1,A.clearDepth=!0;let v=new or(new de(Se,_e),0.55,0.5,0.92),W=v.setSize.bind(v);v.setSize=(p,y)=>W(Math.round(p*0.6),Math.round(y*0.6));let he=new yo({uniforms:{tDiffuse:{value:null},uT:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`});Bt.addPass(new Ac(rt,dt)),Bt.addPass(A),Bt.addPass(v),Bt.addPass(new vd),Bt.addPass(he);let ae=new ia(h),be=new Kr;be.add(new Ve(new uo(100,48,24),new Xt({side:Fn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let we=(p,y,T,D,ie,ce,Ne)=>{let je=new Ve(new Qt(p,y),new Ut({color:new et(ce).multiplyScalar(Ne),side:Vn}));je.position.set(T,D,ie),je.lookAt(0,0,0),be.add(je)};we(80,18,0,78,20,16777215,4),we(14,80,88,5,15,14085375,2.2),we(14,80,-88,5,25,15130879,1.6),we(60,30,10,25,-88,16777215,0.8),ht.environment=ae.fromScene(be,0.02,0.1,1000).texture,ht.add(new gc(9476280,0.18));let j=new mc(16777215,1.1);j.position.set(-300,600,800),ht.add(j);let ne=new mo(12101887,0.75,0,0),Te=new mo(11070719,0.75,0,0);ht.add(ne,Te);let tt=Math.min(8,h.capabilities.getMaxAnisotropy()),P=(p,y)=>{let T=document.createElement("canvas");return T.width=p,T.height=y,[T,T.getContext("2d")]},Z=(p,y=!0,T=!0)=>{let D=new sc(p);if(y)D.colorSpace=no;if(D.anisotropy=tt,!T)D.generateMipmaps=!1,D.minFilter=Xn;return D},le="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",ue=(p,y)=>`${p} ${y}px ${le}`,xe=(p,y,T,D,ie,ce)=>{p.beginPath(),p.roundRect(y,T,D,ie,ce)};function Le(p,y,T,D,ie,ce){p.save(),p.strokeStyle=ie,p.lineWidth=ce,p.lineCap="round";for(let Ne=0;Ne<6;Ne++)p.save(),p.translate(y,T),p.rotate(Ne*Math.PI/3),p.beginPath(),p.moveTo(0,0),p.lineTo(0,-D),p.moveTo(-D*0.3,-D*0.72),p.lineTo(0,-D*0.48),p.lineTo(D*0.3,-D*0.72),p.stroke(),p.restore();p.restore()}let Ge=(p,y,T,D,ie)=>{p.fillStyle=ie,p.beginPath(),p.moveTo(y-D*0.35,T-D*0.45),p.lineTo(y+D*0.5,T),p.lineTo(y-D*0.35,T+D*0.45),p.closePath(),p.fill()},Ae=(p,y,T,D,ie)=>{p.fillStyle=ie,p.beginPath(),p.moveTo(y,T-D*0.55),p.lineTo(y+D*0.45,T),p.lineTo(y,T+D*0.55),p.lineTo(y-D*0.45,T),p.closePath(),p.fill()};function vt(p,y=256){let[T,D]=P(y,y),ie=D.createRadialGradient(y/2,y/2,0,y/2,y/2,y/2);return p.forEach(([ce,Ne])=>ie.addColorStop(ce,Ne)),D.fillStyle=ie,D.fillRect(0,0,y,y),Z(T,!1)}let We=vt([[0,"rgba(255,255,255,1)"],[0.25,"rgba(255,255,255,.45)"],[0.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),De=vt([[0,"rgba(0,0,0,.9)"],[0.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function Mt(p,y,T,D){let[ie,ce]=P(p,y);return ce.shadowColor="#ffffff",ce.shadowBlur=T*0.8,ce.strokeStyle="#ffffff",ce.lineWidth=3,xe(ce,T,T,p-T*2,y-T*2,D),ce.stroke(),ce.stroke(),Z(ie,!1)}let zt={cardFrame:Mt(256,160,16,30),phoneFrame:Mt(256,530,12,40),holoFrame:(()=>{let[p,y]=P(256,512);return y.fillStyle="rgba(255,255,255,.08)",xe(y,4,4,248,504,20),y.fill(),y.strokeStyle="#fff",y.lineWidth=3,y.stroke(),Z(p,!1)})(),roundA:(()=>{let[p,y]=P(256,154);return y.fillStyle="#000",y.fillRect(0,0,256,154),y.fillStyle="#fff",xe(y,0,0,256,154,30),y.fill(),Z(p,!1)})(),snowMask:(()=>{let[p,y]=P(256,256);return y.fillStyle="#000",y.fillRect(0,0,256,256),Le(y,128,128,92,"#ffffff",15),Z(p,!1)})(),bar:(()=>{let[p,y]=P(256,8),T=y.createLinearGradient(0,0,256,0);return T.addColorStop(0,"#8f7dff"),T.addColorStop(1,"#5ee7ff"),y.fillStyle=T,y.fillRect(0,0,256,8),Z(p)})()},An=3.103030303030303;function lr(p){let y=p.createLinearGradient(0,0,204.8,1083);y.addColorStop(0,"#141a33"),y.addColorStop(0.6,"#0a0d1a"),y.addColorStop(1,"#121a33"),p.fillStyle=y,p.fillRect(0,0,512,1083);let T=An;p.fillStyle="#e9edff",p.textBaseline="middle",p.font=ue(600,10*T),p.fillText("9:41",20*T,17*T);for(let D=0;D<4;D++)xe(p,(118+D*4)*T,(18-D*1.4)*T,2.6*T,(2+D*1.4)*T,0.6*T),p.fill();p.strokeStyle="rgba(233,237,255,.7)",p.lineWidth=0.8*T,xe(p,138*T,13.5*T,15*T,7*T,2*T),p.stroke(),xe(p,139.4*T,14.9*T,9.5*T,4.2*T,1.2*T),p.fill(),xe(p,153.6*T,15.8*T,1.2*T,2.4*T,0.5*T),p.fill()}let[Ec,wo]=P(512,1083),cr=Z(Ec);function _i(){let p=wo,y=An;lr(p),p.textBaseline="top",p.fillStyle="rgba(233,237,255,.8)",p.font=ue(600,10*y),p.fillText("Ice Update",16*y,31*y),Le(p,512-18*y,36*y,5*y,"rgba(233,237,255,.8)",1.2*y),p.fillStyle="rgba(233,237,255,.66)",p.fillText("Gold · XAUUSD",16*y,47*y);let T=L[k];if(p.textBaseline="bottom",p.font=ue(600,8*y),p.fillStyle="rgba(233,237,255,.5)",T)p.fillText("Replay of real gold · "+e.dateOf(T.t),16*y,1083-9*y);cr.needsUpdate=!0}let[oa,To]=P(512,1083),hr=Z(oa);function ur(){let p=To,y=An;lr(p),p.textBaseline="top",p.fillStyle="#e9edff",p.font=ue(800,20*y),p.fillText("Brokers",16*y,36*y),p.fillStyle="rgba(233,237,255,.66)",p.font=ue(600,10*y),p.fillText("8 trusted brokers",16*y,62*y),hr.needsUpdate=!0}let[Ao,Eo]=P(512,133),Li=Z(Ao,!0,!1),dr="—",la="",ca="#3ee6a4",ha=!0,Rc=0;function Ro(){let p=Eo,y=An;p.clearRect(0,0,512,133),p.textBaseline="top",p.font=ue(800,22*y),p.fillStyle="#ffffff",p.fillText(dr,16*y,2*y),p.font=ue(600,10*y),p.fillStyle=ca,p.fillText(la,16*y,29*y),Li.needsUpdate=!0,ha=!1}let[Co,M]=P(512,680),O=Z(Co),J=[],V=f.map(([p,y],T)=>{let D=new Image,ie=new yn(D);return ie.colorSpace=no,ie.anisotropy=tt,D.onload=()=>{ie.needsUpdate=!0;try{h.initTexture(ie)}catch(ce){}q()},D.src=R(y),J[T]=D,ie});function q(){let p=M;p.clearRect(0,0,512,680),J.forEach((ce,Ne)=>{if(!ce||!ce.complete||!ce.naturalWidth)return;let je=Ne%2*274.432,Ee=Math.floor(Ne/2)*179.15306666666666;p.save(),xe(p,je,Ee,237.568,142.5408,26),p.clip(),p.drawImage(ce,je,Ee,237.568,142.5408),p.restore()}),O.needsUpdate=!0}let[Ce,qe]=P(512,123),Re=Z(Ce,!0,!1),Me={e:0,msg:"",dirty:!0};function nt(p=0){let y=qe,D=s(Me.e,0,1.2),ie=n(53,148,D)*3.4133333333333336,ce=n(15.5,30,Math.min(1,D))*3.4133333333333336;if(y.clearRect(0,0,512,123),xe(y,256-ie/2,61.5-ce/2,ie,ce,ce/2),y.fillStyle="#000",y.fill(),D>0.55){let Ne=s((D-0.55)/0.4,0,1);y.globalAlpha=Ne,y.textBaseline="middle";let je=256-ie/2+47.78666666666667;y.fillStyle="#f3c969",y.beginPath(),y.arc(je,61.5,(2.2+0.6*Math.sin(p*6))*3.4133333333333336,0,Math.PI*2),y.fill(),y.font=ue(700,29.013333333333335),y.fillText(Me.msg.startsWith("Gold")?"LIVE":"ICE",je+20.48,62),y.fillStyle="#ffffff",y.font=ue(600,30.720000000000002),y.textAlign="right",y.fillText(Me.msg,256+ie/2-40.96,62),y.textAlign="left",y.globalAlpha=1}Re.needsUpdate=!0,Me.dirty=!1}let[ut,Et]=P(384,288),Je=Z(ut,!0,!1);function St(p){let y=L[k];if(!y)return;let T=Et,D=384,ie=288,ce=y.b.slice(0,z),Ne=y.b.length,je=2.526315789473684,Ee=1/0,Qe=-1/0;y.b.forEach((qt)=>{Ee=Math.min(Ee,qt[2]),Qe=Math.max(Qe,qt[1])});let Ze=(qt)=>6*je+(Qe-qt)/(Qe-Ee)*(ie-12*je),mt=D/Ne;T.clearRect(0,0,D,ie),T.strokeStyle="rgba(255,255,255,.07)",T.lineWidth=2;for(let qt=1;qt<4;qt++)T.beginPath(),T.moveTo(0,ie*qt/4),T.lineTo(D,ie*qt/4),T.stroke();ce.forEach(([qt,In,It,bt],on)=>{let bn=on===ce.length-1,Pn=bn?p:1,Ln=mt*on+mt/2,zi=bt>=qt?"#3ee6a4":"#ff6a86",zn=Ze(Math.min(qt,bt)),wn=Ze(Math.max(qt,bt)),Wn=Ze(It),cs=Ze(In);T.globalAlpha=bn?0.4+0.6*Pn:1,T.strokeStyle=T.fillStyle=zi,T.lineWidth=2,T.beginPath(),T.moveTo(Ln,Wn),T.lineTo(Ln,Wn-(Wn-cs)*Pn),T.stroke();let hs=Math.max(3,zn-wn)*Pn;T.fillRect(Ln-mt*0.32,zn-hs,mt*0.64,hs),T.globalAlpha=1});let Ft=ce[ce.length-1][3],an=y.b[0][0],Ht=Ft-an;T.setLineDash([6,6]),T.strokeStyle="rgba(255,255,255,.3)",T.lineWidth=2,T.beginPath(),T.moveTo(0,Ze(Ft)),T.lineTo(D,Ze(Ft)),T.stroke(),T.setLineDash([]),Je.needsUpdate=!0;let vn=se==null?Ft:se;if(dr="$"+(vn+(Ft-vn)*t(p)).toFixed(2),p>=1)se=Ft;if(la=(Ht>=0?"▲ +":"▼ ")+Ht.toFixed(2)+" today",ca=Ht>=0?"#3ee6a4":"#ff6a86",ha=!0,Me.e>0.5&&Me.msg.startsWith("Gold"))Me.msg="Gold "+dr,Me.dirty=!0}let sn=3.4594594594594597,[Kt,Zt]=P(512,173),mn=Z(Kt);function Ye(){let p=Zt,y=sn;p.clearRect(0,0,512,173),xe(p,0,0,512,173,14*y),p.fillStyle="rgba(246,246,250,.96)",p.fill(),xe(p,12*y,10*y,30*y,30*y,10*y),p.fillStyle="#6a4cff",p.fill(),Ge(p,27*y,25*y,13*y,"#fff"),p.textBaseline="top",p.fillStyle="#17132a",p.font=ue(600,10.5*y),p.fillText("Lesson 12",52*y,9*y),p.fillStyle="#6a6480",p.font=ue(500,10*y),p.fillText("Support and resistance",52*y,22*y),xe(p,52*y,37*y,84*y,4*y,2*y),p.fillStyle="#e4e1f2",p.fill(),mn.needsUpdate=!0}let[En,kt]=P(512,173),ai=Z(En,!0,!1),un="",oi=!1,li=-1;function Gn(p=0){let y=kt,T=sn;if(y.clearRect(0,0,512,173),xe(y,0,0,512,173,14*T),y.fillStyle="rgba(246,246,250,.96)",y.fill(),xe(y,12*T,10*T,30*T,30*T,10*T),y.fillStyle="#17132a",y.fill(),Le(y,27*T,25*T,8*T,"#fff",1.8*T),y.textBaseline="top",y.fillStyle="#17132a",y.font=ue(600,10.5*T),y.fillText("Ask Ice",52*T,11*T),y.fillStyle="#6a6480",y.font=ue(500,10*T),oi){y.fillText("Ice is typing",52*T,25*T);let D=52*T+y.measureText("Ice is typing ").width;for(let ie=0;ie<3;ie++){let ce=Math.max(0,Math.sin(p*7-ie*0.9));y.globalAlpha=0.4+0.6*ce,y.beginPath(),y.arc(D+ie*7*T,31*T-ce*2*T,1.7*T,0,Math.PI*2),y.fill()}y.globalAlpha=1}else{let D=un;while(D.length>1&&y.measureText(D).width>90*T)D=D.slice(0,-1);y.fillText(D,52*T,25*T)}ai.needsUpdate=!0}function Lt([p,y,T,D,ie]){let[Ee,Qe]=P(660,120);xe(Qe,2,2,656,116,36),Qe.fillStyle="rgba(24,26,40,.95)",Qe.fill(),Qe.strokeStyle="rgba(255,255,255,.12)",Qe.lineWidth=2,Qe.stroke(),xe(Qe,24,28,64,64,20),Qe.fillStyle=p,Qe.fill();let Ze=56,mt=60;if(y==="play")Ge(Qe,Ze,mt,26,"#fff");else if(y==="diamond")Ae(Qe,Ze,mt,28,"#fff");else Le(Qe,Ze,mt,16,"#fff",4.4);return Qe.textBaseline="alphabetic",Qe.fillStyle="#f1f2ff",Qe.font=ue(600,24),Qe.fillText(T,108,54),Qe.fillStyle="#9aa0c2",Qe.font=ue(500,22),Qe.fillText(D,108,86),Qe.fillStyle="#8a85a0",Qe.font=ue(500,20),Qe.textAlign="right",Qe.fillText(ie,636,44),Qe.textAlign="left",Z(Ee)}let ln=g.map(Lt);function Hn(){_i(),ur(),Ye(),Gn(),St(1),Ro(),q(),nt(),g.forEach((p,y)=>{let T=Lt(p);ln[y].image=T.image,ln[y].needsUpdate=!0,T.dispose()})}if(Hn(),document.fonts&&document.fonts.ready)document.fonts.ready.then(Hn);let Ct=(p)=>new et(6219775).multiplyScalar(p),fn=(p)=>new et(16761946).multiplyScalar(p),ot={titanium:new Bn({color:9211802,metalness:1,roughness:0.3,envMapIntensity:1}),band:new Bn({color:1842466,metalness:0.1,roughness:0.6}),backGlass:new Bn({color:3882571,metalness:0,roughness:0.48,envMapIntensity:1.05}),bump:new Bn({color:3816777,metalness:0,roughness:0.14,envMapIntensity:1.15}),lensRing:new Bn({color:10790834,metalness:1,roughness:0.14,envMapIntensity:1.1}),lensGlass:new na({color:329224,metalness:0,roughness:0.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new Bn({color:131587,roughness:0.1,metalness:0,emissive:1120836,emissiveIntensity:0.5}),dark:new Bn({color:328967,roughness:0.4,metalness:0}),flash:new Ut({color:new et(16774108)}),logo:new Bn({color:13948896,metalness:1,roughness:0.1,envMapIntensity:1.3,alphaMap:zt.snowMask,alphaTest:0.45}),scrA:new Ut({map:cr}),scrB:new Ut({map:hr,transparent:!0,opacity:0,depthWrite:!1}),price:new Ut({map:Li,transparent:!0,depthWrite:!1}),island:new Ut({map:Re,transparent:!0,depthWrite:!1}),mini:new Ut({map:O,transparent:!0,opacity:0,depthWrite:!1}),chart:new Ut({map:Je,transparent:!0,depthWrite:!1}),lesson:new Ut({map:mn,transparent:!0,depthWrite:!1}),ask:new Ut({map:ai,transparent:!0,depthWrite:!1}),bar:new Ut({map:zt.bar,transparent:!0,depthWrite:!1}),glow:new Ut({color:new et(13221119),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}),glass:new Bn({color:0,metalness:0,roughness:0.05,envMapIntensity:1.2,transparent:!0,blending:Wt,depthWrite:!1}),scan:new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new Bn({color:15317321,metalness:1,roughness:0.24,envMapIntensity:1.25}),sweep:new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uS:{value:-1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}"})},Io=new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uT:{value:0},uO:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1));
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`}),Cc={};[["up",6219775],["dn",16738984]].forEach(([p,y])=>{let T=new et(y);Cc[p]={fill:new Ut({color:T.clone().multiplyScalar(0.9),transparent:!0,opacity:0.22,blending:Wt,depthWrite:!1}),edge:new jr({color:T.clone().multiplyScalar(1.6),transparent:!0,opacity:0.9,blending:Wt,depthWrite:!1}),wick:new Ut({color:T.clone().multiplyScalar(1.3),transparent:!0,opacity:0.85,blending:Wt,depthWrite:!1})}});let Po={up:new Bn({color:3136668,emissive:3136668,emissiveIntensity:0.45,roughness:0.35,metalness:0.25}),dn:new Bn({color:15751039,emissive:15751039,emissiveIntensity:0.45,roughness:0.35,metalness:0.25})},Yn=1600,Ke={pos:new Float32Array(Yn*3),vel:new Float32Array(Yn*3),col:new Float32Array(Yn*3),size:new Float32Array(Yn),alpha:new Float32Array(Yn),life:new Float32Array(Yn),max:new Float32Array(Yn),drag:new Float32Array(Yn),grav:new Float32Array(Yn),s0:new Float32Array(Yn),kind:new Float32Array(Yn),head:0,dirtyCol:!1},ws=new en,Cn={v:new at(Ke.vel,3),p:new at(Ke.pos,3),c:new at(Ke.col,3),s:new at(Ke.size,1),a:new at(Ke.alpha,1)};Object.values(Cn).forEach((p)=>p.setUsage(Jr)),Ke.vel=Cn.v.array,Ke.pos=Cn.p.array,Ke.col=Cn.c.array,Ke.size=Cn.s.array,Ke.alpha=Cn.a.array,ws.setAttribute("position",Cn.p),ws.setAttribute("color",Cn.c),ws.setAttribute("size",Cn.s),ws.setAttribute("alpha",Cn.a),ws.setAttribute("vel",Cn.v);let Ic=`attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;uniform float uRef;uniform float uFY;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;if(uRef>.5){float hh=position.y-uFY;vA*=hh>0.?exp(-hh/240.)*.4:0.;}if(vA<.015){gl_PointSize=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(90.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,Pc=`varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`,Ts=new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uD:{value:it},uRes:{value:new de(800,1600)},uSt:{value:0.055},uRef:{value:0},uFY:{value:0}},vertexShader:Ic,fragmentShader:Pc}),yd=new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uD:Ts.uniforms.uD,uRes:Ts.uniforms.uRes,uSt:Ts.uniforms.uSt,uRef:{value:1},uFY:{value:0}},vertexShader:Ic,fragmentShader:Pc}),ua=new ns(ws,Ts);ua.frustumCulled=!1,ua.renderOrder=50,ua.visible=!1,ht.add(ua);let Di=new ns(ws,yd);Di.frustumCulled=!1,Di.renderOrder=49,Di.matrixAutoUpdate=!1,Di.visible=!1,ht.add(Di);let rs={gold:[1,0.78,0.35],cyan:[0.37,0.9,1],violet:[0.62,0.52,1],pink:[1,0.42,0.66],white:[1,1,1],green:[0.2,0.95,0.6],instagram:[1,0.3,0.55],facebook:[0.2,0.55,1],youtube:[1,0.25,0.25],whatsapp:[0.2,0.9,0.45],telegram:[0.25,0.7,1]};function fr(p,y,T,D,ie,ce,Ne,je,Ee,Qe=2,Ze=0,mt=1.5,Ft=0){let an=Ke.head;Ke.head=(Ke.head+1)%Yn;let Ht=an*3;Ke.pos[Ht]=p,Ke.pos[Ht+1]=y,Ke.pos[Ht+2]=T,Ke.vel[Ht]=D,Ke.vel[Ht+1]=ie,Ke.vel[Ht+2]=ce,Ke.col[Ht]=Ee[0]*mt,Ke.col[Ht+1]=Ee[1]*mt,Ke.col[Ht+2]=Ee[2]*mt,Ke.life[an]=0,Ke.max[an]=Ne,Ke.drag[an]=Qe,Ke.grav[an]=Ze,Ke.s0[an]=je,Ke.size[an]=je,Ke.alpha[an]=0,Ke.kind[an]=Ft,Ke.dirtyCol=!0}function xi(p,y,T={}){if(l)return;let{speed:D=320,life:ie=[0.6,1.3],size:ce=[2.5,6],pal:Ne=["gold","cyan","violet"],drag:je=2.4,grav:Ee=160,hdr:Qe=1.5}=T,Ze=st?Math.ceil(y*0.4):y;for(let mt=0;mt<Ze;mt++){let Ft=Math.random()*2-1,an=Math.random()*Math.PI*2,Ht=Math.sqrt(1-Ft*Ft),vn=D*(0.35+Math.random()*0.65);fr(p.x,p.y,p.z,Ht*Math.cos(an)*vn,Ft*vn,Ht*Math.sin(an)*vn,n(ie[0],ie[1],Math.random()),n(ce[0],ce[1],Math.random())*F,rs[Ne[Math.random()*Ne.length|0]],je,Ee,Qe)}}function Ym(p){let y=0;for(let T=0;T<Yn;T++){if(Ke.max[T]<=0)continue;y++,Ke.life[T]+=p;let D=Ke.life[T]/Ke.max[T],ie=T*3;if(D>=1){Ke.max[T]=0,Ke.alpha[T]=0,Ke.size[T]=0,Ke.vel[ie]=Ke.vel[ie+1]=Ke.vel[ie+2]=0;continue}let ce=Math.exp(-Ke.drag[T]*p);if(Ke.vel[ie]*=ce,Ke.vel[ie+1]=Ke.vel[ie+1]*ce-Ke.grav[T]*p,Ke.vel[ie+2]*=ce,Ke.pos[ie]+=Ke.vel[ie]*p,Ke.pos[ie+1]+=Ke.vel[ie+1]*p,Ke.pos[ie+2]+=Ke.vel[ie+2]*p,Ke.kind[T]===1)Ke.alpha[T]=Math.min(1,D*5)*(0.45+0.45*D)*Math.min(1,(1-D)*7),Ke.size[T]=Ke.s0[T]*(1+D*0.5);else Ke.alpha[T]=Math.min(1,D*12)*Math.pow(1-D,1.4),Ke.size[T]=Ke.s0[T]*(1-D*0.45)}if(y)Cn.v.needsUpdate=!0,Cn.p.needsUpdate=!0,Cn.s.needsUpdate=!0,Cn.a.needsUpdate=!0;if(Ke.dirtyCol)Cn.c.needsUpdate=!0,Ke.dirtyCol=!1;if(ua.visible=y>0,Di.visible=y>0&&!st,Di.visible)Di.matrix.copy(Do),Di.matrixWorldNeedsUpdate=!0,yd.uniforms.uFY.value=Ie}let Lc={uT:{value:0},uW:{value:new jt(-9,-9,-9,-9)}},Lo=new Ve(new Qt(7000,7000),new Xt({transparent:!0,depthWrite:!1,uniforms:Lc,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float uT;uniform vec4 uW;varying vec3 vW;void main(){float d=length(vW.xz);
      vec2 g=vW.xz/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));
      float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){wave+=exp(-pow((d-age*620.)/55.,2.))*(1.-age/2.4);}}
      vec3 lc=mix(vec3(.56,.49,1.),vec3(.37,.9,1.),.5+.5*sin(vW.x*.004+vW.z*.003));
      vec3 col=vec3(.005,.005,.012)+vec3(.05,.047,.09)*exp(-d*d/90000.)+lc*line*fl*(.2+wave*1.8)+lc*wave*fl*.1;
      gl_FragColor=vec4(col,max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}`}));Lo.rotation.x=-Math.PI/2,Lo.renderOrder=1,ht.add(Lo);let Do=new Nt,nn=new Un;ht.add(nn);let Dc=[],No=[],ft=(p)=>(No.push(p),p),rn=(p)=>(No.push(p),p);function Md(p,y,T,D){let ie=document.createElement("canvas");ie.width=p,ie.height=y;let ce=ie.getContext("2d");T(ce,p,y);let Ne=ce.getImageData(0,0,p,y).data,je=ce.createImageData(p,y),Ee=je.data,Qe=(Ze,mt)=>Ne[(Math.min(y-1,Math.max(0,mt))*p+(Ze+p)%p)*4]/255;for(let Ze=0;Ze<y;Ze++)for(let mt=0;mt<p;mt++){let Ft=(Qe(mt+1,Ze)-Qe(mt-1,Ze))*D,an=(Qe(mt,Ze+1)-Qe(mt,Ze-1))*D,Ht=Math.hypot(Ft,an,1),vn=(Ze*p+mt)*4;Ee[vn]=(-Ft/Ht*0.5+0.5)*255,Ee[vn+1]=(an/Ht*0.5+0.5)*255,Ee[vn+2]=(1/Ht*0.5+0.5)*255,Ee[vn+3]=255}return ce.putImageData(je,0,0),Z(ie,!1)}let Sd=null,Zm=()=>Sd||(Sd={face:Md(256,256,(p,y)=>{p.fillStyle="#000",p.fillRect(0,0,y,y),p.filter="blur(1.5px)",p.fillStyle="#fff",p.beginPath(),p.arc(128,128,126,0,7),p.fill(),p.fillStyle="#1a1a1a",p.beginPath(),p.arc(128,128,110,0,7),p.fill(),p.strokeStyle="#707070",p.lineWidth=3,p.beginPath(),p.arc(128,128,101,0,7),p.stroke();for(let T=0;T<48;T++){let D=T/48*Math.PI*2;p.fillStyle="#888",p.beginPath(),p.arc(128+Math.cos(D)*93,128+Math.sin(D)*93,2.2,0,7),p.fill()}p.fillStyle="#f0f0f0",p.textAlign="center",p.textBaseline="middle",p.font="700 88px Georgia, serif",p.fillText("❄",128,112),p.font="800 34px Arial, sans-serif",p.fillText("ICE",128,178)},5),edge:Md(512,8,(p,y,T)=>{for(let D=0;D<y;D++){let ie=128+127*Math.sin(D/y*Math.PI*2*90);p.fillStyle=`rgb(${ie},${ie},${ie})`,p.fillRect(D,0,1,T)}},3)}),pn=(p,y)=>(p.add(y),Dc.push(y),y);function Uo(p,y,T){let D=new ea,ie=-p/2,ce=-y/2;return D.moveTo(ie+T,ce),D.lineTo(ie+p-T,ce),D.absarc(ie+p-T,ce+T,T,-Math.PI/2,0,!1),D.lineTo(ie+p,ce+y-T),D.absarc(ie+p-T,ce+y-T,T,0,Math.PI/2,!1),D.lineTo(ie+T,ce+y),D.absarc(ie+T,ce+y-T,T,Math.PI/2,Math.PI,!1),D.lineTo(ie,ce+T),D.absarc(ie+T,ce+T,T,Math.PI,Math.PI*1.5,!1),D}function Jm(p,y,T){let D=new ho(Uo(p,y,T),14),ie=D.attributes.position,ce=D.attributes.uv;for(let Ne=0;Ne<ie.count;Ne++)ce.setXY(Ne,ie.getX(Ne)/p+0.5,ie.getY(Ne)/y+0.5);return ce.needsUpdate=!0,D}let xn,dn,vi,Fo,as=[],Dt={},da,Oo=[],pr=null,As,Es,ci,mr=[],Nc=[],wM=[],Rs=[],Cs=null,yi=null,Bo=[],fa=[],pa=!1,Is=null,gr=null,Ps=null,bd=[],Ls,ma,ga,_a,_r,xa,zo,Ni,Ds,Ui,Ns=20,wd=60,Td=Array.from({length:wd},()=>({p:new U,v:new U,r:new U,w:new U,age:9,life:0,fy:0}));function Ad(){Dc.forEach((Pe)=>Pe.parent&&Pe.parent.remove(Pe)),Dc=[],No.forEach((Pe)=>Pe.dispose&&Pe.dispose()),No=[],F=Math.min(Se/390,_e/800,1.6),He=172*F,ee=356*F,me=15*F,ve=3.5*F,Be=30*F,N=me/2,nn.position.y=_e*0.03,Ie=nn.position.y-ee/2-80*F,Do.makeTranslation(0,Ie,0).multiply(new Nt().makeScale(1,-1,1)).multiply(new Nt().makeTranslation(0,-Ie,0)),Lo.position.y=Ie,xn=pn(nn,new Un),xn.rotation.order="XZY",dn=new Un,xn.add(dn);let p=4*F,y=ft(new tr(Uo(He,ee,Be),{depth:me-2*p,bevelEnabled:!0,bevelThickness:p,bevelSize:ve,bevelOffset:-ve,bevelSegments:5,curveSegments:14}));y.translate(0,0,-(me-2*p)/2),Fo=new Ve(y,[ot.backGlass,ot.titanium]),dn.add(Fo);let T=ft(new qn(1.4*F,1.3*F,me*0.62)),D=ft(new qn(1.3*F,1.4*F,me*0.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([Pe,Ot])=>{let H=new Ve(T,ot.band);H.position.set(Pe*(He/2+0.05*F),Ot*(ee/2-46*F),0),dn.add(H)}),[[-1,-1],[1,-1]].forEach(([Pe,Ot])=>{let H=new Ve(D,ot.band);H.position.set(Pe*(He/2-34*F),Ot*(ee/2+0.05*F),0),dn.add(H)});let ie=(Pe,Ot,H)=>{let ye=new Ve(ft(new bo(2.4*F,Pe*F,5.5*F,2,1*F)),ot.titanium);ye.position.set(Ot,H,0),dn.add(ye)};ie(32,He/2+0.5*F,ee*0.16),ie(22,-He/2-0.5*F,ee*0.26),ie(22,-He/2-0.5*F,ee*0.14),ie(12,-He/2-0.5*F,ee*0.36);let ce=new Ve(ft(new bo(14*F,1.2*F,4*F,2,0.5*F)),ot.dark);ce.position.set(0,-ee/2+0.2*F,0),dn.add(ce);let Ne=ft(new Ss(0.9*F,0.9*F,1.2*F,10));for(let Pe=0;Pe<6;Pe++){let Ot=new Ve(Ne,ot.dark);Ot.position.set((18+Pe*3.4)*F,-ee/2+0.2*F,0),dn.add(Ot);let H=Ot.clone();H.position.x*=-1,dn.add(H)}let je=He-2*ve,Ee=ee-2*ve,Qe=Be-ve,Ze=ft(Jm(je,Ee,Qe)),mt=(Pe)=>ee/2-ve-Pe*F;Dt.A=new Ve(Ze,ot.scrA),Dt.A.position.z=N+0.2*F,dn.add(Dt.A),Dt.B=new Ve(Ze,ot.scrB),Dt.B.position.z=N+0.3*F,Dt.B.renderOrder=2,dn.add(Dt.B);let Ft=je*133/512;Dt.price=new Ve(ft(new Qt(je,Ft)),ot.price),Dt.price.position.set(0,mt(60)-Ft/2,N+0.35*F),Dt.price.renderOrder=2,dn.add(Dt.price);let an=je*0.84*680/512;Dt.mini=new Ve(ft(new Qt(je*0.84,an)),ot.mini),Dt.mini.position.set(0,mt(84)-an/2,N+0.4*F),Dt.mini.renderOrder=3,dn.add(Dt.mini),Dt.island=new Ve(ft(new Qt(150*F,36*F)),ot.island),Dt.island.position.set(0,mt(17),N+0.45*F),Dt.island.renderOrder=4,dn.add(Dt.island),Dt.scan=new Ve(Ze,ot.scan),Dt.scan.position.z=N+0.5*F,Dt.scan.renderOrder=5,dn.add(Dt.scan),Dt.glow=new Ve(Ze,ot.glow),Dt.glow.position.z=N+0.55*F,Dt.glow.renderOrder=5,dn.add(Dt.glow),Dt.glass=new Ve(Ze,ot.glass),Dt.glass.position.z=N+1.9*F,Dt.glass.renderOrder=12,dn.add(Dt.glass),Dt.sweep=new Ve(Ze,ot.sweep),Dt.sweep.position.z=N+2*F,Dt.sweep.renderOrder=13,dn.add(Dt.sweep),as=[["chart",152,114,161,ot.chart],["lesson",148,50,253.5,ot.lesson],["ask",148,50,311.5,ot.ask]].map(([Pe,Ot,H,ye,ge],gt)=>{let Tt=Ot*F,Yt=H*F,Vt=new Un;Vt.position.set(0,mt(ye),N+(0.8+gt*0.25)*F);let jn=new Ve(ft(new Qt(Tt,Yt)),ge);jn.renderOrder=6+gt,Vt.add(jn),xn.add(Vt);let ui=null;if(gt)ui=new Ve(ft(new Qt(Tt*1.15,Yt*1.5)),rn(new Ut({map:De,transparent:!0,opacity:0,depthWrite:!1}))),ui.position.set(0,mt(ye)-4*F,N+0.42*F),ui.renderOrder=3,xn.add(ui);return{grp:Vt,mesh:jn,w:Tt,h:Yt,shadow:ui,i:gt}});let Ht=84*F,vn=ft(new Qt(Ht,4*F));vn.translate(Ht/2,0,0),da=new Ve(vn,ot.bar),da.position.set(-74*F+52*F,25*F-39*F,0.3*F),da.renderOrder=10,as[1].grp.add(da);let Fs=-me/2,qt=new Un;qt.position.set(He/2-47*F,ee/2-47*F,Fs),dn.add(qt);let In=ft(new tr(Uo(70*F,70*F,22*F),{depth:1.2*F,bevelEnabled:!0,bevelThickness:1.4*F,bevelSize:1.4*F,bevelOffset:-1.4*F,bevelSegments:4,curveSegments:12}));In.translate(0,0,-2.6*F),qt.add(new Ve(In,ot.bump));let It=-4*F,bt=ft(new Ss(10.5*F,10.5*F,2.4*F,40));bt.rotateX(Math.PI/2);let on=ft(new is(8.3*F,40)),bn=ft(new is(3.4*F,28)),Pn=ft(new is(3*F,24)),Ln=ft(new is(1*F,12));[[12,12],[-14,12],[12,-14]].forEach(([Pe,Ot])=>{let H=new Ve(bt,ot.lensRing);H.position.set(Pe*F,Ot*F,It-1.2*F),qt.add(H);let ye=new Ve(on,ot.lensGlass);ye.position.set(Pe*F,Ot*F,It-2.45*F),ye.rotation.y=Math.PI,qt.add(ye);let ge=new Ve(bn,ot.pupil);ge.position.set(Pe*F,Ot*F,It-2.5*F),ge.rotation.y=Math.PI,qt.add(ge)});let zi=new Ve(ft(new is(3.6*F,24)),ot.flash);zi.position.set(-14*F,-6*F,It-0.1*F),zi.rotation.y=Math.PI,qt.add(zi);let zn=new Ve(Pn,ot.dark);zn.position.set(-14*F,-18*F,It-0.1*F),zn.rotation.y=Math.PI,qt.add(zn);let wn=new Ve(Ln,ot.dark);wn.position.set(-1*F,-1*F,It-0.1*F),wn.rotation.y=Math.PI,qt.add(wn);let Wn=new Ve(ft(new Qt(42*F,42*F)),ot.logo);Wn.position.set(0,-14*F,Fs-0.15*F),Wn.rotation.y=Math.PI,dn.add(Wn),vi=pn(ht,dn.clone(!0)),vi.matrixAutoUpdate=!1,vi.visible=!st,_r=pn(ht,new Ve(ft(new Qt(He*2.2,He*0.9)),rn(new Ut({map:De,transparent:!0,opacity:0.6,depthWrite:!1})))),_r.rotation.x=-Math.PI/2,_r.position.set(0,Ie+0.5,0),_r.renderOrder=3,xa=pn(ht,new Ve(ft(new Qt(He*3.4,He*1.4)),rn(new Ut({map:We,color:new et(10463487).multiplyScalar(0.35),transparent:!0,opacity:0.8,blending:Wt,depthWrite:!1})))),xa.rotation.x=-Math.PI/2,xa.position.set(0,Ie+0.8,0),xa.renderOrder=4;let cs=_e*1.5,hs=He*1.9;zo=pn(ht,new Ve(ft(new oo(hs,cs,48,1,!0)),rn(new Xt({transparent:!0,depthWrite:!1,blending:Wt,side:Vn,uniforms:{uO:{value:1},uH:{value:cs}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),zo.position.set(0,Ie+cs/2,-40*F),zo.renderOrder=8;let wr=300,Mi=new Float32Array(wr*3),us=new Float32Array(wr);for(let Pe=0;Pe<wr;Pe++)Mi[Pe*3]=(Math.random()-0.5)*Se*1.2,Mi[Pe*3+1]=Ie+Math.random()*_e*1.4,Mi[Pe*3+2]=(Math.random()-0.5)*900,us[Pe]=Math.random();let Os=ft(new en);Os.setAttribute("position",new at(Mi,3)),Os.setAttribute("seed",new at(us,1)),Ni=pn(ht,new ns(Os,rn(new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uT:{value:0},uF:{value:new U(0,0,0)},uFS:{value:0},uS:{value:1.6*it},uFY:{value:Ie},uHt:{value:_e*1.4},uR:{value:hs},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),Ni.frustumCulled=!1,Ni.renderOrder=9;let ds=9,Tr=new Float32Array(ds*3),Bs=new Float32Array(ds);for(let Pe=0;Pe<ds;Pe++)Tr[Pe*3]=(Pe%2?1:-1)*Se*(0.25+Math.random()*0.35),Tr[Pe*3+1]=(Math.random()-0.3)*_e*0.9,Tr[Pe*3+2]=450+Math.random()*350,Bs[Pe]=Math.random();let fs=ft(new en);fs.setAttribute("position",new at(Tr,3)),fs.setAttribute("seed",new at(Bs,1)),Ds=pn(ht,new ns(fs,rn(new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uT:{value:0},uS:{value:70*it},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),Ds.frustumCulled=!1,Ds.renderOrder=40;let Zo=Math.max(Se,_e)*1.1;if(ga=pn(nn,new Ve(ft(new Qt(Zo,Zo)),rn(new Ut({map:We,color:new et(6969560).multiplyScalar(0.42),transparent:!0,opacity:0.8,blending:Wt,depthWrite:!1})))),ga.position.z=-320*F,_a=pn(nn,new Ve(ft(new Qt(He/0.906,ee/0.955)),rn(new Ut({map:zt.phoneFrame,color:Ct(1.3),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})))),_a.position.z=30*F,Oo=[],pr=null,As=Es=ci=null,Y){let Pe=Y.b.slice(-16),Ot=Pe.length,H=1/0,ye=-1/0;Pe.forEach((Jn)=>{H=Math.min(H,Jn[2]),ye=Math.max(ye,Jn[1])}),Pt=190*F;let ge=Pt/(ye-H),gt=ee-50*F,Tt=gt/Ot,Yt=Math.min(15*F,Tt*0.7),Vt=8*F;As=new Ve(Ze,rn(new Ut({map:We,color:Ct(0.8),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}))),As.position.z=N+1*F,As.renderOrder=13,xn.add(As),Es=new Ve(ft(new Qt(He-26*F,gt)),rn(new Ut({map:zt.holoFrame,color:Ct(0.8),transparent:!0,opacity:0,blending:Wt,depthWrite:!1,side:Vn}))),Es.renderOrder=14,xn.add(Es);let jn=ft(new qn(1,1,1)),ui=ft(new oc(jn));Pe.forEach(([Jn,Ko,ef,Qo],tf)=>{let ah=Qo>=Jn?Cc.up:Cc.dn,xg=(Math.min(Jn,Qo)-H)*ge,nf=Math.max(3*F,Math.abs(Qo-Jn)*ge),vg=Math.max(2,(Ko-ef)*ge),Ar=new Un;Ar.position.set(0,Tt*(tf+0.5)-gt/2,N+1*F),Ar.scale.z=0.001,Ar.visible=!1;let Er=new Ve(jn,ah.fill);Er.scale.set(Yt,Yt,nf),Er.position.z=Vt+xg+nf/2,Er.renderOrder=15;let jo=new ao(ui,ah.edge);jo.scale.copy(Er.scale),jo.position.copy(Er.position),jo.renderOrder=16;let el=new Ve(jn,ah.wick);el.scale.set(1.6*F,1.6*F,vg),el.position.z=Vt+((Ko+ef)/2-H)*ge,el.renderOrder=15,Ar.add(Er,jo,el),xn.add(Ar);let sf={grp:Ar,i:tf,top:Vt+(Ko-H)*ge,up:Qo>=Jn,g:0,popped:!1};if(Oo.push(sf),Ko===ye)pr=sf});let ih=120,sh=new Float32Array(ih*3),jd=new Float32Array(ih);for(let Jn=0;Jn<ih;Jn++)sh[Jn*3]=(Math.random()-0.5)*(je-20*F),sh[Jn*3+1]=(Math.random()-0.5)*(ee-60*F),jd[Jn]=Math.random();let rh=ft(new en);rh.setAttribute("position",new at(sh,3)),rh.setAttribute("seed",new at(jd,1)),ci=new ns(rh,rn(new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uT:{value:0},uH:{value:Pt},uZ0:{value:N+2*F},uOp:{value:0},uS:{value:2.6*F*it},uC:{value:Ct(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),ci.frustumCulled=!1,ci.visible=!1,ci.renderOrder=17,xn.add(ci),r("hiv").textContent="$"+ye.toFixed(2),r("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${e.dateOf(Y.t)}.`}yt=Math.min(330,Se*0.86);let Jo=yt*120/660;Nc=ln.map((Pe,Ot)=>{let H=pn(nn,new Ve(ft(new Qt(yt,Jo)),rn(new Ut({map:Pe,transparent:!0,opacity:0,depthWrite:!1}))));return H.renderOrder=30+Ot,H.visible=!1,{m:H,i:Ot}}),$e=116*F,xt=$e*0.6,Xe=Math.min(140*F,Se*0.33),mr=f.map(([Pe,Ot,H],ye)=>{let ge=pn(nn,new Un);ge.visible=!1,ge.rotation.order="YXZ";let gt=new Ve(ft(new Qt($e/0.875,xt/0.8)),rn(new Ut({map:zt.cardFrame,color:Ct(1.2),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})));gt.position.z=-0.6*F,ge.add(gt);let Tt=new Ve(ft(new Qt($e,xt)),rn(new Ut({map:V[ye],alphaMap:zt.roundA,transparent:!0})));return Tt.userData.url=H,ge.add(Tt),{grp:ge,card:Tt,glow:gt,i:ye,n:Pe,u:H}}),Ls=pn(nn,new Ve(ft(new ta(Xe*1.2,0.8*F,8,200)),rn(new Ut({color:Ct(1.3),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})))),Ls.rotation.x=Math.PI/2,ma=pn(nn,new Ve(ft(new Qt(Xe*3.4,Xe*3.4)),rn(new Ut({map:We,color:Ct(0.3),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})))),ma.rotation.x=-Math.PI/2,Rs=[];for(let Pe=0;Pe<8;Pe++){let Ot=Pe%3!==1,H=(16+Pe*7%20)*F,ye=9*F,ge=pn(nn,new Un);ge.add(new Ve(ft(new qn(ye,H,ye)),Ot?Po.up:Po.dn),new Ve(ft(new qn(1.5*F,H+14*F,1.5*F)),Ot?Po.up:Po.dn)),Rs.push({grp:ge,i:Pe,col:Ot?rs.green:rs.pink,sp:0.7+Pe%3*0.15,yo:(Pe*37%60-30)*F,hist:[]})}let ps=8*Ns,zs=ft(new en);yi={p:new at(new Float32Array(ps*3),3),c:new at(new Float32Array(ps*3),3),s:new at(new Float32Array(ps),1),a:new at(new Float32Array(ps),1)},Object.values(yi).forEach((Pe)=>Pe.setUsage(Jr)),Rs.forEach((Pe)=>{for(let Ot=0;Ot<Ns;Ot++){let H=(Pe.i*Ns+Ot)*3;yi.c.array[H]=Pe.col[0]*1.3,yi.c.array[H+1]=Pe.col[1]*1.3,yi.c.array[H+2]=Pe.col[2]*1.3}}),zs.setAttribute("position",yi.p),zs.setAttribute("color",yi.c),zs.setAttribute("size",yi.s),zs.setAttribute("alpha",yi.a),Cs=pn(ht,new ns(zs,rn(new Xt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uD:{value:it}},vertexShader:Ic,fragmentShader:Pc})))),Cs.frustumCulled=!1,Cs.renderOrder=45,Bo=[0,1,2].map(()=>{let Pe=pn(nn,new Ve(ft(new ta(1,0.012,8,96)),rn(new Ut({color:Ct(2),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}))));return Pe.visible=!1,Pe}),Is=pn(nn,new Ve(ft(new Qt(1,1)),rn(new Ut({map:We,color:new et(1,0.96,1).multiplyScalar(1.2),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})))),Is.position.z=60*F,Is.renderOrder=60;let Ca=Math.min(Se,_e)*1.9;gr=pn(nn,new Ve(ft(new Qt(Ca,Ca)),Io)),gr.position.z=-140*F,gr.renderOrder=-2;let hi=ft(new en);hi.setAttribute("position",new at(new Float32Array(72),3)),hi.attributes.position.setUsage(Jr),Ps=new ao(hi,rn(new jr({color:Ct(1.6),transparent:!0,opacity:0,blending:Wt,depthWrite:!1}))),Ps.frustumCulled=!1,Ps.renderOrder=11,xn.add(Ps),bd=[0,1,2].map(()=>{let Pe=new Ve(ft(new co(He*0.47,He*0.5,72)),rn(new Ut({color:Ct(1.3),transparent:!0,opacity:0,blending:Wt,depthWrite:!1})));return Pe.position.z=N+1.5*F,Pe.renderOrder=14,Pe.visible=!1,xn.add(Pe),Pe});let Ia=Zm(),ks=rn(ot.coin.clone()),Gs=rn(ot.coin.clone());ks.normalMap=Ia.edge,Gs.normalMap=Ia.face,Gs.roughness=0.2,Ui=pn(nn,new tc(ft(new Ss(1,1,0.16,48)),[ks,Gs,Gs],wd)),Ui.instanceMatrix.setUsage(Jr),Ui.visible=!1,Ui.frustumCulled=!1;let ki=46*F,$o=ft(new tr(Uo(ki,ki,ki*0.24),{depth:6*F,bevelEnabled:!0,bevelThickness:2*F,bevelSize:2*F,bevelSegments:4,curveSegments:10})),nh=ft(new Qt(ki,ki));$o.translate(0,0,-3*F),fa=G.map((Pe,Ot)=>{let H=pn(nn,new Un);H.visible=!1;let ye=new Ve($o,rn(new na({color:new et(Pe.color).multiplyScalar(0.6),metalness:0.25,roughness:0.3,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.15}))),ge=new Ve(nh,rn(new na({map:$m(Pe),roughness:0.2,metalness:0,clearcoat:1,clearcoatRoughness:0.03,transparent:!0,envMapIntensity:0.9})));ge.position.z=5.3*F,ye.userData.url=ge.userData.url=Pe.url,H.add(ye,ge);let gt=pn(ht,H.clone(!0));return gt.matrixAutoUpdate=!1,gt.visible=!1,{k:Pe.k,url:Pe.url,grp:H,side:ye,face:ge,mir:gt,a:0,t0:0,popped:!1}}),Gd()}function $m(p){let y=document.createElement("canvas");y.width=y.height=256;let T=y.getContext("2d"),D=Z(y),ie=(Ne)=>{if(T.clearRect(0,0,256,256),T.save(),xe(T,0,0,256,256,60),T.clip(),p.bg.indexOf("gradient")>=0){let Ee=T.createLinearGradient(0,256,256,0);[["#feda75",0],["#fa7e1e",0.25],["#d62976",0.5],["#962fbf",0.75],["#4f5bd5",1]].forEach(([Qe,Ze])=>Ee.addColorStop(Ze,Qe)),T.fillStyle=Ee}else T.fillStyle=p.bg;T.fillRect(0,0,256,256);let je=T.createLinearGradient(0,0,0,256);if(je.addColorStop(0,"rgba(255,255,255,.2)"),je.addColorStop(0.45,"rgba(255,255,255,0)"),je.addColorStop(1,"rgba(0,0,0,.12)"),T.fillStyle=je,T.fillRect(0,0,256,256),Ne){let Ee=p.full?22:58;T.drawImage(Ne,Ee,Ee,256-2*Ee,256-2*Ee)}T.restore(),D.needsUpdate=!0};ie(null);let ce=new Image;return ce.onload=()=>ie(ce),ce.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256" color="'+p.fg+'">'+p.svg+"</svg>"),D}let Km=0,ko=0,xr=0,Uc=0;function va(p=0.55,y=3.1,T=null){if(l||!Bo.length)return;let D=Bo[Km++%Bo.length];if(D.visible=!0,D.position.set(0,-ko,30*F),T)D.material.color.copy(T);else D.material.color.copy(Ct(2));gsap.fromTo(D.scale,{x:He*p,y:He*p,z:He*p},{x:He*y,y:He*y,z:He*y,duration:1.15,ease:"power2.out",overwrite:!0}),gsap.fromTo(D.material,{opacity:0.85},{opacity:0,duration:1.15,ease:"power2.out",overwrite:!0,onComplete:()=>D.visible=!1})}function Fc(){let p=Lc.uW.value;p.set(performance.now()/1000,p.x,p.y,p.z)}function Ed(p=3){if(l||!Is)return;Is.position.y=-ko,gsap.fromTo(Is.scale,{x:1,y:1},{x:He*p,y:He*p,duration:0.6,ease:"power2.out",overwrite:!0}),gsap.fromTo(Is.material,{opacity:0.7},{opacity:0,duration:0.75,ease:"power2.out",overwrite:!0})}let Oc=()=>{if(!l)gsap.fromTo(ot.sweep.uniforms.uS,{value:-0.25},{value:1.25,duration:0.9,ease:"power2.inOut",overwrite:!0})},Gt=new U,os=new U,ya=new U;function Qm(p){xr=Math.max(xr,0.9),va(),Fc(),Oc(),xi(p,150,{speed:420,life:[0.55,1.3],size:[2.2,5.8],pal:["gold","cyan","violet","white"],drag:2.5,grav:90})}function jm(p){if(l)return;let y=st?80:200,T=Math.max(Se,_e);for(let D=0;D<y;D++){let ie=Math.random()*2-1,ce=Math.random()*Math.PI*2,Ne=Math.sqrt(1-ie*ie),je=T*(0.55+Math.random()*0.35),Ee=Ne*Math.cos(ce),Qe=ie,Ze=Ne*Math.sin(ce)*0.5;fr(p.x+Ee*je,p.y+Qe*je,p.z+Ze*je,-Ee*je/0.62,-Qe*je/0.62,-Ze*je/0.62,0.62,(2+Math.random()*2.6)*F,rs[["cyan","violet","white","gold"][D%4]],0,0,1.6,1)}}function eg(p){Ed(3.2),va(0.4,3.6),xr=1.6,gsap.delayedCall(0.14,()=>va(0.3,2.7,fn(2.2))),Fc(),Oc(),xi(p,320,{speed:560,life:[0.8,1.8],size:[2.2,6.5],pal:["gold","cyan","violet","white","pink"],drag:1.9,grav:110,hdr:1.6})}function tg(){[[0,["gold","white"]],[0.45,["cyan","violet"]],[0.9,["pink","gold"]],[1.35,["violet","cyan","white"]]].forEach(([p,y])=>gsap.delayedCall(p,()=>{ya.set((Math.random()-0.5)*Se*0.6,nn.position.y+_e*(0.1+Math.random()*0.22),(Math.random()-0.5)*200),xi(ya,150,{speed:430,life:[1.1,2.1],size:[2.2,5.5],pal:y,drag:1.5,grav:170,hdr:1.6})}))}function Rd(p,y){for(let T=0;T<p;T++){if(Math.random()<0.5)Gt.set((Math.random()<0.5?-1:1)*He/2,(Math.random()-0.5)*ee,(Math.random()-0.5)*me);else Gt.set((Math.random()-0.5)*He,(Math.random()<0.5?-1:1)*ee/2,(Math.random()-0.5)*me);xn.localToWorld(Gt),os.copy(Gt).sub(ya.set(0,nn.position.y-ko,0)).normalize();let D=90+Math.random()*140;fr(Gt.x,Gt.y,Gt.z,os.x*D,os.y*D+30,os.z*D,0.5+Math.random()*0.5,(1.8+Math.random()*2.6)*F,rs[y[Math.random()*y.length|0]],2.5,60,1.5)}}setInterval(()=>{let p=k;if(++z>L[k].b.length)k=(k+1)%L.length,z=6,se=null;if(k!==p)_i();X=performance.now(),Q=0;let y=L[k].b,T=y[z-1][3]>=(y[z-2]||y[z-1])[3];if(!l)gsap.fromTo(ot.price.color,T?{r:0.55,g:1,b:0.8}:{r:1,g:0.55,b:0.65},{r:1,g:1,b:1,duration:0.9,overwrite:!0})},l?4000:700);let Go="“Why did gold go up today?”",Bc=0,Ma=0,Sa=0;function ng(p){if(l){if(un!==Go)un=Go,oi=!1,Gn();return}if(p<Ma){if(oi&&Math.floor(p*10)!==li)li=Math.floor(p*10),Gn(p);return}if(Sa===0){if(un=Go.slice(0,++Bc),oi=!1,Gn(p),Ma=p+0.06,Bc>=Go.length)Sa=1,Ma=p+1.3}else if(Sa===1)oi=!0,Gn(p),Sa=2,Ma=p+2.2;else oi=!1,Bc=0,Sa=0,un="",Gn(p),Ma=p+0.3}let Cd={f:0.62};if(!l)gsap.fromTo(Cd,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function Id(p){if(l)return;Me.msg=p,gsap.killTweensOf(Me),gsap.timeline().to(Me,{e:1,duration:0.6,ease:"back.out(1.7)",onUpdate:()=>Me.dirty=!0}).to(Me,{e:0,duration:0.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>Me.dirty=!0})}if(!l)setInterval(()=>{if(!document.hidden)Id("Gold "+dr)},8000);let Zn=(()=>{let p=r("bearc"),y=p.getContext("2d"),T=Math.min(2,devicePixelRatio||1);if(p.width=96*T,p.height=136*T,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let D=BD.atlas.map((It,bt)=>{if(bt>1&&bt!==5)return{ok:!1};let on={img:new Image,ok:!1};return on.img.onload=()=>on.ok=!0,on.img.src=S+It,on}),ie=(It)=>{let bt=0;while(BD.f[It+bt])bt++;return bt},ce={idle:ie("idle"),happy:ie("happy"),hello:ie("hello"),rw:ie("rw")},Ne=l||!ce.rw?"hello":"rw",je=0,Ee=0,Qe="idle",Ze=null,mt=null,Ft=0,an="";if(Ne==="rw")gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:0.9,onComplete:()=>{Ne="hello",je=0}});function Ht(It){Ee+=It;let bt=Ne==="idle"?10:12;while(Ee>1/bt)if(Ee-=1/bt,++je>=ce[Ne]){if(je=0,Ne!=="rw")Ne=Qe}let on=Ne+je;if(on===an)return;let bn=BD.f[on]||BD.f.idle0,Pn=D[bn[0]];if(!Pn||!Pn.ok)return;an=on,y.setTransform(1,0,0,1,0,0),y.clearRect(0,0,p.width,p.height);let Ln=p.height*0.92/160/(bn[0]===5?BD.rwq||1:1);y.translate(p.width/2,p.height-2*T),y.drawImage(Pn.img,bn[1],bn[2],bn[3],bn[4],-bn[5]*Ln,-bn[6]*Ln,bn[3]*Ln,bn[4]*Ln)}function vn(It){if(It===Ze)return;Ze=It;let bt=r("bub");if(mt)mt.kill();if(!It){gsap.to(bt,{opacity:0,scale:0.7,duration:0.3});return}bt.textContent="",gsap.fromTo(bt,{opacity:0,scale:0.7,y:6},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(1.8)"});let on={n:0};mt=gsap.to(on,{n:It.length,duration:l?0:Math.min(0.9,It.length*0.03),ease:"none",onUpdate:()=>bt.textContent=It.slice(0,Math.round(on.n))})}function Fs(It,bt){if(performance.now()<Ft)return;if(It!==Qe){if(Qe=It,Ne==="idle")Ne=It,je=0}vn(bt)}function qt(It){if(Ne!=="rw")Ne="happy",je=0;if(It)vn(It),Ft=performance.now()+1800}function In(){if(!l)gsap.fromTo(p,{y:0},{y:-12,duration:0.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return p.addEventListener("pointerdown",()=>{qt("Hehe! Tap Join free"),In()}),{frame:Ht,set:Fs,poke:qt,hop:In}})(),zc=r("fx"),Fi=zc.getContext("2d"),vr=[],kc=[0,0],Pd=-9,ba=0,Ld=()=>{let p=Math.min(2,devicePixelRatio||1);zc.width=innerWidth*p,zc.height=innerHeight*p,Fi.setTransform(p,0,0,p,0,0)};Ld(),addEventListener("resize",Ld);function ig(){if(!vr.length)return;Fi.clearRect(0,0,innerWidth,innerHeight);let p=performance.now();for(let y=vr.length-1;y>=0;y--){let T=vr[y],D=(p-T.t)/500;if(D>=1){vr.splice(y,1);continue}let ie=1-(1-D)**3,ce=ie*30,Ne=10*(1-D);Fi.strokeStyle=`rgba(190,230,255,${(1-D)*0.8})`,Fi.lineWidth=1.6,Fi.beginPath(),Fi.moveTo(T.x+Math.cos(T.a)*ce,T.y+Math.sin(T.a)*ce),Fi.lineTo(T.x+Math.cos(T.a)*(ce+Ne),T.y+Math.sin(T.a)*(ce+Ne)),Fi.stroke()}if(!vr.length)Fi.clearRect(0,0,innerWidth,innerHeight)}let Ho=new xc,wa=new de,Dd={s:1},yr=!1,Ta=0,Oi=0,Gc=0,Hc=0,Nd=0,Ud=0,Fd=0,Bi={x:0,y:0,t:-9,s:0};if(!l)addEventListener("pointerdown",(p)=>{for(let D=0;D<8;D++)vr.push({x:p.clientX,y:p.clientY,a:D/8*Math.PI*2,t:performance.now()});kc=[p.clientX/Se,1-(p.clientY-ba)/_e],Pd=performance.now()/1000;let y=new U(p.clientX/Se*2-1,-((p.clientY-ba)/_e)*2+1,0.5).unproject(fe).sub(fe.position).normalize(),T=-fe.position.z/y.z;xi(y.multiplyScalar(T).add(fe.position),26,{speed:240,life:[0.35,0.8],size:[1.8,4],pal:["cyan","violet","white"],grav:60})},{passive:!0});d.addEventListener("pointerdown",(p)=>{yr=!0,Gc=Nd=p.clientX,Ud=p.clientY,Fd=Hc=performance.now(),Oi=0}),addEventListener("pointermove",(p)=>{if(Bi.x=p.clientX,Bi.y=p.clientY-ba,Bi.t=performance.now()/1000,!yr)return;let y=performance.now(),T=p.clientX-Gc;Ta=s(Ta+T*0.45,-160,160),Oi=T*0.45/Math.max(0.008,(y-Hc)/1000),Gc=p.clientX,Hc=y},{passive:!0}),addEventListener("pointercancel",()=>{yr=!1}),addEventListener("pointerup",(p)=>{if(!yr)return;if(yr=!1,Oi=s(Oi,-500,500),Math.hypot(p.clientX-Nd,p.clientY-Ud)<8&&performance.now()-Fd<450){wa.set(p.clientX/Se*2-1,-((p.clientY-ba)/_e)*2+1),Ho.setFromCamera(wa,fe);let y=fa.filter((Ne)=>Ne.grp.visible&&Ne.a>0.6).flatMap((Ne)=>[Ne.side,Ne.face]),T=y.length?Ho.intersectObjects(y,!1)[0]:null;if(T){window.open(T.object.userData.url,"_blank","noopener");return}let D=mr.filter((Ne)=>Ne.grp.visible).map((Ne)=>Ne.card),ie=D.length?Ho.intersectObjects(D,!1)[0]:null;if(ie){window.open(ie.object.userData.url,"_blank","noopener");return}let ce=Fo?Ho.intersectObject(Fo,!1)[0]:null;if(ce&&!l)gsap.fromTo(Dd,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),Id("Join Ice Update · free"),va(0.5,2.2),Oc(),xi(ce.point,40,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80})}});let Aa=new Rn,Wc=!1;function sg(){if(l||!Ui)return;Wc=!0,Ui.visible=!0;let p=Ie-nn.position.y;Td.forEach((y)=>{y.p.set((Math.random()-0.5)*Se*0.95,_e*0.55+Math.random()*_e*0.45,-380+Math.random()*520),y.v.set((Math.random()-0.5)*70,-Math.random()*180,(Math.random()-0.5)*50),y.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),y.w.set((Math.random()-0.5)*9,(Math.random()-0.5)*5,(Math.random()-0.5)*9),y.age=-Math.random()*1.1,y.life=4.2+Math.random()*1.2,y.fy=p})}function rg(p){if(!Wc)return;let y=9*F,T=0;if(Td.forEach((D,ie)=>{let ce=0;if(D.age<D.life){if(T++,D.age+=p,D.age>0){D.v.y-=1350*p,D.p.addScaledVector(D.v,p),D.r.x+=D.w.x*p,D.r.y+=D.w.y*p,D.r.z+=D.w.z*p;let Ne=D.fy+y*0.16;if(D.p.y<Ne){if(D.p.y=Ne,Math.abs(D.v.y)>60)D.v.y=-D.v.y*0.3,D.w.multiplyScalar(0.55);else D.v.y=0;D.v.x*=0.8,D.v.z*=0.8,D.r.x=n(D.r.x,Math.round(D.r.x/Math.PI)*Math.PI,0.2),D.r.z=n(D.r.z,Math.round(D.r.z/Math.PI)*Math.PI,0.2),D.w.x*=0.8,D.w.z*=0.8}ce=y*s((D.life-D.age)/0.6,0,1)}}Aa.position.copy(D.p),Aa.rotation.set(D.r.x,D.r.y,D.r.z),Aa.scale.setScalar(Math.max(ce,0.0001)),Aa.updateMatrix(),Ui.setMatrixAt(ie,Aa.matrix)}),Ui.instanceMatrix.needsUpdate=!0,!T)Wc=!1,Ui.visible=!1}let ag=["h-a","h-b","h-n","h-h","h-d","h-c"].map((p)=>{let y=r(p).querySelector("h1,h2"),T=[];if(window.SplitText&&!l)try{T=new SplitText(y,{type:"words,chars"}).chars}catch(D){}return{id:p,chars:T,on:!1}}),og=(p)=>p.chars.length&&gsap.fromTo(p.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.02,ease:"power3.out",overwrite:!0}),Od=["gold.","lessons.","answers.","brokers."],Vc=0;if(!l)setInterval(()=>{let p=r("rot");if((te["h-a"]??1)<0.5)return;Vc=(Vc+1)%Od.length,gsap.to(p.children,{yPercent:-60,opacity:0,duration:0.3,stagger:0.015,ease:"power2.in",onComplete:()=>{p.innerHTML=Od[Vc].split("").map((y)=>`<span>${y}</span>`).join(""),gsap.from(p.children,{yPercent:60,opacity:0,duration:0.55,stagger:0.03,ease:"power3.out"})}})},3000);let Bd="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function zd(p,y,T=0.6){if(l){p.textContent=y;return}let D=performance.now();cancelAnimationFrame(p._sr);let ie=()=>{let ce=Math.min(1,(performance.now()-D)/(T*1000)),Ne=Math.floor(ce*y.length),je=y.slice(0,Ne);for(let Ee=Ne;Ee<y.length;Ee++)je+=y[Ee]===" "?" ":Bd[Math.random()*Bd.length|0];if(p.textContent=je,ce<1)p._sr=requestAnimationFrame(ie)};ie()}let lg=["c1","c2","c3"].map((p)=>{let y=r(p).querySelector("b");return{id:p,b:y,text:y.textContent,on:!1}}),kd=[...document.querySelectorAll(".mag,.cta a,.endcta a")];if(kd.forEach((p)=>p.classList.add("mag")),!l)addEventListener("pointermove",(p)=>kd.forEach((y)=>{let T=y.getBoundingClientRect(),D=p.clientX-(T.left+T.width/2),ie=p.clientY-(T.top+T.height/2),ce=Math.hypot(D,ie)<100;if(ce||y._mag)y._mag=ce,gsap.to(y,{x:ce?D*0.25:0,y:ce?ie*0.25:0,duration:0.6,ease:"power3.out"})}),{passive:!0});let cg=r("lines"),Xc="http://www.w3.org/2000/svg",Ea=()=>{let p=document.createElementNS(Xc,"g"),y=document.createElementNS(Xc,"line"),T=document.createElementNS(Xc,"circle");return T.setAttribute("r",3.5),p.append(y,T),cg.appendChild(p),{g:p,l:y,c:T,o:-1}},Mr=[Ea(),Ea(),Ea(),Ea(),Ea()];function Sr(p,y,T,D){if(D=Math.round(D*200)/200,D!==p.o)p.o=D,p.g.style.opacity=D;if(D<0.01)return;p.l.setAttribute("x1",y[0].toFixed(1)),p.l.setAttribute("y1",y[1].toFixed(1)),p.l.setAttribute("x2",T[0].toFixed(1)),p.l.setAttribute("y2",T[1].toFixed(1)),p.c.setAttribute("cx",T[0].toFixed(1)),p.c.setAttribute("cy",T[1].toFixed(1))}let hg=(p,y,T)=>[s(y,p.left+8,p.right-8),s(T,p.top+6,p.bottom-6)],br={};function Gd(){["c1","c2","c3","bk","hi"].forEach((p)=>{let y=K(p);br[p]={l:y.offsetLeft,t:y.offsetTop,w:y.offsetWidth}})}let ls=new U;function qc(p,y=0,T=0,D=0){return ls.set(y,T,D),p.localToWorld(ls),ls.project(fe),[(ls.x+1)*0.5*Se,(1-ls.y)*0.5*_e]}function ug(p,y,T){let D=1e9,ie=-1e9,ce=1e9,Ne=-1e9;return[[-y/2,-T/2],[y/2,-T/2],[y/2,T/2],[-y/2,T/2]].forEach(([je,Ee])=>{let Qe=qc(p,je,Ee);D=Math.min(D,Qe[0]),ie=Math.max(ie,Qe[0]),ce=Math.min(ce,Qe[1]),Ne=Math.max(Ne,Qe[1])}),{left:D,right:ie,top:ce,bottom:Ne}}addEventListener("deviceorientation",(p)=>{if(p.gamma==null||l)return;o.tx=s(p.gamma/50,-0.4,0.4),o.ty=s((p.beta-50)/60,-0.4,0.4)},{passive:!0});let Hd=r("band").querySelector("p");if(Hd)Hd.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([p,y,T])=>`<div class="stat"><b data-n="${p}" data-pre="${y}">${y}${p}</b><span>${T}</span></div>`).join("")}</div>`);if(!l&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach((T)=>{let D=+T.dataset.n,ie=T.dataset.pre,ce={v:D===0?100:0};T.textContent=ie+ce.v,ScrollTrigger.create({trigger:T,start:"top 90%",once:!0,onEnter:()=>gsap.to(ce,{v:D,duration:1.8,ease:"power2.out",onUpdate:()=>T.textContent=ie+Math.round(ce.v)})})}),document.querySelectorAll(".band h2").forEach((T)=>{let D=[T];try{D=new SplitText(T,{type:"words"}).words}catch(ie){}gsap.from(D,{yPercent:60,opacity:0,stagger:0.06,duration:0.9,ease:"power3.out",scrollTrigger:{trigger:T,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach((T)=>{let D=[];try{D=new SplitText(T,{type:"words"}).words}catch(ie){}if(D.length)gsap.fromTo(D,{opacity:0.2},{opacity:1,stagger:0.05,ease:"none",scrollTrigger:{trigger:T,start:"top 90%",end:"bottom 55%",scrub:!0}})});let p=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(p,{opacity:0,y:40}),ScrollTrigger.batch(p,{start:"top 92%",onEnter:(T)=>gsap.to(T,{opacity:1,y:0,stagger:0.08,duration:0.9,ease:"power3.out"})});let y=null;addEventListener("pointermove",(T)=>{let D=T.target.closest?T.target.closest(".item,.step,.stat"):null;if(D){let ie=D.getBoundingClientRect(),ce=(T.clientX-ie.left)/ie.width,Ne=(T.clientY-ie.top)/ie.height;D.style.setProperty("--mx",ce*100+"%"),D.style.setProperty("--my",Ne*100+"%"),gsap.to(D,{rotateY:(ce-0.5)*6,rotateX:-(Ne-0.5)*6,duration:0.5,ease:"power2.out",transformPerspective:800})}if(y&&y!==D)gsap.to(y,{rotateY:0,rotateX:0,duration:0.7}),y.style.setProperty("--my","-60%");y=D},{passive:!0})}let Wd=(p)=>`<div class="tr">${p.concat(p).map(([y,T,D])=>`<a href="${D}" target="_blank" rel="noopener sponsored" aria-label="${y}"><img src="${R(T)}" alt="${y}" loading="lazy"></a>`).join("")}</div>`;r("mq1").innerHTML=Wd(f),r("mq2").innerHTML=Wd([...f].reverse());let Vd=r("mq1").firstChild,dg=r("mq2").firstChild,Wo=0,Us=null,Vo=0;addEventListener("resize",()=>{Vo=0,Us=null});function fg(p){if(!Vo)Vo=Vd.scrollWidth/2;let y=Vo;if(!y)return;let T=0.45*p*60;if(Us===null)Us=-y;if(Wo-=T,Wo<-y)Wo+=y;if(Us+=T,Us>0)Us-=y;Vd.style.transform=`translate3d(${Wo.toFixed(1)}px,0,0)`,dg.style.transform=`translate3d(${Us.toFixed(1)}px,0,0)`}ke.innerHTML=b.map(([p],y)=>`<button type="button" aria-label="${p}" data-i="${y}"><span>${p}</span></button>`).join(""),ke.addEventListener("click",(p)=>{let y=p.target.closest("button");if(!y)return;let T=re.offsetTop+(b[+y.dataset.i][1]+0.004)*(re.offsetHeight-innerHeight);if(_)_.scrollTo(T,{duration:2});else scrollTo({top:T,behavior:l?"auto":"smooth"})});let Xd=0,qd=null;Ad();function Yd(){let p=[];ht.traverse((y)=>{if(!y.visible)p.push(y),y.visible=!0});try{h.compile(ht,fe),h.compile(rt,dt)}catch(y){}p.forEach((y)=>y.visible=!1),[cr,hr,Li,O,Re,Je,mn,ai,...ln,We,De,zt.roundA,zt.snowMask,zt.cardFrame,zt.phoneFrame,zt.holoFrame,zt.bar].forEach((y)=>{try{h.initTexture(y)}catch(T){}})}Yd();let Zd=Se,Yc=_e,Jd=0;addEventListener("resize",()=>{Se=pe.clientWidth||innerWidth,_e=pe.clientHeight||innerHeight,h.setSize(Se,_e,!1),Bt.setSize(Se,_e),fe.aspect=Se/_e,fe.updateProjectionMatrix(),tn.uV.value.set(Se*it,_e*it),clearTimeout(Jd),Jd=setTimeout(()=>{if(Math.abs(Se-Zd)>2||Math.abs(_e-Yc)/Yc>0.15)Zd=Se,Yc=_e,Ad(),Yd();else Gd()},250)});function Zc(p){if(it=p,h.setPixelRatio(p),Bt.setPixelRatio(p),Bt.setSize(Se,_e),tn.uV.value.set(Se*p,_e*p),Ts.uniforms.uD.value=p,Ts.uniforms.uRes.value.set(Se*p,_e*p),Cs)Cs.material.uniforms.uD.value=p;if(Ni)Ni.material.uniforms.uS.value=1.6*p;if(Ds)Ds.material.uniforms.uS.value=70*p;if(ci)ci.material.uniforms.uS.value=2.6*F*p}function pg(){if(st=!0,v.enabled=!1,vi)vi.visible=!1;Zc(1)}let Jc=0,$c=0,Xo=0,mg=0;function gg(p){if(/[?&]full\b/.test(location.search))return;if(Jc+=p,++$c<50)return;let y=Jc/$c;if(Jc=0,$c=0,y>0.022222222222222223){if(Xo=0,it>1.01)Zc(Math.max(1,it-0.25));else if(!st&&++mg>=2)pg()}else if(y<0.017543859649122806){if(++Xo>=4&&it<Math.min(Oe,1.75)-0.01)Xo=0,Zc(Math.min(Oe,1.75,it+0.125))}else Xo=0}let Kc=-1,Qc=-1,jc=!1,$d=0,eh=-1,_g=0,Ra=0,Kd=!1,qo=0,th=!1,Yo=-1,Qd=0;e.loop((p)=>{let y=Math.min(0.05,p-($d||p));if($d=p,Kc<0)Kc=p;let T=re.getBoundingClientRect(),D=_e,ie=T.bottom>0;ba=Math.min(0,T.bottom-_e),ig(),Zn.frame(y);let ce=T.bottom>innerHeight*0.5;if(ce!==qd)qd=ce,ke.style.opacity=ce?1:0,ke.style.pointerEvents=ce?"auto":"none";if(T.bottom<innerHeight)fg(y);if(!ie){Zn.set("idle","");return}if(Kd)gg(y);Kd=!0;let Ne=e.prog(re);if(Ra+=(Ne-Ra)*(1-Math.exp(-y*8)),Math.abs(Ne-Ra)<0.00001)Ra=Ne;let je=Ra,Ee=I(je),Qe=i(je,E,w),Ze=t(i(Qe,0,0.14))*(1-t(i(Qe,0.86,1)));if(Q<1){if(Q=s((performance.now()-X)/380,0,1),_g++%3===0||Q>=1)St(Q)}if(ha&&(++Rc%2===0||Q>=1))Ro();if(Me.dirty||Me.e>0.55)nt(p);ng(p),da.scale.x=Math.max(0.001,Cd.f);let mt=p-Kc,Ft=l?1:t(s(mt/1.5,0,1));h.toneMappingExposure=l?0.95:0.12+0.83*t(s(mt/0.5,0,1));let an=l?1:u(i(mt,0.62,1.3),1.5),Ht=l?1:i(mt,0.75,1.15);ot.glow.opacity=l?0:Math.sin(Math.PI*i(mt,0.75,1.5))*0.35;let vn=t(i(Ee,0.04,0.085)),Fs=t(i(Ee,0.105,0.14)),qt=Ee<0.14?180*vn+180*Fs:0,In=t(i(Ee,0.155,0.19))*(1-t(i(Ee,0.27,0.3))),It=t(i(Ee,0.3,0.36))*(1-t(i(Ee,0.55,0.61))),bt=t(i(Ee,0.62,0.67))*(1-t(i(Ee,0.86,0.9))),on=t(i(Ee,0.9,0.95)),bn=l?0:Math.sin(p*0.9)*4,Pn=-18+(l?0:Math.sin(p*0.45)*6)+qt+(l?0:(1-t(i(mt,0.62,1.6)))*120);Pn=n(Pn,0,Math.max(It,bt,on,In)),Pn+=o.x*20*(1-bt);let Ln=n(6,54,It)-o.y*8;Ln=n(Ln,4,Math.max(bt,In));let zi=n(0,-30,It),zn=n(1,0.9,It)*n(1,0.6,bt)*n(1,0.82,In)*n(1,0.86,on)*Math.max(0.001,an)*Dd.s,wn=bn+It*10-bt*D*0.05+In*D*0.1-on*D*0.14+(1-Ft)*20;if(Ze>0){let H=t(i(Qe,0.25,0.82));Ln=n(Ln,56-o.y*6,Ze),Pn=n(Pn,o.x*10,Ze),zi=n(zi,H*35,Ze),zn=n(zn,1.06,Ze),wn=n(wn,D*0.14+bn*0.5,Ze)}if(!yr)Oi+=(-24*Ta-2*Math.sqrt(24)*Oi)*y,Ta+=Oi*y;ko=wn,xn.position.set(0,-wn,0),xn.rotation.set(-Ln*c,(Pn+Ta)*c,-zi*c),xn.scale.setScalar(zn),ot.scan.uniforms.uY.value=1.3-p*0.22%1.3,ot.scan.uniforms.uO.value=Ht;let Wn=p*0.18,cs=l?0:Math.sin(p*1.2)*0.5+0.5;ne.position.set(Math.cos(Wn)*420,160+Math.sin(Wn*0.7)*100,260+Math.sin(Wn)*180),Te.position.set(-Math.cos(Wn*0.8)*420,-60+Math.cos(Wn*0.5)*100,240-Math.sin(Wn*0.8)*180);let hs=Ee>0.35&&Ee<0.57?1:0;ga.material.opacity=(0.5+0.15*cs+Math.max(hs,bt,Ze)*0.2)*Ft,ga.position.y=-wn,ga.scale.setScalar(zn);let wr=nn.position.y-wn-ee/2*zn-Ie;_r.material.opacity=0.65*s(1-wr/260,0.15,1)*Ft,_r.scale.set(zn*(1+wr/400),1,1),xa.material.opacity=(0.8-It*0.3-Ze*0.25)*Ht,zo.material.uniforms.uO.value=Ft*(1-Ze*0.5),Ls.material.opacity=bt*(0.55+0.25*cs),Ls.position.y=-(Xe*0.42+xt*0.7),Ls.scale.setScalar(n(0.4,1,bt)),ma.material.opacity=bt*0.6,ma.position.y=Ls.position.y-0.5,ma.scale.setScalar(n(0.4,1,bt));let Mi=0;for(let H=0;H<b.length;H++)if(je+0.001>=b[H][1])Mi=H;if(Mi!==eh){if(eh>=0&&!l)Zn.hop(),th=!0;[...ke.children].forEach((H,ye)=>{H.classList.toggle("on",ye===Mi),H.classList.toggle("show",ye===Mi)}),clearTimeout(Xd),Xd=setTimeout(()=>ke.querySelectorAll(".show").forEach((H)=>H.classList.remove("show")),1600),eh=Mi}let us=s(1-t(i(Ee,0.02,0.07))+t(i(Ee,0.92,0.97)),0,1)*Ft;Rs.forEach((H)=>{if(H.grp.visible=us>0.01,!H.grp.visible)return;let ye=H.i/Rs.length*Math.PI*2+(l?0:p*0.32*H.sp)+je*6,ge=He*0.98*n(0.45,1,us),gt=Math.sin(ye)*ge,Tt=Math.cos(ye)*ge*0.8,Yt=H.yo+Math.cos(ye)*ge*0.22+Math.sin(p*1.2+H.i)*7*F;H.grp.position.set(gt,-Yt,Tt),H.grp.rotation.set(0,(l?20:p*50+H.i*40)*c,-Math.sin(p+H.i)*12*c),H.grp.scale.setScalar(us)}),Nc.forEach((H)=>{let ye=l?In>0.5?1:0:u(i(Ee,0.18+H.i*0.02,0.215+H.i*0.02)),ge=t(i(Ee,0.265+H.i*0.006,0.295+H.i*0.006)),gt=s(ye*2,0,1)*(1-ge);if(H.a=ye,H.m.visible=gt>0.001,!H.m.visible)return;H.m.material.opacity=gt;let Tt=n(-ee*0.3,-D*0.3+H.i*66*F,ye)-ge*D*0.25,Yt=n(-40,40+(2-H.i)*14,ye)+ge*80;H.m.position.set((H.i-1)*ge*100,-Tt,Yt),H.m.rotation.x=-((1-ye)*-40+ge*12)*c,H.m.scale.setScalar(n(0.35,1,ye))});let Os=0,ds=t(i(Ee,0.62,0.65))*(1-t(i(Ee,0.88,0.91)));xn.updateMatrixWorld();let Tr=Math.abs(xn.matrixWorld.elements[10])/Math.max(0.001,zn),Bs=Ht*(1-ds)*(1-Ze)*s((Tr-0.12)/0.25,0,1);as.forEach((H)=>{let ye=Ee<0.48?u(i(Ee,0.35+(H.i+1)*0.014,0.41+(H.i+1)*0.014)):1-t(i(Ee,0.53,0.57));if(H.i===2)Os=ye;if(H.grp.position.z=N+(0.8+H.i*0.25)*F+Math.max(0,ye)*(H.i+1)*62*F,H.mesh.material.opacity=Bs,H.shadow)H.shadow.material.opacity=s(ye,0,1)*0.5*Bs,H.shadow.scale.setScalar(1+Math.max(0,ye)*0.3)}),ot.bar.opacity=Bs;let fs=i(Ee,0.57,0.61);_a.material.opacity=fs>0&&fs<1?(1-fs)*0.5:0,_a.scale.setScalar((1+fs*0.35)*zn),_a.position.y=-wn,ot.scrA.color.setScalar(Ht),ot.price.opacity=Ht*(1-ds),ot.island.opacity=Ht,ot.scrB.opacity=ds*Ht;let Zo=i(Ee,0.66,0.73),Jo=t(i(Ee,0.85,0.89));if(ot.mini.opacity=ds*s(1-t(i(Ee,0.66,0.7))+Jo,0,1),As)As.material.opacity=Ze*0.7,Es.material.opacity=Ze*0.3,Es.visible=Ze>0.01,Es.position.z=N+8*F+p*0.3%1*Pt,ci.visible=Ze>0.01&&!st,ci.material.uniforms.uOp.value=Ze,ci.material.uniforms.uT.value=p,Oo.forEach((H)=>{let ye=l?Ze>0.5?1:0:u(i(Qe,0.12+H.i*0.018,0.24+H.i*0.018),1.1)*(1-t(i(Qe,0.84,0.95)));if(H.g=ye,H.grp.visible=ye>0.003,H.grp.visible)H.grp.scale.z=Math.max(0.001,ye)});let ps=a(Qe,0.42,0.84,0.04);Fe("hi",ps);let zs=t(i(Ee,0.73,0.85))*315,Ca=Ee>0.655&&Ee<0.895,hi=-1,Ia=-1e9;mr.forEach((H)=>{if(H.grp.visible=Ca,!Ca)return;let ye=(H.i*45-zs)*Math.PI/180,ge=(l?1:u(i(Zo,H.i*0.06,H.i*0.06+0.5)))*(1-Jo),gt=Math.sin(ye)*Xe,Tt=Math.cos(ye)*Xe,Yt=Math.cos(ye)*Xe*0.42+10*F+(l?0:Math.sin(p*1.2+H.i)*2.5*F),Vt=Math.max(0,Math.cos(ye))**4;if(H.grp.position.set(gt*ge,-(Yt*ge-(1-ge)*D*0.02)+Vt*6*F,Tt*ge),H.grp.rotation.set(-(1-ge)*50*c,-Math.sin(ye)*22*ge*c,0),H.grp.scale.setScalar(n(0.25,1+Vt*0.16,ge)),H.card.material.opacity=n(0.2,0.6+0.4*Vt,s(ge,0,1)),H.pulse=(H.pulse||0)*Math.exp(-y*3),H.glow.material.opacity=Vt*s(ge,0,1)*0.55+H.pulse*0.7,Tt*ge>Ia)Ia=Tt*ge,hi=H.i});let ks=a(Ee,0.72,0.86,0.02);if(Fe("bk",ks),ks>0&&hi!==Qc){if(Qc>=0)Yo=hi;if(Qc=hi,zd(r("bkn"),mr[hi].n,0.5),!l)gsap.fromTo("#bkn",{y:8,opacity:0.4},{y:0,opacity:1,duration:0.5,ease:"power3.out",overwrite:!0})}if(Ee>0.935&&!jc)jc=!0,sg(),Zn.poke(),Zn.hop(),va(0.5,3.6),Fc(),Ed(2.4),tg();else if(Ee<0.9)jc=!1;if(rg(y),fe.position.set(0,Ze*90+bt*30,pt()*n(1,1.05,on)*n(1,0.97,Ze)),fe.lookAt(0,-Ze*20+bt*8,0),fe.updateMatrixWorld(),ht.updateMatrixWorld(),vi&&vi.visible)vi.matrix.multiplyMatrices(Do,dn.matrixWorld),vi.updateMatrixWorld(!0);if(Ts.uniforms.uRes.value.set(Se*it,_e*it),ya.set(0,nn.position.y-wn,0),!l){if(qo===0)qo=1,jm(Gt.set(0,nn.position.y,0));if(qo===1&&mt>0.62)qo=2,eg(Gt.set(0,nn.position.y,0))}if(th)th=!1,Qm(ya.set(0,nn.position.y-wn,0));Nc.forEach((H)=>{if((H.a||0)>0.55&&!H.popped&&H.m.visible)H.popped=!0,H.m.getWorldPosition(Gt),xi(Gt,26,{speed:220,life:[0.4,0.9],size:[2,4.5],pal:["cyan","violet","white"],grav:40});else if((H.a||0)<0.1)H.popped=!1});let Gs=Math.abs(qt-Qd)/Math.max(y,0.001);if(Qd=qt,!l&&!st&&Ft>0.9){if(Gs>70)Rd(Math.min(5,Math.round(Gs/110+Math.random())),["cyan","violet","gold"]);if(Math.abs(Oi)>140)Rd(Math.min(4,Math.round(Math.abs(Oi)/160+Math.random())),["cyan","white"])}if(!l&&Ft>0.5){Uc+=y*(st?6:16);while(Uc>=1){Uc-=1;let H=(Math.random()-0.5)*He*2.4,ye=(Math.random()-0.5)*He*1.4-20*F;fr(H,Ie+2,ye,(Math.random()-0.5)*18,38+Math.random()*62,(Math.random()-0.5)*18,1.8+Math.random()*1.4,(1.3+Math.random()*1.9)*F,rs[["cyan","violet","gold","cyan"][Math.random()*4|0]],0.25,-14,1.3)}}let ki=s(Os,0,1)*Bs;if(Ps.material.opacity=ki*0.85,ki>0.01){let H=Ps.geometry.attributes.position.array,ye=0;if(as.forEach((ge)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([gt,Tt])=>{let Yt=gt*ge.w/2,Vt=ge.grp.position.y+Tt*ge.h/2;H[ye++]=Yt,H[ye++]=Vt,H[ye++]=N+0.5*F,H[ye++]=Yt,H[ye++]=Vt,H[ye++]=ge.grp.position.z})}),Ps.geometry.attributes.position.needsUpdate=!0,!st&&ki>0.4){os.set(0,0,1).transformDirection(xn.matrixWorld);for(let ge=0;ge<2;ge++){let gt=as[1+(Math.random()*2|0)],Tt=Math.random()<0.5?-1:1,Yt=Math.random()<0.5?-1:1;Gt.set(Tt*gt.w/2,gt.grp.position.y+Yt*gt.h/2,N+0.5*F),xn.localToWorld(Gt);let Vt=110+Math.random()*80;fr(Gt.x,Gt.y,Gt.z,os.x*Vt,os.y*Vt,os.z*Vt,0.55+Math.random()*0.4,(1.6+Math.random()*1.8)*F,rs.cyan,0,0,1.6)}}}if(bd.forEach((H,ye)=>{let ge=(p*0.45+ye/3)%1;H.visible=Ze>0.01,H.scale.setScalar(0.12+ge*0.95),H.material.opacity=(1-ge)*Ze*0.55}),Oo.forEach((H)=>{if(H.g>0.85&&!H.popped&&H.grp.visible)H.popped=!0,Gt.set(0,0,H.top),H.grp.localToWorld(Gt),xi(Gt,10,{speed:150,life:[0.35,0.7],size:[1.8,3.6],pal:[H.up?"cyan":"pink","white"],grav:30,drag:2.6});else if(H.g<0.1)H.popped=!1}),Yo>=0){let H=mr[Yo];H.card.getWorldPosition(Gt),xi(Gt,34,{speed:260,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:50}),H.pulse=1,Yo=-1}if(bt>0.5&&!st&&!l)for(let H=0;H<2;H++){let ye=Math.random()*Math.PI*2;Gt.set(Math.cos(ye)*Xe*1.2,Ls.position.y,Math.sin(ye)*Xe*1.2),nn.localToWorld(Gt),fr(Gt.x,Gt.y,Gt.z,0,50+Math.random()*60,0,1.2+Math.random()*0.6,(1.8+Math.random()*2)*F,rs[Math.random()<0.7?"cyan":"violet"],0.4,-10,1.4)}if(fa.length){if(on>0.5&&Ft>0.9&&!pa){if(pa=!0,fa.forEach((ge,gt)=>{ge.t0=p+0.2+gt*0.13,ge.popped=!1}),!l)xi(Gt.set(0,nn.position.y-wn,40*F),60,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["instagram","facebook","youtube","whatsapp","telegram"],grav:40})}else if(on<0.2&&pa)pa=!1;let ye=He*0.98;fa.forEach((ge,gt)=>{ge.a=pa?l?1:s((p-ge.t0)/0.75,0,1):Math.max(0,ge.a-y*3);let Tt=ge.a,Yt=l?Tt>0?1:0:u(Tt,1.6),Vt=l?1:t(Tt);if(ge.grp.visible=Yt>0.01,!ge.grp.visible){ge.mir.visible=!1;return}let jn=(l?0:p*0.3)+gt*Math.PI*2/5+0.35,ui=ye*Vt;if(ge.grp.position.set(Math.sin(jn)*ui,-wn+ee*0.05-Math.cos(jn)*ui*0.1+(l?0:Math.sin(p*1.2+gt*1.7)*4*F),Math.cos(jn)*ui*0.9+12*F),ge.grp.rotation.set(l?0:Math.sin(p*0.8+gt)*0.08,-Math.sin(jn)*0.5+(1-Vt)*3.2,l?0:Math.sin(p*0.6+gt*2)*0.05),ge.grp.scale.setScalar(Math.max(Yt,0.001)),Tt>=1&&!ge.popped)ge.popped=!0,ge.grp.getWorldPosition(Gt),xi(Gt,36,{speed:220,life:[0.45,1],size:[2,4.4],pal:[ge.k,ge.k,"white"],grav:50});if(ge.grp.updateMatrixWorld(!0),!st&&vi)ge.mir.visible=!0,ge.mir.matrix.multiplyMatrices(Do,ge.grp.matrixWorld),ge.mir.updateMatrixWorld(!0);else ge.mir.visible=!1})}if(Cs){let H=us>0.01&&!l&&!st,ye=yi;Rs.forEach((ge)=>{if(H){if(ge.grp.getWorldPosition(Gt),ge.hist.unshift([Gt.x,Gt.y,Gt.z]),ge.hist.length>Ns)ge.hist.pop()}else if(ge.hist.length)ge.hist.pop();for(let gt=0;gt<Ns;gt++){let Tt=ge.i*Ns+gt,Yt=ge.hist[gt];if(Yt){ye.p.array[Tt*3]=Yt[0],ye.p.array[Tt*3+1]=Yt[1],ye.p.array[Tt*3+2]=Yt[2];let Vt=1-gt/Ns;ye.s.array[Tt]=(1.5+5*Vt)*F,ye.a.array[Tt]=Vt*Vt*0.55*Math.max(us,0.25)}else ye.a.array[Tt]=0,ye.s.array[Tt]=0}}),ye.p.needsUpdate=!0,ye.s.needsUpdate=!0,ye.a.needsUpdate=!0,Cs.visible=Rs.some((ge)=>ge.hist.length)}Ym(y),gr.material.uniforms.uT.value=p,xr=Math.max(0,xr-y*1.4),gr.material.uniforms.uO.value=Ft*(0.65+0.35*Math.max(bt,on,Ze,In))*(1-It*0.5)+xr*Ft,gr.position.y=-wn,Lc.uT.value=p;let $o=p-Bi.t<0.5;Bi.s=n(Bi.s,$o?1:0,1-Math.exp(-y*6)),wa.set(Bi.x/Se*2-1,-(Bi.y/_e)*2+1),ls.set(wa.x,wa.y,0.5).unproject(fe).sub(fe.position).normalize();let nh=-fe.position.z/ls.z;Ni.material.uniforms.uF.value.copy(fe.position).addScaledVector(ls,nh),Ni.material.uniforms.uFS.value=Bi.s,Ni.material.uniforms.uT.value=p,Ni.material.uniforms.uO.value=Ft,Ds.material.uniforms.uT.value=p,Ds.material.uniforms.uO.value=Ft,Ue("h-a",1-t(i(Ee,0.02,0.06)),-30),Ue("h-b",a(Ee,0.05,0.15)),Ue("h-n",a(Ee,0.19,0.3)),Ue("c1",a(Ee,0.4,0.54)),Ue("c2",a(Ee,0.42,0.54)),Ue("c3",a(Ee,0.44,0.55)),Ue("h-h",a(Qe,0.06,0.92),-16),Ue("h-d",a(Ee,0.64,0.88),-16),Ue("h-c",t(i(Ee,0.93,0.97)));let Pe=Ee>0.95;if(K("h-c")._cta!==Pe)K("h-c")._cta=Pe,r("h-c").querySelectorAll(".endcta,.follow").forEach((H)=>H.style.pointerEvents=Pe?"auto":"none");if(ag.forEach((H)=>{let ye=te[H.id]??0;if(ye>0.05&&!H.on)H.on=!0,og(H);else if(ye<0.01)H.on=!1}),lg.forEach((H)=>{let ye=te[H.id]??0;if(ye>0.05&&!H.on)H.on=!0,zd(H.b,H.text,0.7);else if(ye<0.01)H.on=!1}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([H,ye,ge],gt)=>{let Tt=te[H]??0;if(Tt<0.01)return Sr(Mr[gt],0,0,0);let Yt=br[H],Vt=[ge?Yt.l+Yt.w-34:Yt.l+34,Yt.t+(1-Tt)*16];Sr(Mr[gt],Vt,hg(ug(as[ye].mesh,as[ye].w,as[ye].h),Vt[0],Vt[1]),Tt)}),ks>0.01&&hi>=0){let H=qc(mr[hi].card,0,-xt/2);Sr(Mr[3],[Se/2,br.bk.t-6],[H[0],H[1]+4],ks)}else Sr(Mr[3],0,0,0);if(ps>0.01&&pr&&pr.grp.visible)Sr(Mr[4],[br.hi.l+br.hi.w-12,br.hi.t-4],qc(pr.grp,0,0,pr.top),ps);else Sr(Mr[4],0,0,0);if(T.bottom<innerHeight*0.6)Zn.set("idle","");else if(Ze>0.3)Zn.set("happy","Real gold candles, in 3D!");else if(Ee<0.04)Zn.set("idle",l||mt>3.3?"Hi, I'm Ice! Scroll down":"");else if(In>0.3)Zn.set("happy","Lessons come to your phone");else if(It>0.3)Zn.set("idle","Real prices, real lessons");else if(bt>0.3)Zn.set("happy","Practise on demo first!");else if(Ee>0.92)Zn.set("hello","");else Zn.set("idle","");Fe("hint",Ee<0.02&&mt>1.6?1:0);let Ot=(je*100).toFixed(1)+"%";if(K("prog")._w!==Ot)K("prog")._w=Ot,K("prog").style.width=Ot;tn.uT.value=p,tn.uA.value=Math.max(Os*hs,bt,In*0.6,Ze),tn.uK.value.set(kc[0],kc[1],p-Pd),he.uniforms.uT.value=p,Bt.render(y)})})();})();

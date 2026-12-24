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
(()=>{var Nf="188";var Uf=0,Rh=1,Ff=2;var Ga=1,Of=2,Vr=3,Xr=0,Fn=1,Zn=2,Zi=0,Ha=1,Ot=2,Ch=3,Ih=4,Bf=5;var qr=100,zf=101,kf=102,Gf=103,Hf=104,Wf=200,Vf=201,Xf=202,qf=203,Yf=204,Zf=205,Jf=206,$f=207,Kf=208,Qf=209,jf=210,ep=211,tp=212,np=213,ip=214,sp=0,rp=1,ap=2,Ph=3,op=4,lp=5,cp=6,hp=7,up=0,dp=1,fp=2,Ci=0,Wa=1,Va=2,Xa=3,qa=4,Ya=5,Za=6,Ys=7;var Zs=301,vs=302,Ja=303,$a=304,pp=1000,Dl=1001,mp=1002,ii=1003,Nl=1004;var Lh=1005;var Jn=1006,gp=1007;var Yr=1008;var _i=1009,_p=1010,xp=1011,Ka=1012,Dh=1013,ys=1014,Ii=1015,An=1016,Nh=1017,Uh=1018,Js=1020,vp=35902,yp=35899,Mp=1021,Sp=1022,Ji=1023,$s=1026,$i=1027,bp=1028,Fh=1029,Ks=1030,Oh=1031;var Bh=1033,Ul=33776,Fl=33777,Ol=33778,Bl=33779,zh=35840,kh=35841,Gh=35842,Hh=35843,Wh=36196,Vh=37492,Xh=37496,qh=37488,Yh=37489,zl=37490,Zh=37491,Jh=37808,$h=37809,Kh=37810,Qh=37811,jh=37812,eu=37813,tu=37814,nu=37815,iu=37816,su=37817,ru=37818,au=37819,ou=37820,lu=37821,cu=36492,hu=36494,uu=36495,du=36283,fu=36284,kl=36285,pu=36286;var mu=0,wp=1,Qs="",Qa="srgb",gu="srgb-linear",_u="linear",Xt="srgb";var Tp=512,Ap=513,Ep=514,xu=515,Rp=516,Cp=517,vu=518,yu=519;var Zr=35048;var Mu="300 es",Su=2000;function rg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var ag={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")ag.Float16Array=Float16Array;function og(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Oa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ip(){let e=Oa("canvas");return e.style.display="block",e}var Xd={},Hr=null;function bu(...e){let t="THREE."+e.shift();if(Hr)Hr("log",t,...e);else console.log(t,...e)}function Pp(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ut(...e){e=Pp(e);let t="THREE."+e.shift();if(Hr)Hr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ht(...e){e=Pp(e);let t="THREE."+e.shift();if(Hr)Hr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ai(...e){let t=e.join(" ");if(t in Xd)return;Xd[t]=!0,ut(...e)}function Lp(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Dp={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ki{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,Rl=180/Math.PI;function Jr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[e&255]+Nn[e>>8&255]+Nn[e>>16&255]+Nn[e>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[n&63|128]+Nn[n>>8&255]+"-"+Nn[n>>16&255]+Nn[n>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function At(e,t,n){return Math.max(t,Math.min(n,e))}function lg(e,t){return(e%t+t)%t}function Jc(e,t,n){return(1-n)*e+n*t}function Gl(e){return Math.pow(2,Math.floor(Math.log2(e)))}function wu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cg(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=wu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function hg(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=wu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class de{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],g=s[r+2],_=s[r+3];if(u!==_||o!==d||l!==h||c!==g){let S=o*d+l*h+c*g+u*_;if(S<0)d=-d,h=-h,g=-g,_=-_,S=-S;let f=1-a;if(S<0.9995){let m=Math.acos(S),E=Math.sin(m);f=Math.sin(f*m)/E,a=Math.sin(a*m)/E,o=o*f+d*a,l=l*f+h*a,c=c*f+g*a,u=u*f+_*a}else{o=o*f+d*a,l=l*f+h*a,c=c*f+g*a,u=u*f+_*a;let m=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=m,l*=m,c*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],d=s[r+1],h=s[r+2],g=s[r+3];return e[t]=a*g+c*u+o*h-l*d,e[t+1]=o*g+c*d+l*u-a*h,e[t+2]=l*g+c*h+a*d-o*u,e[t+3]=c*g-a*u-o*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),d=o(n/2),h=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"YXZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"ZXY":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"ZYX":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"YZX":this._x=d*c*u+l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u-d*h*g;break;case"XZY":this._x=d*c*u-l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u+d*h*g;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],d=n+a+u;if(d>0){let h=0.5/Math.sqrt(d+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var $c=new D,qd=new Qi;class _t{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],g=n[8],_=i[0],S=i[3],f=i[6],m=i[1],E=i[4],A=i[7],w=i[2],C=i[5],I=i[8];return s[0]=r*_+a*m+o*w,s[3]=r*S+a*E+o*C,s[6]=r*f+a*A+o*I,s[1]=l*_+c*m+u*w,s[4]=l*S+c*E+u*C,s[7]=l*f+c*A+u*I,s[2]=d*_+h*m+g*w,s[5]=d*S+h*E+g*C,s[8]=d*f+h*A+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,d=a*o-c*s,h=l*s-r*o,g=t*u+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*l-c*n)*_,e[2]=(a*n-i*r)*_,e[3]=d*_,e[4]=(c*t-i*o)*_,e[5]=(i*s-a*t)*_,e[6]=h*_,e[7]=(n*o-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Kc=new _t,Yd=new _t().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Zd=new _t().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ug(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Rt=ug();function qi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Gr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Er;class Tu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Er===void 0)Er=Oa("canvas");Er.width=e.width,Er.height=e.height;let i=Er.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=qi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(qi(t[n]/255)*255);else t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var dg=0;class ja{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Qc(i[r].image));else s.push(Qc(i[r]))}else s=Qc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Qc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Tu.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return ut("Texture: Unable to serialize Texture."),{}}var fg=0,jc=new D;class Mn extends Ki{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Mn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Jr(),this.name="",this.source=new ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=300;Mn.DEFAULT_ANISOTROPY=1;class Jt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],u=o[8],d=o[1],h=o[5],g=o[9],_=o[2],S=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(u-_)<0.01&&Math.abs(g-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(u+_)<0.1&&Math.abs(g+S)<0.1&&Math.abs(l+h+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,A=(h+1)/2,w=(f+1)/2,C=(c+d)/4,I=(u+_)/4,p=(g+S)/4;if(E>A&&E>w)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=C/n,s=I/n;else if(A>w)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=C/i,s=p/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=I/s,i=p/s;return this.set(n,i,s,t),this}let m=Math.sqrt((S-g)*(S-g)+(u-_)*(u-_)+(d-c)*(d-c));if(Math.abs(m)<0.001)m=1;return this.x=(S-g)/m,this.y=(u-_)/m,this.z=(d-c)/m,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Au extends Ki{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Mn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ja(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends Au{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Hl extends Mn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eu extends Mn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Dt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,u,d,h,g,_,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,d,h,g,_,S)}set(e,t,n,i,s,r,a,o,l,c,u,d,h,g,_,S){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=u,f[14]=d,f[3]=h,f[7]=g,f[11]=_,f[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),r=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*c,h=r*u,g=a*c,_=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=h+g*l,t[5]=d-_*l,t[9]=-a*o,t[2]=_-d*l,t[6]=g+h*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,h=o*u,g=l*c,_=l*u;t[0]=d+_*a,t[4]=g*a-h,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=h*a-g,t[6]=_+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,h=o*u,g=l*c,_=l*u;t[0]=d-_*a,t[4]=-r*u,t[8]=g+h*a,t[1]=h+g*a,t[5]=r*c,t[9]=_-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,h=r*u,g=a*c,_=a*u;t[0]=o*c,t[4]=g*l-h,t[8]=d*l+_,t[1]=o*u,t[5]=_*l+d,t[9]=h*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,h=r*l,g=a*o,_=a*l;t[0]=o*c,t[4]=_-d*u,t[8]=g*u+h,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*o,h=r*l,g=a*o,_=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=d*u+_,t[5]=r*c,t[9]=h*u-g,t[2]=g*u-h,t[6]=a*c,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pg,e,mg)}lookAt(e,t,n){let i=this.elements;if(ti.subVectors(e,t),ti.lengthSq()===0)ti.z=1;if(ti.normalize(),ms.crossVectors(n,ti),ms.lengthSq()===0){if(Math.abs(n.z)===1)ti.x+=0.0001;else ti.z+=0.0001;ti.normalize(),ms.crossVectors(n,ti)}return ms.normalize(),qo.crossVectors(ti,ms),i[0]=ms.x,i[4]=qo.x,i[8]=ti.x,i[1]=ms.y,i[5]=qo.y,i[9]=ti.y,i[2]=ms.z,i[6]=qo.z,i[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],g=n[2],_=n[6],S=n[10],f=n[14],m=n[3],E=n[7],A=n[11],w=n[15],C=i[0],I=i[4],p=i[8],b=i[12],L=i[1],k=i[5],O=i[9],X=i[13],G=i[2],z=i[6],K=i[10],ie=i[14],V=i[3],ae=i[7],Z=i[11],ee=i[15];return s[0]=r*C+a*L+o*G+l*V,s[4]=r*I+a*k+o*z+l*ae,s[8]=r*p+a*O+o*K+l*Z,s[12]=r*b+a*X+o*ie+l*ee,s[1]=c*C+u*L+d*G+h*V,s[5]=c*I+u*k+d*z+h*ae,s[9]=c*p+u*O+d*K+h*Z,s[13]=c*b+u*X+d*ie+h*ee,s[2]=g*C+_*L+S*G+f*V,s[6]=g*I+_*k+S*z+f*ae,s[10]=g*p+_*O+S*K+f*Z,s[14]=g*b+_*X+S*ie+f*ee,s[3]=m*C+E*L+A*G+w*V,s[7]=m*I+E*k+A*z+w*ae,s[11]=m*p+E*O+A*K+w*Z,s[15]=m*b+E*X+A*ie+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],d=e[10],h=e[14],g=e[3],_=e[7],S=e[11],f=e[15],m=o*h-l*d,E=a*h-l*u,A=a*d-o*u,w=r*h-l*c,C=r*d-o*c,I=r*u-a*c;return t*(_*m-S*E+f*A)-n*(g*m-S*w+f*C)+i*(g*E-_*w+f*I)-s*(g*A-_*C+S*I)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],d=e[10],h=e[11],g=e[12],_=e[13],S=e[14],f=e[15],m=t*a-n*r,E=t*o-i*r,A=t*l-s*r,w=n*o-i*a,C=n*l-s*a,I=i*l-s*o,p=c*_-u*g,b=c*S-d*g,L=c*f-h*g,k=u*S-d*_,O=u*f-h*_,X=d*f-h*S,G=m*X-E*O+A*k+w*L-C*b+I*p;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/G;return e[0]=(a*X-o*O+l*k)*z,e[1]=(i*O-n*X-s*k)*z,e[2]=(_*I-S*C+f*w)*z,e[3]=(d*C-u*I-h*w)*z,e[4]=(o*L-r*X-l*b)*z,e[5]=(t*X-i*L+s*b)*z,e[6]=(S*A-g*I-f*E)*z,e[7]=(c*I-d*A+h*E)*z,e[8]=(r*O-a*L+l*p)*z,e[9]=(n*L-t*O-s*p)*z,e[10]=(g*C-_*A+f*m)*z,e[11]=(u*A-c*C-h*m)*z,e[12]=(a*b-r*k-o*p)*z,e[13]=(t*k-n*b+i*p)*z,e[14]=(_*E-g*w-S*m)*z,e[15]=(c*w-u*E+d*m)*z,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,d=s*l,h=s*c,g=s*u,_=r*c,S=r*u,f=a*u,m=o*l,E=o*c,A=o*u,{x:w,y:C,z:I}=n;return i[0]=(1-(_+f))*w,i[1]=(h+A)*w,i[2]=(g-E)*w,i[3]=0,i[4]=(h-A)*C,i[5]=(1-(d+f))*C,i[6]=(S+m)*C,i[7]=0,i[8]=(g+E)*I,i[9]=(S-m)*I,i[10]=(1-(d+_))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Rr.set(i[0],i[1],i[2]).length(),a=Rr.set(i[4],i[5],i[6]).length(),o=Rr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;fi.copy(this);let l=1/r,c=1/a,u=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=c,fi.elements[5]*=c,fi.elements[6]*=c,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),g,_;if(o)g=s/(r-s),_=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),g,_;if(o)g=1/(r-s),_=r/(r-s);else if(a===2000)g=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Rr=new D,fi=new Dt,pg=new D(0,0,0),mg=new D(1,1,1),ms=new D,qo=new D,ti=new D,Jd=new Dt,$d=new Qi;class Yi{constructor(e=0,t=0,n=0,i=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],d=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(At(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-At(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(At(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(At(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-At(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class eo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var gg=0,Kd=new D,Cr=new Qi,Gi=new Dt,Yo=new D,Ea=new D,_g=new D,xg=new Qi,Qd=new D(1,0,0),jd=new D(0,1,0),ef=new D(0,0,1),tf={type:"added"},vg={type:"removed"},Ir={type:"childadded",child:null},eh={type:"childremoved",child:null},th=!0,nh=!0;class Rn extends Ki{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();let e=new D,t=new Yi,n=new Qi,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new _t}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=th,this.matrixWorldAutoUpdate=nh,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(Qd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Yo.copy(e);else Yo.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Gi.lookAt(Ea,Yo,this.up);else Gi.lookAt(Yo,Ea,this.up);if(this.quaternion.setFromRotationMatrix(Gi),i)Gi.extractRotation(i.matrixWorld),Cr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Cr.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ht("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null;else ht("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(vg),eh.child=e,this.dispatchEvent(eh),eh.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld);return e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,_g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),d=r(e.skeletons),h=r(e.animations),g=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh=e}}Rn.DEFAULT_UP=new D(0,1,0);class Wn extends Rn{constructor(){super();this.isGroup=!0,this.type="Group"}}var yg={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let S=t.getJointPose(_,n),f=this._getHandJoint(l,_);if(S!==null)f.matrix.fromArray(S.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=S.radius;f.visible=S!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=0.02,g=0.005;if(l.inputState.pinching&&d>h+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=h-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(yg)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function ih(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Rt.workingColorSpace){if(e=lg(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ih(r,s,e+0.3333333333333333),this.g=ih(r,s,e),this.b=ih(r,s,e-0.3333333333333333)}return Rt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ut("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Np[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else ut("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Rt.workingToColorSpace(Un.copy(this),e),Math.round(At(Un.r*255,0,255))*65536+Math.round(At(Un.g*255,0,255))*256+Math.round(At(Un.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Un.copy(this),t);let{r:n,g:i,b:s}=Un,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e="srgb"){Rt.workingToColorSpace(Un.copy(this),e);let{r:t,g:n,b:i}=Un;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(pi),e.getHSL(ks),pi.s===0)pi.h=ks.h;if(ks.s===0)ks.h=pi.h;let n=Jc(pi.h,ks.h,t),i=Jc(pi.s,ks.s,t),s=Jc(pi.l,ks.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Un=new je;je.NAMES=Np;class $r extends Rn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var mi=new D,Hi=new D,sh=new D,Wi=new D,Pr=new D,Lr=new D,nf=new D,rh=new D,ah=new D,oh=new D,lh=new Jt,ch=new Jt,hh=new Jt;class Ai{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mi.subVectors(e,t),i.cross(mi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){mi.subVectors(i,t),Hi.subVectors(n,t),sh.subVectors(e,t);let r=mi.dot(mi),a=mi.dot(Hi),o=mi.dot(sh),l=Hi.dot(Hi),c=Hi.dot(sh),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*o-a*c)*d,g=(r*c-a*o)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Wi)===null)return!1;return Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Wi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Wi.x),o.addScaledVector(r,Wi.y),o.addScaledVector(a,Wi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(lh,s.x),r.addScaledVector(ch,s.y),r.addScaledVector(hh,s.z),r}static isFrontFacing(e,t,n,i){return mi.subVectors(n,t),Hi.subVectors(e,t),mi.cross(Hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),mi.cross(Hi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ai.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Pr.subVectors(i,n),Lr.subVectors(s,n),rh.subVectors(e,n);let o=Pr.dot(rh),l=Lr.dot(rh);if(o<=0&&l<=0)return t.copy(n);ah.subVectors(e,i);let c=Pr.dot(ah),u=Lr.dot(ah);if(c>=0&&u<=c)return t.copy(i);let d=o*u-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Pr,r);oh.subVectors(e,s);let h=Pr.dot(oh),g=Lr.dot(oh);if(g>=0&&h<=g)return t.copy(s);let _=h*l-o*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Lr,a);let S=c*g-h*u;if(S<=0&&u-c>=0&&h-g>=0)return nf.subVectors(s,i),a=(u-c)/(u-c+(h-g)),t.copy(i).addScaledVector(nf,a);let f=1/(S+_+d);return r=_*f,a=d*f,t.copy(n).addScaledVector(Pr,r).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ji{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,gi);else gi.fromBufferAttribute(s,r);gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Zo.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Zo.copy(n.boundingBox)}Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ra),Jo.subVectors(this.max,Ra),Dr.subVectors(e.a,Ra),Nr.subVectors(e.b,Ra),Ur.subVectors(e.c,Ra),!uh(Mg,Dr,Nr,Ur,Jo))return!1;gs.subVectors(Nr,Dr),_s.subVectors(Ur,Nr),Gs.subVectors(Dr,Ur);let t=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Gs.z,Gs.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Gs.z,0,-Gs.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Gs.y,Gs.x,0];if(!uh(t,Dr,Nr,Ur,Jo))return!1;return $o.crossVectors(gs,_s),t=[$o.x,$o.y,$o.z],uh(t,Dr,Nr,Ur,Jo)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(gi).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Vi=[new D,new D,new D,new D,new D,new D,new D,new D],gi=new D,Zo=new ji,Dr=new D,Nr=new D,Ur=new D,gs=new D,_s=new D,Gs=new D,Ra=new D,Jo=new D,$o=new D,Hs=new D,Mg=[1,0,0,0,1,0,0,0,1];function uh(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Hs.fromArray(e,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=t.dot(Hs),c=n.dot(Hs),u=i.dot(Hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var _n=new D,Ko=new de,Sg=0;class Ri extends Ki{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?wu(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hg(e,this.array)}}class Wl extends Ri{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vl extends Ri{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends Ri{constructor(e,t,n){super(new Float32Array(e),t,n)}}var bg=new ji,Ca=new D,dh=new D;class es{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else bg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Ca,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(dh)),this.expandByPoint(Ca.copy(e.center).sub(dh));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var wg=0,ri=new Dt,fh=new Rn,Fr=new D,ni=new ji,Ia=new ji,bi=new D,Qo=new D,jo=new D;class $t extends Ki{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((rg(e))?Vl:Wl)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new _t().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ji;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(ni.setFromBufferAttribute(s),this.morphTargetsRelative)Qo.addVectors(this.boundingBox.min,ni.min),jo.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Qo),this.boundingBox.expandByPoint(jo);else this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new es;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Ia.setFromBufferAttribute(a),this.morphTargetsRelative)Qo.addVectors(ni.min,Ia.min),jo.addVectors(ni.max,Ia.max),ni.expandByPoint(Qo),ni.expandByPoint(jo);else ni.expandByPoint(Ia.min),ni.expandByPoint(Ia.max)}ni.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)bi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(bi));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(bi.fromBufferAttribute(a,l),o)Fr.fromBufferAttribute(e,l),bi.add(Fr);i=Math.max(i,n.distanceToSquared(bi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ri(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new D,o[b]=new D;let c=new D,u=new D,d=new D,h=new de,g=new de,_=new de,S=new D,f=new D;function m(b,L,k){l[b]=l[L]=l[k]=1,c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,k),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,L),_.fromBufferAttribute(s,k),u.sub(c),d.sub(c),g.sub(h),_.sub(h);let O=1/(g.x*_.y-_.x*g.y);if(!isFinite(O))return;S.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(O),f.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(O),a[b].add(S),a[L].add(S),a[k].add(S),o[b].add(f),o[L].add(f),o[k].add(f)}let E=this.groups;if(E.length===0)E=[{start:0,count:e.count}];for(let b=0,L=E.length;b<L;++b){let k=E[b],{start:O,count:X}=k;for(let G=O,z=Math.min(e.count,O+X);G<z;G+=3)m(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let A=new D,w=new D,C=new D,I=new D;function p(b){C.fromBufferAttribute(i,b),I.copy(C);let L=a[b];if(A.copy(L),A.sub(C.multiplyScalar(C.dot(L))).normalize(),A.lengthSq()===0){if(Math.abs(I.x)<0.9)A.set(1,0,0);else A.set(0,1,0);A.crossVectors(I,A).normalize()}w.crossVectors(I,L);let O=w.dot(o[b])<0?-1:1;r.setXYZW(b,A.x,A.y,A.z,O)}for(let b=0,L=n.count;b<L;++b)if(l[b])p(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ri(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),_=e.getX(d+1),S=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,d=new l.constructor(o.length*c),h=0,g=0;for(let _=0,S=o.length;_<S;_++){if(a.isInterleavedBufferAttribute)h=o[_]*a.data.stride+a.offset;else h=o[_]*c;for(let f=0;f<c;f++)d[g++]=l[h++]}return new Ri(d,c,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new $t,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=e(d,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var ph=new D,Tg=new D,Ag=new _t;class Ti{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ph.subVectors(n,t).cross(Tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ph),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ag.getNormalMatrix(e),i=this.coplanarPoint(ph).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Eg=0;class ts extends Ki{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new je().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Ti().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new de().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Xi=new D,mh=new D,el=new D,tl=new D;class Kr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){mh.copy(e).add(t).multiplyScalar(0.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(mh);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(el),a=tl.dot(this.direction),o=-tl.dot(el),l=tl.lengthSq(),c=Math.abs(1-r*r),u,d,h,g;if(c>0)if(u=r*o-a,d=r*a-o,g=s*c,u>=0)if(d>=-g)if(d<=g){let _=1/c;u*=_,d*=_,h=u*(u+r*d+2*a)+d*(r*u+d+2*o)+l}else d=s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else d=-s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else if(d<=-g)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else if(d<=g)u=0,d=Math.min(Math.max(-s,-o),s),h=d*(d+2*o)+l;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(mh).addScaledVector(el,d);return h}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u;else a=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-r.x,d=e.y-r.y,h=e.z-r.z,g=t.x-r.x,_=t.y-r.y,S=t.z-r.z,f=n.x-r.x,m=n.y-r.y,E=n.z-r.z,A=Math.abs(o),w=Math.abs(l),C=Math.abs(c),I,p,b,L,k,O,X,G,z,K,ie,V;if(A>=w&&A>=C)if(b=o,O=u,z=g,V=f,o>=0)I=l,p=c,L=d,k=h,X=_,G=S,K=m,ie=E;else I=c,p=l,L=h,k=d,X=S,G=_,K=E,ie=m;else if(w>=C)if(b=l,O=d,z=_,V=m,l>=0)I=c,p=o,L=h,k=u,X=S,G=g,K=E,ie=f;else I=o,p=c,L=u,k=h,X=g,G=S,K=f,ie=E;else if(b=c,O=h,z=S,V=E,c>=0)I=o,p=l,L=u,k=d,X=g,G=_,K=f,ie=m;else I=l,p=o,L=d,k=u,X=_,G=g,K=m,ie=f;if(b===0)return null;let ae=I/b,Z=p/b,ee=1/b,Be=L-ae*O,Pe=k-Z*O,se=X-ae*z,pe=G-Z*z,me=K-ae*V,xe=ie-Z*V,Je=me*pe-xe*se,ve=Be*xe-Pe*me,mt=se*Pe-pe*Be;if(i){if(Je<0||ve<0||mt<0)return null}else if((Je<0||ve<0||mt<0)&&(Je>0||ve>0||mt>0))return null;let B=Je+ve+mt;if(B===0)return null;let we=ee*(Je*O+ve*z+mt*V);if(B>0?we<0:we>0)return null;return this.at(we/B,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt extends ts{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var sf=new Dt,Ws=new Kr,nl=new es,rf=new D,il=new D,sl=new D,rl=new D,af=new D,of=new D,lf=new D,al=new de,ol=new de,ll=new de,gh=new Jt,cl=new Jt,cf=new D,hl=new D;class We extends Rn{constructor(e=new $t,t=new Nt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){cl.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(gh.fromBufferAttribute(r[l],t),a)cl.addScaledVector(gh,u);else cl.addScaledVector(gh.sub(n),u)}n.add(cl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(nl.copy(n.boundingSphere),nl.applyMatrix4(s),Ws.copy(e.ray).recast(e.near),nl.containsPoint(Ws.origin)===!1){if(Ws.intersectSphere(nl,rf)===null)return;if(Ws.origin.distanceToSquared(rf)>(e.far-e.near)**2)return}if(sf.copy(s).invert(),Ws.copy(e.ray).applyMatrix4(sf),n.boundingBox!==null){if(Ws.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Ws)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let S=d[g],f=r[S.materialIndex],m=Math.max(S.start,h.start),E=Math.min(a.count,Math.min(S.start+S.count,h.start+h.count));for(let A=m,w=E;A<w;A+=3){let C=a.getX(A),I=a.getX(A+1),p=a.getX(A+2);if(i=ul(this,f,e,n,l,c,u,C,I,p),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let S=g,f=_;S<f;S+=3){let m=a.getX(S),E=a.getX(S+1),A=a.getX(S+2);if(i=ul(this,r,e,n,l,c,u,m,E,A),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let S=d[g],f=r[S.materialIndex],m=Math.max(S.start,h.start),E=Math.min(o.count,Math.min(S.start+S.count,h.start+h.count));for(let A=m,w=E;A<w;A+=3){let C=A,I=A+1,p=A+2;if(i=ul(this,f,e,n,l,c,u,C,I,p),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let S=g,f=_;S<f;S+=3){let m=S,E=S+1,A=S+2;if(i=ul(this,r,e,n,l,c,u,m,E,A),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function Rg(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;hl.copy(o),hl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hl);if(c<n.near||c>n.far)return null;return{distance:c,point:hl.clone(),object:e}}function ul(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,il),e.getVertexAttribute("position",l,sl),e.getVertexAttribute("position",c,rl);let u=Rg(e,t,n,i,il,sl,rl,cf);if(u){let d=new D;if(Ai.getBarycoord(cf,il,sl,rl,d),s)e.getVertexAttribute("uv",o,al),e.getVertexAttribute("uv",l,ol),e.getVertexAttribute("uv",c,ll),u.uv=new de().addScaledVector(al,d.x).addScaledVector(ol,d.y).addScaledVector(ll,d.z);if(r)e.getVertexAttribute("uv1",o,al),e.getVertexAttribute("uv1",l,ol),e.getVertexAttribute("uv1",c,ll),u.uv1=new de().addScaledVector(al,d.x).addScaledVector(ol,d.y).addScaledVector(ll,d.z);if(a){if(e.getVertexAttribute("normal",o,af),e.getVertexAttribute("normal",l,of),e.getVertexAttribute("normal",c,lf),u.normal=new D().addScaledVector(af,d.x).addScaledVector(of,d.y).addScaledVector(lf,d.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new D,materialIndex:0};Ai.getNormal(il,sl,rl,h.normal),u.face=h,u.barycoord=d}return u}class Xl extends Mn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,u,d){super(null,r,a,o,l,c,i,s,u,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cl extends Ri{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Or=new Dt,hf=new Dt,dl=[],uf=new ji,Cg=new Dt,Pa=new We,La=new es;class ql extends We{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cg)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new ji;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),uf.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new es;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),La.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(La.copy(this.boundingSphere),La.applyMatrix4(n),e.ray.intersectsSphere(La)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Or),hf.multiplyMatrices(n,Or),Pa.matrixWorld=hf,Pa.raycast(e,dl);for(let r=0,a=dl.length;r<a;r++){let o=dl[r];o.instanceId=s,o.object=this,t.push(o)}dl.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Xl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Vs=new es,Ig=new de(0.5,0.5),fl=new D;class Xs{constructor(e=new Ti,t=new Ti,n=new Ti,i=new Ti,s=new Ti,r=new Ti){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],g=s[8],_=s[9],S=s[10],f=s[11],m=s[12],E=s[13],A=s[14],w=s[15];if(i[0].setComponents(l-r,h-c,f-g,w-m).normalize(),i[1].setComponents(l+r,h+c,f+g,w+m).normalize(),i[2].setComponents(l+a,h+u,f+_,w+E).normalize(),i[3].setComponents(l-a,h-u,f-_,w-E).normalize(),n)i[4].setComponents(o,d,S,A).normalize(),i[5].setComponents(l-o,h-d,f-S,w-A).normalize();else if(i[4].setComponents(l-o,h-d,f-S,w-A).normalize(),t===2000)i[5].setComponents(l+o,h+d,f+S,w+A).normalize();else if(t===2001)i[5].setComponents(o,d,S,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=Ig.distanceTo(e.center);return Vs.radius=0.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(fl.x=i.normal.x>0?e.max.x:e.min.x,fl.y=i.normal.y>0?e.max.y:e.min.y,fl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var df=new Dt;class Yl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(df.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Xs;n[i].setFromProjectionMatrix(df,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Xs;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Yl().copy(this)}}class Qr extends ts{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Il=new D,Pl=new D,ff=new Dt,Da=new Kr,pl=new es,_h=new D,pf=new D;class Ru extends Rn{constructor(e=new $t,t=new Qr){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Il.fromBufferAttribute(t,i-1),Pl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Il.distanceTo(Pl);e.setAttribute("lineDistance",new it(n,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(pl.copy(n.boundingSphere),pl.applyMatrix4(i),pl.radius+=s,e.ray.intersectsSphere(pl)===!1)return;ff.copy(i).invert(),Da.copy(e.ray).applyMatrix4(ff);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let _=h,S=g-1;_<S;_+=l){let f=c.getX(_),m=c.getX(_+1),E=ml(this,e,Da,o,f,m,_);if(E)t.push(E)}if(this.isLineLoop){let _=c.getX(g-1),S=c.getX(h),f=ml(this,e,Da,o,_,S,g-1);if(f)t.push(f)}}else{let h=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=h,S=g-1;_<S;_+=l){let f=ml(this,e,Da,o,_,_+1,_);if(f)t.push(f)}if(this.isLineLoop){let _=ml(this,e,Da,o,g-1,h,g-1);if(_)t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ml(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(Il.fromBufferAttribute(o,s),Pl.fromBufferAttribute(o,r),n.distanceSqToSegment(Il,Pl,_h,pf)>i)return;_h.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_h);if(c<t.near||c>t.far)return;return{distance:c,point:pf.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var mf=new D,gf=new D;class no extends Ru{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)mf.fromBufferAttribute(t,i),gf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mf.distanceTo(gf);e.setAttribute("lineDistance",new it(n,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cu extends ts{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var _f=new Dt,bh=new Kr,gl=new es,_l=new D;class Ms extends Rn{constructor(e=new $t,t=new Cu){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(gl.copy(n.boundingSphere),gl.applyMatrix4(i),gl.radius+=s,e.ray.intersectsSphere(gl)===!1)return;_f.copy(i).invert(),bh.copy(e.ray).applyMatrix4(_f);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let g=d,_=h;g<_;g++){let S=l.getX(g);_l.fromBufferAttribute(u,S),xf(_l,S,o,i,e,t,this)}}else{let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let g=d,_=h;g<_;g++)_l.fromBufferAttribute(u,g),xf(_l,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xf(e,t,n,i,s,r,a){let o=bh.distanceSqToPoint(e);if(o<n){let l=new D;bh.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Zl extends Mn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jl extends Mn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ss extends Mn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ja(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class $l extends Ss{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kl extends Mn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $n extends $t{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2));function g(_,S,f,m,E,A,w,C,I,p,b){let L=A/I,k=w/p,O=A/2,X=w/2,G=C/2,z=I+1,K=p+1,ie=0,V=0,ae=new D;for(let Z=0;Z<K;Z++){let ee=Z*k-X;for(let Be=0;Be<z;Be++){let Pe=Be*L-O;ae[_]=Pe*m,ae[S]=ee*E,ae[f]=G,l.push(ae.x,ae.y,ae.z),ae[_]=0,ae[S]=0,ae[f]=C>0?1:-1,c.push(ae.x,ae.y,ae.z),u.push(Be/I),u.push(1-Z/p),ie+=1}}for(let Z=0;Z<p;Z++)for(let ee=0;ee<I;ee++){let Be=d+ee+z*Z,Pe=d+ee+z*(Z+1),se=d+(ee+1)+z*(Z+1),pe=d+(ee+1)+z*Z;o.push(Be,Pe,pe),o.push(Pe,se,pe),V+=6}a.addGroup(h,V,b),h+=V,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ns extends $t{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new D,c=new de;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,d=3;u<=t;u++,d+=3){let h=n+u/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bs extends $t{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],d=[],h=[],g=0,_=[],S=n/2,f=0;if(m(),r===!1){if(e>0)E(!0);if(t>0)E(!1)}this.setIndex(c),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(h,2));function m(){let A=new D,w=new D,C=0,I=(t-e)/n;for(let p=0;p<=s;p++){let b=[],L=p/s,k=L*(t-e)+e;for(let O=0;O<=i;O++){let X=O/i,G=X*o+a,z=Math.sin(G),K=Math.cos(G);w.x=k*z,w.y=-L*n+S,w.z=k*K,u.push(w.x,w.y,w.z),A.set(z,I,K).normalize(),d.push(A.x,A.y,A.z),h.push(X,1-L),b.push(g++)}_.push(b)}for(let p=0;p<i;p++)for(let b=0;b<s;b++){let L=_[b][p],k=_[b+1][p],O=_[b+1][p+1],X=_[b][p+1];if(e>0||b!==0)c.push(L,k,X),C+=3;if(t>0||b!==s-1)c.push(k,O,X),C+=3}l.addGroup(f,C,0),f+=C}function E(A){let w=g,C=new de,I=new D,p=0,b=A===!0?e:t,L=A===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,S*L,0),d.push(0,L,0),h.push(0.5,0.5),g++;let k=g;for(let O=0;O<=i;O++){let G=O/i*o+a,z=Math.cos(G),K=Math.sin(G);I.x=b*K,I.y=S*L,I.z=b*z,u.push(I.x,I.y,I.z),d.push(0,L,0),C.x=z*0.5+0.5,C.y=K*0.5*L+0.5,h.push(C.x,C.y),g++}for(let O=0;O<i;O++){let X=w+O,G=k+O;if(A===!0)c.push(G,G+1,X);else c.push(G+1,G,X);p+=3}l.addGroup(f,p,A===!0?1:2),f+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends bs{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new io(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}var xl=new D,vl=new D,xh=new D,yl=new Ai;class Ql extends $t{constructor(e=null,t=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(El*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,l=[0,0,0],c=["a","b","c"],u=[,,,],d=new Map,h=[];for(let g=0;g<o;g+=3){if(r)l[0]=r.getX(g),l[1]=r.getX(g+1),l[2]=r.getX(g+2);else l[0]=g,l[1]=g+1,l[2]=g+2;let{a:_,b:S,c:f}=yl;if(_.fromBufferAttribute(a,l[0]),S.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),yl.getNormal(xh),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[0]===u[1]||u[1]===u[2]||u[2]===u[0])continue;for(let m=0;m<3;m++){let E=(m+1)%3,A=u[m],w=u[E],C=yl[c[m]],I=yl[c[E]],p=`${A}_${w}`,b=`${w}_${A}`,L=d.get(b);if(L){if(xh.dot(L.normal)<=s)h.push(C.x,C.y,C.z),h.push(I.x,I.y,I.z);d.set(b,null)}else if(!d.has(p))d.set(p,{index0:l[m],index1:l[E],normal:xh.clone()})}}for(let g of d.values())if(g){let{index0:_,index1:S}=g;xl.fromBufferAttribute(a,_),vl.fromBufferAttribute(a,S),h.push(xl.x,xl.y,xl.z),h.push(vl.x,vl.y,vl.z)}this.setAttribute("position",new it(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,h=(r-c)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new de:new D);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],r=[],a=new D,o=new Dt;for(let h=0;h<=e;h++){let g=h/e;i[h]=this.getTangentAt(g,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(At(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(o.makeRotationAxis(a,g))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(At(s[0].dot(s[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)h=-h;for(let g=1;g<=e;g++)s[g].applyMatrix4(o.makeRotationAxis(i[g],h*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class so extends oi{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new de){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,h=l-this.aY;o=d*c-h*u+this.aX,l=d*u+h*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Iu extends so{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Pu(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,g=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,g*=u,s(a,o,h,g)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var vf=new D,yf=new D,vh=new Pu,yh=new Pu,Mh=new Pu;class Lu extends oi{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else yf.subVectors(i[0],i[1]).add(i[0]),l=yf;let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else vf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=vf;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(u),h),_=Math.pow(u.distanceToSquared(d),h),S=Math.pow(d.distanceToSquared(c),h);if(_<0.0001)_=1;if(g<0.0001)g=_;if(S<0.0001)S=_;vh.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,g,_,S),yh.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,g,_,S),Mh.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,g,_,S)}else if(this.curveType==="catmullrom")vh.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),yh.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Mh.initCatmullRom(l.z,u.z,d.z,c.z,this.tension);return n.set(vh.calc(o),yh.calc(o),Mh.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mf(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Pg(e,t){let n=1-e;return n*n*t}function Lg(e,t){return 2*(1-e)*e*t}function Dg(e,t){return e*e*t}function Ua(e,t,n,i){return Pg(e,t)+Lg(e,n)+Dg(e,i)}function Ng(e,t){let n=1-e;return n*n*n*t}function Ug(e,t){let n=1-e;return 3*n*n*e*t}function Fg(e,t){return 3*(1-e)*e*e*t}function Og(e,t){return e*e*e*t}function Fa(e,t,n,i,s){return Ng(e,t)+Ug(e,n)+Fg(e,i)+Og(e,s)}class jl extends oi{constructor(e=new de,t=new de,n=new de,i=new de){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Fa(e,i.x,s.x,r.x,a.x),Fa(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Du extends oi{constructor(e=new D,t=new D,n=new D,i=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Fa(e,i.x,s.x,r.x,a.x),Fa(e,i.y,s.y,r.y,a.y),Fa(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ec extends oi{constructor(e=new de,t=new de){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nu extends oi{constructor(e=new D,t=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tc extends oi{constructor(e=new de,t=new de,n=new de){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ua(e,i.x,s.x,r.x),Ua(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uu extends oi{constructor(e=new D,t=new D,n=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ua(e,i.x,s.x,r.x),Ua(e,i.y,s.y,r.y),Ua(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nc extends oi{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Mf(a,o.x,l.x,c.x,u.x),Mf(a,o.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}}var wh=Object.freeze({__proto__:null,ArcCurve:Iu,CatmullRomCurve3:Lu,CubicBezierCurve:jl,CubicBezierCurve3:Du,EllipseCurve:so,LineCurve:ec,LineCurve3:Nu,QuadraticBezierCurve:tc,QuadraticBezierCurve3:Uu,SplineCurve:nc});class Fu extends oi{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new wh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ll extends Fu{constructor(e){super();if(this.type="Path",this.currentPoint=new de,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ec(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new tc(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new jl(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new nc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new so(e,t,n,i,s,r,a,o);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class jr extends Ll{constructor(e){super(e);this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ll().fromJSON(i))}return this}}function Bg(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Up(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Wg(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let u=o,d=l;for(let h=n;h<s;h+=n){let g=e[h],_=e[h+1];if(g<o)o=g;if(_<l)l=_;if(g>u)u=g;if(_>d)d=_}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ba(r,a,n,o,l,c,0),a}function Up(e,t,n,i,s){let r;if(s===e0(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Sf(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Sf(a/i|0,e[a],e[a+1],r);if(r&&Wr(r,r.next))ka(r),r=r.next;return r}function qs(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Wr(n,n.next)||cn(n.prev,n,n.next)===0)){if(ka(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ba(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Zg(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?kg(e,i,s,r):zg(e)){t.push(l.i,e.i,c.i),ka(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Ba(qs(e),t,n,i,s,r,1);else if(a===1)e=Gg(qs(e),t),Ba(e,t,n,i,s,r,2);else if(a===2)Hg(e,t,n,i,s,r);break}}}function zg(e){let t=e.prev,n=e,i=e.next;if(cn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),g=Math.max(o,l,c),_=i.next;while(_!==t){if(_.x>=u&&_.x<=h&&_.y>=d&&_.y<=g&&Na(s,o,r,l,a,c,_.x,_.y)&&cn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function kg(e,t,n,i){let s=e.prev,r=e,a=e.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,g=Math.min(o,l,c),_=Math.min(u,d,h),S=Math.max(o,l,c),f=Math.max(u,d,h),m=Th(g,_,t,n,i),E=Th(S,f,t,n,i),{prevZ:A,nextZ:w}=e;while(A&&A.z>=m&&w&&w.z<=E){if(A.x>=g&&A.x<=S&&A.y>=_&&A.y<=f&&A!==s&&A!==a&&Na(o,u,l,d,c,h,A.x,A.y)&&cn(A.prev,A,A.next)>=0)return!1;if(A=A.prevZ,w.x>=g&&w.x<=S&&w.y>=_&&w.y<=f&&w!==s&&w!==a&&Na(o,u,l,d,c,h,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(A&&A.z>=m){if(A.x>=g&&A.x<=S&&A.y>=_&&A.y<=f&&A!==s&&A!==a&&Na(o,u,l,d,c,h,A.x,A.y)&&cn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}while(w&&w.z<=E){if(w.x>=g&&w.x<=S&&w.y>=_&&w.y<=f&&w!==s&&w!==a&&Na(o,u,l,d,c,h,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Gg(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Wr(i,s)&&Op(i,n,n.next,s)&&za(i,s)&&za(s,i))t.push(i.i,n.i,s.i),ka(n),ka(n.next),n=e=s;n=n.next}while(n!==e);return qs(n)}function Hg(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Kg(a,o)){let l=Bp(a,o);a=qs(a,a.next),l=qs(l,l.next),Ba(a,t,n,i,s,r,0),Ba(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Wg(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Up(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push($g(c))}s.sort(Vg);for(let r=0;r<s.length;r++)n=Xg(s[r],n);return n}function Vg(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Xg(e,t){let n=qg(e,t);if(!n)return t;let i=Bp(n,e);return qs(i,i.next),qs(n,n.next)}function qg(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Wr(e,n))return n;do{if(Wr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Fp(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(za(n,e)&&(d<u||d===u&&(n.x>a.x||n.x===a.x&&Yg(a,n))))a=n,u=d}n=n.next}while(n!==o);return a}function Yg(e,t){return cn(e.prev,e,t.prev)<0&&cn(t.next,e,e.next)<0}function Zg(e,t,n,i){let s=e;do{if(s.z===0)s.z=Th(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Th(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function $g(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Fp(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Na(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Fp(e,t,n,i,s,r,a,o)}function Kg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Qg(e,t)&&(za(e,t)&&za(t,e)&&jg(e,t)&&(cn(e.prev,e,t.prev)||cn(e,t.prev,t))||Wr(e,t)&&cn(e.prev,e,e.next)>0&&cn(t.prev,t,t.next)>0)}function cn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Wr(e,t){return e.x===t.x&&e.y===t.y}function Op(e,t,n,i){let s=Sl(cn(e,t,n)),r=Sl(cn(e,t,i)),a=Sl(cn(n,i,e)),o=Sl(cn(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Ml(e,n,t))return!0;if(r===0&&Ml(e,i,t))return!0;if(a===0&&Ml(n,e,i))return!0;if(o===0&&Ml(n,t,i))return!0;return!1}function Ml(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Sl(e){return e>0?1:e<0?-1:0}function Qg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Op(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function za(e,t){return cn(e.prev,e,e.next)<0?cn(e,t,e.next)>=0&&cn(e,e.prev,t)>=0:cn(e,t,e.prev)<0||cn(e,e.next,t)<0}function jg(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Bp(e,t){let n=Ah(e.i,e.x,e.y),i=Ah(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Sf(e,t,n,i){let s=Ah(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ka(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Ah(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class zp{static triangulate(e,t,n=2){return Bg(e,t,n)}}class Ei{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Ei.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];bf(e),wf(n,e);let r=e.length;t.forEach(bf);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,wf(n,t[o]);let a=zp.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function bf(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function wf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class ea extends $t{constructor(e=new jr([new de(0.5,0.5),new de(-0.5,0.5),new de(-0.5,-0.5),new de(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new it(i,3)),this.setAttribute("uv",new it(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:0.2,g=t.bevelSize!==void 0?t.bevelSize:h-0.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:t0,E,A=!1,w,C,I,p;if(f){E=f.getSpacedPoints(c),A=!0,d=!1;let re=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(c,re),C=new D,I=new D,p=new D}if(!d)S=0,h=0,g=0,_=0;let b=a.extractPoints(l),{shape:L,holes:k}=b;if(!Ei.isClockWise(L))L=L.reverse();for(let re=0,_e=k.length;re<_e;re++){let Me=k[re];if(Ei.isClockWise(Me))k[re]=Me.reverse()}function X(re){let Te=re[0];for(let Ce=1;Ce<=re.length;Ce++){let $e=Ce%re.length,Ve=re[$e],vt=Ve.x-Te.x,xt=Ve.y-Te.y,lt=vt*vt+xt*xt,F=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Te.x),Math.abs(Te.y)),hn=0.000000000000000000010000000000000001*F*F;if(lt<=hn){re.splice($e,1),Ce--;continue}Te=Ve}}X(L),k.forEach(X);let G=k.length,z=L;for(let re=0;re<G;re++){let _e=k[re];L=L.concat(_e)}function K(re,_e,Me){if(!_e)ht("ExtrudeGeometry: vec does not exist");return re.clone().addScaledVector(_e,Me)}let ie=L.length;function V(re,_e,Me){let Te,Ce,$e,Ve=re.x-_e.x,vt=re.y-_e.y,xt=Me.x-re.x,lt=Me.y-re.y,F=Ve*Ve+vt*vt,hn=Ve*lt-vt*xt;if(Math.abs(hn)>Number.EPSILON){let nt=Math.sqrt(F),Mt=Math.sqrt(xt*xt+lt*lt),fe=_e.x-vt/nt,Ft=_e.y+Ve/nt,st=Me.x-lt/Mt,rt=Me.y+xt/Mt,sn=((st-fe)*lt-(rt-Ft)*xt)/(Ve*lt-vt*xt);Te=fe+Ve*sn-re.x,Ce=Ft+vt*sn-re.y;let T=Te*Te+Ce*Ce;if(T<=2)return new de(Te,Ce);else $e=Math.sqrt(T/2)}else{let nt=!1;if(Ve>Number.EPSILON){if(xt>Number.EPSILON)nt=!0}else if(Ve<-Number.EPSILON){if(xt<-Number.EPSILON)nt=!0}else if(Math.sign(vt)===Math.sign(lt))nt=!0;if(nt)Te=-vt,Ce=Ve,$e=Math.sqrt(F);else Te=Ve,Ce=vt,$e=Math.sqrt(F/2)}return new de(Te/$e,Ce/$e)}let ae=[];for(let re=0,_e=z.length,Me=_e-1,Te=re+1;re<_e;re++,Me++,Te++){if(Me===_e)Me=0;if(Te===_e)Te=0;ae[re]=V(z[re],z[Me],z[Te])}let Z=[],ee,Be=ae.concat();for(let re=0,_e=G;re<_e;re++){let Me=k[re];ee=[];for(let Te=0,Ce=Me.length,$e=Ce-1,Ve=Te+1;Te<Ce;Te++,$e++,Ve++){if($e===Ce)$e=0;if(Ve===Ce)Ve=0;ee[Te]=V(Me[Te],Me[$e],Me[Ve])}Z.push(ee),Be=Be.concat(ee)}let Pe;if(S===0)Pe=Ei.triangulateShape(z,k);else{let re=[],_e=[];for(let Me=0;Me<S;Me++){let Te=Me/S,Ce=h*Math.cos(Te*Math.PI/2),$e=g*Math.sin(Te*Math.PI/2)+_;for(let Ve=0,vt=z.length;Ve<vt;Ve++){let xt=K(z[Ve],ae[Ve],$e);if(ve(xt.x,xt.y,-Ce),Te===0)re.push(xt)}for(let Ve=0,vt=G;Ve<vt;Ve++){let xt=k[Ve];ee=Z[Ve];let lt=[];for(let F=0,hn=xt.length;F<hn;F++){let nt=K(xt[F],ee[F],$e);if(ve(nt.x,nt.y,-Ce),Te===0)lt.push(nt)}if(Te===0)_e.push(lt)}}Pe=Ei.triangulateShape(re,_e)}let se=Pe.length,pe=g+_;for(let re=0;re<ie;re++){let _e=d?K(L[re],Be[re],pe):L[re];if(!A)ve(_e.x,_e.y,0);else I.copy(w.normals[0]).multiplyScalar(_e.x),C.copy(w.binormals[0]).multiplyScalar(_e.y),p.copy(E[0]).add(I).add(C),ve(p.x,p.y,p.z)}for(let re=1;re<=c;re++)for(let _e=0;_e<ie;_e++){let Me=d?K(L[_e],Be[_e],pe):L[_e];if(!A)ve(Me.x,Me.y,u/c*re);else I.copy(w.normals[re]).multiplyScalar(Me.x),C.copy(w.binormals[re]).multiplyScalar(Me.y),p.copy(E[re]).add(I).add(C),ve(p.x,p.y,p.z)}for(let re=S-1;re>=0;re--){let _e=re/S,Me=h*Math.cos(_e*Math.PI/2),Te=g*Math.sin(_e*Math.PI/2)+_;for(let Ce=0,$e=z.length;Ce<$e;Ce++){let Ve=K(z[Ce],ae[Ce],Te);ve(Ve.x,Ve.y,u+Me)}for(let Ce=0,$e=k.length;Ce<$e;Ce++){let Ve=k[Ce];ee=Z[Ce];for(let vt=0,xt=Ve.length;vt<xt;vt++){let lt=K(Ve[vt],ee[vt],Te);if(!A)ve(lt.x,lt.y,u+Me);else ve(lt.x,lt.y+E[c-1].y,E[c-1].x+Me)}}}me(),xe();function me(){let re=i.length/3;if(d){let _e=0,Me=ie*_e;for(let Te=0;Te<se;Te++){let Ce=Pe[Te];mt(Ce[2]+Me,Ce[1]+Me,Ce[0]+Me)}_e=c+S*2,Me=ie*_e;for(let Te=0;Te<se;Te++){let Ce=Pe[Te];mt(Ce[0]+Me,Ce[1]+Me,Ce[2]+Me)}}else{for(let _e=0;_e<se;_e++){let Me=Pe[_e];mt(Me[2],Me[1],Me[0])}for(let _e=0;_e<se;_e++){let Me=Pe[_e];mt(Me[0]+ie*c,Me[1]+ie*c,Me[2]+ie*c)}}n.addGroup(re,i.length/3-re,0)}function xe(){let re=i.length/3,_e=0;Je(z,_e),_e+=z.length;for(let Me=0,Te=k.length;Me<Te;Me++){let Ce=k[Me];Je(Ce,_e),_e+=Ce.length}n.addGroup(re,i.length/3-re,1)}function Je(re,_e){let Me=re.length;while(--Me>=0){let Te=Me,Ce=Me-1;if(Ce<0)Ce=re.length-1;for(let $e=0,Ve=c+S*2;$e<Ve;$e++){let vt=ie*$e,xt=ie*($e+1),lt=_e+Te+vt,F=_e+Ce+vt,hn=_e+Ce+xt,nt=_e+Te+xt;B(lt,F,hn,nt)}}}function ve(re,_e,Me){o.push(re),o.push(_e),o.push(Me)}function mt(re,_e,Me){we(re),we(_e),we(Me);let Te=i.length/3,Ce=m.generateTopUV(n,i,Te-3,Te-2,Te-1);Qe(Ce[0]),Qe(Ce[1]),Qe(Ce[2])}function B(re,_e,Me,Te){we(re),we(_e),we(Te),we(_e),we(Me),we(Te);let Ce=i.length/3,$e=m.generateSideWallUV(n,i,Ce-6,Ce-3,Ce-2,Ce-1);Qe($e[0]),Qe($e[1]),Qe($e[3]),Qe($e[1]),Qe($e[2]),Qe($e[3])}function we(re){i.push(o[re*3+0]),i.push(o[re*3+1]),i.push(o[re*3+2])}function Qe(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new wh[i.type]().fromJSON(i);return new ea(n,e.options)}}var t0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new de(r,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[s*3],g=t[s*3+1],_=t[s*3+2],S=t[r*3],f=t[r*3+1],m=t[r*3+2];if(Math.abs(o-u)<Math.abs(a-c))return[new de(a,1-l),new de(c,1-d),new de(h,1-_),new de(S,1-m)];else return[new de(o,1-l),new de(u,1-d),new de(g,1-_),new de(f,1-m)]}};function n0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Kt extends $t{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,d=t/o,h=[],g=[],_=[],S=[];for(let f=0;f<c;f++){let m=f*d-r;for(let E=0;E<l;E++){let A=E*u-s;g.push(A,-m,0),_.push(0,0,1),S.push(E/a),S.push(1-f/o)}}for(let f=0;f<o;f++)for(let m=0;m<a;m++){let E=m+l*f,A=m+l*(f+1),w=m+1+l*(f+1),C=m+1+l*f;h.push(E,A,C),h.push(A,w,C)}this.setIndex(h),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.widthSegments,e.heightSegments)}}class ro extends $t{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=e,d=(t-e)/i,h=new D,g=new de;for(let _=0;_<=i;_++){for(let S=0;S<=n;S++){let f=s+S/n*r;h.x=u*Math.cos(f),h.y=u*Math.sin(f),o.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,c.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let S=_*(n+1);for(let f=0;f<n;f++){let m=f+S,E=m,A=m+n+1,w=m+n+2,C=m+1;a.push(E,A,C),a.push(A,w,C)}}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ao extends $t{constructor(e=new jr([new de(0,0.5),new de(-0.5,-0.5),new de(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,o,c),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new it(i,3)),this.setAttribute("normal",new it(s,3)),this.setAttribute("uv",new it(r,2));function l(c){let u=i.length/3,d=c.extractPoints(t),{shape:h,holes:g}=d;if(Ei.isClockWise(h)===!1)h=h.reverse();for(let S=0,f=g.length;S<f;S++){let m=g[S];if(Ei.isClockWise(m)===!0)g[S]=m.reverse()}let _=Ei.triangulateShape(h,g);for(let S=0,f=g.length;S<f;S++){let m=g[S];h=h.concat(m)}for(let S=0,f=h.length;S<f;S++){let m=h[S];i.push(m.x,m.y,0),s.push(0,0,1),r.push(m.x,m.y)}for(let S=0,f=_.length;S<f;S++){let m=_[S],E=m[0]+u,A=m[1]+u,w=m[2]+u;n.push(E,A,w),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return i0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new ao(n,e.curveSegments)}}function i0(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class oo extends $t{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new D,d=new D,h=[],g=[],_=[],S=[];for(let f=0;f<=n;f++){let m=[],E=f/n,A=r+E*a,w=e*Math.cos(A),C=Math.sqrt(e*e-w*w),I=0;if(f===0&&r===0)I=0.5/t;else if(f===n&&o===Math.PI)I=-0.5/t;for(let p=0;p<=t;p++){let b=p/t,L=i+b*s;u.x=-C*Math.cos(L),u.y=w,u.z=C*Math.sin(L),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),S.push(b+I,1-E),m.push(l++)}c.push(m)}for(let f=0;f<n;f++)for(let m=0;m<t;m++){let E=c[f][m+1],A=c[f][m],w=c[f+1][m],C=c[f+1][m+1];if(f!==0||r>0)h.push(E,A,C);if(f!==n-1||o<Math.PI)h.push(A,w,C)}this.setIndex(h),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ta extends $t{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],u=[],d=new D,h=new D,g=new D;for(let _=0;_<=n;_++){let S=r+_/n*a;for(let f=0;f<=i;f++){let m=f/i*s;h.x=(e+t*Math.cos(S))*Math.cos(m),h.y=(e+t*Math.cos(S))*Math.sin(m),h.z=t*Math.sin(S),l.push(h.x,h.y,h.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),g.subVectors(h,d).normalize(),c.push(g.x,g.y,g.z),u.push(f/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let S=1;S<=i;S++){let f=(i+1)*_+S-1,m=(i+1)*(_-1)+S-1,E=(i+1)*(_-1)+S,A=(i+1)*_+S;o.push(f,m,A),o.push(m,E,A)}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function js(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Tf(s))if(s.isRenderTargetTexture)ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Tf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function On(e){let t={};for(let n=0;n<e.length;n++){let i=js(e[n]);for(let s in i)t[s]=i[s]}return t}function Tf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function s0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ou(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Rt.workingColorSpace}var is={clone:js,merge:On},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ht extends ts{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(i.value);break;case"v2":this.uniforms[n].value=new de().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class lo extends Ht{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bn extends ts{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ic extends Bn{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bu extends ts{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zu extends ts{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Br(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function bl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class er{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ku extends er{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),_=g*g,S=_*g,f=-d*S+2*d*_-d*g,m=(1+d)*S+(-1.5-2*d)*_+(-0.5+d)*g+1,E=(-1-h)*S+(1.5+h)*_+0.5*g,A=h*S-h*_;for(let w=0;w!==a;++w)s[w]=f*r[c+w]+m*r[l+w]+E*r[o+w]+A*r[u+w];return s}}class Gu extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*u+r[o+d]*c;return s}}class Hu extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Wu extends er{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(n-t)/(i-t),_=1-g;for(let S=0;S!==a;++S)s[S]=r[l+S]*_+r[o+S]*g;return s}let d=a*2,h=e-1;for(let g=0;g!==a;++g){let _=r[l+g],S=r[o+g],f=h*d+g*2,m=u[f],E=u[f+1],A=e*d+g*2,w=c[A],C=c[A+1],I=l0(n,t,m,w,i);s[g]=kp(I,_,E,C,S)}return s}}function kp(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function o0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function l0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=kp(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=o0(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class li{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(bl(e.settings))n.settings={inTangents:Br(e.settings.inTangents,Array),outTangents:Br(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wu(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(bl(this.settings))Af(this.settings.inTangents,e),Af(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(bl(this.settings))Ef(this.settings.inTangents,e),Ef(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ht("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ht("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ht("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ht("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(og(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){ht("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,d=u-n,h=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[h+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,bl(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Af(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Ef(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=2301;class tr extends li{constructor(e,t,n){super(e,t,n)}}tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=2300;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;class Vu extends li{constructor(e,t,n,i){super(e,t,n,i)}}Vu.prototype.ValueTypeName="color";class Xu extends li{constructor(e,t,n,i){super(e,t,n,i)}}Xu.prototype.ValueTypeName="number";class qu extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Qi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class sc extends li{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}}sc.prototype.ValueTypeName="quaternion";sc.prototype.InterpolantFactoryMethodSmooth=void 0;class nr extends li{constructor(e,t,n){super(e,t,n)}}nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=2300;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Yu extends li{constructor(e,t,n,i){super(e,t,n,i)}}Yu.prototype.ValueTypeName="vector";class Zu{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],g=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Gp=new Zu;class Ju{constructor(e){if(this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ju.DEFAULT_MATERIAL_NAME="__DEFAULT";class co extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Sh=new Dt,Rf=new D,Cf=new D;class rc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rf),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var wl=new D,Tl=new Qi,wi=new D;class ac extends Rn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Tl,wi),wi.x===1&&wi.y===1&&wi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wl,Tl,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(wl,Tl,wi),wi.x===1&&wi.y===1&&wi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wl,Tl,wi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var xs=new D,If=new de,Pf=new de;class Hn extends ac{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Rl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(El*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(El*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,If,Pf),t.subVectors(Pf,If)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(El*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hp extends rc{constructor(){super(new Hn(90,1,0.5,500));this.isPointLightShadow=!0}}class ho extends co{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ws extends ac{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Wp extends rc{constructor(){super(new ws(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class oc extends co{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Wp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class lc extends co{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var zr=-90,kr=1;class uo extends Rn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Hn(zr,kr,e,t);i.layers=this.layers,this.add(i);let s=new Hn(zr,kr,e,t);s.layers=this.layers,this.add(s);let r=new Hn(zr,kr,e,t);r.layers=this.layers,this.add(r);let a=new Hn(zr,kr,e,t);a.layers=this.layers,this.add(a);let o=new Hn(zr,kr,e,t);o.layers=this.layers,this.add(o);let l=new Hn(zr,kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $u extends Hn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class cc{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=c0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function c0(){if(this._document.hidden===!1)this.reset()}var Ku="\\[\\]\\.:\\/",h0=new RegExp("["+Ku+"]","g"),Qu="[^"+Ku+"]",u0="[^"+Ku.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",Qu),f0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),g0=new RegExp("^"+d0+f0+p0+m0+"$"),_0=["material","materials","bones","map"],Al=["__proto__","constructor","prototype"];class Vp{constructor(e,t,n){let i=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Vt{constructor(e,t,n){this.path=t,this.parsedPath=n||Vt.parseTrackName(t),this.node=Vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Vt(e,t,n);else return new Vt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(_0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Vt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Al.includes(n)||Al.includes(t.objectIndex)||Al.includes(i)||Al.includes(s)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Vt.Composite=Vp;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hM=new Float32Array(1);var Lf=new Dt;class hc{constructor(e,t,n=0,i=1/0){this.ray=new Kr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lf),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(Df),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Eh(e[i],this,n,t);return n.sort(Df),n}}function Df(e,t){return e.distance-t.distance}function Eh(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Eh(r[a],t,n,!0)}}class Xp{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function ju(e,t,n,i){let s=x0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function x0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ut("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function fm(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function v0(e){let t=new WeakMap;function n(l,c){let{array:u,usage:d}=l,h=u.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=e.HALF_FLOAT;else if(u instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let{array:d,updateRanges:h}=c;if(e.bindBuffer(u,l),h.length===0)e.bufferSubData(u,0,d);else{h.sort(s);let g=0;for(let _=1;_<h.length;_++){let S=h[g],f=h[_];if(f.start<=S.start+S.count+1)S.count=Math.max(S.count,f.start+f.count-S.start);else++g,h[g]=f}h.length=g+1;for(let _=0,S=h.length;_<S;_++){let f=h[_];e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u_=`#ifdef USE_ANISOTROPY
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
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,__=`uniform sampler2D dfgLUT;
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
}`,x_=`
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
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
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var _x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform float backgroundBlurriness;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Ex=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,zx=`#define NORMAL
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
}`,kx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,qx=`#define TOON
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
}`,Yx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,$x=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:E0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:N0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:k0,color_pars_vertex:G0,color_vertex:H0,common:W0,defaultnormal_vertex:V0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:Z0,colorspace_fragment:J0,colorspace_pars_fragment:$0,envmap_fragment:K0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:j0,envmap_pars_vertex:e_,envmap_physical_pars_fragment:u_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:a_,lightmap_pars_fragment:o_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:h_,lights_toon_fragment:d_,lights_toon_pars_fragment:f_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:__,lights_fragment_begin:x_,lights_fragment_maps:v_,lights_fragment_end:y_,lightprobes_pars_fragment:M_,logdepthbuf_fragment:S_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:T_,map_fragment:A_,map_pars_fragment:E_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:P_,morphinstance_vertex:L_,morphcolor_vertex:D_,morphnormal_vertex:N_,morphtarget_pars_vertex:U_,morphtarget_vertex:F_,normal_fragment_begin:O_,normal_fragment_maps:B_,normal_pars_fragment:z_,normal_pars_vertex:k_,normal_vertex:G_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:X_,iridescence_pars_fragment:q_,opaque_fragment:Y_,packing:Z_,premultiplied_alpha_fragment:J_,project_vertex:$_,dithering_fragment:K_,dithering_pars_fragment:Q_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:lx,specularmap_fragment:cx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:dx,transmission_fragment:fx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:_x,worldpos_vertex:xx,background_vert:vx,background_frag:yx,backgroundCube_vert:Mx,backgroundCube_frag:Sx,cube_vert:bx,cube_frag:wx,depth_vert:Tx,depth_frag:Ax,distance_vert:Ex,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Ix,linedashed_vert:Px,linedashed_frag:Lx,meshbasic_vert:Dx,meshbasic_frag:Nx,meshlambert_vert:Ux,meshlambert_frag:Fx,meshmatcap_vert:Ox,meshmatcap_frag:Bx,meshnormal_vert:zx,meshnormal_frag:kx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:Vx,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:Yx,points_frag:Zx,shadow_vert:Jx,shadow_frag:$x,sprite_vert:Kx,sprite_frag:Qx};class pc extends xn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $n(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Zi});s.uniforms.tEquirect.value=t;let r=new We(i,s),a=t.minFilter;if(t.minFilter===Yr)t.minFilter=Jn;return new uo(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class id{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new uo(1,10,null),this._boxMesh=new We(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Zs||e.mapping===vs){if(this._cubemapMaterial===null)this._cubemapMaterial=Yp(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=qp(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Yp(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=qp(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function fc(e,t,n){return new pc(e,{minFilter:Yr,generateMipmaps:t,type:An,colorSpace:gu,depthBuffer:n})}function ia(e,t,n){return new Ht({name:e,uniforms:t,vertexShader:wt.cube_vert,fragmentShader:n,side:Fn,blending:Zi,depthTest:!1,depthWrite:!1})}function qp(e){return ia(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yp(e){return ia(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jx=256,Zp=256,ev=512;class pm{constructor(e){this._cubeMapGenerator=new id(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Gl(6/s),16),jx),a=Math.min(2*r,Zp),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=fc(r,!1,!1),n.texture.minFilter=Jn;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=tv();let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Zs||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Gl(i),Zp),ev);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=fc(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function tv(){return ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new de(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Li={basic:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:On([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:On([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:On([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:On([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:On([Ne.points,Ne.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:On([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:On([Ne.common,Ne.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:On([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:On([Ne.sprite,Ne.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:On([Ne.common,Ne.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:On([Ne.lights,Ne.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Li.physical={uniforms:On([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var uc={r:0,b:0,g:0},nv=new Dt,mm=new _t;mm.set(-1,0,0,0,1,0,0,0,1);function iv(e,t,n,i,s,r){let a=new je(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,g=new WeakMap,_=null;function S(C){let I=C.isScene===!0?C.background:null;if(I&&I.isTexture){let p=I.mapping;if((p===Zs||p===vs||p===Ja||p===$a)&&C.backgroundBlurriness>0&&I.isPMREMTexture===!1)I=f(C);else I=t.get(I)}return I}function f(C){let I=C.background,p=g.get(C);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(C,p);let b=C.backgroundBlurriness;if(p.texture!==I||p.version!==I.pmremVersion||p.blurriness!==b){let L=I.image;if(!(L&&(I.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;if(_===null)_=new pm(e);if(p.renderTarget=_.fromTexture(I,b,p.renderTarget),p.texture!==I){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);I.addEventListener("dispose",p.onTextureDispose),p.texture=I}p.version=I.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function m(C){let I=!1,p=S(C);if(p===null)A(a,o);else if(p&&p.isColor)A(p,1),I=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||I)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function E(C,I){let p=S(I);if(p&&p.isCubeTexture){if(c===void 0)c=new We(new $n(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:js(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(I.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(mm);if(c.material.toneMapped=Rt.getTransfer(p.colorSpace)!==Xt,u!==p||d!==p.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=p,d=p.version,h=e.toneMapping;c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new We(new Kt(2,2),new Ht({name:"BackgroundMaterial",uniforms:js(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(p.colorSpace)!==Xt,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),u!==p||d!==p.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=p,d=p.version,h=e.toneMapping;l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)}}function A(C,I){C.getRGB(uc,Ou(e)),n.buffers.color.setClear(uc.r,uc.g,uc.b,I,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(C,I=1){a.set(C),o=I,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:m,addToRenderList:E,dispose:w}}function sv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(O,X,G,z,K){let ie=!1,V=d(O,z,G,X);if(r!==V)r=V,c(r.object);if(ie=g(O,z,G,K),ie)_(O,z,G,K);if(K!==null)t.update(K,e.ELEMENT_ARRAY_BUFFER);if(ie||a){if(a=!1,w(O,X,G,z),K!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer)}}function l(){return e.createVertexArray()}function c(O){return e.bindVertexArray(O)}function u(O){return e.deleteVertexArray(O)}function d(O,X,G,z){let K=z.wireframe===!0,ie=i[X.id];if(ie===void 0)ie={},i[X.id]=ie;let V=O.isInstancedMesh===!0?O.id:0,ae=ie[V];if(ae===void 0)ae={},ie[V]=ae;let Z=ae[G.id];if(Z===void 0)Z={},ae[G.id]=Z;let ee=Z[K];if(ee===void 0)ee=h(l()),Z[K]=ee;return ee}function h(O){let X=[],G=[],z=[];for(let K=0;K<n;K++)X[K]=0,G[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:G,attributeDivisors:z,object:O,attributes:{},index:null}}function g(O,X,G,z){let K=r.attributes,ie=X.attributes,V=0,ae=G.getAttributes();for(let Z in ae)if(ae[Z].location>=0){let Be=K[Z],Pe=ie[Z];if(Pe===void 0){if(Z==="instanceMatrix"&&O.instanceMatrix)Pe=O.instanceMatrix;if(Z==="instanceColor"&&O.instanceColor)Pe=O.instanceColor}if(Be===void 0)return!0;if(Be.attribute!==Pe)return!0;if(Pe&&Be.data!==Pe.data)return!0;V++}if(r.attributesNum!==V)return!0;if(r.index!==z)return!0;return!1}function _(O,X,G,z){let K={},ie=X.attributes,V=0,ae=G.getAttributes();for(let Z in ae)if(ae[Z].location>=0){let Be=ie[Z];if(Be===void 0){if(Z==="instanceMatrix"&&O.instanceMatrix)Be=O.instanceMatrix;if(Z==="instanceColor"&&O.instanceColor)Be=O.instanceColor}let Pe={};if(Pe.attribute=Be,Be&&Be.data)Pe.data=Be.data;K[Z]=Pe,V++}r.attributes=K,r.attributesNum=V,r.index=z}function S(){let O=r.newAttributes;for(let X=0,G=O.length;X<G;X++)O[X]=0}function f(O){m(O,0)}function m(O,X){let G=r.newAttributes,z=r.enabledAttributes,K=r.attributeDivisors;if(G[O]=1,z[O]===0)e.enableVertexAttribArray(O),z[O]=1;if(K[O]!==X)e.vertexAttribDivisor(O,X),K[O]=X}function E(){let O=r.newAttributes,X=r.enabledAttributes;for(let G=0,z=X.length;G<z;G++)if(X[G]!==O[G])e.disableVertexAttribArray(G),X[G]=0}function A(O,X,G,z,K,ie,V){if(V===!0)e.vertexAttribIPointer(O,X,G,K,ie);else e.vertexAttribPointer(O,X,G,z,K,ie)}function w(O,X,G,z){S();let K=z.attributes,ie=G.getAttributes(),V=X.defaultAttributeValues;for(let ae in ie){let Z=ie[ae];if(Z.location>=0){let ee=K[ae];if(ee===void 0){if(ae==="instanceMatrix"&&O.instanceMatrix)ee=O.instanceMatrix;if(ae==="instanceColor"&&O.instanceColor)ee=O.instanceColor}if(ee!==void 0){let Be=ee.normalized,Pe=ee.itemSize,se=t.get(ee);if(se===void 0)continue;let{buffer:pe,type:me,bytesPerElement:xe}=se,Je=me===e.INT||me===e.UNSIGNED_INT||ee.gpuType===Dh;if(ee.isInterleavedBufferAttribute){let ve=ee.data,mt=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,B=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let we=0;we<Z.locationSize;we++)m(Z.location+we,ve.meshPerAttribute);if(O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=ve.meshPerAttribute*ve.count}else for(let we=0;we<Z.locationSize;we++)f(Z.location+we);e.bindBuffer(e.ARRAY_BUFFER,pe);for(let we=0;we<Z.locationSize;we++)A(Z.location+we,Pe/Z.locationSize,me,Be,mt*xe,(B+Pe/Z.locationSize*we)*xe,Je)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<Z.locationSize;ve++)m(Z.location+ve,ee.meshPerAttribute);if(O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=ee.meshPerAttribute*ee.count}else for(let ve=0;ve<Z.locationSize;ve++)f(Z.location+ve);e.bindBuffer(e.ARRAY_BUFFER,pe);for(let ve=0;ve<Z.locationSize;ve++)A(Z.location+ve,Pe/Z.locationSize,me,Be,Pe*xe,Pe/Z.locationSize*ve*xe,Je)}}else if(V!==void 0){let Be=V[ae];if(Be!==void 0)switch(Be.length){case 2:e.vertexAttrib2fv(Z.location,Be);break;case 3:e.vertexAttrib3fv(Z.location,Be);break;case 4:e.vertexAttrib4fv(Z.location,Be);break;default:e.vertexAttrib1fv(Z.location,Be)}}}}E()}function C(){L();for(let O in i){let X=i[O];for(let G in X){let z=X[G];for(let K in z){let ie=z[K];for(let V in ie)u(ie[V].object),delete ie[V];delete z[K]}}delete i[O]}}function I(O){if(i[O.id]===void 0)return;let X=i[O.id];for(let G in X){let z=X[G];for(let K in z){let ie=z[K];for(let V in ie)u(ie[V].object),delete ie[V];delete z[K]}}delete i[O.id]}function p(O){for(let X in i){let G=i[X];for(let z in G){let K=G[z];if(K[O.id]===void 0)continue;let ie=K[O.id];for(let V in ie)u(ie[V].object),delete ie[V];delete K[O.id]}}}function b(O){for(let X in i){let G=i[X],z=O.isInstancedMesh===!0?O.id:0,K=G[z];if(K===void 0)continue;for(let ie in K){let V=K[ie];for(let ae in V)u(V[ae].object),delete V[ae];delete K[ie]}if(delete G[z],Object.keys(G).length===0)delete i[X]}}function L(){if(k(),a=!0,r===s)return;r=s,c(r.object)}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:f,disableUnusedAttributes:E}}function rv(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function av(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){if(p!==Ji&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(p){let b=p===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(p!==_i&&p!==Ii&&!b&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),I=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:w,maxSamples:C,samples:I}}function ov(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Ti,o=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let g=d.length!==0||h||i!==0||s;return s=h,i=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,g){let{clippingPlanes:_,clipIntersection:S,clipShadows:f}=d,m=e.get(d);if(!s||_===null||_.length===0||r&&!f)if(r)u(null);else c();else{let E=r?0:i,A=E*4,w=m.clippingState||null;l.value=w,w=u(_,h,A,g);for(let C=0;C!==A;++C)w[C]=n[C];m.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(d,h,g,_){let S=d!==null?d.length:0,f=null;if(S!==0){if(f=l.value,_!==!0||f===null){let m=g+S*4,E=h.matrixWorldInverse;if(o.getNormalMatrix(E),f===null||f.length<m)f=new Float32Array(m);for(let A=0,w=g;A!==S;++A,w+=4)a.copy(d[A]).applyMatrix4(E,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var Jp=256,lv=3,cv=20,gm=256,_m=16,hv=3,uv=new D,dv=new je;class na{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new id(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=uv}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:d,autoClearDepth:h,autoClearStencil:g}=o,_=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)e.background=o.getClearColor(dv);let S=new uo(n,i,c);if(S.position.copy(a),S.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=h,o.autoClearStencil=g,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jp,Gl(e))}_fromTexture(e,t){if(e.mapping===Zs||e.mapping===vs)this._setSize(e.image.length===0?Jp:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fc(e,!1,!1),n=Math.log2(e)-lv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=fc(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=fv(),this._integrationMaterial=pv();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/_m);for(let r=0;r<=n;r++){let a=na.lodToRoughness(r,n);if(r>n-hv)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(gm*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=mv();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function fv(){return ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gm}u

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
	`)}function pv(){return ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_m}},`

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
	`)}function mv(){return ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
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
	`)}function gv(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,g=!1){if(h===null||h===void 0)return null;if(g)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===Ja||g===$a)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let S=new pc(_.height);return S.fromEquirectangularTexture(e,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,_=g===Ja||g===$a,S=g===Zs||g===vs;if(_||S){let f=n.get(h),m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m){if(i===null)i=new na(e);return f=_?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,n.set(h,f),f.texture}else if(f!==void 0)return f.texture;else{let E=h.image;if(_&&E&&E.height>0||S&&E&&l(E)){if(i===null)i=new na(e);return f=_?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,n.set(h,f),h.addEventListener("dispose",u),f.texture}else return null}}}return h}function o(h,g){if(g===Ja)h.mapping=Zs;else if(g===$a)h.mapping=vs;return h}function l(h){let g=0,_=6;for(let S=0;S<_;S++)if(h[S]!==void 0)g++;return g===_}function c(h){let g=h.target;g.removeEventListener("dispose",c);let _=t.get(g);if(_!==void 0)t.delete(g),_.dispose()}function u(h){let g=h.target;g.removeEventListener("dispose",u);let _=n.get(g);if(_!==void 0)n.delete(g),_.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function _v(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ai("WebGLRenderer: "+i+" extension not supported.");return s}}}function xv(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);if(S)t.remove(S),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++,S}function u(_){let S=_.attributes;for(let f in S)t.update(S[f],e.ARRAY_BUFFER)}function d(_){let S=_.index,f=_.attributes.position,m=0;if(f===void 0)return;let E=S!==null?S.count:f.count-1,w=new(f.count>=65535?Vl:Wl)(Math.ceil(E/3)*6,1),C=w.array;if(S!==null){let p=S.array;m=S.version;for(let b=0,L=0;b<E;b+=3){let k=p[b+0],O=p[b+1],X=p[b+2];C[L++]=k,C[L++]=O,C[L++]=O,C[L++]=X,C[L++]=X,C[L++]=k}}else{m=f.version;for(let p=0,b=0;p<E;p+=3){let L=p+0,k=p+1,O=p+2;C[b++]=L,C[b++]=k,C[b++]=k,C[b++]=O,C[b++]=O,C[b++]=L}}w.version=m;let I=r.get(_);if(I)t.remove(I);r.set(_,w)}function h(_){let S=r.get(_);if(S){let f=_.index;if(f!==null){if(S.version<f.version)d(_)}}else d(_);return r.get(_)}function g(){for(let _ in s){let S=s[_].deref();if(S!==void 0)l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function vv(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){e.drawElements(i,h,r,d*a),n.update(h,i,1)}function c(d,h,g){if(g===0)return;e.drawElementsInstanced(i,h,r,d*a,g),n.update(h,i,g)}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,g);let S=0;for(let f=0;f<g;f++)S+=h[f];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Mv(e,t,n){let i=new WeakMap,s=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let L=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",L)};if(h!==void 0)h.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],A=0;if(g===!0)A=1;if(_===!0)A=2;if(S===!0)A=3;let w=o.attributes.position.count*A,C=1;if(w>t.maxTextureSize)C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let I=new Float32Array(w*C*4*d),p=new Hl(I,w,C,d);p.type=Ii,p.needsUpdate=!0;let b=A*4;for(let k=0;k<d;k++){let O=f[k],X=m[k],G=E[k],z=w*C*4*k;for(let K=0;K<O.count;K++){let ie=K*b;if(g===!0)s.fromBufferAttribute(O,K),I[z+ie+0]=s.x,I[z+ie+1]=s.y,I[z+ie+2]=s.z,I[z+ie+3]=0;if(_===!0)s.fromBufferAttribute(X,K),I[z+ie+4]=s.x,I[z+ie+5]=s.y,I[z+ie+6]=s.z,I[z+ie+7]=0;if(S===!0)s.fromBufferAttribute(G,K),I[z+ie+8]=s.x,I[z+ie+9]=s.y,I[z+ie+10]=s.z,I[z+ie+11]=G.itemSize===4?s.w:1}}h={count:d,texture:p,size:new de(w,C)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function Sv(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u)t.update(h),r.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==u)g.update(),r.set(g,u)}return h}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var bv={[Wa]:"LINEAR_TONE_MAPPING",[Va]:"REINHARD_TONE_MAPPING",[Xa]:"CINEON_TONE_MAPPING",[qa]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[Ys]:"NEUTRAL_TONE_MAPPING",[Ya]:"CUSTOM_TONE_MAPPING"};function wv(e,t,n,i,s,r){let a=new xn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new $t;u.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new We(u,d),g=new ws(-1,1,1,-1,0,1),_=null,S=null,f=!1,m,E=null,A=[],w=!1,C=performance.now();this.setSize=function(I,p){if(a.setSize(I,p),o!==null)o.setSize(I,p);if(l!==null)l.setSize(I,p);for(let b=0;b<A.length;b++){let L=A[b];if(L.setSize)L.setSize(I,p)}},this.setEffects=function(I){A=I,w=A.length>0&&A[0].isRenderPass===!0;let{width:p,height:b}=a;if(A.length>0&&o===null)o=new xn(p,b,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new xn(p,b,{type:An,depthBuffer:!1,stencilBuffer:!1});let L=s===!0&&A.some((k)=>k.needsDepthTexture===!0);if(L!==(a.depthTexture!==null)){if(L===!0&&c===null){if(c=new Ss(p,b),r===!0)c.format=$i,c.type=Js}a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L}for(let k=0;k<A.length;k++){let O=A[k];if(O.setSize)O.setSize(p,b);if(L&&O.needsDepthTexture===!0&&O.setDepthTexture)O.setDepthTexture(c)}},this.begin=function(I,p){if(f)return!1;if(I.toneMapping===Ci&&A.length===0)return!1;if(E=p,p!==null){let{width:b,height:L}=p;if(a.width!==b||a.height!==L)this.setSize(b,L)}if(w===!1)I.setRenderTarget(a);return m=I.toneMapping,I.toneMapping=Ci,!0},this.hasRenderPass=function(){return w},this.end=function(I){I.toneMapping=m,f=!0;let p=performance.now(),b=(p-C)/1000;C=p;let L=a,k=o;for(let O=0;O<A.length;O++){let X=A[O];if(X.enabled===!1)continue;if(X.render(I,k,L,b),X.needsSwap!==!1)L=k,k=k===o?l:o}if(_!==I.outputColorSpace||S!==I.toneMapping){if(_=I.outputColorSpace,S=I.toneMapping,d.defines={},Rt.getTransfer(_)===Xt)d.defines.SRGB_TRANSFER="";let O=bv[S];if(O)d.defines[O]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,I.setRenderTarget(E),I.render(h,g),E=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),d.dispose()}}var xm=new Mn,vm=new Ss(1,1),ym=new $l(1),Mm=new Hl,Sm=new Eu,bm=new Zl,$p=[],Kp=[],Qp=new Float32Array(16),jp=new Float32Array(9),em=new Float32Array(4);function sa(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=$p[s];if(r===void 0)r=new Float32Array(s),$p[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Sn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function bn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function mc(e,t){let n=Kp[t];if(n===void 0)n=new Int32Array(t),Kp[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Tv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Av(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Sn(n,t))return;e.uniform2fv(this.addr,t),bn(n,t)}}function Ev(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Sn(n,t))return;e.uniform3fv(this.addr,t),bn(n,t)}}function Rv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Sn(n,t))return;e.uniform4fv(this.addr,t),bn(n,t)}}function Cv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bn(n,t)}else{if(Sn(n,i))return;em.set(i),e.uniformMatrix2fv(this.addr,!1,em),bn(n,i)}}function Iv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bn(n,t)}else{if(Sn(n,i))return;jp.set(i),e.uniformMatrix3fv(this.addr,!1,jp),bn(n,i)}}function Pv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bn(n,t)}else{if(Sn(n,i))return;Qp.set(i),e.uniformMatrix4fv(this.addr,!1,Qp),bn(n,i)}}function Lv(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Dv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Sn(n,t))return;e.uniform2iv(this.addr,t),bn(n,t)}}function Nv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Sn(n,t))return;e.uniform3iv(this.addr,t),bn(n,t)}}function Uv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Sn(n,t))return;e.uniform4iv(this.addr,t),bn(n,t)}}function Fv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Ov(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Sn(n,t))return;e.uniform2uiv(this.addr,t),bn(n,t)}}function Bv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Sn(n,t))return;e.uniform3uiv(this.addr,t),bn(n,t)}}function zv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Sn(n,t))return;e.uniform4uiv(this.addr,t),bn(n,t)}}function gc(e){if(e.version===0)e.compareFunction=yu,e.needsUpdate=!0;return e}function kv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=gc(vm);else r=xm;n.setTexture2D(t||r,s)}function Gv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Sm,s)}function Hv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=gc(ym);else r=bm;n.setTextureCube(t||r,s)}function Wv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Mm,s)}function Vv(e){switch(e){case 5126:return Tv;case 35664:return Av;case 35665:return Ev;case 35666:return Rv;case 35674:return Cv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Wv}}function Xv(e,t){e.uniform1fv(this.addr,t)}function qv(e,t){let n=sa(t,this.size,2);e.uniform2fv(this.addr,n)}function Yv(e,t){let n=sa(t,this.size,3);e.uniform3fv(this.addr,n)}function Zv(e,t){let n=sa(t,this.size,4);e.uniform4fv(this.addr,n)}function Jv(e,t){let n=sa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $v(e,t){let n=sa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Kv(e,t){let n=sa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Qv(e,t){e.uniform1iv(this.addr,t)}function jv(e,t){e.uniform2iv(this.addr,t)}function ey(e,t){e.uniform3iv(this.addr,t)}function ty(e,t){e.uniform4iv(this.addr,t)}function ny(e,t){e.uniform1uiv(this.addr,t)}function iy(e,t){e.uniform2uiv(this.addr,t)}function sy(e,t){e.uniform3uiv(this.addr,t)}function ry(e,t){e.uniform4uiv(this.addr,t)}function ay(e,t,n){let i=this.cache,s=t.length,r=mc(n,s);if(!Sn(i,r))e.uniform1iv(this.addr,r),bn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=gc(vm);else a=xm;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function oy(e,t,n){let i=this.cache,s=t.length,r=mc(n,s);if(!Sn(i,r))e.uniform1iv(this.addr,r),bn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Sm,r[a])}function ly(e,t,n){let i=this.cache,s=t.length,r=mc(n,s);if(!Sn(i,r))e.uniform1iv(this.addr,r),bn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=gc(ym);else a=bm;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function cy(e,t,n){let i=this.cache,s=t.length,r=mc(n,s);if(!Sn(i,r))e.uniform1iv(this.addr,r),bn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Mm,r[a])}function hy(e){switch(e){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return Zv;case 35674:return Jv;case 35675:return $v;case 35676:return Kv;case 5124:case 35670:return Qv;case 35667:case 35671:return jv;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}class wm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vv(t.type)}}class Tm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hy(t.type)}}class Am{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var ed=/(\w+)(\])?(\[|\.)?/g;function tm(e,t){e.seq.push(t),e.map[t.id]=t}function uy(e,t,n){let i=e.name,s=i.length;ed.lastIndex=0;while(!0){let r=ed.exec(i),a=ed.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){tm(n,c===void 0?new wm(o,e,t):new Tm(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Am(o),tm(n,d);n=d}}}class mo{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);uy(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function nm(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var dy=37297,fy=0;function py(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var im=new _t;function my(e){Rt._getMatrix(im,Rt.workingColorSpace,e);let t=`mat3( ${im.elements.map((n)=>n.toFixed(4))} )`;switch(Rt.getTransfer(e)){case _u:return[t,"LinearTransferOETF"];case Xt:return[t,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function sm(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+py(e.getShaderSource(t),o)}else return r}function gy(e,t){let n=my(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _y={[Wa]:"Linear",[Va]:"Reinhard",[Xa]:"Cineon",[qa]:"ACESFilmic",[Za]:"AgX",[Ys]:"Neutral",[Ya]:"Custom"};function xy(e,t){let n=_y[t];if(n===void 0)return ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var dc=new D;function vy(){Rt.getLuminanceCoefficients(dc);let e=dc.x.toFixed(4),t=dc.y.toFixed(4),n=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function yy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function My(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Sy(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function po(e){return e!==""}function rm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function am(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var by=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(e){return e.replace(by,wy)}function wy(e,t){let n=wt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nd(n)}var Ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(e){return e.replace(Ty,Ay)}function Ay(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Ey={[Ga]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function Ry(e){return Ey[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cy={[vs]:"ENVMAP_MODE_REFRACTION"};function Iy(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Cy[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Py={[up]:"ENVMAP_BLENDING_MULTIPLY",[dp]:"ENVMAP_BLENDING_MIX",[fp]:"ENVMAP_BLENDING_ADD"};function Ly(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Py[e.combine]||"ENVMAP_BLENDING_NONE"}function Dy(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Ry(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Iy(n),d=Ly(n),h=yy(n),g=My(r),_=s.createProgram(),S,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(po).join(`
`),S.length>0)S+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(po).join(`
`),f.length>0)f+=`
`}else S=[lm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),f=[lm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ci?"#define TONE_MAPPING":"",n.toneMapping!==Ci?wt.tonemapping_pars_fragment:"",n.toneMapping!==Ci?xy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,gy("linearToOutputTexel",n.outputColorSpace),vy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(po).join(`
`);if(a=nd(a),a=rm(a,n),a=am(a,n),o=nd(o),o=rm(o,n),o=am(o,n),a=om(a),o=om(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",n.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let E=m+S+a,A=m+f+o,w=nm(s,s.VERTEX_SHADER,E),C=nm(s,s.FRAGMENT_SHADER,A);if(s.attachShader(_,w),s.attachShader(_,C),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function I(k){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(w)||"",G=s.getShaderInfoLog(C)||"",z=O.trim(),K=X.trim(),ie=G.trim(),V=!0,ae=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,w,C);else{let Z=sm(s,w,"vertex"),ee=sm(s,C,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+z+`
`+Z+`
`+ee)}else if(z!=="")ut("WebGLProgram: Program Info Log:",z);else if(K===""||ie==="")ae=!1;if(ae)k.diagnostics={runnable:V,programLog:z,vertexShader:{log:K,prefix:S},fragmentShader:{log:ie,prefix:f}}}s.deleteShader(w),s.deleteShader(C),p=new mo(s,_),b=Sy(s,_)}let p;this.getUniforms=function(){if(p===void 0)I(this);return p};let b;this.getAttributes=function(){if(b===void 0)I(this);return b};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=s.getProgramParameter(_,dy);return L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=C,this}var Ny=0;class Em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Rm(e),t.set(e,n);return n}}class Rm{constructor(e){this.id=Ny++,this.code=e,this.usedTimes=0}}function Uy(e){return e===Ks||e===zl||e===kl}function Fy(e,t,n,i,s,r){let a=new eo,o=new Em,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function _(p,b,L,k,O,X){let G=k.fog,z=O.geometry,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?k.environment:null,ie=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=t.get(p.envMap||K,ie),ae=h[p.type],Z=i.precision;if(p.precision!==null){if(Z=i.getMaxPrecision(p.precision),Z!==p.precision)ut("WebGLProgram.getParameters:",p.precision,"not supported, using",Z,"instead.")}let ee=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Be=ee!==void 0?ee.length:0,Pe=0;if(z.morphAttributes.position!==void 0)Pe=1;if(z.morphAttributes.normal!==void 0)Pe=2;if(z.morphAttributes.color!==void 0)Pe=3;let se,pe,me,xe;if(ae){let Ie=Li[ae];se=Ie.vertexShader,pe=Ie.fragmentShader}else{se=p.vertexShader,pe=p.fragmentShader;let Ie=o.getVertexShaderStage(p),ct=o.getFragmentShaderStage(p);o.update(p,Ie,ct),me=Ie.id,xe=ct.id}let Je=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),mt=O.isInstancedMesh===!0,B=O.isBatchedMesh===!0,we=!!p.map,Qe=!!p.matcap,re=!!V,_e=re&&V.isPMREMTexture===!0,Me=!!p.aoMap,Te=!!p.lightMap,Ce=!!p.bumpMap&&p.wireframe===!1,$e=!!p.normalMap,Ve=!!p.displacementMap,vt=!!p.emissiveMap,xt=!!p.metalnessMap,lt=!!p.roughnessMap,F=p.anisotropy>0,hn=p.clearcoat>0,nt=p.diffuseRoughness>0,Mt=p.dispersion>0,fe=p.retroreflectivity>0,Ft=p.iridescence>0,st=p.sheen>0,rt=p.transmission>0,sn=F&&!!p.anisotropyMap,T=hn&&!!p.clearcoatMap,v=hn&&!!p.clearcoatNormalMap,H=hn&&!!p.clearcoatRoughnessMap,le=nt&&!!p.diffuseRoughnessMap,oe=Ft&&!!p.iridescenceMap,ye=Ft&&!!p.iridescenceThicknessMap,Ae=st&&!!p.sheenColorMap,J=st&&!!p.sheenRoughnessMap,te=!!p.specularMap,be=!!p.specularColorMap,ze=!!p.specularIntensityMap,P=rt&&!!p.transmissionMap,j=rt&&!!p.thicknessMap,ne=!!p.gradientMap,ce=!!p.alphaMap,Re=p.alphaTest>0,Le=!!p.alphaHash,ke=!!p.extensions,Se=Ci;if(p.toneMapped){if(Je===null||Je.isXRRenderTarget===!0)Se=e.toneMapping}let pt=_e?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Xe={shaderID:ae,shaderType:p.type,shaderName:p.name,vertexShader:se,fragmentShader:pe,defines:p.defines,customVertexShaderID:me,customFragmentShaderID:xe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Z,batching:B,batchingColor:B&&O._colorsTexture!==null,instancing:mt,instancingColor:mt&&O.instanceColor!==null,instancingMorph:mt&&O.morphTexture!==null,outputColorSpace:Je===null?e.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:we,matcap:Qe,envMap:re,envMapMode:re&&V.mapping,envMapPMREM:_e,envMapMaxLod:_e?pt.length-1:null,envMapSize:_e?pt[0].width:null,aoMap:Me,lightMap:Te,bumpMap:Ce,normalMap:$e,displacementMap:Ve,emissiveMap:vt,normalMapObjectSpace:$e&&p.normalMapType===wp,normalMapTangentSpace:$e&&p.normalMapType===mu,packedNormalMap:$e&&p.normalMapType===mu&&Uy(p.normalMap.format),metalnessMap:xt,roughnessMap:lt,anisotropy:F,anisotropyMap:sn,clearcoat:hn,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:nt,diffuseRoughnessMap:le,dispersion:Mt,retroreflection:fe,iridescence:Ft,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:st,sheenColorMap:Ae,sheenRoughnessMap:J,specularMap:te,specularColorMap:be,specularIntensityMap:ze,transmission:rt,transmissionMap:P,thicknessMap:j,gradientMap:ne,opaque:p.transparent===!1&&p.blending===Ha&&p.alphaToCoverage===!1,alphaMap:ce,alphaTest:Re,alphaHash:Le,combine:p.combine,mapUv:we&&g(p.map.channel),aoMapUv:Me&&g(p.aoMap.channel),lightMapUv:Te&&g(p.lightMap.channel),bumpMapUv:Ce&&g(p.bumpMap.channel),normalMapUv:$e&&g(p.normalMap.channel),displacementMapUv:Ve&&g(p.displacementMap.channel),emissiveMapUv:vt&&g(p.emissiveMap.channel),metalnessMapUv:xt&&g(p.metalnessMap.channel),roughnessMapUv:lt&&g(p.roughnessMap.channel),anisotropyMapUv:sn&&g(p.anisotropyMap.channel),clearcoatMapUv:T&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(p.sheenRoughnessMap.channel),specularMapUv:te&&g(p.specularMap.channel),specularColorMapUv:be&&g(p.specularColorMap.channel),specularIntensityMapUv:ze&&g(p.specularIntensityMap.channel),transmissionMapUv:P&&g(p.transmissionMap.channel),thicknessMapUv:j&&g(p.thicknessMap.channel),alphaMapUv:ce&&g(p.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($e||F),vertexNormals:!!z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(we||ce),fog:!!G,useFog:p.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||z.attributes.normal===void 0&&$e===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:Pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter((Ie)=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Se,decodeVideoTexture:we&&p.map.isVideoTexture===!0&&Rt.getTransfer(p.map.colorSpace)===Xt,decodeVideoTextureEmissive:vt&&p.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(p.emissiveMap.colorSpace)===Xt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Zn,flipSided:p.side===Fn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ke&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&p.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function S(p){let b=[];if(p.shaderID)b.push(p.shaderID);else b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let L in p.defines)b.push(L),b.push(p.defines[L]);if(p.isRawShaderMaterial===!1)f(b,p),m(b,p);return b.push(p.customProgramCacheKey),b.join()}function f(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function m(p,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(p.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);p.push(a.mask)}function E(p){let b=h[p.type],L;if(b){let k=Li[b];L=is.clone(k.uniforms)}else L=p.uniforms;return L}function A(p,b){let L=u.get(b);if(L!==void 0)++L.usedTimes;else L=new Dy(e,b,p,s),c.push(L),u.set(b,L);return L}function w(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function C(p){o.remove(p)}function I(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:E,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:I}}function Oy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function By(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function cm(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function hm(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let g=0;if(h.isInstancedMesh)g+=2;if(h.isSkinnedMesh)g+=1;return g}function o(h,g,_,S,f,m){let E=e[t];if(E===void 0)E={id:h.id,object:h,geometry:g,material:_,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:f,group:m},e[t]=E;else E.id=h.id,E.object=h,E.geometry=g,E.material=_,E.materialVariant=a(h),E.groupOrder=S,E.renderOrder=h.renderOrder,E.z=f,E.group=m;return t++,E}function l(h,g,_,S,f,m,E){if(E.reversedDepth===!0)f=-f;let A=o(h,g,_,S,f,m);if(_.transmission>0)i.push(A);else if(_.transparent===!0)s.push(A);else n.push(A)}function c(h,g,_,S,f,m){let E=o(h,g,_,S,f,m);if(_.transmission>0)i.unshift(E);else if(_.transparent===!0)s.unshift(E);else n.unshift(E)}function u(h,g){if(n.length>1)n.sort(h||By);if(i.length>1)i.sort(g||cm);if(s.length>1)s.sort(g||cm)}function d(){for(let h=t,g=e.length;h<g;h++){let _=e[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function zy(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new hm,e.set(i,[a]);else if(s>=r.length)a=new hm,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function ky(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new je};break;case"SpotLight":n={position:new D,direction:new D,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new je,groundColor:new je};break;case"RectAreaLight":n={color:new je,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Gy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Hy=0;function Wy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Vy(e){let t=new ky,n=Gy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Dt,a=new Dt;function o(c){let u=0,d=0,h=0,g=0,_=0,S=0,f=0,m=0,E=0,A=0,w=0,C=0,I=0,p=0,b=0,L=0;c.sort(Wy);for(let O=0,X=c.length;O<X;O++){let G=c[O],{color:z,intensity:K,distance:ie}=G,V=null;if(G.shadow&&G.shadow.map)if(G.shadow.map.texture.format===Ks)V=G.shadow.map.texture;else V=G.shadow.map.depthTexture||G.shadow.map.texture;if(G.isAmbientLight)u+=z.r*K,d+=z.g*K,h+=z.b*K;else if(G.isSunLight){let ae=t.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Z=G.shadow,ee=n.get(G);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[_]=ee,i.sunShadowMap[_]=V;let Be=Z.getViewportCount();for(let Pe=0;Pe<Be;Pe++)i.sunShadowMatrix[S+Pe]=Z.getMatrix(Pe),i.sunShadowCascade[S+Pe]=Z._cascadeData[Pe];S+=Be,_++}i.sun[g]=ae,g++}else if(G.isDirectionalLight){let ae=t.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Z=G.shadow,ee=n.get(G);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,i.directionalShadow[f]=ee,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=G.shadow.matrix,C++}i.directional[f]=ae,f++}else if(G.isSpotLight){let ae=t.get(G);ae.position.setFromMatrixPosition(G.matrixWorld),ae.color.copy(z).multiplyScalar(K),ae.distance=ie,ae.coneCos=Math.cos(G.angle),ae.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ae.decay=G.decay,i.spot[E]=ae;let Z=G.shadow;if(G.map){if(i.spotLightMap[b]=G.map,b++,Z.updateMatrices(G),G.castShadow)L++}if(i.spotLightMatrix[E]=Z.matrix,G.castShadow){let ee=n.get(G);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,i.spotShadow[E]=ee,i.spotShadowMap[E]=V,p++}E++}else if(G.isRectAreaLight){let ae=t.get(G);ae.color.copy(z).multiplyScalar(K),ae.halfWidth.set(G.width*0.5,0,0),ae.halfHeight.set(0,G.height*0.5,0),i.rectArea[A]=ae,A++}else if(G.isPointLight){let ae=t.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),ae.distance=G.distance,ae.decay=G.decay,G.castShadow){let Z=G.shadow,ee=n.get(G);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,ee.shadowCameraNear=Z.camera.near,ee.shadowCameraFar=Z.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=G.shadow.matrix,I++}i.point[m]=ae,m++}else if(G.isHemisphereLight){let ae=t.get(G);ae.skyColor.copy(G.color).multiplyScalar(K),ae.groundColor.copy(G.groundColor).multiplyScalar(K),i.hemi[w]=ae,w++}}if(A>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2;else i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let k=i.hash;if(k.sunLength!==g||k.directionalLength!==f||k.pointLength!==m||k.spotLength!==E||k.rectAreaLength!==A||k.hemiLength!==w||k.numSunShadows!==_||k.numDirectionalShadows!==C||k.numPointShadows!==I||k.numSpotShadows!==p||k.numSpotMaps!==b)i.sun.length=g,i.directional.length=f,i.spot.length=E,i.rectArea.length=A,i.point.length=m,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,k.sunLength=g,k.directionalLength=f,k.pointLength=m,k.spotLength=E,k.rectAreaLength=A,k.hemiLength=w,k.numSunShadows=_,k.numDirectionalShadows=C,k.numPointShadows=I,k.numSpotShadows=p,k.numSpotMaps=b,i.version=Hy++}function l(c,u){let d=0,h=0,g=0,_=0,S=0,f=0,m=u.matrixWorldInverse;for(let E=0,A=c.length;E<A;E++){let w=c[E];if(w.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(w.isSpotLight){let C=i.spot[_];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),_++}else if(w.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(w.width*0.5,0,0),C.halfHeight.set(0,w.height*0.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let C=i.point[g];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let C=i.hemi[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function um(e){let t=new Vy(e),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xy(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new um(e),t.set(s,[o]);else if(r>=a.length)o=new um(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yy=`uniform sampler2D shadow_pass;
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
}`,Zy=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Jy=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],dm=new Dt,fo=new D,td=new D;function $y(e,t,n){let i=new Xs,s=new de,r=new de,a=new Jt,o=new Bu,l=new zu,c={},u=n.maxTextureSize,d={[Xr]:Fn,[Fn]:Xr,[Zn]:Zn},h=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:qy,fragmentShader:Yy}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new $t;_.setAttribute("position",new Ri(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new We(_,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let m=this.type;this.render=function(I,p,b){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(I.length===0)return;if(this.type===Of)ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ga;let L=e.getRenderTarget(),k=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),X=e.state;if(X.setBlending(Zi),X.buffers.depth.getReversed()===!0)X.buffers.color.setClear(0,0,0,0);else X.buffers.color.setClear(1,1,1,1);X.buffers.depth.setTest(!0),X.setScissorTest(!1);let G=m!==this.type;if(G)p.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((K)=>K.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,K=I.length;z<K;z++){let ie=I[z],V=ie.shadow;if(V===void 0){ut("WebGLShadowMap:",ie,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ae=V.getFrameExtents();if(s.multiply(ae),r.copy(V.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,V.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,V.mapSize.y=r.y}let Z=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||G===!0){if(V.map!==null){if(V.map.depthTexture!==null)V.map.depthTexture.dispose(),V.map.depthTexture=null;V.map.dispose()}if(this.type===Vr){if(ie.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new xn(s.x,s.y,{format:Ks,type:An,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),V.map.texture.name=ie.name+".shadowMap",V.map.depthTexture=new Ss(s.x,s.y,Ii),V.map.depthTexture.name=ie.name+".shadowMapDepth",V.map.depthTexture.format=$s,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ii,V.map.depthTexture.magFilter=ii}else{if(ie.isPointLight)V.map=new pc(s.x),V.map.depthTexture=new $l(s.x,ys);else V.map=new xn(s.x,s.y),V.map.depthTexture=new Ss(s.x,s.y,ys);if(V.map.depthTexture.name=ie.name+".shadowMap",V.map.depthTexture.format=$s,this.type===Ga)V.map.depthTexture.compareFunction=Z?vu:xu,V.map.depthTexture.minFilter=Jn,V.map.depthTexture.magFilter=Jn;else V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ii,V.map.depthTexture.magFilter=ii}V.camera.updateProjectionMatrix()}if(V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y))V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();if(ie.isPointLight!==!0)V.updateMatrices(ie,b);let Be=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Pe=0;Pe<ee;Pe++){let se=V.getCamera(Pe);if(ie.isPointLight){let{camera:pe,matrix:me}=V,xe=ie.distance||pe.far;if(xe!==pe.far)pe.far=xe,pe.updateProjectionMatrix();fo.setFromMatrixPosition(ie.matrixWorld),pe.position.copy(fo),td.copy(pe.position),td.add(Zy[Pe]),pe.up.copy(Jy[Pe]),pe.lookAt(td),pe.updateMatrixWorld(),me.makeTranslation(-fo.x,-fo.y,-fo.z),dm.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(dm,pe.coordinateSystem,pe.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Pe),e.clear();else{if(Pe===0)e.setRenderTarget(V.map),e.clear();let pe=V.getViewport(Pe);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),X.viewport(a)}i=V.getFrustum(Pe),w(p,b,se,ie,Be,this.type)}if(V.isPointLightShadow!==!0&&this.type===Vr)E(V,b);V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(L,k,O)};function E(I,p){let b=t.update(S);if(h.defines.VSM_SAMPLES!==I.blurSamples)h.defines.VSM_SAMPLES=I.blurSamples,g.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new xn(s.x,s.y,{format:Ks,type:An});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);h.uniforms.shadow_pass.value=I.map.depthTexture,h.uniforms.resolution.value.set(I.map.width,I.map.height),h.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(p,null,b,h,S,null),g.uniforms.shadow_pass.value=I.mapPass.texture,g.uniforms.resolution.value.set(I.map.width,I.map.height),g.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(p,null,b,g,S,null)}function A(I,p,b,L){let k=null,O=b.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)k=O;else if(k=b.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let X=k.uuid,G=p.uuid,z=c[X];if(z===void 0)z={},c[X]=z;let K=z[G];if(K===void 0)K=k.clone(),z[G]=K,p.addEventListener("dispose",C);k=K}if(k.visible=p.visible,k.wireframe=p.wireframe,L===Vr)k.side=p.shadowSide!==null?p.shadowSide:p.side;else k.side=p.shadowSide!==null?p.shadowSide:d[p.side];if(k.alphaMap=p.alphaMap,k.alphaTest=p.alphaToCoverage===!0?0.5:p.alphaTest,k.map=p.map,k.clipShadows=p.clipShadows,k.clippingPlanes=p.clippingPlanes,k.clipIntersection=p.clipIntersection,k.displacementMap=p.displacementMap,k.displacementScale=p.displacementScale,k.displacementBias=p.displacementBias,k.wireframeLinewidth=p.wireframeLinewidth,k.linewidth=p.linewidth,b.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let X=e.properties.get(k);X.light=b}return k}function w(I,p,b,L,k,O){if(I.visible===!1)return;if(I.layers.test(k)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&O===Vr)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,I.matrixWorld);let z=t.update(I),K=I.material;if(Array.isArray(K)){let ie=z.groups;for(let V=0,ae=ie.length;V<ae;V++){let Z=ie[V],ee=K[Z.materialIndex];if(ee&&ee.visible){let Be=A(I,ee,L,O);I.onBeforeShadow(e,I,p,b,z,Be,Z),e.renderBufferDirect(b,null,z,Be,I,Z),I.onAfterShadow(e,I,p,b,z,Be,Z)}}}else if(K.visible){let ie=A(I,K,L,O);I.onBeforeShadow(e,I,p,b,z,ie,null),e.renderBufferDirect(b,null,z,ie,I,null),I.onAfterShadow(e,I,p,b,z,ie,null)}}}let G=I.children;for(let z=0,K=G.length;z<K;z++)w(G[z],p,b,L,k,O)}function C(I){I.target.removeEventListener("dispose",C);for(let b in c){let L=c[b],k=I.target.uuid;if(k in L)L[k].dispose(),delete L[k]}}}function Ky(e,t){function n(){let P=!1,j=new Jt,ne=null,ce=new Jt(0,0,0,0);return{setMask:function(Re){if(ne!==Re&&!P)e.colorMask(Re,Re,Re,Re),ne=Re},setLocked:function(Re){P=Re},setClear:function(Re,Le,ke,Se,pt){if(pt===!0)Re*=Se,Le*=Se,ke*=Se;if(j.set(Re,Le,ke,Se),ce.equals(j)===!1)e.clearColor(Re,Le,ke,Se),ce.copy(j)},reset:function(){P=!1,ne=null,ce.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,ne=null,ce=null,Re=null;return{setReversed:function(Le){if(j!==Le){let ke=t.get("EXT_clip_control");if(Le)ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT);else ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);j=Le;let Se=Re;Re=null,this.setClear(Se)}},getReversed:function(){return j},setTest:function(Le){if(Le)ve(e.DEPTH_TEST);else mt(e.DEPTH_TEST)},setMask:function(Le){if(ne!==Le&&!P)e.depthMask(Le),ne=Le},setFunc:function(Le){if(j)Le=Dp[Le];if(ce!==Le){switch(Le){case sp:e.depthFunc(e.NEVER);break;case rp:e.depthFunc(e.ALWAYS);break;case ap:e.depthFunc(e.LESS);break;case Ph:e.depthFunc(e.LEQUAL);break;case op:e.depthFunc(e.EQUAL);break;case lp:e.depthFunc(e.GEQUAL);break;case cp:e.depthFunc(e.GREATER);break;case hp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=Le}},setLocked:function(Le){P=Le},setClear:function(Le){if(Re!==Le){if(Re=Le,j)Le=1-Le;e.clearDepth(Le)}},reset:function(){P=!1,ne=null,ce=null,Re=null,j=!1}}}function s(){let P=!1,j=null,ne=null,ce=null,Re=null,Le=null,ke=null,Se=null,pt=null;return{setTest:function(Xe){if(!P)if(Xe)ve(e.STENCIL_TEST);else mt(e.STENCIL_TEST)},setMask:function(Xe){if(j!==Xe&&!P)e.stencilMask(Xe),j=Xe},setFunc:function(Xe,Ie,ct){if(ne!==Xe||ce!==Ie||Re!==ct)e.stencilFunc(Xe,Ie,ct),ne=Xe,ce=Ie,Re=ct},setOp:function(Xe,Ie,ct){if(Le!==Xe||ke!==Ie||Se!==ct)e.stencilOp(Xe,Ie,ct),Le=Xe,ke=Ie,Se=ct},setLocked:function(Xe){P=Xe},setClear:function(Xe){if(pt!==Xe)e.clearStencil(Xe),pt=Xe},reset:function(){P=!1,j=null,ne=null,ce=null,Re=null,Le=null,ke=null,Se=null,pt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},g=new WeakMap,_=[],S=null,f=!1,m=null,E=null,A=null,w=null,C=null,I=null,p=null,b=new je(0,0,0),L=0,k=!1,O=null,X=null,G=null,z=null,K=null,ie=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ae=0,Z=e.getParameter(e.VERSION);if(Z.indexOf("WebGL")!==-1)ae=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=ae>=1;else if(Z.indexOf("OpenGL ES")!==-1)ae=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=ae>=2;let ee=null,Be={},Pe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),pe=new Jt().fromArray(Pe),me=new Jt().fromArray(se);function xe(P,j,ne,ce){let Re=new Uint8Array(4),Le=e.createTexture();e.bindTexture(P,Le),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ke=0;ke<ne;ke++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(j,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Re);else e.texImage2D(j+ke,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return Le}let Je={};Je[e.TEXTURE_2D]=xe(e.TEXTURE_2D,e.TEXTURE_2D,1),Je[e.TEXTURE_CUBE_MAP]=xe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[e.TEXTURE_2D_ARRAY]=xe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Je[e.TEXTURE_3D]=xe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(e.DEPTH_TEST),a.setFunc(Ph),$e(!1),Ve(Rh),ve(e.CULL_FACE),Te(Zi);function ve(P){if(u[P]!==!0)e.enable(P),u[P]=!0}function mt(P){if(u[P]!==!1)e.disable(P),u[P]=!1}function B(P,j){if(P===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===j&&h[e.READ_FRAMEBUFFER]===j)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,j),h[e.DRAW_FRAMEBUFFER]=j,h[e.READ_FRAMEBUFFER]=j,!0}if(h[P]===j)return!1;return e.bindFramebuffer(P,j),h[P]=j,!0}function we(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return h[P]||null}function Qe(P,j){let ne=_,ce=!1;if(P){if(ne=g.get(j),ne===void 0)ne=[],g.set(j,ne);let Re=P.textures;if(ne.length!==Re.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let Le=0,ke=Re.length;Le<ke;Le++)ne[Le]=e.COLOR_ATTACHMENT0+Le;ne.length=Re.length,ce=!0}}else if(ne[0]!==e.BACK)ne[0]=e.BACK,ce=!0;if(ce)e.drawBuffers(ne)}function re(P){if(S!==P)return e.useProgram(P),S=P,!0;return!1}let _e={[qr]:e.FUNC_ADD,[zf]:e.FUNC_SUBTRACT,[kf]:e.FUNC_REVERSE_SUBTRACT};_e[Gf]=e.MIN,_e[Hf]=e.MAX;let Me={[Wf]:e.ZERO,[Vf]:e.ONE,[Xf]:e.SRC_COLOR,[Yf]:e.SRC_ALPHA,[jf]:e.SRC_ALPHA_SATURATE,[Kf]:e.DST_COLOR,[Jf]:e.DST_ALPHA,[qf]:e.ONE_MINUS_SRC_COLOR,[Zf]:e.ONE_MINUS_SRC_ALPHA,[Qf]:e.ONE_MINUS_DST_COLOR,[$f]:e.ONE_MINUS_DST_ALPHA,[ep]:e.CONSTANT_COLOR,[tp]:e.ONE_MINUS_CONSTANT_COLOR,[np]:e.CONSTANT_ALPHA,[ip]:e.ONE_MINUS_CONSTANT_ALPHA};function Te(P,j,ne,ce,Re,Le,ke,Se,pt,Xe){if(P===Zi){if(f===!0)mt(e.BLEND),f=!1;return}if(f===!1)ve(e.BLEND),f=!0;if(P!==Bf){if(P!==m||Xe!==k){if(E!==qr||C!==qr)e.blendEquation(e.FUNC_ADD),E=qr,C=qr;if(Xe)switch(P){case Ha:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ot:e.blendFunc(e.ONE,e.ONE);break;case Ch:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ih:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ht("WebGLState: Invalid blending: ",P);break}else switch(P){case Ha:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ot:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ch:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",P);break}A=null,w=null,I=null,p=null,b.set(0,0,0),L=0,m=P,k=Xe}return}if(Re=Re||j,Le=Le||ne,ke=ke||ce,j!==E||Re!==C)e.blendEquationSeparate(_e[j],_e[Re]),E=j,C=Re;if(ne!==A||ce!==w||Le!==I||ke!==p)e.blendFuncSeparate(Me[ne],Me[ce],Me[Le],Me[ke]),A=ne,w=ce,I=Le,p=ke;if(Se.equals(b)===!1||pt!==L)e.blendColor(Se.r,Se.g,Se.b,pt),b.copy(Se),L=pt;m=P,k=!1}function Ce(P,j){P.side===Zn?mt(e.CULL_FACE):ve(e.CULL_FACE);let ne=P.side===Fn;if(j)ne=!ne;$e(ne),P.blending===Ha&&P.transparent===!1?Te(Zi):Te(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ce=P.stencilWrite;if(o.setTest(ce),ce)o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);xt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ve(e.SAMPLE_ALPHA_TO_COVERAGE):mt(e.SAMPLE_ALPHA_TO_COVERAGE)}function $e(P){if(O!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);O=P}}function Ve(P){if(P!==Uf){if(ve(e.CULL_FACE),P!==X)if(P===Rh)e.cullFace(e.BACK);else if(P===Ff)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else mt(e.CULL_FACE);X=P}function vt(P){if(P!==G){if(V)e.lineWidth(P);G=P}}function xt(P,j,ne){if(P){if(ve(e.POLYGON_OFFSET_FILL),z!==j||K!==ne){if(z=j,K=ne,a.getReversed())j=-j,ne=-ne;e.polygonOffset(j,ne)}}else mt(e.POLYGON_OFFSET_FILL)}function lt(P){if(P)ve(e.SCISSOR_TEST);else mt(e.SCISSOR_TEST)}function F(P){if(P===void 0)P=e.TEXTURE0+ie-1;if(ee!==P)e.activeTexture(P),ee=P}function hn(P,j,ne){if(ne===void 0)if(ee===null)ne=e.TEXTURE0+ie-1;else ne=ee;let ce=Be[ne];if(ce===void 0)ce={type:void 0,texture:void 0},Be[ne]=ce;if(ce.type!==P||ce.texture!==j){if(ee!==ne)e.activeTexture(ne),ee=ne;e.bindTexture(P,j||Je[P]),ce.type=P,ce.texture=j}}function nt(){let P=Be[ee];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function Mt(){try{e.compressedTexImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function Ft(){try{e.texSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function st(){try{e.texSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function sn(){try{e.compressedTexSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function T(){try{e.texStorage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function v(){try{e.texStorage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function H(){try{e.texImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function le(){try{e.texImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function oe(P){if(d[P]!==void 0)return d[P];else return e.getParameter(P)}function ye(P,j){if(d[P]!==j)e.pixelStorei(P,j),d[P]=j}function Ae(P){if(pe.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),pe.copy(P)}function J(P){if(me.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),me.copy(P)}function te(P,j){let ne=c.get(j);if(ne===void 0)ne=new WeakMap,c.set(j,ne);let ce=ne.get(P);if(ce===void 0)ce=e.getUniformBlockIndex(j,P.name),e.uniformBlockBinding(j,ce,ce),ne.set(P,ce)}function be(P,j,ne){let Re=c.get(j).get(P);if(l[Re]!==ne)e.bindBufferBase(e.UNIFORM_BUFFER,Re,ne),l[Re]=ne}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,Be={},h={},l={},g=new WeakMap,_=[],S=null,f=!1,m=null,E=null,A=null,w=null,C=null,I=null,p=null,b=new je(0,0,0),L=0,k=!1,O=null,X=null,G=null,z=null,K=null,pe.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:mt,bindFramebuffer:B,getBoundFramebuffer:we,drawBuffers:Qe,useProgram:re,setBlending:Te,setMaterial:Ce,setFlipSided:$e,setCullFace:Ve,setLineWidth:vt,setPolygonOffset:xt,setScissorTest:lt,activeTexture:F,bindTexture:hn,unbindTexture:nt,compressedTexImage2D:Mt,compressedTexImage3D:fe,texImage2D:H,texImage3D:le,pixelStorei:ye,getParameter:oe,updateUBOMapping:te,uniformBlockBinding:be,texStorage2D:T,texStorage3D:v,texSubImage2D:Ft,texSubImage3D:st,compressedTexSubImage2D:rt,compressedTexSubImage3D:sn,scissor:Ae,viewport:J,reset:ze}}function Qy(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,d=new Set,h,g=new WeakMap,_=new Set,S=new FinalizationRegistry((T)=>_.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function m(T,v){return f?new OffscreenCanvas(T,v):Oa("canvas")}function E(T,v,H){let le=1,oe=sn(T);if(oe.width>H||oe.height>H)le=H/Math.max(oe.width,oe.height);if(le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ye=Math.floor(le*oe.width),Ae=Math.floor(le*oe.height);if(h===void 0)h=m(ye,Ae);let J=v?m(ye,Ae):h;return J.width=ye,J.height=Ae,J.getContext("2d").drawImage(T,0,0,ye,Ae),ut("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ye+"x"+Ae+")."),J}else{if("data"in T)ut("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+").");return T}return T}function A(T){if(T.type===Ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function w(T){e.generateMipmap(T)}function C(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function I(T,v,H,le,oe,ye=!1){if(T!==null){if(e[T]!==void 0)return e[T];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Ae;if(le){if(Ae=t.get("EXT_texture_norm16"),!Ae)ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J=v;if(v===e.RED){if(H===e.FLOAT)J=e.R32F;if(H===e.HALF_FLOAT)J=e.R16F;if(H===e.UNSIGNED_BYTE)J=e.R8;if(H===e.UNSIGNED_SHORT&&Ae)J=Ae.R16_EXT;if(H===e.SHORT&&Ae)J=Ae.R16_SNORM_EXT}if(v===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.R8UI;if(H===e.UNSIGNED_SHORT)J=e.R16UI;if(H===e.UNSIGNED_INT)J=e.R32UI;if(H===e.BYTE)J=e.R8I;if(H===e.SHORT)J=e.R16I;if(H===e.INT)J=e.R32I}if(v===e.RG){if(H===e.FLOAT)J=e.RG32F;if(H===e.HALF_FLOAT)J=e.RG16F;if(H===e.UNSIGNED_BYTE)J=e.RG8;if(H===e.UNSIGNED_SHORT&&Ae)J=Ae.RG16_EXT;if(H===e.SHORT&&Ae)J=Ae.RG16_SNORM_EXT}if(v===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RG8UI;if(H===e.UNSIGNED_SHORT)J=e.RG16UI;if(H===e.UNSIGNED_INT)J=e.RG32UI;if(H===e.BYTE)J=e.RG8I;if(H===e.SHORT)J=e.RG16I;if(H===e.INT)J=e.RG32I}if(v===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RGB8UI;if(H===e.UNSIGNED_SHORT)J=e.RGB16UI;if(H===e.UNSIGNED_INT)J=e.RGB32UI;if(H===e.BYTE)J=e.RGB8I;if(H===e.SHORT)J=e.RGB16I;if(H===e.INT)J=e.RGB32I}if(v===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(H===e.UNSIGNED_INT)J=e.RGBA32UI;if(H===e.BYTE)J=e.RGBA8I;if(H===e.SHORT)J=e.RGBA16I;if(H===e.INT)J=e.RGBA32I}if(v===e.RGB){if(H===e.UNSIGNED_SHORT&&Ae)J=Ae.RGB16_EXT;if(H===e.SHORT&&Ae)J=Ae.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(v===e.RGBA){let te=ye?_u:Rt.getTransfer(oe);if(H===e.FLOAT)J=e.RGBA32F;if(H===e.HALF_FLOAT)J=e.RGBA16F;if(H===e.UNSIGNED_BYTE)J=te===Xt?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&Ae)J=Ae.RGBA16_EXT;if(H===e.SHORT&&Ae)J=Ae.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function p(T,v){let H;if(T){if(v===null||v===ys||v===Js)H=e.DEPTH24_STENCIL8;else if(v===Ii)H=e.DEPTH32F_STENCIL8;else if(v===Ka)H=e.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===ys||v===Js)H=e.DEPTH_COMPONENT24;else if(v===Ii)H=e.DEPTH_COMPONENT32F;else if(v===Ka)H=e.DEPTH_COMPONENT16;return H}function b(T,v){if(A(T)===!0||T.isFramebufferTexture&&T.minFilter!==ii&&T.minFilter!==Jn)return Math.log2(Math.max(v.width,v.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return v.mipmaps.length;else return 1}function L(T){let v=new WeakRef(T);i.get(T).__ref=v,_.add(v),S.register(T,v,v)}function k(T){let v=i.get(T).__ref;if(v===void 0)return;_.delete(v),S.unregister(v)}function O(T){G(T.target)}function X(T){z(T.target)}function G(T){if(T.removeEventListener("dispose",O),k(T),ie(T),T.isVideoTexture)u.delete(T);if(T.isHTMLTexture)d.delete(T)}function z(T){T.removeEventListener("dispose",X),k(T),ae(T)}function K(){for(let T of _){let v=T.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)z(v);else G(v)}_.clear(),d.clear()}function ie(T){let v=i.get(T);if(v.__webglInit===void 0)return;let H=T.source,le=g.get(H);if(le){let oe=le[v.__cacheKey];if(oe.usedTimes--,oe.usedTimes===0)V(T);if(Object.keys(le).length===0)g.delete(H)}i.remove(T)}function V(T){let v=i.get(T);e.deleteTexture(v.__webglTexture);let H=T.source,le=g.get(H);delete le[v.__cacheKey],a.memory.textures--}function ae(T){let v=i.get(T);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T)G(H);if(T.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(v.__webglFramebuffer[oe]))for(let ye=0;ye<v.__webglFramebuffer[oe].length;ye++)e.deleteFramebuffer(v.__webglFramebuffer[oe][ye]);else e.deleteFramebuffer(v.__webglFramebuffer[oe]);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer[oe])}else{if(Array.isArray(v.__webglFramebuffer))for(let oe=0;oe<v.__webglFramebuffer.length;oe++)e.deleteFramebuffer(v.__webglFramebuffer[oe]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)e.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let oe=0;oe<v.__webglColorRenderbuffer.length;oe++)if(v.__webglColorRenderbuffer[oe])e.deleteRenderbuffer(v.__webglColorRenderbuffer[oe])}if(v.__webglDepthRenderbuffer)e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let le=T.textures;for(let oe=0,ye=le.length;oe<ye;oe++){let Ae=i.get(le[oe]);if(Ae.__webglTexture)e.deleteTexture(Ae.__webglTexture),a.memory.textures--;i.remove(le[oe])}i.remove(T)}let Z=0;function ee(){Z=0}function Be(){return Z}function Pe(T){Z=T}function se(){let T=Z;if(T>=s.maxTextures)ut("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,T}function pe(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function me(T,v){let H=i.get(T);if(T.isVideoTexture)st(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let le=T.image;if(le===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(H,T,v);return}}else if(T.isExternalTexture)H.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+v)}function xe(T,v){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Te(H,T,v);return}else if(T.isExternalTexture)H.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+v)}function Je(T,v){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Te(H,T,v);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+v)}function ve(T,v){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Ce(H,T,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+v)}let mt={[pp]:e.REPEAT,[Dl]:e.CLAMP_TO_EDGE,[mp]:e.MIRRORED_REPEAT},B={[ii]:e.NEAREST,[Nl]:e.NEAREST_MIPMAP_NEAREST,[Lh]:e.NEAREST_MIPMAP_LINEAR,[Jn]:e.LINEAR,[gp]:e.LINEAR_MIPMAP_NEAREST,[Yr]:e.LINEAR_MIPMAP_LINEAR},we={[Tp]:e.NEVER,[yu]:e.ALWAYS,[Ap]:e.LESS,[xu]:e.LEQUAL,[Ep]:e.EQUAL,[vu]:e.GEQUAL,[Rp]:e.GREATER,[Cp]:e.NOTEQUAL};function Qe(T,v){let{magFilter:H,minFilter:le}=v;if(v.type===Ii&&v.format!==$s&&v.format!==$i&&t.has("OES_texture_float_linear")===!1){if(H!==ii||le!==ii&&le!==Nl)ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");H=ii,le=le!==ii&&le!==Jn&&v.mipmaps.length>0?Nl:ii}if(e.texParameteri(T,e.TEXTURE_WRAP_S,mt[v.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,mt[v.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,mt[v.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,B[H]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,B[le]),v.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,we[v.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ii)return;if(v.minFilter!==Lh&&v.minFilter!==Yr)return;if(v.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let oe=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function re(T,v){let H=!1;if(T.__webglInit===void 0)T.__webglInit=!0,v.addEventListener("dispose",O),L(v);let le=v.source,oe=g.get(le);if(oe===void 0)oe={},g.set(le,oe);let ye=pe(v);if(ye!==T.__cacheKey){if(oe[ye]===void 0)oe[ye]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0;oe[ye].usedTimes++;let Ae=oe[T.__cacheKey];if(Ae!==void 0){if(oe[T.__cacheKey].usedTimes--,Ae.usedTimes===0)V(v)}T.__cacheKey=ye,T.__webglTexture=oe[ye].texture}return H}function _e(T,v,H){return Math.floor(Math.floor(T/H)/v)}function Me(T,v,H,le){let ye=T.updateRanges;if(ye.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,H,le,v.data);else{ye.sort((ze,P)=>ze.start-P.start);let Ae=0;for(let ze=1;ze<ye.length;ze++){let P=ye[Ae],j=ye[ze],ne=P.start+P.count,ce=_e(j.start,v.width,4),Re=_e(P.start,v.width,4);if(j.start<=ne+1&&ce===Re&&_e(j.start+j.count-1,v.width,4)===ce)P.count=Math.max(P.count,j.start+j.count-P.start);else++Ae,ye[Ae]=j}ye.length=Ae+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),te=n.getParameter(e.UNPACK_SKIP_PIXELS),be=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let ze=0,P=ye.length;ze<P;ze++){let j=ye[ze],ne=Math.floor(j.start/4),ce=Math.ceil(j.count/4),Re=ne%v.width,Le=Math.floor(ne/v.width),ke=ce,Se=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(e.UNPACK_SKIP_ROWS,Le),n.texSubImage2D(e.TEXTURE_2D,0,Re,Le,ke,1,H,le,v.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,te),n.pixelStorei(e.UNPACK_SKIP_ROWS,be)}}function Te(T,v,H){let le=e.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)le=e.TEXTURE_2D_ARRAY;if(v.isData3DTexture)le=e.TEXTURE_3D;let oe=re(T,v),ye=v.source;n.bindTexture(le,T.__webglTexture,e.TEXTURE0+H);let Ae=i.get(ye);if(ye.version!==Ae.__version||oe===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Se=Rt.getPrimaries(Rt.workingColorSpace),pt=v.colorSpace===Qs?null:Rt.getPrimaries(v.colorSpace),Xe=v.colorSpace===Qs||Se===pt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment);let te=E(v.image,!1,s.maxTextureSize);te=rt(v,te);let be=r.convert(v.format,v.colorSpace),ze=r.convert(v.type),P=I(v.internalFormat,be,ze,v.normalized,v.colorSpace,v.isVideoTexture);Qe(le,v);let j,ne=v.mipmaps,ce=v.isVideoTexture!==!0,Re=Ae.__version===void 0||oe===!0,Le=ye.dataReady,ke=b(v,te);if(v.isDepthTexture){if(P=p(v.format===$i,v.type),Re)if(ce)n.texStorage2D(e.TEXTURE_2D,1,P,te.width,te.height);else n.texImage2D(e.TEXTURE_2D,0,P,te.width,te.height,0,be,ze,null)}else if(v.isDataTexture)if(ne.length>0){if(ce&&Re)n.texStorage2D(e.TEXTURE_2D,ke,P,ne[0].width,ne[0].height);for(let Se=0,pt=ne.length;Se<pt;Se++)if(j=ne[Se],ce){if(Le)n.texSubImage2D(e.TEXTURE_2D,Se,0,0,j.width,j.height,be,ze,j.data)}else n.texImage2D(e.TEXTURE_2D,Se,P,j.width,j.height,0,be,ze,j.data);v.generateMipmaps=!1}else if(ce){if(Re)n.texStorage2D(e.TEXTURE_2D,ke,P,te.width,te.height);if(Le)Me(v,te,be,ze)}else n.texImage2D(e.TEXTURE_2D,0,P,te.width,te.height,0,be,ze,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(ce&&Re)n.texStorage3D(e.TEXTURE_2D_ARRAY,ke,P,ne[0].width,ne[0].height,te.depth);for(let Se=0,pt=ne.length;Se<pt;Se++)if(j=ne[Se],v.format!==Ji)if(be!==null)if(ce){if(Le)if(v.layerUpdates.size>0){let Xe=ju(j.width,j.height,v.format,v.type);for(let Ie of v.layerUpdates){let ct=j.data.subarray(Ie*Xe/j.data.BYTES_PER_ELEMENT,(Ie+1)*Xe/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,Ie,j.width,j.height,1,be,ct)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,j.width,j.height,te.depth,be,j.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Se,P,j.width,j.height,te.depth,0,j.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ce){if(Le)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,j.width,j.height,te.depth,be,ze,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Se,P,j.width,j.height,te.depth,0,be,ze,j.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(ce&&Re)n.texStorage2D(e.TEXTURE_2D,ke,P,ne[0].width,ne[0].height);for(let Se=0,pt=ne.length;Se<pt;Se++)if(j=ne[Se],v.format!==Ji)if(be!==null)if(ce){if(Le)n.compressedTexSubImage2D(e.TEXTURE_2D,Se,0,0,j.width,j.height,be,j.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Se,P,j.width,j.height,0,j.data);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ce){if(Le)n.texSubImage2D(e.TEXTURE_2D,Se,0,0,j.width,j.height,be,ze,j.data)}else n.texImage2D(e.TEXTURE_2D,Se,P,j.width,j.height,0,be,ze,j.data)}else if(v.isDataArrayTexture)if(ce){if(Re)n.texStorage3D(e.TEXTURE_2D_ARRAY,ke,P,te.width,te.height,te.depth);if(Le)if(v.layerUpdates.size>0){let Se=ju(te.width,te.height,v.format,v.type);for(let pt of v.layerUpdates){let Xe=te.data.subarray(pt*Se/te.data.BYTES_PER_ELEMENT,(pt+1)*Se/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,pt,te.width,te.height,1,be,ze,Xe)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,be,ze,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,te.width,te.height,te.depth,0,be,ze,te.data);else if(v.isData3DTexture)if(ce){if(Re)n.texStorage3D(e.TEXTURE_3D,ke,P,te.width,te.height,te.depth);if(Le)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,be,ze,te.data)}else n.texImage3D(e.TEXTURE_3D,0,P,te.width,te.height,te.depth,0,be,ze,te.data);else if(v.isFramebufferTexture){if(Re)if(ce)n.texStorage2D(e.TEXTURE_2D,ke,P,te.width,te.height);else{let Se=te.width,pt=te.height;for(let Xe=0;Xe<ke;Xe++)n.texImage2D(e.TEXTURE_2D,Xe,P,Se,pt,0,be,ze,null),Se>>=1,pt>>=1}}else if(v.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Se=e.canvas;if(Se.getAttribute("content")!=="drawable")Se.setAttribute("content","drawable");if(!te.hasAttribute("drawable"))te.setAttribute("drawable","");if(te.parentNode!==Se){Se.appendChild(te),d.add(v),Se.onpaint=(ct)=>{let Qt=ct.changedElements;for(let zn of d)if(Qt.includes(zn.image))zn.needsUpdate=!0},Se.requestPaint();return}let pt;try{pt=Se.getElementImageDefaultSize(te)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;Se.requestPaint();return}let Xe=Math.ceil(pt.width),Ie=Math.ceil(pt.height);if(Xe===0||Ie===0)return;if(Re||T.__width!==Xe||T.__height!==Ie)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Xe,Ie,0,e.RGBA,e.UNSIGNED_BYTE,null),T.__width=Xe,T.__height=Ie;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:Xe,height:Ie}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ce&&Re){let Se=sn(ne[0]);n.texStorage2D(e.TEXTURE_2D,ke,P,Se.width,Se.height)}for(let Se=0,pt=ne.length;Se<pt;Se++)if(j=ne[Se],ce){if(Le)n.texSubImage2D(e.TEXTURE_2D,Se,0,0,be,ze,j)}else n.texImage2D(e.TEXTURE_2D,Se,P,be,ze,j);v.generateMipmaps=!1}else if(ce){if(Re){let Se=sn(te);n.texStorage2D(e.TEXTURE_2D,ke,P,Se.width,Se.height)}if(Le)n.texSubImage2D(e.TEXTURE_2D,0,0,0,be,ze,te)}else n.texImage2D(e.TEXTURE_2D,0,P,be,ze,te);if(A(v)&&v.mipmapsAutoUpdate===!0)w(le);if(Ae.__version=ye.version,v.onUpdate)v.onUpdate(v)}T.__version=v.version}function Ce(T,v,H){if(v.image.length!==6)return;let le=re(T,v),oe=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+H);let ye=i.get(oe);if(oe.version!==ye.__version||le===!0){n.activeTexture(e.TEXTURE0+H);let Ae=Rt.getPrimaries(Rt.workingColorSpace),J=v.colorSpace===Qs?null:Rt.getPrimaries(v.colorSpace),te=v.colorSpace===Qs||Ae===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let be=v.isCompressedTexture||v.image[0].isCompressedTexture,ze=v.image[0]&&v.image[0].isDataTexture,P=[];for(let Ie=0;Ie<6;Ie++){if(!be&&!ze)P[Ie]=E(v.image[Ie],!0,s.maxCubemapSize);else P[Ie]=ze?v.image[Ie].image:v.image[Ie];P[Ie]=rt(v,P[Ie])}let j=P[0],ne=r.convert(v.format,v.colorSpace),ce=r.convert(v.type),Re=I(v.internalFormat,ne,ce,v.normalized,v.colorSpace),Le=v.isVideoTexture!==!0,ke=ye.__version===void 0||le===!0,Se=oe.dataReady,pt=b(v,j);Qe(e.TEXTURE_CUBE_MAP,v);let Xe;if(v.isDepthTexture){if(Re=p(v.format===$i,v.type),ke)if(Le)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Re,j.width,j.height);else for(let Ie=0;Ie<6;Ie++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Re,j.width,j.height,0,ne,ce,null)}else if(be){if(Le&&ke)n.texStorage2D(e.TEXTURE_CUBE_MAP,pt,Re,j.width,j.height);for(let Ie=0;Ie<6;Ie++){Xe=P[Ie].mipmaps;for(let ct=0;ct<Xe.length;ct++){let Qt=Xe[ct];if(v.format!==Ji)if(ne!==null)if(Le){if(Se)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,0,0,Qt.width,Qt.height,ne,Qt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,Re,Qt.width,Qt.height,0,Qt.data);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Le){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,0,0,Qt.width,Qt.height,ne,ce,Qt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,Re,Qt.width,Qt.height,0,ne,ce,Qt.data)}}}else{if(Xe=v.mipmaps,Le&&ke){if(Xe.length>0)pt++;let Ie=sn(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,pt,Re,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(ze){if(Le){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,P[Ie].width,P[Ie].height,ne,ce,P[Ie].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Re,P[Ie].width,P[Ie].height,0,ne,ce,P[Ie].data);for(let ct=0;ct<Xe.length;ct++){let zn=Xe[ct].image[Ie].image;if(Le){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,0,0,zn.width,zn.height,ne,ce,zn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,Re,zn.width,zn.height,0,ne,ce,zn.data)}}else{if(Le){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ne,ce,P[Ie])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Re,ne,ce,P[Ie]);for(let ct=0;ct<Xe.length;ct++){let Qt=Xe[ct];if(Le){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,0,0,ne,ce,Qt.image[Ie])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,Re,ne,ce,Qt.image[Ie])}}}if(A(v)&&v.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(ye.__version=oe.version,v.onUpdate)v.onUpdate(v)}T.__version=v.version}function $e(T,v,H,le,oe,ye){let Ae=r.convert(H.format,H.colorSpace),J=r.convert(H.type),te=I(H.internalFormat,Ae,J,H.normalized,H.colorSpace),be=i.get(v),ze=i.get(H);if(ze.__renderTarget=v,!be.__hasExternalTextures){let P=Math.max(1,v.width>>ye),j=Math.max(1,v.height>>ye);if(oe===e.TEXTURE_3D||oe===e.TEXTURE_2D_ARRAY)n.texImage3D(oe,ye,te,P,j,v.depth,0,Ae,J,null);else n.texImage2D(oe,ye,te,P,j,0,Ae,J,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),Ft(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,oe,ze.__webglTexture,0,fe(v));else if(oe===e.TEXTURE_2D||oe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,le,oe,ze.__webglTexture,ye);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ve(T,v,H){if(e.bindRenderbuffer(e.RENDERBUFFER,T),v.depthBuffer){let le=v.depthTexture,oe=le&&le.isDepthTexture?le.type:null,ye=p(v.stencilBuffer,oe),Ae=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Ft(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(v),ye,v.width,v.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(v),ye,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,ye,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Ae,e.RENDERBUFFER,T)}else{let le=v.textures;for(let oe=0;oe<le.length;oe++){let ye=le[oe],Ae=r.convert(ye.format,ye.colorSpace),J=r.convert(ye.type),te=I(ye.internalFormat,Ae,J,ye.normalized,ye.colorSpace);if(Ft(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(v),te,v.width,v.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(v),te,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,te,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function vt(T,v,H){let le=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(v.depthTexture);oe.__renderTarget=v;let ye=le?v.depthTexture.image[0]:v.depthTexture.image;if(!oe.__webglTexture||ye.width!==v.width||ye.height!==v.height)ye.width=v.width,ye.height=v.height,v.depthTexture.needsUpdate=!0;if(le)ve(v.depthTexture,0);else me(v.depthTexture,0);let Ae=oe.__webglTexture,J=fe(v),te=le?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,be=v.depthTexture.format===$i?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===$s)if(Ft(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,te,Ae,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,be,te,Ae,0);else if(v.depthTexture.format===$i)if(Ft(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,te,Ae,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,be,te,Ae,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(T){let v=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(le){let oe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",oe)};le.addEventListener("dispose",oe),v.__depthDisposeCallback=oe}v.__boundDepthTexture=le}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let le=0;le<6;le++)vt(v.__webglFramebuffer[le],T,le);else if(T.texture.mipmaps.length>0)vt(v.__webglFramebuffer[0],T,0);else vt(v.__webglFramebuffer,T,0);else if(H){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=e.createRenderbuffer(),Ve(v.__webglDepthbuffer[le],T,!1);else{let oe=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=v.__webglDepthbuffer[le];e.bindRenderbuffer(e.RENDERBUFFER,ye),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,ye)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Ve(v.__webglDepthbuffer,T,!1);else{let oe=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ye),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,ye)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function lt(T,v,H){let le=i.get(T);if(v!==void 0)$e(le.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)xt(T)}function F(T){let v=T.texture,H=i.get(T),le=i.get(v);T.addEventListener("dispose",X),L(T);let oe=T.textures,ye=T.isWebGLCubeRenderTarget===!0,Ae=oe.length>1;if(!Ae){if(le.__webglTexture===void 0)le.__webglTexture=e.createTexture();le.__version=v.version,a.memory.textures++}if(ye){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let te=0;te<v.mipmaps.length;te++)H.__webglFramebuffer[J][te]=e.createFramebuffer()}else H.__webglFramebuffer[J]=e.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)H.__webglFramebuffer[J]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(Ae)for(let J=0,te=oe.length;J<te;J++){let be=i.get(oe[J]);if(be.__webglTexture===void 0)be.__webglTexture=e.createTexture(),a.memory.textures++}if(T.samples>0&&Ft(T)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<oe.length;J++){let te=oe[J];H.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let be=r.convert(te.format,te.colorSpace),ze=r.convert(te.type),P=I(te.internalFormat,be,ze,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),j=fe(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,P,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,H.__webglColorRenderbuffer[J])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),Ve(H.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ye){n.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),Qe(e.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)$e(H.__webglFramebuffer[J][te],T,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,te);else $e(H.__webglFramebuffer[J],T,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);if(A(v))w(e.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(Ae){for(let J=0,te=oe.length;J<te;J++){let be=oe[J],ze=i.get(be),P=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)P=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,ze.__webglTexture),Qe(P,be),$e(H.__webglFramebuffer,T,be,e.COLOR_ATTACHMENT0+J,P,0),A(be))w(P)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)J=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(J,le.__webglTexture),Qe(J,v),v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)$e(H.__webglFramebuffer[te],T,v,e.COLOR_ATTACHMENT0,J,te);else $e(H.__webglFramebuffer,T,v,e.COLOR_ATTACHMENT0,J,0);if(A(v))w(J);else if(v.mipmaps.length>0)e.texParameteri(J,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)xt(T)}function hn(T){let v=T.textures;for(let H=0,le=v.length;H<le;H++){let oe=v[H];if(A(oe)&&oe.mipmapsAutoUpdate===!0){let ye=C(T),Ae=i.get(oe).__webglTexture;n.bindTexture(ye,Ae),w(ye),n.unbindTexture()}}}let nt=[];function Mt(T){if(T.samples>0){if(Ft(T)===!1){let{textures:v,width:H,height:le}=T,oe=e.COLOR_BUFFER_BIT,ye=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=i.get(T),J=v.length>1;if(J)for(let be=0;be<v.length;be++)n.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<v.length;be++){if(T.resolveDepthBuffer){if(T.depthBuffer)oe|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)oe|=e.STENCIL_BUFFER_BIT}if(J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let ze=i.get(v[be]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ze,0)}if(e.blitFramebuffer(0,0,H,le,0,0,H,le,oe,e.NEAREST),l===!0){if(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)nt.push(ye);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let be=0;be<v.length;be++){n.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let ze=i.get(v[be]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,ze,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function fe(T){return Math.min(s.maxSamples,T.samples)}function Ft(T){let v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function st(T){let v=a.render.frame;if(u.get(T)!==v)u.set(T,v),T.update()}function rt(T,v){let{colorSpace:H,format:le,type:oe}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return v;if(H!==gu&&H!==Qs)if(Rt.getTransfer(H)===Xt){if(le!==Ji||oe!==_i)ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ht("WebGLTextures: Unsupported texture color space:",H);return v}function sn(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=se,this.resetTextureUnits=ee,this.getTextureUnits=Be,this.setTextureUnits=Pe,this.setTexture2D=me,this.setTexture2DArray=xe,this.setTexture3D=Je,this.setTextureCube=ve,this.rebindTextures=lt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=hn,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=Ft,this.dispose=K}function jy(e,t){function n(i,s=Qs){let r,a=Rt.getTransfer(s);if(i===_i)return e.UNSIGNED_BYTE;if(i===Nh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===vp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===yp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===_p)return e.BYTE;if(i===xp)return e.SHORT;if(i===Ka)return e.UNSIGNED_SHORT;if(i===Dh)return e.INT;if(i===ys)return e.UNSIGNED_INT;if(i===Ii)return e.FLOAT;if(i===An)return e.HALF_FLOAT;if(i===Mp)return e.ALPHA;if(i===Sp)return e.RGB;if(i===Ji)return e.RGBA;if(i===$s)return e.DEPTH_COMPONENT;if(i===$i)return e.DEPTH_STENCIL;if(i===bp)return e.RED;if(i===Fh)return e.RED_INTEGER;if(i===Ks)return e.RG;if(i===Oh)return e.RG_INTEGER;if(i===Bh)return e.RGBA_INTEGER;if(i===Ul||i===Fl||i===Ol||i===Bl)if(a===Xt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zh||i===kh||i===Gh||i===Hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wh||i===Vh||i===Xh||i===qh||i===Yh||i===zl||i===Zh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wh||i===Vh)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qh)return r.COMPRESSED_R11_EAC;if(i===Yh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===zl)return r.COMPRESSED_RG11_EAC;if(i===Zh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jh||i===$h||i===Kh||i===Qh||i===jh||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$h)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jh)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===iu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===su)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ru)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lu)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cu||i===hu||i===uu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cu)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===du||i===fu||i===kl||i===pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===du)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Js)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var eM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tM=`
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

}`;class Cm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kl(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:eM,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Kt(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Im extends Ki{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,d=null,h=null,g=null,_=typeof XRWebGLBinding<"u",S=new Cm,f={},m=t.getContextAttributes(),E=null,A=null,w=[],C=[],I=new de,p=null,b=null,L=new Hn;L.viewport=new Jt;let k=new Hn;k.viewport=new Jt;let O=[L,k],X=new $u,G=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let pe=w[se];if(pe===void 0)pe=new to,w[se]=pe;return pe.getTargetRaySpace()},this.getControllerGrip=function(se){let pe=w[se];if(pe===void 0)pe=new to,w[se]=pe;return pe.getGripSpace()},this.getHand=function(se){let pe=w[se];if(pe===void 0)pe=new to,w[se]=pe;return pe.getHandSpace()};function K(se){let pe=C.indexOf(se.inputSource);if(pe===-1)return;let me=w[pe];if(me!==void 0)me.update(se.inputSource,se.frame,l||r),me.dispatchEvent({type:se.type,data:se.inputSource})}function ie(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",ie),i.removeEventListener("inputsourceschange",V);for(let se=0;se<w.length;se++){let pe=C[se];if(pe===null)continue;C[se]=null,w[se].disconnect(pe)}G=null,z=null,S.reset();for(let se in f)delete f[se];if(e.setRenderTarget(E),h=null,d=null,u=null,i=null,A=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(I.width,I.height,!1),b!==null){let se=b.camera;se.fov=b.fov,se.zoom=b.zoom,se.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){if(s=se,n.isPresenting===!0)ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){if(a=se,n.isPresenting===!0)ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&_)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",ie),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0)await t.makeXRCompatible();if(p=e.getPixelRatio(),e.getSize(I),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),A=new xn(h.framebufferWidth,h.framebufferHeight,{format:Ji,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let me=null,xe=null,Je=null;if(m.depth)Je=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?$i:$s,xe=m.stencil?Js:ys;let ve={colorFormat:t.RGBA8,depthFormat:Je,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ve),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new xn(d.textureWidth,d.textureHeight,{format:Ji,type:_i,depthTexture:new Ss(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function V(se){for(let pe=0;pe<se.removed.length;pe++){let me=se.removed[pe],xe=C.indexOf(me);if(xe>=0)C[xe]=null,w[xe].disconnect(me)}for(let pe=0;pe<se.added.length;pe++){let me=se.added[pe],xe=C.indexOf(me);if(xe===-1){for(let ve=0;ve<w.length;ve++)if(ve>=C.length){C.push(me),xe=ve;break}else if(C[ve]===null){C[ve]=me,xe=ve;break}if(xe===-1)break}let Je=w[xe];if(Je)Je.connect(me)}}function ae(se,pe){if(pe===null)se.matrixWorld.copy(se.matrix);else se.matrixWorld.multiplyMatrices(pe.matrixWorld,se.matrix);se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let{near:pe,far:me}=se;if(S.texture!==null){if(S.depthNear>0)pe=S.depthNear;if(S.depthFar>0)me=S.depthFar}if(X.near=k.near=L.near=pe,X.far=k.far=L.far=me,G!==X.near||z!==X.far)i.updateRenderState({depthNear:X.near,depthFar:X.far}),G=X.near,z=X.far;X.layers.mask=se.layers.mask|6,L.layers.mask=X.layers.mask&-5,k.layers.mask=X.layers.mask&-3;let xe=se.parent,Je=X.cameras;ae(X,xe);for(let ve=0;ve<Je.length;ve++)ae(Je[ve],xe);if(X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse),b===null&&se.isPerspectiveCamera)b={camera:se,fov:se.fov,zoom:se.zoom};Z(se,X,xe)};function Z(se,pe,me){if(me===null)se.matrix.copy(pe.matrixWorld);else se.matrix.copy(me.matrixWorld),se.matrix.invert(),se.matrix.multiply(pe.matrixWorld);if(se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(pe.projectionMatrix),se.projectionMatrixInverse.copy(pe.projectionMatrixInverse),se.isPerspectiveCamera)se.fov=Rl*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1}this.getCamera=function(){return X},this.getFoveation=function(){if(d===null&&h===null)return;return o},this.setFoveation=function(se){if(o=se,d!==null)d.fixedFoveation=se;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=se},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(X)},this.getCameraTexture=function(se){return f[se]};let ee=null;function Be(se,pe){if(c=pe.getViewerPose(l||r),g=pe,c!==null){let me=c.views;if(h!==null)e.setRenderTargetFramebuffer(A,h.framebuffer),e.setRenderTarget(A);let xe=!1;if(me.length!==X.cameras.length)X.cameras.length=0,xe=!0;for(let B=0;B<me.length;B++){let we=me[B],Qe=null;if(h!==null)Qe=h.getViewport(we);else{let _e=u.getViewSubImage(d,we);if(Qe=_e.viewport,B===0)e.setRenderTargetTextures(A,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(A)}let re=O[B];if(re===void 0)re=new Hn,re.layers.enable(B),re.viewport=new Jt,O[B]=re;if(re.matrix.fromArray(we.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(we.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),B===0)X.matrix.copy(re.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale);if(xe===!0)X.cameras.push(re)}let Je=i.enabledFeatures;if(Je&&Je.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let B=u.getDepthInformation(me[0]);if(B&&B.isValid&&B.texture)S.init(B,i.renderState)}if(Je&&Je.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let B=0;B<me.length;B++){let we=me[B].camera;if(we){let Qe=f[we];if(!Qe)Qe=new Kl,f[we]=Qe;let re=u.getCameraImage(we);Qe.sourceTexture=re}}}}for(let me=0;me<w.length;me++){let xe=C[me],Je=w[me];if(xe!==null&&Je!==void 0)Je.update(xe,pe,l||r)}if(ee)ee(se,pe);if(pe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:pe});g=null}let Pe=new fm;Pe.setAnimationLoop(Be),this.setAnimationLoop=function(se){ee=se},this.dispose=function(){}}}var nM=new Dt,Pm=new _t;Pm.set(-1,0,0,0,1,0,0,0,1);function iM(e,t){function n(f,m){if(f.matrixAutoUpdate===!0)f.updateMatrix();m.value.copy(f.matrix)}function i(f,m){if(m.color.getRGB(f.fogColor.value,Ou(e)),m.isFog)f.fogNear.value=m.near,f.fogFar.value=m.far;else if(m.isFogExp2)f.fogDensity.value=m.density}function s(f,m,E,A,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(f,m);else if(m.isMeshLambertMaterial){if(r(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(f,m),d(f,m);else if(m.isMeshPhongMaterial){if(r(f,m),u(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(f,m),h(f,m),m.isMeshPhysicalMaterial)g(f,m,w)}else if(m.isMeshMatcapMaterial)r(f,m),_(f,m);else if(m.isMeshDepthMaterial)r(f,m);else if(m.isMeshDistanceMaterial)r(f,m),S(f,m);else if(m.isMeshNormalMaterial)r(f,m);else if(m.isLineBasicMaterial){if(a(f,m),m.isLineDashedMaterial)o(f,m)}else if(m.isPointsMaterial)l(f,m,E,A);else if(m.isSpriteMaterial)c(f,m);else if(m.isShadowMaterial)f.color.value.copy(m.color),f.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(f,m){if(f.opacity.value=m.opacity,m.color)f.diffuse.value.copy(m.color);if(m.emissive)f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.bumpMap){if(f.bumpMap.value=m.bumpMap,n(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Fn)f.bumpScale.value*=-1}if(m.normalMap){if(f.normalMap.value=m.normalMap,n(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Fn)f.normalScale.value.negate()}if(m.displacementMap)f.displacementMap.value=m.displacementMap,n(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias;if(m.emissiveMap)f.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,f.emissiveMapTransform);if(m.specularMap)f.specularMap.value=m.specularMap,n(m.specularMap,f.specularMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest;let E=t.get(m),{envMap:A,envMapRotation:w}=E;if(A){if(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(Pm);f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio}if(m.lightMap)f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,f.lightMapTransform);if(m.aoMap)f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,f.aoMapTransform)}function a(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map)f.map.value=m.map,n(m.map,f.mapTransform)}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,E,A){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*E,f.scale.value=A*0.5,m.map)f.map.value=m.map,n(m.map,f.uvTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function c(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,0.0001)}function d(f,m){if(m.gradientMap)f.gradientMap.value=m.gradientMap}function h(f,m){if(f.metalness.value=m.metalness,m.metalnessMap)f.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=m.roughness,m.roughnessMap)f.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,f.roughnessMapTransform);if(m.envMap)f.envMapIntensity.value=m.envMapIntensity}function g(f,m,E){if(f.ior.value=m.ior,m.diffuseRoughness>0){if(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(m.sheen>0){if(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)f.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,f.sheenColorMapTransform);if(m.sheenRoughnessMap)f.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)f.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,f.clearcoatMapTransform);if(m.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(f.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn)f.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)f.dispersion.value=m.dispersion;if(m.retroreflectivity>0)f.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)f.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,f.iridescenceMapTransform);if(m.iridescenceThicknessMap)f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(m.transmission>0){if(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap)f.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=m.thickness,m.thicknessMap)f.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)f.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap)f.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,f.specularColorMapTransform);if(m.specularIntensityMap)f.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,f.specularIntensityMapTransform)}function _(f,m){if(m.matcap)f.matcap.value=m.matcap}function S(f,m){let E=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sM(e,t,n,i){let s={},r={};function a(E,A){let w=A.program;i.uniformBlockBinding(E,w,s[E.id])}function o(E,A){let w=s[E.id];if(w===void 0)_(E),w=l(E),s[E.id]=w,E.addEventListener("dispose",f);let C=A.program;i.updateUBOMapping(E,C);let I=t.render.frame;if(r[E.id]!==I)c(E),r[E.id]=I}function l(E){let A=e.createBuffer(),{__size:w,usage:C}=E;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,w,C),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function c(E){let A=s[E.id],{uniforms:w,__cache:C}=E;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let I=0,p=w.length;I<p;I++){let b=w[I];if(Array.isArray(b))for(let L=0,k=b.length;L<k;L++)u(b[L],I,L,C);else u(b,I,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(E,A,w,C){if(h(E,A,w,C)===!0){let{__offset:I,value:p}=E;if(Array.isArray(p)){let b=0;for(let L=0;L<p.length;L++){let k=p[L],O=S(k,!0);d(k,E.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,I,E.__data)}}function d(E,A,w){if(typeof E==="number"||typeof E==="boolean")A[w]=E;else if(E.isMatrix3)A[w]=E.elements[0],A[w+1]=E.elements[1],A[w+2]=E.elements[2],A[w+3]=0,A[w+4]=E.elements[3],A[w+5]=E.elements[4],A[w+6]=E.elements[5],A[w+7]=0,A[w+8]=E.elements[6],A[w+9]=E.elements[7],A[w+10]=E.elements[8],A[w+11]=0;else if(ArrayBuffer.isView(E))A.set(E.subarray(0,A.length-w),w);else E.toArray(A,w)}function h(E,A,w,C){let I=E.value,p=A+"_"+w;if(Array.isArray(I)){if(C[p]===void 0)C[p]=[];let b=C[p],L=!1;for(let k=0;k<I.length;k++)if(g(I[k],b,k)===!0)L=!0;return L}return g(I,C,p)}function g(E,A,w){if(A[w]===void 0){if(typeof E==="number"||typeof E==="boolean")A[w]=E;else if(ArrayBuffer.isView(E))A[w]=E.slice();else A[w]=E.clone();return!0}else{let C=A[w];if(typeof E==="number"||typeof E==="boolean"){if(C!==E)return A[w]=E,!0}else if(ArrayBuffer.isView(E))return!0;else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function _(E){let A=E.uniforms,w=0,C=16;for(let p=0,b=A.length;p<b;p++){let L=Array.isArray(A[p])?A[p]:[A[p]];for(let k=0,O=L.length;k<O;k++){let X=L[k],G=Array.isArray(X.value)?X.value:[X.value],z=Array.isArray(A[p])||Array.isArray(X.value),K=w;for(let V=0,ae=G.length;V<ae;V++){let Z=G[V],ee=S(Z,z),Be=w%C,Pe=Be%ee.boundary,se=Be+Pe;if(w+=Pe,se!==0&&C-se<ee.storage)w+=C-se;if(V===0)K=w;w+=ee.storage}let ie=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ie((w-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let I=w%C;if(I>0)w+=C-I;return E.__size=w,E.__cache={},this}function S(E,A){let w={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")w.boundary=4,w.storage=4;else if(E.isVector2)w.boundary=8,w.storage=8;else if(E.isVector3||E.isColor)w.boundary=16,w.storage=12;else if(E.isVector4)w.boundary=16,w.storage=16;else if(E.isMatrix3)w.boundary=16,w.storage=48;else if(E.isMatrix4)w.boundary=16,w.storage=64;else if(E.isTexture)ut("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(E))w.boundary=16,w.storage=E.byteLength;else ut("WebGLRenderer: Unsupported uniform value type.",E);if(A===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function f(E){let A=E.target;A.removeEventListener("dispose",f),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let E in s)e.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:m}}var rM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function aM(){if(Pi===null)Pi=new Xl(rM,16,16,Ks,An),Pi.name="DFG_LUT",Pi.minFilter=Jn,Pi.magFilter=Jn,Pi.wrapS=Dl,Pi.wrapT=Dl,Pi.generateMipmaps=!1,Pi.needsUpdate=!0;return Pi}class sd{constructor(e={}){let{canvas:t=Ip(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=_i}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let _=h,S=new Set([Bh,Oh,Fh]),f=new Set([_i,ys,Ka,Js,Nh,Uh]),m=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,C=null,I=[],p=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,k=!1,O=null,X=null,G=null,z=null;this._outputColorSpace=Qa;let K=0,ie=0,V=null,ae=-1,Z=null,ee=new Jt,Be=new Jt,Pe=null,se=new je(0),pe=0,{width:me,height:xe}=t,Je=1,ve=null,mt=null,B=new Jt(0,0,me,xe),we=new Jt(0,0,me,xe),Qe=!1,re=new Xs,_e=new Yl,Me=!1,Te=!1,Ce=new Dt,$e=new D,Ve=new Jt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function lt(){return V===null?Je:1}let F=n;function hn(y,U){return t.getContext(y,U)}let nt,Mt,fe,Ft,st,rt,sn,T,v,H,le,oe,ye,Ae,J,te,be,ze,P,j,ne,ce,Re;try{let y={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Nf}`);if(t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),F===null){if(F=hn("webgl2",y),F===null)if(hn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(y){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),ht("WebGLRenderer: "+y.message),y}function Le(){if(nt=new _v(F),nt.init(),ne=new jy(F,nt),Mt=new av(F,nt,e,ne),fe=new Ky(F,nt),Mt.reversedDepthBuffer&&d)fe.buffers.depth.setReversed(!0);X=F.createFramebuffer(),G=F.createFramebuffer(),z=F.createFramebuffer(),Ft=new yv(F),st=new Oy,rt=new Qy(F,nt,fe,st,Mt,ne,Ft),sn=new gv(L),T=new v0(F),ce=new sv(F,T),v=new xv(F,T,Ft,ce),H=new Sv(F,v,T,ce,Ft),ze=new Mv(F,Mt,rt),J=new ov(st),le=new Fy(L,sn,nt,Mt,ce,J),oe=new iM(L,st),ye=new zy,Ae=new Xy(nt),be=new iv(L,sn,fe,H,g,o),te=new $y(L,H,Mt),Re=new sM(F,Ft,Mt,fe),P=new rv(F,nt,Ft),j=new vv(F,nt,Ft),Ft.programs=le.programs,L.capabilities=Mt,L.extensions=nt,L.properties=st,L.renderLists=ye,L.shadowMap=te,L.state=fe,L.info=Ft}if(_!==_i)b=new wv(_,t.width,t.height,a,i,s);let ke=new Im(L,F);this.xr=ke,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=nt.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=nt.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return Je},this.setPixelRatio=function(y){if(y===void 0||y===Je)return;Je=y,this.setSize(me,xe,!1)},this.getSize=function(y){return y.set(me,xe)},this.setSize=function(y,U,Y=!0){if(ke.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}if(me=y,xe=U,t.width=Math.floor(y*Je),t.height=Math.floor(U*Je),Y===!0)t.style.width=y+"px",t.style.height=U+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(me*Je,xe*Je).floor()},this.setDrawingBufferSize=function(y,U,Y){if(me=y,xe=U,Je=Y,t.width=Math.floor(y*Y),t.height=Math.floor(U*Y),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,y,U)},this.setEffects=function(y){if(_===_i){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(B)},this.setViewport=function(y,U,Y,W){if(y.isVector4)B.set(y.x,y.y,y.z,y.w);else B.set(y,U,Y,W);fe.viewport(ee.copy(B).multiplyScalar(lt()).round())},this.getScissor=function(y){return y.copy(we)},this.setScissor=function(y,U,Y,W){if(y.isVector4)we.set(y.x,y.y,y.z,y.w);else we.set(y,U,Y,W);fe.scissor(Be.copy(we).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(y){fe.setScissorTest(Qe=y)},this.setOpaqueSort=function(y){ve=y},this.setTransparentSort=function(y){mt=y},this.getClearColor=function(y){return y.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Y=!0){let W=0;if(y){let q=!1;if(V!==null){let Ee=V.texture.format;q=S.has(Ee)}if(q){let Ee=V.texture.type,Ge=f.has(Ee),ge=be.getClearColor(),De=be.getClearAlpha(),{r:et,g:dt,b:St}=ge;if(Ge)m[0]=et,m[1]=dt,m[2]=St,m[3]=De,F.clearBufferuiv(F.COLOR,0,m);else E[0]=et,E[1]=dt,E[2]=St,E[3]=De,F.clearBufferiv(F.COLOR,0,E)}else W|=F.COLOR_BUFFER_BIT}if(U)W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),b!==null)b.dispose();be.dispose(),ye.dispose(),Ae.dispose(),rt.dispose(),st.dispose(),sn.dispose(),H.dispose(),v.dispose(),ce.dispose(),Re.dispose(),le.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",rr),ke.removeEventListener("sessionend",oa),Di.stop()};function Se(y){y.preventDefault(),bu("WebGLRenderer: Context Lost."),k=!0}function pt(){bu("WebGLRenderer: Context Restored."),k=!1;let y=Ft.autoReset,U=te.enabled,Y=te.autoUpdate,W=te.needsUpdate,q=te.type;Le(),Ft.autoReset=y,te.enabled=U,te.autoUpdate=Y,te.needsUpdate=W,te.type=q}function Xe(y){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ie(y){let U=y.target;U.removeEventListener("dispose",Ie),ct(U)}function ct(y){Qt(y),st.remove(y)}function Qt(y){let U=st.get(y).programs;if(U!==void 0){if(U.forEach(function(Y){le.releaseProgram(Y)}),y.isShaderMaterial||y.isNodeMaterial)le.releaseShaderCache(y)}}this.renderBufferDirect=function(y,U,Y,W,q,Ee){if(U===null)U=vt;let Ge=q.isMesh&&q.matrixWorld.determinantAffine()<0,ge=yc(y,U,Y,W,q);fe.setMaterial(W,Ge);let De=Y.index,et=1;if(W.wireframe===!0){if(De=v.getWireframeAttribute(Y),De===void 0)return;et=2}let dt=Y.drawRange,St=Y.attributes.position,qe=dt.start*et,yt=(dt.start+dt.count)*et;if(Ee!==null)qe=Math.max(qe,Ee.start*et),yt=Math.min(yt,(Ee.start+Ee.count)*et);if(De!==null)qe=Math.max(qe,0),yt=Math.min(yt,De.count);else if(St!==void 0&&St!==null)qe=Math.max(qe,0),yt=Math.min(yt,St.count);let tn=yt-qe;if(tn<0||tn===1/0)return;ce.setup(q,W,ge,Y,De);let qt,Bt=P;if(De!==null)qt=T.get(De),Bt=j,Bt.setIndex(qt);if(q.isMesh)if(W.wireframe===!0)fe.setLineWidth(W.wireframeLinewidth*lt()),Bt.setMode(F.LINES);else Bt.setMode(F.TRIANGLES);else if(q.isLine){let wn=W.linewidth;if(wn===void 0)wn=1;if(fe.setLineWidth(wn*lt()),q.isLineSegments)Bt.setMode(F.LINES);else if(q.isLineLoop)Bt.setMode(F.LINE_LOOP);else Bt.setMode(F.LINE_STRIP)}else if(q.isPoints)Bt.setMode(F.POINTS);else if(q.isSprite)Bt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(!nt.get("WEBGL_multi_draw")){let{_multiDrawStarts:wn,_multiDrawCounts:He,_multiDrawCount:En}=q,It=De?T.get(De).bytesPerElement:1,Kn=st.get(W).currentProgram.getUniforms();for(let rn=0;rn<En;rn++)Kn.setValue(F,"_gl_DrawID",rn),Bt.render(wn[rn]/It,He[rn])}else Bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Bt.renderInstances(qe,tn,q.count);else if(Y.isInstancedBufferGeometry){let wn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,He=Math.min(Y.instanceCount,wn);Bt.renderInstances(qe,tn,He)}else Bt.render(qe,tn)};function zn(y,U,Y,W){if(O!==null&&y.isNodeMaterial)O.setObject(W,y);if(Me===!0)J.setState(y,Y,!1);if(y.transparent===!0&&y.side===Zn&&y.forceSinglePass===!1)y.side=Fn,y.needsUpdate=!0,xi(y,U,W),y.side=Xr,y.needsUpdate=!0,xi(y,U,W),y.side=Zn;else xi(y,U,W)}this.compile=function(y,U,Y=null){if(Y===null)Y=y;if(O!==null)O.renderStart(y,U,Y);if(C=Ae.get(Y),C.init(U),p.push(C),Y.traverseVisible(function(q){if(q.isLight&&q.layers.test(U.layers)){if(C.pushLight(q),q.castShadow)C.pushShadow(q)}}),y!==Y)y.traverseVisible(function(q){if(q.isLight&&q.layers.test(U.layers)){if(C.pushLight(q),q.castShadow)C.pushShadow(q)}});if(C.setupLights(),O!==null)O.updateLights(C.state.lightsArray);if(Te=this.localClippingEnabled,Me=J.init(this.clippingPlanes,Te),Me===!0)J.setGlobalState(this.clippingPlanes,U);if(O!==null)te.render(C.state.shadowsArray,Y,U);let W=new Set;if(y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Ge=0;Ge<Ee.length;Ge++){let ge=Ee[Ge];zn(ge,Y,U,q),W.add(ge)}else zn(Ee,Y,U,q),W.add(Ee)}),C=p.pop(),O!==null)O.renderEnd();return W},this.compileAsync=function(y,U,Y=null){let W=this.compile(y,U,Y);return new Promise((q)=>{function Ee(){if(W.forEach(function(Ge){let De=st.get(Ge).currentProgram;if(De===void 0||De.isReady())W.delete(Ge)}),W.size===0){q(y);return}setTimeout(Ee,10)}if(nt.get("KHR_parallel_shader_compile")!==null)Ee();else setTimeout(Ee,10)})};let aa=null;function vc(y){if(aa)aa(y)}function rr(){Di.stop()}function oa(){Di.start()}let Di=new fm;if(Di.setAnimationLoop(vc),typeof self<"u")Di.setContext(self);this.setAnimationLoop=function(y){aa=y,ke.setAnimationLoop(y),y===null?Di.stop():Di.start()},ke.addEventListener("sessionstart",rr),ke.addEventListener("sessionend",oa),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(O!==null)O.renderStart(y,U);let Y=ke.enabled===!0&&ke.isPresenting===!0,W=b!==null&&(V===null||Y)&&b.begin(L,V);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(ke.enabled===!0&&ke.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(ke.cameraAutoUpdate===!0)ke.updateCamera(U);U=ke.getCamera()}if(y.isScene===!0)y.onBeforeRender(L,y,U,V);if(C=Ae.get(y,p.length),C.init(U),C.state.textureUnits=rt.getTextureUnits(),p.push(C),Ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera)_e.setFromArrayCamera(U);else re.setFromProjectionMatrix(Ce,Su,U.reversedDepth);if(Te=this.localClippingEnabled,Me=J.init(this.clippingPlanes,Te),w=ye.get(y,I.length),w.init(),I.push(w),this.info.render.frame++,ke.enabled===!0&&ke.isPresenting===!0){let Ge=L.xr.getDepthSensingMesh();if(Ge!==null)la(Ge,U,-1/0,L.sortObjects)}if(la(y,U,0,L.sortObjects),w.finish(),O!==null)O.updateLights(C.state.lightsArray);if(L.sortObjects===!0)w.sort(ve,mt);if(xt=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,xt)be.addToRenderList(w,y);if(this.info.autoReset===!0)this.info.reset();if(Me===!0)J.beginShadows();let q=C.state.shadowsArray;if(te.render(q,y,U),Me===!0)J.endShadows();if((W&&b.hasRenderPass())===!1){let Ge=w.opaque,ge=w.transmissive;if(C.setupLights(),U.isArrayCamera){let De=U.cameras;if(ge.length>0)for(let et=0,dt=De.length;et<dt;et++){let St=De[et];yo(Ge,ge,y,St)}if(xt)be.render(y);for(let et=0,dt=De.length;et<dt;et++){let St=De[et];ar(w,y,St,St.viewport)}}else{if(ge.length>0)yo(Ge,ge,y,U);if(xt)be.render(y);ar(w,y,U)}}if(V!==null&&ie===0)rt.updateMultisampleRenderTarget(V),rt.updateRenderTargetMipmap(V);if(W)b.end(L);if(y.isScene===!0)y.onAfterRender(L,y,U);if(ce.resetDefaultState(),ae=-1,Z=null,p.pop(),p.length>0){if(C=p[p.length-1],rt.setTextureUnits(C.state.textureUnits),Me===!0)J.setGlobalState(L.clippingPlanes,C.state.camera)}else C=null;if(I.pop(),I.length>0)w=I[I.length-1];else w=null;if(O!==null)O.renderEnd()};function la(y,U,Y,W){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(U)}else if(y.isLight){if(C.pushLight(y),y.castShadow)C.pushShadow(y)}else if(y.isSprite){let Ge=U.isArrayCamera?_e:re;if(!y.frustumCulled||y.intersectsFrustum(Ge)){if(W)Ve.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ce);let ge=H.update(y),De=y.material;if(De.visible)w.push(y,ge,De,Y,Ve.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Ge=U.isArrayCamera?_e:re;if(!y.frustumCulled||y.intersectsFrustum(Ge)){let ge=H.update(y),De=y.material;if(W){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();Ve.copy(y.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();Ve.copy(ge.boundingSphere.center)}Ve.applyMatrix4(y.matrixWorld).applyMatrix4(Ce)}if(Array.isArray(De)){let et=ge.groups;for(let dt=0,St=et.length;dt<St;dt++){let qe=et[dt],yt=De[qe.materialIndex];if(yt&&yt.visible)w.push(y,ge,yt,Y,Ve.z,qe,U)}}else if(De.visible)w.push(y,ge,De,Y,Ve.z,null,U)}}}let Ee=y.children;for(let Ge=0,ge=Ee.length;Ge<ge;Ge++)la(Ee[Ge],U,Y,W)}function ar(y,U,Y,W){let{opaque:q,transmissive:Ee,transparent:Ge}=y;if(C.setupLightsView(Y),Me===!0)J.setGlobalState(L.clippingPlanes,Y);if(W)fe.viewport(ee.copy(W));if(q.length>0)or(q,U,Y);if(Ee.length>0)or(Ee,U,Y);if(Ge.length>0)or(Ge,U,Y);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function yo(y,U,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[W.id]===void 0){let qe=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[W.id]=new xn(1,1,{generateMipmaps:!0,type:qe?An:_i,minFilter:Yr,samples:Math.max(4,Mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Ee=C.state.transmissionRenderTarget[W.id],Ge=W.viewport||ee;Ee.setSize(Ge.z*L.transmissionResolutionScale,Ge.w*L.transmissionResolutionScale);let ge=L.getRenderTarget(),De=L.getActiveCubeFace(),et=L.getActiveMipmapLevel();if(L.setRenderTarget(Ee),L.getClearColor(se),pe=L.getClearAlpha(),pe<1)L.setClearColor(16777215,0.5);if(L.clear(),xt)be.render(Y);let dt=L.toneMapping;L.toneMapping=Ci;let St=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(C.setupLightsView(W),Me===!0)J.setGlobalState(L.clippingPlanes,W);if(or(y,Y,W),rt.updateMultisampleRenderTarget(Ee),rt.updateRenderTargetMipmap(Ee),nt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let yt=0,tn=U.length;yt<tn;yt++){let qt=U[yt],{object:Bt,geometry:wn,material:He,group:En}=qt;if(He.side===Zn&&Bt.layers.test(W.layers)){let It=He.side;He.side=Fn,He.needsUpdate=!0,Mo(Bt,Y,W,wn,He,En),He.side=It,He.needsUpdate=!0,qe=!0}}if(qe===!0)rt.updateMultisampleRenderTarget(Ee),rt.updateRenderTargetMipmap(Ee)}if(L.setRenderTarget(ge,De,et),L.setClearColor(se,pe),St!==void 0)W.viewport=St;L.toneMapping=dt}function or(y,U,Y){let W=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Ee=y.length;q<Ee;q++){let Ge=y[q],{object:ge,geometry:De,group:et}=Ge,dt=Ge.material;if(dt.allowOverride===!0&&W!==null)dt=W;if(ge.layers.test(Y.layers))Mo(ge,U,Y,De,dt,et)}}function Mo(y,U,Y,W,q,Ee){if(O!==null&&q.isNodeMaterial)O.setObject(y,q);if(y.onBeforeRender(L,U,Y,W,q,Ee),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(L,U,Y,W,y,Ee),q.transparent===!0&&q.side===Zn&&q.forceSinglePass===!1)q.side=Fn,q.needsUpdate=!0,L.renderBufferDirect(Y,U,W,q,y,Ee),q.side=Xr,q.needsUpdate=!0,L.renderBufferDirect(Y,U,W,q,y,Ee),q.side=Zn;else L.renderBufferDirect(Y,U,W,q,y,Ee);y.onAfterRender(L,U,Y,W,q,Ee)}function lr(y){let U=0;for(let Y of y)if(Y.texture!==null)U++;return U}function xi(y,U,Y){if(U.isScene!==!0)U=vt;let W=st.get(y),q=C.state.lights,Ee=C.state.shadowsArray,Ge=q.state.version,ge=le.getParameters(y,q.state,Ee,U,Y,C.state.lightProbeGridArray),De=le.getProgramCacheKey(ge),et=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let dt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(W.envMap=sn.get(y.envMap||W.environment,dt),W.envMapRotation=W.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,et===void 0)y.addEventListener("dispose",Ie),et=new Map,W.programs=et,W.programVariants=new Map;let St=et.get(De);if(St!==void 0){if(W.currentProgram===St&&W.lightsStateVersion===Ge)return cr(y,ge),St}else{if(ge.uniforms=le.getUniforms(y),O!==null&&y.isNodeMaterial)O.build(y,Y,ge);y.onBeforeCompile(ge,L),St=le.acquireProgram(ge,De),et.set(De,St),W.uniforms=ge.uniforms}let qe=W.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)qe.clippingPlanes=J.uniform;if(cr(y,ge),W.needsLights=Mc(y),W.lightsStateVersion=Ge,W.needsLights)qe.ambientLightColor.value=q.state.ambient,qe.sunLights.value=q.state.sun,qe.sunLightShadows.value=q.state.sunShadow,qe.directionalLights.value=q.state.directional,qe.directionalLightShadows.value=q.state.directionalShadow,qe.spotLights.value=q.state.spot,qe.spotLightShadows.value=q.state.spotShadow,qe.rectAreaLights.value=q.state.rectArea,qe.ltc_1.value=q.state.rectAreaLTC1,qe.ltc_2.value=q.state.rectAreaLTC2,qe.pointLights.value=q.state.point,qe.pointLightShadows.value=q.state.pointShadow,qe.hemisphereLights.value=q.state.hemi,qe.sunShadowMatrix.value=q.state.sunShadowMatrix,qe.sunShadowCascade.value=q.state.sunShadowCascade,qe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qe.spotLightMatrix.value=q.state.spotLightMatrix,qe.spotLightMap.value=q.state.spotLightMap,qe.pointShadowMatrix.value=q.state.pointShadowMatrix;return W.numLightProbeGrids=lr(C.state.lightProbeGridArray),W.currentProgram=St,W.uniformsList=null,St}function So(y,U,Y,W,q){let Ee=st.get(y),Ge=Ee.currentProgram.id+","+W+","+q,ge=Ee.programVariants.get(Ge);if(ge===void 0)ge=xi(y,U,Y),Ee.programVariants.set(Ge,ge);else Ee.currentProgram=ge,Ee.uniformsList=null,Ee.outputColorSpace=W,Ee.toneMapping=q;return ge}function ca(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=mo.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function cr(y,U){let Y=st.get(y);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function yc(y,U,Y,W,q){if(U.isScene!==!0)U=vt;rt.resetTextureUnits();let Ee=U.fog,Ge=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,ge=V===null?L.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Rt.workingColorSpace,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,et=sn.get(W.envMap||Ge,De),dt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,St=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),qe=!!Y.morphAttributes.position,yt=!!Y.morphAttributes.normal,tn=!!Y.morphAttributes.color,qt=Ci;if(W.toneMapped){if(V===null||V.isXRRenderTarget===!0)qt=L.toneMapping}let Bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wn=Bt!==void 0?Bt.length:0,He=st.get(W),En=C.state.lights;if(Me===!0){if(Te===!0||y!==Z){let Yt=y===Z&&W.id===ae;J.setState(W,y,Yt)}}let It=!1,Kn=!1;if(W.version===He.__version){if(He.needsLights&&He.lightsStateVersion!==En.state.version)It=!0;else if(q.isBatchedMesh&&He.batching===!1)It=!0;else if(!q.isBatchedMesh&&He.batching===!0)It=!0;else if(q.isBatchedMesh&&He.batchingColor===!0&&q._colorsTexture===null)It=!0;else if(q.isBatchedMesh&&He.batchingColor===!1&&q._colorsTexture!==null)It=!0;else if(q.isInstancedMesh&&He.instancing===!1)It=!0;else if(!q.isInstancedMesh&&He.instancing===!0)It=!0;else if(q.isSkinnedMesh&&He.skinning===!1)It=!0;else if(!q.isSkinnedMesh&&He.skinning===!0)It=!0;else if(q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null)It=!0;else if(q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null)It=!0;else if(q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null)It=!0;else if(q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null)It=!0;else if(He.envMap!==et)It=!0;else if(W.fog===!0&&He.fog!==Ee)It=!0;else if(He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==J.numPlanes||He.numIntersection!==J.numIntersection))It=!0;else if(He.vertexAlphas!==dt)It=!0;else if(He.vertexTangents!==St)It=!0;else if(He.morphTargets!==qe)It=!0;else if(He.morphNormals!==yt)It=!0;else if(He.morphColors!==tn)It=!0;else if(He.morphTargetsCount!==wn)It=!0;else if(He.numLightProbeGrids!==lr(C.state.lightProbeGridArray))It=!0;else if(He.outputColorSpace!==ge||He.toneMapping!==qt)Kn=!0}else It=!0,He.__version=W.version;let rn=He.currentProgram;if(It===!0||Kn===!0){if(rn=Kn===!0?So(W,U,q,ge,qt):xi(W,U,q),O&&W.isNodeMaterial)O.onUpdateProgram(W,rn,He)}let Ts=!1,kn=!1,vi=!1,Et=rn.getUniforms(),mn=He.uniforms;if(fe.useProgram(rn.program))Ts=!0,kn=!0,vi=!0;if(W.id!==ae)ae=W.id,kn=!0;if(Ts||Z!==y){if(fe.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();Et.setValue(F,"projectionMatrix",y.projectionMatrix),Et.setValue(F,"viewMatrix",y.matrixWorldInverse);let Ze=Et.map.cameraPosition;if(Ze!==void 0)Ze.setValue(F,$e.setFromMatrixPosition(y.matrixWorld));if(Mt.logarithmicDepthBuffer)Et.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)Et.setValue(F,"isOrthographic",y.isOrthographicCamera===!0);if(Z!==y)Z=y,kn=!0,vi=!0}if(He.needsLights){if(En.state.sunShadowMap.length>0)Et.setValue(F,"sunShadowMap",En.state.sunShadowMap,rt);if(En.state.directionalShadowMap.length>0)Et.setValue(F,"directionalShadowMap",En.state.directionalShadowMap,rt);if(En.state.spotShadowMap.length>0)Et.setValue(F,"spotShadowMap",En.state.spotShadowMap,rt);if(En.state.pointShadowMap.length>0)Et.setValue(F,"pointShadowMap",En.state.pointShadowMap,rt)}if(q.isSkinnedMesh){Et.setOptional(F,q,"bindMatrix"),Et.setOptional(F,q,"bindMatrixInverse");let Yt=q.skeleton;if(Yt){if(Yt.boneTexture===null)Yt.computeBoneTexture();Et.setValue(F,"boneTexture",Yt.boneTexture,rt)}}if(q.isBatchedMesh){if(Et.setOptional(F,q,"batchingTexture"),Et.setValue(F,"batchingTexture",q._matricesTexture,rt),Et.setOptional(F,q,"batchingIdTexture"),Et.setValue(F,"batchingIdTexture",q._indirectTexture,rt),Et.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null)Et.setValue(F,"batchingColorTexture",q._colorsTexture,rt)}let an=Y.morphAttributes;if(an.position!==void 0||an.normal!==void 0||an.color!==void 0)ze.update(q,Y,rn);if(kn||He.receiveShadow!==q.receiveShadow)He.receiveShadow=q.receiveShadow,Et.setValue(F,"receiveShadow",q.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null)mn.envMapIntensity.value=U.environmentIntensity;if(mn.dfgLUT!==void 0)mn.dfgLUT.value=aM();if(kn){if(Et.setValue(F,"toneMappingExposure",L.toneMappingExposure),He.needsLights)bo(mn,vi);if(Ee&&W.fog===!0)oe.refreshFogUniforms(mn,Ee);if(oe.refreshMaterialUniforms(mn,W,Je,xe,C.state.transmissionRenderTarget[y.id]),He.needsLights&&He.numLightProbeGrids>0){let Yt=A,Ze=0;for(let si of C.state.lightProbeGridArray){if(si.texture===null)continue;Yt.textures[Ze]=si.texture,Yt.min[Ze]=si.boundingBox.min,Yt.max[Ze]=si.boundingBox.max,Yt.resolution[Ze]=si.resolution,Yt.intensity[Ze]=si.intensity,Ze++}for(let si in Yt)Yt[si].length=Ze;mn.probesSH.value=Yt.textures,mn.probesMin.value=Yt.min,mn.probesMax.value=Yt.max,mn.probesResolution.value=Yt.resolution,mn.probesIntensity.value=Yt.intensity}mo.upload(F,ca(He),mn,rt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)mo.upload(F,ca(He),mn,rt),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)Et.setValue(F,"center",q.center);if(Et.setValue(F,"modelViewMatrix",q.modelViewMatrix),Et.setValue(F,"normalMatrix",q.normalMatrix),Et.setValue(F,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Yt=W.uniformsGroups;for(let Ze=0,si=Yt.length;Ze<si;Ze++){let hr=Yt[Ze];Re.update(hr,rn),Re.bind(hr,rn)}}return rn}function bo(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Mc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(y,U,Y){let W=st.get(y);if(W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;st.get(y.texture).__webglTexture=U,st.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let Y=st.get(y);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Y=0){V=y,K=U,ie=Y;let W=null,q=!1,Ee=!1;if(y){let ge=st.get(y);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,ge.__webglFramebuffer),ee.copy(y.viewport),Be.copy(y.scissor),Pe=y.scissorTest,fe.viewport(ee),fe.scissor(Be),fe.setScissorTest(Pe),ae=-1;return}else if(ge.__webglFramebuffer===void 0)rt.setupRenderTarget(y);else if(ge.__hasExternalTextures)rt.rebindTextures(y,st.get(y.texture).__webglTexture,st.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let dt=y.depthTexture;if(ge.__boundDepthTexture!==dt){if(dt!==null&&st.has(dt)&&(y.width!==dt.image.width||y.height!==dt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(y)}}let De=y.texture;if(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)Ee=!0;let et=st.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(et[U]))W=et[U][Y];else W=et[U];q=!0}else if(y.samples>0&&rt.useMultisampledRTT(y)===!1)W=st.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(et))W=et[Y];else W=et;ee.copy(y.viewport),Be.copy(y.scissor),Pe=y.scissorTest}else ee.copy(B).multiplyScalar(Je).round(),Be.copy(we).multiplyScalar(Je).round(),Pe=Qe;if(Y!==0)W=X;if(fe.bindFramebuffer(F.FRAMEBUFFER,W))fe.drawBuffers(y,W);if(fe.viewport(ee),fe.scissor(Be),fe.setScissorTest(Pe),q){let ge=st.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,Y)}else if(Ee){let ge=U;for(let De=0;De<y.textures.length;De++){let et=st.get(y.textures[De]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+De,et.__webglTexture,Y,ge)}}else if(y!==null&&Y!==0){let ge=st.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,Y)}ae=-1};function wo(y){let U=st.get(y);if(U.__readFormat!==y.format||U.__readType!==y.type)U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=Mt.textureFormatReadable(y.format),U.__typeReadable=Mt.textureTypeReadable(y.type);return U}if(this.readRenderTargetPixels=function(y,U,Y,W,q,Ee,Ge,ge=0){if(!(y&&y.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=st.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ge!==void 0)De=De[Ge];if(Array.isArray(De))De=De[0];if(De){let et=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,De);try{let dt=y.textures[ge],{format:St,type:qe}=dt;if(y.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ge);let yt=wo(dt);if(yt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=y.width-W&&(Y>=0&&Y<=y.height-q))F.readPixels(U,Y,W,q,ne.convert(St),ne.convert(qe),Ee)}finally{fe.bindFramebuffer(F.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(y,U,Y,W,q,Ee,Ge,ge=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=st.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ge!==void 0)De=De[Ge];if(Array.isArray(De))De=De[0];if(De)if(U>=0&&U<=y.width-W&&(Y>=0&&Y<=y.height-q)){let et=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,De);let dt=y.textures[ge],{format:St,type:qe}=dt;if(y.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ge);let yt=wo(dt);if(yt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tn),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(U,Y,W,q,ne.convert(St),ne.convert(qe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(F.READ_FRAMEBUFFER,et);let qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lp(F,qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(tn),F.deleteSync(qt),Ee}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(y.image.width*W),Ee=Math.floor(y.image.height*W),Ge=U!==null?U.x:0,ge=U!==null?U.y:0;rt.setTexture2D(y,0),fe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Ge,ge,q,Ee),fe.unbindTexture()},this.copyTextureToTexture=function(y,U,Y=null,W=null,q=0,Ee=0){let Ge,ge,De,et,dt,St,qe,yt,tn,qt=y.isCompressedTexture?y.mipmaps[Ee]:y.image;if(Y!==null)Ge=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,De=Y.isBox3?Y.max.z-Y.min.z:1,et=Y.min.x,dt=Y.min.y,St=Y.isBox3?Y.min.z:0;else{let Et=Math.pow(2,-q);if(Ge=Math.floor(y.width*Et),ge=Math.floor(y.height*Et),y.isDataArrayTexture)De=qt.depth;else if(y.isData3DTexture)De=Math.floor(qt.depth*Et);else De=1;et=0,dt=0,St=0}if(W!==null)qe=W.x,yt=W.y,tn=W.z;else qe=0,yt=0,tn=0;let Bt=ne.convert(U.format),wn=ne.convert(U.type),He;if(U.isData3DTexture)rt.setTexture3D(U,0),He=F.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)rt.setTexture2DArray(U,0),He=F.TEXTURE_2D_ARRAY;else rt.setTexture2D(U,0),He=F.TEXTURE_2D;fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let En=fe.getParameter(F.UNPACK_ROW_LENGTH),It=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),Kn=fe.getParameter(F.UNPACK_SKIP_PIXELS),rn=fe.getParameter(F.UNPACK_SKIP_ROWS),Ts=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,qt.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qt.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,et),fe.pixelStorei(F.UNPACK_SKIP_ROWS,dt),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,St);let kn=y.isDataArrayTexture||y.isData3DTexture,vi=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let Et=st.get(y),mn=st.get(U),an=st.get(Et.__renderTarget),Yt=st.get(mn.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ze=0;Ze<De;Ze++){if(kn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,st.get(y).__webglTexture,q,St+Ze),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,st.get(U).__webglTexture,Ee,tn+Ze);F.blitFramebuffer(et,dt,et+Ge,dt+ge,qe,yt,qe+Ge,yt+ge,F.DEPTH_BUFFER_BIT,F.NEAREST)}fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||st.has(y)){let Et=st.get(y),mn=st.get(U);fe.bindFramebuffer(F.READ_FRAMEBUFFER,G),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let an=0;an<De;an++){if(kn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,q,St+an);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,q);if(vi)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,Ee,tn+an);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,Ee);if(q!==0)F.blitFramebuffer(et,dt,et+Ge,dt+ge,qe,yt,qe+Ge,yt+ge,F.COLOR_BUFFER_BIT,F.NEAREST);else if(vi)F.copyTexSubImage3D(He,Ee,qe,yt,tn+an,et,dt,Ge,ge);else F.copyTexSubImage2D(He,Ee,qe,yt,et,dt,Ge,ge)}fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(vi)if(y.isDataTexture||y.isData3DTexture)F.texSubImage3D(He,Ee,qe,yt,tn,Ge,ge,De,Bt,wn,qt.data);else if(U.isCompressedArrayTexture)F.compressedTexSubImage3D(He,Ee,qe,yt,tn,qt.width,qt.height,De,Bt,qt.data);else F.texSubImage3D(He,Ee,qe,yt,tn,Ge,ge,De,Bt,wn,qt);else if(y.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,Ee,qe,yt,Ge,ge,Bt,wn,qt.data);else if(y.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,qe,yt,qt.width,qt.height,Bt,qt.data);else F.texSubImage2D(F.TEXTURE_2D,Ee,qe,yt,Ge,ge,Bt,wn,qt);if(fe.pixelStorei(F.UNPACK_ROW_LENGTH,En),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,It),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,Kn),fe.pixelStorei(F.UNPACK_SKIP_ROWS,rn),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,Ts),Ee===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0)F.generateMipmap(He);fe.unbindTexture()},this.initRenderTarget=function(y){if(st.get(y).__webglFramebuffer===void 0)rt.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)rt.setTextureCube(y,0);else if(y.isData3DTexture)rt.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)rt.setTexture2DArray(y,0);else rt.setTexture2D(y,0);fe.unbindTexture()},this.resetState=function(){K=0,ie=0,V=null,fe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Su}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}var ra={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ci{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var oM=new ws(-1,1,1,-1,0,1);class Lm extends $t{constructor(){super();this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}}var lM=new Lm;class ir{constructor(e){this._mesh=new We(lM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,oM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class go extends ci{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ht)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=is.clone(e.uniforms),this.material=new Ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new ir(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class _c extends ci{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class rd extends ci{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ad{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new go(ra),this.copyPass.material.blending=Zi,this.timer=new cc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(_c!==void 0){if(r instanceof _c)n=!0;else if(r instanceof rd)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xc extends ci{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new je}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var Dm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class sr extends ci{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(s,r,{type:An,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new xn(s,r,{type:An,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new xn(s,r,{type:An,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=Dm;this.highPassUniforms=is.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new Ht({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new de(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=is.clone(ra.uniforms),this.blendMaterial=new Ht({uniforms:this.copyUniforms,vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader,premultipliedAlpha:!0,blending:Ot,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new Nt,this._fsQuad=new ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=sr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=sr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new Ht({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(0.5,0.5)},direction:{value:new de(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}sr.BlurDirectionX=new de(1,0);sr.BlurDirectionY=new de(0,1);var _o={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class od extends ci{constructor(){super();this.isOutputPass=!0,this.uniforms=is.clone(_o.uniforms),this.material=new lo({name:_o.name,uniforms:this.uniforms,vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader}),this._fsQuad=new ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===Xt)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Wa)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Va)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Xa)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===qa)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Za)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Ys)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Ya)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var xo=new D;function hi(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;xo.copy(t),xo[i]=0,xo.normalize();let c=0.5*a/(a+o),u=1-xo.angleTo(e)/l;if(Math.sign(xo[n])===1)return u*c;else return o/(a+o)+c+c*(1-u)}class vo extends $n{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,_=new D,S=0.5/r;for(let f=0,m=0;f<u.length;f+=3,m+=2)switch(o.fromArray(u,f),l.copy(o),l.x-=Math.sign(l.x)*S,l.y-=Math.sign(l.y)*S,l.z-=Math.sign(l.z)*S,l.normalize(),u[f+0]=c.x*Math.sign(o.x)+l.x*s,u[f+1]=c.y*Math.sign(o.y)+l.y*s,u[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:_.set(1,0,0),h[m+0]=hi(_,l,"z","y",s,n),h[m+1]=1-hi(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),h[m+0]=1-hi(_,l,"z","y",s,n),h[m+1]=1-hi(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),h[m+0]=1-hi(_,l,"x","z",s,e),h[m+1]=hi(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),h[m+0]=1-hi(_,l,"x","z",s,e),h[m+1]=1-hi(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),h[m+0]=1-hi(_,l,"x","y",s,e),h[m+1]=1-hi(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),h[m+0]=hi(_,l,"x","y",s,e),h[m+1]=1-hi(_,l,"y","x",s,t);break}}static fromJSON(e){return new vo(e.width,e.height,e.depth,e.segments,e.radius)}}(()=>{let e=window.P;if(!e)return;let{ease:t,lerp:n,seg:i,clamp:s,$:r,win:a,ptr:o,still:l}=e,c=Math.PI/180,u=(x,M=1.2)=>(x=s(x,0,1),1+(M+1)*(x-1)**3+M*(x-1)**2),d=r("gl"),h=null;try{h=new sd({canvas:d,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(x){h=null}if(!h||!h.capabilities.isWebGL2){location.replace(window.ICE_FALLBACK||"lite.html");return}let g=e.smooth();e.band();let _=window.ICE_LOGOS??"logos/",S=window.ICE_BEAR??"",f=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],m=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","“Why did gold go up today?”","5m"]],E=(x)=>`${_}${x}.jpg`;r("bgrid").innerHTML=f.map(([x,M,R])=>`<a href="${R}" target="_blank" rel="noopener sponsored" aria-label="${x}"><img src="${E(M)}" alt="${x}" loading="lazy"></a>`).join("");let A=0.5,w=0.7,C=0.615,I=(x)=>x<A?x*C/A:x<w?C:C+(x-w)*(1-C)/(1-w),p=(x)=>x<=C?x*A/C:w+(x-C)*(1-w)/(1-C),b=[["Start",0],["Spin",p(0.045)],["Alerts",p(0.17)],["Inside",p(0.33)],["3D",A+0.015],["Brokers",p(0.665)],["Join",p(0.935)]],L=e.goldDays(),k=(x)=>{let M=x.b.slice(-16);return Math.max(...M.map((R)=>R[1]))-Math.min(...M.map((R)=>R[2]))},O=L.length?L.slice().sort((x,M)=>k(M)-k(x))[0]:null,X=0,G=6,z=1,K=null,ie=0,V={},ae=(x)=>V[x]||(V[x]=r(x)),Z={};function ee(x,M,R=16){if(M=Math.round(s(M,0,1)*400)/400,Z[x]===M)return;Z[x]=M;let N=ae(x);N.style.opacity=M,N.style.transform=M>=1?"none":`translateY(${(1-M)*R}px)`}let Be=(x,M)=>{if(M=Math.round(s(M,0,1)*400)/400,Z[x]===M)return;Z[x]=M,ae(x).style.opacity=M},Pe=r("stage"),se=r("view"),pe=r("chap"),me=se.clientWidth||innerWidth,xe=se.clientHeight||innerHeight,Je=Math.min(devicePixelRatio||1,2),ve=Math.min(Je,1.5),mt=!1,B=1,we=172,Qe=356,re=15,_e=3.5,Me=30,Te=-300,Ce=140,$e=116,Ve=70,vt=330,xt=190,lt=7.5,F=40,hn=()=>xe/(2*Math.tan(F/2*c));h.setPixelRatio(ve),h.setSize(me,xe,!1),h.toneMapping=Ys,h.toneMappingExposure=l?0.95:0.1;let nt=new ad(h,new xn(me*ve,xe*ve,{type:An,samples:2}));nt.setPixelRatio(ve),nt.setSize(me,xe);let Mt=new Hn(F,me/xe,5,20000);Mt.position.set(0,0,hn());let fe=new $r,Ft=new $r,st=new ws(-1,1,1,-1,0,1),rt={uV:{value:new de(me*ve,xe*ve)},uT:{value:0},uA:{value:0},uK:{value:new D(0,0,9)}};Ft.add(new We(new Kt(2,2),new Ht({uniforms:rt,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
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
      gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`})));let sn=new xc(fe,Mt);sn.clear=!1,sn.clearDepth=!0;let T=new sr(new de(me,xe),0.55,0.5,0.92),v=T.setSize.bind(T);T.setSize=(x,M)=>v(Math.round(x*0.6),Math.round(M*0.6));let H=new go({uniforms:{tDiffuse:{value:null},uT:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`});nt.addPass(new xc(Ft,st)),nt.addPass(sn),nt.addPass(T),nt.addPass(new od),nt.addPass(H);let le=new na(h),oe=new $r;oe.add(new We(new oo(100,48,24),new Ht({side:Fn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let ye=(x,M,R,N,he,ue,Ye)=>{let ft=new We(new Kt(x,M),new Nt({color:new je(ue).multiplyScalar(Ye),side:Zn}));ft.position.set(R,N,he),ft.lookAt(0,0,0),oe.add(ft)};ye(80,18,0,78,20,16777215,4),ye(14,80,88,5,15,14085375,2.2),ye(14,80,-88,5,25,15130879,1.6),ye(60,30,10,25,-88,16777215,0.8),fe.environment=le.fromScene(oe,0.02,0.1,1000).texture,fe.add(new lc(9476280,0.18));let Ae=new oc(16777215,1.1);Ae.position.set(-300,600,800),fe.add(Ae);let J=new ho(12101887,0.75,0,0),te=new ho(11070719,0.75,0,0);fe.add(J,te);let be=Math.min(8,h.capabilities.getMaxAnisotropy()),ze=(x,M)=>{let R=document.createElement("canvas");return R.width=x,R.height=M,[R,R.getContext("2d")]},P=(x,M=!0,R=!0)=>{let N=new Jl(x);if(M)N.colorSpace=Qa;if(N.anisotropy=be,!R)N.generateMipmaps=!1,N.minFilter=Jn;return N},j="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",ne=(x,M)=>`${x} ${M}px ${j}`,ce=(x,M,R,N,he,ue)=>{x.beginPath(),x.roundRect(M,R,N,he,ue)};function Re(x,M,R,N,he,ue){x.save(),x.strokeStyle=he,x.lineWidth=ue,x.lineCap="round";for(let Ye=0;Ye<6;Ye++)x.save(),x.translate(M,R),x.rotate(Ye*Math.PI/3),x.beginPath(),x.moveTo(0,0),x.lineTo(0,-N),x.moveTo(-N*0.3,-N*0.72),x.lineTo(0,-N*0.48),x.lineTo(N*0.3,-N*0.72),x.stroke(),x.restore();x.restore()}let Le=(x,M,R,N,he)=>{x.fillStyle=he,x.beginPath(),x.moveTo(M-N*0.35,R-N*0.45),x.lineTo(M+N*0.5,R),x.lineTo(M-N*0.35,R+N*0.45),x.closePath(),x.fill()},ke=(x,M,R,N,he)=>{x.fillStyle=he,x.beginPath(),x.moveTo(M,R-N*0.55),x.lineTo(M+N*0.45,R),x.lineTo(M,R+N*0.55),x.lineTo(M-N*0.45,R),x.closePath(),x.fill()};function Se(x,M=256){let[R,N]=ze(M,M),he=N.createRadialGradient(M/2,M/2,0,M/2,M/2,M/2);return x.forEach(([ue,Ye])=>he.addColorStop(ue,Ye)),N.fillStyle=he,N.fillRect(0,0,M,M),P(R,!1)}let pt=Se([[0,"rgba(255,255,255,1)"],[0.25,"rgba(255,255,255,.45)"],[0.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),Xe=Se([[0,"rgba(0,0,0,.9)"],[0.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function Ie(x,M,R,N){let[he,ue]=ze(x,M);return ue.shadowColor="#ffffff",ue.shadowBlur=R*0.8,ue.strokeStyle="#ffffff",ue.lineWidth=3,ce(ue,R,R,x-R*2,M-R*2,N),ue.stroke(),ue.stroke(),P(he,!1)}let ct={cardFrame:Ie(256,160,16,30),phoneFrame:Ie(256,530,12,40),holoFrame:(()=>{let[x,M]=ze(256,512);return M.fillStyle="rgba(255,255,255,.08)",ce(M,4,4,248,504,20),M.fill(),M.strokeStyle="#fff",M.lineWidth=3,M.stroke(),P(x,!1)})(),roundA:(()=>{let[x,M]=ze(256,154);return M.fillStyle="#000",M.fillRect(0,0,256,154),M.fillStyle="#fff",ce(M,0,0,256,154,30),M.fill(),P(x,!1)})(),snowMask:(()=>{let[x,M]=ze(256,256);return M.fillStyle="#000",M.fillRect(0,0,256,256),Re(M,128,128,92,"#ffffff",15),P(x,!1)})(),bar:(()=>{let[x,M]=ze(256,8),R=M.createLinearGradient(0,0,256,0);return R.addColorStop(0,"#8f7dff"),R.addColorStop(1,"#5ee7ff"),M.fillStyle=R,M.fillRect(0,0,256,8),P(x)})()},Qt=3.103030303030303;function zn(x){let M=x.createLinearGradient(0,0,204.8,1083);M.addColorStop(0,"#141a33"),M.addColorStop(0.6,"#0a0d1a"),M.addColorStop(1,"#121a33"),x.fillStyle=M,x.fillRect(0,0,512,1083);let R=Qt;x.fillStyle="#e9edff",x.textBaseline="middle",x.font=ne(600,10*R),x.fillText("9:41",20*R,17*R);for(let N=0;N<4;N++)ce(x,(118+N*4)*R,(18-N*1.4)*R,2.6*R,(2+N*1.4)*R,0.6*R),x.fill();x.strokeStyle="rgba(233,237,255,.7)",x.lineWidth=0.8*R,ce(x,138*R,13.5*R,15*R,7*R,2*R),x.stroke(),ce(x,139.4*R,14.9*R,9.5*R,4.2*R,1.2*R),x.fill(),ce(x,153.6*R,15.8*R,1.2*R,2.4*R,0.5*R),x.fill()}let[aa,vc]=ze(512,1083),rr=P(aa);function oa(){let x=vc,M=Qt;zn(x),x.textBaseline="top",x.fillStyle="rgba(233,237,255,.8)",x.font=ne(600,10*M),x.fillText("Ice Update",16*M,31*M),Re(x,512-18*M,36*M,5*M,"rgba(233,237,255,.8)",1.2*M),x.fillStyle="rgba(233,237,255,.66)",x.fillText("Gold · XAUUSD",16*M,47*M);let R=L[X];if(x.textBaseline="bottom",x.font=ne(600,8*M),x.fillStyle="rgba(233,237,255,.5)",R)x.fillText("Replay of real gold · "+e.dateOf(R.t),16*M,1083-9*M);rr.needsUpdate=!0}let[Di,la]=ze(512,1083),ar=P(Di);function yo(){let x=la,M=Qt;zn(x),x.textBaseline="top",x.fillStyle="#e9edff",x.font=ne(800,20*M),x.fillText("Brokers",16*M,36*M),x.fillStyle="rgba(233,237,255,.66)",x.font=ne(600,10*M),x.fillText("8 trusted brokers",16*M,62*M),ar.needsUpdate=!0}let[or,Mo]=ze(512,133),lr=P(or,!0,!1),xi="—",So="",ca="#3ee6a4",cr=!0,yc=0;function bo(){let x=Mo,M=Qt;x.clearRect(0,0,512,133),x.textBaseline="top",x.font=ne(800,22*M),x.fillStyle="#ffffff",x.fillText(xi,16*M,2*M),x.font=ne(600,10*M),x.fillStyle=ca,x.fillText(So,16*M,29*M),lr.needsUpdate=!0,cr=!1}let[Mc,wo]=ze(512,680),y=P(Mc),U=[],Y=f.map(([x,M],R)=>{let N=new Image,he=new Mn(N);return he.colorSpace=Qa,he.anisotropy=be,N.onload=()=>{he.needsUpdate=!0;try{h.initTexture(he)}catch(ue){}W()},N.src=E(M),U[R]=N,he});function W(){let x=wo;x.clearRect(0,0,512,680),U.forEach((ue,Ye)=>{if(!ue||!ue.complete||!ue.naturalWidth)return;let ft=Ye%2*274.432,Ue=Math.floor(Ye/2)*179.15306666666666;x.save(),ce(x,ft,Ue,237.568,142.5408,26),x.clip(),x.drawImage(ue,ft,Ue,237.568,142.5408),x.restore()}),y.needsUpdate=!0}let[q,Ee]=ze(512,123),Ge=P(q,!0,!1),ge={e:0,msg:"",dirty:!0};function De(x=0){let M=Ee,N=s(ge.e,0,1.2),he=n(53,148,N)*3.4133333333333336,ue=n(15.5,30,Math.min(1,N))*3.4133333333333336;if(M.clearRect(0,0,512,123),ce(M,256-he/2,61.5-ue/2,he,ue,ue/2),M.fillStyle="#000",M.fill(),N>0.55){let Ye=s((N-0.55)/0.4,0,1);M.globalAlpha=Ye,M.textBaseline="middle";let ft=256-he/2+47.78666666666667;M.fillStyle="#f3c969",M.beginPath(),M.arc(ft,61.5,(2.2+0.6*Math.sin(x*6))*3.4133333333333336,0,Math.PI*2),M.fill(),M.font=ne(700,29.013333333333335),M.fillText(ge.msg.startsWith("Gold")?"LIVE":"ICE",ft+20.48,62),M.fillStyle="#ffffff",M.font=ne(600,30.720000000000002),M.textAlign="right",M.fillText(ge.msg,256+he/2-40.96,62),M.textAlign="left",M.globalAlpha=1}Ge.needsUpdate=!0,ge.dirty=!1}let[et,dt]=ze(384,288),St=P(et,!0,!1);function qe(x){let M=L[X];if(!M)return;let R=dt,N=384,he=288,ue=M.b.slice(0,G),Ye=M.b.length,ft=2.526315789473684,Ue=1/0,tt=-1/0;M.b.forEach((Gt)=>{Ue=Math.min(Ue,Gt[2]),tt=Math.max(tt,Gt[1])});let at=(Gt)=>6*ft+(tt-Gt)/(tt-Ue)*(he-12*ft),Lt=N/Ye;R.clearRect(0,0,N,he),R.strokeStyle="rgba(255,255,255,.07)",R.lineWidth=2;for(let Gt=1;Gt<4;Gt++)R.beginPath(),R.moveTo(0,he*Gt/4),R.lineTo(N,he*Gt/4),R.stroke();ue.forEach(([Gt,In,Ct,bt],fn)=>{let Tn=fn===ue.length-1,Pn=Tn?x:1,Ln=Lt*fn+Lt/2,ki=bt>=Gt?"#3ee6a4":"#ff6a86",Gn=at(Math.min(Gt,bt)),Dn=at(Math.max(Gt,bt)),Xn=at(Ct),cs=at(In);R.globalAlpha=Tn?0.4+0.6*Pn:1,R.strokeStyle=R.fillStyle=ki,R.lineWidth=2,R.beginPath(),R.moveTo(Ln,Xn),R.lineTo(Ln,Xn-(Xn-cs)*Pn),R.stroke();let hs=Math.max(3,Gn-Dn)*Pn;R.fillRect(Ln-Lt*0.32,Gn-hs,Lt*0.64,hs),R.globalAlpha=1});let kt=ue[ue.length-1][3],dn=M.b[0][0],Wt=kt-dn;R.setLineDash([6,6]),R.strokeStyle="rgba(255,255,255,.3)",R.lineWidth=2,R.beginPath(),R.moveTo(0,at(kt)),R.lineTo(N,at(kt)),R.stroke(),R.setLineDash([]),St.needsUpdate=!0;let Vn=K==null?kt:K;if(xi="$"+(Vn+(kt-Vn)*t(x)).toFixed(2),x>=1)K=kt;if(So=(Wt>=0?"▲ +":"▼ ")+Wt.toFixed(2)+" today",ca=Wt>=0?"#3ee6a4":"#ff6a86",cr=!0,ge.e>0.5&&ge.msg.startsWith("Gold"))ge.msg="Gold "+xi,ge.dirty=!0}let yt=3.4594594594594597,[tn,qt]=ze(512,173),Bt=P(tn);function wn(){let x=qt,M=yt;x.clearRect(0,0,512,173),ce(x,0,0,512,173,14*M),x.fillStyle="rgba(246,246,250,.96)",x.fill(),ce(x,12*M,10*M,30*M,30*M,10*M),x.fillStyle="#6a4cff",x.fill(),Le(x,27*M,25*M,13*M,"#fff"),x.textBaseline="top",x.fillStyle="#17132a",x.font=ne(600,10.5*M),x.fillText("Lesson 12",52*M,9*M),x.fillStyle="#6a6480",x.font=ne(500,10*M),x.fillText("Support and resistance",52*M,22*M),ce(x,52*M,37*M,84*M,4*M,2*M),x.fillStyle="#e4e1f2",x.fill(),Bt.needsUpdate=!0}let[He,En]=ze(512,173),It=P(He,!0,!1),Kn="",rn=!1,Ts=-1;function kn(x=0){let M=En,R=yt;if(M.clearRect(0,0,512,173),ce(M,0,0,512,173,14*R),M.fillStyle="rgba(246,246,250,.96)",M.fill(),ce(M,12*R,10*R,30*R,30*R,10*R),M.fillStyle="#17132a",M.fill(),Re(M,27*R,25*R,8*R,"#fff",1.8*R),M.textBaseline="top",M.fillStyle="#17132a",M.font=ne(600,10.5*R),M.fillText("Ask Ice",52*R,11*R),M.fillStyle="#6a6480",M.font=ne(500,10*R),rn){M.fillText("Ice is typing",52*R,25*R);let N=52*R+M.measureText("Ice is typing ").width;for(let he=0;he<3;he++){let ue=Math.max(0,Math.sin(x*7-he*0.9));M.globalAlpha=0.4+0.6*ue,M.beginPath(),M.arc(N+he*7*R,31*R-ue*2*R,1.7*R,0,Math.PI*2),M.fill()}M.globalAlpha=1}else{let N=Kn;while(N.length>1&&M.measureText(N).width>90*R)N=N.slice(0,-1);M.fillText(N,52*R,25*R)}It.needsUpdate=!0}function vi([x,M,R,N,he]){let[Ue,tt]=ze(660,120);ce(tt,2,2,656,116,36),tt.fillStyle="rgba(24,26,40,.95)",tt.fill(),tt.strokeStyle="rgba(255,255,255,.12)",tt.lineWidth=2,tt.stroke(),ce(tt,24,28,64,64,20),tt.fillStyle=x,tt.fill();let at=56,Lt=60;if(M==="play")Le(tt,at,Lt,26,"#fff");else if(M==="diamond")ke(tt,at,Lt,28,"#fff");else Re(tt,at,Lt,16,"#fff",4.4);return tt.textBaseline="alphabetic",tt.fillStyle="#f1f2ff",tt.font=ne(600,24),tt.fillText(R,108,54),tt.fillStyle="#9aa0c2",tt.font=ne(500,22),tt.fillText(N,108,86),tt.fillStyle="#8a85a0",tt.font=ne(500,20),tt.textAlign="right",tt.fillText(he,636,44),tt.textAlign="left",P(Ue)}let Et=m.map(vi);function mn(){oa(),yo(),wn(),kn(),qe(1),bo(),W(),De(),m.forEach((x,M)=>{let R=vi(x);Et[M].image=R.image,Et[M].needsUpdate=!0,R.dispose()})}if(mn(),document.fonts&&document.fonts.ready)document.fonts.ready.then(mn);let an=(x)=>new je(6219775).multiplyScalar(x),Yt=(x)=>new je(16761946).multiplyScalar(x),Ze={titanium:new Bn({color:9211802,metalness:1,roughness:0.3,envMapIntensity:1}),band:new Bn({color:1842466,metalness:0.1,roughness:0.6}),backGlass:new Bn({color:3882571,metalness:0,roughness:0.48,envMapIntensity:1.05}),bump:new Bn({color:3816777,metalness:0,roughness:0.14,envMapIntensity:1.15}),lensRing:new Bn({color:10790834,metalness:1,roughness:0.14,envMapIntensity:1.1}),lensGlass:new ic({color:329224,metalness:0,roughness:0.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new Bn({color:131587,roughness:0.1,metalness:0,emissive:1120836,emissiveIntensity:0.5}),dark:new Bn({color:328967,roughness:0.4,metalness:0}),flash:new Nt({color:new je(16774108)}),logo:new Bn({color:13948896,metalness:1,roughness:0.1,envMapIntensity:1.3,alphaMap:ct.snowMask,alphaTest:0.45}),scrA:new Nt({map:rr}),scrB:new Nt({map:ar,transparent:!0,opacity:0,depthWrite:!1}),price:new Nt({map:lr,transparent:!0,depthWrite:!1}),island:new Nt({map:Ge,transparent:!0,depthWrite:!1}),mini:new Nt({map:y,transparent:!0,opacity:0,depthWrite:!1}),chart:new Nt({map:St,transparent:!0,depthWrite:!1}),lesson:new Nt({map:Bt,transparent:!0,depthWrite:!1}),ask:new Nt({map:It,transparent:!0,depthWrite:!1}),bar:new Nt({map:ct.bar,transparent:!0,depthWrite:!1}),glow:new Nt({color:new je(13221119),transparent:!0,opacity:0,blending:Ot,depthWrite:!1}),glass:new Bn({color:0,metalness:0,roughness:0.05,envMapIntensity:1.2,transparent:!0,blending:Ot,depthWrite:!1}),scan:new Ht({transparent:!0,depthWrite:!1,blending:Ot,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new Bn({color:15317321,metalness:1,roughness:0.24,envMapIntensity:1.25}),sweep:new Ht({transparent:!0,depthWrite:!1,blending:Ot,uniforms:{uS:{value:-1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}"})},si=new Ht({transparent:!0,depthWrite:!1,blending:Ot,uniforms:{uT:{value:0},uO:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1));
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`}),hr={};[["up",6219775],["dn",16738984]].forEach(([x,M])=>{let R=new je(M);hr[x]={fill:new Nt({color:R.clone().multiplyScalar(0.9),transparent:!0,opacity:0.22,blending:Ot,depthWrite:!1}),edge:new Qr({color:R.clone().multiplyScalar(1.6),transparent:!0,opacity:0.9,blending:Ot,depthWrite:!1}),wick:new Nt({color:R.clone().multiplyScalar(1.3),transparent:!0,opacity:0.85,blending:Ot,depthWrite:!1})}});let To={up:new Bn({color:3136668,emissive:3136668,emissiveIntensity:0.45,roughness:0.35,metalness:0.25}),dn:new Bn({color:15751039,emissive:15751039,emissiveIntensity:0.45,roughness:0.35,metalness:0.25})},Qn=1600,Ke={pos:new Float32Array(Qn*3),vel:new Float32Array(Qn*3),col:new Float32Array(Qn*3),size:new Float32Array(Qn),alpha:new Float32Array(Qn),life:new Float32Array(Qn),max:new Float32Array(Qn),drag:new Float32Array(Qn),grav:new Float32Array(Qn),s0:new Float32Array(Qn),kind:new Float32Array(Qn),head:0,dirtyCol:!1},ur=new $t,Cn={v:new it(Ke.vel,3),p:new it(Ke.pos,3),c:new it(Ke.col,3),s:new it(Ke.size,1),a:new it(Ke.alpha,1)};Object.values(Cn).forEach((x)=>x.setUsage(Zr)),Ke.vel=Cn.v.array,Ke.pos=Cn.p.array,Ke.col=Cn.c.array,Ke.size=Cn.s.array,Ke.alpha=Cn.a.array,ur.setAttribute("position",Cn.p),ur.setAttribute("color",Cn.c),ur.setAttribute("size",Cn.s),ur.setAttribute("alpha",Cn.a),ur.setAttribute("vel",Cn.v);let ld=`attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(110.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,cd=`varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`,Ao=new Ht({transparent:!0,depthWrite:!1,blending:Ot,uniforms:{uD:{value:ve},uRes:{value:new de(800,1600)},uSt:{value:0.055}},vertexShader:ld,fragmentShader:cd}),ha=new Ms(ur,Ao);ha.frustumCulled=!1,ha.renderOrder=50,ha.visible=!1,fe.add(ha);let ss={gold:[1,0.78,0.35],cyan:[0.37,0.9,1],violet:[0.62,0.52,1],pink:[1,0.42,0.66],white:[1,1,1],green:[0.2,0.95,0.6]};function dr(x,M,R,N,he,ue,Ye,ft,Ue,tt=2,at=0,Lt=1.5,kt=0){let dn=Ke.head;Ke.head=(Ke.head+1)%Qn;let Wt=dn*3;Ke.pos[Wt]=x,Ke.pos[Wt+1]=M,Ke.pos[Wt+2]=R,Ke.vel[Wt]=N,Ke.vel[Wt+1]=he,Ke.vel[Wt+2]=ue,Ke.col[Wt]=Ue[0]*Lt,Ke.col[Wt+1]=Ue[1]*Lt,Ke.col[Wt+2]=Ue[2]*Lt,Ke.life[dn]=0,Ke.max[dn]=Ye,Ke.drag[dn]=tt,Ke.grav[dn]=at,Ke.s0[dn]=ft,Ke.size[dn]=ft,Ke.alpha[dn]=0,Ke.kind[dn]=kt,Ke.dirtyCol=!0}function rs(x,M,R={}){if(l)return;let{speed:N=320,life:he=[0.6,1.3],size:ue=[2.5,6],pal:Ye=["gold","cyan","violet"],drag:ft=2.4,grav:Ue=160,hdr:tt=1.5}=R,at=mt?Math.ceil(M*0.4):M;for(let Lt=0;Lt<at;Lt++){let kt=Math.random()*2-1,dn=Math.random()*Math.PI*2,Wt=Math.sqrt(1-kt*kt),Vn=N*(0.35+Math.random()*0.65);dr(x.x,x.y,x.z,Wt*Math.cos(dn)*Vn,kt*Vn,Wt*Math.sin(dn)*Vn,n(he[0],he[1],Math.random()),n(ue[0],ue[1],Math.random())*B,ss[Ye[Math.random()*Ye.length|0]],ft,Ue,tt)}}function Nm(x){let M=0;for(let R=0;R<Qn;R++){if(Ke.max[R]<=0)continue;M++,Ke.life[R]+=x;let N=Ke.life[R]/Ke.max[R];if(N>=1){Ke.max[R]=0,Ke.alpha[R]=0,Ke.size[R]=0;continue}let he=Math.exp(-Ke.drag[R]*x),ue=R*3;if(Ke.vel[ue]*=he,Ke.vel[ue+1]=Ke.vel[ue+1]*he-Ke.grav[R]*x,Ke.vel[ue+2]*=he,Ke.pos[ue]+=Ke.vel[ue]*x,Ke.pos[ue+1]+=Ke.vel[ue+1]*x,Ke.pos[ue+2]+=Ke.vel[ue+2]*x,Ke.kind[R]===1)Ke.alpha[R]=Math.min(1,N*5)*(0.45+0.45*N)*Math.min(1,(1-N)*7),Ke.size[R]=Ke.s0[R]*(1+N*0.5);else Ke.alpha[R]=Math.min(1,N*12)*Math.pow(1-N,1.4),Ke.size[R]=Ke.s0[R]*(1-N*0.45)}if(M)Cn.v.needsUpdate=!0,Cn.p.needsUpdate=!0,Cn.s.needsUpdate=!0,Cn.a.needsUpdate=!0;if(Ke.dirtyCol)Cn.c.needsUpdate=!0,Ke.dirtyCol=!1;ha.visible=M>0}let Sc={uT:{value:0},uW:{value:new Jt(-9,-9,-9,-9)}},Eo=new We(new Kt(7000,7000),new Ht({transparent:!0,depthWrite:!1,uniforms:Sc,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float uT;uniform vec4 uW;varying vec3 vW;void main(){float d=length(vW.xz);
      vec2 g=vW.xz/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));
      float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){wave+=exp(-pow((d-age*620.)/55.,2.))*(1.-age/2.4);}}
      vec3 lc=mix(vec3(.56,.49,1.),vec3(.37,.9,1.),.5+.5*sin(vW.x*.004+vW.z*.003));
      vec3 col=vec3(.005,.005,.012)+vec3(.05,.047,.09)*exp(-d*d/90000.)+lc*line*fl*(.2+wave*1.8)+lc*wave*fl*.1;
      gl_FragColor=vec4(col,max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}`}));Eo.rotation.x=-Math.PI/2,Eo.renderOrder=1,fe.add(Eo);let hd=new Dt,nn=new Wn;fe.add(nn);let bc=[],Ro=[],gt=(x)=>(Ro.push(x),x),gn=(x)=>(Ro.push(x),x),vn=(x,M)=>(x.add(M),bc.push(M),M);function wc(x,M,R){let N=new jr,he=-x/2,ue=-M/2;return N.moveTo(he+R,ue),N.lineTo(he+x-R,ue),N.absarc(he+x-R,ue+R,R,-Math.PI/2,0,!1),N.lineTo(he+x,ue+M-R),N.absarc(he+x-R,ue+M-R,R,0,Math.PI/2,!1),N.lineTo(he+R,ue+M),N.absarc(he+R,ue+M-R,R,Math.PI/2,Math.PI,!1),N.lineTo(he,ue+R),N.absarc(he+R,ue+R,R,Math.PI,Math.PI*1.5,!1),N}function Um(x,M,R){let N=new ao(wc(x,M,R),14),he=N.attributes.position,ue=N.attributes.uv;for(let Ye=0;Ye<he.count;Ye++)ue.setXY(Ye,he.getX(Ye)/x+0.5,he.getY(Ye)/M+0.5);return ue.needsUpdate=!0,N}let yn,un,Ni,Co,as=[],Pt={},ua,Io=[],fr=null,As,Es,ui,pr=[],Tc=[],cM=[],Rs=[],Cs=null,yi=null,Po=[],Is=null,mr=null,Ps=null,ud=[],Ls,da,fa,pa,gr,ma,Lo,Ui,Ds,Fi,Ns=20,dd=60,fd=Array.from({length:dd},()=>({p:new D,v:new D,r:new D,w:new D,age:9,life:0,fy:0}));function pd(){bc.forEach((Fe)=>Fe.parent&&Fe.parent.remove(Fe)),bc=[],Ro.forEach((Fe)=>Fe.dispose&&Fe.dispose()),Ro=[],B=Math.min(me/390,xe/800,1.6),we=172*B,Qe=356*B,re=15*B,_e=3.5*B,Me=30*B,lt=re/2,nn.position.y=xe*0.03,Te=nn.position.y-Qe/2-80*B,hd.makeTranslation(0,Te,0).multiply(new Dt().makeScale(1,-1,1)).multiply(new Dt().makeTranslation(0,-Te,0)),Eo.position.y=Te,yn=vn(nn,new Wn),yn.rotation.order="XZY",un=new Wn,yn.add(un);let x=4*B,M=gt(new ea(wc(we,Qe,Me),{depth:re-2*x,bevelEnabled:!0,bevelThickness:x,bevelSize:_e,bevelOffset:-_e,bevelSegments:5,curveSegments:14}));M.translate(0,0,-(re-2*x)/2),Co=new We(M,[Ze.backGlass,Ze.titanium]),un.add(Co);let R=gt(new $n(1.4*B,1.3*B,re*0.62)),N=gt(new $n(1.3*B,1.4*B,re*0.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([Fe,Ut])=>{let Tt=new We(R,Ze.band);Tt.position.set(Fe*(we/2+0.05*B),Ut*(Qe/2-46*B),0),un.add(Tt)}),[[-1,-1],[1,-1]].forEach(([Fe,Ut])=>{let Tt=new We(N,Ze.band);Tt.position.set(Fe*(we/2-34*B),Ut*(Qe/2+0.05*B),0),un.add(Tt)});let he=(Fe,Ut,Tt)=>{let jt=new We(gt(new vo(2.4*B,Fe*B,5.5*B,2,1*B)),Ze.titanium);jt.position.set(Ut,Tt,0),un.add(jt)};he(32,we/2+0.5*B,Qe*0.16),he(22,-we/2-0.5*B,Qe*0.26),he(22,-we/2-0.5*B,Qe*0.14),he(12,-we/2-0.5*B,Qe*0.36);let ue=new We(gt(new vo(14*B,1.2*B,4*B,2,0.5*B)),Ze.dark);ue.position.set(0,-Qe/2+0.2*B,0),un.add(ue);let Ye=gt(new bs(0.9*B,0.9*B,1.2*B,10));for(let Fe=0;Fe<6;Fe++){let Ut=new We(Ye,Ze.dark);Ut.position.set((18+Fe*3.4)*B,-Qe/2+0.2*B,0),un.add(Ut);let Tt=Ut.clone();Tt.position.x*=-1,un.add(Tt)}let ft=we-2*_e,Ue=Qe-2*_e,tt=Me-_e,at=gt(Um(ft,Ue,tt)),Lt=(Fe)=>Qe/2-_e-Fe*B;Pt.A=new We(at,Ze.scrA),Pt.A.position.z=lt+0.2*B,un.add(Pt.A),Pt.B=new We(at,Ze.scrB),Pt.B.position.z=lt+0.3*B,Pt.B.renderOrder=2,un.add(Pt.B);let kt=ft*133/512;Pt.price=new We(gt(new Kt(ft,kt)),Ze.price),Pt.price.position.set(0,Lt(60)-kt/2,lt+0.35*B),Pt.price.renderOrder=2,un.add(Pt.price);let dn=ft*0.84*680/512;Pt.mini=new We(gt(new Kt(ft*0.84,dn)),Ze.mini),Pt.mini.position.set(0,Lt(84)-dn/2,lt+0.4*B),Pt.mini.renderOrder=3,un.add(Pt.mini),Pt.island=new We(gt(new Kt(150*B,36*B)),Ze.island),Pt.island.position.set(0,Lt(17),lt+0.45*B),Pt.island.renderOrder=4,un.add(Pt.island),Pt.scan=new We(at,Ze.scan),Pt.scan.position.z=lt+0.5*B,Pt.scan.renderOrder=5,un.add(Pt.scan),Pt.glow=new We(at,Ze.glow),Pt.glow.position.z=lt+0.55*B,Pt.glow.renderOrder=5,un.add(Pt.glow),Pt.glass=new We(at,Ze.glass),Pt.glass.position.z=lt+1.9*B,Pt.glass.renderOrder=12,un.add(Pt.glass),Pt.sweep=new We(at,Ze.sweep),Pt.sweep.position.z=lt+2*B,Pt.sweep.renderOrder=13,un.add(Pt.sweep),as=[["chart",152,114,161,Ze.chart],["lesson",148,50,253.5,Ze.lesson],["ask",148,50,311.5,Ze.ask]].map(([Fe,Ut,Tt,jt,pn],qn)=>{let Yn=Ut*B,Si=Tt*B,Q=new Wn;Q.position.set(0,Lt(jt),lt+(0.8+qn*0.25)*B);let Oe=new We(gt(new Kt(Yn,Si)),pn);Oe.renderOrder=6+qn,Q.add(Oe),yn.add(Q);let ot=null;if(qn)ot=new We(gt(new Kt(Yn*1.15,Si*1.5)),gn(new Nt({map:Xe,transparent:!0,opacity:0,depthWrite:!1}))),ot.position.set(0,Lt(jt)-4*B,lt+0.42*B),ot.renderOrder=3,yn.add(ot);return{grp:Q,mesh:Oe,w:Yn,h:Si,shadow:ot,i:qn}});let Wt=84*B,Vn=gt(new Kt(Wt,4*B));Vn.translate(Wt/2,0,0),ua=new We(Vn,Ze.bar),ua.position.set(-74*B+52*B,25*B-39*B,0.3*B),ua.renderOrder=10,as[1].grp.add(ua);let Fs=-re/2,Gt=new Wn;Gt.position.set(we/2-47*B,Qe/2-47*B,Fs),un.add(Gt);let In=gt(new ea(wc(70*B,70*B,22*B),{depth:1.2*B,bevelEnabled:!0,bevelThickness:1.4*B,bevelSize:1.4*B,bevelOffset:-1.4*B,bevelSegments:4,curveSegments:12}));In.translate(0,0,-2.6*B),Gt.add(new We(In,Ze.bump));let Ct=-4*B,bt=gt(new bs(10.5*B,10.5*B,2.4*B,40));bt.rotateX(Math.PI/2);let fn=gt(new ns(8.3*B,40)),Tn=gt(new ns(3.4*B,28)),Pn=gt(new ns(3*B,24)),Ln=gt(new ns(1*B,12));[[12,12],[-14,12],[12,-14]].forEach(([Fe,Ut])=>{let Tt=new We(bt,Ze.lensRing);Tt.position.set(Fe*B,Ut*B,Ct-1.2*B),Gt.add(Tt);let jt=new We(fn,Ze.lensGlass);jt.position.set(Fe*B,Ut*B,Ct-2.45*B),jt.rotation.y=Math.PI,Gt.add(jt);let pn=new We(Tn,Ze.pupil);pn.position.set(Fe*B,Ut*B,Ct-2.5*B),pn.rotation.y=Math.PI,Gt.add(pn)});let ki=new We(gt(new ns(3.6*B,24)),Ze.flash);ki.position.set(-14*B,-6*B,Ct-0.1*B),ki.rotation.y=Math.PI,Gt.add(ki);let Gn=new We(Pn,Ze.dark);Gn.position.set(-14*B,-18*B,Ct-0.1*B),Gn.rotation.y=Math.PI,Gt.add(Gn);let Dn=new We(Ln,Ze.dark);Dn.position.set(-1*B,-1*B,Ct-0.1*B),Dn.rotation.y=Math.PI,Gt.add(Dn);let Xn=new We(gt(new Kt(42*B,42*B)),Ze.logo);Xn.position.set(0,-14*B,Fs-0.15*B),Xn.rotation.y=Math.PI,un.add(Xn),Ni=vn(fe,un.clone(!0)),Ni.matrixAutoUpdate=!1,Ni.visible=!mt,gr=vn(fe,new We(gt(new Kt(we*2.2,we*0.9)),gn(new Nt({map:Xe,transparent:!0,opacity:0.6,depthWrite:!1})))),gr.rotation.x=-Math.PI/2,gr.position.set(0,Te+0.5,0),gr.renderOrder=3,ma=vn(fe,new We(gt(new Kt(we*3.4,we*1.4)),gn(new Nt({map:pt,color:new je(10463487).multiplyScalar(0.35),transparent:!0,opacity:0.8,blending:Ot,depthWrite:!1})))),ma.rotation.x=-Math.PI/2,ma.position.set(0,Te+0.8,0),ma.renderOrder=4;let cs=xe*1.5,hs=we*1.9;Lo=vn(fe,new We(gt(new io(hs,cs,48,1,!0)),gn(new Ht({transparent:!0,depthWrite:!1,blending:Ot,side:Zn,uniforms:{uO:{value:1},uH:{value:cs}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),Lo.position.set(0,Te+cs/2,-40*B),Lo.renderOrder=8;let br=300,Mi=new Float32Array(br*3),us=new Float32Array(br);for(let Fe=0;Fe<br;Fe++)Mi[Fe*3]=(Math.random()-0.5)*me*1.2,Mi[Fe*3+1]=Te+Math.random()*xe*1.4,Mi[Fe*3+2]=(Math.random()-0.5)*900,us[Fe]=Math.random();let Os=gt(new $t);Os.setAttribute("position",new it(Mi,3)),Os.setAttribute("seed",new it(us,1)),Ui=vn(fe,new Ms(Os,gn(new Ht({transparent:!0,depthWrite:!1,blending:Ot,uniforms:{uT:{value:0},uF:{value:new D(0,0,0)},uFS:{value:0},uS:{value:1.6*ve},uFY:{value:Te},uHt:{value:xe*1.4},uR:{value:hs},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),Ui.frustumCulled=!1,Ui.renderOrder=9;let ds=9,wr=new Float32Array(ds*3),Bs=new Float32Array(ds);for(let Fe=0;Fe<ds;Fe++)wr[Fe*3]=(Fe%2?1:-1)*me*(0.25+Math.random()*0.35),wr[Fe*3+1]=(Math.random()-0.3)*xe*0.9,wr[Fe*3+2]=450+Math.random()*350,Bs[Fe]=Math.random();let fs=gt(new $t);fs.setAttribute("position",new it(wr,3)),fs.setAttribute("seed",new it(Bs,1)),Ds=vn(fe,new Ms(fs,gn(new Ht({transparent:!0,depthWrite:!1,blending:Ot,uniforms:{uT:{value:0},uS:{value:70*ve},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),Ds.frustumCulled=!1,Ds.renderOrder=40;let ko=Math.max(me,xe)*1.1;if(fa=vn(nn,new We(gt(new Kt(ko,ko)),gn(new Nt({map:pt,color:new je(6969560).multiplyScalar(0.42),transparent:!0,opacity:0.8,blending:Ot,depthWrite:!1})))),fa.position.z=-320*B,pa=vn(nn,new We(gt(new Kt(we/0.906,Qe/0.955)),gn(new Nt({map:ct.phoneFrame,color:an(1.3),transparent:!0,opacity:0,blending:Ot,depthWrite:!1})))),pa.position.z=30*B,Io=[],fr=null,As=Es=ui=null,O){let Fe=O.b.slice(-16),Ut=Fe.length,Tt=1/0,jt=-1/0;Fe.forEach((ei)=>{Tt=Math.min(Tt,ei[2]),jt=Math.max(jt,ei[1])}),xt=190*B;let pn=xt/(jt-Tt),qn=Qe-50*B,Yn=qn/Ut,Si=Math.min(15*B,Yn*0.7),Q=8*B;As=new We(at,gn(new Nt({map:pt,color:an(0.8),transparent:!0,opacity:0,blending:Ot,depthWrite:!1}))),As.position.z=lt+1*B,As.renderOrder=13,yn.add(As),Es=new We(gt(new Kt(we-26*B,qn)),gn(new Nt({map:ct.holoFrame,color:an(0.8),transparent:!0,opacity:0,blending:Ot,depthWrite:!1,side:Zn}))),Es.renderOrder=14,yn.add(Es);let Oe=gt(new $n(1,1,1)),ot=gt(new Ql(Oe));Fe.forEach(([ei,Ho,Gd,Wo],Hd)=>{let Zc=Wo>=ei?hr.up:hr.dn,ig=(Math.min(ei,Wo)-Tt)*pn,Wd=Math.max(3*B,Math.abs(Wo-ei)*pn),sg=Math.max(2,(Ho-Gd)*pn),Tr=new Wn;Tr.position.set(0,Yn*(Hd+0.5)-qn/2,lt+1*B),Tr.scale.z=0.001,Tr.visible=!1;let Ar=new We(Oe,Zc.fill);Ar.scale.set(Si,Si,Wd),Ar.position.z=Q+ig+Wd/2,Ar.renderOrder=15;let Vo=new no(ot,Zc.edge);Vo.scale.copy(Ar.scale),Vo.position.copy(Ar.position),Vo.renderOrder=16;let Xo=new We(Oe,Zc.wick);Xo.scale.set(1.6*B,1.6*B,sg),Xo.position.z=Q+((Ho+Gd)/2-Tt)*pn,Xo.renderOrder=15,Tr.add(Ar,Vo,Xo),yn.add(Tr);let Vd={grp:Tr,i:Hd,top:Q+(Ho-Tt)*pn,up:Wo>=ei,g:0,popped:!1};if(Io.push(Vd),Ho===jt)fr=Vd});let en=120,Zt=new Float32Array(en*3),on=new Float32Array(en);for(let ei=0;ei<en;ei++)Zt[ei*3]=(Math.random()-0.5)*(ft-20*B),Zt[ei*3+1]=(Math.random()-0.5)*(Qe-60*B),on[ei]=Math.random();let ln=gt(new $t);ln.setAttribute("position",new it(Zt,3)),ln.setAttribute("seed",new it(on,1)),ui=new Ms(ln,gn(new Ht({transparent:!0,depthWrite:!1,blending:Ot,uniforms:{uT:{value:0},uH:{value:xt},uZ0:{value:lt+2*B},uOp:{value:0},uS:{value:2.6*B*ve},uC:{value:an(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),ui.frustumCulled=!1,ui.visible=!1,ui.renderOrder=17,yn.add(ui),r("hiv").textContent="$"+jt.toFixed(2),r("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${e.dateOf(O.t)}.`}vt=Math.min(330,me*0.86);let Go=vt*120/660;Tc=Et.map((Fe,Ut)=>{let Tt=vn(nn,new We(gt(new Kt(vt,Go)),gn(new Nt({map:Fe,transparent:!0,opacity:0,depthWrite:!1}))));return Tt.renderOrder=30+Ut,Tt.visible=!1,{m:Tt,i:Ut}}),$e=116*B,Ve=$e*0.6,Ce=Math.min(140*B,me*0.33),pr=f.map(([Fe,Ut,Tt],jt)=>{let pn=vn(nn,new Wn);pn.visible=!1,pn.rotation.order="YXZ";let qn=new We(gt(new Kt($e/0.875,Ve/0.8)),gn(new Nt({map:ct.cardFrame,color:an(1.2),transparent:!0,opacity:0,blending:Ot,depthWrite:!1})));qn.position.z=-0.6*B,pn.add(qn);let Yn=new We(gt(new Kt($e,Ve)),gn(new Nt({map:Y[jt],alphaMap:ct.roundA,transparent:!0})));return Yn.userData.url=Tt,pn.add(Yn),{grp:pn,card:Yn,glow:qn,i:jt,n:Fe,u:Tt}}),Ls=vn(nn,new We(gt(new ta(Ce*1.2,0.8*B,8,200)),gn(new Nt({color:an(1.3),transparent:!0,opacity:0,blending:Ot,depthWrite:!1})))),Ls.rotation.x=Math.PI/2,da=vn(nn,new We(gt(new Kt(Ce*3.4,Ce*3.4)),gn(new Nt({map:pt,color:an(0.3),transparent:!0,opacity:0,blending:Ot,depthWrite:!1})))),da.rotation.x=-Math.PI/2,Rs=[];for(let Fe=0;Fe<8;Fe++){let Ut=Fe%3!==1,Tt=(16+Fe*7%20)*B,jt=9*B,pn=vn(nn,new Wn);pn.add(new We(gt(new $n(jt,Tt,jt)),Ut?To.up:To.dn),new We(gt(new $n(1.5*B,Tt+14*B,1.5*B)),Ut?To.up:To.dn)),Rs.push({grp:pn,i:Fe,col:Ut?ss.green:ss.pink,sp:0.7+Fe%3*0.15,yo:(Fe*37%60-30)*B,hist:[]})}let ps=8*Ns,zs=gt(new $t);yi={p:new it(new Float32Array(ps*3),3),c:new it(new Float32Array(ps*3),3),s:new it(new Float32Array(ps),1),a:new it(new Float32Array(ps),1)},Object.values(yi).forEach((Fe)=>Fe.setUsage(Zr)),Rs.forEach((Fe)=>{for(let Ut=0;Ut<Ns;Ut++){let Tt=(Fe.i*Ns+Ut)*3;yi.c.array[Tt]=Fe.col[0]*1.3,yi.c.array[Tt+1]=Fe.col[1]*1.3,yi.c.array[Tt+2]=Fe.col[2]*1.3}}),zs.setAttribute("position",yi.p),zs.setAttribute("color",yi.c),zs.setAttribute("size",yi.s),zs.setAttribute("alpha",yi.a),Cs=vn(fe,new Ms(zs,gn(new Ht({transparent:!0,depthWrite:!1,blending:Ot,uniforms:{uD:{value:ve}},vertexShader:ld,fragmentShader:cd})))),Cs.frustumCulled=!1,Cs.renderOrder=45,Po=[0,1,2].map(()=>{let Fe=vn(nn,new We(gt(new ta(1,0.012,8,96)),gn(new Nt({color:an(2),transparent:!0,opacity:0,blending:Ot,depthWrite:!1}))));return Fe.visible=!1,Fe}),Is=vn(nn,new We(gt(new Kt(1,1)),gn(new Nt({map:pt,color:new je(1,0.96,1).multiplyScalar(1.2),transparent:!0,opacity:0,blending:Ot,depthWrite:!1})))),Is.position.z=60*B,Is.renderOrder=60;let Aa=Math.min(me,xe)*1.9;mr=vn(nn,new We(gt(new Kt(Aa,Aa)),si)),mr.position.z=-140*B,mr.renderOrder=-2;let di=gt(new $t);di.setAttribute("position",new it(new Float32Array(72),3)),di.attributes.position.setUsage(Zr),Ps=new no(di,gn(new Qr({color:an(1.6),transparent:!0,opacity:0,blending:Ot,depthWrite:!1}))),Ps.frustumCulled=!1,Ps.renderOrder=11,yn.add(Ps),ud=[0,1,2].map(()=>{let Fe=new We(gt(new ro(we*0.47,we*0.5,72)),gn(new Nt({color:an(1.3),transparent:!0,opacity:0,blending:Ot,depthWrite:!1})));return Fe.position.z=lt+1.5*B,Fe.renderOrder=14,Fe.visible=!1,yn.add(Fe),Fe}),Fi=vn(nn,new ql(gt(new bs(1,1,0.16,32)),Ze.coin,dd)),Fi.instanceMatrix.setUsage(Zr),Fi.visible=!1,Fi.frustumCulled=!1,Cd()}let Fm=0,Do=0,_r=0,Ac=0;function ga(x=0.55,M=3.1,R=null){if(l||!Po.length)return;let N=Po[Fm++%Po.length];if(N.visible=!0,N.position.set(0,-Do,30*B),R)N.material.color.copy(R);else N.material.color.copy(an(2));gsap.fromTo(N.scale,{x:we*x,y:we*x,z:we*x},{x:we*M,y:we*M,z:we*M,duration:1.15,ease:"power2.out",overwrite:!0}),gsap.fromTo(N.material,{opacity:0.85},{opacity:0,duration:1.15,ease:"power2.out",overwrite:!0,onComplete:()=>N.visible=!1})}function Ec(){let x=Sc.uW.value;x.set(performance.now()/1000,x.x,x.y,x.z)}function md(x=3){if(l||!Is)return;Is.position.y=-Do,gsap.fromTo(Is.scale,{x:1,y:1},{x:we*x,y:we*x,duration:0.6,ease:"power2.out",overwrite:!0}),gsap.fromTo(Is.material,{opacity:0.7},{opacity:0,duration:0.75,ease:"power2.out",overwrite:!0})}let Rc=()=>{if(!l)gsap.fromTo(Ze.sweep.uniforms.uS,{value:-0.25},{value:1.25,duration:0.9,ease:"power2.inOut",overwrite:!0})},zt=new D,os=new D,_a=new D;function Om(x){_r=Math.max(_r,0.9),ga(),Ec(),Rc(),rs(x,150,{speed:420,life:[0.55,1.3],size:[2.2,5.8],pal:["gold","cyan","violet","white"],drag:2.5,grav:90})}function Bm(x){if(l)return;let M=mt?80:200,R=Math.max(me,xe);for(let N=0;N<M;N++){let he=Math.random()*2-1,ue=Math.random()*Math.PI*2,Ye=Math.sqrt(1-he*he),ft=R*(0.55+Math.random()*0.35),Ue=Ye*Math.cos(ue),tt=he,at=Ye*Math.sin(ue)*0.5;dr(x.x+Ue*ft,x.y+tt*ft,x.z+at*ft,-Ue*ft/0.62,-tt*ft/0.62,-at*ft/0.62,0.62,(2+Math.random()*2.6)*B,ss[["cyan","violet","white","gold"][N%4]],0,0,1.6,1)}}function zm(x){md(3.2),ga(0.4,3.6),_r=1.6,gsap.delayedCall(0.14,()=>ga(0.3,2.7,Yt(2.2))),Ec(),Rc(),rs(x,320,{speed:560,life:[0.8,1.8],size:[2.2,6.5],pal:["gold","cyan","violet","white","pink"],drag:1.9,grav:110,hdr:1.6})}function km(){[[0,["gold","white"]],[0.45,["cyan","violet"]],[0.9,["pink","gold"]],[1.35,["violet","cyan","white"]]].forEach(([x,M])=>gsap.delayedCall(x,()=>{_a.set((Math.random()-0.5)*me*0.6,nn.position.y+xe*(0.1+Math.random()*0.22),(Math.random()-0.5)*200),rs(_a,150,{speed:430,life:[1.1,2.1],size:[2.2,5.5],pal:M,drag:1.5,grav:170,hdr:1.6})}))}function gd(x,M){for(let R=0;R<x;R++){if(Math.random()<0.5)zt.set((Math.random()<0.5?-1:1)*we/2,(Math.random()-0.5)*Qe,(Math.random()-0.5)*re);else zt.set((Math.random()-0.5)*we,(Math.random()<0.5?-1:1)*Qe/2,(Math.random()-0.5)*re);yn.localToWorld(zt),os.copy(zt).sub(_a.set(0,nn.position.y-Do,0)).normalize();let N=90+Math.random()*140;dr(zt.x,zt.y,zt.z,os.x*N,os.y*N+30,os.z*N,0.5+Math.random()*0.5,(1.8+Math.random()*2.6)*B,ss[M[Math.random()*M.length|0]],2.5,60,1.5)}}setInterval(()=>{let x=X;if(++G>L[X].b.length)X=(X+1)%L.length,G=6,K=null;if(X!==x)oa();ie=performance.now(),z=0;let M=L[X].b,R=M[G-1][3]>=(M[G-2]||M[G-1])[3];if(!l)gsap.fromTo(Ze.price.color,R?{r:0.55,g:1,b:0.8}:{r:1,g:0.55,b:0.65},{r:1,g:1,b:1,duration:0.9,overwrite:!0})},l?4000:700);let No="“Why did gold go up today?”",Cc=0,xa=0,va=0;function Gm(x){if(l){if(Kn!==No)Kn=No,rn=!1,kn();return}if(x<xa){if(rn&&Math.floor(x*10)!==Ts)Ts=Math.floor(x*10),kn(x);return}if(va===0){if(Kn=No.slice(0,++Cc),rn=!1,kn(x),xa=x+0.06,Cc>=No.length)va=1,xa=x+1.3}else if(va===1)rn=!0,kn(x),va=2,xa=x+2.2;else rn=!1,Cc=0,va=0,Kn="",kn(x),xa=x+0.3}let _d={f:0.62};if(!l)gsap.fromTo(_d,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function xd(x){if(l)return;ge.msg=x,gsap.killTweensOf(ge),gsap.timeline().to(ge,{e:1,duration:0.6,ease:"back.out(1.7)",onUpdate:()=>ge.dirty=!0}).to(ge,{e:0,duration:0.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>ge.dirty=!0})}if(!l)setInterval(()=>{if(!document.hidden)xd("Gold "+xi)},8000);let jn=(()=>{let x=r("bearc"),M=x.getContext("2d"),R=Math.min(2,devicePixelRatio||1);if(x.width=96*R,x.height=136*R,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let N=BD.atlas.map((Ct,bt)=>{if(bt>1&&bt!==5)return{ok:!1};let fn={img:new Image,ok:!1};return fn.img.onload=()=>fn.ok=!0,fn.img.src=S+Ct,fn}),he=(Ct)=>{let bt=0;while(BD.f[Ct+bt])bt++;return bt},ue={idle:he("idle"),happy:he("happy"),hello:he("hello"),rw:he("rw")},Ye=l||!ue.rw?"hello":"rw",ft=0,Ue=0,tt="idle",at=null,Lt=null,kt=0,dn="";if(Ye==="rw")gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:0.9,onComplete:()=>{Ye="hello",ft=0}});function Wt(Ct){Ue+=Ct;let bt=Ye==="idle"?10:12;while(Ue>1/bt)if(Ue-=1/bt,++ft>=ue[Ye]){if(ft=0,Ye!=="rw")Ye=tt}let fn=Ye+ft;if(fn===dn)return;let Tn=BD.f[fn]||BD.f.idle0,Pn=N[Tn[0]];if(!Pn||!Pn.ok)return;dn=fn,M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,x.width,x.height);let Ln=x.height*0.92/160/(Tn[0]===5?BD.rwq||1:1);M.translate(x.width/2,x.height-2*R),M.drawImage(Pn.img,Tn[1],Tn[2],Tn[3],Tn[4],-Tn[5]*Ln,-Tn[6]*Ln,Tn[3]*Ln,Tn[4]*Ln)}function Vn(Ct){if(Ct===at)return;at=Ct;let bt=r("bub");if(Lt)Lt.kill();if(!Ct){gsap.to(bt,{opacity:0,scale:0.7,duration:0.3});return}bt.textContent="",gsap.fromTo(bt,{opacity:0,scale:0.7,y:6},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(1.8)"});let fn={n:0};Lt=gsap.to(fn,{n:Ct.length,duration:l?0:Math.min(0.9,Ct.length*0.03),ease:"none",onUpdate:()=>bt.textContent=Ct.slice(0,Math.round(fn.n))})}function Fs(Ct,bt){if(performance.now()<kt)return;if(Ct!==tt){if(tt=Ct,Ye==="idle")Ye=Ct,ft=0}Vn(bt)}function Gt(Ct){if(Ye!=="rw")Ye="happy",ft=0;if(Ct)Vn(Ct),kt=performance.now()+1800}function In(){if(!l)gsap.fromTo(x,{y:0},{y:-12,duration:0.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return x.addEventListener("pointerdown",()=>{Gt("Hehe! Tap Join free"),In()}),{frame:Wt,set:Fs,poke:Gt,hop:In}})(),Ic=r("fx"),Oi=Ic.getContext("2d"),xr=[],Pc=[0,0],vd=-9,ya=0,yd=()=>{let x=Math.min(2,devicePixelRatio||1);Ic.width=innerWidth*x,Ic.height=innerHeight*x,Oi.setTransform(x,0,0,x,0,0)};yd(),addEventListener("resize",yd);function Hm(){if(!xr.length)return;Oi.clearRect(0,0,innerWidth,innerHeight);let x=performance.now();for(let M=xr.length-1;M>=0;M--){let R=xr[M],N=(x-R.t)/500;if(N>=1){xr.splice(M,1);continue}let he=1-(1-N)**3,ue=he*30,Ye=10*(1-N);Oi.strokeStyle=`rgba(190,230,255,${(1-N)*0.8})`,Oi.lineWidth=1.6,Oi.beginPath(),Oi.moveTo(R.x+Math.cos(R.a)*ue,R.y+Math.sin(R.a)*ue),Oi.lineTo(R.x+Math.cos(R.a)*(ue+Ye),R.y+Math.sin(R.a)*(ue+Ye)),Oi.stroke()}if(!xr.length)Oi.clearRect(0,0,innerWidth,innerHeight)}let Lc=new hc,Ma=new de,Md={s:1},vr=!1,Sa=0,Bi=0,Dc=0,Nc=0,Sd=0,bd=0,wd=0,zi={x:0,y:0,t:-9,s:0};if(!l)addEventListener("pointerdown",(x)=>{for(let N=0;N<8;N++)xr.push({x:x.clientX,y:x.clientY,a:N/8*Math.PI*2,t:performance.now()});Pc=[x.clientX/me,1-(x.clientY-ya)/xe],vd=performance.now()/1000;let M=new D(x.clientX/me*2-1,-((x.clientY-ya)/xe)*2+1,0.5).unproject(Mt).sub(Mt.position).normalize(),R=-Mt.position.z/M.z;rs(M.multiplyScalar(R).add(Mt.position),26,{speed:240,life:[0.35,0.8],size:[1.8,4],pal:["cyan","violet","white"],grav:60})},{passive:!0});d.addEventListener("pointerdown",(x)=>{vr=!0,Dc=Sd=x.clientX,bd=x.clientY,wd=Nc=performance.now(),Bi=0}),addEventListener("pointermove",(x)=>{if(zi.x=x.clientX,zi.y=x.clientY-ya,zi.t=performance.now()/1000,!vr)return;let M=performance.now(),R=x.clientX-Dc;Sa=s(Sa+R*0.45,-160,160),Bi=R*0.45/Math.max(0.008,(M-Nc)/1000),Dc=x.clientX,Nc=M},{passive:!0}),addEventListener("pointercancel",()=>{vr=!1}),addEventListener("pointerup",(x)=>{if(!vr)return;if(vr=!1,Bi=s(Bi,-500,500),Math.hypot(x.clientX-Sd,x.clientY-bd)<8&&performance.now()-wd<450){Ma.set(x.clientX/me*2-1,-((x.clientY-ya)/xe)*2+1),Lc.setFromCamera(Ma,Mt);let M=pr.filter((he)=>he.grp.visible).map((he)=>he.card),R=M.length?Lc.intersectObjects(M,!1)[0]:null;if(R){window.open(R.object.userData.url,"_blank","noopener");return}let N=Co?Lc.intersectObject(Co,!1)[0]:null;if(N&&!l)gsap.fromTo(Md,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),xd("Join Ice Update · free"),ga(0.5,2.2),Rc(),rs(N.point,40,{speed:300,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80})}});let ba=new Rn,Uc=!1;function Wm(){if(l||!Fi)return;Uc=!0,Fi.visible=!0;let x=Te-nn.position.y;fd.forEach((M)=>{M.p.set((Math.random()-0.5)*me*0.95,xe*0.55+Math.random()*xe*0.45,-380+Math.random()*520),M.v.set((Math.random()-0.5)*70,-Math.random()*180,(Math.random()-0.5)*50),M.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),M.w.set((Math.random()-0.5)*9,(Math.random()-0.5)*5,(Math.random()-0.5)*9),M.age=-Math.random()*1.1,M.life=4.2+Math.random()*1.2,M.fy=x})}function Vm(x){if(!Uc)return;let M=9*B,R=0;if(fd.forEach((N,he)=>{let ue=0;if(N.age<N.life){if(R++,N.age+=x,N.age>0){N.v.y-=1350*x,N.p.addScaledVector(N.v,x),N.r.x+=N.w.x*x,N.r.y+=N.w.y*x,N.r.z+=N.w.z*x;let Ye=N.fy+M*0.16;if(N.p.y<Ye){if(N.p.y=Ye,Math.abs(N.v.y)>60)N.v.y=-N.v.y*0.3,N.w.multiplyScalar(0.55);else N.v.y=0;N.v.x*=0.8,N.v.z*=0.8,N.r.x=n(N.r.x,Math.round(N.r.x/Math.PI)*Math.PI,0.2),N.r.z=n(N.r.z,Math.round(N.r.z/Math.PI)*Math.PI,0.2),N.w.x*=0.8,N.w.z*=0.8}ue=M*s((N.life-N.age)/0.6,0,1)}}ba.position.copy(N.p),ba.rotation.set(N.r.x,N.r.y,N.r.z),ba.scale.setScalar(Math.max(ue,0.0001)),ba.updateMatrix(),Fi.setMatrixAt(he,ba.matrix)}),Fi.instanceMatrix.needsUpdate=!0,!R)Uc=!1,Fi.visible=!1}let Xm=["h-a","h-b","h-n","h-h","h-d","h-c"].map((x)=>{let M=r(x).querySelector("h1,h2"),R=[];if(window.SplitText&&!l)try{R=new SplitText(M,{type:"words,chars"}).chars}catch(N){}return{id:x,chars:R,on:!1}}),qm=(x)=>x.chars.length&&gsap.fromTo(x.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.02,ease:"power3.out",overwrite:!0}),Td=["gold.","lessons.","answers.","brokers."],Fc=0;if(!l)setInterval(()=>{let x=r("rot");if((Z["h-a"]??1)<0.5)return;Fc=(Fc+1)%Td.length,gsap.to(x.children,{yPercent:-60,opacity:0,duration:0.3,stagger:0.015,ease:"power2.in",onComplete:()=>{x.innerHTML=Td[Fc].split("").map((M)=>`<span>${M}</span>`).join(""),gsap.from(x.children,{yPercent:60,opacity:0,duration:0.55,stagger:0.03,ease:"power3.out"})}})},3000);let Ad="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function Ed(x,M,R=0.6){if(l){x.textContent=M;return}let N=performance.now();cancelAnimationFrame(x._sr);let he=()=>{let ue=Math.min(1,(performance.now()-N)/(R*1000)),Ye=Math.floor(ue*M.length),ft=M.slice(0,Ye);for(let Ue=Ye;Ue<M.length;Ue++)ft+=M[Ue]===" "?" ":Ad[Math.random()*Ad.length|0];if(x.textContent=ft,ue<1)x._sr=requestAnimationFrame(he)};he()}let Ym=["c1","c2","c3"].map((x)=>{let M=r(x).querySelector("b");return{id:x,b:M,text:M.textContent,on:!1}}),Rd=[...document.querySelectorAll(".mag,.cta a,.endcta a")];if(Rd.forEach((x)=>x.classList.add("mag")),!l)addEventListener("pointermove",(x)=>Rd.forEach((M)=>{let R=M.getBoundingClientRect(),N=x.clientX-(R.left+R.width/2),he=x.clientY-(R.top+R.height/2),ue=Math.hypot(N,he)<100;if(ue||M._mag)M._mag=ue,gsap.to(M,{x:ue?N*0.25:0,y:ue?he*0.25:0,duration:0.6,ease:"power3.out"})}),{passive:!0});let Zm=r("lines"),Oc="http://www.w3.org/2000/svg",wa=()=>{let x=document.createElementNS(Oc,"g"),M=document.createElementNS(Oc,"line"),R=document.createElementNS(Oc,"circle");return R.setAttribute("r",3.5),x.append(M,R),Zm.appendChild(x),{g:x,l:M,c:R,o:-1}},yr=[wa(),wa(),wa(),wa(),wa()];function Mr(x,M,R,N){if(N=Math.round(N*200)/200,N!==x.o)x.o=N,x.g.style.opacity=N;if(N<0.01)return;x.l.setAttribute("x1",M[0].toFixed(1)),x.l.setAttribute("y1",M[1].toFixed(1)),x.l.setAttribute("x2",R[0].toFixed(1)),x.l.setAttribute("y2",R[1].toFixed(1)),x.c.setAttribute("cx",R[0].toFixed(1)),x.c.setAttribute("cy",R[1].toFixed(1))}let Jm=(x,M,R)=>[s(M,x.left+8,x.right-8),s(R,x.top+6,x.bottom-6)],Sr={};function Cd(){["c1","c2","c3","bk","hi"].forEach((x)=>{let M=ae(x);Sr[x]={l:M.offsetLeft,t:M.offsetTop,w:M.offsetWidth}})}let ls=new D;function Bc(x,M=0,R=0,N=0){return ls.set(M,R,N),x.localToWorld(ls),ls.project(Mt),[(ls.x+1)*0.5*me,(1-ls.y)*0.5*xe]}function $m(x,M,R){let N=1e9,he=-1e9,ue=1e9,Ye=-1e9;return[[-M/2,-R/2],[M/2,-R/2],[M/2,R/2],[-M/2,R/2]].forEach(([ft,Ue])=>{let tt=Bc(x,ft,Ue);N=Math.min(N,tt[0]),he=Math.max(he,tt[0]),ue=Math.min(ue,tt[1]),Ye=Math.max(Ye,tt[1])}),{left:N,right:he,top:ue,bottom:Ye}}addEventListener("deviceorientation",(x)=>{if(x.gamma==null||l)return;o.tx=s(x.gamma/50,-0.4,0.4),o.ty=s((x.beta-50)/60,-0.4,0.4)},{passive:!0});let Id=r("band").querySelector("p");if(Id)Id.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([x,M,R])=>`<div class="stat"><b data-n="${x}" data-pre="${M}">${M}${x}</b><span>${R}</span></div>`).join("")}</div>`);if(!l&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach((R)=>{let N=+R.dataset.n,he=R.dataset.pre,ue={v:N===0?100:0};R.textContent=he+ue.v,ScrollTrigger.create({trigger:R,start:"top 90%",once:!0,onEnter:()=>gsap.to(ue,{v:N,duration:1.8,ease:"power2.out",onUpdate:()=>R.textContent=he+Math.round(ue.v)})})}),document.querySelectorAll(".band h2").forEach((R)=>{let N=[R];try{N=new SplitText(R,{type:"words"}).words}catch(he){}gsap.from(N,{yPercent:60,opacity:0,stagger:0.06,duration:0.9,ease:"power3.out",scrollTrigger:{trigger:R,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach((R)=>{let N=[];try{N=new SplitText(R,{type:"words"}).words}catch(he){}if(N.length)gsap.fromTo(N,{opacity:0.2},{opacity:1,stagger:0.05,ease:"none",scrollTrigger:{trigger:R,start:"top 90%",end:"bottom 55%",scrub:!0}})});let x=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(x,{opacity:0,y:40}),ScrollTrigger.batch(x,{start:"top 92%",onEnter:(R)=>gsap.to(R,{opacity:1,y:0,stagger:0.08,duration:0.9,ease:"power3.out"})});let M=null;addEventListener("pointermove",(R)=>{let N=R.target.closest?R.target.closest(".item,.step,.stat"):null;if(N){let he=N.getBoundingClientRect(),ue=(R.clientX-he.left)/he.width,Ye=(R.clientY-he.top)/he.height;N.style.setProperty("--mx",ue*100+"%"),N.style.setProperty("--my",Ye*100+"%"),gsap.to(N,{rotateY:(ue-0.5)*6,rotateX:-(Ye-0.5)*6,duration:0.5,ease:"power2.out",transformPerspective:800})}if(M&&M!==N)gsap.to(M,{rotateY:0,rotateX:0,duration:0.7}),M.style.setProperty("--my","-60%");M=N},{passive:!0})}let Pd=(x)=>`<div class="tr">${x.concat(x).map(([M,R,N])=>`<a href="${N}" target="_blank" rel="noopener sponsored" aria-label="${M}"><img src="${E(R)}" alt="${M}" loading="lazy"></a>`).join("")}</div>`;r("mq1").innerHTML=Pd(f),r("mq2").innerHTML=Pd([...f].reverse());let Ld=r("mq1").firstChild,Km=r("mq2").firstChild,Uo=0,Us=null,Fo=0;addEventListener("resize",()=>{Fo=0,Us=null});function Qm(x){if(!Fo)Fo=Ld.scrollWidth/2;let M=Fo;if(!M)return;let R=0.45*x*60;if(Us===null)Us=-M;if(Uo-=R,Uo<-M)Uo+=M;if(Us+=R,Us>0)Us-=M;Ld.style.transform=`translate3d(${Uo.toFixed(1)}px,0,0)`,Km.style.transform=`translate3d(${Us.toFixed(1)}px,0,0)`}pe.innerHTML=b.map(([x],M)=>`<button type="button" aria-label="${x}" data-i="${M}"><span>${x}</span></button>`).join(""),pe.addEventListener("click",(x)=>{let M=x.target.closest("button");if(!M)return;let R=Pe.offsetTop+(b[+M.dataset.i][1]+0.004)*(Pe.offsetHeight-innerHeight);if(g)g.scrollTo(R,{duration:2});else scrollTo({top:R,behavior:l?"auto":"smooth"})});let Dd=0,Nd=null;pd();function Ud(){let x=[];fe.traverse((M)=>{if(!M.visible)x.push(M),M.visible=!0});try{h.compile(fe,Mt),h.compile(Ft,st)}catch(M){}x.forEach((M)=>M.visible=!1),[rr,ar,lr,y,Ge,St,Bt,It,...Et,pt,Xe,ct.roundA,ct.snowMask,ct.cardFrame,ct.phoneFrame,ct.holoFrame,ct.bar].forEach((M)=>{try{h.initTexture(M)}catch(R){}})}Ud();let Fd=me,zc=xe,Od=0;addEventListener("resize",()=>{me=se.clientWidth||innerWidth,xe=se.clientHeight||innerHeight,h.setSize(me,xe,!1),nt.setSize(me,xe),Mt.aspect=me/xe,Mt.updateProjectionMatrix(),rt.uV.value.set(me*ve,xe*ve),clearTimeout(Od),Od=setTimeout(()=>{if(Math.abs(me-Fd)>2||Math.abs(xe-zc)/zc>0.15)Fd=me,zc=xe,pd(),Ud();else Cd()},250)});function kc(x){if(ve=x,h.setPixelRatio(x),nt.setPixelRatio(x),nt.setSize(me,xe),rt.uV.value.set(me*x,xe*x),Ao.uniforms.uD.value=x,Ao.uniforms.uRes.value.set(me*x,xe*x),Cs)Cs.material.uniforms.uD.value=x;if(Ui)Ui.material.uniforms.uS.value=1.6*x;if(Ds)Ds.material.uniforms.uS.value=70*x;if(ui)ui.material.uniforms.uS.value=2.6*B*x}function jm(){if(mt=!0,T.enabled=!1,Ni)Ni.visible=!1;kc(1)}let Gc=0,Hc=0,Oo=0,eg=0;function tg(x){if(/[?&]full\b/.test(location.search))return;if(Gc+=x,++Hc<50)return;let M=Gc/Hc;if(Gc=0,Hc=0,M>0.022222222222222223){if(Oo=0,ve>1.01)kc(Math.max(1,ve-0.25));else if(!mt&&++eg>=2)jm()}else if(M<0.017543859649122806){if(++Oo>=4&&ve<Math.min(Je,1.75)-0.01)Oo=0,kc(Math.min(Je,1.75,ve+0.125))}else Oo=0}let Wc=-1,Vc=-1,Xc=!1,Bd=0,qc=-1,ng=0,Ta=0,zd=!1,Bo=0,Yc=!1,zo=-1,kd=0;e.loop((x)=>{let M=Math.min(0.05,x-(Bd||x));if(Bd=x,Wc<0)Wc=x;let R=Pe.getBoundingClientRect(),N=xe,he=R.bottom>0;ya=Math.min(0,R.bottom-xe),Hm(),jn.frame(M);let ue=R.bottom>innerHeight*0.5;if(ue!==Nd)Nd=ue,pe.style.opacity=ue?1:0,pe.style.pointerEvents=ue?"auto":"none";if(R.bottom<innerHeight)Qm(M);if(!he){jn.set("idle","");return}if(zd)tg(M);zd=!0;let Ye=e.prog(Pe);if(Ta+=(Ye-Ta)*(1-Math.exp(-M*8)),Math.abs(Ye-Ta)<0.00001)Ta=Ye;let ft=Ta,Ue=I(ft),tt=i(ft,A,w),at=t(i(tt,0,0.14))*(1-t(i(tt,0.86,1)));if(z<1){if(z=s((performance.now()-ie)/380,0,1),ng++%3===0||z>=1)qe(z)}if(cr&&(++yc%2===0||z>=1))bo();if(ge.dirty||ge.e>0.55)De(x);Gm(x),ua.scale.x=Math.max(0.001,_d.f);let Lt=x-Wc,kt=l?1:t(s(Lt/1.5,0,1));h.toneMappingExposure=l?0.95:0.12+0.83*t(s(Lt/0.5,0,1));let dn=l?1:u(i(Lt,0.62,1.3),1.5),Wt=l?1:i(Lt,0.75,1.15);Ze.glow.opacity=l?0:Math.sin(Math.PI*i(Lt,0.75,1.5))*0.35;let Vn=t(i(Ue,0.04,0.085)),Fs=t(i(Ue,0.105,0.14)),Gt=Ue<0.14?180*Vn+180*Fs:0,In=t(i(Ue,0.155,0.19))*(1-t(i(Ue,0.27,0.3))),Ct=t(i(Ue,0.3,0.36))*(1-t(i(Ue,0.55,0.61))),bt=t(i(Ue,0.62,0.67))*(1-t(i(Ue,0.86,0.9))),fn=t(i(Ue,0.9,0.95)),Tn=l?0:Math.sin(x*0.9)*4,Pn=-18+(l?0:Math.sin(x*0.45)*6)+Gt+(l?0:(1-t(i(Lt,0.62,1.6)))*120);Pn=n(Pn,0,Math.max(Ct,bt,fn,In)),Pn+=o.x*20*(1-bt);let Ln=n(6,54,Ct)-o.y*8;Ln=n(Ln,4,Math.max(bt,In));let ki=n(0,-30,Ct),Gn=n(1,0.9,Ct)*n(1,0.6,bt)*n(1,0.82,In)*n(1,0.86,fn)*Math.max(0.001,dn)*Md.s,Dn=Tn+Ct*10-bt*N*0.05+In*N*0.1-fn*N*0.08+(1-kt)*20;if(at>0){let Q=t(i(tt,0.25,0.82));Ln=n(Ln,56-o.y*6,at),Pn=n(Pn,o.x*10,at),ki=n(ki,Q*35,at),Gn=n(Gn,1.06,at),Dn=n(Dn,N*0.14+Tn*0.5,at)}if(!vr)Bi+=(-24*Sa-2*Math.sqrt(24)*Bi)*M,Sa+=Bi*M;Do=Dn,yn.position.set(0,-Dn,0),yn.rotation.set(-Ln*c,(Pn+Sa)*c,-ki*c),yn.scale.setScalar(Gn),Ze.scan.uniforms.uY.value=1.3-x*0.22%1.3,Ze.scan.uniforms.uO.value=Wt;let Xn=x*0.18,cs=l?0:Math.sin(x*1.2)*0.5+0.5;J.position.set(Math.cos(Xn)*420,160+Math.sin(Xn*0.7)*100,260+Math.sin(Xn)*180),te.position.set(-Math.cos(Xn*0.8)*420,-60+Math.cos(Xn*0.5)*100,240-Math.sin(Xn*0.8)*180);let hs=Ue>0.35&&Ue<0.57?1:0;fa.material.opacity=(0.5+0.15*cs+Math.max(hs,bt,at)*0.2)*kt,fa.position.y=-Dn,fa.scale.setScalar(Gn);let br=nn.position.y-Dn-Qe/2*Gn-Te;gr.material.opacity=0.65*s(1-br/260,0.15,1)*kt,gr.scale.set(Gn*(1+br/400),1,1),ma.material.opacity=(0.8-Ct*0.3-at*0.25)*Wt,Lo.material.uniforms.uO.value=kt*(1-at*0.5),Ls.material.opacity=bt*(0.55+0.25*cs),Ls.position.y=-(Ce*0.42+Ve*0.7),Ls.scale.setScalar(n(0.4,1,bt)),da.material.opacity=bt*0.6,da.position.y=Ls.position.y-0.5,da.scale.setScalar(n(0.4,1,bt));let Mi=0;for(let Q=0;Q<b.length;Q++)if(ft+0.001>=b[Q][1])Mi=Q;if(Mi!==qc){if(qc>=0&&!l)jn.hop(),Yc=!0;[...pe.children].forEach((Q,Oe)=>{Q.classList.toggle("on",Oe===Mi),Q.classList.toggle("show",Oe===Mi)}),clearTimeout(Dd),Dd=setTimeout(()=>pe.querySelectorAll(".show").forEach((Q)=>Q.classList.remove("show")),1600),qc=Mi}let us=s(1-t(i(Ue,0.02,0.07))+t(i(Ue,0.92,0.97)),0,1)*kt;Rs.forEach((Q)=>{if(Q.grp.visible=us>0.01,!Q.grp.visible)return;let Oe=Q.i/Rs.length*Math.PI*2+(l?0:x*0.32*Q.sp)+ft*6,ot=we*0.98*n(0.45,1,us),en=Math.sin(Oe)*ot,Zt=Math.cos(Oe)*ot*0.8,on=Q.yo+Math.cos(Oe)*ot*0.22+Math.sin(x*1.2+Q.i)*7*B;Q.grp.position.set(en,-on,Zt),Q.grp.rotation.set(0,(l?20:x*50+Q.i*40)*c,-Math.sin(x+Q.i)*12*c),Q.grp.scale.setScalar(us)}),Tc.forEach((Q)=>{let Oe=l?In>0.5?1:0:u(i(Ue,0.18+Q.i*0.02,0.215+Q.i*0.02)),ot=t(i(Ue,0.265+Q.i*0.006,0.295+Q.i*0.006)),en=s(Oe*2,0,1)*(1-ot);if(Q.a=Oe,Q.m.visible=en>0.001,!Q.m.visible)return;Q.m.material.opacity=en;let Zt=n(-Qe*0.3,-N*0.3+Q.i*66*B,Oe)-ot*N*0.25,on=n(-40,40+(2-Q.i)*14,Oe)+ot*80;Q.m.position.set((Q.i-1)*ot*100,-Zt,on),Q.m.rotation.x=-((1-Oe)*-40+ot*12)*c,Q.m.scale.setScalar(n(0.35,1,Oe))});let Os=0,ds=t(i(Ue,0.62,0.65))*(1-t(i(Ue,0.88,0.91)));yn.updateMatrixWorld();let wr=Math.abs(yn.matrixWorld.elements[10])/Math.max(0.001,Gn),Bs=Wt*(1-ds)*(1-at)*s((wr-0.12)/0.25,0,1);as.forEach((Q)=>{let Oe=Ue<0.48?u(i(Ue,0.35+(Q.i+1)*0.014,0.41+(Q.i+1)*0.014)):1-t(i(Ue,0.53,0.57));if(Q.i===2)Os=Oe;if(Q.grp.position.z=lt+(0.8+Q.i*0.25)*B+Math.max(0,Oe)*(Q.i+1)*62*B,Q.mesh.material.opacity=Bs,Q.shadow)Q.shadow.material.opacity=s(Oe,0,1)*0.5*Bs,Q.shadow.scale.setScalar(1+Math.max(0,Oe)*0.3)}),Ze.bar.opacity=Bs;let fs=i(Ue,0.57,0.61);pa.material.opacity=fs>0&&fs<1?(1-fs)*0.5:0,pa.scale.setScalar((1+fs*0.35)*Gn),pa.position.y=-Dn,Ze.scrA.color.setScalar(Wt),Ze.price.opacity=Wt*(1-ds),Ze.island.opacity=Wt,Ze.scrB.opacity=ds*Wt;let ko=i(Ue,0.66,0.73),Go=t(i(Ue,0.85,0.89));if(Ze.mini.opacity=ds*s(1-t(i(Ue,0.66,0.7))+Go,0,1),As)As.material.opacity=at*0.7,Es.material.opacity=at*0.3,Es.visible=at>0.01,Es.position.z=lt+8*B+x*0.3%1*xt,ui.visible=at>0.01&&!mt,ui.material.uniforms.uOp.value=at,ui.material.uniforms.uT.value=x,Io.forEach((Q)=>{let Oe=l?at>0.5?1:0:u(i(tt,0.12+Q.i*0.018,0.24+Q.i*0.018),1.1)*(1-t(i(tt,0.84,0.95)));if(Q.g=Oe,Q.grp.visible=Oe>0.003,Q.grp.visible)Q.grp.scale.z=Math.max(0.001,Oe)});let ps=a(tt,0.42,0.84,0.04);Be("hi",ps);let zs=t(i(Ue,0.73,0.85))*315,Aa=Ue>0.655&&Ue<0.895,di=-1,Fe=-1e9;pr.forEach((Q)=>{if(Q.grp.visible=Aa,!Aa)return;let Oe=(Q.i*45-zs)*Math.PI/180,ot=(l?1:u(i(ko,Q.i*0.06,Q.i*0.06+0.5)))*(1-Go),en=Math.sin(Oe)*Ce,Zt=Math.cos(Oe)*Ce,on=Math.cos(Oe)*Ce*0.42+10*B+(l?0:Math.sin(x*1.2+Q.i)*2.5*B),ln=Math.max(0,Math.cos(Oe))**4;if(Q.grp.position.set(en*ot,-(on*ot-(1-ot)*N*0.02)+ln*6*B,Zt*ot),Q.grp.rotation.set(-(1-ot)*50*c,-Math.sin(Oe)*22*ot*c,0),Q.grp.scale.setScalar(n(0.25,1+ln*0.16,ot)),Q.card.material.opacity=n(0.2,0.6+0.4*ln,s(ot,0,1)),Q.pulse=(Q.pulse||0)*Math.exp(-M*3),Q.glow.material.opacity=ln*s(ot,0,1)*0.55+Q.pulse*0.7,Zt*ot>Fe)Fe=Zt*ot,di=Q.i});let Ut=a(Ue,0.72,0.86,0.02);if(Be("bk",Ut),Ut>0&&di!==Vc){if(Vc>=0)zo=di;if(Vc=di,Ed(r("bkn"),pr[di].n,0.5),!l)gsap.fromTo("#bkn",{y:8,opacity:0.4},{y:0,opacity:1,duration:0.5,ease:"power3.out",overwrite:!0})}if(Ue>0.935&&!Xc)Xc=!0,Wm(),jn.poke(),jn.hop(),ga(0.5,3.6),Ec(),md(2.4),km();else if(Ue<0.9)Xc=!1;if(Vm(M),Mt.position.set(0,at*90+bt*30,hn()*n(1,1.05,fn)*n(1,0.97,at)),Mt.lookAt(0,-at*20+bt*8,0),Mt.updateMatrixWorld(),fe.updateMatrixWorld(),Ni&&Ni.visible)Ni.matrix.multiplyMatrices(hd,un.matrixWorld),Ni.updateMatrixWorld(!0);if(Ao.uniforms.uRes.value.set(me*ve,xe*ve),_a.set(0,nn.position.y-Dn,0),!l){if(Bo===0)Bo=1,Bm(zt.set(0,nn.position.y,0));if(Bo===1&&Lt>0.62)Bo=2,zm(zt.set(0,nn.position.y,0))}if(Yc)Yc=!1,Om(_a.set(0,nn.position.y-Dn,0));Tc.forEach((Q)=>{if((Q.a||0)>0.55&&!Q.popped&&Q.m.visible)Q.popped=!0,Q.m.getWorldPosition(zt),rs(zt,26,{speed:220,life:[0.4,0.9],size:[2,4.5],pal:["cyan","violet","white"],grav:40});else if((Q.a||0)<0.1)Q.popped=!1});let Tt=Math.abs(Gt-kd)/Math.max(M,0.001);if(kd=Gt,!l&&!mt&&kt>0.9){if(Tt>70)gd(Math.min(5,Math.round(Tt/110+Math.random())),["cyan","violet","gold"]);if(Math.abs(Bi)>140)gd(Math.min(4,Math.round(Math.abs(Bi)/160+Math.random())),["cyan","white"])}if(!l&&kt>0.5){Ac+=M*(mt?6:16);while(Ac>=1){Ac-=1;let Q=(Math.random()-0.5)*we*2.4,Oe=(Math.random()-0.5)*we*1.4-20*B;dr(Q,Te+2,Oe,(Math.random()-0.5)*18,38+Math.random()*62,(Math.random()-0.5)*18,1.8+Math.random()*1.4,(1.3+Math.random()*1.9)*B,ss[["cyan","violet","gold","cyan"][Math.random()*4|0]],0.25,-14,1.3)}}let jt=s(Os,0,1)*Bs;if(Ps.material.opacity=jt*0.85,jt>0.01){let Q=Ps.geometry.attributes.position.array,Oe=0;if(as.forEach((ot)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([en,Zt])=>{let on=en*ot.w/2,ln=ot.grp.position.y+Zt*ot.h/2;Q[Oe++]=on,Q[Oe++]=ln,Q[Oe++]=lt+0.5*B,Q[Oe++]=on,Q[Oe++]=ln,Q[Oe++]=ot.grp.position.z})}),Ps.geometry.attributes.position.needsUpdate=!0,!mt&&jt>0.4){os.set(0,0,1).transformDirection(yn.matrixWorld);for(let ot=0;ot<2;ot++){let en=as[1+(Math.random()*2|0)],Zt=Math.random()<0.5?-1:1,on=Math.random()<0.5?-1:1;zt.set(Zt*en.w/2,en.grp.position.y+on*en.h/2,lt+0.5*B),yn.localToWorld(zt);let ln=110+Math.random()*80;dr(zt.x,zt.y,zt.z,os.x*ln,os.y*ln,os.z*ln,0.55+Math.random()*0.4,(1.6+Math.random()*1.8)*B,ss.cyan,0,0,1.6)}}}if(ud.forEach((Q,Oe)=>{let ot=(x*0.45+Oe/3)%1;Q.visible=at>0.01,Q.scale.setScalar(0.12+ot*0.95),Q.material.opacity=(1-ot)*at*0.55}),Io.forEach((Q)=>{if(Q.g>0.85&&!Q.popped&&Q.grp.visible)Q.popped=!0,zt.set(0,0,Q.top),Q.grp.localToWorld(zt),rs(zt,10,{speed:150,life:[0.35,0.7],size:[1.8,3.6],pal:[Q.up?"cyan":"pink","white"],grav:30,drag:2.6});else if(Q.g<0.1)Q.popped=!1}),zo>=0){let Q=pr[zo];Q.card.getWorldPosition(zt),rs(zt,34,{speed:260,life:[0.4,0.9],size:[2,4.5],pal:["gold","cyan","white"],grav:50}),Q.pulse=1,zo=-1}if(bt>0.5&&!mt&&!l)for(let Q=0;Q<2;Q++){let Oe=Math.random()*Math.PI*2;zt.set(Math.cos(Oe)*Ce*1.2,Ls.position.y,Math.sin(Oe)*Ce*1.2),nn.localToWorld(zt),dr(zt.x,zt.y,zt.z,0,50+Math.random()*60,0,1.2+Math.random()*0.6,(1.8+Math.random()*2)*B,ss[Math.random()<0.7?"cyan":"violet"],0.4,-10,1.4)}if(Cs){let Q=us>0.01&&!l&&!mt,Oe=yi;Rs.forEach((ot)=>{if(Q){if(ot.grp.getWorldPosition(zt),ot.hist.unshift([zt.x,zt.y,zt.z]),ot.hist.length>Ns)ot.hist.pop()}else if(ot.hist.length)ot.hist.pop();for(let en=0;en<Ns;en++){let Zt=ot.i*Ns+en,on=ot.hist[en];if(on){Oe.p.array[Zt*3]=on[0],Oe.p.array[Zt*3+1]=on[1],Oe.p.array[Zt*3+2]=on[2];let ln=1-en/Ns;Oe.s.array[Zt]=(1.5+5*ln)*B,Oe.a.array[Zt]=ln*ln*0.55*Math.max(us,0.25)}else Oe.a.array[Zt]=0,Oe.s.array[Zt]=0}}),Oe.p.needsUpdate=!0,Oe.s.needsUpdate=!0,Oe.a.needsUpdate=!0,Cs.visible=Rs.some((ot)=>ot.hist.length)}Nm(M),mr.material.uniforms.uT.value=x,_r=Math.max(0,_r-M*1.4),mr.material.uniforms.uO.value=kt*(0.65+0.35*Math.max(bt,fn,at,In))*(1-Ct*0.5)+_r*kt,mr.position.y=-Dn,Sc.uT.value=x;let pn=x-zi.t<0.5;zi.s=n(zi.s,pn?1:0,1-Math.exp(-M*6)),Ma.set(zi.x/me*2-1,-(zi.y/xe)*2+1),ls.set(Ma.x,Ma.y,0.5).unproject(Mt).sub(Mt.position).normalize();let qn=-Mt.position.z/ls.z;Ui.material.uniforms.uF.value.copy(Mt.position).addScaledVector(ls,qn),Ui.material.uniforms.uFS.value=zi.s,Ui.material.uniforms.uT.value=x,Ui.material.uniforms.uO.value=kt,Ds.material.uniforms.uT.value=x,Ds.material.uniforms.uO.value=kt,ee("h-a",1-t(i(Ue,0.02,0.06)),-30),ee("h-b",a(Ue,0.05,0.15)),ee("h-n",a(Ue,0.19,0.3)),ee("c1",a(Ue,0.4,0.54)),ee("c2",a(Ue,0.42,0.54)),ee("c3",a(Ue,0.44,0.55)),ee("h-h",a(tt,0.06,0.92),-16),ee("h-d",a(Ue,0.64,0.88),-16),ee("h-c",t(i(Ue,0.93,0.97)));let Yn=Ue>0.95;if(ae("h-c")._cta!==Yn)ae("h-c")._cta=Yn,r("h-c").querySelector(".endcta").style.pointerEvents=Yn?"auto":"none";if(Xm.forEach((Q)=>{let Oe=Z[Q.id]??0;if(Oe>0.05&&!Q.on)Q.on=!0,qm(Q);else if(Oe<0.01)Q.on=!1}),Ym.forEach((Q)=>{let Oe=Z[Q.id]??0;if(Oe>0.05&&!Q.on)Q.on=!0,Ed(Q.b,Q.text,0.7);else if(Oe<0.01)Q.on=!1}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([Q,Oe,ot],en)=>{let Zt=Z[Q]??0;if(Zt<0.01)return Mr(yr[en],0,0,0);let on=Sr[Q],ln=[ot?on.l+on.w-34:on.l+34,on.t+(1-Zt)*16];Mr(yr[en],ln,Jm($m(as[Oe].mesh,as[Oe].w,as[Oe].h),ln[0],ln[1]),Zt)}),Ut>0.01&&di>=0){let Q=Bc(pr[di].card,0,-Ve/2);Mr(yr[3],[me/2,Sr.bk.t-6],[Q[0],Q[1]+4],Ut)}else Mr(yr[3],0,0,0);if(ps>0.01&&fr&&fr.grp.visible)Mr(yr[4],[Sr.hi.l+Sr.hi.w-12,Sr.hi.t-4],Bc(fr.grp,0,0,fr.top),ps);else Mr(yr[4],0,0,0);if(R.bottom<innerHeight*0.6)jn.set("idle","");else if(at>0.3)jn.set("happy","Real gold candles, in 3D!");else if(Ue<0.04)jn.set("idle",l||Lt>3.3?"Hi, I'm Ice! Scroll down":"");else if(In>0.3)jn.set("happy","Lessons come to your phone");else if(Ct>0.3)jn.set("idle","Real prices, real lessons");else if(bt>0.3)jn.set("happy","Practise on demo first!");else if(Ue>0.92)jn.set("hello","Join free!");else jn.set("idle","");Be("hint",Ue<0.02&&Lt>1.6?1:0);let Si=(ft*100).toFixed(1)+"%";if(ae("prog")._w!==Si)ae("prog")._w=Si,ae("prog").style.width=Si;rt.uT.value=x,rt.uA.value=Math.max(Os*hs,bt,In*0.6,at),rt.uK.value.set(Pc[0],Pc[1],x-vd),H.uniforms.uT.value=x,nt.render(M)})})();})();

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
(()=>{var Vd="188";var Xd=0,Hc=1,qd=2;var ma=1,Yd=2,vr=3,yr=0,Sn=1,Bn=2,Gi=0,ga=1,Zt=2,Wc=3,Vc=4,Zd=5;var Sr=100,Jd=101,$d=102,Kd=103,Qd=104,jd=200,ef=201,tf=202,nf=203,sf=204,rf=205,af=206,of=207,lf=208,cf=209,hf=210,uf=211,df=212,ff=213,pf=214,mf=0,gf=1,_f=2,Xc=3,xf=4,vf=5,yf=6,Sf=7,Mf=0,bf=1,wf=2,bi=0,_a=1,xa=2,va=3,ya=4,Sa=5,Ma=6,Rs=7;var Cs=301,os=302,ba=303,wa=304,Tf=1000,Ko=1001,Af=1002,qn=1003,Qo=1004;var qc=1005;var zn=1006,Ef=1007;var Mr=1008;var hi=1009,Rf=1010,Cf=1011,Ta=1012,Yc=1013,ls=1014,wi=1015,mn=1016,Zc=1017,Jc=1018,Is=1020,If=35902,Pf=35899,Lf=1021,Df=1022,Hi=1023,Ps=1026,Wi=1027,Nf=1028,$c=1029,Ls=1030,Kc=1031;var Qc=1033,jo=33776,el=33777,tl=33778,nl=33779,jc=35840,eh=35841,th=35842,nh=35843,ih=36196,sh=37492,rh=37496,ah=37488,oh=37489,il=37490,lh=37491,ch=37808,hh=37809,uh=37810,dh=37811,fh=37812,ph=37813,mh=37814,gh=37815,_h=37816,xh=37817,vh=37818,yh=37819,Sh=37820,Mh=37821,bh=36492,wh=36494,Th=36495,Ah=36283,Eh=36284,sl=36285,Rh=36286;var Ch=0,Uf=1,Ds="",Aa="srgb",Ih="srgb-linear",Ph="linear",Ut="srgb";var Ff=512,Of=513,Bf=514,Lh=515,zf=516,kf=517,Dh=518,Nh=519;var Uh=35048;var Fh="300 es",Oh=2000;function um(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var dm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")dm.Float16Array=Float16Array;function fm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ua(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Gf(){let e=ua("canvas");return e.style.display="block",e}var nd={},_r=null;function Bh(...e){let t="THREE."+e.shift();if(_r)_r("log",t,...e);else console.log(t,...e)}function Hf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function st(...e){e=Hf(e);let t="THREE."+e.shift();if(_r)_r("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function it(...e){e=Hf(e);let t="THREE."+e.shift();if(_r)_r("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function jn(...e){let t=e.join(" ");if(t in nd)return;nd[t]=!0,st(...e)}function Wf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Vf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Vi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xo=Math.PI/180,qo=180/Math.PI;function br(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[e&255]+vn[e>>8&255]+vn[e>>16&255]+vn[e>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function Mt(e,t,n){return Math.max(t,Math.min(n,e))}function pm(e,t){return(e%t+t)%t}function cc(e,t,n){return(1-n)*e+n*t}function rl(e){return Math.pow(2,Math.floor(Math.log2(e)))}function zh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=zh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function gm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=zh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class ce{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],g=s[r+2],_=s[r+3];if(u!==_||o!==d||l!==h||c!==g){let S=o*d+l*h+c*g+u*_;if(S<0)d=-d,h=-h,g=-g,_=-_,S=-S;let f=1-a;if(S<0.9995){let m=Math.acos(S),E=Math.sin(m);f=Math.sin(f*m)/E,a=Math.sin(a*m)/E,o=o*f+d*a,l=l*f+h*a,c=c*f+g*a,u=u*f+_*a}else{o=o*f+d*a,l=l*f+h*a,c=c*f+g*a,u=u*f+_*a;let m=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=m,l*=m,c*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],d=s[r+1],h=s[r+2],g=s[r+3];return e[t]=a*g+c*u+o*h-l*d,e[t+1]=o*g+c*d+l*u-a*h,e[t+2]=l*g+c*h+a*d-o*u,e[t+3]=c*g-a*u-o*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),d=o(n/2),h=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"YXZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"ZXY":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"ZYX":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"YZX":this._x=d*c*u+l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u-d*h*g;break;case"XZY":this._x=d*c*u-l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u+d*h*g;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],d=n+a+u;if(d>0){let h=0.5/Math.sqrt(d+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var hc=new D,id=new Xi;class ct{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],g=n[8],_=i[0],S=i[3],f=i[6],m=i[1],E=i[4],A=i[7],w=i[2],C=i[5],R=i[8];return s[0]=r*_+a*m+o*w,s[3]=r*S+a*E+o*C,s[6]=r*f+a*A+o*R,s[1]=l*_+c*m+u*w,s[4]=l*S+c*E+u*C,s[7]=l*f+c*A+u*R,s[2]=d*_+h*m+g*w,s[5]=d*S+h*E+g*C,s[8]=d*f+h*A+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,d=a*o-c*s,h=l*s-r*o,g=t*u+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*l-c*n)*_,e[2]=(a*n-i*r)*_,e[3]=d*_,e[4]=(c*t-i*o)*_,e[5]=(i*s-a*t)*_,e[6]=h*_,e[7]=(n*o-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(e,t)),this}rotate(e){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var uc=new ct,sd=new ct().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),rd=new ct().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function _m(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:sd,fromXYZ:rd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:sd,fromXYZ:rd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var wt=_m();function zi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function gr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var nr;class kh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(nr===void 0)nr=ua("canvas");nr.width=e.width,nr.height=e.height;let i=nr.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=zi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(zi(t[n]/255)*255);else t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var xm=0;class Ea{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(dc(i[r].image));else s.push(dc(i[r]))}else s=dc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function dc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return kh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return st("Texture: Unable to serialize Texture."),{}}var vm=0,fc=new D;class un extends Vi{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=un.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=br(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=300;un.DEFAULT_ANISOTROPY=1;class Vt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],u=o[8],d=o[1],h=o[5],g=o[9],_=o[2],S=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(u-_)<0.01&&Math.abs(g-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(u+_)<0.1&&Math.abs(g+S)<0.1&&Math.abs(l+h+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,A=(h+1)/2,w=(f+1)/2,C=(c+d)/4,R=(u+_)/4,p=(g+S)/4;if(E>A&&E>w)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=C/n,s=R/n;else if(A>w)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=C/i,s=p/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=R/s,i=p/s;return this.set(n,i,s,t),this}let m=Math.sqrt((S-g)*(S-g)+(u-_)*(u-_)+(d-c)*(d-c));if(Math.abs(m)<0.001)m=1;return this.x=(S-g)/m,this.y=(u-_)/m,this.z=(d-c)/m,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gh extends Vi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new un({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ea(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends Gh{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class al extends un{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hh extends un{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Rt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,u,d,h,g,_,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,d,h,g,_,S)}set(e,t,n,i,s,r,a,o,l,c,u,d,h,g,_,S){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=u,f[14]=d,f[3]=h,f[7]=g,f[11]=_,f[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ir.setFromMatrixColumn(e,0).length(),s=1/ir.setFromMatrixColumn(e,1).length(),r=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*c,h=r*u,g=a*c,_=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=h+g*l,t[5]=d-_*l,t[9]=-a*o,t[2]=_-d*l,t[6]=g+h*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,h=o*u,g=l*c,_=l*u;t[0]=d+_*a,t[4]=g*a-h,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=h*a-g,t[6]=_+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,h=o*u,g=l*c,_=l*u;t[0]=d-_*a,t[4]=-r*u,t[8]=g+h*a,t[1]=h+g*a,t[5]=r*c,t[9]=_-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,h=r*u,g=a*c,_=a*u;t[0]=o*c,t[4]=g*l-h,t[8]=d*l+_,t[1]=o*u,t[5]=_*l+d,t[9]=h*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,h=r*l,g=a*o,_=a*l;t[0]=o*c,t[4]=_-d*u,t[8]=g*u+h,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*o,h=r*l,g=a*o,_=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=d*u+_,t[5]=r*c,t[9]=h*u-g,t[2]=g*u-h,t[6]=a*c,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ym,e,Sm)}lookAt(e,t,n){let i=this.elements;if(Vn.subVectors(e,t),Vn.lengthSq()===0)Vn.z=1;if(Vn.normalize(),is.crossVectors(n,Vn),is.lengthSq()===0){if(Math.abs(n.z)===1)Vn.x+=0.0001;else Vn.z+=0.0001;Vn.normalize(),is.crossVectors(n,Vn)}return is.normalize(),co.crossVectors(Vn,is),i[0]=is.x,i[4]=co.x,i[8]=Vn.x,i[1]=is.y,i[5]=co.y,i[9]=Vn.y,i[2]=is.z,i[6]=co.z,i[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],g=n[2],_=n[6],S=n[10],f=n[14],m=n[3],E=n[7],A=n[11],w=n[15],C=i[0],R=i[4],p=i[8],M=i[12],L=i[1],B=i[5],F=i[9],X=i[13],z=i[2],O=i[6],K=i[10],ne=i[14],V=i[3],se=i[7],Z=i[11],j=i[15];return s[0]=r*C+a*L+o*z+l*V,s[4]=r*R+a*B+o*O+l*se,s[8]=r*p+a*F+o*K+l*Z,s[12]=r*M+a*X+o*ne+l*j,s[1]=c*C+u*L+d*z+h*V,s[5]=c*R+u*B+d*O+h*se,s[9]=c*p+u*F+d*K+h*Z,s[13]=c*M+u*X+d*ne+h*j,s[2]=g*C+_*L+S*z+f*V,s[6]=g*R+_*B+S*O+f*se,s[10]=g*p+_*F+S*K+f*Z,s[14]=g*M+_*X+S*ne+f*j,s[3]=m*C+E*L+A*z+w*V,s[7]=m*R+E*B+A*O+w*se,s[11]=m*p+E*F+A*K+w*Z,s[15]=m*M+E*X+A*ne+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],d=e[10],h=e[14],g=e[3],_=e[7],S=e[11],f=e[15],m=o*h-l*d,E=a*h-l*u,A=a*d-o*u,w=r*h-l*c,C=r*d-o*c,R=r*u-a*c;return t*(_*m-S*E+f*A)-n*(g*m-S*w+f*C)+i*(g*E-_*w+f*R)-s*(g*A-_*C+S*R)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],d=e[10],h=e[11],g=e[12],_=e[13],S=e[14],f=e[15],m=t*a-n*r,E=t*o-i*r,A=t*l-s*r,w=n*o-i*a,C=n*l-s*a,R=i*l-s*o,p=c*_-u*g,M=c*S-d*g,L=c*f-h*g,B=u*S-d*_,F=u*f-h*_,X=d*f-h*S,z=m*X-E*F+A*B+w*L-C*M+R*p;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/z;return e[0]=(a*X-o*F+l*B)*O,e[1]=(i*F-n*X-s*B)*O,e[2]=(_*R-S*C+f*w)*O,e[3]=(d*C-u*R-h*w)*O,e[4]=(o*L-r*X-l*M)*O,e[5]=(t*X-i*L+s*M)*O,e[6]=(S*A-g*R-f*E)*O,e[7]=(c*R-d*A+h*E)*O,e[8]=(r*F-a*L+l*p)*O,e[9]=(n*L-t*F-s*p)*O,e[10]=(g*C-_*A+f*m)*O,e[11]=(u*A-c*C-h*m)*O,e[12]=(a*M-r*B-o*p)*O,e[13]=(t*B-n*M+i*p)*O,e[14]=(_*E-g*w-S*m)*O,e[15]=(c*w-u*E+d*m)*O,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,d=s*l,h=s*c,g=s*u,_=r*c,S=r*u,f=a*u,m=o*l,E=o*c,A=o*u,{x:w,y:C,z:R}=n;return i[0]=(1-(_+f))*w,i[1]=(h+A)*w,i[2]=(g-E)*w,i[3]=0,i[4]=(h-A)*C,i[5]=(1-(d+f))*C,i[6]=(S+m)*C,i[7]=0,i[8]=(g+E)*R,i[9]=(S-m)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ir.set(i[0],i[1],i[2]).length(),a=ir.set(i[4],i[5],i[6]).length(),o=ir.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ai.copy(this);let l=1/r,c=1/a,u=1/o;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=c,ai.elements[5]*=c,ai.elements[6]*=c,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),g,_;if(o)g=s/(r-s),_=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),g,_;if(o)g=1/(r-s),_=r/(r-s);else if(a===2000)g=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ir=new D,ai=new Rt,ym=new D(0,0,0),Sm=new D(1,1,1),is=new D,co=new D,Vn=new D,ad=new Rt,od=new Xi;class ki{constructor(e=0,t=0,n=0,i=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],d=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Mt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Mt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-Mt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class Ra{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Mm=0,ld=new D,sr=new Xi,Ni=new Rt,ho=new D,ta=new D,bm=new D,wm=new Xi,cd=new D(1,0,0),hd=new D(0,1,0),ud=new D(0,0,1),dd={type:"added"},Tm={type:"removed"},rr={type:"childadded",child:null},pc={type:"childremoved",child:null},mc=!0,gc=!0;class _n extends Vi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();let e=new D,t=new ki,n=new Xi,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ct}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=gc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(ud,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ho.copy(e);else ho.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ni.lookAt(ta,ho,this.up);else Ni.lookAt(ho,ta,this.up);if(this.quaternion.setFromRotationMatrix(Ni),i)Ni.extractRotation(i.matrixWorld),sr.setFromRotationMatrix(Ni),this.quaternion.premultiply(sr.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return it("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),rr.child=e,this.dispatchEvent(rr),rr.child=null;else it("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),pc.child=e,this.dispatchEvent(pc),pc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld);return e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),d=r(e.skeletons),h=r(e.animations),g=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc=e}}_n.DEFAULT_UP=new D(0,1,0);class Ln extends _n{constructor(){super();this.isGroup=!0,this.type="Group"}}var Am={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let S=t.getJointPose(_,n),f=this._getHandJoint(l,_);if(S!==null)f.matrix.fromArray(S.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=S.radius;f.visible=S!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=0.02,g=0.005;if(l.inputState.pinching&&d>h+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=h-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Am)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function _c(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=wt.workingColorSpace){if(e=pm(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=_c(r,s,e+0.3333333333333333),this.g=_c(r,s,e),this.b=_c(r,s,e-0.3333333333333333)}return wt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)st("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Xf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else st("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return wt.workingToColorSpace(yn.copy(this),e),Math.round(Mt(yn.r*255,0,255))*65536+Math.round(Mt(yn.g*255,0,255))*256+Math.round(Mt(yn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(yn.copy(this),t);let{r:n,g:i,b:s}=yn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e="srgb"){wt.workingToColorSpace(yn.copy(this),e);let{r:t,g:n,b:i}=yn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(oi),e.getHSL(Ss),oi.s===0)oi.h=Ss.h;if(Ss.s===0)Ss.h=oi.h;let n=cc(oi.h,Ss.h,t),i=cc(oi.s,Ss.s,t),s=cc(oi.l,Ss.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var yn=new Qe;Qe.NAMES=Xf;class wr extends _n{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var li=new D,Ui=new D,xc=new D,Fi=new D,ar=new D,or=new D,fd=new D,vc=new D,yc=new D,Sc=new D,Mc=new Vt,bc=new Vt,wc=new Vt;class yi{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),li.subVectors(e,t),i.cross(li);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){li.subVectors(i,t),Ui.subVectors(n,t),xc.subVectors(e,t);let r=li.dot(li),a=li.dot(Ui),o=li.dot(xc),l=Ui.dot(Ui),c=Ui.dot(xc),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*o-a*c)*d,g=(r*c-a*o)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Fi)===null)return!1;return Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Fi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Fi.x),o.addScaledVector(r,Fi.y),o.addScaledVector(a,Fi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Mc.setScalar(0),bc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Mc,s.x),r.addScaledVector(bc,s.y),r.addScaledVector(wc,s.z),r}static isFrontFacing(e,t,n,i){return li.subVectors(n,t),Ui.subVectors(e,t),li.cross(Ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),li.cross(Ui).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return yi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;ar.subVectors(i,n),or.subVectors(s,n),vc.subVectors(e,n);let o=ar.dot(vc),l=or.dot(vc);if(o<=0&&l<=0)return t.copy(n);yc.subVectors(e,i);let c=ar.dot(yc),u=or.dot(yc);if(c>=0&&u<=c)return t.copy(i);let d=o*u-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(ar,r);Sc.subVectors(e,s);let h=ar.dot(Sc),g=or.dot(Sc);if(g>=0&&h<=g)return t.copy(s);let _=h*l-o*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(or,a);let S=c*g-h*u;if(S<=0&&u-c>=0&&h-g>=0)return fd.subVectors(s,i),a=(u-c)/(u-c+(h-g)),t.copy(i).addScaledVector(fd,a);let f=1/(S+_+d);return r=_*f,a=d*f,t.copy(n).addScaledVector(ar,r).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,ci);else ci.fromBufferAttribute(s,r);ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();uo.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();uo.copy(n.boundingBox)}uo.applyMatrix4(e.matrixWorld),this.union(uo)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(na),fo.subVectors(this.max,na),lr.subVectors(e.a,na),cr.subVectors(e.b,na),hr.subVectors(e.c,na),!Tc(Em,lr,cr,hr,fo))return!1;ss.subVectors(cr,lr),rs.subVectors(hr,cr),Ms.subVectors(lr,hr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ms.z,Ms.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ms.z,0,-Ms.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ms.y,Ms.x,0];if(!Tc(t,lr,cr,hr,fo))return!1;return po.crossVectors(ss,rs),t=[po.x,po.y,po.z],Tc(t,lr,cr,hr,fo)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(ci).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Oi=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,uo=new qi,lr=new D,cr=new D,hr=new D,ss=new D,rs=new D,Ms=new D,na=new D,fo=new D,po=new D,bs=new D,Em=[1,0,0,0,1,0,0,0,1];function Tc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){bs.fromArray(e,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=n.dot(bs),u=i.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var on=new D,mo=new ce,Rm=0;class Mi extends Vi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?zh(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gm(e,this.array)}}class ol extends Mi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ll extends Mi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends Mi{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Cm=new qi,ia=new D,Ac=new D;class Yi{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Cm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(ia,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(Ac)),this.expandByPoint(ia.copy(e.center).sub(Ac));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Im=0,Qn=new Rt,Ec=new _n,ur=new D,Xn=new qi,sa=new qi,_i=new D,go=new D,_o=new D;class jt extends Vi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((um(e))?ll:ol)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new qi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Xn.setFromBufferAttribute(s),this.morphTargetsRelative)go.addVectors(this.boundingBox.min,Xn.min),_o.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o);else this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Yi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(sa.setFromBufferAttribute(a),this.morphTargetsRelative)go.addVectors(Xn.min,sa.min),_o.addVectors(Xn.max,sa.max),Xn.expandByPoint(go),Xn.expandByPoint(_o);else Xn.expandByPoint(sa.min),Xn.expandByPoint(sa.max)}Xn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)_i.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_i));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(_i.fromBufferAttribute(a,l),o)ur.fromBufferAttribute(e,l),_i.add(ur);i=Math.max(i,n.distanceToSquared(_i))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new D,o[M]=new D;let c=new D,u=new D,d=new D,h=new ce,g=new ce,_=new ce,S=new D,f=new D;function m(M,L,B){l[M]=l[L]=l[B]=1,c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,B),h.fromBufferAttribute(s,M),g.fromBufferAttribute(s,L),_.fromBufferAttribute(s,B),u.sub(c),d.sub(c),g.sub(h),_.sub(h);let F=1/(g.x*_.y-_.x*g.y);if(!isFinite(F))return;S.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(F),f.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(F),a[M].add(S),a[L].add(S),a[B].add(S),o[M].add(f),o[L].add(f),o[B].add(f)}let E=this.groups;if(E.length===0)E=[{start:0,count:e.count}];for(let M=0,L=E.length;M<L;++M){let B=E[M],{start:F,count:X}=B;for(let z=F,O=Math.min(e.count,F+X);z<O;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let A=new D,w=new D,C=new D,R=new D;function p(M){C.fromBufferAttribute(i,M),R.copy(C);let L=a[M];if(A.copy(L),A.sub(C.multiplyScalar(C.dot(L))).normalize(),A.lengthSq()===0){if(Math.abs(R.x)<0.9)A.set(1,0,0);else A.set(0,1,0);A.crossVectors(R,A).normalize()}w.crossVectors(R,L);let F=w.dot(o[M])<0?-1:1;r.setXYZW(M,A.x,A.y,A.z,F)}for(let M=0,L=n.count;M<L;++M)if(l[M])p(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),_=e.getX(d+1),S=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,d=new l.constructor(o.length*c),h=0,g=0;for(let _=0,S=o.length;_<S;_++){if(a.isInterleavedBufferAttribute)h=o[_]*a.data.stride+a.offset;else h=o[_]*c;for(let f=0;f<c;f++)d[g++]=l[h++]}return new Mi(d,c,u)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new jt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=e(d,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Rc=new D,Pm=new D,Lm=new ct;class vi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Rc.subVectors(n,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Rc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lm.getNormalMatrix(e),i=this.coplanarPoint(Rc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Dm=0;class Zi extends Vi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=br(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Qe().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new vi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ce().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Bi=new D,Cc=new D,xo=new D,vo=new D;class Tr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Cc.copy(e).add(t).multiplyScalar(0.5),xo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(Cc);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(xo),a=vo.dot(this.direction),o=-vo.dot(xo),l=vo.lengthSq(),c=Math.abs(1-r*r),u,d,h,g;if(c>0)if(u=r*o-a,d=r*a-o,g=s*c,u>=0)if(d>=-g)if(d<=g){let _=1/c;u*=_,d*=_,h=u*(u+r*d+2*a)+d*(r*u+d+2*o)+l}else d=s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else d=-s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else if(d<=-g)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else if(d<=g)u=0,d=Math.min(Math.max(-s,-o),s),h=d*(d+2*o)+l;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Cc).addScaledVector(xo,d);return h}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u;else a=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-r.x,d=e.y-r.y,h=e.z-r.z,g=t.x-r.x,_=t.y-r.y,S=t.z-r.z,f=n.x-r.x,m=n.y-r.y,E=n.z-r.z,A=Math.abs(o),w=Math.abs(l),C=Math.abs(c),R,p,M,L,B,F,X,z,O,K,ne,V;if(A>=w&&A>=C)if(M=o,F=u,O=g,V=f,o>=0)R=l,p=c,L=d,B=h,X=_,z=S,K=m,ne=E;else R=c,p=l,L=h,B=d,X=S,z=_,K=E,ne=m;else if(w>=C)if(M=l,F=d,O=_,V=m,l>=0)R=c,p=o,L=h,B=u,X=S,z=g,K=E,ne=f;else R=o,p=c,L=u,B=h,X=g,z=S,K=f,ne=E;else if(M=c,F=h,O=S,V=E,c>=0)R=o,p=l,L=u,B=d,X=g,z=_,K=f,ne=m;else R=l,p=o,L=d,B=u,X=_,z=g,K=m,ne=f;if(M===0)return null;let se=R/M,Z=p/M,j=1/M,Ne=L-se*F,Ce=B-Z*F,ie=X-se*O,he=z-Z*O,me=K-se*V,ye=ne-Z*V,Xe=me*he-ye*ie,_e=Ne*ye-Ce*me,yt=ie*Ce-he*Ne;if(i){if(Xe<0||_e<0||yt<0)return null}else if((Xe<0||_e<0||yt<0)&&(Xe>0||_e>0||yt>0))return null;let G=Xe+_e+yt;if(G===0)return null;let Ue=j*(Xe*F+_e*O+yt*V);if(G>0?Ue<0:Ue>0)return null;return this.at(Ue/G,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt extends Zi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var pd=new Rt,ws=new Tr,yo=new Yi,md=new D,So=new D,Mo=new D,bo=new D,gd=new D,_d=new D,xd=new D,wo=new ce,To=new ce,Ao=new ce,Ic=new Vt,Eo=new Vt,vd=new D,Ro=new D;class Ye extends _n{constructor(e=new jt,t=new Pt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Eo.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(Ic.fromBufferAttribute(r[l],t),a)Eo.addScaledVector(Ic,u);else Eo.addScaledVector(Ic.sub(n),u)}n.add(Eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(yo.copy(n.boundingSphere),yo.applyMatrix4(s),ws.copy(e.ray).recast(e.near),yo.containsPoint(ws.origin)===!1){if(ws.intersectSphere(yo,md)===null)return;if(ws.origin.distanceToSquared(md)>(e.far-e.near)**2)return}if(pd.copy(s).invert(),ws.copy(e.ray).applyMatrix4(pd),n.boundingBox!==null){if(ws.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ws)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let S=d[g],f=r[S.materialIndex],m=Math.max(S.start,h.start),E=Math.min(a.count,Math.min(S.start+S.count,h.start+h.count));for(let A=m,w=E;A<w;A+=3){let C=a.getX(A),R=a.getX(A+1),p=a.getX(A+2);if(i=Co(this,f,e,n,l,c,u,C,R,p),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let S=g,f=_;S<f;S+=3){let m=a.getX(S),E=a.getX(S+1),A=a.getX(S+2);if(i=Co(this,r,e,n,l,c,u,m,E,A),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let S=d[g],f=r[S.materialIndex],m=Math.max(S.start,h.start),E=Math.min(o.count,Math.min(S.start+S.count,h.start+h.count));for(let A=m,w=E;A<w;A+=3){let C=A,R=A+1,p=A+2;if(i=Co(this,f,e,n,l,c,u,C,R,p),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let S=g,f=_;S<f;S+=3){let m=S,E=S+1,A=S+2;if(i=Co(this,r,e,n,l,c,u,m,E,A),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function Nm(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Ro.copy(o),Ro.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ro);if(c<n.near||c>n.far)return null;return{distance:c,point:Ro.clone(),object:e}}function Co(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,So),e.getVertexAttribute("position",l,Mo),e.getVertexAttribute("position",c,bo);let u=Nm(e,t,n,i,So,Mo,bo,vd);if(u){let d=new D;if(yi.getBarycoord(vd,So,Mo,bo,d),s)e.getVertexAttribute("uv",o,wo),e.getVertexAttribute("uv",l,To),e.getVertexAttribute("uv",c,Ao),u.uv=new ce().addScaledVector(wo,d.x).addScaledVector(To,d.y).addScaledVector(Ao,d.z);if(r)e.getVertexAttribute("uv1",o,wo),e.getVertexAttribute("uv1",l,To),e.getVertexAttribute("uv1",c,Ao),u.uv1=new ce().addScaledVector(wo,d.x).addScaledVector(To,d.y).addScaledVector(Ao,d.z);if(a){if(e.getVertexAttribute("normal",o,gd),e.getVertexAttribute("normal",l,_d),e.getVertexAttribute("normal",c,xd),u.normal=new D().addScaledVector(gd,d.x).addScaledVector(_d,d.y).addScaledVector(xd,d.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new D,materialIndex:0};yi.getNormal(So,Mo,bo,h.normal),u.face=h,u.barycoord=d}return u}class cl extends un{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,u,d){super(null,r,a,o,l,c,i,s,u,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yo extends Mi{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var dr=new Rt,yd=new Rt,Io=[],Sd=new qi,Um=new Rt,ra=new Ye,aa=new Yi;class hl extends Ye{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Um)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new qi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Sd.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Yi;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),aa.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(aa.copy(this.boundingSphere),aa.applyMatrix4(n),e.ray.intersectsSphere(aa)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,dr),yd.multiplyMatrices(n,dr),ra.matrixWorld=yd,ra.raycast(e,Io);for(let r=0,a=Io.length;r<a;r++){let o=Io[r];o.instanceId=s,o.object=this,t.push(o)}Io.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new cl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ts=new Yi,Fm=new ce(0.5,0.5),Po=new D;class As{constructor(e=new vi,t=new vi,n=new vi,i=new vi,s=new vi,r=new vi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],g=s[8],_=s[9],S=s[10],f=s[11],m=s[12],E=s[13],A=s[14],w=s[15];if(i[0].setComponents(l-r,h-c,f-g,w-m).normalize(),i[1].setComponents(l+r,h+c,f+g,w+m).normalize(),i[2].setComponents(l+a,h+u,f+_,w+E).normalize(),i[3].setComponents(l-a,h-u,f-_,w-E).normalize(),n)i[4].setComponents(o,d,S,A).normalize(),i[5].setComponents(l-o,h-d,f-S,w-A).normalize();else if(i[4].setComponents(l-o,h-d,f-S,w-A).normalize(),t===2000)i[5].setComponents(l+o,h+d,f+S,w+A).normalize();else if(t===2001)i[5].setComponents(o,d,S,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=Fm.distanceTo(e.center);return Ts.radius=0.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Po.x=i.normal.x>0?e.max.x:e.min.x,Po.y=i.normal.y>0?e.max.y:e.min.y,Po.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Md=new Rt;class ul{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Md.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new As;n[i].setFromProjectionMatrix(Md,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new As;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ul().copy(this)}}class Ia extends Zi{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Zo=new D,Jo=new D,bd=new Rt,oa=new Tr,Lo=new Yi,Pc=new D,wd=new D;class Wh extends _n{constructor(e=new jt,t=new Ia){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Zo.fromBufferAttribute(t,i-1),Jo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Jo);e.setAttribute("lineDistance",new gt(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=s,e.ray.intersectsSphere(Lo)===!1)return;bd.copy(i).invert(),oa.copy(e.ray).applyMatrix4(bd);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let _=h,S=g-1;_<S;_+=l){let f=c.getX(_),m=c.getX(_+1),E=Do(this,e,oa,o,f,m,_);if(E)t.push(E)}if(this.isLineLoop){let _=c.getX(g-1),S=c.getX(h),f=Do(this,e,oa,o,_,S,g-1);if(f)t.push(f)}}else{let h=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=h,S=g-1;_<S;_+=l){let f=Do(this,e,oa,o,_,_+1,_);if(f)t.push(f)}if(this.isLineLoop){let _=Do(this,e,oa,o,g-1,h,g-1);if(_)t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Do(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(Zo.fromBufferAttribute(o,s),Jo.fromBufferAttribute(o,r),n.distanceSqToSegment(Zo,Jo,Pc,wd)>i)return;Pc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Pc);if(c<t.near||c>t.far)return;return{distance:c,point:wd.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Td=new D,Ad=new D;class dl extends Wh{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Td.fromBufferAttribute(t,i),Ad.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Td.distanceTo(Ad);e.setAttribute("lineDistance",new gt(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vh extends Zi{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ed=new Rt,Oc=new Tr,No=new Yi,Uo=new D;class Ar extends _n{constructor(e=new jt,t=new Vh){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=s,e.ray.intersectsSphere(No)===!1)return;Ed.copy(i).invert(),Oc.copy(e.ray).applyMatrix4(Ed);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let g=d,_=h;g<_;g++){let S=l.getX(g);Uo.fromBufferAttribute(u,S),Rd(Uo,S,o,i,e,t,this)}}else{let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let g=d,_=h;g<_;g++)Uo.fromBufferAttribute(u,g),Rd(Uo,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rd(e,t,n,i,s,r,a){let o=Oc.distanceSqToPoint(e);if(o<n){let l=new D;Oc.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class fl extends un{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pl extends un{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class cs extends un{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ml extends cs{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gl extends un{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kn extends jt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2));function g(_,S,f,m,E,A,w,C,R,p,M){let L=A/R,B=w/p,F=A/2,X=w/2,z=C/2,O=R+1,K=p+1,ne=0,V=0,se=new D;for(let Z=0;Z<K;Z++){let j=Z*B-X;for(let Ne=0;Ne<O;Ne++){let Ce=Ne*L-F;se[_]=Ce*m,se[S]=j*E,se[f]=z,l.push(se.x,se.y,se.z),se[_]=0,se[S]=0,se[f]=C>0?1:-1,c.push(se.x,se.y,se.z),u.push(Ne/R),u.push(1-Z/p),ne+=1}}for(let Z=0;Z<p;Z++)for(let j=0;j<R;j++){let Ne=d+j+O*Z,Ce=d+j+O*(Z+1),ie=d+(j+1)+O*(Z+1),he=d+(j+1)+O*Z;o.push(Ne,Ce,he),o.push(Ce,ie,he),V+=6}a.addGroup(h,V,M),h+=V,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ji extends jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new D,c=new ce;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,d=3;u<=t;u++,d+=3){let h=n+u/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class hs extends jt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],d=[],h=[],g=0,_=[],S=n/2,f=0;if(m(),r===!1){if(e>0)E(!0);if(t>0)E(!1)}this.setIndex(c),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(h,2));function m(){let A=new D,w=new D,C=0,R=(t-e)/n;for(let p=0;p<=s;p++){let M=[],L=p/s,B=L*(t-e)+e;for(let F=0;F<=i;F++){let X=F/i,z=X*o+a,O=Math.sin(z),K=Math.cos(z);w.x=B*O,w.y=-L*n+S,w.z=B*K,u.push(w.x,w.y,w.z),A.set(O,R,K).normalize(),d.push(A.x,A.y,A.z),h.push(X,1-L),M.push(g++)}_.push(M)}for(let p=0;p<i;p++)for(let M=0;M<s;M++){let L=_[M][p],B=_[M+1][p],F=_[M+1][p+1],X=_[M][p+1];if(e>0||M!==0)c.push(L,B,X),C+=3;if(t>0||M!==s-1)c.push(B,F,X),C+=3}l.addGroup(f,C,0),f+=C}function E(A){let w=g,C=new ce,R=new D,p=0,M=A===!0?e:t,L=A===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,S*L,0),d.push(0,L,0),h.push(0.5,0.5),g++;let B=g;for(let F=0;F<=i;F++){let z=F/i*o+a,O=Math.cos(z),K=Math.sin(z);R.x=M*K,R.y=S*L,R.z=M*O,u.push(R.x,R.y,R.z),d.push(0,L,0),C.x=O*0.5+0.5,C.y=K*0.5*L+0.5,h.push(C.x,C.y),g++}for(let F=0;F<i;F++){let X=w+F,z=B+F;if(A===!0)c.push(z,z+1,X);else c.push(z+1,z,X);p+=3}l.addGroup(f,p,A===!0?1:2),f+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pa extends hs{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Pa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}var Fo=new D,Oo=new D,Lc=new D,Bo=new yi;class _l extends jt{constructor(e=null,t=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Xo*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,l=[0,0,0],c=["a","b","c"],u=[,,,],d=new Map,h=[];for(let g=0;g<o;g+=3){if(r)l[0]=r.getX(g),l[1]=r.getX(g+1),l[2]=r.getX(g+2);else l[0]=g,l[1]=g+1,l[2]=g+2;let{a:_,b:S,c:f}=Bo;if(_.fromBufferAttribute(a,l[0]),S.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),Bo.getNormal(Lc),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[0]===u[1]||u[1]===u[2]||u[2]===u[0])continue;for(let m=0;m<3;m++){let E=(m+1)%3,A=u[m],w=u[E],C=Bo[c[m]],R=Bo[c[E]],p=`${A}_${w}`,M=`${w}_${A}`,L=d.get(M);if(L){if(Lc.dot(L.normal)<=s)h.push(C.x,C.y,C.z),h.push(R.x,R.y,R.z);d.set(M,null)}else if(!d.has(p))d.set(p,{index0:l[m],index1:l[E],normal:Lc.clone()})}}for(let g of d.values())if(g){let{index0:_,index1:S}=g;Fo.fromBufferAttribute(a,_),Oo.fromBufferAttribute(a,S),h.push(Fo.x,Fo.y,Fo.z),h.push(Oo.x,Oo.y,Oo.z)}this.setAttribute("position",new gt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,h=(r-c)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ce:new D);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],r=[],a=new D,o=new Rt;for(let h=0;h<=e;h++){let g=h/e;i[h]=this.getTangentAt(g,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Mt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(o.makeRotationAxis(a,g))}r[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(Mt(s[0].dot(s[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)h=-h;for(let g=1;g<=e;g++)s[g].applyMatrix4(o.makeRotationAxis(i[g],h*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class La extends ei{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ce){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,h=l-this.aY;o=d*c-h*u+this.aX,l=d*u+h*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xh extends La{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function qh(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,g=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,g*=u,s(a,o,h,g)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Cd=new D,Id=new D,Dc=new qh,Nc=new qh,Uc=new qh;class Yh extends ei{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Id.subVectors(i[0],i[1]).add(i[0]),l=Id;let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Cd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Cd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(u),h),_=Math.pow(u.distanceToSquared(d),h),S=Math.pow(d.distanceToSquared(c),h);if(_<0.0001)_=1;if(g<0.0001)g=_;if(S<0.0001)S=_;Dc.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,g,_,S),Nc.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,g,_,S),Uc.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,g,_,S)}else if(this.curveType==="catmullrom")Dc.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),Nc.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Uc.initCatmullRom(l.z,u.z,d.z,c.z,this.tension);return n.set(Dc.calc(o),Nc.calc(o),Uc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pd(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Om(e,t){let n=1-e;return n*n*t}function Bm(e,t){return 2*(1-e)*e*t}function zm(e,t){return e*e*t}function ca(e,t,n,i){return Om(e,t)+Bm(e,n)+zm(e,i)}function km(e,t){let n=1-e;return n*n*n*t}function Gm(e,t){let n=1-e;return 3*n*n*e*t}function Hm(e,t){return 3*(1-e)*e*e*t}function Wm(e,t){return e*e*e*t}function ha(e,t,n,i,s){return km(e,t)+Gm(e,n)+Hm(e,i)+Wm(e,s)}class xl extends ei{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ha(e,i.x,s.x,r.x,a.x),ha(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zh extends ei{constructor(e=new D,t=new D,n=new D,i=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ha(e,i.x,s.x,r.x,a.x),ha(e,i.y,s.y,r.y,a.y),ha(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vl extends ei{constructor(e=new ce,t=new ce){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jh extends ei{constructor(e=new D,t=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yl extends ei{constructor(e=new ce,t=new ce,n=new ce){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ca(e,i.x,s.x,r.x),ca(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $h extends ei{constructor(e=new D,t=new D,n=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ca(e,i.x,s.x,r.x),ca(e,i.y,s.y,r.y),ca(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sl extends ei{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Pd(a,o.x,l.x,c.x,u.x),Pd(a,o.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}}var Bc=Object.freeze({__proto__:null,ArcCurve:Xh,CatmullRomCurve3:Yh,CubicBezierCurve:xl,CubicBezierCurve3:Zh,EllipseCurve:La,LineCurve:vl,LineCurve3:Jh,QuadraticBezierCurve:yl,QuadraticBezierCurve3:$h,SplineCurve:Sl});class Kh extends ei{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Bc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class $o extends Kh{constructor(e){super();if(this.type="Path",this.currentPoint=new ce,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vl(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new yl(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new xl(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new La(e,t,n,i,s,r,a,o);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Er extends $o{constructor(e){super(e);this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new $o().fromJSON(i))}return this}}function Vm(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=qf(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Jm(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let u=o,d=l;for(let h=n;h<s;h+=n){let g=e[h],_=e[h+1];if(g<o)o=g;if(_<l)l=_;if(g>u)u=g;if(_>d)d=_}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return da(r,a,n,o,l,c,0),a}function qf(e,t,n,i,s){let r;if(s===ag(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Ld(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Ld(a/i|0,e[a],e[a+1],r);if(r&&xr(r,r.next))pa(r),r=r.next;return r}function Es(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(xr(n,n.next)||Qt(n.prev,n,n.next)===0)){if(pa(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function da(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)eg(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?qm(e,i,s,r):Xm(e)){t.push(l.i,e.i,c.i),pa(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)da(Es(e),t,n,i,s,r,1);else if(a===1)e=Ym(Es(e),t),da(e,t,n,i,s,r,2);else if(a===2)Zm(e,t,n,i,s,r);break}}}function Xm(e){let t=e.prev,n=e,i=e.next;if(Qt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),g=Math.max(o,l,c),_=i.next;while(_!==t){if(_.x>=u&&_.x<=h&&_.y>=d&&_.y<=g&&la(s,o,r,l,a,c,_.x,_.y)&&Qt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function qm(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,g=Math.min(o,l,c),_=Math.min(u,d,h),S=Math.max(o,l,c),f=Math.max(u,d,h),m=zc(g,_,t,n,i),E=zc(S,f,t,n,i),{prevZ:A,nextZ:w}=e;while(A&&A.z>=m&&w&&w.z<=E){if(A.x>=g&&A.x<=S&&A.y>=_&&A.y<=f&&A!==s&&A!==a&&la(o,u,l,d,c,h,A.x,A.y)&&Qt(A.prev,A,A.next)>=0)return!1;if(A=A.prevZ,w.x>=g&&w.x<=S&&w.y>=_&&w.y<=f&&w!==s&&w!==a&&la(o,u,l,d,c,h,w.x,w.y)&&Qt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(A&&A.z>=m){if(A.x>=g&&A.x<=S&&A.y>=_&&A.y<=f&&A!==s&&A!==a&&la(o,u,l,d,c,h,A.x,A.y)&&Qt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}while(w&&w.z<=E){if(w.x>=g&&w.x<=S&&w.y>=_&&w.y<=f&&w!==s&&w!==a&&la(o,u,l,d,c,h,w.x,w.y)&&Qt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Ym(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!xr(i,s)&&Zf(i,n,n.next,s)&&fa(i,s)&&fa(s,i))t.push(i.i,n.i,s.i),pa(n),pa(n.next),n=e=s;n=n.next}while(n!==e);return Es(n)}function Zm(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&ig(a,o)){let l=Jf(a,o);a=Es(a,a.next),l=Es(l,l.next),da(a,t,n,i,s,r,0),da(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Jm(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=qf(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(ng(c))}s.sort($m);for(let r=0;r<s.length;r++)n=Km(s[r],n);return n}function $m(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Km(e,t){let n=Qm(e,t);if(!n)return t;let i=Jf(n,e);return Es(i,i.next),Es(n,n.next)}function Qm(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(xr(e,n))return n;do{if(xr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Yf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(fa(n,e)&&(d<u||d===u&&(n.x>a.x||n.x===a.x&&jm(a,n))))a=n,u=d}n=n.next}while(n!==o);return a}function jm(e,t){return Qt(e.prev,e,t.prev)<0&&Qt(t.next,e,e.next)<0}function eg(e,t,n,i){let s=e;do{if(s.z===0)s.z=zc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function zc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ng(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Yf(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function la(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Yf(e,t,n,i,s,r,a,o)}function ig(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!sg(e,t)&&(fa(e,t)&&fa(t,e)&&rg(e,t)&&(Qt(e.prev,e,t.prev)||Qt(e,t.prev,t))||xr(e,t)&&Qt(e.prev,e,e.next)>0&&Qt(t.prev,t,t.next)>0)}function Qt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xr(e,t){return e.x===t.x&&e.y===t.y}function Zf(e,t,n,i){let s=ko(Qt(e,t,n)),r=ko(Qt(e,t,i)),a=ko(Qt(n,i,e)),o=ko(Qt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&zo(e,n,t))return!0;if(r===0&&zo(e,i,t))return!0;if(a===0&&zo(n,e,i))return!0;if(o===0&&zo(n,t,i))return!0;return!1}function zo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ko(e){return e>0?1:e<0?-1:0}function sg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Zf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function fa(e,t){return Qt(e.prev,e,e.next)<0?Qt(e,t,e.next)>=0&&Qt(e,e.prev,t)>=0:Qt(e,t,e.prev)<0||Qt(e,e.next,t)<0}function rg(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Jf(e,t){let n=kc(e.i,e.x,e.y),i=kc(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ld(e,t,n,i){let s=kc(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function pa(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function kc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ag(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class $f{static triangulate(e,t,n=2){return Vm(e,t,n)}}class Si{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Si.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Dd(e),Nd(n,e);let r=e.length;t.forEach(Dd);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Nd(n,t[o]);let a=$f.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Dd(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Nd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Rr extends jt{constructor(e=new Er([new ce(0.5,0.5),new ce(-0.5,0.5),new ce(-0.5,-0.5),new ce(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new gt(i,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:0.2,g=t.bevelSize!==void 0?t.bevelSize:h-0.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:og,E,A=!1,w,C,R,p;if(f){E=f.getSpacedPoints(c),A=!0,d=!1;let re=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(c,re),C=new D,R=new D,p=new D}if(!d)S=0,h=0,g=0,_=0;let M=a.extractPoints(l),{shape:L,holes:B}=M;if(!Si.isClockWise(L))L=L.reverse();for(let re=0,fe=B.length;re<fe;re++){let xe=B[re];if(Si.isClockWise(xe))B[re]=xe.reverse()}function X(re){let Te=re[0];for(let Pe=1;Pe<=re.length;Pe++){let qe=Pe%re.length,He=re[qe],ft=He.x-Te.x,ht=He.y-Te.y,at=ft*ft+ht*ht,U=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Te.x),Math.abs(Te.y)),en=0.000000000000000000010000000000000001*U*U;if(at<=en){re.splice(qe,1),Pe--;continue}Te=He}}X(L),B.forEach(X);let z=B.length,O=L;for(let re=0;re<z;re++){let fe=B[re];L=L.concat(fe)}function K(re,fe,xe){if(!fe)it("ExtrudeGeometry: vec does not exist");return re.clone().addScaledVector(fe,xe)}let ne=L.length;function V(re,fe,xe){let Te,Pe,qe,He=re.x-fe.x,ft=re.y-fe.y,ht=xe.x-re.x,at=xe.y-re.y,U=He*He+ft*ft,en=He*at-ft*ht;if(Math.abs(en)>Number.EPSILON){let je=Math.sqrt(U),At=Math.sqrt(ht*ht+at*at),ue=fe.x-ft/je,It=fe.y+He/je,et=xe.x-at/At,tt=xe.y+ht/At,Jt=((et-ue)*at-(tt-It)*ht)/(He*at-ft*ht);Te=ue+He*Jt-re.x,Pe=It+ft*Jt-re.y;let T=Te*Te+Pe*Pe;if(T<=2)return new ce(Te,Pe);else qe=Math.sqrt(T/2)}else{let je=!1;if(He>Number.EPSILON){if(ht>Number.EPSILON)je=!0}else if(He<-Number.EPSILON){if(ht<-Number.EPSILON)je=!0}else if(Math.sign(ft)===Math.sign(at))je=!0;if(je)Te=-ft,Pe=He,qe=Math.sqrt(U);else Te=He,Pe=ft,qe=Math.sqrt(U/2)}return new ce(Te/qe,Pe/qe)}let se=[];for(let re=0,fe=O.length,xe=fe-1,Te=re+1;re<fe;re++,xe++,Te++){if(xe===fe)xe=0;if(Te===fe)Te=0;se[re]=V(O[re],O[xe],O[Te])}let Z=[],j,Ne=se.concat();for(let re=0,fe=z;re<fe;re++){let xe=B[re];j=[];for(let Te=0,Pe=xe.length,qe=Pe-1,He=Te+1;Te<Pe;Te++,qe++,He++){if(qe===Pe)qe=0;if(He===Pe)He=0;j[Te]=V(xe[Te],xe[qe],xe[He])}Z.push(j),Ne=Ne.concat(j)}let Ce;if(S===0)Ce=Si.triangulateShape(O,B);else{let re=[],fe=[];for(let xe=0;xe<S;xe++){let Te=xe/S,Pe=h*Math.cos(Te*Math.PI/2),qe=g*Math.sin(Te*Math.PI/2)+_;for(let He=0,ft=O.length;He<ft;He++){let ht=K(O[He],se[He],qe);if(_e(ht.x,ht.y,-Pe),Te===0)re.push(ht)}for(let He=0,ft=z;He<ft;He++){let ht=B[He];j=Z[He];let at=[];for(let U=0,en=ht.length;U<en;U++){let je=K(ht[U],j[U],qe);if(_e(je.x,je.y,-Pe),Te===0)at.push(je)}if(Te===0)fe.push(at)}}Ce=Si.triangulateShape(re,fe)}let ie=Ce.length,he=g+_;for(let re=0;re<ne;re++){let fe=d?K(L[re],Ne[re],he):L[re];if(!A)_e(fe.x,fe.y,0);else R.copy(w.normals[0]).multiplyScalar(fe.x),C.copy(w.binormals[0]).multiplyScalar(fe.y),p.copy(E[0]).add(R).add(C),_e(p.x,p.y,p.z)}for(let re=1;re<=c;re++)for(let fe=0;fe<ne;fe++){let xe=d?K(L[fe],Ne[fe],he):L[fe];if(!A)_e(xe.x,xe.y,u/c*re);else R.copy(w.normals[re]).multiplyScalar(xe.x),C.copy(w.binormals[re]).multiplyScalar(xe.y),p.copy(E[re]).add(R).add(C),_e(p.x,p.y,p.z)}for(let re=S-1;re>=0;re--){let fe=re/S,xe=h*Math.cos(fe*Math.PI/2),Te=g*Math.sin(fe*Math.PI/2)+_;for(let Pe=0,qe=O.length;Pe<qe;Pe++){let He=K(O[Pe],se[Pe],Te);_e(He.x,He.y,u+xe)}for(let Pe=0,qe=B.length;Pe<qe;Pe++){let He=B[Pe];j=Z[Pe];for(let ft=0,ht=He.length;ft<ht;ft++){let at=K(He[ft],j[ft],Te);if(!A)_e(at.x,at.y,u+xe);else _e(at.x,at.y+E[c-1].y,E[c-1].x+xe)}}}me(),ye();function me(){let re=i.length/3;if(d){let fe=0,xe=ne*fe;for(let Te=0;Te<ie;Te++){let Pe=Ce[Te];yt(Pe[2]+xe,Pe[1]+xe,Pe[0]+xe)}fe=c+S*2,xe=ne*fe;for(let Te=0;Te<ie;Te++){let Pe=Ce[Te];yt(Pe[0]+xe,Pe[1]+xe,Pe[2]+xe)}}else{for(let fe=0;fe<ie;fe++){let xe=Ce[fe];yt(xe[2],xe[1],xe[0])}for(let fe=0;fe<ie;fe++){let xe=Ce[fe];yt(xe[0]+ne*c,xe[1]+ne*c,xe[2]+ne*c)}}n.addGroup(re,i.length/3-re,0)}function ye(){let re=i.length/3,fe=0;Xe(O,fe),fe+=O.length;for(let xe=0,Te=B.length;xe<Te;xe++){let Pe=B[xe];Xe(Pe,fe),fe+=Pe.length}n.addGroup(re,i.length/3-re,1)}function Xe(re,fe){let xe=re.length;while(--xe>=0){let Te=xe,Pe=xe-1;if(Pe<0)Pe=re.length-1;for(let qe=0,He=c+S*2;qe<He;qe++){let ft=ne*qe,ht=ne*(qe+1),at=fe+Te+ft,U=fe+Pe+ft,en=fe+Pe+ht,je=fe+Te+ht;G(at,U,en,je)}}}function _e(re,fe,xe){o.push(re),o.push(fe),o.push(xe)}function yt(re,fe,xe){Ue(re),Ue(fe),Ue(xe);let Te=i.length/3,Pe=m.generateTopUV(n,i,Te-3,Te-2,Te-1);$e(Pe[0]),$e(Pe[1]),$e(Pe[2])}function G(re,fe,xe,Te){Ue(re),Ue(fe),Ue(Te),Ue(fe),Ue(xe),Ue(Te);let Pe=i.length/3,qe=m.generateSideWallUV(n,i,Pe-6,Pe-3,Pe-2,Pe-1);$e(qe[0]),$e(qe[1]),$e(qe[3]),$e(qe[1]),$e(qe[2]),$e(qe[3])}function Ue(re){i.push(o[re*3+0]),i.push(o[re*3+1]),i.push(o[re*3+2])}function $e(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Bc[i.type]().fromJSON(i);return new Rr(n,e.options)}}var og={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[s*3],g=t[s*3+1],_=t[s*3+2],S=t[r*3],f=t[r*3+1],m=t[r*3+2];if(Math.abs(o-u)<Math.abs(a-c))return[new ce(a,1-l),new ce(c,1-d),new ce(h,1-_),new ce(S,1-m)];else return[new ce(o,1-l),new ce(u,1-d),new ce(g,1-_),new ce(f,1-m)]}};function lg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Xt extends jt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,d=t/o,h=[],g=[],_=[],S=[];for(let f=0;f<c;f++){let m=f*d-r;for(let E=0;E<l;E++){let A=E*u-s;g.push(A,-m,0),_.push(0,0,1),S.push(E/a),S.push(1-f/o)}}for(let f=0;f<o;f++)for(let m=0;m<a;m++){let E=m+l*f,A=m+l*(f+1),w=m+1+l*(f+1),C=m+1+l*f;h.push(E,A,C),h.push(A,w,C)}this.setIndex(h),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Da extends jt{constructor(e=new Er([new ce(0,0.5),new ce(-0.5,-0.5),new ce(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,o,c),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new gt(i,3)),this.setAttribute("normal",new gt(s,3)),this.setAttribute("uv",new gt(r,2));function l(c){let u=i.length/3,d=c.extractPoints(t),{shape:h,holes:g}=d;if(Si.isClockWise(h)===!1)h=h.reverse();for(let S=0,f=g.length;S<f;S++){let m=g[S];if(Si.isClockWise(m)===!0)g[S]=m.reverse()}let _=Si.triangulateShape(h,g);for(let S=0,f=g.length;S<f;S++){let m=g[S];h=h.concat(m)}for(let S=0,f=h.length;S<f;S++){let m=h[S];i.push(m.x,m.y,0),s.push(0,0,1),r.push(m.x,m.y)}for(let S=0,f=_.length;S<f;S++){let m=_[S],E=m[0]+u,A=m[1]+u,w=m[2]+u;n.push(E,A,w),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return cg(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new Da(n,e.curveSegments)}}function cg(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class Na extends jt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new D,d=new D,h=[],g=[],_=[],S=[];for(let f=0;f<=n;f++){let m=[],E=f/n,A=r+E*a,w=e*Math.cos(A),C=Math.sqrt(e*e-w*w),R=0;if(f===0&&r===0)R=0.5/t;else if(f===n&&o===Math.PI)R=-0.5/t;for(let p=0;p<=t;p++){let M=p/t,L=i+M*s;u.x=-C*Math.cos(L),u.y=w,u.z=C*Math.sin(L),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),S.push(M+R,1-E),m.push(l++)}c.push(m)}for(let f=0;f<n;f++)for(let m=0;m<t;m++){let E=c[f][m+1],A=c[f][m],w=c[f+1][m],C=c[f+1][m+1];if(f!==0||r>0)h.push(E,A,C);if(f!==n-1||o<Math.PI)h.push(A,w,C)}this.setIndex(h),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ua extends jt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],u=[],d=new D,h=new D,g=new D;for(let _=0;_<=n;_++){let S=r+_/n*a;for(let f=0;f<=i;f++){let m=f/i*s;h.x=(e+t*Math.cos(S))*Math.cos(m),h.y=(e+t*Math.cos(S))*Math.sin(m),h.z=t*Math.sin(S),l.push(h.x,h.y,h.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),g.subVectors(h,d).normalize(),c.push(g.x,g.y,g.z),u.push(f/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let S=1;S<=i;S++){let f=(i+1)*_+S-1,m=(i+1)*(_-1)+S-1,E=(i+1)*(_-1)+S,A=(i+1)*_+S;o.push(f,m,A),o.push(m,E,A)}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ns(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Ud(s))if(s.isRenderTargetTexture)st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Mn(e){let t={};for(let n=0;n<e.length;n++){let i=Ns(e[n]);for(let s in i)t[s]=i[s]}return t}function Ud(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Qh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return wt.workingColorSpace}var $i={clone:Ns,merge:Mn},ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends Zi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Fa extends kt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bn extends Zi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ml extends bn{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class jh extends Zi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eu extends Zi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function fr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Go(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Us{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class tu extends Us{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),_=g*g,S=_*g,f=-d*S+2*d*_-d*g,m=(1+d)*S+(-1.5-2*d)*_+(-0.5+d)*g+1,E=(-1-h)*S+(1.5+h)*_+0.5*g,A=h*S-h*_;for(let w=0;w!==a;++w)s[w]=f*r[c+w]+m*r[l+w]+E*r[o+w]+A*r[u+w];return s}}class nu extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*u+r[o+d]*c;return s}}class iu extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class su extends Us{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(n-t)/(i-t),_=1-g;for(let S=0;S!==a;++S)s[S]=r[l+S]*_+r[o+S]*g;return s}let d=a*2,h=e-1;for(let g=0;g!==a;++g){let _=r[l+g],S=r[o+g],f=h*d+g*2,m=u[f],E=u[f+1],A=e*d+g*2,w=c[A],C=c[A+1],R=pg(n,t,m,w,i);s[g]=Kf(R,_,E,C,S)}return s}}function Kf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function fg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function pg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Kf(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=fg(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ti{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Go(e.settings))n.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new su(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Go(this.settings))Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Go(this.settings))Od(this.settings.inTangents,e),Od(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)it("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)it("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){it("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){it("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(fm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,d=u-n,h=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[h+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Go(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Fd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Od(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=2301;class Fs extends ti{constructor(e,t,n){super(e,t,n)}}Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=2300;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class ru extends ti{constructor(e,t,n,i){super(e,t,n,i)}}ru.prototype.ValueTypeName="color";class au extends ti{constructor(e,t,n,i){super(e,t,n,i)}}au.prototype.ValueTypeName="number";class ou extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Xi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class bl extends ti{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}}bl.prototype.ValueTypeName="quaternion";bl.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends ti{constructor(e,t,n){super(e,t,n)}}Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=2300;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;class lu extends ti{constructor(e,t,n,i){super(e,t,n,i)}}lu.prototype.ValueTypeName="vector";class cu{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],g=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Qf=new cu;class hu{constructor(e){if(this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}hu.DEFAULT_MATERIAL_NAME="__DEFAULT";class Oa extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Fc=new Rt,Bd=new D,zd=new D;class wl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Ho=new D,Wo=new Xi,xi=new D;class Tl extends _n{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Wo,xi),xi.x===1&&xi.y===1&&xi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ho,Wo,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Ho,Wo,xi),xi.x===1&&xi.y===1&&xi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ho,Wo,xi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var as=new D,kd=new ce,Gd=new ce;class Pn extends Tl{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Xo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Gd),t.subVectors(Gd,kd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jf extends wl{constructor(){super(new Pn(90,1,0.5,500));this.isPointLightShadow=!0}}class Ba extends Oa{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class us extends Tl{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class ep extends wl{constructor(){super(new us(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Al extends Oa{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new ep}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class El extends Oa{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var pr=-90,mr=1;class za extends _n{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pn(pr,mr,e,t);i.layers=this.layers,this.add(i);let s=new Pn(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new Pn(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new Pn(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Pn(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new Pn(pr,mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class uu extends Pn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Rl{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=mg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function mg(){if(this._document.hidden===!1)this.reset()}var du="\\[\\]\\.:\\/",gg=new RegExp("["+du+"]","g"),fu="[^"+du+"]",_g="[^"+du.replace("\\.","")+"]",xg=/((?:WC+[\/:])*)/.source.replace("WC",fu),vg=/(WCOD+)?/.source.replace("WCOD",_g),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),Mg=new RegExp("^"+xg+vg+yg+Sg+"$"),bg=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"];class tp{constructor(e,t,n){let i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Nt{constructor(e,t,n){this.path=t,this.parsedPath=n||Nt.parseTrackName(t),this.node=Nt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Nt(e,t,n);else return new Nt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(e){let t=Mg.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(bg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Nt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(n)||Vo.includes(t.objectIndex)||Vo.includes(i)||Vo.includes(s)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Nt.Composite=tp;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var Hd=new Rt;class Cl{constructor(e,t,n=0,i=1/0){this.ray=new Tr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(e,t=!0,n=[]){return Gc(e,this,n,t),n.sort(Wd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Gc(e[i],this,n,t);return n.sort(Wd),n}}function Wd(e,t){return e.distance-t.distance}function Gc(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Gc(r[a],t,n,!0)}}class np{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function pu(e,t,n,i){let s=wg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function wg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)st("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function wp(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Tg(e){let t=new WeakMap;function n(l,c){let{array:u,usage:d}=l,h=u.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=e.HALF_FLOAT;else if(u instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let{array:d,updateRanges:h}=c;if(e.bindBuffer(u,l),h.length===0)e.bufferSubData(u,0,d);else{h.sort(s);let g=0;for(let _=1;_<h.length;_++){let S=h[g],f=h[_];if(f.start<=S.start+S.count+1)S.count=Math.max(S.count,f.start+f.count-S.start);else++g,h[g]=f}h.length=g+1;for(let _=0,S=h.length;_<S;_++){let f=h[_];e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eg=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_0=`#ifdef USE_ANISOTROPY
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,b0=`uniform sampler2D dfgLUT;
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
}`,w0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U0=`#if defined( USE_POINTS_UV )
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
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`float getShadowMask() {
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
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform float backgroundBlurriness;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,L_=`#if DEPTH_PACKING == 3200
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
}`,D_=`#define DISTANCE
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
}`,N_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,k_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,j_=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Ag,alphahash_pars_fragment:Eg,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Ig,alphatest_pars_fragment:Pg,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:zg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Vg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:Zg,common:Jg,defaultnormal_vertex:$g,displacementmap_pars_vertex:Kg,displacementmap_vertex:Qg,emissivemap_fragment:jg,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:_0,envmap_vertex:o0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:x0,lights_toon_pars_fragment:v0,lights_phong_fragment:y0,lights_phong_pars_fragment:S0,lights_physical_fragment:M0,lights_physical_pars_fragment:b0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:A0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:N0,map_particle_pars_fragment:U0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:O0,morphinstance_vertex:B0,morphcolor_vertex:z0,morphnormal_vertex:k0,morphtarget_pars_vertex:G0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:V0,normal_pars_fragment:X0,normal_pars_vertex:q0,normal_vertex:Y0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:Q0,opaque_fragment:j0,packing:e_,premultiplied_alpha_fragment:t_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:l_,shadowmap_vertex:c_,shadowmask_pars_fragment:h_,skinbase_vertex:u_,skinning_pars_vertex:d_,skinning_vertex:f_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:__,tonemapping_pars_fragment:x_,transmission_fragment:v_,transmission_pars_fragment:y_,uv_pars_fragment:S_,uv_pars_vertex:M_,uv_vertex:b_,worldpos_vertex:w_,background_vert:T_,background_frag:A_,backgroundCube_vert:E_,backgroundCube_frag:R_,cube_vert:C_,cube_frag:I_,depth_vert:P_,depth_frag:L_,distance_vert:D_,distance_frag:N_,equirect_vert:U_,equirect_frag:F_,linedashed_vert:O_,linedashed_frag:B_,meshbasic_vert:z_,meshbasic_frag:k_,meshlambert_vert:G_,meshlambert_frag:H_,meshmatcap_vert:W_,meshmatcap_frag:V_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:Y_,meshphong_frag:Z_,meshphysical_vert:J_,meshphysical_frag:$_,meshtoon_vert:K_,meshtoon_frag:Q_,points_vert:j_,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx};class Dl extends ln{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kn(5,5,5),s=new kt({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Gi});s.uniforms.tEquirect.value=t;let r=new Ye(i,s),a=t.minFilter;if(t.minFilter===Mr)t.minFilter=zn;return new za(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class xu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new za(1,10,null),this._boxMesh=new Ye(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Cs||e.mapping===os){if(this._cubemapMaterial===null)this._cubemapMaterial=sp(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ip(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=sp(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ll(e,t,n){return new Dl(e,{minFilter:Mr,generateMipmaps:t,type:mn,colorSpace:Ih,depthBuffer:n})}function Ir(e,t,n){return new kt({name:e,uniforms:t,vertexShader:vt.cube_vert,fragmentShader:n,side:Sn,blending:Gi,depthTest:!1,depthWrite:!1})}function ip(e){return Ir(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(e){return Ir(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rx=256,rp=256,ax=512;class Tp{constructor(e){this._cubeMapGenerator=new xu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(rl(6/s),16),rx),a=Math.min(2*r,rp),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ll(r,!1,!1),n.texture.minFilter=zn;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=ox();let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Cs||e.mapping===os?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(rl(i),rp),ax);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ll(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function ox(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ce(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ai={basic:{uniforms:Mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Mn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Mn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Qe(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Mn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Mn([De.points,De.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Mn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Mn([De.common,De.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Mn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Mn([De.sprite,De.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Mn([De.common,De.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Mn([De.lights,De.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ai.physical={uniforms:Mn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Il={r:0,b:0,g:0},lx=new Rt,Ap=new ct;Ap.set(-1,0,0,0,1,0,0,0,1);function cx(e,t,n,i,s,r){let a=new Qe(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,g=new WeakMap,_=null;function S(C){let R=C.isScene===!0?C.background:null;if(R&&R.isTexture){let p=R.mapping;if((p===Cs||p===os||p===ba||p===wa)&&C.backgroundBlurriness>0&&R.isPMREMTexture===!1)R=f(C);else R=t.get(R)}return R}function f(C){let R=C.background,p=g.get(C);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(C,p);let M=C.backgroundBlurriness;if(p.texture!==R||p.version!==R.pmremVersion||p.blurriness!==M){let L=R.image;if(!(L&&(R.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;if(_===null)_=new Tp(e);if(p.renderTarget=_.fromTexture(R,M,p.renderTarget),p.texture!==R){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);R.addEventListener("dispose",p.onTextureDispose),p.texture=R}p.version=R.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function m(C){let R=!1,p=S(C);if(p===null)A(a,o);else if(p&&p.isColor)A(p,1),R=!0;let M=e.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||R)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function E(C,R){let p=S(R);if(p&&p.isCubeTexture){if(c===void 0)c=new Ye(new kn(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Ns(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(R.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Ap);if(c.material.toneMapped=wt.getTransfer(p.colorSpace)!==Ut,u!==p||d!==p.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=p,d=p.version,h=e.toneMapping;c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new Ye(new Xt(2,2),new kt({name:"BackgroundMaterial",uniforms:Ns(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=wt.getTransfer(p.colorSpace)!==Ut,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),u!==p||d!==p.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=p,d=p.version,h=e.toneMapping;l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)}}function A(C,R){C.getRGB(Il,Qh(e)),n.buffers.color.setClear(Il.r,Il.g,Il.b,R,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(C,R=1){a.set(C),o=R,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:m,addToRenderList:E,dispose:w}}function hx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,X,z,O,K){let ne=!1,V=d(F,O,z,X);if(r!==V)r=V,c(r.object);if(ne=g(F,O,z,K),ne)_(F,O,z,K);if(K!==null)t.update(K,e.ELEMENT_ARRAY_BUFFER);if(ne||a){if(a=!1,w(F,X,z,O),K!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer)}}function l(){return e.createVertexArray()}function c(F){return e.bindVertexArray(F)}function u(F){return e.deleteVertexArray(F)}function d(F,X,z,O){let K=O.wireframe===!0,ne=i[X.id];if(ne===void 0)ne={},i[X.id]=ne;let V=F.isInstancedMesh===!0?F.id:0,se=ne[V];if(se===void 0)se={},ne[V]=se;let Z=se[z.id];if(Z===void 0)Z={},se[z.id]=Z;let j=Z[K];if(j===void 0)j=h(l()),Z[K]=j;return j}function h(F){let X=[],z=[],O=[];for(let K=0;K<n;K++)X[K]=0,z[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:z,attributeDivisors:O,object:F,attributes:{},index:null}}function g(F,X,z,O){let K=r.attributes,ne=X.attributes,V=0,se=z.getAttributes();for(let Z in se)if(se[Z].location>=0){let Ne=K[Z],Ce=ne[Z];if(Ce===void 0){if(Z==="instanceMatrix"&&F.instanceMatrix)Ce=F.instanceMatrix;if(Z==="instanceColor"&&F.instanceColor)Ce=F.instanceColor}if(Ne===void 0)return!0;if(Ne.attribute!==Ce)return!0;if(Ce&&Ne.data!==Ce.data)return!0;V++}if(r.attributesNum!==V)return!0;if(r.index!==O)return!0;return!1}function _(F,X,z,O){let K={},ne=X.attributes,V=0,se=z.getAttributes();for(let Z in se)if(se[Z].location>=0){let Ne=ne[Z];if(Ne===void 0){if(Z==="instanceMatrix"&&F.instanceMatrix)Ne=F.instanceMatrix;if(Z==="instanceColor"&&F.instanceColor)Ne=F.instanceColor}let Ce={};if(Ce.attribute=Ne,Ne&&Ne.data)Ce.data=Ne.data;K[Z]=Ce,V++}r.attributes=K,r.attributesNum=V,r.index=O}function S(){let F=r.newAttributes;for(let X=0,z=F.length;X<z;X++)F[X]=0}function f(F){m(F,0)}function m(F,X){let z=r.newAttributes,O=r.enabledAttributes,K=r.attributeDivisors;if(z[F]=1,O[F]===0)e.enableVertexAttribArray(F),O[F]=1;if(K[F]!==X)e.vertexAttribDivisor(F,X),K[F]=X}function E(){let F=r.newAttributes,X=r.enabledAttributes;for(let z=0,O=X.length;z<O;z++)if(X[z]!==F[z])e.disableVertexAttribArray(z),X[z]=0}function A(F,X,z,O,K,ne,V){if(V===!0)e.vertexAttribIPointer(F,X,z,K,ne);else e.vertexAttribPointer(F,X,z,O,K,ne)}function w(F,X,z,O){S();let K=O.attributes,ne=z.getAttributes(),V=X.defaultAttributeValues;for(let se in ne){let Z=ne[se];if(Z.location>=0){let j=K[se];if(j===void 0){if(se==="instanceMatrix"&&F.instanceMatrix)j=F.instanceMatrix;if(se==="instanceColor"&&F.instanceColor)j=F.instanceColor}if(j!==void 0){let Ne=j.normalized,Ce=j.itemSize,ie=t.get(j);if(ie===void 0)continue;let{buffer:he,type:me,bytesPerElement:ye}=ie,Xe=me===e.INT||me===e.UNSIGNED_INT||j.gpuType===Yc;if(j.isInterleavedBufferAttribute){let _e=j.data,yt=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,G=j.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ue=0;Ue<Z.locationSize;Ue++)m(Z.location+Ue,_e.meshPerAttribute);if(F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=_e.meshPerAttribute*_e.count}else for(let Ue=0;Ue<Z.locationSize;Ue++)f(Z.location+Ue);e.bindBuffer(e.ARRAY_BUFFER,he);for(let Ue=0;Ue<Z.locationSize;Ue++)A(Z.location+Ue,Ce/Z.locationSize,me,Ne,yt*ye,(G+Ce/Z.locationSize*Ue)*ye,Xe)}else{if(j.isInstancedBufferAttribute){for(let _e=0;_e<Z.locationSize;_e++)m(Z.location+_e,j.meshPerAttribute);if(F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=j.meshPerAttribute*j.count}else for(let _e=0;_e<Z.locationSize;_e++)f(Z.location+_e);e.bindBuffer(e.ARRAY_BUFFER,he);for(let _e=0;_e<Z.locationSize;_e++)A(Z.location+_e,Ce/Z.locationSize,me,Ne,Ce*ye,Ce/Z.locationSize*_e*ye,Xe)}}else if(V!==void 0){let Ne=V[se];if(Ne!==void 0)switch(Ne.length){case 2:e.vertexAttrib2fv(Z.location,Ne);break;case 3:e.vertexAttrib3fv(Z.location,Ne);break;case 4:e.vertexAttrib4fv(Z.location,Ne);break;default:e.vertexAttrib1fv(Z.location,Ne)}}}}E()}function C(){L();for(let F in i){let X=i[F];for(let z in X){let O=X[z];for(let K in O){let ne=O[K];for(let V in ne)u(ne[V].object),delete ne[V];delete O[K]}}delete i[F]}}function R(F){if(i[F.id]===void 0)return;let X=i[F.id];for(let z in X){let O=X[z];for(let K in O){let ne=O[K];for(let V in ne)u(ne[V].object),delete ne[V];delete O[K]}}delete i[F.id]}function p(F){for(let X in i){let z=i[X];for(let O in z){let K=z[O];if(K[F.id]===void 0)continue;let ne=K[F.id];for(let V in ne)u(ne[V].object),delete ne[V];delete K[F.id]}}}function M(F){for(let X in i){let z=i[X],O=F.isInstancedMesh===!0?F.id:0,K=z[O];if(K===void 0)continue;for(let ne in K){let V=K[ne];for(let se in V)u(V[se].object),delete V[se];delete K[ne]}if(delete z[O],Object.keys(z).length===0)delete i[X]}}function L(){if(B(),a=!0,r===s)return;r=s,c(r.object)}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:B,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:f,disableUnusedAttributes:E}}function ux(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){if(p!==Hi&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(p){let M=p===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(p!==hi&&p!==wi&&!M&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:w,maxSamples:C,samples:R}}function fx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new vi,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let g=d.length!==0||h||i!==0||s;return s=h,i=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,g){let{clippingPlanes:_,clipIntersection:S,clipShadows:f}=d,m=e.get(d);if(!s||_===null||_.length===0||r&&!f)if(r)u(null);else c();else{let E=r?0:i,A=E*4,w=m.clippingState||null;l.value=w,w=u(_,h,A,g);for(let C=0;C!==A;++C)w[C]=n[C];m.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(d,h,g,_){let S=d!==null?d.length:0,f=null;if(S!==0){if(f=l.value,_!==!0||f===null){let m=g+S*4,E=h.matrixWorldInverse;if(o.getNormalMatrix(E),f===null||f.length<m)f=new Float32Array(m);for(let A=0,w=g;A!==S;++A,w+=4)a.copy(d[A]).applyMatrix4(E,o),a.normal.toArray(f,w),f[w+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var ap=256,px=3,mx=20,Ep=256,Rp=16,gx=3,_x=new D,xx=new Qe;class Cr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=_x}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:d,autoClearDepth:h,autoClearStencil:g}=o,_=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)e.background=o.getClearColor(xx);let S=new za(n,i,c);if(S.position.copy(a),S.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=h,o.autoClearStencil=g,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ap,rl(e))}_fromTexture(e,t){if(e.mapping===Cs||e.mapping===os)this._setSize(e.image.length===0?ap:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ll(e,!1,!1),n=Math.log2(e)-px;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ll(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=vx(),this._integrationMaterial=yx();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Rp);for(let r=0;r<=n;r++){let a=Cr.lodToRoughness(r,n);if(r>n-gx)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Ep*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Sx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function vx(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function yx(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rp}},`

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
	`)}function Sx(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function Mx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,g=!1){if(h===null||h===void 0)return null;if(g)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===ba||g===wa)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let S=new Dl(_.height);return S.fromEquirectangularTexture(e,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,_=g===ba||g===wa,S=g===Cs||g===os;if(_||S){let f=n.get(h),m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m){if(i===null)i=new Cr(e);return f=_?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,n.set(h,f),f.texture}else if(f!==void 0)return f.texture;else{let E=h.image;if(_&&E&&E.height>0||S&&E&&l(E)){if(i===null)i=new Cr(e);return f=_?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,n.set(h,f),h.addEventListener("dispose",u),f.texture}else return null}}}return h}function o(h,g){if(g===ba)h.mapping=Cs;else if(g===wa)h.mapping=os;return h}function l(h){let g=0,_=6;for(let S=0;S<_;S++)if(h[S]!==void 0)g++;return g===_}function c(h){let g=h.target;g.removeEventListener("dispose",c);let _=t.get(g);if(_!==void 0)t.delete(g),_.dispose()}function u(h){let g=h.target;g.removeEventListener("dispose",u);let _=n.get(g);if(_!==void 0)n.delete(g),_.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function bx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)jn("WebGLRenderer: "+i+" extension not supported.");return s}}}function wx(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);if(S)t.remove(S),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++,S}function u(_){let S=_.attributes;for(let f in S)t.update(S[f],e.ARRAY_BUFFER)}function d(_){let S=_.index,f=_.attributes.position,m=0;if(f===void 0)return;let E=S!==null?S.count:f.count-1,w=new(f.count>=65535?ll:ol)(Math.ceil(E/3)*6,1),C=w.array;if(S!==null){let p=S.array;m=S.version;for(let M=0,L=0;M<E;M+=3){let B=p[M+0],F=p[M+1],X=p[M+2];C[L++]=B,C[L++]=F,C[L++]=F,C[L++]=X,C[L++]=X,C[L++]=B}}else{m=f.version;for(let p=0,M=0;p<E;p+=3){let L=p+0,B=p+1,F=p+2;C[M++]=L,C[M++]=B,C[M++]=B,C[M++]=F,C[M++]=F,C[M++]=L}}w.version=m;let R=r.get(_);if(R)t.remove(R);r.set(_,w)}function h(_){let S=r.get(_);if(S){let f=_.index;if(f!==null){if(S.version<f.version)d(_)}}else d(_);return r.get(_)}function g(){for(let _ in s){let S=s[_].deref();if(S!==void 0)l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function Tx(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){e.drawElements(i,h,r,d*a),n.update(h,i,1)}function c(d,h,g){if(g===0)return;e.drawElementsInstanced(i,h,r,d*a,g),n.update(h,i,g)}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,g);let S=0;for(let f=0;f<g;f++)S+=h[f];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ax(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Ex(e,t,n){let i=new WeakMap,s=new Vt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let L=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",L)};if(h!==void 0)h.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],A=0;if(g===!0)A=1;if(_===!0)A=2;if(S===!0)A=3;let w=o.attributes.position.count*A,C=1;if(w>t.maxTextureSize)C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let R=new Float32Array(w*C*4*d),p=new al(R,w,C,d);p.type=wi,p.needsUpdate=!0;let M=A*4;for(let B=0;B<d;B++){let F=f[B],X=m[B],z=E[B],O=w*C*4*B;for(let K=0;K<F.count;K++){let ne=K*M;if(g===!0)s.fromBufferAttribute(F,K),R[O+ne+0]=s.x,R[O+ne+1]=s.y,R[O+ne+2]=s.z,R[O+ne+3]=0;if(_===!0)s.fromBufferAttribute(X,K),R[O+ne+4]=s.x,R[O+ne+5]=s.y,R[O+ne+6]=s.z,R[O+ne+7]=0;if(S===!0)s.fromBufferAttribute(z,K),R[O+ne+8]=s.x,R[O+ne+9]=s.y,R[O+ne+10]=s.z,R[O+ne+11]=z.itemSize===4?s.w:1}}h={count:d,texture:p,size:new ce(w,C)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function Rx(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u)t.update(h),r.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==u)g.update(),r.set(g,u)}return h}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var Cx={[_a]:"LINEAR_TONE_MAPPING",[xa]:"REINHARD_TONE_MAPPING",[va]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[Ma]:"AGX_TONE_MAPPING",[Rs]:"NEUTRAL_TONE_MAPPING",[Sa]:"CUSTOM_TONE_MAPPING"};function Ix(e,t,n,i,s,r){let a=new ln(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new jt;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new Fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,d),g=new us(-1,1,1,-1,0,1),_=null,S=null,f=!1,m,E=null,A=[],w=!1,C=performance.now();this.setSize=function(R,p){if(a.setSize(R,p),o!==null)o.setSize(R,p);if(l!==null)l.setSize(R,p);for(let M=0;M<A.length;M++){let L=A[M];if(L.setSize)L.setSize(R,p)}},this.setEffects=function(R){A=R,w=A.length>0&&A[0].isRenderPass===!0;let{width:p,height:M}=a;if(A.length>0&&o===null)o=new ln(p,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(p,M,{type:mn,depthBuffer:!1,stencilBuffer:!1});let L=s===!0&&A.some((B)=>B.needsDepthTexture===!0);if(L!==(a.depthTexture!==null)){if(L===!0&&c===null){if(c=new cs(p,M),r===!0)c.format=Wi,c.type=Is}a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L}for(let B=0;B<A.length;B++){let F=A[B];if(F.setSize)F.setSize(p,M);if(L&&F.needsDepthTexture===!0&&F.setDepthTexture)F.setDepthTexture(c)}},this.begin=function(R,p){if(f)return!1;if(R.toneMapping===bi&&A.length===0)return!1;if(E=p,p!==null){let{width:M,height:L}=p;if(a.width!==M||a.height!==L)this.setSize(M,L)}if(w===!1)R.setRenderTarget(a);return m=R.toneMapping,R.toneMapping=bi,!0},this.hasRenderPass=function(){return w},this.end=function(R){R.toneMapping=m,f=!0;let p=performance.now(),M=(p-C)/1000;C=p;let L=a,B=o;for(let F=0;F<A.length;F++){let X=A[F];if(X.enabled===!1)continue;if(X.render(R,B,L,M),X.needsSwap!==!1)L=B,B=B===o?l:o}if(_!==R.outputColorSpace||S!==R.toneMapping){if(_=R.outputColorSpace,S=R.toneMapping,d.defines={},wt.getTransfer(_)===Ut)d.defines.SRGB_TRANSFER="";let F=Cx[S];if(F)d.defines[F]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,R.setRenderTarget(E),R.render(h,g),E=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),d.dispose()}}var Cp=new un,Ip=new cs(1,1),Pp=new ml(1),Lp=new al,Dp=new Hh,Np=new fl,op=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function Pr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=op[s];if(r===void 0)r=new Float32Array(s),op[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function dn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function fn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Nl(e,t){let n=lp[t];if(n===void 0)n=new Int32Array(t),lp[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Px(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Lx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(dn(n,t))return;e.uniform2fv(this.addr,t),fn(n,t)}}function Dx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(dn(n,t))return;e.uniform3fv(this.addr,t),fn(n,t)}}function Nx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(dn(n,t))return;e.uniform4fv(this.addr,t),fn(n,t)}}function Ux(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(dn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fn(n,t)}else{if(dn(n,i))return;up.set(i),e.uniformMatrix2fv(this.addr,!1,up),fn(n,i)}}function Fx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(dn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fn(n,t)}else{if(dn(n,i))return;hp.set(i),e.uniformMatrix3fv(this.addr,!1,hp),fn(n,i)}}function Ox(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(dn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fn(n,t)}else{if(dn(n,i))return;cp.set(i),e.uniformMatrix4fv(this.addr,!1,cp),fn(n,i)}}function Bx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function zx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(dn(n,t))return;e.uniform2iv(this.addr,t),fn(n,t)}}function kx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(dn(n,t))return;e.uniform3iv(this.addr,t),fn(n,t)}}function Gx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(dn(n,t))return;e.uniform4iv(this.addr,t),fn(n,t)}}function Hx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Wx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(dn(n,t))return;e.uniform2uiv(this.addr,t),fn(n,t)}}function Vx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(dn(n,t))return;e.uniform3uiv(this.addr,t),fn(n,t)}}function Xx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(dn(n,t))return;e.uniform4uiv(this.addr,t),fn(n,t)}}function Ul(e){if(e.version===0)e.compareFunction=Nh,e.needsUpdate=!0;return e}function qx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ul(Ip);else r=Cp;n.setTexture2D(t||r,s)}function Yx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Dp,s)}function Zx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ul(Pp);else r=Np;n.setTextureCube(t||r,s)}function Jx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Lp,s)}function $x(e){switch(e){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Hx;case 36294:return Wx;case 36295:return Vx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}function Kx(e,t){e.uniform1fv(this.addr,t)}function Qx(e,t){let n=Pr(t,this.size,2);e.uniform2fv(this.addr,n)}function jx(e,t){let n=Pr(t,this.size,3);e.uniform3fv(this.addr,n)}function ev(e,t){let n=Pr(t,this.size,4);e.uniform4fv(this.addr,n)}function tv(e,t){let n=Pr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nv(e,t){let n=Pr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function iv(e,t){let n=Pr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function sv(e,t){e.uniform1iv(this.addr,t)}function rv(e,t){e.uniform2iv(this.addr,t)}function av(e,t){e.uniform3iv(this.addr,t)}function ov(e,t){e.uniform4iv(this.addr,t)}function lv(e,t){e.uniform1uiv(this.addr,t)}function cv(e,t){e.uniform2uiv(this.addr,t)}function hv(e,t){e.uniform3uiv(this.addr,t)}function uv(e,t){e.uniform4uiv(this.addr,t)}function dv(e,t,n){let i=this.cache,s=t.length,r=Nl(n,s);if(!dn(i,r))e.uniform1iv(this.addr,r),fn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Ul(Ip);else a=Cp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function fv(e,t,n){let i=this.cache,s=t.length,r=Nl(n,s);if(!dn(i,r))e.uniform1iv(this.addr,r),fn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Dp,r[a])}function pv(e,t,n){let i=this.cache,s=t.length,r=Nl(n,s);if(!dn(i,r))e.uniform1iv(this.addr,r),fn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Ul(Pp);else a=Np;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function mv(e,t,n){let i=this.cache,s=t.length,r=Nl(n,s);if(!dn(i,r))e.uniform1iv(this.addr,r),fn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Lp,r[a])}function gv(e){switch(e){case 5126:return Kx;case 35664:return Qx;case 35665:return jx;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}class Up{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}}class Fp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}}class Op{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var mu=/(\w+)(\])?(\[|\.)?/g;function dp(e,t){e.seq.push(t),e.map[t.id]=t}function _v(e,t,n){let i=e.name,s=i.length;mu.lastIndex=0;while(!0){let r=mu.exec(i),a=mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){dp(n,c===void 0?new Up(o,e,t):new Fp(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Op(o),dp(n,d);n=d}}}class Ha{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);_v(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function fp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var xv=37297,vv=0;function yv(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var pp=new ct;function Sv(e){wt._getMatrix(pp,wt.workingColorSpace,e);let t=`mat3( ${pp.elements.map((n)=>n.toFixed(4))} )`;switch(wt.getTransfer(e)){case Ph:return[t,"LinearTransferOETF"];case Ut:return[t,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function mp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+yv(e.getShaderSource(t),o)}else return r}function Mv(e,t){let n=Sv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bv={[_a]:"Linear",[xa]:"Reinhard",[va]:"Cineon",[ya]:"ACESFilmic",[Ma]:"AgX",[Rs]:"Neutral",[Sa]:"Custom"};function wv(e,t){let n=bv[t];if(n===void 0)return st("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Pl=new D;function Tv(){wt.getLuminanceCoefficients(Pl);let e=Pl.x.toFixed(4),t=Pl.y.toFixed(4),n=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Av(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Ev(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Rv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ga(e){return e!==""}function gp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _p(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(e){return e.replace(Cv,Iv)}function Iv(e,t){let n=vt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _u(n)}var Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(e){return e.replace(Pv,Lv)}function Lv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Dv={[ma]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function Nv(e){return Dv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uv={[os]:"ENVMAP_MODE_REFRACTION"};function Fv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Uv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[Mf]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Bv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Ov[e.combine]||"ENVMAP_BLENDING_NONE"}function zv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Nv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Fv(n),d=Bv(n),h=Av(n),g=Ev(r),_=s.createProgram(),S,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ga).join(`
`),S.length>0)S+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ga).join(`
`),f.length>0)f+=`
`}else S=[vp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),f=[vp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==bi?"#define TONE_MAPPING":"",n.toneMapping!==bi?vt.tonemapping_pars_fragment:"",n.toneMapping!==bi?wv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Mv("linearToOutputTexel",n.outputColorSpace),Tv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ga).join(`
`);if(a=_u(a),a=gp(a,n),a=_p(a,n),o=_u(o),o=gp(o,n),o=_p(o,n),a=xp(a),o=xp(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",n.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let E=m+S+a,A=m+f+o,w=fp(s,s.VERTEX_SHADER,E),C=fp(s,s.FRAGMENT_SHADER,A);if(s.attachShader(_,w),s.attachShader(_,C),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function R(B){if(e.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(C)||"",O=F.trim(),K=X.trim(),ne=z.trim(),V=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,w,C);else{let Z=mp(s,w,"vertex"),j=mp(s,C,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+O+`
`+Z+`
`+j)}else if(O!=="")st("WebGLProgram: Program Info Log:",O);else if(K===""||ne==="")se=!1;if(se)B.diagnostics={runnable:V,programLog:O,vertexShader:{log:K,prefix:S},fragmentShader:{log:ne,prefix:f}}}s.deleteShader(w),s.deleteShader(C),p=new Ha(s,_),M=Rv(s,_)}let p;this.getUniforms=function(){if(p===void 0)R(this);return p};let M;this.getAttributes=function(){if(M===void 0)R(this);return M};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=s.getProgramParameter(_,xv);return L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=C,this}var kv=0;class Bp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new zp(e),t.set(e,n);return n}}class zp{constructor(e){this.id=kv++,this.code=e,this.usedTimes=0}}function Gv(e){return e===Ls||e===il||e===sl}function Hv(e,t,n,i,s,r){let a=new Ra,o=new Bp,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function _(p,M,L,B,F,X){let z=B.fog,O=F.geometry,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?B.environment:null,ne=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=t.get(p.envMap||K,ne),se=h[p.type],Z=i.precision;if(p.precision!==null){if(Z=i.getMaxPrecision(p.precision),Z!==p.precision)st("WebGLProgram.getParameters:",p.precision,"not supported, using",Z,"instead.")}let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ne=j!==void 0?j.length:0,Ce=0;if(O.morphAttributes.position!==void 0)Ce=1;if(O.morphAttributes.normal!==void 0)Ce=2;if(O.morphAttributes.color!==void 0)Ce=3;let ie,he,me,ye;if(se){let Re=Ai[se];ie=Re.vertexShader,he=Re.fragmentShader}else{ie=p.vertexShader,he=p.fragmentShader;let Re=o.getVertexShaderStage(p),nt=o.getFragmentShaderStage(p);o.update(p,Re,nt),me=Re.id,ye=nt.id}let Xe=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),yt=F.isInstancedMesh===!0,G=F.isBatchedMesh===!0,Ue=!!p.map,$e=!!p.matcap,re=!!V,fe=re&&V.isPMREMTexture===!0,xe=!!p.aoMap,Te=!!p.lightMap,Pe=!!p.bumpMap&&p.wireframe===!1,qe=!!p.normalMap,He=!!p.displacementMap,ft=!!p.emissiveMap,ht=!!p.metalnessMap,at=!!p.roughnessMap,U=p.anisotropy>0,en=p.clearcoat>0,je=p.diffuseRoughness>0,At=p.dispersion>0,ue=p.retroreflectivity>0,It=p.iridescence>0,et=p.sheen>0,tt=p.transmission>0,Jt=U&&!!p.anisotropyMap,T=en&&!!p.clearcoatMap,v=en&&!!p.clearcoatNormalMap,H=en&&!!p.clearcoatRoughnessMap,oe=je&&!!p.diffuseRoughnessMap,ae=It&&!!p.iridescenceMap,ge=It&&!!p.iridescenceThicknessMap,we=et&&!!p.sheenColorMap,J=et&&!!p.sheenRoughnessMap,ee=!!p.specularMap,Me=!!p.specularColorMap,Fe=!!p.specularIntensityMap,I=tt&&!!p.transmissionMap,Q=tt&&!!p.thicknessMap,te=!!p.gradientMap,le=!!p.alphaMap,Ee=p.alphaTest>0,Ie=!!p.alphaHash,Oe=!!p.extensions,Se=bi;if(p.toneMapped){if(Xe===null||Xe.isXRRenderTarget===!0)Se=e.toneMapping}let lt=fe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,We={shaderID:se,shaderType:p.type,shaderName:p.name,vertexShader:ie,fragmentShader:he,defines:p.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Z,batching:G,batchingColor:G&&F._colorsTexture!==null,instancing:yt,instancingColor:yt&&F.instanceColor!==null,instancingMorph:yt&&F.morphTexture!==null,outputColorSpace:Xe===null?e.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ue,matcap:$e,envMap:re,envMapMode:re&&V.mapping,envMapPMREM:fe,envMapMaxLod:fe?lt.length-1:null,envMapSize:fe?lt[0].width:null,aoMap:xe,lightMap:Te,bumpMap:Pe,normalMap:qe,displacementMap:He,emissiveMap:ft,normalMapObjectSpace:qe&&p.normalMapType===Uf,normalMapTangentSpace:qe&&p.normalMapType===Ch,packedNormalMap:qe&&p.normalMapType===Ch&&Gv(p.normalMap.format),metalnessMap:ht,roughnessMap:at,anisotropy:U,anisotropyMap:Jt,clearcoat:en,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:je,diffuseRoughnessMap:oe,dispersion:At,retroreflection:ue,iridescence:It,iridescenceMap:ae,iridescenceThicknessMap:ge,sheen:et,sheenColorMap:we,sheenRoughnessMap:J,specularMap:ee,specularColorMap:Me,specularIntensityMap:Fe,transmission:tt,transmissionMap:I,thicknessMap:Q,gradientMap:te,opaque:p.transparent===!1&&p.blending===ga&&p.alphaToCoverage===!1,alphaMap:le,alphaTest:Ee,alphaHash:Ie,combine:p.combine,mapUv:Ue&&g(p.map.channel),aoMapUv:xe&&g(p.aoMap.channel),lightMapUv:Te&&g(p.lightMap.channel),bumpMapUv:Pe&&g(p.bumpMap.channel),normalMapUv:qe&&g(p.normalMap.channel),displacementMapUv:He&&g(p.displacementMap.channel),emissiveMapUv:ft&&g(p.emissiveMap.channel),metalnessMapUv:ht&&g(p.metalnessMap.channel),roughnessMapUv:at&&g(p.roughnessMap.channel),anisotropyMapUv:Jt&&g(p.anisotropyMap.channel),clearcoatMapUv:T&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:we&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(p.sheenRoughnessMap.channel),specularMapUv:ee&&g(p.specularMap.channel),specularColorMapUv:Me&&g(p.specularColorMap.channel),specularIntensityMapUv:Fe&&g(p.specularIntensityMap.channel),transmissionMapUv:I&&g(p.transmissionMap.channel),thicknessMapUv:Q&&g(p.thicknessMap.channel),alphaMapUv:le&&g(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(qe||U),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(Ue||le),fog:!!z,useFog:p.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&qe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter((Re)=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ue&&p.map.isVideoTexture===!0&&wt.getTransfer(p.map.colorSpace)===Ut,decodeVideoTextureEmissive:ft&&p.emissiveMap.isVideoTexture===!0&&wt.getTransfer(p.emissiveMap.colorSpace)===Ut,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Bn,flipSided:p.side===Sn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Oe&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&p.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function S(p){let M=[];if(p.shaderID)M.push(p.shaderID);else M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let L in p.defines)M.push(L),M.push(p.defines[L]);if(p.isRawShaderMaterial===!1)f(M,p),m(M,p);return M.push(p.customProgramCacheKey),M.join()}function f(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function m(p,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(p.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);p.push(a.mask)}function E(p){let M=h[p.type],L;if(M){let B=Ai[M];L=$i.clone(B.uniforms)}else L=p.uniforms;return L}function A(p,M){let L=u.get(M);if(L!==void 0)++L.usedTimes;else L=new zv(e,M,p,s),c.push(L),u.set(M,L);return L}function w(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function C(p){o.remove(p)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:E,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:R}}function Wv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Vv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function yp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Sp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let g=0;if(h.isInstancedMesh)g+=2;if(h.isSkinnedMesh)g+=1;return g}function o(h,g,_,S,f,m){let E=e[t];if(E===void 0)E={id:h.id,object:h,geometry:g,material:_,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:f,group:m},e[t]=E;else E.id=h.id,E.object=h,E.geometry=g,E.material=_,E.materialVariant=a(h),E.groupOrder=S,E.renderOrder=h.renderOrder,E.z=f,E.group=m;return t++,E}function l(h,g,_,S,f,m,E){if(E.reversedDepth===!0)f=-f;let A=o(h,g,_,S,f,m);if(_.transmission>0)i.push(A);else if(_.transparent===!0)s.push(A);else n.push(A)}function c(h,g,_,S,f,m){let E=o(h,g,_,S,f,m);if(_.transmission>0)i.unshift(E);else if(_.transparent===!0)s.unshift(E);else n.unshift(E)}function u(h,g){if(n.length>1)n.sort(h||Vv);if(i.length>1)i.sort(g||yp);if(s.length>1)s.sort(g||yp)}function d(){for(let h=t,g=e.length;h<g;h++){let _=e[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Xv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Sp,e.set(i,[a]);else if(s>=r.length)a=new Sp,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function qv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new Qe};break;case"SpotLight":n={position:new D,direction:new D,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Yv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Zv=0;function Jv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function $v(e){let t=new qv,n=Yv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Rt,a=new Rt;function o(c){let u=0,d=0,h=0,g=0,_=0,S=0,f=0,m=0,E=0,A=0,w=0,C=0,R=0,p=0,M=0,L=0;c.sort(Jv);for(let F=0,X=c.length;F<X;F++){let z=c[F],{color:O,intensity:K,distance:ne}=z,V=null;if(z.shadow&&z.shadow.map)if(z.shadow.map.texture.format===Ls)V=z.shadow.map.texture;else V=z.shadow.map.depthTexture||z.shadow.map.texture;if(z.isAmbientLight)u+=O.r*K,d+=O.g*K,h+=O.b*K;else if(z.isSunLight){let se=t.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Z=z.shadow,j=n.get(z);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=V;let Ne=Z.getViewportCount();for(let Ce=0;Ce<Ne;Ce++)i.sunShadowMatrix[S+Ce]=Z.getMatrix(Ce),i.sunShadowCascade[S+Ce]=Z._cascadeData[Ce];S+=Ne,_++}i.sun[g]=se,g++}else if(z.isDirectionalLight){let se=t.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Z=z.shadow,j=n.get(z);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=z.shadow.matrix,C++}i.directional[f]=se,f++}else if(z.isSpotLight){let se=t.get(z);se.position.setFromMatrixPosition(z.matrixWorld),se.color.copy(O).multiplyScalar(K),se.distance=ne,se.coneCos=Math.cos(z.angle),se.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),se.decay=z.decay,i.spot[E]=se;let Z=z.shadow;if(z.map){if(i.spotLightMap[M]=z.map,M++,Z.updateMatrices(z),z.castShadow)L++}if(i.spotLightMatrix[E]=Z.matrix,z.castShadow){let j=n.get(z);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.spotShadow[E]=j,i.spotShadowMap[E]=V,p++}E++}else if(z.isRectAreaLight){let se=t.get(z);se.color.copy(O).multiplyScalar(K),se.halfWidth.set(z.width*0.5,0,0),se.halfHeight.set(0,z.height*0.5,0),i.rectArea[A]=se,A++}else if(z.isPointLight){let se=t.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),se.distance=z.distance,se.decay=z.decay,z.castShadow){let Z=z.shadow,j=n.get(z);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=z.shadow.matrix,R++}i.point[m]=se,m++}else if(z.isHemisphereLight){let se=t.get(z);se.skyColor.copy(z.color).multiplyScalar(K),se.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[w]=se,w++}}if(A>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2;else i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let B=i.hash;if(B.sunLength!==g||B.directionalLength!==f||B.pointLength!==m||B.spotLength!==E||B.rectAreaLength!==A||B.hemiLength!==w||B.numSunShadows!==_||B.numDirectionalShadows!==C||B.numPointShadows!==R||B.numSpotShadows!==p||B.numSpotMaps!==M)i.sun.length=g,i.directional.length=f,i.spot.length=E,i.rectArea.length=A,i.point.length=m,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,B.sunLength=g,B.directionalLength=f,B.pointLength=m,B.spotLength=E,B.rectAreaLength=A,B.hemiLength=w,B.numSunShadows=_,B.numDirectionalShadows=C,B.numPointShadows=R,B.numSpotShadows=p,B.numSpotMaps=M,i.version=Zv++}function l(c,u){let d=0,h=0,g=0,_=0,S=0,f=0,m=u.matrixWorldInverse;for(let E=0,A=c.length;E<A;E++){let w=c[E];if(w.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(w.isSpotLight){let C=i.spot[_];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),_++}else if(w.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(w.width*0.5,0,0),C.halfHeight.set(0,w.height*0.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let C=i.point[g];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let C=i.hemi[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Mp(e){let t=new $v(e),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Mp(e),t.set(s,[o]);else if(r>=a.length)o=new Mp(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`,ey=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],ty=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],bp=new Rt,ka=new D,gu=new D;function ny(e,t,n){let i=new As,s=new ce,r=new ce,a=new Vt,o=new jh,l=new eu,c={},u=n.maxTextureSize,d={[yr]:Sn,[Sn]:yr,[Bn]:Bn},h=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Qv,fragmentShader:jv}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new jt;_.setAttribute("position",new Mi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new Ye(_,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let m=this.type;this.render=function(R,p,M){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(R.length===0)return;if(this.type===Yd)st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma;let L=e.getRenderTarget(),B=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),X=e.state;if(X.setBlending(Gi),X.buffers.depth.getReversed()===!0)X.buffers.color.setClear(0,0,0,0);else X.buffers.color.setClear(1,1,1,1);X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=m!==this.type;if(z)p.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((K)=>K.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,K=R.length;O<K;O++){let ne=R[O],V=ne.shadow;if(V===void 0){st("WebGLShadowMap:",ne,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();if(s.multiply(se),r.copy(V.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/se.x),s.x=r.x*se.x,V.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/se.y),s.y=r.y*se.y,V.mapSize.y=r.y}let Z=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||z===!0){if(V.map!==null){if(V.map.depthTexture!==null)V.map.depthTexture.dispose(),V.map.depthTexture=null;V.map.dispose()}if(this.type===vr){if(ne.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ln(s.x,s.y,{format:Ls,type:mn,minFilter:zn,magFilter:zn,generateMipmaps:!1}),V.map.texture.name=ne.name+".shadowMap",V.map.depthTexture=new cs(s.x,s.y,wi),V.map.depthTexture.name=ne.name+".shadowMapDepth",V.map.depthTexture.format=Ps,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=qn,V.map.depthTexture.magFilter=qn}else{if(ne.isPointLight)V.map=new Dl(s.x),V.map.depthTexture=new ml(s.x,ls);else V.map=new ln(s.x,s.y),V.map.depthTexture=new cs(s.x,s.y,ls);if(V.map.depthTexture.name=ne.name+".shadowMap",V.map.depthTexture.format=Ps,this.type===ma)V.map.depthTexture.compareFunction=Z?Dh:Lh,V.map.depthTexture.minFilter=zn,V.map.depthTexture.magFilter=zn;else V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=qn,V.map.depthTexture.magFilter=qn}V.camera.updateProjectionMatrix()}if(V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y))V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();if(ne.isPointLight!==!0)V.updateMatrices(ne,M);let Ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Ce=0;Ce<j;Ce++){let ie=V.getCamera(Ce);if(ne.isPointLight){let{camera:he,matrix:me}=V,ye=ne.distance||he.far;if(ye!==he.far)he.far=ye,he.updateProjectionMatrix();ka.setFromMatrixPosition(ne.matrixWorld),he.position.copy(ka),gu.copy(he.position),gu.add(ey[Ce]),he.up.copy(ty[Ce]),he.lookAt(gu),he.updateMatrixWorld(),me.makeTranslation(-ka.x,-ka.y,-ka.z),bp.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),V._frustum.setFromProjectionMatrix(bp,he.coordinateSystem,he.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ce),e.clear();else{if(Ce===0)e.setRenderTarget(V.map),e.clear();let he=V.getViewport(Ce);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),X.viewport(a)}i=V.getFrustum(Ce),w(p,M,ie,ne,Ne,this.type)}if(V.isPointLightShadow!==!0&&this.type===vr)E(V,M);V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(L,B,F)};function E(R,p){let M=t.update(S);if(h.defines.VSM_SAMPLES!==R.blurSamples)h.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new ln(s.x,s.y,{format:Ls,type:mn});else if(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)R.mapPass.setSize(R.map.width,R.map.height);h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(p,null,M,h,S,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(p,null,M,g,S,null)}function A(R,p,M,L){let B=null,F=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)B=F;else if(B=M.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let X=B.uuid,z=p.uuid,O=c[X];if(O===void 0)O={},c[X]=O;let K=O[z];if(K===void 0)K=B.clone(),O[z]=K,p.addEventListener("dispose",C);B=K}if(B.visible=p.visible,B.wireframe=p.wireframe,L===vr)B.side=p.shadowSide!==null?p.shadowSide:p.side;else B.side=p.shadowSide!==null?p.shadowSide:d[p.side];if(B.alphaMap=p.alphaMap,B.alphaTest=p.alphaToCoverage===!0?0.5:p.alphaTest,B.map=p.map,B.clipShadows=p.clipShadows,B.clippingPlanes=p.clippingPlanes,B.clipIntersection=p.clipIntersection,B.displacementMap=p.displacementMap,B.displacementScale=p.displacementScale,B.displacementBias=p.displacementBias,B.wireframeLinewidth=p.wireframeLinewidth,B.linewidth=p.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let X=e.properties.get(B);X.light=M}return B}function w(R,p,M,L,B,F){if(R.visible===!1)return;if(R.layers.test(B)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&F===vr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let O=t.update(R),K=R.material;if(Array.isArray(K)){let ne=O.groups;for(let V=0,se=ne.length;V<se;V++){let Z=ne[V],j=K[Z.materialIndex];if(j&&j.visible){let Ne=A(R,j,L,F);R.onBeforeShadow(e,R,p,M,O,Ne,Z),e.renderBufferDirect(M,null,O,Ne,R,Z),R.onAfterShadow(e,R,p,M,O,Ne,Z)}}}else if(K.visible){let ne=A(R,K,L,F);R.onBeforeShadow(e,R,p,M,O,ne,null),e.renderBufferDirect(M,null,O,ne,R,null),R.onAfterShadow(e,R,p,M,O,ne,null)}}}let z=R.children;for(let O=0,K=z.length;O<K;O++)w(z[O],p,M,L,B,F)}function C(R){R.target.removeEventListener("dispose",C);for(let M in c){let L=c[M],B=R.target.uuid;if(B in L)L[B].dispose(),delete L[B]}}}function iy(e,t){function n(){let I=!1,Q=new Vt,te=null,le=new Vt(0,0,0,0);return{setMask:function(Ee){if(te!==Ee&&!I)e.colorMask(Ee,Ee,Ee,Ee),te=Ee},setLocked:function(Ee){I=Ee},setClear:function(Ee,Ie,Oe,Se,lt){if(lt===!0)Ee*=Se,Ie*=Se,Oe*=Se;if(Q.set(Ee,Ie,Oe,Se),le.equals(Q)===!1)e.clearColor(Ee,Ie,Oe,Se),le.copy(Q)},reset:function(){I=!1,te=null,le.set(-1,0,0,0)}}}function i(){let I=!1,Q=!1,te=null,le=null,Ee=null;return{setReversed:function(Ie){if(Q!==Ie){let Oe=t.get("EXT_clip_control");if(Ie)Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT);else Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);Q=Ie;let Se=Ee;Ee=null,this.setClear(Se)}},getReversed:function(){return Q},setTest:function(Ie){if(Ie)_e(e.DEPTH_TEST);else yt(e.DEPTH_TEST)},setMask:function(Ie){if(te!==Ie&&!I)e.depthMask(Ie),te=Ie},setFunc:function(Ie){if(Q)Ie=Vf[Ie];if(le!==Ie){switch(Ie){case mf:e.depthFunc(e.NEVER);break;case gf:e.depthFunc(e.ALWAYS);break;case _f:e.depthFunc(e.LESS);break;case Xc:e.depthFunc(e.LEQUAL);break;case xf:e.depthFunc(e.EQUAL);break;case vf:e.depthFunc(e.GEQUAL);break;case yf:e.depthFunc(e.GREATER);break;case Sf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=Ie}},setLocked:function(Ie){I=Ie},setClear:function(Ie){if(Ee!==Ie){if(Ee=Ie,Q)Ie=1-Ie;e.clearDepth(Ie)}},reset:function(){I=!1,te=null,le=null,Ee=null,Q=!1}}}function s(){let I=!1,Q=null,te=null,le=null,Ee=null,Ie=null,Oe=null,Se=null,lt=null;return{setTest:function(We){if(!I)if(We)_e(e.STENCIL_TEST);else yt(e.STENCIL_TEST)},setMask:function(We){if(Q!==We&&!I)e.stencilMask(We),Q=We},setFunc:function(We,Re,nt){if(te!==We||le!==Re||Ee!==nt)e.stencilFunc(We,Re,nt),te=We,le=Re,Ee=nt},setOp:function(We,Re,nt){if(Ie!==We||Oe!==Re||Se!==nt)e.stencilOp(We,Re,nt),Ie=We,Oe=Re,Se=nt},setLocked:function(We){I=We},setClear:function(We){if(lt!==We)e.clearStencil(We),lt=We},reset:function(){I=!1,Q=null,te=null,le=null,Ee=null,Ie=null,Oe=null,Se=null,lt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},g=new WeakMap,_=[],S=null,f=!1,m=null,E=null,A=null,w=null,C=null,R=null,p=null,M=new Qe(0,0,0),L=0,B=!1,F=null,X=null,z=null,O=null,K=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,Z=e.getParameter(e.VERSION);if(Z.indexOf("WebGL")!==-1)se=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=se>=1;else if(Z.indexOf("OpenGL ES")!==-1)se=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=se>=2;let j=null,Ne={},Ce=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),he=new Vt().fromArray(Ce),me=new Vt().fromArray(ie);function ye(I,Q,te,le){let Ee=new Uint8Array(4),Ie=e.createTexture();e.bindTexture(I,Ie),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Oe=0;Oe<te;Oe++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(Q,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Ee);else e.texImage2D(Q+Oe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ee);return Ie}let Xe={};Xe[e.TEXTURE_2D]=ye(e.TEXTURE_2D,e.TEXTURE_2D,1),Xe[e.TEXTURE_CUBE_MAP]=ye(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[e.TEXTURE_2D_ARRAY]=ye(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Xe[e.TEXTURE_3D]=ye(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(e.DEPTH_TEST),a.setFunc(Xc),qe(!1),He(Hc),_e(e.CULL_FACE),Te(Gi);function _e(I){if(u[I]!==!0)e.enable(I),u[I]=!0}function yt(I){if(u[I]!==!1)e.disable(I),u[I]=!1}function G(I,Q){if(I===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===Q&&h[e.READ_FRAMEBUFFER]===Q)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Q),h[e.DRAW_FRAMEBUFFER]=Q,h[e.READ_FRAMEBUFFER]=Q,!0}if(h[I]===Q)return!1;return e.bindFramebuffer(I,Q),h[I]=Q,!0}function Ue(I){if(I===e.FRAMEBUFFER)I=e.DRAW_FRAMEBUFFER;return h[I]||null}function $e(I,Q){let te=_,le=!1;if(I){if(te=g.get(Q),te===void 0)te=[],g.set(Q,te);let Ee=I.textures;if(te.length!==Ee.length||te[0]!==e.COLOR_ATTACHMENT0){for(let Ie=0,Oe=Ee.length;Ie<Oe;Ie++)te[Ie]=e.COLOR_ATTACHMENT0+Ie;te.length=Ee.length,le=!0}}else if(te[0]!==e.BACK)te[0]=e.BACK,le=!0;if(le)e.drawBuffers(te)}function re(I){if(S!==I)return e.useProgram(I),S=I,!0;return!1}let fe={[Sr]:e.FUNC_ADD,[Jd]:e.FUNC_SUBTRACT,[$d]:e.FUNC_REVERSE_SUBTRACT};fe[Kd]=e.MIN,fe[Qd]=e.MAX;let xe={[jd]:e.ZERO,[ef]:e.ONE,[tf]:e.SRC_COLOR,[sf]:e.SRC_ALPHA,[hf]:e.SRC_ALPHA_SATURATE,[lf]:e.DST_COLOR,[af]:e.DST_ALPHA,[nf]:e.ONE_MINUS_SRC_COLOR,[rf]:e.ONE_MINUS_SRC_ALPHA,[cf]:e.ONE_MINUS_DST_COLOR,[of]:e.ONE_MINUS_DST_ALPHA,[uf]:e.CONSTANT_COLOR,[df]:e.ONE_MINUS_CONSTANT_COLOR,[ff]:e.CONSTANT_ALPHA,[pf]:e.ONE_MINUS_CONSTANT_ALPHA};function Te(I,Q,te,le,Ee,Ie,Oe,Se,lt,We){if(I===Gi){if(f===!0)yt(e.BLEND),f=!1;return}if(f===!1)_e(e.BLEND),f=!0;if(I!==Zd){if(I!==m||We!==B){if(E!==Sr||C!==Sr)e.blendEquation(e.FUNC_ADD),E=Sr,C=Sr;if(We)switch(I){case ga:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Zt:e.blendFunc(e.ONE,e.ONE);break;case Wc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Vc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:it("WebGLState: Invalid blending: ",I);break}else switch(I){case ga:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Zt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wc:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",I);break}A=null,w=null,R=null,p=null,M.set(0,0,0),L=0,m=I,B=We}return}if(Ee=Ee||Q,Ie=Ie||te,Oe=Oe||le,Q!==E||Ee!==C)e.blendEquationSeparate(fe[Q],fe[Ee]),E=Q,C=Ee;if(te!==A||le!==w||Ie!==R||Oe!==p)e.blendFuncSeparate(xe[te],xe[le],xe[Ie],xe[Oe]),A=te,w=le,R=Ie,p=Oe;if(Se.equals(M)===!1||lt!==L)e.blendColor(Se.r,Se.g,Se.b,lt),M.copy(Se),L=lt;m=I,B=!1}function Pe(I,Q){I.side===Bn?yt(e.CULL_FACE):_e(e.CULL_FACE);let te=I.side===Sn;if(Q)te=!te;qe(te),I.blending===ga&&I.transparent===!1?Te(Gi):Te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;if(o.setTest(le),le)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);ht(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):yt(e.SAMPLE_ALPHA_TO_COVERAGE)}function qe(I){if(F!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);F=I}}function He(I){if(I!==Xd){if(_e(e.CULL_FACE),I!==X)if(I===Hc)e.cullFace(e.BACK);else if(I===qd)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else yt(e.CULL_FACE);X=I}function ft(I){if(I!==z){if(V)e.lineWidth(I);z=I}}function ht(I,Q,te){if(I){if(_e(e.POLYGON_OFFSET_FILL),O!==Q||K!==te){if(O=Q,K=te,a.getReversed())Q=-Q,te=-te;e.polygonOffset(Q,te)}}else yt(e.POLYGON_OFFSET_FILL)}function at(I){if(I)_e(e.SCISSOR_TEST);else yt(e.SCISSOR_TEST)}function U(I){if(I===void 0)I=e.TEXTURE0+ne-1;if(j!==I)e.activeTexture(I),j=I}function en(I,Q,te){if(te===void 0)if(j===null)te=e.TEXTURE0+ne-1;else te=j;let le=Ne[te];if(le===void 0)le={type:void 0,texture:void 0},Ne[te]=le;if(le.type!==I||le.texture!==Q){if(j!==te)e.activeTexture(te),j=te;e.bindTexture(I,Q||Xe[I]),le.type=I,le.texture=Q}}function je(){let I=Ne[j];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function At(){try{e.compressedTexImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function ue(){try{e.compressedTexImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function It(){try{e.texSubImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function et(){try{e.texSubImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function tt(){try{e.compressedTexSubImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function Jt(){try{e.compressedTexSubImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function T(){try{e.texStorage2D(...arguments)}catch(I){it("WebGLState:",I)}}function v(){try{e.texStorage3D(...arguments)}catch(I){it("WebGLState:",I)}}function H(){try{e.texImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function oe(){try{e.texImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function ae(I){if(d[I]!==void 0)return d[I];else return e.getParameter(I)}function ge(I,Q){if(d[I]!==Q)e.pixelStorei(I,Q),d[I]=Q}function we(I){if(he.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),he.copy(I)}function J(I){if(me.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),me.copy(I)}function ee(I,Q){let te=c.get(Q);if(te===void 0)te=new WeakMap,c.set(Q,te);let le=te.get(I);if(le===void 0)le=e.getUniformBlockIndex(Q,I.name),e.uniformBlockBinding(Q,le,le),te.set(I,le)}function Me(I,Q,te){let Ee=c.get(Q).get(I);if(l[Ee]!==te)e.bindBufferBase(e.UNIFORM_BUFFER,Ee,te),l[Ee]=te}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,Ne={},h={},l={},g=new WeakMap,_=[],S=null,f=!1,m=null,E=null,A=null,w=null,C=null,R=null,p=null,M=new Qe(0,0,0),L=0,B=!1,F=null,X=null,z=null,O=null,K=null,he.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:yt,bindFramebuffer:G,getBoundFramebuffer:Ue,drawBuffers:$e,useProgram:re,setBlending:Te,setMaterial:Pe,setFlipSided:qe,setCullFace:He,setLineWidth:ft,setPolygonOffset:ht,setScissorTest:at,activeTexture:U,bindTexture:en,unbindTexture:je,compressedTexImage2D:At,compressedTexImage3D:ue,texImage2D:H,texImage3D:oe,pixelStorei:ge,getParameter:ae,updateUBOMapping:ee,uniformBlockBinding:Me,texStorage2D:T,texStorage3D:v,texSubImage2D:It,texSubImage3D:et,compressedTexSubImage2D:tt,compressedTexSubImage3D:Jt,scissor:we,viewport:J,reset:Fe}}function sy(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,d=new Set,h,g=new WeakMap,_=new Set,S=new FinalizationRegistry((T)=>_.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function m(T,v){return f?new OffscreenCanvas(T,v):ua("canvas")}function E(T,v,H){let oe=1,ae=Jt(T);if(ae.width>H||ae.height>H)oe=H/Math.max(ae.width,ae.height);if(oe<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ge=Math.floor(oe*ae.width),we=Math.floor(oe*ae.height);if(h===void 0)h=m(ge,we);let J=v?m(ge,we):h;return J.width=ge,J.height=we,J.getContext("2d").drawImage(T,0,0,ge,we),st("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ge+"x"+we+")."),J}else{if("data"in T)st("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return T}return T}function A(T){if(T.type===wi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function w(T){e.generateMipmap(T)}function C(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function R(T,v,H,oe,ae,ge=!1){if(T!==null){if(e[T]!==void 0)return e[T];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let we;if(oe){if(we=t.get("EXT_texture_norm16"),!we)st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J=v;if(v===e.RED){if(H===e.FLOAT)J=e.R32F;if(H===e.HALF_FLOAT)J=e.R16F;if(H===e.UNSIGNED_BYTE)J=e.R8;if(H===e.UNSIGNED_SHORT&&we)J=we.R16_EXT;if(H===e.SHORT&&we)J=we.R16_SNORM_EXT}if(v===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.R8UI;if(H===e.UNSIGNED_SHORT)J=e.R16UI;if(H===e.UNSIGNED_INT)J=e.R32UI;if(H===e.BYTE)J=e.R8I;if(H===e.SHORT)J=e.R16I;if(H===e.INT)J=e.R32I}if(v===e.RG){if(H===e.FLOAT)J=e.RG32F;if(H===e.HALF_FLOAT)J=e.RG16F;if(H===e.UNSIGNED_BYTE)J=e.RG8;if(H===e.UNSIGNED_SHORT&&we)J=we.RG16_EXT;if(H===e.SHORT&&we)J=we.RG16_SNORM_EXT}if(v===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RG8UI;if(H===e.UNSIGNED_SHORT)J=e.RG16UI;if(H===e.UNSIGNED_INT)J=e.RG32UI;if(H===e.BYTE)J=e.RG8I;if(H===e.SHORT)J=e.RG16I;if(H===e.INT)J=e.RG32I}if(v===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RGB8UI;if(H===e.UNSIGNED_SHORT)J=e.RGB16UI;if(H===e.UNSIGNED_INT)J=e.RGB32UI;if(H===e.BYTE)J=e.RGB8I;if(H===e.SHORT)J=e.RGB16I;if(H===e.INT)J=e.RGB32I}if(v===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(H===e.UNSIGNED_INT)J=e.RGBA32UI;if(H===e.BYTE)J=e.RGBA8I;if(H===e.SHORT)J=e.RGBA16I;if(H===e.INT)J=e.RGBA32I}if(v===e.RGB){if(H===e.UNSIGNED_SHORT&&we)J=we.RGB16_EXT;if(H===e.SHORT&&we)J=we.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(v===e.RGBA){let ee=ge?Ph:wt.getTransfer(ae);if(H===e.FLOAT)J=e.RGBA32F;if(H===e.HALF_FLOAT)J=e.RGBA16F;if(H===e.UNSIGNED_BYTE)J=ee===Ut?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&we)J=we.RGBA16_EXT;if(H===e.SHORT&&we)J=we.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function p(T,v){let H;if(T){if(v===null||v===ls||v===Is)H=e.DEPTH24_STENCIL8;else if(v===wi)H=e.DEPTH32F_STENCIL8;else if(v===Ta)H=e.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===ls||v===Is)H=e.DEPTH_COMPONENT24;else if(v===wi)H=e.DEPTH_COMPONENT32F;else if(v===Ta)H=e.DEPTH_COMPONENT16;return H}function M(T,v){if(A(T)===!0||T.isFramebufferTexture&&T.minFilter!==qn&&T.minFilter!==zn)return Math.log2(Math.max(v.width,v.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return v.mipmaps.length;else return 1}function L(T){let v=new WeakRef(T);i.get(T).__ref=v,_.add(v),S.register(T,v,v)}function B(T){let v=i.get(T).__ref;if(v===void 0)return;_.delete(v),S.unregister(v)}function F(T){z(T.target)}function X(T){O(T.target)}function z(T){if(T.removeEventListener("dispose",F),B(T),ne(T),T.isVideoTexture)u.delete(T);if(T.isHTMLTexture)d.delete(T)}function O(T){T.removeEventListener("dispose",X),B(T),se(T)}function K(){for(let T of _){let v=T.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)O(v);else z(v)}_.clear(),d.clear()}function ne(T){let v=i.get(T);if(v.__webglInit===void 0)return;let H=T.source,oe=g.get(H);if(oe){let ae=oe[v.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)V(T);if(Object.keys(oe).length===0)g.delete(H)}i.remove(T)}function V(T){let v=i.get(T);e.deleteTexture(v.__webglTexture);let H=T.source,oe=g.get(H);delete oe[v.__cacheKey],a.memory.textures--}function se(T){let v=i.get(T);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T)z(H);if(T.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(v.__webglFramebuffer[ae]))for(let ge=0;ge<v.__webglFramebuffer[ae].length;ge++)e.deleteFramebuffer(v.__webglFramebuffer[ae][ge]);else e.deleteFramebuffer(v.__webglFramebuffer[ae]);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer[ae])}else{if(Array.isArray(v.__webglFramebuffer))for(let ae=0;ae<v.__webglFramebuffer.length;ae++)e.deleteFramebuffer(v.__webglFramebuffer[ae]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)e.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let ae=0;ae<v.__webglColorRenderbuffer.length;ae++)if(v.__webglColorRenderbuffer[ae])e.deleteRenderbuffer(v.__webglColorRenderbuffer[ae])}if(v.__webglDepthRenderbuffer)e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let oe=T.textures;for(let ae=0,ge=oe.length;ae<ge;ae++){let we=i.get(oe[ae]);if(we.__webglTexture)e.deleteTexture(we.__webglTexture),a.memory.textures--;i.remove(oe[ae])}i.remove(T)}let Z=0;function j(){Z=0}function Ne(){return Z}function Ce(T){Z=T}function ie(){let T=Z;if(T>=s.maxTextures)st("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,T}function he(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function me(T,v){let H=i.get(T);if(T.isVideoTexture)et(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let oe=T.image;if(oe===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(H,T,v);return}}else if(T.isExternalTexture)H.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+v)}function ye(T,v){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Te(H,T,v);return}else if(T.isExternalTexture)H.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+v)}function Xe(T,v){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Te(H,T,v);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+v)}function _e(T,v){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Pe(H,T,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+v)}let yt={[Tf]:e.REPEAT,[Ko]:e.CLAMP_TO_EDGE,[Af]:e.MIRRORED_REPEAT},G={[qn]:e.NEAREST,[Qo]:e.NEAREST_MIPMAP_NEAREST,[qc]:e.NEAREST_MIPMAP_LINEAR,[zn]:e.LINEAR,[Ef]:e.LINEAR_MIPMAP_NEAREST,[Mr]:e.LINEAR_MIPMAP_LINEAR},Ue={[Ff]:e.NEVER,[Nh]:e.ALWAYS,[Of]:e.LESS,[Lh]:e.LEQUAL,[Bf]:e.EQUAL,[Dh]:e.GEQUAL,[zf]:e.GREATER,[kf]:e.NOTEQUAL};function $e(T,v){let{magFilter:H,minFilter:oe}=v;if(v.type===wi&&v.format!==Ps&&v.format!==Wi&&t.has("OES_texture_float_linear")===!1){if(H!==qn||oe!==qn&&oe!==Qo)jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");H=qn,oe=oe!==qn&&oe!==zn&&v.mipmaps.length>0?Qo:qn}if(e.texParameteri(T,e.TEXTURE_WRAP_S,yt[v.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,yt[v.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,yt[v.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,G[H]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,G[oe]),v.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===qn)return;if(v.minFilter!==qc&&v.minFilter!==Mr)return;if(v.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function re(T,v){let H=!1;if(T.__webglInit===void 0)T.__webglInit=!0,v.addEventListener("dispose",F),L(v);let oe=v.source,ae=g.get(oe);if(ae===void 0)ae={},g.set(oe,ae);let ge=he(v);if(ge!==T.__cacheKey){if(ae[ge]===void 0)ae[ge]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0;ae[ge].usedTimes++;let we=ae[T.__cacheKey];if(we!==void 0){if(ae[T.__cacheKey].usedTimes--,we.usedTimes===0)V(v)}T.__cacheKey=ge,T.__webglTexture=ae[ge].texture}return H}function fe(T,v,H){return Math.floor(Math.floor(T/H)/v)}function xe(T,v,H,oe){let ge=T.updateRanges;if(ge.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,H,oe,v.data);else{ge.sort((Fe,I)=>Fe.start-I.start);let we=0;for(let Fe=1;Fe<ge.length;Fe++){let I=ge[we],Q=ge[Fe],te=I.start+I.count,le=fe(Q.start,v.width,4),Ee=fe(I.start,v.width,4);if(Q.start<=te+1&&le===Ee&&fe(Q.start+Q.count-1,v.width,4)===le)I.count=Math.max(I.count,Q.start+Q.count-I.start);else++we,ge[we]=Q}ge.length=we+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),ee=n.getParameter(e.UNPACK_SKIP_PIXELS),Me=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let Fe=0,I=ge.length;Fe<I;Fe++){let Q=ge[Fe],te=Math.floor(Q.start/4),le=Math.ceil(Q.count/4),Ee=te%v.width,Ie=Math.floor(te/v.width),Oe=le,Se=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ie),n.texSubImage2D(e.TEXTURE_2D,0,Ee,Ie,Oe,1,H,oe,v.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,Me)}}function Te(T,v,H){let oe=e.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)oe=e.TEXTURE_2D_ARRAY;if(v.isData3DTexture)oe=e.TEXTURE_3D;let ae=re(T,v),ge=v.source;n.bindTexture(oe,T.__webglTexture,e.TEXTURE0+H);let we=i.get(ge);if(ge.version!==we.__version||ae===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Se=wt.getPrimaries(wt.workingColorSpace),lt=v.colorSpace===Ds?null:wt.getPrimaries(v.colorSpace),We=v.colorSpace===Ds||Se===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=E(v.image,!1,s.maxTextureSize);ee=tt(v,ee);let Me=r.convert(v.format,v.colorSpace),Fe=r.convert(v.type),I=R(v.internalFormat,Me,Fe,v.normalized,v.colorSpace,v.isVideoTexture);$e(oe,v);let Q,te=v.mipmaps,le=v.isVideoTexture!==!0,Ee=we.__version===void 0||ae===!0,Ie=ge.dataReady,Oe=M(v,ee);if(v.isDepthTexture){if(I=p(v.format===Wi,v.type),Ee)if(le)n.texStorage2D(e.TEXTURE_2D,1,I,ee.width,ee.height);else n.texImage2D(e.TEXTURE_2D,0,I,ee.width,ee.height,0,Me,Fe,null)}else if(v.isDataTexture)if(te.length>0){if(le&&Ee)n.texStorage2D(e.TEXTURE_2D,Oe,I,te[0].width,te[0].height);for(let Se=0,lt=te.length;Se<lt;Se++)if(Q=te[Se],le){if(Ie)n.texSubImage2D(e.TEXTURE_2D,Se,0,0,Q.width,Q.height,Me,Fe,Q.data)}else n.texImage2D(e.TEXTURE_2D,Se,I,Q.width,Q.height,0,Me,Fe,Q.data);v.generateMipmaps=!1}else if(le){if(Ee)n.texStorage2D(e.TEXTURE_2D,Oe,I,ee.width,ee.height);if(Ie)xe(v,ee,Me,Fe)}else n.texImage2D(e.TEXTURE_2D,0,I,ee.width,ee.height,0,Me,Fe,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(le&&Ee)n.texStorage3D(e.TEXTURE_2D_ARRAY,Oe,I,te[0].width,te[0].height,ee.depth);for(let Se=0,lt=te.length;Se<lt;Se++)if(Q=te[Se],v.format!==Hi)if(Me!==null)if(le){if(Ie)if(v.layerUpdates.size>0){let We=pu(Q.width,Q.height,v.format,v.type);for(let Re of v.layerUpdates){let nt=Q.data.subarray(Re*We/Q.data.BYTES_PER_ELEMENT,(Re+1)*We/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,Re,Q.width,Q.height,1,Me,nt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,Q.width,Q.height,ee.depth,Me,Q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Se,I,Q.width,Q.height,ee.depth,0,Q.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(Ie)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,Q.width,Q.height,ee.depth,Me,Fe,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Se,I,Q.width,Q.height,ee.depth,0,Me,Fe,Q.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(le&&Ee)n.texStorage2D(e.TEXTURE_2D,Oe,I,te[0].width,te[0].height);for(let Se=0,lt=te.length;Se<lt;Se++)if(Q=te[Se],v.format!==Hi)if(Me!==null)if(le){if(Ie)n.compressedTexSubImage2D(e.TEXTURE_2D,Se,0,0,Q.width,Q.height,Me,Q.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Se,I,Q.width,Q.height,0,Q.data);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(Ie)n.texSubImage2D(e.TEXTURE_2D,Se,0,0,Q.width,Q.height,Me,Fe,Q.data)}else n.texImage2D(e.TEXTURE_2D,Se,I,Q.width,Q.height,0,Me,Fe,Q.data)}else if(v.isDataArrayTexture)if(le){if(Ee)n.texStorage3D(e.TEXTURE_2D_ARRAY,Oe,I,ee.width,ee.height,ee.depth);if(Ie)if(v.layerUpdates.size>0){let Se=pu(ee.width,ee.height,v.format,v.type);for(let lt of v.layerUpdates){let We=ee.data.subarray(lt*Se/ee.data.BYTES_PER_ELEMENT,(lt+1)*Se/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,lt,ee.width,ee.height,1,Me,Fe,We)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Me,Fe,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,ee.width,ee.height,ee.depth,0,Me,Fe,ee.data);else if(v.isData3DTexture)if(le){if(Ee)n.texStorage3D(e.TEXTURE_3D,Oe,I,ee.width,ee.height,ee.depth);if(Ie)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Me,Fe,ee.data)}else n.texImage3D(e.TEXTURE_3D,0,I,ee.width,ee.height,ee.depth,0,Me,Fe,ee.data);else if(v.isFramebufferTexture){if(Ee)if(le)n.texStorage2D(e.TEXTURE_2D,Oe,I,ee.width,ee.height);else{let Se=ee.width,lt=ee.height;for(let We=0;We<Oe;We++)n.texImage2D(e.TEXTURE_2D,We,I,Se,lt,0,Me,Fe,null),Se>>=1,lt>>=1}}else if(v.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let Se=e.canvas;if(Se.getAttribute("content")!=="drawable")Se.setAttribute("content","drawable");if(!ee.hasAttribute("drawable"))ee.setAttribute("drawable","");if(ee.parentNode!==Se){Se.appendChild(ee),d.add(v),Se.onpaint=(nt)=>{let Gt=nt.changedElements;for(let wn of d)if(Gt.includes(wn.image))wn.needsUpdate=!0},Se.requestPaint();return}let lt;try{lt=Se.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;Se.requestPaint();return}let We=Math.ceil(lt.width),Re=Math.ceil(lt.height);if(We===0||Re===0)return;if(Ee||T.__width!==We||T.__height!==Re)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,We,Re,0,e.RGBA,e.UNSIGNED_BYTE,null),T.__width=We,T.__height=Re;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:We,height:Re}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(te.length>0){if(le&&Ee){let Se=Jt(te[0]);n.texStorage2D(e.TEXTURE_2D,Oe,I,Se.width,Se.height)}for(let Se=0,lt=te.length;Se<lt;Se++)if(Q=te[Se],le){if(Ie)n.texSubImage2D(e.TEXTURE_2D,Se,0,0,Me,Fe,Q)}else n.texImage2D(e.TEXTURE_2D,Se,I,Me,Fe,Q);v.generateMipmaps=!1}else if(le){if(Ee){let Se=Jt(ee);n.texStorage2D(e.TEXTURE_2D,Oe,I,Se.width,Se.height)}if(Ie)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Me,Fe,ee)}else n.texImage2D(e.TEXTURE_2D,0,I,Me,Fe,ee);if(A(v)&&v.mipmapsAutoUpdate===!0)w(oe);if(we.__version=ge.version,v.onUpdate)v.onUpdate(v)}T.__version=v.version}function Pe(T,v,H){if(v.image.length!==6)return;let oe=re(T,v),ae=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+H);let ge=i.get(ae);if(ae.version!==ge.__version||oe===!0){n.activeTexture(e.TEXTURE0+H);let we=wt.getPrimaries(wt.workingColorSpace),J=v.colorSpace===Ds?null:wt.getPrimaries(v.colorSpace),ee=v.colorSpace===Ds||we===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Me=v.isCompressedTexture||v.image[0].isCompressedTexture,Fe=v.image[0]&&v.image[0].isDataTexture,I=[];for(let Re=0;Re<6;Re++){if(!Me&&!Fe)I[Re]=E(v.image[Re],!0,s.maxCubemapSize);else I[Re]=Fe?v.image[Re].image:v.image[Re];I[Re]=tt(v,I[Re])}let Q=I[0],te=r.convert(v.format,v.colorSpace),le=r.convert(v.type),Ee=R(v.internalFormat,te,le,v.normalized,v.colorSpace),Ie=v.isVideoTexture!==!0,Oe=ge.__version===void 0||oe===!0,Se=ae.dataReady,lt=M(v,Q);$e(e.TEXTURE_CUBE_MAP,v);let We;if(v.isDepthTexture){if(Ee=p(v.format===Wi,v.type),Oe)if(Ie)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ee,Q.width,Q.height);else for(let Re=0;Re<6;Re++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,Q.width,Q.height,0,te,le,null)}else if(Me){if(Ie&&Oe)n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Ee,Q.width,Q.height);for(let Re=0;Re<6;Re++){We=I[Re].mipmaps;for(let nt=0;nt<We.length;nt++){let Gt=We[nt];if(v.format!==Hi)if(te!==null)if(Ie){if(Se)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Gt.width,Gt.height,te,Gt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,Ee,Gt.width,Gt.height,0,Gt.data);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ie){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Gt.width,Gt.height,te,le,Gt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,Ee,Gt.width,Gt.height,0,te,le,Gt.data)}}}else{if(We=v.mipmaps,Ie&&Oe){if(We.length>0)lt++;let Re=Jt(I[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Ee,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Fe){if(Ie){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,I[Re].width,I[Re].height,te,le,I[Re].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,I[Re].width,I[Re].height,0,te,le,I[Re].data);for(let nt=0;nt<We.length;nt++){let wn=We[nt].image[Re].image;if(Ie){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,wn.width,wn.height,te,le,wn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,Ee,wn.width,wn.height,0,te,le,wn.data)}}else{if(Ie){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,te,le,I[Re])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,te,le,I[Re]);for(let nt=0;nt<We.length;nt++){let Gt=We[nt];if(Ie){if(Se)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,te,le,Gt.image[Re])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,Ee,te,le,Gt.image[Re])}}}if(A(v)&&v.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(ge.__version=ae.version,v.onUpdate)v.onUpdate(v)}T.__version=v.version}function qe(T,v,H,oe,ae,ge){let we=r.convert(H.format,H.colorSpace),J=r.convert(H.type),ee=R(H.internalFormat,we,J,H.normalized,H.colorSpace),Me=i.get(v),Fe=i.get(H);if(Fe.__renderTarget=v,!Me.__hasExternalTextures){let I=Math.max(1,v.width>>ge),Q=Math.max(1,v.height>>ge);if(ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY)n.texImage3D(ae,ge,ee,I,Q,v.depth,0,we,J,null);else n.texImage2D(ae,ge,ee,I,Q,0,we,J,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),It(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,ae,Fe.__webglTexture,0,ue(v));else if(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,oe,ae,Fe.__webglTexture,ge);n.bindFramebuffer(e.FRAMEBUFFER,null)}function He(T,v,H){if(e.bindRenderbuffer(e.RENDERBUFFER,T),v.depthBuffer){let oe=v.depthTexture,ae=oe&&oe.isDepthTexture?oe.type:null,ge=p(v.stencilBuffer,ae),we=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(It(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(v),ge,v.width,v.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(v),ge,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,ge,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,we,e.RENDERBUFFER,T)}else{let oe=v.textures;for(let ae=0;ae<oe.length;ae++){let ge=oe[ae],we=r.convert(ge.format,ge.colorSpace),J=r.convert(ge.type),ee=R(ge.internalFormat,we,J,ge.normalized,ge.colorSpace);if(It(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(v),ee,v.width,v.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(v),ee,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,ee,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ft(T,v,H){let oe=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(v.depthTexture);ae.__renderTarget=v;let ge=oe?v.depthTexture.image[0]:v.depthTexture.image;if(!ae.__webglTexture||ge.width!==v.width||ge.height!==v.height)ge.width=v.width,ge.height=v.height,v.depthTexture.needsUpdate=!0;if(oe)_e(v.depthTexture,0);else me(v.depthTexture,0);let we=ae.__webglTexture,J=ue(v),ee=oe?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,Me=v.depthTexture.format===Wi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ps)if(It(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,ee,we,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,Me,ee,we,0);else if(v.depthTexture.format===Wi)if(It(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,ee,we,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,Me,ee,we,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(T){let v=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let oe=T.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(oe){let ae=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,oe.removeEventListener("dispose",ae)};oe.addEventListener("dispose",ae),v.__depthDisposeCallback=ae}v.__boundDepthTexture=oe}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)ft(v.__webglFramebuffer[oe],T,oe);else if(T.texture.mipmaps.length>0)ft(v.__webglFramebuffer[0],T,0);else ft(v.__webglFramebuffer,T,0);else if(H){v.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[oe]),v.__webglDepthbuffer[oe]===void 0)v.__webglDepthbuffer[oe]=e.createRenderbuffer(),He(v.__webglDepthbuffer[oe],T,!1);else{let ae=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,ge)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),He(v.__webglDepthbuffer,T,!1);else{let ae=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,ge)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function at(T,v,H){let oe=i.get(T);if(v!==void 0)qe(oe.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)ht(T)}function U(T){let v=T.texture,H=i.get(T),oe=i.get(v);T.addEventListener("dispose",X),L(T);let ae=T.textures,ge=T.isWebGLCubeRenderTarget===!0,we=ae.length>1;if(!we){if(oe.__webglTexture===void 0)oe.__webglTexture=e.createTexture();oe.__version=v.version,a.memory.textures++}if(ge){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let ee=0;ee<v.mipmaps.length;ee++)H.__webglFramebuffer[J][ee]=e.createFramebuffer()}else H.__webglFramebuffer[J]=e.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)H.__webglFramebuffer[J]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(we)for(let J=0,ee=ae.length;J<ee;J++){let Me=i.get(ae[J]);if(Me.__webglTexture===void 0)Me.__webglTexture=e.createTexture(),a.memory.textures++}if(T.samples>0&&It(T)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ae.length;J++){let ee=ae[J];H.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let Me=r.convert(ee.format,ee.colorSpace),Fe=r.convert(ee.type),I=R(ee.internalFormat,Me,Fe,ee.normalized,ee.colorSpace,T.isXRRenderTarget===!0),Q=ue(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,I,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,H.__webglColorRenderbuffer[J])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),He(H.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){n.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),$e(e.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)qe(H.__webglFramebuffer[J][ee],T,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else qe(H.__webglFramebuffer[J],T,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);if(A(v))w(e.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(we){for(let J=0,ee=ae.length;J<ee;J++){let Me=ae[J],Fe=i.get(Me),I=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)I=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(I,Fe.__webglTexture),$e(I,Me),qe(H.__webglFramebuffer,T,Me,e.COLOR_ATTACHMENT0+J,I,0),A(Me))w(I)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)J=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(J,oe.__webglTexture),$e(J,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)qe(H.__webglFramebuffer[ee],T,v,e.COLOR_ATTACHMENT0,J,ee);else qe(H.__webglFramebuffer,T,v,e.COLOR_ATTACHMENT0,J,0);if(A(v))w(J);else if(v.mipmaps.length>0)e.texParameteri(J,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)ht(T)}function en(T){let v=T.textures;for(let H=0,oe=v.length;H<oe;H++){let ae=v[H];if(A(ae)&&ae.mipmapsAutoUpdate===!0){let ge=C(T),we=i.get(ae).__webglTexture;n.bindTexture(ge,we),w(ge),n.unbindTexture()}}}let je=[];function At(T){if(T.samples>0){if(It(T)===!1){let{textures:v,width:H,height:oe}=T,ae=e.COLOR_BUFFER_BIT,ge=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,we=i.get(T),J=v.length>1;if(J)for(let Me=0;Me<v.length;Me++)n.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Me=0;Me<v.length;Me++){if(T.resolveDepthBuffer){if(T.depthBuffer)ae|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)ae|=e.STENCIL_BUFFER_BIT}if(J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);let Fe=i.get(v[Me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Fe,0)}if(e.blitFramebuffer(0,0,H,oe,0,0,H,oe,ae,e.NEAREST),l===!0){if(je.length=0,je.push(e.COLOR_ATTACHMENT0+Me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)je.push(ge);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let Me=0;Me<v.length;Me++){n.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);let Fe=i.get(v[Me]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.TEXTURE_2D,Fe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function ue(T){return Math.min(s.maxSamples,T.samples)}function It(T){let v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function et(T){let v=a.render.frame;if(u.get(T)!==v)u.set(T,v),T.update()}function tt(T,v){let{colorSpace:H,format:oe,type:ae}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return v;if(H!==Ih&&H!==Ds)if(wt.getTransfer(H)===Ut){if(oe!==Hi||ae!==hi)st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else it("WebGLTextures: Unsupported texture color space:",H);return v}function Jt(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=ie,this.resetTextureUnits=j,this.getTextureUnits=Ne,this.setTextureUnits=Ce,this.setTexture2D=me,this.setTexture2DArray=ye,this.setTexture3D=Xe,this.setTextureCube=_e,this.rebindTextures=at,this.setupRenderTarget=U,this.updateRenderTargetMipmap=en,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=It,this.dispose=K}function ry(e,t){function n(i,s=Ds){let r,a=wt.getTransfer(s);if(i===hi)return e.UNSIGNED_BYTE;if(i===Zc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===If)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Pf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rf)return e.BYTE;if(i===Cf)return e.SHORT;if(i===Ta)return e.UNSIGNED_SHORT;if(i===Yc)return e.INT;if(i===ls)return e.UNSIGNED_INT;if(i===wi)return e.FLOAT;if(i===mn)return e.HALF_FLOAT;if(i===Lf)return e.ALPHA;if(i===Df)return e.RGB;if(i===Hi)return e.RGBA;if(i===Ps)return e.DEPTH_COMPONENT;if(i===Wi)return e.DEPTH_STENCIL;if(i===Nf)return e.RED;if(i===$c)return e.RED_INTEGER;if(i===Ls)return e.RG;if(i===Kc)return e.RG_INTEGER;if(i===Qc)return e.RGBA_INTEGER;if(i===jo||i===el||i===tl||i===nl)if(a===Ut)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===eh||i===th||i===nh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ih||i===sh||i===rh||i===ah||i===oh||i===il||i===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ih||i===sh)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return r.COMPRESSED_R11_EAC;if(i===oh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===il)return r.COMPRESSED_RG11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===xh||i===vh||i===yh||i===Sh||i===Mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ch)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bh||i===wh||i===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bh)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Eh||i===sl||i===Rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Is)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`;class kp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gl(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Xt(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gp extends Vi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,d=null,h=null,g=null,_=typeof XRWebGLBinding<"u",S=new kp,f={},m=t.getContextAttributes(),E=null,A=null,w=[],C=[],R=new ce,p=null,M=null,L=new Pn;L.viewport=new Vt;let B=new Pn;B.viewport=new Vt;let F=[L,B],X=new uu,z=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let he=w[ie];if(he===void 0)he=new Ca,w[ie]=he;return he.getTargetRaySpace()},this.getControllerGrip=function(ie){let he=w[ie];if(he===void 0)he=new Ca,w[ie]=he;return he.getGripSpace()},this.getHand=function(ie){let he=w[ie];if(he===void 0)he=new Ca,w[ie]=he;return he.getHandSpace()};function K(ie){let he=C.indexOf(ie.inputSource);if(he===-1)return;let me=w[he];if(me!==void 0)me.update(ie.inputSource,ie.frame,l||r),me.dispatchEvent({type:ie.type,data:ie.inputSource})}function ne(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",V);for(let ie=0;ie<w.length;ie++){let he=C[ie];if(he===null)continue;C[ie]=null,w[ie].disconnect(he)}z=null,O=null,S.reset();for(let ie in f)delete f[ie];if(e.setRenderTarget(E),h=null,d=null,u=null,i=null,A=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(R.width,R.height,!1),M!==null){let ie=M.camera;ie.fov=M.fov,ie.zoom=M.zoom,ie.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){if(s=ie,n.isPresenting===!0)st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){if(a=ie,n.isPresenting===!0)st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&_)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0)await t.makeXRCompatible();if(p=e.getPixelRatio(),e.getSize(R),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),A=new ln(h.framebufferWidth,h.framebufferHeight,{format:Hi,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let me=null,ye=null,Xe=null;if(m.depth)Xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?Wi:Ps,ye=m.stencil?Is:ls;let _e={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new ln(d.textureWidth,d.textureHeight,{format:Hi,type:hi,depthTexture:new cs(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Ce.setContext(i),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function V(ie){for(let he=0;he<ie.removed.length;he++){let me=ie.removed[he],ye=C.indexOf(me);if(ye>=0)C[ye]=null,w[ye].disconnect(me)}for(let he=0;he<ie.added.length;he++){let me=ie.added[he],ye=C.indexOf(me);if(ye===-1){for(let _e=0;_e<w.length;_e++)if(_e>=C.length){C.push(me),ye=_e;break}else if(C[_e]===null){C[_e]=me,ye=_e;break}if(ye===-1)break}let Xe=w[ye];if(Xe)Xe.connect(me)}}function se(ie,he){if(he===null)ie.matrixWorld.copy(ie.matrix);else ie.matrixWorld.multiplyMatrices(he.matrixWorld,ie.matrix);ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let{near:he,far:me}=ie;if(S.texture!==null){if(S.depthNear>0)he=S.depthNear;if(S.depthFar>0)me=S.depthFar}if(X.near=B.near=L.near=he,X.far=B.far=L.far=me,z!==X.near||O!==X.far)i.updateRenderState({depthNear:X.near,depthFar:X.far}),z=X.near,O=X.far;X.layers.mask=ie.layers.mask|6,L.layers.mask=X.layers.mask&-5,B.layers.mask=X.layers.mask&-3;let ye=ie.parent,Xe=X.cameras;se(X,ye);for(let _e=0;_e<Xe.length;_e++)se(Xe[_e],ye);if(X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse),M===null&&ie.isPerspectiveCamera)M={camera:ie,fov:ie.fov,zoom:ie.zoom};Z(ie,X,ye)};function Z(ie,he,me){if(me===null)ie.matrix.copy(he.matrixWorld);else ie.matrix.copy(me.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(he.matrixWorld);if(ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(he.projectionMatrix),ie.projectionMatrixInverse.copy(he.projectionMatrixInverse),ie.isPerspectiveCamera)ie.fov=qo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1}this.getCamera=function(){return X},this.getFoveation=function(){if(d===null&&h===null)return;return o},this.setFoveation=function(ie){if(o=ie,d!==null)d.fixedFoveation=ie;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=ie},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(X)},this.getCameraTexture=function(ie){return f[ie]};let j=null;function Ne(ie,he){if(c=he.getViewerPose(l||r),g=he,c!==null){let me=c.views;if(h!==null)e.setRenderTargetFramebuffer(A,h.framebuffer),e.setRenderTarget(A);let ye=!1;if(me.length!==X.cameras.length)X.cameras.length=0,ye=!0;for(let G=0;G<me.length;G++){let Ue=me[G],$e=null;if(h!==null)$e=h.getViewport(Ue);else{let fe=u.getViewSubImage(d,Ue);if($e=fe.viewport,G===0)e.setRenderTargetTextures(A,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(A)}let re=F[G];if(re===void 0)re=new Pn,re.layers.enable(G),re.viewport=new Vt,F[G]=re;if(re.matrix.fromArray(Ue.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ue.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set($e.x,$e.y,$e.width,$e.height),G===0)X.matrix.copy(re.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale);if(ye===!0)X.cameras.push(re)}let Xe=i.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let G=u.getDepthInformation(me[0]);if(G&&G.isValid&&G.texture)S.init(G,i.renderState)}if(Xe&&Xe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let G=0;G<me.length;G++){let Ue=me[G].camera;if(Ue){let $e=f[Ue];if(!$e)$e=new gl,f[Ue]=$e;let re=u.getCameraImage(Ue);$e.sourceTexture=re}}}}for(let me=0;me<w.length;me++){let ye=C[me],Xe=w[me];if(ye!==null&&Xe!==void 0)Xe.update(ye,he,l||r)}if(j)j(ie,he);if(he.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:he});g=null}let Ce=new wp;Ce.setAnimationLoop(Ne),this.setAnimationLoop=function(ie){j=ie},this.dispose=function(){}}}var ly=new Rt,Hp=new ct;Hp.set(-1,0,0,0,1,0,0,0,1);function cy(e,t){function n(f,m){if(f.matrixAutoUpdate===!0)f.updateMatrix();m.value.copy(f.matrix)}function i(f,m){if(m.color.getRGB(f.fogColor.value,Qh(e)),m.isFog)f.fogNear.value=m.near,f.fogFar.value=m.far;else if(m.isFogExp2)f.fogDensity.value=m.density}function s(f,m,E,A,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(f,m);else if(m.isMeshLambertMaterial){if(r(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(f,m),d(f,m);else if(m.isMeshPhongMaterial){if(r(f,m),u(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(f,m),h(f,m),m.isMeshPhysicalMaterial)g(f,m,w)}else if(m.isMeshMatcapMaterial)r(f,m),_(f,m);else if(m.isMeshDepthMaterial)r(f,m);else if(m.isMeshDistanceMaterial)r(f,m),S(f,m);else if(m.isMeshNormalMaterial)r(f,m);else if(m.isLineBasicMaterial){if(a(f,m),m.isLineDashedMaterial)o(f,m)}else if(m.isPointsMaterial)l(f,m,E,A);else if(m.isSpriteMaterial)c(f,m);else if(m.isShadowMaterial)f.color.value.copy(m.color),f.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(f,m){if(f.opacity.value=m.opacity,m.color)f.diffuse.value.copy(m.color);if(m.emissive)f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.bumpMap){if(f.bumpMap.value=m.bumpMap,n(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Sn)f.bumpScale.value*=-1}if(m.normalMap){if(f.normalMap.value=m.normalMap,n(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Sn)f.normalScale.value.negate()}if(m.displacementMap)f.displacementMap.value=m.displacementMap,n(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias;if(m.emissiveMap)f.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,f.emissiveMapTransform);if(m.specularMap)f.specularMap.value=m.specularMap,n(m.specularMap,f.specularMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest;let E=t.get(m),{envMap:A,envMapRotation:w}=E;if(A){if(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(Hp);f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio}if(m.lightMap)f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,f.lightMapTransform);if(m.aoMap)f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,f.aoMapTransform)}function a(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map)f.map.value=m.map,n(m.map,f.mapTransform)}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,E,A){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*E,f.scale.value=A*0.5,m.map)f.map.value=m.map,n(m.map,f.uvTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function c(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,0.0001)}function d(f,m){if(m.gradientMap)f.gradientMap.value=m.gradientMap}function h(f,m){if(f.metalness.value=m.metalness,m.metalnessMap)f.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=m.roughness,m.roughnessMap)f.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,f.roughnessMapTransform);if(m.envMap)f.envMapIntensity.value=m.envMapIntensity}function g(f,m,E){if(f.ior.value=m.ior,m.diffuseRoughness>0){if(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(m.sheen>0){if(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)f.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,f.sheenColorMapTransform);if(m.sheenRoughnessMap)f.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)f.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,f.clearcoatMapTransform);if(m.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(f.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn)f.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)f.dispersion.value=m.dispersion;if(m.retroreflectivity>0)f.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)f.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,f.iridescenceMapTransform);if(m.iridescenceThicknessMap)f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(m.transmission>0){if(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap)f.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=m.thickness,m.thicknessMap)f.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)f.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap)f.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,f.specularColorMapTransform);if(m.specularIntensityMap)f.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,f.specularIntensityMapTransform)}function _(f,m){if(m.matcap)f.matcap.value=m.matcap}function S(f,m){let E=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hy(e,t,n,i){let s={},r={};function a(E,A){let w=A.program;i.uniformBlockBinding(E,w,s[E.id])}function o(E,A){let w=s[E.id];if(w===void 0)_(E),w=l(E),s[E.id]=w,E.addEventListener("dispose",f);let C=A.program;i.updateUBOMapping(E,C);let R=t.render.frame;if(r[E.id]!==R)c(E),r[E.id]=R}function l(E){let A=e.createBuffer(),{__size:w,usage:C}=E;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,w,C),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function c(E){let A=s[E.id],{uniforms:w,__cache:C}=E;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let R=0,p=w.length;R<p;R++){let M=w[R];if(Array.isArray(M))for(let L=0,B=M.length;L<B;L++)u(M[L],R,L,C);else u(M,R,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(E,A,w,C){if(h(E,A,w,C)===!0){let{__offset:R,value:p}=E;if(Array.isArray(p)){let M=0;for(let L=0;L<p.length;L++){let B=p[L],F=S(B,!0);d(B,E.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,E.__data)}}function d(E,A,w){if(typeof E==="number"||typeof E==="boolean")A[w]=E;else if(E.isMatrix3)A[w]=E.elements[0],A[w+1]=E.elements[1],A[w+2]=E.elements[2],A[w+3]=0,A[w+4]=E.elements[3],A[w+5]=E.elements[4],A[w+6]=E.elements[5],A[w+7]=0,A[w+8]=E.elements[6],A[w+9]=E.elements[7],A[w+10]=E.elements[8],A[w+11]=0;else if(ArrayBuffer.isView(E))A.set(E.subarray(0,A.length-w),w);else E.toArray(A,w)}function h(E,A,w,C){let R=E.value,p=A+"_"+w;if(Array.isArray(R)){if(C[p]===void 0)C[p]=[];let M=C[p],L=!1;for(let B=0;B<R.length;B++)if(g(R[B],M,B)===!0)L=!0;return L}return g(R,C,p)}function g(E,A,w){if(A[w]===void 0){if(typeof E==="number"||typeof E==="boolean")A[w]=E;else if(ArrayBuffer.isView(E))A[w]=E.slice();else A[w]=E.clone();return!0}else{let C=A[w];if(typeof E==="number"||typeof E==="boolean"){if(C!==E)return A[w]=E,!0}else if(ArrayBuffer.isView(E))return!0;else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function _(E){let A=E.uniforms,w=0,C=16;for(let p=0,M=A.length;p<M;p++){let L=Array.isArray(A[p])?A[p]:[A[p]];for(let B=0,F=L.length;B<F;B++){let X=L[B],z=Array.isArray(X.value)?X.value:[X.value],O=Array.isArray(A[p])||Array.isArray(X.value),K=w;for(let V=0,se=z.length;V<se;V++){let Z=z[V],j=S(Z,O),Ne=w%C,Ce=Ne%j.boundary,ie=Ne+Ce;if(w+=Ce,ie!==0&&C-ie<j.storage)w+=C-ie;if(V===0)K=w;w+=j.storage}let ne=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ne((w-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let R=w%C;if(R>0)w+=C-R;return E.__size=w,E.__cache={},this}function S(E,A){let w={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")w.boundary=4,w.storage=4;else if(E.isVector2)w.boundary=8,w.storage=8;else if(E.isVector3||E.isColor)w.boundary=16,w.storage=12;else if(E.isVector4)w.boundary=16,w.storage=16;else if(E.isMatrix3)w.boundary=16,w.storage=48;else if(E.isMatrix4)w.boundary=16,w.storage=64;else if(E.isTexture)st("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(E))w.boundary=16,w.storage=E.byteLength;else st("WebGLRenderer: Unsupported uniform value type.",E);if(A===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function f(E){let A=E.target;A.removeEventListener("dispose",f),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let E in s)e.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:m}}var uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function dy(){if(Ti===null)Ti=new cl(uy,16,16,Ls,mn),Ti.name="DFG_LUT",Ti.minFilter=zn,Ti.magFilter=zn,Ti.wrapS=Ko,Ti.wrapT=Ko,Ti.generateMipmaps=!1,Ti.needsUpdate=!0;return Ti}class vu{constructor(e={}){let{canvas:t=Gf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=hi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let _=h,S=new Set([Qc,Kc,$c]),f=new Set([hi,ls,Ta,Is,Zc,Jc]),m=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,C=null,R=[],p=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,B=!1,F=null,X=null,z=null,O=null;this._outputColorSpace=Aa;let K=0,ne=0,V=null,se=-1,Z=null,j=new Vt,Ne=new Vt,Ce=null,ie=new Qe(0),he=0,{width:me,height:ye}=t,Xe=1,_e=null,yt=null,G=new Vt(0,0,me,ye),Ue=new Vt(0,0,me,ye),$e=!1,re=new As,fe=new ul,xe=!1,Te=!1,Pe=new Rt,qe=new D,He=new Vt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function at(){return V===null?Xe:1}let U=n;function en(y,N){return t.getContext(y,N)}let je,At,ue,It,et,tt,Jt,T,v,H,oe,ae,ge,we,J,ee,Me,Fe,I,Q,te,le,Ee;try{let y={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Vd}`);if(t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",We,!1),U===null){if(U=en("webgl2",y),U===null)if(en("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(y){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),it("WebGLRenderer: "+y.message),y}function Ie(){if(je=new bx(U),je.init(),te=new ry(U,je),At=new dx(U,je,e,te),ue=new iy(U,je),At.reversedDepthBuffer&&d)ue.buffers.depth.setReversed(!0);X=U.createFramebuffer(),z=U.createFramebuffer(),O=U.createFramebuffer(),It=new Ax(U),et=new Wv,tt=new sy(U,je,ue,et,At,te,It),Jt=new Mx(L),T=new Tg(U),le=new hx(U,T),v=new wx(U,T,It,le),H=new Rx(U,v,T,le,It),Fe=new Ex(U,At,tt),J=new fx(et),oe=new Hv(L,Jt,je,At,le,J),ae=new cy(L,et),ge=new Xv,we=new Kv(je),Me=new cx(L,Jt,ue,H,g,o),ee=new ny(L,H,At),Ee=new hy(U,It,At,ue),I=new ux(U,je,It),Q=new Tx(U,je,It),It.programs=oe.programs,L.capabilities=At,L.extensions=je,L.properties=et,L.renderLists=ge,L.shadowMap=ee,L.state=ue,L.info=It}if(_!==hi)M=new Ix(_,t.width,t.height,a,i,s);let Oe=new Gp(L,U);this.xr=Oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=je.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=je.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return Xe},this.setPixelRatio=function(y){if(y===void 0||y===Xe)return;Xe=y,this.setSize(me,ye,!1)},this.getSize=function(y){return y.set(me,ye)},this.setSize=function(y,N,Y=!0){if(Oe.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}if(me=y,ye=N,t.width=Math.floor(y*Xe),t.height=Math.floor(N*Xe),Y===!0)t.style.width=y+"px",t.style.height=N+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(me*Xe,ye*Xe).floor()},this.setDrawingBufferSize=function(y,N,Y){if(me=y,ye=N,Xe=Y,t.width=Math.floor(y*Y),t.height=Math.floor(N*Y),M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,y,N)},this.setEffects=function(y){if(_===hi){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(j)},this.getViewport=function(y){return y.copy(G)},this.setViewport=function(y,N,Y,W){if(y.isVector4)G.set(y.x,y.y,y.z,y.w);else G.set(y,N,Y,W);ue.viewport(j.copy(G).multiplyScalar(at()).round())},this.getScissor=function(y){return y.copy(Ue)},this.setScissor=function(y,N,Y,W){if(y.isVector4)Ue.set(y.x,y.y,y.z,y.w);else Ue.set(y,N,Y,W);ue.scissor(Ne.copy(Ue).multiplyScalar(at()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(y){ue.setScissorTest($e=y)},this.setOpaqueSort=function(y){_e=y},this.setTransparentSort=function(y){yt=y},this.getClearColor=function(y){return y.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,Y=!0){let W=0;if(y){let q=!1;if(V!==null){let Ae=V.texture.format;q=S.has(Ae)}if(q){let Ae=V.texture.type,Be=f.has(Ae),de=Me.getClearColor(),Le=Me.getClearAlpha(),{r:Je,g:rt,b:_t}=de;if(Be)m[0]=Je,m[1]=rt,m[2]=_t,m[3]=Le,U.clearBufferuiv(U.COLOR,0,m);else E[0]=Je,E[1]=rt,E[2]=_t,E[3]=Le,U.clearBufferiv(U.COLOR,0,E)}else W|=U.COLOR_BUFFER_BIT}if(N)W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){if(t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),M!==null)M.dispose();Me.dispose(),ge.dispose(),we.dispose(),tt.dispose(),et.dispose(),Jt.dispose(),H.dispose(),v.dispose(),le.dispose(),Ee.dispose(),oe.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",ks),Oe.removeEventListener("sessionend",Nr),Ei.stop()};function Se(y){y.preventDefault(),Bh("WebGLRenderer: Context Lost."),B=!0}function lt(){Bh("WebGLRenderer: Context Restored."),B=!1;let y=It.autoReset,N=ee.enabled,Y=ee.autoUpdate,W=ee.needsUpdate,q=ee.type;Ie(),It.autoReset=y,ee.enabled=N,ee.autoUpdate=Y,ee.needsUpdate=W,ee.type=q}function We(y){it("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Re(y){let N=y.target;N.removeEventListener("dispose",Re),nt(N)}function nt(y){Gt(y),et.remove(y)}function Gt(y){let N=et.get(y).programs;if(N!==void 0){if(N.forEach(function(Y){oe.releaseProgram(Y)}),y.isShaderMaterial||y.isNodeMaterial)oe.releaseShaderCache(y)}}this.renderBufferDirect=function(y,N,Y,W,q,Ae){if(N===null)N=ft;let Be=q.isMesh&&q.matrixWorld.determinantAffine()<0,de=zl(y,N,Y,W,q);ue.setMaterial(W,Be);let Le=Y.index,Je=1;if(W.wireframe===!0){if(Le=v.getWireframeAttribute(Y),Le===void 0)return;Je=2}let rt=Y.drawRange,_t=Y.attributes.position,Ve=rt.start*Je,mt=(rt.start+rt.count)*Je;if(Ae!==null)Ve=Math.max(Ve,Ae.start*Je),mt=Math.min(mt,(Ae.start+Ae.count)*Je);if(Le!==null)Ve=Math.max(Ve,0),mt=Math.min(mt,Le.count);else if(_t!==void 0&&_t!==null)Ve=Math.max(Ve,0),mt=Math.min(mt,_t.count);let qt=mt-Ve;if(qt<0||qt===1/0)return;le.setup(q,W,de,Y,Le);let Ft,Lt=I;if(Le!==null)Ft=T.get(Le),Lt=Q,Lt.setIndex(Ft);if(q.isMesh)if(W.wireframe===!0)ue.setLineWidth(W.wireframeLinewidth*at()),Lt.setMode(U.LINES);else Lt.setMode(U.TRIANGLES);else if(q.isLine){let pn=W.linewidth;if(pn===void 0)pn=1;if(ue.setLineWidth(pn*at()),q.isLineSegments)Lt.setMode(U.LINES);else if(q.isLineLoop)Lt.setMode(U.LINE_LOOP);else Lt.setMode(U.LINE_STRIP)}else if(q.isPoints)Lt.setMode(U.POINTS);else if(q.isSprite)Lt.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(!je.get("WEBGL_multi_draw")){let{_multiDrawStarts:pn,_multiDrawCounts:ze,_multiDrawCount:gn}=q,Et=Le?T.get(Le).bytesPerElement:1,Gn=et.get(W).currentProgram.getUniforms();for(let $t=0;$t<gn;$t++)Gn.setValue(U,"_gl_DrawID",$t),Lt.render(pn[$t]/Et,ze[$t])}else Lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Lt.renderInstances(Ve,qt,q.count);else if(Y.isInstancedBufferGeometry){let pn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ze=Math.min(Y.instanceCount,pn);Lt.renderInstances(Ve,qt,ze)}else Lt.render(Ve,qt)};function wn(y,N,Y,W){if(F!==null&&y.isNodeMaterial)F.setObject(W,y);if(xe===!0)J.setState(y,Y,!1);if(y.transparent===!0&&y.side===Bn&&y.forceSinglePass===!1)y.side=Sn,y.needsUpdate=!0,ui(y,N,W),y.side=yr,y.needsUpdate=!0,ui(y,N,W),y.side=Bn;else ui(y,N,W)}this.compile=function(y,N,Y=null){if(Y===null)Y=y;if(F!==null)F.renderStart(y,N,Y);if(C=we.get(Y),C.init(N),p.push(C),Y.traverseVisible(function(q){if(q.isLight&&q.layers.test(N.layers)){if(C.pushLight(q),q.castShadow)C.pushShadow(q)}}),y!==Y)y.traverseVisible(function(q){if(q.isLight&&q.layers.test(N.layers)){if(C.pushLight(q),q.castShadow)C.pushShadow(q)}});if(C.setupLights(),F!==null)F.updateLights(C.state.lightsArray);if(Te=this.localClippingEnabled,xe=J.init(this.clippingPlanes,Te),xe===!0)J.setGlobalState(this.clippingPlanes,N);if(F!==null)ee.render(C.state.shadowsArray,Y,N);let W=new Set;if(y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let de=Ae[Be];wn(de,Y,N,q),W.add(de)}else wn(Ae,Y,N,q),W.add(Ae)}),C=p.pop(),F!==null)F.renderEnd();return W},this.compileAsync=function(y,N,Y=null){let W=this.compile(y,N,Y);return new Promise((q)=>{function Ae(){if(W.forEach(function(Be){let Le=et.get(Be).currentProgram;if(Le===void 0||Le.isReady())W.delete(Be)}),W.size===0){q(y);return}setTimeout(Ae,10)}if(je.get("KHR_parallel_shader_compile")!==null)Ae();else setTimeout(Ae,10)})};let Dr=null;function Bl(y){if(Dr)Dr(y)}function ks(){Ei.stop()}function Nr(){Ei.start()}let Ei=new wp;if(Ei.setAnimationLoop(Bl),typeof self<"u")Ei.setContext(self);this.setAnimationLoop=function(y){Dr=y,Oe.setAnimationLoop(y),y===null?Ei.stop():Ei.start()},Oe.addEventListener("sessionstart",ks),Oe.addEventListener("sessionend",Nr),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(F!==null)F.renderStart(y,N);let Y=Oe.enabled===!0&&Oe.isPresenting===!0,W=M!==null&&(V===null||Y)&&M.begin(L,V);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(Oe.enabled===!0&&Oe.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Oe.cameraAutoUpdate===!0)Oe.updateCamera(N);N=Oe.getCamera()}if(y.isScene===!0)y.onBeforeRender(L,y,N,V);if(C=we.get(y,p.length),C.init(N),C.state.textureUnits=tt.getTextureUnits(),p.push(C),Pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera)fe.setFromArrayCamera(N);else re.setFromProjectionMatrix(Pe,Oh,N.reversedDepth);if(Te=this.localClippingEnabled,xe=J.init(this.clippingPlanes,Te),w=ge.get(y,R.length),w.init(),R.push(w),this.info.render.frame++,Oe.enabled===!0&&Oe.isPresenting===!0){let Be=L.xr.getDepthSensingMesh();if(Be!==null)Ur(Be,N,-1/0,L.sortObjects)}if(Ur(y,N,0,L.sortObjects),w.finish(),F!==null)F.updateLights(C.state.lightsArray);if(L.sortObjects===!0)w.sort(_e,yt);if(ht=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,ht)Me.addToRenderList(w,y);if(this.info.autoReset===!0)this.info.reset();if(xe===!0)J.beginShadows();let q=C.state.shadowsArray;if(ee.render(q,y,N),xe===!0)J.endShadows();if((W&&M.hasRenderPass())===!1){let Be=w.opaque,de=w.transmissive;if(C.setupLights(),N.isArrayCamera){let Le=N.cameras;if(de.length>0)for(let Je=0,rt=Le.length;Je<rt;Je++){let _t=Le[Je];Ya(Be,de,y,_t)}if(ht)Me.render(y);for(let Je=0,rt=Le.length;Je<rt;Je++){let _t=Le[Je];Gs(w,y,_t,_t.viewport)}}else{if(de.length>0)Ya(Be,de,y,N);if(ht)Me.render(y);Gs(w,y,N)}}if(V!==null&&ne===0)tt.updateMultisampleRenderTarget(V),tt.updateRenderTargetMipmap(V);if(W)M.end(L);if(y.isScene===!0)y.onAfterRender(L,y,N);if(le.resetDefaultState(),se=-1,Z=null,p.pop(),p.length>0){if(C=p[p.length-1],tt.setTextureUnits(C.state.textureUnits),xe===!0)J.setGlobalState(L.clippingPlanes,C.state.camera)}else C=null;if(R.pop(),R.length>0)w=R[R.length-1];else w=null;if(F!==null)F.renderEnd()};function Ur(y,N,Y,W){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(N)}else if(y.isLight){if(C.pushLight(y),y.castShadow)C.pushShadow(y)}else if(y.isSprite){let Be=N.isArrayCamera?fe:re;if(!y.frustumCulled||y.intersectsFrustum(Be)){if(W)He.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Pe);let de=H.update(y),Le=y.material;if(Le.visible)w.push(y,de,Le,Y,He.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Be=N.isArrayCamera?fe:re;if(!y.frustumCulled||y.intersectsFrustum(Be)){let de=H.update(y),Le=y.material;if(W){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();He.copy(y.boundingSphere.center)}else{if(de.boundingSphere===null)de.computeBoundingSphere();He.copy(de.boundingSphere.center)}He.applyMatrix4(y.matrixWorld).applyMatrix4(Pe)}if(Array.isArray(Le)){let Je=de.groups;for(let rt=0,_t=Je.length;rt<_t;rt++){let Ve=Je[rt],mt=Le[Ve.materialIndex];if(mt&&mt.visible)w.push(y,de,mt,Y,He.z,Ve,N)}}else if(Le.visible)w.push(y,de,Le,Y,He.z,null,N)}}}let Ae=y.children;for(let Be=0,de=Ae.length;Be<de;Be++)Ur(Ae[Be],N,Y,W)}function Gs(y,N,Y,W){let{opaque:q,transmissive:Ae,transparent:Be}=y;if(C.setupLightsView(Y),xe===!0)J.setGlobalState(L.clippingPlanes,Y);if(W)ue.viewport(j.copy(W));if(q.length>0)Hs(q,N,Y);if(Ae.length>0)Hs(Ae,N,Y);if(Be.length>0)Hs(Be,N,Y);ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ya(y,N,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[W.id]===void 0){let Ve=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[W.id]=new ln(1,1,{generateMipmaps:!0,type:Ve?mn:hi,minFilter:Mr,samples:Math.max(4,At.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ae=C.state.transmissionRenderTarget[W.id],Be=W.viewport||j;Ae.setSize(Be.z*L.transmissionResolutionScale,Be.w*L.transmissionResolutionScale);let de=L.getRenderTarget(),Le=L.getActiveCubeFace(),Je=L.getActiveMipmapLevel();if(L.setRenderTarget(Ae),L.getClearColor(ie),he=L.getClearAlpha(),he<1)L.setClearColor(16777215,0.5);if(L.clear(),ht)Me.render(Y);let rt=L.toneMapping;L.toneMapping=bi;let _t=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(C.setupLightsView(W),xe===!0)J.setGlobalState(L.clippingPlanes,W);if(Hs(y,Y,W),tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let mt=0,qt=N.length;mt<qt;mt++){let Ft=N[mt],{object:Lt,geometry:pn,material:ze,group:gn}=Ft;if(ze.side===Bn&&Lt.layers.test(W.layers)){let Et=ze.side;ze.side=Sn,ze.needsUpdate=!0,Za(Lt,Y,W,pn,ze,gn),ze.side=Et,ze.needsUpdate=!0,Ve=!0}}if(Ve===!0)tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae)}if(L.setRenderTarget(de,Le,Je),L.setClearColor(ie,he),_t!==void 0)W.viewport=_t;L.toneMapping=rt}function Hs(y,N,Y){let W=N.isScene===!0?N.overrideMaterial:null;for(let q=0,Ae=y.length;q<Ae;q++){let Be=y[q],{object:de,geometry:Le,group:Je}=Be,rt=Be.material;if(rt.allowOverride===!0&&W!==null)rt=W;if(de.layers.test(Y.layers))Za(de,N,Y,Le,rt,Je)}}function Za(y,N,Y,W,q,Ae){if(F!==null&&q.isNodeMaterial)F.setObject(y,q);if(y.onBeforeRender(L,N,Y,W,q,Ae),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(L,N,Y,W,y,Ae),q.transparent===!0&&q.side===Bn&&q.forceSinglePass===!1)q.side=Sn,q.needsUpdate=!0,L.renderBufferDirect(Y,N,W,q,y,Ae),q.side=yr,q.needsUpdate=!0,L.renderBufferDirect(Y,N,W,q,y,Ae),q.side=Bn;else L.renderBufferDirect(Y,N,W,q,y,Ae);y.onAfterRender(L,N,Y,W,q,Ae)}function Ws(y){let N=0;for(let Y of y)if(Y.texture!==null)N++;return N}function ui(y,N,Y){if(N.isScene!==!0)N=ft;let W=et.get(y),q=C.state.lights,Ae=C.state.shadowsArray,Be=q.state.version,de=oe.getParameters(y,q.state,Ae,N,Y,C.state.lightProbeGridArray),Le=oe.getProgramCacheKey(de),Je=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let rt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(W.envMap=Jt.get(y.envMap||W.environment,rt),W.envMapRotation=W.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Je===void 0)y.addEventListener("dispose",Re),Je=new Map,W.programs=Je,W.programVariants=new Map;let _t=Je.get(Le);if(_t!==void 0){if(W.currentProgram===_t&&W.lightsStateVersion===Be)return Vs(y,de),_t}else{if(de.uniforms=oe.getUniforms(y),F!==null&&y.isNodeMaterial)F.build(y,Y,de);y.onBeforeCompile(de,L),_t=oe.acquireProgram(de,Le),Je.set(Le,_t),W.uniforms=de.uniforms}let Ve=W.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)Ve.clippingPlanes=J.uniform;if(Vs(y,de),W.needsLights=kl(y),W.lightsStateVersion=Be,W.needsLights)Ve.ambientLightColor.value=q.state.ambient,Ve.sunLights.value=q.state.sun,Ve.sunLightShadows.value=q.state.sunShadow,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.sunShadowMatrix.value=q.state.sunShadowMatrix,Ve.sunShadowCascade.value=q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix;return W.numLightProbeGrids=Ws(C.state.lightProbeGridArray),W.currentProgram=_t,W.uniformsList=null,_t}function Ja(y,N,Y,W,q){let Ae=et.get(y),Be=Ae.currentProgram.id+","+W+","+q,de=Ae.programVariants.get(Be);if(de===void 0)de=ui(y,N,Y),Ae.programVariants.set(Be,de);else Ae.currentProgram=de,Ae.uniformsList=null,Ae.outputColorSpace=W,Ae.toneMapping=q;return de}function Fr(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Ha.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Vs(y,N){let Y=et.get(y);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function zl(y,N,Y,W,q){if(N.isScene!==!0)N=ft;tt.resetTextureUnits();let Ae=N.fog,Be=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,de=V===null?L.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:wt.workingColorSpace,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Je=Jt.get(W.envMap||Be,Le),rt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,_t=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ve=!!Y.morphAttributes.position,mt=!!Y.morphAttributes.normal,qt=!!Y.morphAttributes.color,Ft=bi;if(W.toneMapped){if(V===null||V.isXRRenderTarget===!0)Ft=L.toneMapping}let Lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pn=Lt!==void 0?Lt.length:0,ze=et.get(W),gn=C.state.lights;if(xe===!0){if(Te===!0||y!==Z){let ke=y===Z&&W.id===se;J.setState(W,y,ke)}}let Et=!1,Gn=!1;if(W.version===ze.__version){if(ze.needsLights&&ze.lightsStateVersion!==gn.state.version)Et=!0;else if(q.isBatchedMesh&&ze.batching===!1)Et=!0;else if(!q.isBatchedMesh&&ze.batching===!0)Et=!0;else if(q.isBatchedMesh&&ze.batchingColor===!0&&q._colorsTexture===null)Et=!0;else if(q.isBatchedMesh&&ze.batchingColor===!1&&q._colorsTexture!==null)Et=!0;else if(q.isInstancedMesh&&ze.instancing===!1)Et=!0;else if(!q.isInstancedMesh&&ze.instancing===!0)Et=!0;else if(q.isSkinnedMesh&&ze.skinning===!1)Et=!0;else if(!q.isSkinnedMesh&&ze.skinning===!0)Et=!0;else if(q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null)Et=!0;else if(q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null)Et=!0;else if(q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null)Et=!0;else if(q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null)Et=!0;else if(ze.envMap!==Je)Et=!0;else if(W.fog===!0&&ze.fog!==Ae)Et=!0;else if(ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==J.numPlanes||ze.numIntersection!==J.numIntersection))Et=!0;else if(ze.vertexAlphas!==rt)Et=!0;else if(ze.vertexTangents!==_t)Et=!0;else if(ze.morphTargets!==Ve)Et=!0;else if(ze.morphNormals!==mt)Et=!0;else if(ze.morphColors!==qt)Et=!0;else if(ze.morphTargetsCount!==pn)Et=!0;else if(ze.numLightProbeGrids!==Ws(C.state.lightProbeGridArray))Et=!0;else if(ze.outputColorSpace!==de||ze.toneMapping!==Ft)Gn=!0}else Et=!0,ze.__version=W.version;let $t=ze.currentProgram;if(Et===!0||Gn===!0){if($t=Gn===!0?Ja(W,N,q,de,Ft):ui(W,N,q),F&&W.isNodeMaterial)F.onUpdateProgram(W,$t,ze)}let ds=!1,Tn=!1,di=!1,bt=$t.getUniforms(),nn=ze.uniforms;if(ue.useProgram($t.program))ds=!0,Tn=!0,di=!0;if(W.id!==se)se=W.id,Tn=!0;if(ds||Z!==y){if(ue.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();bt.setValue(U,"projectionMatrix",y.projectionMatrix),bt.setValue(U,"viewMatrix",y.matrixWorldInverse);let Kt=bt.map.cameraPosition;if(Kt!==void 0)Kt.setValue(U,qe.setFromMatrixPosition(y.matrixWorld));if(At.logarithmicDepthBuffer)bt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)bt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0);if(Z!==y)Z=y,Tn=!0,di=!0}if(ze.needsLights){if(gn.state.sunShadowMap.length>0)bt.setValue(U,"sunShadowMap",gn.state.sunShadowMap,tt);if(gn.state.directionalShadowMap.length>0)bt.setValue(U,"directionalShadowMap",gn.state.directionalShadowMap,tt);if(gn.state.spotShadowMap.length>0)bt.setValue(U,"spotShadowMap",gn.state.spotShadowMap,tt);if(gn.state.pointShadowMap.length>0)bt.setValue(U,"pointShadowMap",gn.state.pointShadowMap,tt)}if(q.isSkinnedMesh){bt.setOptional(U,q,"bindMatrix"),bt.setOptional(U,q,"bindMatrixInverse");let ke=q.skeleton;if(ke){if(ke.boneTexture===null)ke.computeBoneTexture();bt.setValue(U,"boneTexture",ke.boneTexture,tt)}}if(q.isBatchedMesh){if(bt.setOptional(U,q,"batchingTexture"),bt.setValue(U,"batchingTexture",q._matricesTexture,tt),bt.setOptional(U,q,"batchingIdTexture"),bt.setValue(U,"batchingIdTexture",q._indirectTexture,tt),bt.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null)bt.setValue(U,"batchingColorTexture",q._colorsTexture,tt)}let cn=Y.morphAttributes;if(cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)Fe.update(q,Y,$t);if(Tn||ze.receiveShadow!==q.receiveShadow)ze.receiveShadow=q.receiveShadow,bt.setValue(U,"receiveShadow",q.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null)nn.envMapIntensity.value=N.environmentIntensity;if(nn.dfgLUT!==void 0)nn.dfgLUT.value=dy();if(Tn){if(bt.setValue(U,"toneMappingExposure",L.toneMappingExposure),ze.needsLights)$a(nn,di);if(Ae&&W.fog===!0)ae.refreshFogUniforms(nn,Ae);if(ae.refreshMaterialUniforms(nn,W,Xe,ye,C.state.transmissionRenderTarget[y.id]),ze.needsLights&&ze.numLightProbeGrids>0){let ke=A,Kt=0;for(let An of C.state.lightProbeGridArray){if(An.texture===null)continue;ke.textures[Kt]=An.texture,ke.min[Kt]=An.boundingBox.min,ke.max[Kt]=An.boundingBox.max,ke.resolution[Kt]=An.resolution,ke.intensity[Kt]=An.intensity,Kt++}for(let An in ke)ke[An].length=Kt;nn.probesSH.value=ke.textures,nn.probesMin.value=ke.min,nn.probesMax.value=ke.max,nn.probesResolution.value=ke.resolution,nn.probesIntensity.value=ke.intensity}Ha.upload(U,Fr(ze),nn,tt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Ha.upload(U,Fr(ze),nn,tt),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)bt.setValue(U,"center",q.center);if(bt.setValue(U,"modelViewMatrix",q.modelViewMatrix),bt.setValue(U,"normalMatrix",q.normalMatrix),bt.setValue(U,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ke=W.uniformsGroups;for(let Kt=0,An=ke.length;Kt<An;Kt++){let fs=ke[Kt];Ee.update(fs,$t),Ee.bind(fs,$t)}}return $t}function $a(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function kl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(y,N,Y){let W=et.get(y);if(W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;et.get(y.texture).__webglTexture=N,et.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let Y=et.get(y);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,Y=0){V=y,K=N,ne=Y;let W=null,q=!1,Ae=!1;if(y){let de=et.get(y);if(de.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),j.copy(y.viewport),Ne.copy(y.scissor),Ce=y.scissorTest,ue.viewport(j),ue.scissor(Ne),ue.setScissorTest(Ce),se=-1;return}else if(de.__webglFramebuffer===void 0)tt.setupRenderTarget(y);else if(de.__hasExternalTextures)tt.rebindTextures(y,et.get(y.texture).__webglTexture,et.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let rt=y.depthTexture;if(de.__boundDepthTexture!==rt){if(rt!==null&&et.has(rt)&&(y.width!==rt.image.width||y.height!==rt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(y)}}let Le=y.texture;if(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)Ae=!0;let Je=et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(Je[N]))W=Je[N][Y];else W=Je[N];q=!0}else if(y.samples>0&&tt.useMultisampledRTT(y)===!1)W=et.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(Je))W=Je[Y];else W=Je;j.copy(y.viewport),Ne.copy(y.scissor),Ce=y.scissorTest}else j.copy(G).multiplyScalar(Xe).round(),Ne.copy(Ue).multiplyScalar(Xe).round(),Ce=$e;if(Y!==0)W=X;if(ue.bindFramebuffer(U.FRAMEBUFFER,W))ue.drawBuffers(y,W);if(ue.viewport(j),ue.scissor(Ne),ue.setScissorTest(Ce),q){let de=et.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,Y)}else if(Ae){let de=N;for(let Le=0;Le<y.textures.length;Le++){let Je=et.get(y.textures[Le]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Le,Je.__webglTexture,Y,de)}}else if(y!==null&&Y!==0){let de=et.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,Y)}se=-1};function Ka(y){let N=et.get(y);if(N.__readFormat!==y.format||N.__readType!==y.type)N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=At.textureFormatReadable(y.format),N.__typeReadable=At.textureTypeReadable(y.type);return N}if(this.readRenderTargetPixels=function(y,N,Y,W,q,Ae,Be,de=0){if(!(y&&y.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Be!==void 0)Le=Le[Be];if(Array.isArray(Le))Le=Le[0];if(Le){let Je=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Le);try{let rt=y.textures[de],{format:_t,type:Ve}=rt;if(y.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+de);let mt=Ka(rt);if(mt.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=y.width-W&&(Y>=0&&Y<=y.height-q))U.readPixels(N,Y,W,q,te.convert(_t),te.convert(Ve),Ae)}finally{ue.bindFramebuffer(U.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(y,N,Y,W,q,Ae,Be,de=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Be!==void 0)Le=Le[Be];if(Array.isArray(Le))Le=Le[0];if(Le)if(N>=0&&N<=y.width-W&&(Y>=0&&Y<=y.height-q)){let Je=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Le);let rt=y.textures[de],{format:_t,type:Ve}=rt;if(y.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+de);let mt=Ka(rt);if(mt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,qt),U.bufferData(U.PIXEL_PACK_BUFFER,Ae.byteLength,U.STREAM_READ),U.readPixels(N,Y,W,q,te.convert(_t),te.convert(Ve),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(U.READ_FRAMEBUFFER,Je);let Ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wf(U,Ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ae),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(qt),U.deleteSync(Ft),Ae}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(y.image.width*W),Ae=Math.floor(y.image.height*W),Be=N!==null?N.x:0,de=N!==null?N.y:0;tt.setTexture2D(y,0),ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Be,de,q,Ae),ue.unbindTexture()},this.copyTextureToTexture=function(y,N,Y=null,W=null,q=0,Ae=0){let Be,de,Le,Je,rt,_t,Ve,mt,qt,Ft=y.isCompressedTexture?y.mipmaps[Ae]:y.image;if(Y!==null)Be=Y.max.x-Y.min.x,de=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,Je=Y.min.x,rt=Y.min.y,_t=Y.isBox3?Y.min.z:0;else{let bt=Math.pow(2,-q);if(Be=Math.floor(y.width*bt),de=Math.floor(y.height*bt),y.isDataArrayTexture)Le=Ft.depth;else if(y.isData3DTexture)Le=Math.floor(Ft.depth*bt);else Le=1;Je=0,rt=0,_t=0}if(W!==null)Ve=W.x,mt=W.y,qt=W.z;else Ve=0,mt=0,qt=0;let Lt=te.convert(N.format),pn=te.convert(N.type),ze;if(N.isData3DTexture)tt.setTexture3D(N,0),ze=U.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)tt.setTexture2DArray(N,0),ze=U.TEXTURE_2D_ARRAY;else tt.setTexture2D(N,0),ze=U.TEXTURE_2D;ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let gn=ue.getParameter(U.UNPACK_ROW_LENGTH),Et=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),Gn=ue.getParameter(U.UNPACK_SKIP_PIXELS),$t=ue.getParameter(U.UNPACK_SKIP_ROWS),ds=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Ft.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ft.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),ue.pixelStorei(U.UNPACK_SKIP_ROWS,rt),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,_t);let Tn=y.isDataArrayTexture||y.isData3DTexture,di=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let bt=et.get(y),nn=et.get(N),cn=et.get(bt.__renderTarget),ke=et.get(nn.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,cn.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Kt=0;Kt<Le;Kt++){if(Tn)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,et.get(y).__webglTexture,q,_t+Kt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,et.get(N).__webglTexture,Ae,qt+Kt);U.blitFramebuffer(Je,rt,Je+Be,rt+de,Ve,mt,Ve+Be,mt+de,U.DEPTH_BUFFER_BIT,U.NEAREST)}ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||et.has(y)){let bt=et.get(y),nn=et.get(N);ue.bindFramebuffer(U.READ_FRAMEBUFFER,z),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let cn=0;cn<Le;cn++){if(Tn)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.__webglTexture,q,_t+cn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bt.__webglTexture,q);if(di)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,Ae,qt+cn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,Ae);if(q!==0)U.blitFramebuffer(Je,rt,Je+Be,rt+de,Ve,mt,Ve+Be,mt+de,U.COLOR_BUFFER_BIT,U.NEAREST);else if(di)U.copyTexSubImage3D(ze,Ae,Ve,mt,qt+cn,Je,rt,Be,de);else U.copyTexSubImage2D(ze,Ae,Ve,mt,Je,rt,Be,de)}ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(di)if(y.isDataTexture||y.isData3DTexture)U.texSubImage3D(ze,Ae,Ve,mt,qt,Be,de,Le,Lt,pn,Ft.data);else if(N.isCompressedArrayTexture)U.compressedTexSubImage3D(ze,Ae,Ve,mt,qt,Ft.width,Ft.height,Le,Lt,Ft.data);else U.texSubImage3D(ze,Ae,Ve,mt,qt,Be,de,Le,Lt,pn,Ft);else if(y.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,Ae,Ve,mt,Be,de,Lt,pn,Ft.data);else if(y.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,Ae,Ve,mt,Ft.width,Ft.height,Lt,Ft.data);else U.texSubImage2D(U.TEXTURE_2D,Ae,Ve,mt,Be,de,Lt,pn,Ft);if(ue.pixelStorei(U.UNPACK_ROW_LENGTH,gn),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Gn),ue.pixelStorei(U.UNPACK_SKIP_ROWS,$t),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,ds),Ae===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0)U.generateMipmap(ze);ue.unbindTexture()},this.initRenderTarget=function(y){if(et.get(y).__webglFramebuffer===void 0)tt.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)tt.setTextureCube(y,0);else if(y.isData3DTexture)tt.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)tt.setTexture2DArray(y,0);else tt.setTexture2D(y,0);ue.unbindTexture()},this.resetState=function(){K=0,ne=0,V=null,ue.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}var Lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ni{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var fy=new us(-1,1,1,-1,0,1);class Wp extends jt{constructor(){super();this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}}var py=new Wp;class Bs{constructor(e){this._mesh=new Ye(py,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Wa extends ni{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof kt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=$i.clone(e.uniforms),this.material=new kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new Bs(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Fl extends ni{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class yu extends ni{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Su{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wa(Lr),this.copyPass.material.blending=Gi,this.timer=new Rl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(Fl!==void 0){if(r instanceof Fl)n=!0;else if(r instanceof yu)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ol extends ni{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var Vp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zs extends ni{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(s,r,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new ln(s,r,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new ln(s,r,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=Vp;this.highPassUniforms=$i.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ce(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$i.clone(Lr.uniforms),this.blendMaterial=new kt({uniforms:this.copyUniforms,vertexShader:Lr.vertexShader,fragmentShader:Lr.fragmentShader,premultipliedAlpha:!0,blending:Zt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qe,this._oldClearAlpha=1,this._basic=new Pt,this._fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=zs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=zs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new kt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(0.5,0.5)},direction:{value:new ce(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}zs.BlurDirectionX=new ce(1,0);zs.BlurDirectionY=new ce(0,1);var Va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Mu extends ni{constructor(){super();this.isOutputPass=!0,this.uniforms=$i.clone(Va.uniforms),this.material=new Fa({name:Va.name,uniforms:this.uniforms,vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader}),this._fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},wt.getTransfer(this._outputColorSpace)===Ut)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===_a)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===xa)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===va)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===ya)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Ma)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Rs)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Sa)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var Xa=new D;function ii(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Xa.copy(t),Xa[i]=0,Xa.normalize();let c=0.5*a/(a+o),u=1-Xa.angleTo(e)/l;if(Math.sign(Xa[n])===1)return u*c;else return o/(a+o)+c+c*(1-u)}class qa extends kn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,_=new D,S=0.5/r;for(let f=0,m=0;f<u.length;f+=3,m+=2)switch(o.fromArray(u,f),l.copy(o),l.x-=Math.sign(l.x)*S,l.y-=Math.sign(l.y)*S,l.z-=Math.sign(l.z)*S,l.normalize(),u[f+0]=c.x*Math.sign(o.x)+l.x*s,u[f+1]=c.y*Math.sign(o.y)+l.y*s,u[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:_.set(1,0,0),h[m+0]=ii(_,l,"z","y",s,n),h[m+1]=1-ii(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),h[m+0]=1-ii(_,l,"z","y",s,n),h[m+1]=1-ii(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),h[m+0]=1-ii(_,l,"x","z",s,e),h[m+1]=ii(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),h[m+0]=1-ii(_,l,"x","z",s,e),h[m+1]=1-ii(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),h[m+0]=1-ii(_,l,"x","y",s,e),h[m+1]=1-ii(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),h[m+0]=ii(_,l,"x","y",s,e),h[m+1]=1-ii(_,l,"y","x",s,t);break}}static fromJSON(e){return new qa(e.width,e.height,e.depth,e.segments,e.radius)}}(()=>{let e=window.P;if(!e)return;let{ease:t,lerp:n,seg:i,clamp:s,$:r,win:a,ptr:o,still:l}=e,c=Math.PI/180,u=(x,b=1.2)=>(x=s(x,0,1),1+(b+1)*(x-1)**3+b*(x-1)**2),d=r("gl"),h=null;try{h=new vu({canvas:d,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(x){h=null}if(!h||!h.capabilities.isWebGL2){location.replace(window.ICE_FALLBACK||"lite.html");return}let g=e.smooth();e.band();let _=window.ICE_LOGOS??"logos/",S=window.ICE_BEAR??"",f=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],m=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","“Why did gold go up today?”","5m"]],E=(x)=>`${_}${x}.jpg`;r("bgrid").innerHTML=f.map(([x,b,P])=>`<a href="${P}" target="_blank" rel="noopener sponsored" aria-label="${x}"><img src="${E(b)}" alt="${x}" loading="lazy"></a>`).join("");let A=0.5,w=0.7,C=0.615,R=(x)=>x<A?x*C/A:x<w?C:C+(x-w)*(1-C)/(1-w),p=(x)=>x<=C?x*A/C:w+(x-C)*(1-w)/(1-C),M=[["Start",0],["Spin",p(0.045)],["Alerts",p(0.17)],["Inside",p(0.33)],["3D",A+0.015],["Brokers",p(0.665)],["Join",p(0.935)]],L=e.goldDays(),B=(x)=>{let b=x.b.slice(-16);return Math.max(...b.map((P)=>P[1]))-Math.min(...b.map((P)=>P[2]))},F=L.length?L.slice().sort((x,b)=>B(b)-B(x))[0]:null,X=0,z=6,O=1,K=null,ne=0,V={},se=(x)=>V[x]||(V[x]=r(x)),Z={};function j(x,b,P=16){if(b=Math.round(s(b,0,1)*400)/400,Z[x]===b)return;Z[x]=b;let k=se(x);k.style.opacity=b,k.style.transform=b>=1?"none":`translateY(${(1-b)*P}px)`}let Ne=(x,b)=>{if(b=Math.round(s(b,0,1)*400)/400,Z[x]===b)return;Z[x]=b,se(x).style.opacity=b},Ce=r("stage"),ie=r("view"),he=r("chap"),me=ie.clientWidth||innerWidth,ye=ie.clientHeight||innerHeight,Xe=Math.min(devicePixelRatio||1,2),_e=Math.min(Xe,1.5),yt=!1,G=1,Ue=172,$e=356,re=15,fe=3.5,xe=30,Te=-300,Pe=140,qe=116,He=70,ft=330,ht=190,at=7.5,U=40,en=()=>ye/(2*Math.tan(U/2*c));h.setPixelRatio(_e),h.setSize(me,ye,!1),h.toneMapping=Rs,h.toneMappingExposure=l?0.95:0.1;let je=new Su(h,new ln(me*_e,ye*_e,{type:mn,samples:2}));je.setPixelRatio(_e),je.setSize(me,ye);let At=new Pn(U,me/ye,5,20000);At.position.set(0,0,en());let ue=new wr,It=new wr,et=new us(-1,1,1,-1,0,1),tt={uV:{value:new ce(me*_e,ye*_e)},uT:{value:0},uA:{value:0},uK:{value:new D(0,0,9)}};It.add(new Ye(new Xt(2,2),new kt({uniforms:tt,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
    void main(){vec2 uv=gl_FragCoord.xy/uV;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
      vec3 col=mix(vec3(.006,.007,.016),vec3(.022,.021,.048),smoothstep(.15,1.,uv.y));
      float hz=0.;
      for(int i=0;i<2;i++){float fi=float(i);float x=a*(.3+.4*fi)+sin(uT*.05+fi*2.)*.12*a;float d=p.x-x-(p.y-.7)*(.35-.5*fi);
        hz+=exp(-d*d*9.)*smoothstep(.3,1.,uv.y)*(.6+.4*sin(uT*.12+fi*1.7));}
      col+=mix(vec3(.28,.22,.62),vec3(.12,.46,.62),.5+.5*sin(uT*.04))*hz*.075;
      vec2 c=p-vec2(a*.5,.57);col+=vec3(.32,.28,.62)*exp(-dot(c,c)*4.)*(.05+uA*.06);
      vec2 g=floor(gl_FragCoord.xy/3.);float h=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453);
      col+=vec3(.7,.75,.9)*step(.9993,h)*(.3+.3*sin(uT*.7+h*60.))*smoothstep(.45,.95,uv.y);
      if(uK.z<1.2){vec2 tp=vec2(uK.x*a,uK.y);float dr=length(p-tp);col+=vec3(.35,.7,.9)*exp(-pow((dr-uK.z*.6)*26.,2.))*(1.-uK.z/1.2)*.22;}
      gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`})));let Jt=new Ol(ue,At);Jt.clear=!1,Jt.clearDepth=!0;let T=new zs(new ce(me,ye),0.34,0.4,1.1),v=T.setSize.bind(T);T.setSize=(x,b)=>v(Math.round(x*0.6),Math.round(b*0.6));let H=new Wa({uniforms:{tDiffuse:{value:null},uT:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`});je.addPass(new Ol(It,et)),je.addPass(Jt),je.addPass(T),je.addPass(new Mu),je.addPass(H);let oe=new Cr(h),ae=new wr;ae.add(new Ye(new Na(100,48,24),new kt({side:Sn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let ge=(x,b,P,k,ve,be,Ke)=>{let Tt=new Ye(new Xt(x,b),new Pt({color:new Qe(be).multiplyScalar(Ke),side:Bn}));Tt.position.set(P,k,ve),Tt.lookAt(0,0,0),ae.add(Tt)};ge(80,18,0,78,20,16777215,4),ge(14,80,88,5,15,14085375,2.2),ge(14,80,-88,5,25,15130879,1.6),ge(60,30,10,25,-88,16777215,0.8),ue.environment=oe.fromScene(ae,0.02,0.1,1000).texture,ue.add(new El(9476280,0.18));let we=new Al(16777215,1.1);we.position.set(-300,600,800),ue.add(we);let J=new Ba(12101887,1.1,0,0),ee=new Ba(11070719,1.1,0,0);ue.add(J,ee);let Me=Math.min(8,h.capabilities.getMaxAnisotropy()),Fe=(x,b)=>{let P=document.createElement("canvas");return P.width=x,P.height=b,[P,P.getContext("2d")]},I=(x,b=!0,P=!0)=>{let k=new pl(x);if(b)k.colorSpace=Aa;if(k.anisotropy=Me,!P)k.generateMipmaps=!1,k.minFilter=zn;return k},Q="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",te=(x,b)=>`${x} ${b}px ${Q}`,le=(x,b,P,k,ve,be)=>{x.beginPath(),x.roundRect(b,P,k,ve,be)};function Ee(x,b,P,k,ve,be){x.save(),x.strokeStyle=ve,x.lineWidth=be,x.lineCap="round";for(let Ke=0;Ke<6;Ke++)x.save(),x.translate(b,P),x.rotate(Ke*Math.PI/3),x.beginPath(),x.moveTo(0,0),x.lineTo(0,-k),x.moveTo(-k*0.3,-k*0.72),x.lineTo(0,-k*0.48),x.lineTo(k*0.3,-k*0.72),x.stroke(),x.restore();x.restore()}let Ie=(x,b,P,k,ve)=>{x.fillStyle=ve,x.beginPath(),x.moveTo(b-k*0.35,P-k*0.45),x.lineTo(b+k*0.5,P),x.lineTo(b-k*0.35,P+k*0.45),x.closePath(),x.fill()},Oe=(x,b,P,k,ve)=>{x.fillStyle=ve,x.beginPath(),x.moveTo(b,P-k*0.55),x.lineTo(b+k*0.45,P),x.lineTo(b,P+k*0.55),x.lineTo(b-k*0.45,P),x.closePath(),x.fill()};function Se(x,b=256){let[P,k]=Fe(b,b),ve=k.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);return x.forEach(([be,Ke])=>ve.addColorStop(be,Ke)),k.fillStyle=ve,k.fillRect(0,0,b,b),I(P,!1)}let lt=Se([[0,"rgba(255,255,255,1)"],[0.25,"rgba(255,255,255,.45)"],[0.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),We=Se([[0,"rgba(0,0,0,.9)"],[0.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function Re(x,b,P,k){let[ve,be]=Fe(x,b);return be.shadowColor="#ffffff",be.shadowBlur=P*0.8,be.strokeStyle="#ffffff",be.lineWidth=3,le(be,P,P,x-P*2,b-P*2,k),be.stroke(),be.stroke(),I(ve,!1)}let nt={cardFrame:Re(256,160,16,30),phoneFrame:Re(256,530,12,40),holoFrame:(()=>{let[x,b]=Fe(256,512);return b.fillStyle="rgba(255,255,255,.08)",le(b,4,4,248,504,20),b.fill(),b.strokeStyle="#fff",b.lineWidth=3,b.stroke(),I(x,!1)})(),roundA:(()=>{let[x,b]=Fe(256,154);return b.fillStyle="#000",b.fillRect(0,0,256,154),b.fillStyle="#fff",le(b,0,0,256,154,30),b.fill(),I(x,!1)})(),snowMask:(()=>{let[x,b]=Fe(256,256);return b.fillStyle="#000",b.fillRect(0,0,256,256),Ee(b,128,128,92,"#ffffff",15),I(x,!1)})(),bar:(()=>{let[x,b]=Fe(256,8),P=b.createLinearGradient(0,0,256,0);return P.addColorStop(0,"#8f7dff"),P.addColorStop(1,"#5ee7ff"),b.fillStyle=P,b.fillRect(0,0,256,8),I(x)})()},Gt=3.103030303030303;function wn(x){let b=x.createLinearGradient(0,0,204.8,1083);b.addColorStop(0,"#141a33"),b.addColorStop(0.6,"#0a0d1a"),b.addColorStop(1,"#121a33"),x.fillStyle=b,x.fillRect(0,0,512,1083);let P=Gt;x.fillStyle="#e9edff",x.textBaseline="middle",x.font=te(600,10*P),x.fillText("9:41",20*P,17*P);for(let k=0;k<4;k++)le(x,(118+k*4)*P,(18-k*1.4)*P,2.6*P,(2+k*1.4)*P,0.6*P),x.fill();x.strokeStyle="rgba(233,237,255,.7)",x.lineWidth=0.8*P,le(x,138*P,13.5*P,15*P,7*P,2*P),x.stroke(),le(x,139.4*P,14.9*P,9.5*P,4.2*P,1.2*P),x.fill(),le(x,153.6*P,15.8*P,1.2*P,2.4*P,0.5*P),x.fill()}let[Dr,Bl]=Fe(512,1083),ks=I(Dr);function Nr(){let x=Bl,b=Gt;wn(x),x.textBaseline="top",x.fillStyle="rgba(233,237,255,.8)",x.font=te(600,10*b),x.fillText("Ice Update",16*b,31*b),Ee(x,512-18*b,36*b,5*b,"rgba(233,237,255,.8)",1.2*b),x.fillStyle="rgba(233,237,255,.66)",x.fillText("Gold · XAUUSD",16*b,47*b);let P=L[X];if(x.textBaseline="bottom",x.font=te(600,8*b),x.fillStyle="rgba(233,237,255,.5)",P)x.fillText("Replay of real gold · "+e.dateOf(P.t),16*b,1083-9*b);ks.needsUpdate=!0}let[Ei,Ur]=Fe(512,1083),Gs=I(Ei);function Ya(){let x=Ur,b=Gt;wn(x),x.textBaseline="top",x.fillStyle="#e9edff",x.font=te(800,20*b),x.fillText("Brokers",16*b,36*b),x.fillStyle="rgba(233,237,255,.66)",x.font=te(600,10*b),x.fillText("8 trusted brokers",16*b,62*b),Gs.needsUpdate=!0}let[Hs,Za]=Fe(512,133),Ws=I(Hs,!0,!1),ui="—",Ja="",Fr="#3ee6a4",Vs=!0,zl=0;function $a(){let x=Za,b=Gt;x.clearRect(0,0,512,133),x.textBaseline="top",x.font=te(800,22*b),x.fillStyle="#ffffff",x.fillText(ui,16*b,2*b),x.font=te(600,10*b),x.fillStyle=Fr,x.fillText(Ja,16*b,29*b),Ws.needsUpdate=!0,Vs=!1}let[kl,Ka]=Fe(512,680),y=I(kl),N=[],Y=f.map(([x,b],P)=>{let k=new Image,ve=new un(k);return ve.colorSpace=Aa,ve.anisotropy=Me,k.onload=()=>{ve.needsUpdate=!0;try{h.initTexture(ve)}catch(be){}W()},k.src=E(b),N[P]=k,ve});function W(){let x=Ka;x.clearRect(0,0,512,680),N.forEach((be,Ke)=>{if(!be||!be.complete||!be.naturalWidth)return;let Tt=Ke%2*274.432,Ge=Math.floor(Ke/2)*179.15306666666666;x.save(),le(x,Tt,Ge,237.568,142.5408,26),x.clip(),x.drawImage(be,Tt,Ge,237.568,142.5408),x.restore()}),y.needsUpdate=!0}let[q,Ae]=Fe(512,123),Be=I(q,!0,!1),de={e:0,msg:"",dirty:!0};function Le(x=0){let b=Ae,k=s(de.e,0,1.2),ve=n(53,148,k)*3.4133333333333336,be=n(15.5,30,Math.min(1,k))*3.4133333333333336;if(b.clearRect(0,0,512,123),le(b,256-ve/2,61.5-be/2,ve,be,be/2),b.fillStyle="#000",b.fill(),k>0.55){let Ke=s((k-0.55)/0.4,0,1);b.globalAlpha=Ke,b.textBaseline="middle";let Tt=256-ve/2+47.78666666666667;b.fillStyle="#f3c969",b.beginPath(),b.arc(Tt,61.5,(2.2+0.6*Math.sin(x*6))*3.4133333333333336,0,Math.PI*2),b.fill(),b.font=te(700,29.013333333333335),b.fillText(de.msg.startsWith("Gold")?"LIVE":"ICE",Tt+20.48,62),b.fillStyle="#ffffff",b.font=te(600,30.720000000000002),b.textAlign="right",b.fillText(de.msg,256+ve/2-40.96,62),b.textAlign="left",b.globalAlpha=1}Be.needsUpdate=!0,de.dirty=!1}let[Je,rt]=Fe(384,288),_t=I(Je,!0,!1);function Ve(x){let b=L[X];if(!b)return;let P=rt,k=384,ve=288,be=b.b.slice(0,z),Ke=b.b.length,Tt=2.526315789473684,Ge=1/0,ot=-1/0;b.b.forEach((Ct)=>{Ge=Math.min(Ge,Ct[2]),ot=Math.max(ot,Ct[1])});let pt=(Ct)=>6*Tt+(ot-Ct)/(ot-Ge)*(ve-12*Tt),Ht=k/Ke;P.clearRect(0,0,k,ve),P.strokeStyle="rgba(255,255,255,.07)",P.lineWidth=2;for(let Ct=1;Ct<4;Ct++)P.beginPath(),P.moveTo(0,ve*Ct/4),P.lineTo(k,ve*Ct/4),P.stroke();be.forEach(([Ct,Cn,dt,Ot],hn)=>{let tn=hn===be.length-1,In=tn?x:1,Un=Ht*hn+Ht/2,Fn=Ot>=Ct?"#3ee6a4":"#ff6a86",Wn=pt(Math.min(Ct,Ot)),Yn=pt(Math.max(Ct,Ot)),mi=pt(dt),Qi=pt(Cn);P.globalAlpha=tn?0.4+0.6*In:1,P.strokeStyle=P.fillStyle=Fn,P.lineWidth=2,P.beginPath(),P.moveTo(Un,mi),P.lineTo(Un,mi-(mi-Qi)*In),P.stroke();let ji=Math.max(3,Wn-Yn)*In;P.fillRect(Un-Ht*0.32,Wn-ji,Ht*0.64,ji),P.globalAlpha=1});let rn=be[be.length-1][3],Rn=b.b[0][0],fi=rn-Rn;P.setLineDash([6,6]),P.strokeStyle="rgba(255,255,255,.3)",P.lineWidth=2,P.beginPath(),P.moveTo(0,pt(rn)),P.lineTo(k,pt(rn)),P.stroke(),P.setLineDash([]),_t.needsUpdate=!0;let pi=K==null?rn:K;if(ui="$"+(pi+(rn-pi)*t(x)).toFixed(2),x>=1)K=rn;if(Ja=(fi>=0?"▲ +":"▼ ")+fi.toFixed(2)+" today",Fr=fi>=0?"#3ee6a4":"#ff6a86",Vs=!0,de.e>0.5&&de.msg.startsWith("Gold"))de.msg="Gold "+ui,de.dirty=!0}let mt=3.4594594594594597,[qt,Ft]=Fe(512,173),Lt=I(qt);function pn(){let x=Ft,b=mt;x.clearRect(0,0,512,173),le(x,0,0,512,173,14*b),x.fillStyle="rgba(246,246,250,.96)",x.fill(),le(x,12*b,10*b,30*b,30*b,10*b),x.fillStyle="#6a4cff",x.fill(),Ie(x,27*b,25*b,13*b,"#fff"),x.textBaseline="top",x.fillStyle="#17132a",x.font=te(600,10.5*b),x.fillText("Lesson 12",52*b,9*b),x.fillStyle="#6a6480",x.font=te(500,10*b),x.fillText("Support and resistance",52*b,22*b),le(x,52*b,37*b,84*b,4*b,2*b),x.fillStyle="#e4e1f2",x.fill(),Lt.needsUpdate=!0}let[ze,gn]=Fe(512,173),Et=I(ze,!0,!1),Gn="",$t=!1,ds=-1;function Tn(x=0){let b=gn,P=mt;if(b.clearRect(0,0,512,173),le(b,0,0,512,173,14*P),b.fillStyle="rgba(246,246,250,.96)",b.fill(),le(b,12*P,10*P,30*P,30*P,10*P),b.fillStyle="#17132a",b.fill(),Ee(b,27*P,25*P,8*P,"#fff",1.8*P),b.textBaseline="top",b.fillStyle="#17132a",b.font=te(600,10.5*P),b.fillText("Ask Ice",52*P,11*P),b.fillStyle="#6a6480",b.font=te(500,10*P),$t){b.fillText("Ice is typing",52*P,25*P);let k=52*P+b.measureText("Ice is typing ").width;for(let ve=0;ve<3;ve++){let be=Math.max(0,Math.sin(x*7-ve*0.9));b.globalAlpha=0.4+0.6*be,b.beginPath(),b.arc(k+ve*7*P,31*P-be*2*P,1.7*P,0,Math.PI*2),b.fill()}b.globalAlpha=1}else{let k=Gn;while(k.length>1&&b.measureText(k).width>90*P)k=k.slice(0,-1);b.fillText(k,52*P,25*P)}Et.needsUpdate=!0}function di([x,b,P,k,ve]){let[Ge,ot]=Fe(660,120);le(ot,2,2,656,116,36),ot.fillStyle="rgba(24,26,40,.95)",ot.fill(),ot.strokeStyle="rgba(255,255,255,.12)",ot.lineWidth=2,ot.stroke(),le(ot,24,28,64,64,20),ot.fillStyle=x,ot.fill();let pt=56,Ht=60;if(b==="play")Ie(ot,pt,Ht,26,"#fff");else if(b==="diamond")Oe(ot,pt,Ht,28,"#fff");else Ee(ot,pt,Ht,16,"#fff",4.4);return ot.textBaseline="alphabetic",ot.fillStyle="#f1f2ff",ot.font=te(600,24),ot.fillText(P,108,54),ot.fillStyle="#9aa0c2",ot.font=te(500,22),ot.fillText(k,108,86),ot.fillStyle="#8a85a0",ot.font=te(500,20),ot.textAlign="right",ot.fillText(ve,636,44),ot.textAlign="left",I(Ge)}let bt=m.map(di);function nn(){Nr(),Ya(),pn(),Tn(),Ve(1),$a(),W(),Le(),m.forEach((x,b)=>{let P=di(x);bt[b].image=P.image,bt[b].needsUpdate=!0,P.dispose()})}if(nn(),document.fonts&&document.fonts.ready)document.fonts.ready.then(nn);let cn=(x)=>new Qe(6219775).multiplyScalar(x),ke={titanium:new bn({color:9211802,metalness:1,roughness:0.3,envMapIntensity:1}),band:new bn({color:1842466,metalness:0.1,roughness:0.6}),backGlass:new bn({color:3882571,metalness:0,roughness:0.48,envMapIntensity:1.05}),bump:new bn({color:3816777,metalness:0,roughness:0.14,envMapIntensity:1.15}),lensRing:new bn({color:10790834,metalness:1,roughness:0.14,envMapIntensity:1.1}),lensGlass:new Ml({color:329224,metalness:0,roughness:0.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new bn({color:131587,roughness:0.1,metalness:0,emissive:1120836,emissiveIntensity:0.5}),dark:new bn({color:328967,roughness:0.4,metalness:0}),flash:new Pt({color:new Qe(16774108)}),logo:new bn({color:13948896,metalness:1,roughness:0.1,envMapIntensity:1.3,alphaMap:nt.snowMask,alphaTest:0.45}),scrA:new Pt({map:ks}),scrB:new Pt({map:Gs,transparent:!0,opacity:0,depthWrite:!1}),price:new Pt({map:Ws,transparent:!0,depthWrite:!1}),island:new Pt({map:Be,transparent:!0,depthWrite:!1}),mini:new Pt({map:y,transparent:!0,opacity:0,depthWrite:!1}),chart:new Pt({map:_t,transparent:!0,depthWrite:!1}),lesson:new Pt({map:Lt,transparent:!0,depthWrite:!1}),ask:new Pt({map:Et,transparent:!0,depthWrite:!1}),bar:new Pt({map:nt.bar,transparent:!0,depthWrite:!1}),glow:new Pt({color:new Qe(13221119),transparent:!0,opacity:0,blending:Zt,depthWrite:!1}),glass:new bn({color:0,metalness:0,roughness:0.05,envMapIntensity:1.2,transparent:!0,blending:Zt,depthWrite:!1}),scan:new kt({transparent:!0,depthWrite:!1,blending:Zt,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new bn({color:15317321,metalness:1,roughness:0.24,envMapIntensity:1.25})},Kt={};[["up",6219775],["dn",16738984]].forEach(([x,b])=>{let P=new Qe(b);Kt[x]={fill:new Pt({color:P.clone().multiplyScalar(0.9),transparent:!0,opacity:0.22,blending:Zt,depthWrite:!1}),edge:new Ia({color:P.clone().multiplyScalar(1.6),transparent:!0,opacity:0.9,blending:Zt,depthWrite:!1}),wick:new Pt({color:P.clone().multiplyScalar(1.3),transparent:!0,opacity:0.85,blending:Zt,depthWrite:!1})}});let An={up:new bn({color:3136668,emissive:3136668,emissiveIntensity:0.45,roughness:0.35,metalness:0.25}),dn:new bn({color:15751039,emissive:15751039,emissiveIntensity:0.45,roughness:0.35,metalness:0.25})},fs=new Ye(new Xt(7000,7000),new kt({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vW;void main(){float d=length(vW.xz);
      vec3 col=vec3(.005,.005,.01)+vec3(.05,.047,.085)*exp(-d*d/(300.*300.));
      float a=.86*(1.-smoothstep(500.,2300.,d));gl_FragColor=vec4(col,a);}`}));fs.rotation.x=-Math.PI/2,fs.renderOrder=1,ue.add(fs);let bu=new Rt,Dn=new Ln;ue.add(Dn);let Gl=[],Qa=[],xt=(x)=>(Qa.push(x),x),xn=(x)=>(Qa.push(x),x),En=(x,b)=>(x.add(b),Gl.push(b),b);function Hl(x,b,P){let k=new Er,ve=-x/2,be=-b/2;return k.moveTo(ve+P,be),k.lineTo(ve+x-P,be),k.absarc(ve+x-P,be+P,P,-Math.PI/2,0,!1),k.lineTo(ve+x,be+b-P),k.absarc(ve+x-P,be+b-P,P,0,Math.PI/2,!1),k.lineTo(ve+P,be+b),k.absarc(ve+P,be+b-P,P,Math.PI/2,Math.PI,!1),k.lineTo(ve,be+P),k.absarc(ve+P,be+P,P,Math.PI,Math.PI*1.5,!1),k}function Xp(x,b,P){let k=new Da(Hl(x,b,P),14),ve=k.attributes.position,be=k.attributes.uv;for(let Ke=0;Ke<ve.count;Ke++)be.setXY(Ke,ve.getX(Ke)/x+0.5,ve.getY(Ke)/b+0.5);return be.needsUpdate=!0,k}let Nn,sn,Ri,ja,Xs=[],Dt={},Or,Wl=[],qs=null,ps,ms,si,Br=[],wu=[],Vl=[],Ys,zr,kr,Gr,Zs,Hr,eo,Ci,gs,Ii,Tu=60,Au=Array.from({length:Tu},()=>({p:new D,v:new D,r:new D,w:new D,age:9,life:0,fy:0}));function Eu(){Gl.forEach((Ze)=>Ze.parent&&Ze.parent.remove(Ze)),Gl=[],Qa.forEach((Ze)=>Ze.dispose&&Ze.dispose()),Qa=[],G=Math.min(me/390,ye/800,1.6),Ue=172*G,$e=356*G,re=15*G,fe=3.5*G,xe=30*G,at=re/2,Dn.position.y=ye*0.03,Te=Dn.position.y-$e/2-80*G,bu.makeTranslation(0,Te,0).multiply(new Rt().makeScale(1,-1,1)).multiply(new Rt().makeTranslation(0,-Te,0)),fs.position.y=Te,Nn=En(Dn,new Ln),Nn.rotation.order="XZY",sn=new Ln,Nn.add(sn);let x=4*G,b=xt(new Rr(Hl(Ue,$e,xe),{depth:re-2*x,bevelEnabled:!0,bevelThickness:x,bevelSize:fe,bevelOffset:-fe,bevelSegments:5,curveSegments:14}));b.translate(0,0,-(re-2*x)/2),ja=new Ye(b,[ke.backGlass,ke.titanium]),sn.add(ja);let P=xt(new kn(1.4*G,1.3*G,re*0.62)),k=xt(new kn(1.3*G,1.4*G,re*0.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([Ze,Bt])=>{let St=new Ye(P,ke.band);St.position.set(Ze*(Ue/2+0.05*G),Bt*($e/2-46*G),0),sn.add(St)}),[[-1,-1],[1,-1]].forEach(([Ze,Bt])=>{let St=new Ye(k,ke.band);St.position.set(Ze*(Ue/2-34*G),Bt*($e/2+0.05*G),0),sn.add(St)});let ve=(Ze,Bt,St)=>{let Yt=new Ye(xt(new qa(2.4*G,Ze*G,5.5*G,2,1*G)),ke.titanium);Yt.position.set(Bt,St,0),sn.add(Yt)};ve(32,Ue/2+0.5*G,$e*0.16),ve(22,-Ue/2-0.5*G,$e*0.26),ve(22,-Ue/2-0.5*G,$e*0.14),ve(12,-Ue/2-0.5*G,$e*0.36);let be=new Ye(xt(new qa(14*G,1.2*G,4*G,2,0.5*G)),ke.dark);be.position.set(0,-$e/2+0.2*G,0),sn.add(be);let Ke=xt(new hs(0.9*G,0.9*G,1.2*G,10));for(let Ze=0;Ze<6;Ze++){let Bt=new Ye(Ke,ke.dark);Bt.position.set((18+Ze*3.4)*G,-$e/2+0.2*G,0),sn.add(Bt);let St=Bt.clone();St.position.x*=-1,sn.add(St)}let Tt=Ue-2*fe,Ge=$e-2*fe,ot=xe-fe,pt=xt(Xp(Tt,Ge,ot)),Ht=(Ze)=>$e/2-fe-Ze*G;Dt.A=new Ye(pt,ke.scrA),Dt.A.position.z=at+0.2*G,sn.add(Dt.A),Dt.B=new Ye(pt,ke.scrB),Dt.B.position.z=at+0.3*G,Dt.B.renderOrder=2,sn.add(Dt.B);let rn=Tt*133/512;Dt.price=new Ye(xt(new Xt(Tt,rn)),ke.price),Dt.price.position.set(0,Ht(60)-rn/2,at+0.35*G),Dt.price.renderOrder=2,sn.add(Dt.price);let Rn=Tt*0.84*680/512;Dt.mini=new Ye(xt(new Xt(Tt*0.84,Rn)),ke.mini),Dt.mini.position.set(0,Ht(84)-Rn/2,at+0.4*G),Dt.mini.renderOrder=3,sn.add(Dt.mini),Dt.island=new Ye(xt(new Xt(150*G,36*G)),ke.island),Dt.island.position.set(0,Ht(17),at+0.45*G),Dt.island.renderOrder=4,sn.add(Dt.island),Dt.scan=new Ye(pt,ke.scan),Dt.scan.position.z=at+0.5*G,Dt.scan.renderOrder=5,sn.add(Dt.scan),Dt.glow=new Ye(pt,ke.glow),Dt.glow.position.z=at+0.55*G,Dt.glow.renderOrder=5,sn.add(Dt.glow),Dt.glass=new Ye(pt,ke.glass),Dt.glass.position.z=at+1.9*G,Dt.glass.renderOrder=12,sn.add(Dt.glass),Xs=[["chart",152,114,161,ke.chart],["lesson",148,50,253.5,ke.lesson],["ask",148,50,311.5,ke.ask]].map(([Ze,Bt,St,Yt,Wt],On)=>{let Zn=Bt*G,gi=St*G,Jn=new Ln;Jn.position.set(0,Ht(Yt),at+(0.8+On*0.25)*G);let pe=new Ye(xt(new Xt(Zn,gi)),Wt);pe.renderOrder=6+On,Jn.add(pe),Nn.add(Jn);let ut=null;if(On)ut=new Ye(xt(new Xt(Zn*1.15,gi*1.5)),xn(new Pt({map:We,transparent:!0,opacity:0,depthWrite:!1}))),ut.position.set(0,Ht(Yt)-4*G,at+0.42*G),ut.renderOrder=3,Nn.add(ut);return{grp:Jn,mesh:pe,w:Zn,h:gi,shadow:ut,i:On}});let fi=84*G,pi=xt(new Xt(fi,4*G));pi.translate(fi/2,0,0),Or=new Ye(pi,ke.bar),Or.position.set(-74*G+52*G,25*G-39*G,0.3*G),Or.renderOrder=10,Xs[1].grp.add(Or);let vs=-re/2,Ct=new Ln;Ct.position.set(Ue/2-47*G,$e/2-47*G,vs),sn.add(Ct);let Cn=xt(new Rr(Hl(70*G,70*G,22*G),{depth:1.2*G,bevelEnabled:!0,bevelThickness:1.4*G,bevelSize:1.4*G,bevelOffset:-1.4*G,bevelSegments:4,curveSegments:12}));Cn.translate(0,0,-2.6*G),Ct.add(new Ye(Cn,ke.bump));let dt=-4*G,Ot=xt(new hs(10.5*G,10.5*G,2.4*G,40));Ot.rotateX(Math.PI/2);let hn=xt(new Ji(8.3*G,40)),tn=xt(new Ji(3.4*G,28)),In=xt(new Ji(3*G,24)),Un=xt(new Ji(1*G,12));[[12,12],[-14,12],[12,-14]].forEach(([Ze,Bt])=>{let St=new Ye(Ot,ke.lensRing);St.position.set(Ze*G,Bt*G,dt-1.2*G),Ct.add(St);let Yt=new Ye(hn,ke.lensGlass);Yt.position.set(Ze*G,Bt*G,dt-2.45*G),Yt.rotation.y=Math.PI,Ct.add(Yt);let Wt=new Ye(tn,ke.pupil);Wt.position.set(Ze*G,Bt*G,dt-2.5*G),Wt.rotation.y=Math.PI,Ct.add(Wt)});let Fn=new Ye(xt(new Ji(3.6*G,24)),ke.flash);Fn.position.set(-14*G,-6*G,dt-0.1*G),Fn.rotation.y=Math.PI,Ct.add(Fn);let Wn=new Ye(In,ke.dark);Wn.position.set(-14*G,-18*G,dt-0.1*G),Wn.rotation.y=Math.PI,Ct.add(Wn);let Yn=new Ye(Un,ke.dark);Yn.position.set(-1*G,-1*G,dt-0.1*G),Yn.rotation.y=Math.PI,Ct.add(Yn);let mi=new Ye(xt(new Xt(42*G,42*G)),ke.logo);mi.position.set(0,-14*G,vs-0.15*G),mi.rotation.y=Math.PI,sn.add(mi),Ri=En(ue,sn.clone(!0)),Ri.matrixAutoUpdate=!1,Ri.visible=!yt,Zs=En(ue,new Ye(xt(new Xt(Ue*2.2,Ue*0.9)),xn(new Pt({map:We,transparent:!0,opacity:0.6,depthWrite:!1})))),Zs.rotation.x=-Math.PI/2,Zs.position.set(0,Te+0.5,0),Zs.renderOrder=3,Hr=En(ue,new Ye(xt(new Xt(Ue*3.4,Ue*1.4)),xn(new Pt({map:lt,color:new Qe(10463487).multiplyScalar(0.35),transparent:!0,opacity:0.8,blending:Zt,depthWrite:!1})))),Hr.rotation.x=-Math.PI/2,Hr.position.set(0,Te+0.8,0),Hr.renderOrder=4;let Qi=ye*1.5,ji=Ue*1.9;eo=En(ue,new Ye(xt(new Pa(ji,Qi,48,1,!0)),xn(new kt({transparent:!0,depthWrite:!1,blending:Zt,side:Bn,uniforms:{uO:{value:1},uH:{value:Qi}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),eo.position.set(0,Te+Qi/2,-40*G),eo.renderOrder=8;let Di=240,es=new Float32Array(Di*3),$r=new Float32Array(Di);for(let Ze=0;Ze<Di;Ze++)es[Ze*3]=(Math.random()-0.5)*me*1.2,es[Ze*3+1]=Te+Math.random()*ye*1.4,es[Ze*3+2]=(Math.random()-0.5)*900,$r[Ze]=Math.random();let ts=xt(new jt);ts.setAttribute("position",new gt(es,3)),ts.setAttribute("seed",new gt($r,1)),Ci=En(ue,new Ar(ts,xn(new kt({transparent:!0,depthWrite:!1,blending:Zt,uniforms:{uT:{value:0},uF:{value:new D(0,0,0)},uFS:{value:0},uS:{value:1.6*_e},uFY:{value:Te},uHt:{value:ye*1.4},uR:{value:ji},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.6;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),Ci.frustumCulled=!1,Ci.renderOrder=9;let Kr=9,ns=new Float32Array(Kr*3),ys=new Float32Array(Kr);for(let Ze=0;Ze<Kr;Ze++)ns[Ze*3]=(Ze%2?1:-1)*me*(0.25+Math.random()*0.35),ns[Ze*3+1]=(Math.random()-0.3)*ye*0.9,ns[Ze*3+2]=450+Math.random()*350,ys[Ze]=Math.random();let Qr=xt(new jt);Qr.setAttribute("position",new gt(ns,3)),Qr.setAttribute("seed",new gt(ys,1)),gs=En(ue,new Ar(Qr,xn(new kt({transparent:!0,depthWrite:!1,blending:Zt,uniforms:{uT:{value:0},uS:{value:70*_e},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),gs.frustumCulled=!1,gs.renderOrder=40;let jr=Math.max(me,ye)*1.1;if(kr=En(Dn,new Ye(xt(new Xt(jr,jr)),xn(new Pt({map:lt,color:new Qe(6969560).multiplyScalar(0.3),transparent:!0,opacity:0.8,blending:Zt,depthWrite:!1})))),kr.position.z=-320*G,Gr=En(Dn,new Ye(xt(new Xt(Ue/0.906,$e/0.955)),xn(new Pt({map:nt.phoneFrame,color:cn(1.3),transparent:!0,opacity:0,blending:Zt,depthWrite:!1})))),Gr.position.z=30*G,Wl=[],qs=null,ps=ms=si=null,F){let Ze=F.b.slice(-16),Bt=Ze.length,St=1/0,Yt=-1/0;Ze.forEach((an)=>{St=Math.min(St,an[2]),Yt=Math.max(Yt,an[1])}),ht=190*G;let Wt=ht/(Yt-St),On=$e-50*G,Zn=On/Bt,gi=Math.min(15*G,Zn*0.7),Jn=8*G;ps=new Ye(pt,xn(new Pt({map:lt,color:cn(0.8),transparent:!0,opacity:0,blending:Zt,depthWrite:!1}))),ps.position.z=at+1*G,ps.renderOrder=13,Nn.add(ps),ms=new Ye(xt(new Xt(Ue-26*G,On)),xn(new Pt({map:nt.holoFrame,color:cn(0.8),transparent:!0,opacity:0,blending:Zt,depthWrite:!1,side:Bn}))),ms.renderOrder=14,Nn.add(ms);let pe=xt(new kn(1,1,1)),ut=xt(new _l(pe));Ze.forEach(([an,ao,Qu,oc],ju)=>{let lc=oc>=an?Kt.up:Kt.dn,cm=(Math.min(an,oc)-St)*Wt,ed=Math.max(3*G,Math.abs(oc-an)*Wt),hm=Math.max(2,(ao-Qu)*Wt),er=new Ln;er.position.set(0,Zn*(ju+0.5)-On/2,at+1*G),er.scale.z=0.001,er.visible=!1;let tr=new Ye(pe,lc.fill);tr.scale.set(gi,gi,ed),tr.position.z=Jn+cm+ed/2,tr.renderOrder=15;let oo=new dl(ut,lc.edge);oo.scale.copy(tr.scale),oo.position.copy(tr.position),oo.renderOrder=16;let lo=new Ye(pe,lc.wick);lo.scale.set(1.6*G,1.6*G,hm),lo.position.z=Jn+((ao+Qu)/2-St)*Wt,lo.renderOrder=15,er.add(tr,oo,lo),Nn.add(er);let td={grp:er,i:ju,top:Jn+(ao-St)*Wt};if(Wl.push(td),ao===Yt)qs=td});let zt=120,ri=new Float32Array(zt*3),$n=new Float32Array(zt);for(let an=0;an<zt;an++)ri[an*3]=(Math.random()-0.5)*(Tt-20*G),ri[an*3+1]=(Math.random()-0.5)*($e-60*G),$n[an]=Math.random();let Kn=xt(new jt);Kn.setAttribute("position",new gt(ri,3)),Kn.setAttribute("seed",new gt($n,1)),si=new Ar(Kn,xn(new kt({transparent:!0,depthWrite:!1,blending:Zt,uniforms:{uT:{value:0},uH:{value:ht},uZ0:{value:at+2*G},uOp:{value:0},uS:{value:2.6*G*_e},uC:{value:cn(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),si.frustumCulled=!1,si.visible=!1,si.renderOrder=17,Nn.add(si),r("hiv").textContent="$"+Yt.toFixed(2),r("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${e.dateOf(F.t)}.`}ft=Math.min(330,me*0.86);let ea=ft*120/660;wu=bt.map((Ze,Bt)=>{let St=En(Dn,new Ye(xt(new Xt(ft,ea)),xn(new Pt({map:Ze,transparent:!0,opacity:0,depthWrite:!1}))));return St.renderOrder=30+Bt,St.visible=!1,{m:St,i:Bt}}),qe=116*G,He=qe*0.6,Pe=Math.min(140*G,me*0.33),Br=f.map(([Ze,Bt,St],Yt)=>{let Wt=En(Dn,new Ln);Wt.visible=!1,Wt.rotation.order="YXZ";let On=new Ye(xt(new Xt(qe/0.875,He/0.8)),xn(new Pt({map:nt.cardFrame,color:cn(1.2),transparent:!0,opacity:0,blending:Zt,depthWrite:!1})));On.position.z=-0.6*G,Wt.add(On);let Zn=new Ye(xt(new Xt(qe,He)),xn(new Pt({map:Y[Yt],alphaMap:nt.roundA,transparent:!0})));return Zn.userData.url=St,Wt.add(Zn),{grp:Wt,card:Zn,glow:On,i:Yt,n:Ze,u:St}}),Ys=En(Dn,new Ye(xt(new Ua(Pe*1.2,0.8*G,8,200)),xn(new Pt({color:cn(1.3),transparent:!0,opacity:0,blending:Zt,depthWrite:!1})))),Ys.rotation.x=Math.PI/2,zr=En(Dn,new Ye(xt(new Xt(Pe*3.4,Pe*3.4)),xn(new Pt({map:lt,color:cn(0.3),transparent:!0,opacity:0,blending:Zt,depthWrite:!1})))),zr.rotation.x=-Math.PI/2,Vl=[];for(let Ze=0;Ze<8;Ze++){let Bt=Ze%3!==1,St=(16+Ze*7%20)*G,Yt=9*G,Wt=En(Dn,new Ln);Wt.add(new Ye(xt(new kn(Yt,St,Yt)),Bt?An.up:An.dn),new Ye(xt(new kn(1.5*G,St+14*G,1.5*G)),Bt?An.up:An.dn)),Vl.push({grp:Wt,i:Ze,a:Ze/8*Math.PI*2+0.4,r:Ue*(1.05+Ze%2*0.18),y:(Ze*37%70-35)*G})}Ii=En(Dn,new hl(xt(new hs(1,1,0.16,32)),ke.coin,Tu)),Ii.instanceMatrix.setUsage(Uh),Ii.visible=!1,Ii.frustumCulled=!1,ku()}setInterval(()=>{let x=X;if(++z>L[X].b.length)X=(X+1)%L.length,z=6,K=null;if(X!==x)Nr();ne=performance.now(),O=0;let b=L[X].b,P=b[z-1][3]>=(b[z-2]||b[z-1])[3];if(!l)gsap.fromTo(ke.price.color,P?{r:0.55,g:1,b:0.8}:{r:1,g:0.55,b:0.65},{r:1,g:1,b:1,duration:0.9,overwrite:!0})},l?4000:700);let to="“Why did gold go up today?”",Xl=0,Wr=0,Vr=0;function qp(x){if(l){if(Gn!==to)Gn=to,$t=!1,Tn();return}if(x<Wr){if($t&&Math.floor(x*10)!==ds)ds=Math.floor(x*10),Tn(x);return}if(Vr===0){if(Gn=to.slice(0,++Xl),$t=!1,Tn(x),Wr=x+0.06,Xl>=to.length)Vr=1,Wr=x+1.3}else if(Vr===1)$t=!0,Tn(x),Vr=2,Wr=x+2.2;else $t=!1,Xl=0,Vr=0,Gn="",Tn(x),Wr=x+0.3}let Ru={f:0.62};if(!l)gsap.fromTo(Ru,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function Cu(x){if(l)return;de.msg=x,gsap.killTweensOf(de),gsap.timeline().to(de,{e:1,duration:0.6,ease:"back.out(1.7)",onUpdate:()=>de.dirty=!0}).to(de,{e:0,duration:0.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>de.dirty=!0})}if(!l)setInterval(()=>{if(!document.hidden)Cu("Gold "+ui)},8000);let Hn=(()=>{let x=r("bearc"),b=x.getContext("2d"),P=Math.min(2,devicePixelRatio||1);if(x.width=96*P,x.height=136*P,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let k=BD.atlas.map((dt,Ot)=>{if(Ot>1&&Ot!==5)return{ok:!1};let hn={img:new Image,ok:!1};return hn.img.onload=()=>hn.ok=!0,hn.img.src=S+dt,hn}),ve=(dt)=>{let Ot=0;while(BD.f[dt+Ot])Ot++;return Ot},be={idle:ve("idle"),happy:ve("happy"),hello:ve("hello"),rw:ve("rw")},Ke=l||!be.rw?"hello":"rw",Tt=0,Ge=0,ot="idle",pt=null,Ht=null,rn=0,Rn="";if(Ke==="rw")gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:0.9,onComplete:()=>{Ke="hello",Tt=0}});function fi(dt){Ge+=dt;let Ot=Ke==="idle"?10:12;while(Ge>1/Ot)if(Ge-=1/Ot,++Tt>=be[Ke]){if(Tt=0,Ke!=="rw")Ke=ot}let hn=Ke+Tt;if(hn===Rn)return;let tn=BD.f[hn]||BD.f.idle0,In=k[tn[0]];if(!In||!In.ok)return;Rn=hn,b.setTransform(1,0,0,1,0,0),b.clearRect(0,0,x.width,x.height);let Un=x.height*0.92/160/(tn[0]===5?BD.rwq||1:1);b.translate(x.width/2,x.height-2*P),b.drawImage(In.img,tn[1],tn[2],tn[3],tn[4],-tn[5]*Un,-tn[6]*Un,tn[3]*Un,tn[4]*Un)}function pi(dt){if(dt===pt)return;pt=dt;let Ot=r("bub");if(Ht)Ht.kill();if(!dt){gsap.to(Ot,{opacity:0,scale:0.7,duration:0.3});return}Ot.textContent="",gsap.fromTo(Ot,{opacity:0,scale:0.7,y:6},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(1.8)"});let hn={n:0};Ht=gsap.to(hn,{n:dt.length,duration:l?0:Math.min(0.9,dt.length*0.03),ease:"none",onUpdate:()=>Ot.textContent=dt.slice(0,Math.round(hn.n))})}function vs(dt,Ot){if(performance.now()<rn)return;if(dt!==ot){if(ot=dt,Ke==="idle")Ke=dt,Tt=0}pi(Ot)}function Ct(dt){if(Ke!=="rw")Ke="happy",Tt=0;if(dt)pi(dt),rn=performance.now()+1800}function Cn(){if(!l)gsap.fromTo(x,{y:0},{y:-12,duration:0.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return x.addEventListener("pointerdown",()=>{Ct("Hehe! Tap Join free"),Cn()}),{frame:fi,set:vs,poke:Ct,hop:Cn}})(),ql=r("fx"),Pi=ql.getContext("2d"),Js=[],Yl=[0,0],Iu=-9,no=0,Pu=()=>{let x=Math.min(2,devicePixelRatio||1);ql.width=innerWidth*x,ql.height=innerHeight*x,Pi.setTransform(x,0,0,x,0,0)};Pu(),addEventListener("resize",Pu);function Yp(){if(!Js.length)return;Pi.clearRect(0,0,innerWidth,innerHeight);let x=performance.now();for(let b=Js.length-1;b>=0;b--){let P=Js[b],k=(x-P.t)/500;if(k>=1){Js.splice(b,1);continue}let ve=1-(1-k)**3,be=ve*30,Ke=10*(1-k);Pi.strokeStyle=`rgba(190,230,255,${(1-k)*0.8})`,Pi.lineWidth=1.6,Pi.beginPath(),Pi.moveTo(P.x+Math.cos(P.a)*be,P.y+Math.sin(P.a)*be),Pi.lineTo(P.x+Math.cos(P.a)*(be+Ke),P.y+Math.sin(P.a)*(be+Ke)),Pi.stroke()}if(!Js.length)Pi.clearRect(0,0,innerWidth,innerHeight)}let Zl=new Cl,Xr=new ce,Lu={s:1},$s=!1,qr=0,_s=0,Jl=0,$l=0,Du=0,Nu=0,Uu=0,Li={x:0,y:0,t:-9,s:0};if(!l)addEventListener("pointerdown",(x)=>{for(let b=0;b<8;b++)Js.push({x:x.clientX,y:x.clientY,a:b/8*Math.PI*2,t:performance.now()});Yl=[x.clientX/me,1-(x.clientY-no)/ye],Iu=performance.now()/1000},{passive:!0});d.addEventListener("pointerdown",(x)=>{$s=!0,Jl=Du=x.clientX,Nu=x.clientY,Uu=$l=performance.now(),_s=0}),addEventListener("pointermove",(x)=>{if(Li.x=x.clientX,Li.y=x.clientY-no,Li.t=performance.now()/1000,!$s)return;let b=performance.now(),P=x.clientX-Jl;qr=s(qr+P*0.45,-160,160),_s=P*0.45/Math.max(0.008,(b-$l)/1000),Jl=x.clientX,$l=b},{passive:!0}),addEventListener("pointercancel",()=>{$s=!1}),addEventListener("pointerup",(x)=>{if(!$s)return;if($s=!1,_s=s(_s,-500,500),Math.hypot(x.clientX-Du,x.clientY-Nu)<8&&performance.now()-Uu<450){Xr.set(x.clientX/me*2-1,-((x.clientY-no)/ye)*2+1),Zl.setFromCamera(Xr,At);let b=Br.filter((k)=>k.grp.visible).map((k)=>k.card),P=b.length?Zl.intersectObjects(b,!1)[0]:null;if(P){window.open(P.object.userData.url,"_blank","noopener");return}if(ja&&Zl.intersectObject(ja,!1).length&&!l)gsap.fromTo(Lu,{s:1},{s:1.035,duration:0.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),Cu("Join Ice Update · free")}});let Yr=new _n,Kl=!1;function Zp(){if(l||!Ii)return;Kl=!0,Ii.visible=!0;let x=Te-Dn.position.y;Au.forEach((b)=>{b.p.set((Math.random()-0.5)*me*0.95,ye*0.55+Math.random()*ye*0.45,-380+Math.random()*520),b.v.set((Math.random()-0.5)*70,-Math.random()*180,(Math.random()-0.5)*50),b.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),b.w.set((Math.random()-0.5)*9,(Math.random()-0.5)*5,(Math.random()-0.5)*9),b.age=-Math.random()*1.1,b.life=4.2+Math.random()*1.2,b.fy=x})}function Jp(x){if(!Kl)return;let b=9*G,P=0;if(Au.forEach((k,ve)=>{let be=0;if(k.age<k.life){if(P++,k.age+=x,k.age>0){k.v.y-=1350*x,k.p.addScaledVector(k.v,x),k.r.x+=k.w.x*x,k.r.y+=k.w.y*x,k.r.z+=k.w.z*x;let Ke=k.fy+b*0.16;if(k.p.y<Ke){if(k.p.y=Ke,Math.abs(k.v.y)>60)k.v.y=-k.v.y*0.3,k.w.multiplyScalar(0.55);else k.v.y=0;k.v.x*=0.8,k.v.z*=0.8,k.r.x=n(k.r.x,Math.round(k.r.x/Math.PI)*Math.PI,0.2),k.r.z=n(k.r.z,Math.round(k.r.z/Math.PI)*Math.PI,0.2),k.w.x*=0.8,k.w.z*=0.8}be=b*s((k.life-k.age)/0.6,0,1)}}Yr.position.copy(k.p),Yr.rotation.set(k.r.x,k.r.y,k.r.z),Yr.scale.setScalar(Math.max(be,0.0001)),Yr.updateMatrix(),Ii.setMatrixAt(ve,Yr.matrix)}),Ii.instanceMatrix.needsUpdate=!0,!P)Kl=!1,Ii.visible=!1}let $p=["h-a","h-b","h-n","h-h","h-d","h-c"].map((x)=>{let b=r(x).querySelector("h1,h2"),P=[];if(window.SplitText&&!l)try{P=new SplitText(b,{type:"words,chars"}).chars}catch(k){}return{id:x,chars:P,on:!1}}),Kp=(x)=>x.chars.length&&gsap.fromTo(x.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.02,ease:"power3.out",overwrite:!0}),Fu=["gold.","lessons.","answers.","brokers."],Ql=0;if(!l)setInterval(()=>{let x=r("rot");if((Z["h-a"]??1)<0.5)return;Ql=(Ql+1)%Fu.length,gsap.to(x.children,{yPercent:-60,opacity:0,duration:0.3,stagger:0.015,ease:"power2.in",onComplete:()=>{x.innerHTML=Fu[Ql].split("").map((b)=>`<span>${b}</span>`).join(""),gsap.from(x.children,{yPercent:60,opacity:0,duration:0.55,stagger:0.03,ease:"power3.out"})}})},3000);let Ou="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function Bu(x,b,P=0.6){if(l){x.textContent=b;return}let k=performance.now();cancelAnimationFrame(x._sr);let ve=()=>{let be=Math.min(1,(performance.now()-k)/(P*1000)),Ke=Math.floor(be*b.length),Tt=b.slice(0,Ke);for(let Ge=Ke;Ge<b.length;Ge++)Tt+=b[Ge]===" "?" ":Ou[Math.random()*Ou.length|0];if(x.textContent=Tt,be<1)x._sr=requestAnimationFrame(ve)};ve()}let Qp=["c1","c2","c3"].map((x)=>{let b=r(x).querySelector("b");return{id:x,b,text:b.textContent,on:!1}}),zu=[...document.querySelectorAll(".mag,.cta a,.endcta a")];if(zu.forEach((x)=>x.classList.add("mag")),!l)addEventListener("pointermove",(x)=>zu.forEach((b)=>{let P=b.getBoundingClientRect(),k=x.clientX-(P.left+P.width/2),ve=x.clientY-(P.top+P.height/2),be=Math.hypot(k,ve)<100;if(be||b._mag)b._mag=be,gsap.to(b,{x:be?k*0.25:0,y:be?ve*0.25:0,duration:0.6,ease:"power3.out"})}),{passive:!0});let jp=r("lines"),jl="http://www.w3.org/2000/svg",Zr=()=>{let x=document.createElementNS(jl,"g"),b=document.createElementNS(jl,"line"),P=document.createElementNS(jl,"circle");return P.setAttribute("r",3.5),x.append(b,P),jp.appendChild(x),{g:x,l:b,c:P,o:-1}},Ks=[Zr(),Zr(),Zr(),Zr(),Zr()];function Qs(x,b,P,k){if(k=Math.round(k*200)/200,k!==x.o)x.o=k,x.g.style.opacity=k;if(k<0.01)return;x.l.setAttribute("x1",b[0].toFixed(1)),x.l.setAttribute("y1",b[1].toFixed(1)),x.l.setAttribute("x2",P[0].toFixed(1)),x.l.setAttribute("y2",P[1].toFixed(1)),x.c.setAttribute("cx",P[0].toFixed(1)),x.c.setAttribute("cy",P[1].toFixed(1))}let em=(x,b,P)=>[s(b,x.left+8,x.right-8),s(P,x.top+6,x.bottom-6)],js={};function ku(){["c1","c2","c3","bk","hi"].forEach((x)=>{let b=se(x);js[x]={l:b.offsetLeft,t:b.offsetTop,w:b.offsetWidth}})}let Ki=new D;function ec(x,b=0,P=0,k=0){return Ki.set(b,P,k),x.localToWorld(Ki),Ki.project(At),[(Ki.x+1)*0.5*me,(1-Ki.y)*0.5*ye]}function tm(x,b,P){let k=1e9,ve=-1e9,be=1e9,Ke=-1e9;return[[-b/2,-P/2],[b/2,-P/2],[b/2,P/2],[-b/2,P/2]].forEach(([Tt,Ge])=>{let ot=ec(x,Tt,Ge);k=Math.min(k,ot[0]),ve=Math.max(ve,ot[0]),be=Math.min(be,ot[1]),Ke=Math.max(Ke,ot[1])}),{left:k,right:ve,top:be,bottom:Ke}}addEventListener("deviceorientation",(x)=>{if(x.gamma==null||l)return;o.tx=s(x.gamma/50,-0.4,0.4),o.ty=s((x.beta-50)/60,-0.4,0.4)},{passive:!0});let Gu=r("band").querySelector("p");if(Gu)Gu.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([x,b,P])=>`<div class="stat"><b data-n="${x}" data-pre="${b}">${b}${x}</b><span>${P}</span></div>`).join("")}</div>`);if(!l&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach((P)=>{let k=+P.dataset.n,ve=P.dataset.pre,be={v:k===0?100:0};P.textContent=ve+be.v,ScrollTrigger.create({trigger:P,start:"top 90%",once:!0,onEnter:()=>gsap.to(be,{v:k,duration:1.8,ease:"power2.out",onUpdate:()=>P.textContent=ve+Math.round(be.v)})})}),document.querySelectorAll(".band h2").forEach((P)=>{let k=[P];try{k=new SplitText(P,{type:"words"}).words}catch(ve){}gsap.from(k,{yPercent:60,opacity:0,stagger:0.06,duration:0.9,ease:"power3.out",scrollTrigger:{trigger:P,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach((P)=>{let k=[];try{k=new SplitText(P,{type:"words"}).words}catch(ve){}if(k.length)gsap.fromTo(k,{opacity:0.2},{opacity:1,stagger:0.05,ease:"none",scrollTrigger:{trigger:P,start:"top 90%",end:"bottom 55%",scrub:!0}})});let x=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(x,{opacity:0,y:40}),ScrollTrigger.batch(x,{start:"top 92%",onEnter:(P)=>gsap.to(P,{opacity:1,y:0,stagger:0.08,duration:0.9,ease:"power3.out"})});let b=null;addEventListener("pointermove",(P)=>{let k=P.target.closest?P.target.closest(".item,.step,.stat"):null;if(k){let ve=k.getBoundingClientRect(),be=(P.clientX-ve.left)/ve.width,Ke=(P.clientY-ve.top)/ve.height;k.style.setProperty("--mx",be*100+"%"),k.style.setProperty("--my",Ke*100+"%"),gsap.to(k,{rotateY:(be-0.5)*6,rotateX:-(Ke-0.5)*6,duration:0.5,ease:"power2.out",transformPerspective:800})}if(b&&b!==k)gsap.to(b,{rotateY:0,rotateX:0,duration:0.7}),b.style.setProperty("--my","-60%");b=k},{passive:!0})}let Hu=(x)=>`<div class="tr">${x.concat(x).map(([b,P,k])=>`<a href="${k}" target="_blank" rel="noopener sponsored" aria-label="${b}"><img src="${E(P)}" alt="${b}" loading="lazy"></a>`).join("")}</div>`;r("mq1").innerHTML=Hu(f),r("mq2").innerHTML=Hu([...f].reverse());let Wu=r("mq1").firstChild,nm=r("mq2").firstChild,io=0,xs=null,so=0;addEventListener("resize",()=>{so=0,xs=null});function im(x){if(!so)so=Wu.scrollWidth/2;let b=so;if(!b)return;let P=0.45*x*60;if(xs===null)xs=-b;if(io-=P,io<-b)io+=b;if(xs+=P,xs>0)xs-=b;Wu.style.transform=`translate3d(${io.toFixed(1)}px,0,0)`,nm.style.transform=`translate3d(${xs.toFixed(1)}px,0,0)`}he.innerHTML=M.map(([x],b)=>`<button type="button" aria-label="${x}" data-i="${b}"><span>${x}</span></button>`).join(""),he.addEventListener("click",(x)=>{let b=x.target.closest("button");if(!b)return;let P=Ce.offsetTop+(M[+b.dataset.i][1]+0.004)*(Ce.offsetHeight-innerHeight);if(g)g.scrollTo(P,{duration:2});else scrollTo({top:P,behavior:l?"auto":"smooth"})});let Vu=0,Xu=null;Eu();function qu(){let x=[];ue.traverse((b)=>{if(!b.visible)x.push(b),b.visible=!0});try{h.compile(ue,At),h.compile(It,et)}catch(b){}x.forEach((b)=>b.visible=!1),[ks,Gs,Ws,y,Be,_t,Lt,Et,...bt,lt,We,nt.roundA,nt.snowMask,nt.cardFrame,nt.phoneFrame,nt.holoFrame,nt.bar].forEach((b)=>{try{h.initTexture(b)}catch(P){}})}qu();let Yu=me,tc=ye,Zu=0;addEventListener("resize",()=>{me=ie.clientWidth||innerWidth,ye=ie.clientHeight||innerHeight,h.setSize(me,ye,!1),je.setSize(me,ye),At.aspect=me/ye,At.updateProjectionMatrix(),tt.uV.value.set(me*_e,ye*_e),clearTimeout(Zu),Zu=setTimeout(()=>{if(Math.abs(me-Yu)>2||Math.abs(ye-tc)/tc>0.15)Yu=me,tc=ye,Eu(),qu();else ku()},250)});function nc(x){if(_e=x,h.setPixelRatio(x),je.setPixelRatio(x),je.setSize(me,ye),tt.uV.value.set(me*x,ye*x),Ci)Ci.material.uniforms.uS.value=1.6*x;if(gs)gs.material.uniforms.uS.value=70*x;if(si)si.material.uniforms.uS.value=2.6*G*x}function sm(){if(yt=!0,T.enabled=!1,Ri)Ri.visible=!1;nc(1)}let ic=0,sc=0,ro=0,rm=0;function am(x){if(/[?&]full\b/.test(location.search))return;if(ic+=x,++sc<50)return;let b=ic/sc;if(ic=0,sc=0,b>0.022222222222222223){if(ro=0,_e>1.01)nc(Math.max(1,_e-0.25));else if(!yt&&++rm>=2)sm()}else if(b<0.017543859649122806){if(++ro>=4&&_e<Math.min(Xe,1.75)-0.01)ro=0,nc(Math.min(Xe,1.75,_e+0.125))}else ro=0}let om=performance.now()/1000,Ju=-1,rc=!1,$u=0,ac=-1,lm=0,Jr=0,Ku=!1;e.loop((x)=>{let b=Math.min(0.05,x-($u||x));$u=x;let P=Ce.getBoundingClientRect(),k=ye,ve=P.bottom>0;no=Math.min(0,P.bottom-ye),Yp(),Hn.frame(b);let be=P.bottom>innerHeight*0.5;if(be!==Xu)Xu=be,he.style.opacity=be?1:0,he.style.pointerEvents=be?"auto":"none";if(P.bottom<innerHeight)im(b);if(!ve){Hn.set("idle","");return}if(Ku)am(b);Ku=!0;let Ke=e.prog(Ce);if(Jr+=(Ke-Jr)*(1-Math.exp(-b*8)),Math.abs(Ke-Jr)<0.00001)Jr=Ke;let Tt=Jr,Ge=R(Tt),ot=i(Tt,A,w),pt=t(i(ot,0,0.14))*(1-t(i(ot,0.86,1)));if(O<1){if(O=s((performance.now()-ne)/380,0,1),lm++%3===0||O>=1)Ve(O)}if(Vs&&(++zl%2===0||O>=1))$a();if(de.dirty||de.e>0.55)Le(x);qp(x),Or.scale.x=Math.max(0.001,Ru.f);let Ht=x-om,rn=l?1:t(s(Ht/1.5,0,1));h.toneMappingExposure=l?0.95:0.1+0.85*t(s(Ht/1.2,0,1));let Rn=l?1:i(Ht,0.75,1.15);ke.glow.opacity=l?0:Math.sin(Math.PI*i(Ht,0.75,1.5))*0.35;let fi=t(i(Ge,0.04,0.085)),pi=t(i(Ge,0.105,0.14)),vs=Ge<0.14?180*fi+180*pi:0,Ct=t(i(Ge,0.155,0.19))*(1-t(i(Ge,0.27,0.3))),Cn=t(i(Ge,0.3,0.36))*(1-t(i(Ge,0.55,0.61))),dt=t(i(Ge,0.62,0.67))*(1-t(i(Ge,0.86,0.9))),Ot=t(i(Ge,0.9,0.95)),hn=l?0:Math.sin(x*0.9)*4,tn=-18+(l?0:Math.sin(x*0.45)*6)+vs;tn=n(tn,0,Math.max(Cn,dt,Ot,Ct)),tn+=o.x*20*(1-dt);let In=n(6,54,Cn)-o.y*8;In=n(In,4,Math.max(dt,Ct));let Un=n(0,-30,Cn),Fn=n(1,0.9,Cn)*n(1,0.6,dt)*n(1,0.82,Ct)*n(1,0.86,Ot)*n(0.94,1,rn)*Lu.s,Wn=hn+Cn*10-dt*k*0.05+Ct*k*0.1-Ot*k*0.08+(1-rn)*60;if(pt>0){let pe=t(i(ot,0.25,0.82));In=n(In,56-o.y*6,pt),tn=n(tn,o.x*10,pt),Un=n(Un,pe*35,pt),Fn=n(Fn,1.06,pt),Wn=n(Wn,k*0.14+hn*0.5,pt)}if(!$s)_s+=(-24*qr-2*Math.sqrt(24)*_s)*b,qr+=_s*b;Nn.position.set(0,-Wn,0),Nn.rotation.set(-In*c,(tn+qr)*c,-Un*c),Nn.scale.setScalar(Fn),ke.scan.uniforms.uY.value=1.3-x*0.22%1.3,ke.scan.uniforms.uO.value=Rn;let Yn=x*0.18,mi=l?0:Math.sin(x*1.2)*0.5+0.5;J.position.set(Math.cos(Yn)*420,160+Math.sin(Yn*0.7)*100,260+Math.sin(Yn)*180),ee.position.set(-Math.cos(Yn*0.8)*420,-60+Math.cos(Yn*0.5)*100,240-Math.sin(Yn*0.8)*180);let Qi=Ge>0.35&&Ge<0.57?1:0;kr.material.opacity=(0.5+0.15*mi+Math.max(Qi,dt,pt)*0.2)*rn,kr.position.y=-Wn,kr.scale.setScalar(Fn);let ji=Dn.position.y-Wn-$e/2*Fn-Te;Zs.material.opacity=0.65*s(1-ji/260,0.15,1)*rn,Zs.scale.set(Fn*(1+ji/400),1,1),Hr.material.opacity=(0.8-Cn*0.3-pt*0.25)*Rn,eo.material.uniforms.uO.value=rn*(1-pt*0.5),Ys.material.opacity=dt*(0.55+0.25*mi),Ys.position.y=-(Pe*0.42+He*0.7),Ys.scale.setScalar(n(0.4,1,dt)),zr.material.opacity=dt*0.6,zr.position.y=Ys.position.y-0.5,zr.scale.setScalar(n(0.4,1,dt));let Di=0;for(let pe=0;pe<M.length;pe++)if(Tt+0.001>=M[pe][1])Di=pe;if(Di!==ac){if(ac>=0&&!l)Hn.hop();[...he.children].forEach((pe,ut)=>{pe.classList.toggle("on",ut===Di),pe.classList.toggle("show",ut===Di)}),clearTimeout(Vu),Vu=setTimeout(()=>he.querySelectorAll(".show").forEach((pe)=>pe.classList.remove("show")),1600),ac=Di}let es=s(1-t(i(Ge,0.02,0.07))+t(i(Ge,0.92,0.97)),0,1)*rn;Vl.forEach((pe)=>{if(pe.grp.visible=es>0.01,!pe.grp.visible)return;let ut=pe.r*n(1.5,1,es),zt=pe.a+(l?0:Math.sin(x*0.12+pe.i)*0.05);pe.grp.position.set(Math.sin(zt)*ut,-(pe.y+Math.cos(zt)*ut*0.2)+(l?0:Math.sin(x*0.8+pe.i*1.3)*6*G),Math.cos(zt)*ut*0.6),pe.grp.rotation.set(0,(l?20:x*14+pe.i*40)*c,-Math.sin(x*0.5+pe.i)*6*c),pe.grp.scale.setScalar(es)}),wu.forEach((pe)=>{let ut=l?Ct>0.5?1:0:u(i(Ge,0.18+pe.i*0.02,0.215+pe.i*0.02)),zt=t(i(Ge,0.265+pe.i*0.006,0.295+pe.i*0.006)),ri=s(ut*2,0,1)*(1-zt);if(pe.m.visible=ri>0.001,!pe.m.visible)return;pe.m.material.opacity=ri;let $n=n(-$e*0.3,-k*0.3+pe.i*66*G,ut)-zt*k*0.25,Kn=n(-40,40+(2-pe.i)*14,ut)+zt*80;pe.m.position.set((pe.i-1)*zt*100,-$n,Kn),pe.m.rotation.x=-((1-ut)*-40+zt*12)*c,pe.m.scale.setScalar(n(0.35,1,ut))});let $r=0,ts=t(i(Ge,0.62,0.65))*(1-t(i(Ge,0.88,0.91)));Nn.updateMatrixWorld();let Kr=Math.abs(Nn.matrixWorld.elements[10])/Math.max(0.001,Fn),ns=Rn*(1-ts)*(1-pt)*s((Kr-0.12)/0.25,0,1);Xs.forEach((pe)=>{let ut=Ge<0.48?u(i(Ge,0.35+(pe.i+1)*0.014,0.41+(pe.i+1)*0.014)):1-t(i(Ge,0.53,0.57));if(pe.i===2)$r=ut;if(pe.grp.position.z=at+(0.8+pe.i*0.25)*G+Math.max(0,ut)*(pe.i+1)*62*G,pe.mesh.material.opacity=ns,pe.shadow)pe.shadow.material.opacity=s(ut,0,1)*0.5*ns,pe.shadow.scale.setScalar(1+Math.max(0,ut)*0.3)}),ke.bar.opacity=ns;let ys=i(Ge,0.57,0.61);Gr.material.opacity=ys>0&&ys<1?(1-ys)*0.5:0,Gr.scale.setScalar((1+ys*0.35)*Fn),Gr.position.y=-Wn,ke.scrA.color.setScalar(Rn),ke.price.opacity=Rn*(1-ts),ke.island.opacity=Rn,ke.scrB.opacity=ts*Rn;let Qr=i(Ge,0.66,0.73),jr=t(i(Ge,0.85,0.89));if(ke.mini.opacity=ts*s(1-t(i(Ge,0.66,0.7))+jr,0,1),ps)ps.material.opacity=pt*0.7,ms.material.opacity=pt*0.3,ms.visible=pt>0.01,ms.position.z=at+8*G+x*0.3%1*ht,si.visible=pt>0.01&&!yt,si.material.uniforms.uOp.value=pt,si.material.uniforms.uT.value=x,Wl.forEach((pe)=>{let ut=l?pt>0.5?1:0:u(i(ot,0.12+pe.i*0.018,0.24+pe.i*0.018),1.1)*(1-t(i(ot,0.84,0.95)));if(pe.grp.visible=ut>0.003,pe.grp.visible)pe.grp.scale.z=Math.max(0.001,ut)});let ea=a(ot,0.42,0.84,0.04);Ne("hi",ea);let Ze=t(i(Ge,0.73,0.85))*315,Bt=Ge>0.655&&Ge<0.895,St=-1,Yt=-1e9;Br.forEach((pe)=>{if(pe.grp.visible=Bt,!Bt)return;let ut=(pe.i*45-Ze)*Math.PI/180,zt=(l?1:u(i(Qr,pe.i*0.06,pe.i*0.06+0.5)))*(1-jr),ri=Math.sin(ut)*Pe,$n=Math.cos(ut)*Pe,Kn=Math.cos(ut)*Pe*0.42+10*G+(l?0:Math.sin(x*1.2+pe.i)*2.5*G),an=Math.max(0,Math.cos(ut))**4;if(pe.grp.position.set(ri*zt,-(Kn*zt-(1-zt)*k*0.02)+an*6*G,$n*zt),pe.grp.rotation.set(-(1-zt)*50*c,-Math.sin(ut)*22*zt*c,0),pe.grp.scale.setScalar(n(0.25,1+an*0.16,zt)),pe.card.material.opacity=n(0.2,0.6+0.4*an,s(zt,0,1)),pe.glow.material.opacity=an*s(zt,0,1)*0.55,$n*zt>Yt)Yt=$n*zt,St=pe.i});let Wt=a(Ge,0.72,0.86,0.02);if(Ne("bk",Wt),Wt>0&&St!==Ju){if(Ju=St,Bu(r("bkn"),Br[St].n,0.5),!l)gsap.fromTo("#bkn",{y:8,opacity:0.4},{y:0,opacity:1,duration:0.5,ease:"power3.out",overwrite:!0})}if(Ge>0.935&&!rc)rc=!0,Zp(),Hn.poke(),Hn.hop();else if(Ge<0.9)rc=!1;if(Jp(b),At.position.set(0,pt*90+dt*30,en()*n(1,1.05,Ot)*n(1,0.97,pt)),At.lookAt(0,-pt*20+dt*8,0),At.updateMatrixWorld(),ue.updateMatrixWorld(),Ri&&Ri.visible)Ri.matrix.multiplyMatrices(bu,sn.matrixWorld),Ri.updateMatrixWorld(!0);let On=x-Li.t<0.5;Li.s=n(Li.s,On?1:0,1-Math.exp(-b*6)),Xr.set(Li.x/me*2-1,-(Li.y/ye)*2+1),Ki.set(Xr.x,Xr.y,0.5).unproject(At).sub(At.position).normalize();let Zn=-At.position.z/Ki.z;Ci.material.uniforms.uF.value.copy(At.position).addScaledVector(Ki,Zn),Ci.material.uniforms.uFS.value=Li.s,Ci.material.uniforms.uT.value=x,Ci.material.uniforms.uO.value=rn,gs.material.uniforms.uT.value=x,gs.material.uniforms.uO.value=rn,j("h-a",1-t(i(Ge,0.02,0.06)),-30),j("h-b",a(Ge,0.05,0.15)),j("h-n",a(Ge,0.19,0.3)),j("c1",a(Ge,0.4,0.54)),j("c2",a(Ge,0.42,0.54)),j("c3",a(Ge,0.44,0.55)),j("h-h",a(ot,0.06,0.92),-16),j("h-d",a(Ge,0.64,0.88),-16),j("h-c",t(i(Ge,0.93,0.97)));let gi=Ge>0.95;if(se("h-c")._cta!==gi)se("h-c")._cta=gi,r("h-c").querySelector(".endcta").style.pointerEvents=gi?"auto":"none";if($p.forEach((pe)=>{let ut=Z[pe.id]??0;if(ut>0.05&&!pe.on)pe.on=!0,Kp(pe);else if(ut<0.01)pe.on=!1}),Qp.forEach((pe)=>{let ut=Z[pe.id]??0;if(ut>0.05&&!pe.on)pe.on=!0,Bu(pe.b,pe.text,0.7);else if(ut<0.01)pe.on=!1}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([pe,ut,zt],ri)=>{let $n=Z[pe]??0;if($n<0.01)return Qs(Ks[ri],0,0,0);let Kn=js[pe],an=[zt?Kn.l+Kn.w-34:Kn.l+34,Kn.t+(1-$n)*16];Qs(Ks[ri],an,em(tm(Xs[ut].mesh,Xs[ut].w,Xs[ut].h),an[0],an[1]),$n)}),Wt>0.01&&St>=0){let pe=ec(Br[St].card,0,-He/2);Qs(Ks[3],[me/2,js.bk.t-6],[pe[0],pe[1]+4],Wt)}else Qs(Ks[3],0,0,0);if(ea>0.01&&qs&&qs.grp.visible)Qs(Ks[4],[js.hi.l+js.hi.w-12,js.hi.t-4],ec(qs.grp,0,0,qs.top),ea);else Qs(Ks[4],0,0,0);if(P.bottom<innerHeight*0.6)Hn.set("idle","");else if(pt>0.3)Hn.set("happy","Real gold candles, in 3D!");else if(Ge<0.04)Hn.set("idle",l||Ht>3.3?"Hi, I'm Ice! Scroll down":"");else if(Ct>0.3)Hn.set("happy","Lessons come to your phone");else if(Cn>0.3)Hn.set("idle","Real prices, real lessons");else if(dt>0.3)Hn.set("happy","Practise on demo first!");else if(Ge>0.92)Hn.set("hello","Join free!");else Hn.set("idle","");Ne("hint",Ge<0.02&&Ht>1.6?1:0);let Jn=(Tt*100).toFixed(1)+"%";if(se("prog")._w!==Jn)se("prog")._w=Jn,se("prog").style.width=Jn;tt.uT.value=x,tt.uA.value=Math.max($r*Qi,dt,Ct*0.6,pt),tt.uK.value.set(Yl[0],Yl[1],x-Iu),H.uniforms.uT.value=x,je.render(b)})})();})();

(()=>{/*!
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
 */(()=>{var Am="188",Cm=0,Lf=1,Rm=2,zl=1,Pm=2,Wo=3,Xo=0,Tr=1,Hi=2,Xn=0,Bl=1,Yt=2,Df=3,Nf=4,Uf=5,qo=100,Lm=101,Dm=102,Nm=103,Um=104,Im=200,If=201,Om=202,Of=203,Fm=204,zm=205,Bm=206,km=207,Vm=208,Gm=209,Hm=210,Wm=211,Xm=212,qm=213,jm=214,Ym=0,Km=1,Zm=2,Ff=3,$m=4,Jm=5,Qm=6,eg=7,tg=0,ig=1,rg=2,Na=0,_h=1,Mh=2,yh=3,Sh=4,bh=5,wh=6,kl=7,Is=301,qn=302,Vl=303,Gl=304,ag=1e3,Th=1001,ng=1002,zr=1003,Eh=1004,zf=1005,ji=1006,sg=1007,Os=1008,ca=1009,og=1010,lg=1011,Hl=1012,Bf=1013,jn=1014,Ua=1015,ir=1016,kf=1017,Vf=1018,Fs=1020,ug=35902,hg=35899,cg=1021,fg=1022,on=1023,zs=1026,ln=1027,dg=1028,Gf=1029,Bs=1030,Hf=1031,Wf=1033,Ah=33776,Ch=33777,Rh=33778,Ph=33779,Xf=35840,qf=35841,jf=35842,Yf=35843,Kf=36196,Zf=37492,$f=37496,Jf=37488,Qf=37489,Lh=37490,ed=37491,td=37808,id=37809,rd=37810,ad=37811,nd=37812,sd=37813,od=37814,ld=37815,ud=37816,hd=37817,cd=37818,fd=37819,dd=37820,pd=37821,md=36492,gd=36494,vd=36495,xd=36283,_d=36284,Dh=36285,Md=36286,yd=0,pg=1,ks="",Nh="srgb",Sd="srgb-linear",bd="linear",wi="srgb",mg=512,gg=513,vg=514,wd=515,xg=516,_g=517,Td=518,Ed=519,un=35048,Ad="300 es",Cd=2e3;function Mg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var yg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yg.Float16Array=Float16Array);function Sg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Wl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bg(){let r=Wl("canvas");return r.style.display="block",r}var Rd={},Vs=null;function Pd(...r){let e="THREE."+r.shift();Vs?Vs("log",e,...r):console.log(e,...r)}function Ld(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function It(...r){r=Ld(r);let e="THREE."+r.shift();if(Vs)Vs("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Ot(...r){r=Ld(r);let e="THREE."+r.shift();if(Vs)Vs("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Yr(...r){let e=r.join(" ");e in Rd||(Rd[e]=!0,It(...r))}function wg(r,e,t){return new Promise(function(i,a){function n(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:a();break;case r.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}var Tg={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class Yn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let n=a.indexOf(t);n!==-1&&a.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let n=0,s=a.length;n<s;n++)a[n].call(this,e);e.target=null}}}var pr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xl=Math.PI/180,Uh=180/Math.PI;function Gs(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pr[r&255]+pr[r>>8&255]+pr[r>>16&255]+pr[r>>24&255]+"-"+pr[e&255]+pr[e>>8&255]+"-"+pr[e>>16&15|64]+pr[e>>24&255]+"-"+pr[t&63|128]+pr[t>>8&255]+"-"+pr[t>>16&255]+pr[t>>24&255]+pr[i&255]+pr[i>>8&255]+pr[i>>16&255]+pr[i>>24&255]).toLowerCase()}function Zt(r,e,t){return Math.max(e,Math.min(t,r))}function Eg(r,e){return(r%e+e)%e}function Ih(r,e,t){return(1-t)*r+t*e}function Oh(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Fh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ag(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Fh(e);if(t===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Cg(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Fh(e);if(t===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const Bc=class Bc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),n=this.x-e.x,s=this.y-e.y;return this.x=n*i-s*a+e.x,this.y=n*a+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bc.prototype.isVector2=!0;let Le=Bc;class Kn{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,n,s,l){let o=i[a+0],u=i[a+1],c=i[a+2],f=i[a+3],p=n[s+0],d=n[s+1],g=n[s+2],y=n[s+3];if(f!==y||o!==p||u!==d||c!==g){let m=o*p+u*d+c*g+f*y;m<0&&(p=-p,d=-d,g=-g,y=-y,m=-m);let v=1-l;if(m<.9995){let M=Math.acos(m),R=Math.sin(M);v=Math.sin(v*M)/R,l=Math.sin(l*M)/R,o=o*v+p*l,u=u*v+d*l,c=c*v+g*l,f=f*v+y*l}else{o=o*v+p*l,u=u*v+d*l,c=c*v+g*l,f=f*v+y*l;let M=1/Math.sqrt(o*o+u*u+c*c+f*f);o*=M,u*=M,c*=M,f*=M}}e[t]=o,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,a,n,s){let l=i[a],o=i[a+1],u=i[a+2],c=i[a+3],f=n[s],p=n[s+1],d=n[s+2],g=n[s+3];return e[t]=l*g+c*f+o*d-u*p,e[t+1]=o*g+c*p+u*f-l*d,e[t+2]=u*g+c*d+l*p-o*f,e[t+3]=c*g-l*f-o*p-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:i,_y:a,_z:n,_order:s}=e,{cos:l,sin:o}=Math,u=l(i/2),c=l(a/2),f=l(n/2),p=o(i/2),d=o(a/2),g=o(n/2);switch(s){case"XYZ":this._x=p*c*f+u*d*g,this._y=u*d*f-p*c*g,this._z=u*c*g+p*d*f,this._w=u*c*f-p*d*g;break;case"YXZ":this._x=p*c*f+u*d*g,this._y=u*d*f-p*c*g,this._z=u*c*g-p*d*f,this._w=u*c*f+p*d*g;break;case"ZXY":this._x=p*c*f-u*d*g,this._y=u*d*f+p*c*g,this._z=u*c*g+p*d*f,this._w=u*c*f-p*d*g;break;case"ZYX":this._x=p*c*f-u*d*g,this._y=u*d*f+p*c*g,this._z=u*c*g-p*d*f,this._w=u*c*f+p*d*g;break;case"YZX":this._x=p*c*f+u*d*g,this._y=u*d*f+p*c*g,this._z=u*c*g-p*d*f,this._w=u*c*f-p*d*g;break;case"XZY":this._x=p*c*f-u*d*g,this._y=u*d*f-p*c*g,this._z=u*c*g+p*d*f,this._w=u*c*f+p*d*g;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],n=t[8],s=t[1],l=t[5],o=t[9],u=t[2],c=t[6],f=t[10],p=i+l+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(c-o)*d,this._y=(n-u)*d,this._z=(s-a)*d}else if(i>l&&i>f){let d=2*Math.sqrt(1+i-l-f);this._w=(c-o)/d,this._x=.25*d,this._y=(a+s)/d,this._z=(n+u)/d}else if(l>f){let d=2*Math.sqrt(1+l-i-f);this._w=(n-u)/d,this._x=(a+s)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+f-i-l);this._w=(s-a)/d,this._x=(n+u)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:i,_y:a,_z:n,_w:s}=e,{_x:l,_y:o,_z:u,_w:c}=t;return this._x=i*c+s*l+a*u-n*o,this._y=a*c+s*o+n*l-i*u,this._z=n*c+s*u+i*o-a*l,this._w=s*c-i*l-a*o-n*u,this._onChangeCallback(),this}slerp(e,t){let{_x:i,_y:a,_z:n,_w:s}=e,l=this.dot(e);l<0&&(i=-i,a=-a,n=-n,s=-s,l=-l);let o=1-t;if(l<.9995){let u=Math.acos(l),c=Math.sin(u);o=Math.sin(o*u)/c,t=Math.sin(t*u)/c,this._x=this._x*o+i*t,this._y=this._y*o+a*t,this._z=this._z*o+n*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+a*t,this._z=this._z*o+n*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const kc=class kc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*a,this.y=n[1]*t+n[4]*i+n[7]*a,this.z=n[2]*t+n[5]*i+n[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,n=e.elements,s=1/(n[3]*t+n[7]*i+n[11]*a+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*a+n[12])*s,this.y=(n[1]*t+n[5]*i+n[9]*a+n[13])*s,this.z=(n[2]*t+n[6]*i+n[10]*a+n[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,{x:n,y:s,z:l,w:o}=e,u=2*(s*a-l*i),c=2*(l*t-n*a),f=2*(n*i-s*t);return this.x=t+o*u+s*f-l*c,this.y=i+o*c+l*u-n*f,this.z=a+o*f+n*c-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*a,this.y=n[1]*t+n[5]*i+n[9]*a,this.z=n[2]*t+n[6]*i+n[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this.z=Zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this.z=Zt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:i,y:a,z:n}=e,{x:s,y:l,z:o}=t;return this.x=a*o-n*l,this.y=n*s-i*o,this.z=i*l-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kc.prototype.isVector3=!0;let B=kc;var zh=new B,Dd=new Kn;const Vc=class Vc{constructor(e,t,i,a,n,s,l,o,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,n,s,l,o,u)}set(e,t,i,a,n,s,l,o,u){let c=this.elements;return c[0]=e,c[1]=a,c[2]=l,c[3]=t,c[4]=n,c[5]=o,c[6]=i,c[7]=s,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,n=this.elements,s=i[0],l=i[3],o=i[6],u=i[1],c=i[4],f=i[7],p=i[2],d=i[5],g=i[8],y=a[0],m=a[3],v=a[6],M=a[1],R=a[4],E=a[7],D=a[2],C=a[5],x=a[8];return n[0]=s*y+l*M+o*D,n[3]=s*m+l*R+o*C,n[6]=s*v+l*E+o*x,n[1]=u*y+c*M+f*D,n[4]=u*m+c*R+f*C,n[7]=u*v+c*E+f*x,n[2]=p*y+d*M+g*D,n[5]=p*m+d*R+g*C,n[8]=p*v+d*E+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],n=e[3],s=e[4],l=e[5],o=e[6],u=e[7],c=e[8];return t*s*c-t*l*u-i*n*c+i*l*o+a*n*u-a*s*o}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],n=e[3],s=e[4],l=e[5],o=e[6],u=e[7],c=e[8],f=c*s-l*u,p=l*o-c*n,d=u*n-s*o,g=t*f+i*p+a*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(a*u-c*i)*y,e[2]=(l*i-a*s)*y,e[3]=p*y,e[4]=(c*t-a*o)*y,e[5]=(a*n-l*t)*y,e[6]=d*y,e[7]=(i*o-u*t)*y,e[8]=(s*t-i*n)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,n,s,l){let o=Math.cos(n),u=Math.sin(n);return this.set(i*o,i*u,-i*(o*s+u*l)+s+e,-a*u,a*o,-a*(-u*s+o*l)+l+t,0,0,1),this}scale(e,t){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vc.prototype.isMatrix3=!0;let Vt=Vc;var Bh=new Vt,Nd=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let r={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer==="srgb"&&(a.r=Ia(a.r),a.g=Ia(a.g),a.b=Ia(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(a.r=Hs(a.r),a.g=Hs(a.g),a.b=Hs(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?"linear":this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({"srgb-linear":{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Nd,fromXYZ:Ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},srgb:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Nd,fromXYZ:Ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),r}var ri=Rg();function Ia(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Hs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ws;class Pg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=Wl("canvas")),Ws.width=e.width,Ws.height=e.height;let a=Ws.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),n=a.data;for(let s=0;s<n.length;s++)n[s]=Ia(n[s]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ia(t[i]/255)*255):t[i]=Ia(t[i]);return{data:t,width:e.width,height:e.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Lg=0;class kh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let n;if(Array.isArray(a)){n=[];for(let s=0,l=a.length;s<l;s++)a[s].isDataTexture?n.push(Vh(a[s].image)):n.push(Vh(a[s]))}else n=Vh(a);i.url=n}return t||(e.images[this.uuid]=i),i}}function Vh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Pg.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Dg=0,Gh=new B;class ur extends Yn{constructor(e=ur.DEFAULT_IMAGE,t=ur.DEFAULT_MAPPING,i=1001,a=1001,n=1006,s=1008,l=1023,o=1009,u=ur.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Gs(),this.name="",this.source=new kh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){It(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){It(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1;const Gc=class Gc{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,n=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a+s[12]*n,this.y=s[1]*t+s[5]*i+s[9]*a+s[13]*n,this.z=s[2]*t+s[6]*i+s[10]*a+s[14]*n,this.w=s[3]*t+s[7]*i+s[11]*a+s[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Zt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,a,n,s=.01,l=.1,o=e.elements,u=o[0],c=o[4],f=o[8],p=o[1],d=o[5],g=o[9],y=o[2],m=o[6],v=o[10];if(Math.abs(c-p)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(u+d+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(u+1)/2,E=(d+1)/2,D=(v+1)/2,C=(c+p)/4,x=(f+y)/4,A=(g+m)/4;return R>E&&R>D?R<.01?(i=0,a=.707106781,n=.707106781):(i=Math.sqrt(R),a=C/i,n=x/i):E>D?E<.01?(i=.707106781,a=0,n=.707106781):(a=Math.sqrt(E),i=C/a,n=A/a):D<.01?(i=.707106781,a=.707106781,n=0):(n=Math.sqrt(D),i=x/n,a=A/n),this.set(i,a,n,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(p-c)*(p-c));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-y)/M,this.z=(p-c)/M,this.w=Math.acos((u+d+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this.z=Zt(this.z,e.z,t.z),this.w=Zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this.z=Zt(this.z,e,t),this.w=Zt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gc.prototype.isVector4=!0;let Kt=Gc;class Ng extends Yn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let a=i.count;for(let n=0;n<a;n++)this.textures[n]=new ur({width:e,height:t,depth:i.depth}),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++){let l=this.textures[n],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new kh(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends Ng{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Id extends ur{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ug extends ur{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Wu=class Wu{constructor(e,t,i,a,n,s,l,o,u,c,f,p,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,n,s,l,o,u,c,f,p,d,g,y,m)}set(e,t,i,a,n,s,l,o,u,c,f,p,d,g,y,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=a,v[1]=n,v[5]=s,v[9]=l,v[13]=o,v[2]=u,v[6]=c,v[10]=f,v[14]=p,v[3]=d,v[7]=g,v[11]=y,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/Xs.setFromMatrixColumn(e,0).length(),n=1/Xs.setFromMatrixColumn(e,1).length(),s=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:i,y:a,z:n}=e,s=Math.cos(i),l=Math.sin(i),o=Math.cos(a),u=Math.sin(a),c=Math.cos(n),f=Math.sin(n);if(e.order==="XYZ"){let p=s*c,d=s*f,g=l*c,y=l*f;t[0]=o*c,t[4]=-o*f,t[8]=u,t[1]=d+g*u,t[5]=p-y*u,t[9]=-l*o,t[2]=y-p*u,t[6]=g+d*u,t[10]=s*o}else if(e.order==="YXZ"){let p=o*c,d=o*f,g=u*c,y=u*f;t[0]=p+y*l,t[4]=g*l-d,t[8]=s*u,t[1]=s*f,t[5]=s*c,t[9]=-l,t[2]=d*l-g,t[6]=y+p*l,t[10]=s*o}else if(e.order==="ZXY"){let p=o*c,d=o*f,g=u*c,y=u*f;t[0]=p-y*l,t[4]=-s*f,t[8]=g+d*l,t[1]=d+g*l,t[5]=s*c,t[9]=y-p*l,t[2]=-s*u,t[6]=l,t[10]=s*o}else if(e.order==="ZYX"){let p=s*c,d=s*f,g=l*c,y=l*f;t[0]=o*c,t[4]=g*u-d,t[8]=p*u+y,t[1]=o*f,t[5]=y*u+p,t[9]=d*u-g,t[2]=-u,t[6]=l*o,t[10]=s*o}else if(e.order==="YZX"){let p=s*o,d=s*u,g=l*o,y=l*u;t[0]=o*c,t[4]=y-p*f,t[8]=g*f+d,t[1]=f,t[5]=s*c,t[9]=-l*c,t[2]=-u*c,t[6]=d*f+g,t[10]=p-y*f}else if(e.order==="XZY"){let p=s*o,d=s*u,g=l*o,y=l*u;t[0]=o*c,t[4]=-f,t[8]=u*c,t[1]=p*f+y,t[5]=s*c,t[9]=d*f-g,t[2]=g*f-d,t[6]=l*c,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Og)}lookAt(e,t,i){let a=this.elements;return Er.subVectors(e,t),Er.lengthSq()===0&&(Er.z=1),Er.normalize(),hn.crossVectors(i,Er),hn.lengthSq()===0&&(Math.abs(i.z)===1?Er.x+=1e-4:Er.z+=1e-4,Er.normalize(),hn.crossVectors(i,Er)),hn.normalize(),ql.crossVectors(Er,hn),a[0]=hn.x,a[4]=ql.x,a[8]=Er.x,a[1]=hn.y,a[5]=ql.y,a[9]=Er.y,a[2]=hn.z,a[6]=ql.z,a[10]=Er.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,n=this.elements,s=i[0],l=i[4],o=i[8],u=i[12],c=i[1],f=i[5],p=i[9],d=i[13],g=i[2],y=i[6],m=i[10],v=i[14],M=i[3],R=i[7],E=i[11],D=i[15],C=a[0],x=a[4],A=a[8],I=a[12],U=a[1],G=a[5],V=a[9],O=a[13],Y=a[2],le=a[6],F=a[10],H=a[14],L=a[3],J=a[7],fe=a[11],Te=a[15];return n[0]=s*C+l*U+o*Y+u*L,n[4]=s*x+l*G+o*le+u*J,n[8]=s*A+l*V+o*F+u*fe,n[12]=s*I+l*O+o*H+u*Te,n[1]=c*C+f*U+p*Y+d*L,n[5]=c*x+f*G+p*le+d*J,n[9]=c*A+f*V+p*F+d*fe,n[13]=c*I+f*O+p*H+d*Te,n[2]=g*C+y*U+m*Y+v*L,n[6]=g*x+y*G+m*le+v*J,n[10]=g*A+y*V+m*F+v*fe,n[14]=g*I+y*O+m*H+v*Te,n[3]=M*C+R*U+E*Y+D*L,n[7]=M*x+R*G+E*le+D*J,n[11]=M*A+R*V+E*F+D*fe,n[15]=M*I+R*O+E*H+D*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],n=e[12],s=e[1],l=e[5],o=e[9],u=e[13],c=e[2],f=e[6],p=e[10],d=e[14],g=e[3],y=e[7],m=e[11],v=e[15],M=o*d-u*p,R=l*d-u*f,E=l*p-o*f,D=s*d-u*c,C=s*p-o*c,x=s*f-l*c;return t*(y*M-m*R+v*E)-i*(g*M-m*D+v*C)+a*(g*R-y*D+v*x)-n*(g*E-y*C+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],n=e[1],s=e[5],l=e[9],o=e[2],u=e[6],c=e[10];return t*(s*c-l*u)-i*(n*c-l*o)+a*(n*u-s*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],n=e[3],s=e[4],l=e[5],o=e[6],u=e[7],c=e[8],f=e[9],p=e[10],d=e[11],g=e[12],y=e[13],m=e[14],v=e[15],M=t*l-i*s,R=t*o-a*s,E=t*u-n*s,D=i*o-a*l,C=i*u-n*l,x=a*u-n*o,A=c*y-f*g,I=c*m-p*g,U=c*v-d*g,G=f*m-p*y,V=f*v-d*y,O=p*v-d*m,Y=M*O-R*V+E*G+D*U-C*I+x*A;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let le=1/Y;return e[0]=(l*O-o*V+u*G)*le,e[1]=(a*V-i*O-n*G)*le,e[2]=(y*x-m*C+v*D)*le,e[3]=(p*C-f*x-d*D)*le,e[4]=(o*U-s*O-u*I)*le,e[5]=(t*O-a*U+n*I)*le,e[6]=(m*E-g*x-v*R)*le,e[7]=(c*x-p*E+d*R)*le,e[8]=(s*V-l*U+u*A)*le,e[9]=(i*U-t*V-n*A)*le,e[10]=(g*C-y*E+v*M)*le,e[11]=(f*E-c*C-d*M)*le,e[12]=(l*I-s*G-o*A)*le,e[13]=(t*G-i*I+a*A)*le,e[14]=(y*R-g*D-m*M)*le,e[15]=(c*D-f*R+p*M)*le,this}scale(e){let t=this.elements,{x:i,y:a,z:n}=e;return t[0]*=i,t[4]*=a,t[8]*=n,t[1]*=i,t[5]*=a,t[9]*=n,t[2]*=i,t[6]*=a,t[10]*=n,t[3]*=i,t[7]*=a,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),n=1-i,{x:s,y:l,z:o}=e,u=n*s,c=n*l;return this.set(u*s+i,u*l-a*o,u*o+a*l,0,u*l+a*o,c*l+i,c*o-a*s,0,u*o-a*l,c*o+a*s,n*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,n,s){return this.set(1,i,n,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,{_x:n,_y:s,_z:l,_w:o}=t,u=n+n,c=s+s,f=l+l,p=n*u,d=n*c,g=n*f,y=s*c,m=s*f,v=l*f,M=o*u,R=o*c,E=o*f,{x:D,y:C,z:x}=i;return a[0]=(1-(y+v))*D,a[1]=(d+E)*D,a[2]=(g-R)*D,a[3]=0,a[4]=(d-E)*C,a[5]=(1-(p+v))*C,a[6]=(m+M)*C,a[7]=0,a[8]=(g+R)*x,a[9]=(m-M)*x,a[10]=(1-(p+y))*x,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),t.identity(),this;let s=Xs.set(a[0],a[1],a[2]).length(),l=Xs.set(a[4],a[5],a[6]).length(),o=Xs.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Kr.copy(this);let u=1/s,c=1/l,f=1/o;return Kr.elements[0]*=u,Kr.elements[1]*=u,Kr.elements[2]*=u,Kr.elements[4]*=c,Kr.elements[5]*=c,Kr.elements[6]*=c,Kr.elements[8]*=f,Kr.elements[9]*=f,Kr.elements[10]*=f,t.setFromRotationMatrix(Kr),i.x=s,i.y=l,i.z=o,this}makePerspective(e,t,i,a,n,s,l=2e3,o=!1){let u=this.elements,c=2*n/(t-e),f=2*n/(i-a),p=(t+e)/(t-e),d=(i+a)/(i-a),g,y;if(o)g=n/(s-n),y=s*n/(s-n);else if(l===2e3)g=-(s+n)/(s-n),y=-2*s*n/(s-n);else if(l===2001)g=-s/(s-n),y=-s*n/(s-n);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,a,n,s,l=2e3,o=!1){let u=this.elements,c=2/(t-e),f=2/(i-a),p=-(t+e)/(t-e),d=-(i+a)/(i-a),g,y;if(o)g=1/(s-n),y=s/(s-n);else if(l===2e3)g=-2/(s-n),y=-(s+n)/(s-n);else if(l===2001)g=-1/(s-n),y=-n/(s-n);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=g,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Wu.prototype.isMatrix4=!0;let ai=Wu;var Xs=new B,Kr=new ai,Ig=new B(0,0,0),Og=new B(1,1,1),hn=new B,ql=new B,Er=new B,Od=new ai,Fd=new Kn;class cn{constructor(e=0,t=0,i=0,a=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,n=a[0],s=a[4],l=a[8],o=a[1],u=a[5],c=a[9],f=a[2],p=a[6],d=a[10];switch(t){case"XYZ":this._y=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,u)):(this._y=Math.atan2(-f,n),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(o,n));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(o,n)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,n)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Zt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,n)):(this._x=Math.atan2(-c,d),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class Hh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Fg=0,zd=new B,qs=new Kn,Oa=new ai,jl=new B,jo=new B,zg=new B,Bg=new Kn,Bd=new B(1,0,0),kd=new B(0,1,0),Vd=new B(0,0,1),Gd={type:"added"},kg={type:"removed"},js={type:"childadded",child:null},Wh={type:"childremoved",child:null},Xh=!0,qh=!0;class hr extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hr.DEFAULT_UP.clone();let e=new B,t=new cn,i=new Kn,a=new B(1,1,1);function n(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ai},normalMatrix:{value:new Vt}}),this.matrix=new ai,this.matrixWorld=new ai,this.matrixAutoUpdate=Xh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jl.copy(e):jl.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(jo,jl,this.up):Oa.lookAt(jl,jo,this.up),this.quaternion.setFromRotationMatrix(Oa),a&&(Oa.extractRotation(a.matrixWorld),qs.setFromRotationMatrix(Oa),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),js.child=e,this.dispatchEvent(js),js.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:i,z:a}=e,n=this.matrix.elements;n[12]+=t-n[0]*t-n[4]*i-n[8]*a,n[13]+=i-n[1]*t-n[5]*i-n[9]*a,n[14]+=a-n[2]*t-n[6]*i-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let u=0,c=o.length;u<c;u++){let f=o[u];n(e.shapes,f)}else n(e.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,u=this.material.length;o<u;o++)l.push(n(e.materials,this.material[o]));a.material=l}else a.material=n(e.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];a.animations.push(n(e.animations,o))}}if(t){let l=s(e.geometries),o=s(e.materials),u=s(e.textures),c=s(e.images),f=s(e.shapes),p=s(e.skeletons),d=s(e.animations),g=s(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=a,i;function s(l){let o=[];for(let u in l){let c=l[u];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=e}}hr.DEFAULT_UP=new B(0,1,0);class cr extends hr{constructor(){super(),this.isGroup=!0,this.type="Group"}}var Vg={type:"move"};class jh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,n=null,s=null,l=this._targetRay,o=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),v=this._getHandJoint(u,y);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],p=c.position.distanceTo(f.position),d=.02,g=.005;u.inputState.pinching&&p>d+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=d-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&n!==null&&(a=n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return l!==null&&(l.visible=a!==null),o!==null&&(o.visible=n!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new cr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}var Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Yh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?r+(e-r)*6*t:t<.5?e:t<.6666666666666666?r+(e-r)*6*(.6666666666666666-t):r}class ft{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ri.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=ri.workingColorSpace){return this.r=e,this.g=t,this.b=i,ri.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=ri.workingColorSpace){if(e=Eg(e,1),t=Zt(t,0,1),i=Zt(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,s=2*i-n;this.r=Yh(s,n,e+.3333333333333333),this.g=Yh(s,n,e),this.b=Yh(s,n,e-.3333333333333333)}return ri.colorSpaceToWorking(this,a),this}setStyle(e,t="srgb"){function i(n){n!==void 0&&parseFloat(n)<1&&It("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,s=a[1],l=a[2];switch(s){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,t);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:It("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=a[1],s=n.length;if(s===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(n,16),t);It("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=Hd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):It("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ri.workingToColorSpace(Br.copy(this),e),Math.round(Zt(Br.r*255,0,255))*65536+Math.round(Zt(Br.g*255,0,255))*256+Math.round(Zt(Br.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ri.workingColorSpace){ri.workingToColorSpace(Br.copy(this),t);let{r:i,g:a,b:n}=Br,s=Math.max(i,a,n),l=Math.min(i,a,n),o,u,c=(l+s)/2;if(l===s)o=0,u=0;else{let f=s-l;switch(u=c<=.5?f/(s+l):f/(2-s-l),s){case i:o=(a-n)/f+(a<n?6:0);break;case a:o=(n-i)/f+2;break;case n:o=(i-a)/f+4;break}o/=6}return e.h=o,e.s=u,e.l=c,e}getRGB(e,t=ri.workingColorSpace){return ri.workingToColorSpace(Br.copy(this),t),e.r=Br.r,e.g=Br.g,e.b=Br.b,e}getStyle(e="srgb"){ri.workingToColorSpace(Br.copy(this),e);let{r:t,g:i,b:a}=Br;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Zr),this.setHSL(Zr.h+e,Zr.s+t,Zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zr),e.getHSL(Zn),Zr.s===0&&(Zr.h=Zn.h),Zn.s===0&&(Zn.h=Zr.h);let i=Ih(Zr.h,Zn.h,t),a=Ih(Zr.s,Zn.s,t),n=Ih(Zr.l,Zn.l,t);return this.setHSL(i,a,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*a,this.g=n[1]*t+n[4]*i+n[7]*a,this.b=n[2]*t+n[5]*i+n[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Br=new ft;ft.NAMES=Hd;class Ys extends hr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var $r=new B,Fa=new B,Kh=new B,za=new B,Ks=new B,Zs=new B,Wd=new B,Zh=new B,$h=new B,Jh=new B,Qh=new Kt,ec=new Kt,tc=new Kt;class Ba{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),$r.subVectors(e,t),a.cross($r);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(e,t,i,a,n){$r.subVectors(a,t),Fa.subVectors(i,t),Kh.subVectors(e,t);let s=$r.dot($r),l=$r.dot(Fa),o=$r.dot(Kh),u=Fa.dot(Fa),c=Fa.dot(Kh),f=s*u-l*l;if(f===0)return n.set(0,0,0),null;let p=1/f,d=(u*o-l*c)*p,g=(s*c-l*o)*p;return n.set(1-d-g,g,d)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,t,i,a,n,s,l,o){return this.getBarycoord(e,t,i,a,za)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(n,za.x),o.addScaledVector(s,za.y),o.addScaledVector(l,za.z),o)}static getInterpolatedAttribute(e,t,i,a,n,s){return Qh.setScalar(0),ec.setScalar(0),tc.setScalar(0),Qh.fromBufferAttribute(e,t),ec.fromBufferAttribute(e,i),tc.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(Qh,n.x),s.addScaledVector(ec,n.y),s.addScaledVector(tc,n.z),s}static isFrontFacing(e,t,i,a){return $r.subVectors(i,t),Fa.subVectors(e,t),$r.cross(Fa).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $r.subVectors(this.c,this.b),Fa.subVectors(this.a,this.b),$r.cross(Fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Ba.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ba.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,n){return Ba.getInterpolation(e,this.a,this.b,this.c,t,i,a,n)}containsPoint(e){return Ba.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ba.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,n=this.c,s,l;Ks.subVectors(a,i),Zs.subVectors(n,i),Zh.subVectors(e,i);let o=Ks.dot(Zh),u=Zs.dot(Zh);if(o<=0&&u<=0)return t.copy(i);$h.subVectors(e,a);let c=Ks.dot($h),f=Zs.dot($h);if(c>=0&&f<=c)return t.copy(a);let p=o*f-c*u;if(p<=0&&o>=0&&c<=0&&o-c>0)return s=o/(o-c),t.copy(i).addScaledVector(Ks,s);Jh.subVectors(e,n);let d=Ks.dot(Jh),g=Zs.dot(Jh);if(g>=0&&d<=g)return t.copy(n);let y=d*u-o*g;if(y<=0&&u>=0&&g<=0)return l=u/(u-g),t.copy(i).addScaledVector(Zs,l);let m=c*g-d*f;if(m<=0&&f-c>=0&&d-g>=0)return Wd.subVectors(n,a),l=(f-c)/(f-c+(d-g)),t.copy(a).addScaledVector(Wd,l);let v=1/(m+y+p);return s=y*v,l=p*v,t.copy(i).addScaledVector(Ks,s).addScaledVector(Zs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $n{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=n.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,Jr):Jr.fromBufferAttribute(n,s),Jr.applyMatrix4(e.matrixWorld),this.expandByPoint(Jr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}let a=e.children;for(let n=0,s=a.length;n<s;n++)this.expandByObject(a[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jr),Jr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Yo),Kl.subVectors(this.max,Yo),$s.subVectors(e.a,Yo),Js.subVectors(e.b,Yo),Qs.subVectors(e.c,Yo),!ic(Gg,$s,Js,Qs,Kl)))return!1;fn.subVectors(Js,$s),dn.subVectors(Qs,Js),Jn.subVectors($s,Qs);let t=[0,-fn.z,fn.y,0,-dn.z,dn.y,0,-Jn.z,Jn.y,fn.z,0,-fn.x,dn.z,0,-dn.x,Jn.z,0,-Jn.x,-fn.y,fn.x,0,-dn.y,dn.x,0,-Jn.y,Jn.x,0];return ic(t,$s,Js,Qs,Kl)?(Zl.crossVectors(fn,dn),t=[Zl.x,Zl.y,Zl.z],ic(t,$s,Js,Qs,Kl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ka[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ka[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ka[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ka[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ka[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ka[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ka[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ka[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ka),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ka=[new B,new B,new B,new B,new B,new B,new B,new B],Jr=new B,Yl=new $n,$s=new B,Js=new B,Qs=new B,fn=new B,dn=new B,Jn=new B,Yo=new B,Kl=new B,Zl=new B,Qn=new B,Gg=[1,0,0,0,1,0,0,0,1];function ic(r,e,t,i,a){for(let n=0,s=r.length-3;n<=s;n+=3){Qn.fromArray(r,n);let l=a.x*Math.abs(Qn.x)+a.y*Math.abs(Qn.y)+a.z*Math.abs(Qn.z),o=e.dot(Qn),u=t.dot(Qn),c=i.dot(Qn);if(Math.max(-Math.max(o,u,c),Math.min(o,u,c))>l)return!1}return!0}var Wi=new B,$l=new Le,Hg=0;class pn extends Yn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Fh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,n=this.itemSize;a<n;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wi.fromBufferAttribute(this,t),Wi.applyMatrix3(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wi.fromBufferAttribute(this,t),Wi.applyMatrix4(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wi.fromBufferAttribute(this,t),Wi.applyNormalMatrix(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wi.fromBufferAttribute(this,t),Wi.transformDirection(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ag(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cg(e,this.array)}}class Xd extends pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qd extends pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yt extends pn{constructor(e,t,i){super(new Float32Array(e),t,i)}}var Wg=new $n,Ko=new B,rc=new B;class es{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wg.setFromPoints(e).getCenter(i);let a=0;for(let n=0,s=e.length;n<s;n++)a=Math.max(a,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);let t=Ko.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Ko,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(rc)),this.expandByPoint(Ko.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Xg=0,kr=new ai,ac=new hr,eo=new B,Ar=new $n,Zo=new $n,fa=new B,Jl=new B,Ql=new B;class di extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mg(e)?qd:Xd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new Vt().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kr.makeRotationFromQuaternion(e),this.applyMatrix4(kr),this}rotateX(e){return kr.makeRotationX(e),this.applyMatrix4(kr),this}rotateY(e){return kr.makeRotationY(e),this.applyMatrix4(kr),this}rotateZ(e){return kr.makeRotationZ(e),this.applyMatrix4(kr),this}translate(e,t,i){return kr.makeTranslation(e,t,i),this.applyMatrix4(kr),this}scale(e,t,i){return kr.makeScale(e,t,i),this.applyMatrix4(kr),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,n=e.length;a<n;a++){let s=e[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let n=e[a];t.setXYZ(a,n.x,n.y,n.z||0)}e.length>t.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let n=t[i];Ar.setFromBufferAttribute(n),this.morphTargetsRelative?(Jl.addVectors(this.boundingBox.min,Ar.min),Ql.addVectors(this.boundingBox.max,Ar.max),this.boundingBox.expandByPoint(Jl),this.boundingBox.expandByPoint(Ql)):(this.boundingBox.expandByPoint(Ar.min),this.boundingBox.expandByPoint(Ar.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Ar.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let l=t[n];Zo.setFromBufferAttribute(l),this.morphTargetsRelative?(Jl.addVectors(Ar.min,Zo.min),Ql.addVectors(Ar.max,Zo.max),Ar.expandByPoint(Jl),Ar.expandByPoint(Ql)):(Ar.expandByPoint(Zo.min),Ar.expandByPoint(Zo.max))}Ar.getCenter(i);let a=0;for(let n=0,s=e.count;n<s;n++)fa.fromBufferAttribute(e,n),a=Math.max(a,i.distanceToSquared(fa));if(t)for(let n=0,s=t.length;n<s;n++){let l=t[n],o=this.morphTargetsRelative;for(let u=0,c=l.count;u<c;u++)fa.fromBufferAttribute(l,u),o&&(eo.fromBufferAttribute(e,u),fa.add(eo)),a=Math.max(a,i.distanceToSquared(fa))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:i,normal:a,uv:n}=t,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let l=[],o=[],u=new Uint8Array(i.count);for(let I=0;I<i.count;I++)l[I]=new B,o[I]=new B;let c=new B,f=new B,p=new B,d=new Le,g=new Le,y=new Le,m=new B,v=new B;function M(I,U,G){u[I]=u[U]=u[G]=1,c.fromBufferAttribute(i,I),f.fromBufferAttribute(i,U),p.fromBufferAttribute(i,G),d.fromBufferAttribute(n,I),g.fromBufferAttribute(n,U),y.fromBufferAttribute(n,G),f.sub(c),p.sub(c),g.sub(d),y.sub(d);let V=1/(g.x*y.y-y.x*g.y);isFinite(V)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(p,-g.y).multiplyScalar(V),v.copy(p).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(V),l[I].add(m),l[U].add(m),l[G].add(m),o[I].add(v),o[U].add(v),o[G].add(v))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let I=0,U=R.length;I<U;++I){let G=R[I],{start:V,count:O}=G;for(let Y=V,le=Math.min(e.count,V+O);Y<le;Y+=3)M(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let E=new B,D=new B,C=new B,x=new B;function A(I){C.fromBufferAttribute(a,I),x.copy(C);let U=l[I];E.copy(U),E.sub(C.multiplyScalar(C.dot(U))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),D.crossVectors(x,U);let G=D.dot(o[I])<0?-1:1;s.setXYZW(I,E.x,E.y,E.z,G)}for(let I=0,U=i.count;I<U;++I)u[I]&&A(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let a=new B,n=new B,s=new B,l=new B,o=new B,u=new B,c=new B,f=new B;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);a.fromBufferAttribute(t,g),n.fromBufferAttribute(t,y),s.fromBufferAttribute(t,m),c.subVectors(s,n),f.subVectors(a,n),c.cross(f),l.fromBufferAttribute(i,g),o.fromBufferAttribute(i,y),u.fromBufferAttribute(i,m),l.add(c),o.add(c),u.add(c),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let p=0,d=t.count;p<d;p+=3)a.fromBufferAttribute(t,p+0),n.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),c.subVectors(s,n),f.subVectors(a,n),c.cross(f),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fa.fromBufferAttribute(e,t),fa.normalize(),e.setXYZ(t,fa.x,fa.y,fa.z)}toNonIndexed(){function e(l,o){let{array:u,itemSize:c,normalized:f}=l,p=new u.constructor(o.length*c),d=0,g=0;for(let y=0,m=o.length;y<m;y++){l.isInterleavedBufferAttribute?d=o[y]*l.data.stride+l.offset:d=o[y]*c;for(let v=0;v<c;v++)p[g++]=u[d++]}return new pn(p,c,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new di,i=this.index.array,a=this.attributes;for(let l in a){let o=a[l],u=e(o,i);t.setAttribute(l,u)}let n=this.morphAttributes;for(let l in n){let o=[],u=n[l];for(let c=0,f=u.length;c<f;c++){let p=u[c],d=e(p,i);o.push(d)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let u=s[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let u in o)o[u]!==void 0&&(e[u]=o[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let u=i[o];e.data.attributes[o]=u.toJSON(e.data)}let a={},n=!1;for(let o in this.morphAttributes){let u=this.morphAttributes[o],c=[];for(let f=0,p=u.length;f<p;f++){let d=u[f];c.push(d.toJSON(e.data))}c.length>0&&(a[o]=c,n=!0)}n&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let u in a){let c=a[u];this.setAttribute(u,c.clone(t))}let n=e.morphAttributes;for(let u in n){let c=[],f=n[u];for(let p=0,d=f.length;p<d;p++)c.push(f[p].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let u=0,c=s.length;u<c;u++){let f=s[u];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var nc=new B,qg=new B,jg=new Vt;class mn{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=nc.subVectors(i,t).cross(qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(nc),n=this.normal.dot(a);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jg.getNormalMatrix(e),a=this.coplanarPoint(nc).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Yg=0;class ts extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){It(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){It(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(n){let s=[];for(let l in n){let o=n[l];delete o.metadata,s.push(o)}return s}if(t){let n=a(e.textures),s=a(e.images);n.length>0&&(i.textures=n),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=Array(a);for(let n=0;n!==a;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}var Va=new B,sc=new B,eu=new B,tu=new B;class iu{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Va)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Va.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Va.copy(this.origin).addScaledVector(this.direction,t),Va.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){sc.copy(e).add(t).multiplyScalar(.5),eu.copy(t).sub(e).normalize(),tu.copy(this.origin).sub(sc);let n=e.distanceTo(t)*.5,s=-this.direction.dot(eu),l=tu.dot(this.direction),o=-tu.dot(eu),u=tu.lengthSq(),c=Math.abs(1-s*s),f,p,d,g;if(c>0)if(f=s*o-l,p=s*l-o,g=n*c,f>=0)if(p>=-g)if(p<=g){let y=1/c;f*=y,p*=y,d=f*(f+s*p+2*l)+p*(s*f+p+2*o)+u}else p=n,f=Math.max(0,-(s*p+l)),d=-f*f+p*(p+2*o)+u;else p=-n,f=Math.max(0,-(s*p+l)),d=-f*f+p*(p+2*o)+u;else p<=-g?(f=Math.max(0,-(-s*n+l)),p=f>0?-n:Math.min(Math.max(-n,-o),n),d=-f*f+p*(p+2*o)+u):p<=g?(f=0,p=Math.min(Math.max(-n,-o),n),d=p*(p+2*o)+u):(f=Math.max(0,-(s*n+l)),p=f>0?n:Math.min(Math.max(-n,-o),n),d=-f*f+p*(p+2*o)+u);else p=s>0?-n:n,f=Math.max(0,-(s*p+l)),d=-f*f+p*(p+2*o)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(sc).addScaledVector(eu,p),d}intersectSphere(e,t){if(e.radius<0)return null;Va.subVectors(e.center,this.origin);let i=Va.dot(this.direction),a=Va.dot(Va)-i*i,n=e.radius*e.radius;if(a>n)return null;let s=Math.sqrt(n-a),l=i-s,o=i+s;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,n,s,l,o,u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,p=this.origin;return u>=0?(i=(e.min.x-p.x)*u,a=(e.max.x-p.x)*u):(i=(e.max.x-p.x)*u,a=(e.min.x-p.x)*u),c>=0?(n=(e.min.y-p.y)*c,s=(e.max.y-p.y)*c):(n=(e.max.y-p.y)*c,s=(e.min.y-p.y)*c),i>s||n>a||((n>i||isNaN(i))&&(i=n),(s<a||isNaN(a))&&(a=s),f>=0?(l=(e.min.z-p.z)*f,o=(e.max.z-p.z)*f):(l=(e.max.z-p.z)*f,o=(e.min.z-p.z)*f),i>o||l>a)||((l>i||i!==i)&&(i=l),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Va)!==null}intersectTriangle(e,t,i,a,n){let s=this.origin,l=this.direction,{x:o,y:u,z:c}=l,f=e.x-s.x,p=e.y-s.y,d=e.z-s.z,g=t.x-s.x,y=t.y-s.y,m=t.z-s.z,v=i.x-s.x,M=i.y-s.y,R=i.z-s.z,E=Math.abs(o),D=Math.abs(u),C=Math.abs(c),x,A,I,U,G,V,O,Y,le,F,H,L;if(E>=D&&E>=C?(I=o,V=f,le=g,L=v,o>=0?(x=u,A=c,U=p,G=d,O=y,Y=m,F=M,H=R):(x=c,A=u,U=d,G=p,O=m,Y=y,F=R,H=M)):D>=C?(I=u,V=p,le=y,L=M,u>=0?(x=c,A=o,U=d,G=f,O=m,Y=g,F=R,H=v):(x=o,A=c,U=f,G=d,O=g,Y=m,F=v,H=R)):(I=c,V=d,le=m,L=R,c>=0?(x=o,A=u,U=f,G=p,O=g,Y=y,F=v,H=M):(x=u,A=o,U=p,G=f,O=y,Y=g,F=M,H=v)),I===0)return null;let J=x/I,fe=A/I,Te=1/I,pe=U-J*V,Me=G-fe*V,X=O-J*le,ue=Y-fe*le,ge=F-J*L,De=H-fe*L,Se=ge*ue-De*X,Ae=pe*De-Me*ge,K=X*Me-ue*pe;if(a){if(Se<0||Ae<0||K<0)return null}else if((Se<0||Ae<0||K<0)&&(Se>0||Ae>0||K>0))return null;let ae=Se+Ae+K;if(ae===0)return null;let ye=Te*(Se*V+Ae*le+K*L);return(ae>0?ye<0:ye>0)?null:this.at(ye/ae,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class si extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var jd=new ai,is=new iu,ru=new es,Yd=new B,au=new B,nu=new B,su=new B,Kd=new B,Zd=new B,$d=new B,ou=new Le,lu=new Le,uu=new Le,oc=new Kt,hu=new Kt,Jd=new B,cu=new B;class Ke extends hr{constructor(e=new di,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,n=i.length;a<n;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let a=this.geometry,n=a.attributes[e],s=a.morphAttributes[e],l=a.morphTargetsRelative;i.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){hu.setScalar(0);for(let u=0,c=s.length;u<c;u++){let f=o[u];f!==0&&(oc.fromBufferAttribute(s[u],t),l?hu.addScaledVector(oc,f):hu.addScaledVector(oc.sub(i),f))}i.add(hu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,n=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ru.copy(i.boundingSphere),ru.applyMatrix4(n),is.copy(e.ray).recast(e.near),!(ru.containsPoint(is.origin)===!1&&(is.intersectSphere(ru,Yd)===null||is.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(jd.copy(n).invert(),is.copy(e.ray).applyMatrix4(jd),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let a,n=this.geometry,s=this.material,l=n.index,o=n.attributes.position,u=n.attributes.uv,c=n.attributes.uv1,f=n.attributes.normal,{groups:p,drawRange:d}=n;if(l!==null)if(Array.isArray(s))for(let g=0,y=p.length;g<y;g++){let m=p[g],v=s[m.materialIndex],M=Math.max(m.start,d.start),R=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,D=R;E<D;E+=3){let C=l.getX(E),x=l.getX(E+1),A=l.getX(E+2);a=fu(this,v,e,i,u,c,f,C,x,A),a&&(a.faceIndex=Math.floor(E/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,v=y;m<v;m+=3){let M=l.getX(m),R=l.getX(m+1),E=l.getX(m+2);a=fu(this,s,e,i,u,c,f,M,R,E),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(s))for(let g=0,y=p.length;g<y;g++){let m=p[g],v=s[m.materialIndex],M=Math.max(m.start,d.start),R=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,D=R;E<D;E+=3){let C=E,x=E+1,A=E+2;a=fu(this,v,e,i,u,c,f,C,x,A),a&&(a.faceIndex=Math.floor(E/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,v=y;m<v;m+=3){let M=m,R=m+1,E=m+2;a=fu(this,s,e,i,u,c,f,M,R,E),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function Kg(r,e,t,i,a,n,s,l){let o;if(e.side===1?o=i.intersectTriangle(s,n,a,!0,l):o=i.intersectTriangle(a,n,s,e.side===0,l),o===null)return null;cu.copy(l),cu.applyMatrix4(r.matrixWorld);let u=t.ray.origin.distanceTo(cu);return u<t.near||u>t.far?null:{distance:u,point:cu.clone(),object:r}}function fu(r,e,t,i,a,n,s,l,o,u){r.getVertexAttribute("position",l,au),r.getVertexAttribute("position",o,nu),r.getVertexAttribute("position",u,su);let c=Kg(r,e,t,i,au,nu,su,Jd);if(c){let f=new B;Ba.getBarycoord(Jd,au,nu,su,f),a&&(r.getVertexAttribute("uv",l,ou),r.getVertexAttribute("uv",o,lu),r.getVertexAttribute("uv",u,uu),c.uv=new Le().addScaledVector(ou,f.x).addScaledVector(lu,f.y).addScaledVector(uu,f.z)),n&&(r.getVertexAttribute("uv1",l,ou),r.getVertexAttribute("uv1",o,lu),r.getVertexAttribute("uv1",u,uu),c.uv1=new Le().addScaledVector(ou,f.x).addScaledVector(lu,f.y).addScaledVector(uu,f.z)),s&&(r.getVertexAttribute("normal",l,Kd),r.getVertexAttribute("normal",o,Zd),r.getVertexAttribute("normal",u,$d),c.normal=new B().addScaledVector(Kd,f.x).addScaledVector(Zd,f.y).addScaledVector($d,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let p={a:l,b:o,c:u,normal:new B,materialIndex:0};Ba.getNormal(au,nu,su,p.normal),c.face=p,c.barycoord=f}return c}class Qd extends ur{constructor(e=null,t=1,i=1,a,n,s,l,o,u=1003,c=1003,f,p){super(null,s,l,o,u,c,a,n,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ep extends pn{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var to=new ai,tp=new ai,du=[],ip=new $n,Zg=new ai,$o=new Ke,Jo=new es;class Qo extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ep(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,Zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,to),ip.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,to),Jo.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,n=i.length+1,s=e*n+1;for(let l=0;l<i.length;l++)i[l]=a[s+l]}raycast(e,t){let i=this.matrixWorld,a=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),e.ray.intersectsSphere(Jo)!==!1))for(let n=0;n<a;n++){this.getMatrixAt(n,to),tp.multiplyMatrices(i,to),$o.matrixWorld=tp,$o.raycast(e,du);for(let s=0,l=du.length;s<l;s++){let o=du[s];o.instanceId=n,o.object=this,t.push(o)}du.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ep(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qd(new Float32Array(a*this.count),a,this.count,1028,1015));let n=this.morphTexture.source.data.data,s=0;for(let u=0;u<i.length;u++)s+=i[u];let l=this.geometry.morphTargetsRelative?1:1-s,o=a*e;return n[o]=l,n.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}var rs=new es,$g=new Le(.5,.5),pu=new B;class el{constructor(e=new mn,t=new mn,i=new mn,a=new mn,n=new mn,s=new mn){this.planes=[e,t,i,a,n,s]}set(e,t,i,a,n,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(a),l[4].copy(n),l[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let a=this.planes,n=e.elements,s=n[0],l=n[1],o=n[2],u=n[3],c=n[4],f=n[5],p=n[6],d=n[7],g=n[8],y=n[9],m=n[10],v=n[11],M=n[12],R=n[13],E=n[14],D=n[15];if(a[0].setComponents(u-s,d-c,v-g,D-M).normalize(),a[1].setComponents(u+s,d+c,v+g,D+M).normalize(),a[2].setComponents(u+l,d+f,v+y,D+R).normalize(),a[3].setComponents(u-l,d-f,v-y,D-R).normalize(),i)a[4].setComponents(o,p,m,E).normalize(),a[5].setComponents(u-o,d-p,v-m,D-E).normalize();else if(a[4].setComponents(u-o,d-p,v-m,D-E).normalize(),t===2e3)a[5].setComponents(u+o,d+p,v+m,D+E).normalize();else if(t===2001)a[5].setComponents(o,p,m,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=$g.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(pu.x=a.normal.x>0?e.max.x:e.min.x,pu.y=a.normal.y>0?e.max.y:e.min.y,pu.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var rp=new ai;class lc{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let n=t[a];rp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[a]===void 0&&(i[a]=new el),i[a].setFromProjectionMatrix(rp,n.coordinateSystem,n.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new el),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new lc().copy(this)}}class uc extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var mu=new B,gu=new B,ap=new ai,tl=new iu,vu=new es,hc=new B,np=new B;class Jg extends hr{constructor(e=new di,t=new uc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,n=t.count;a<n;a++)mu.fromBufferAttribute(t,a-1),gu.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=mu.distanceTo(gu);e.setAttribute("lineDistance",new yt(i,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,n=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vu.copy(i.boundingSphere),vu.applyMatrix4(a),vu.radius+=n,e.ray.intersectsSphere(vu)===!1)return;ap.copy(a).invert(),tl.copy(e.ray).applyMatrix4(ap);let l=n/a.getMaxScaleOnAxis(),o=l*l,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){let p=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);for(let g=p,y=d-1;g<y;g+=u){let m=c.getX(g),v=c.getX(g+1),M=xu(this,e,tl,o,m,v,g);M&&t.push(M)}if(this.isLineLoop){let g=c.getX(d-1),y=c.getX(p),m=xu(this,e,tl,o,g,y,d-1);m&&t.push(m)}}else{let p=Math.max(0,s.start),d=Math.min(f.count,s.start+s.count);for(let g=p,y=d-1;g<y;g+=u){let m=xu(this,e,tl,o,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=xu(this,e,tl,o,d-1,p,d-1);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,n=i.length;a<n;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}}function xu(r,e,t,i,a,n,s){let l=r.geometry.attributes.position;if(mu.fromBufferAttribute(l,a),gu.fromBufferAttribute(l,n),t.distanceSqToSegment(mu,gu,hc,np)>i)return;hc.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(hc);if(!(o<e.near||o>e.far))return{distance:o,point:np.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}var sp=new B,op=new B;class lp extends Jg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let a=0,n=t.count;a<n;a+=2)sp.fromBufferAttribute(t,a),op.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+sp.distanceTo(op);e.setAttribute("lineDistance",new yt(i,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qg extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var up=new ai,cc=new iu,_u=new es,Mu=new B;class Ga extends hr{constructor(e=new di,t=new Qg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,n=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_u.copy(i.boundingSphere),_u.applyMatrix4(a),_u.radius+=n,e.ray.intersectsSphere(_u)===!1)return;up.copy(a).invert(),cc.copy(e.ray).applyMatrix4(up);let l=n/a.getMaxScaleOnAxis(),o=l*l,u=i.index,c=i.attributes.position;if(u!==null){let f=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let d=f,g=p;d<g;d++){let y=u.getX(d);Mu.fromBufferAttribute(c,y),hp(Mu,y,o,a,e,t,this)}}else{let f=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let d=f,g=p;d<g;d++)Mu.fromBufferAttribute(c,d),hp(Mu,d,o,a,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,n=i.length;a<n;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}}function hp(r,e,t,i,a,n,s){let l=cc.distanceSqToPoint(r);if(l<t){let o=new B;cc.closestPointToPoint(r,o),o.applyMatrix4(i);let u=a.ray.origin.distanceTo(o);if(u<a.near||u>a.far)return;n.push({distance:u,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class cp extends ur{constructor(e=[],t=301,i,a,n,s,l,o,u,c){super(e,t,i,a,n,s,l,o,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ev extends ur{constructor(e,t,i,a,n,s,l,o,u){super(e,t,i,a,n,s,l,o,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class io extends ur{constructor(e,t,i=1014,a,n,s,l=1003,o=1003,u,c=1026,f=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,a,n,s,l,o,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class fp extends io{constructor(e,t=1014,i=301,a,n,s=1003,l=1003,o,u=1026){let c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,a,n,s,l,o,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class dp extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qr extends di{constructor(e=1,t=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let l=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let o=[],u=[],c=[],f=[],p=0,d=0;g("z","y","x",-1,-1,i,t,e,s,n,0),g("z","y","x",1,-1,i,t,-e,s,n,1),g("x","z","y",1,1,e,i,t,a,s,2),g("x","z","y",1,-1,e,i,-t,a,s,3),g("x","y","z",1,-1,e,t,i,a,n,4),g("x","y","z",-1,-1,e,t,-i,a,n,5),this.setIndex(o),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(f,2));function g(y,m,v,M,R,E,D,C,x,A,I){let U=E/x,G=D/A,V=E/2,O=D/2,Y=C/2,le=x+1,F=A+1,H=0,L=0,J=new B;for(let fe=0;fe<F;fe++){let Te=fe*G-O;for(let pe=0;pe<le;pe++){let Me=pe*U-V;J[y]=Me*M,J[m]=Te*R,J[v]=Y,u.push(J.x,J.y,J.z),J[y]=0,J[m]=0,J[v]=C>0?1:-1,c.push(J.x,J.y,J.z),f.push(pe/x),f.push(1-fe/A),H+=1}}for(let fe=0;fe<A;fe++)for(let Te=0;Te<x;Te++){let pe=p+Te+le*fe,Me=p+Te+le*(fe+1),X=p+(Te+1)+le*(fe+1),ue=p+(Te+1)+le*fe;o.push(pe,Me,ue),o.push(Me,X,ue),L+=6}l.addGroup(d,L,I),d+=L,p+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ha extends di{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let n=[],s=[],l=[],o=[],u=new B,c=new Le;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let d=i+f/t*a;u.x=e*Math.cos(d),u.y=e*Math.sin(d),s.push(u.x,u.y,u.z),l.push(0,0,1),c.x=(s[p]/e+1)/2,c.y=(s[p+1]/e+1)/2,o.push(c.x,c.y)}for(let f=1;f<=t;f++)n.push(f,f+1,0);this.setIndex(n),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class da extends di{constructor(e=1,t=1,i=1,a=32,n=1,s=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:l,thetaLength:o};let u=this;a=Math.floor(a),n=Math.floor(n);let c=[],f=[],p=[],d=[],g=0,y=[],m=i/2,v=0;M(),s===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(d,2));function M(){let E=new B,D=new B,C=0,x=(t-e)/i;for(let A=0;A<=n;A++){let I=[],U=A/n,G=U*(t-e)+e;for(let V=0;V<=a;V++){let O=V/a,Y=O*o+l,le=Math.sin(Y),F=Math.cos(Y);D.x=G*le,D.y=-U*i+m,D.z=G*F,f.push(D.x,D.y,D.z),E.set(le,x,F).normalize(),p.push(E.x,E.y,E.z),d.push(O,1-U),I.push(g++)}y.push(I)}for(let A=0;A<a;A++)for(let I=0;I<n;I++){let U=y[I][A],G=y[I+1][A],V=y[I+1][A+1],O=y[I][A+1];(e>0||I!==0)&&(c.push(U,G,O),C+=3),(t>0||I!==n-1)&&(c.push(G,V,O),C+=3)}u.addGroup(v,C,0),v+=C}function R(E){let D=g,C=new Le,x=new B,A=0,I=E===!0?e:t,U=E===!0?1:-1;for(let V=1;V<=a;V++)f.push(0,m*U,0),p.push(0,U,0),d.push(.5,.5),g++;let G=g;for(let V=0;V<=a;V++){let O=V/a*o+l,Y=Math.cos(O),le=Math.sin(O);x.x=I*le,x.y=m*U,x.z=I*Y,f.push(x.x,x.y,x.z),p.push(0,U,0),C.x=Y*.5+.5,C.y=le*.5*U+.5,d.push(C.x,C.y),g++}for(let V=0;V<a;V++){let O=D+V,Y=G+V;E===!0?c.push(Y,Y+1,O):c.push(Y+1,Y,O),A+=3}u.addGroup(v,A,E===!0?1:2),v+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fc extends da{constructor(e=1,t=1,i=32,a=1,n=!1,s=0,l=Math.PI*2){super(0,e,t,i,a,n,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:l}}static fromJSON(e){return new fc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dc extends di{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};let n=[],s=[];l(a),u(i),c(),this.setAttribute("position",new yt(n,3)),this.setAttribute("normal",new yt(n.slice(),3)),this.setAttribute("uv",new yt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let R=new B,E=new B,D=new B;for(let C=0;C<t.length;C+=3)d(t[C+0],R),d(t[C+1],E),d(t[C+2],D),o(R,E,D,M)}function o(M,R,E,D){let C=D+1,x=[];for(let A=0;A<=C;A++){x[A]=[];let I=M.clone().lerp(E,A/C),U=R.clone().lerp(E,A/C),G=C-A;for(let V=0;V<=G;V++)V===0&&A===C?x[A][V]=I:x[A][V]=I.clone().lerp(U,V/G)}for(let A=0;A<C;A++)for(let I=0;I<2*(C-A)-1;I++){let U=Math.floor(I/2);I%2===0?(p(x[A][U+1]),p(x[A+1][U]),p(x[A][U])):(p(x[A][U+1]),p(x[A+1][U+1]),p(x[A+1][U]))}}function u(M){let R=new B;for(let E=0;E<n.length;E+=3)R.x=n[E+0],R.y=n[E+1],R.z=n[E+2],R.normalize().multiplyScalar(M),n[E+0]=R.x,n[E+1]=R.y,n[E+2]=R.z}function c(){let M=new B;for(let R=0;R<n.length;R+=3){M.x=n[R+0],M.y=n[R+1],M.z=n[R+2];let E=m(M)/2/Math.PI+.5,D=v(M)/Math.PI+.5;s.push(E,1-D)}g(),f()}function f(){for(let M=0;M<s.length;M+=6){let R=s[M+0],E=s[M+2],D=s[M+4],C=Math.max(R,E,D),x=Math.min(R,E,D);C>.9&&x<.1&&(R<.2&&(s[M+0]+=1),E<.2&&(s[M+2]+=1),D<.2&&(s[M+4]+=1))}}function p(M){n.push(M.x,M.y,M.z)}function d(M,R){let E=M*3;R.x=e[E+0],R.y=e[E+1],R.z=e[E+2]}function g(){let M=new B,R=new B,E=new B,D=new B,C=new Le,x=new Le,A=new Le;for(let I=0,U=0;I<n.length;I+=9,U+=6){M.set(n[I+0],n[I+1],n[I+2]),R.set(n[I+3],n[I+4],n[I+5]),E.set(n[I+6],n[I+7],n[I+8]),C.set(s[U+0],s[U+1]),x.set(s[U+2],s[U+3]),A.set(s[U+4],s[U+5]),D.copy(M).add(R).add(E).divideScalar(3);let G=m(D);y(C,U+0,M,G),y(x,U+2,R,G),y(A,U+4,E,G)}}function y(M,R,E,D){D<0&&M.x===1&&(s[R]=M.x-1),E.x===0&&E.z===0&&(s[R]=D/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function v(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.vertices,e.indices,e.radius,e.detail)}}var yu=new B,Su=new B,pc=new B,bu=new Ba;class tv extends di{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(Xl*t),n=e.getIndex(),s=e.getAttribute("position"),l=n?n.count:s.count,o=[0,0,0],u=["a","b","c"],c=[,,,],f=new Map,p=[];for(let d=0;d<l;d+=3){n?(o[0]=n.getX(d),o[1]=n.getX(d+1),o[2]=n.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:g,b:y,c:m}=bu;if(g.fromBufferAttribute(s,o[0]),y.fromBufferAttribute(s,o[1]),m.fromBufferAttribute(s,o[2]),bu.getNormal(pc),c[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,c[1]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,c[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let v=0;v<3;v++){let M=(v+1)%3,R=c[v],E=c[M],D=bu[u[v]],C=bu[u[M]],x=`${R}_${E}`,A=`${E}_${R}`,I=f.get(A);I?(pc.dot(I.normal)<=a&&(p.push(D.x,D.y,D.z),p.push(C.x,C.y,C.z)),f.set(A,null)):f.has(x)||f.set(x,{index0:o[v],index1:o[M],normal:pc.clone()})}}for(let d of f.values())if(d){let{index0:g,index1:y}=d;yu.fromBufferAttribute(s,g),Su.fromBufferAttribute(s,y),p.push(yu.x,yu.y,yu.z),p.push(Su.x,Su.y,Su.z)}this.setAttribute("position",new yt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class pa{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){It("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),n=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),n+=i.distanceTo(a),t.push(n),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),a=0,n=i.length,s;t?s=t:s=e*i[n-1];let l=0,o=n-1,u;for(;l<=o;)if(a=Math.floor(l+(o-l)/2),u=i[a]-s,u<0)l=a+1;else if(u>0)o=a-1;else{o=a;break}if(a=o,i[a]===s)return a/(n-1);let c=i[a],f=i[a+1]-c,p=(s-c)/f;return(a+p)/(n-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let n=this.getPoint(i),s=this.getPoint(a),l=t||(n.isVector2?new Le:new B);return l.copy(s).sub(n).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,a=[],n=[],s=[],l=new B,o=new ai;for(let d=0;d<=e;d++){let g=d/e;a[d]=this.getTangentAt(g,new B)}n[0]=new B,s[0]=new B;let u=Number.MAX_VALUE,c=Math.abs(a[0].x),f=Math.abs(a[0].y),p=Math.abs(a[0].z);c<=u&&(u=c,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),p<=u&&i.set(0,0,1),l.crossVectors(a[0],i).normalize(),n[0].crossVectors(a[0],l),s[0].crossVectors(a[0],n[0]);for(let d=1;d<=e;d++){if(n[d]=n[d-1].clone(),s[d]=s[d-1].clone(),l.crossVectors(a[d-1],a[d]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(Zt(a[d-1].dot(a[d]),-1,1));n[d].applyMatrix4(o.makeRotationAxis(l,g))}s[d].crossVectors(a[d],n[d])}if(t===!0){let d=Math.acos(Zt(n[0].dot(n[e]),-1,1));d/=e,a[0].dot(l.crossVectors(n[0],n[e]))>0&&(d=-d);for(let g=1;g<=e;g++)n[g].applyMatrix4(o.makeRotationAxis(a[g],d*g)),s[g].crossVectors(a[g],n[g])}return{tangents:a,normals:n,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class mc extends pa{constructor(e=0,t=0,i=1,a=1,n=0,s=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=n,this.aEndAngle=s,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new Le){let i=t,a=Math.PI*2,n=this.aEndAngle-this.aStartAngle,s=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=a;for(;n>a;)n-=a;n<Number.EPSILON&&(s?n=0:n=a),this.aClockwise===!0&&!s&&(n===a?n=-a:n=n-a);let l=this.aStartAngle+e*n,o=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=o-this.aX,d=u-this.aY;o=p*c-d*f+this.aX,u=p*f+d*c+this.aY}return i.set(o,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class iv extends mc{constructor(e,t,i,a,n,s){super(e,t,i,i,a,n,s),this.isArcCurve=!0,this.type="ArcCurve"}}function gc(){let r=0,e=0,t=0,i=0;function a(n,s,l,o){r=n,e=l,t=-3*n+3*s-2*l-o,i=2*n-2*s+l+o}return{initCatmullRom:function(n,s,l,o,u){a(s,l,u*(l-n),u*(o-s))},initNonuniformCatmullRom:function(n,s,l,o,u,c,f){let p=(s-n)/u-(l-n)/(u+c)+(l-s)/c,d=(l-s)/c-(o-s)/(c+f)+(o-l)/f;p*=c,d*=c,a(s,l,p,d)},calc:function(n){let s=n*n,l=s*n;return r+e*n+t*s+i*l}}}var pp=new B,mp=new B,vc=new gc,xc=new gc,_c=new gc;class rv extends pa{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new B){let i=t,a=this.points,n=a.length,s=(n-(this.closed?0:1))*e,l=Math.floor(s),o=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/n)+1)*n:o===0&&l===n-1&&(l=n-2,o=1);let u,c;this.closed||l>0?u=a[(l-1)%n]:(mp.subVectors(a[0],a[1]).add(a[0]),u=mp);let f=a[l%n],p=a[(l+1)%n];if(this.closed||l+2<n?c=a[(l+2)%n]:(pp.subVectors(a[n-1],a[n-2]).add(a[n-1]),c=pp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(u.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(c),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),vc.initNonuniformCatmullRom(u.x,f.x,p.x,c.x,g,y,m),xc.initNonuniformCatmullRom(u.y,f.y,p.y,c.y,g,y,m),_c.initNonuniformCatmullRom(u.z,f.z,p.z,c.z,g,y,m)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(u.x,f.x,p.x,c.x,this.tension),xc.initCatmullRom(u.y,f.y,p.y,c.y,this.tension),_c.initCatmullRom(u.z,f.z,p.z,c.z,this.tension));return i.set(vc.calc(o),xc.calc(o),_c.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new B().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gp(r,e,t,i,a){let n=(i-e)*.5,s=(a-t)*.5,l=r*r,o=r*l;return(2*t-2*i+n+s)*o+(-3*t+3*i-2*n-s)*l+n*r+t}function av(r,e){let t=1-r;return t*t*e}function nv(r,e){return 2*(1-r)*r*e}function sv(r,e){return r*r*e}function il(r,e,t,i){return av(r,e)+nv(r,t)+sv(r,i)}function ov(r,e){let t=1-r;return t*t*t*e}function lv(r,e){let t=1-r;return 3*t*t*r*e}function uv(r,e){return 3*(1-r)*r*r*e}function hv(r,e){return r*r*r*e}function rl(r,e,t,i,a){return ov(r,e)+lv(r,t)+uv(r,i)+hv(r,a)}class vp extends pa{constructor(e=new Le,t=new Le,i=new Le,a=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new Le){let i=t,a=this.v0,n=this.v1,s=this.v2,l=this.v3;return i.set(rl(e,a.x,n.x,s.x,l.x),rl(e,a.y,n.y,s.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cv extends pa{constructor(e=new B,t=new B,i=new B,a=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new B){let i=t,a=this.v0,n=this.v1,s=this.v2,l=this.v3;return i.set(rl(e,a.x,n.x,s.x,l.x),rl(e,a.y,n.y,s.y,l.y),rl(e,a.z,n.z,s.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xp extends pa{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fv extends pa{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _p extends pa{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){let i=t,a=this.v0,n=this.v1,s=this.v2;return i.set(il(e,a.x,n.x,s.x),il(e,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dv extends pa{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,a=this.v0,n=this.v1,s=this.v2;return i.set(il(e,a.x,n.x,s.x),il(e,a.y,n.y,s.y),il(e,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mp extends pa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let i=t,a=this.points,n=(a.length-1)*e,s=Math.floor(n),l=n-s,o=a[s===0?s:s-1],u=a[s],c=a[s>a.length-2?a.length-1:s+1],f=a[s>a.length-3?a.length-1:s+2];return i.set(gp(l,o.x,u.x,c.x,f.x),gp(l,o.y,u.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new Le().fromArray(a))}return this}}var Mc=Object.freeze({__proto__:null,ArcCurve:iv,CatmullRomCurve3:rv,CubicBezierCurve:vp,CubicBezierCurve3:cv,EllipseCurve:mc,LineCurve:xp,LineCurve3:fv,QuadraticBezierCurve:_p,QuadraticBezierCurve3:dv,SplineCurve:Mp});class pv extends pa{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),n=0;for(;n<a.length;){if(a[n]>=i){let s=a[n]-i,l=this.curves[n],o=l.getLength(),u=o===0?0:1-s/o;return l.getPointAt(u,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,n=this.curves;a<n.length;a++){let s=n[a],l=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(l);for(let u=0;u<o.length;u++){let c=o[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new Mc[a.type]().fromJSON(a))}return this.cacheLengths=null,this}}class yp extends pv{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xp(this.currentPoint.clone(),new Le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let n=new _p(this.currentPoint.clone(),new Le(e,t),new Le(i,a));return this.curves.push(n),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,n,s){let l=new vp(this.currentPoint.clone(),new Le(e,t),new Le(i,a),new Le(n,s));return this.curves.push(l),this.currentPoint.set(n,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Mp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,n,s){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,i,a,n,s),this}absarc(e,t,i,a,n,s){return this.absellipse(e,t,i,i,a,n,s),this}ellipse(e,t,i,a,n,s,l,o){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,a,n,s,l,o),this}absellipse(e,t,i,a,n,s,l,o){let u=new mc(e,t,i,a,n,s,l,o);if(this.curves.length>0){let f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class yc extends yp{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new yp().fromJSON(a))}return this}}function mv(r,e,t=2){let i=e&&e.length,a=i?e[0]*t:r.length,n=Sp(r,0,a,t,!0),s=[];if(!n||n.next===n.prev)return s;let l,o,u;if(i&&(n=Mv(r,e,n,t)),r.length>80*t){l=r[0],o=r[1];let c=l,f=o;for(let p=t;p<a;p+=t){let d=r[p],g=r[p+1];d<l&&(l=d),g<o&&(o=g),d>c&&(c=d),g>f&&(f=g)}u=Math.max(c-l,f-o),u=u!==0?32767/u:0}return al(n,s,t,l,o,u,0),s}function Sp(r,e,t,i,a){let n;if(a===Lv(r,e,t,i)>0)for(let s=e;s<t;s+=i)n=Ep(s/i|0,r[s],r[s+1],n);else for(let s=t-i;s>=e;s-=i)n=Ep(s/i|0,r[s],r[s+1],n);return n&&ro(n,n.next)&&(ol(n),n=n.next),n}function as(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(ro(t,t.next)||Ui(t.prev,t,t.next)===0)){if(ol(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function al(r,e,t,i,a,n,s){if(!r)return;!s&&n&&Tv(r,i,a,n);let l=r;for(;r.prev!==r.next;){let o=r.prev,u=r.next;if(n?vv(r,i,a,n):gv(r)){e.push(o.i,r.i,u.i),ol(r),r=u.next,l=u.next;continue}if(r=u,r===l){s?s===1?(r=xv(as(r),e),al(r,e,t,i,a,n,2)):s===2&&_v(r,e,t,i,a,n):al(as(r),e,t,i,a,n,1);break}}}function gv(r){let e=r.prev,t=r,i=r.next;if(Ui(e,t,i)>=0)return!1;let a=e.x,n=t.x,s=i.x,l=e.y,o=t.y,u=i.y,c=Math.min(a,n,s),f=Math.min(l,o,u),p=Math.max(a,n,s),d=Math.max(l,o,u),g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=p&&g.y>=f&&g.y<=d&&nl(a,l,n,o,s,u,g.x,g.y)&&Ui(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vv(r,e,t,i){let a=r.prev,n=r,s=r.next;if(Ui(a,n,s)>=0)return!1;let l=a.x,o=n.x,u=s.x,c=a.y,f=n.y,p=s.y,d=Math.min(l,o,u),g=Math.min(c,f,p),y=Math.max(l,o,u),m=Math.max(c,f,p),v=Sc(d,g,e,t,i),M=Sc(y,m,e,t,i),{prevZ:R,nextZ:E}=r;for(;R&&R.z>=v&&E&&E.z<=M;){if(R.x>=d&&R.x<=y&&R.y>=g&&R.y<=m&&R!==a&&R!==s&&nl(l,c,o,f,u,p,R.x,R.y)&&Ui(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=d&&E.x<=y&&E.y>=g&&E.y<=m&&E!==a&&E!==s&&nl(l,c,o,f,u,p,E.x,E.y)&&Ui(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=v;){if(R.x>=d&&R.x<=y&&R.y>=g&&R.y<=m&&R!==a&&R!==s&&nl(l,c,o,f,u,p,R.x,R.y)&&Ui(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=M;){if(E.x>=d&&E.x<=y&&E.y>=g&&E.y<=m&&E!==a&&E!==s&&nl(l,c,o,f,u,p,E.x,E.y)&&Ui(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function xv(r,e){let t=r;do{let i=t.prev,a=t.next.next;!ro(i,a)&&wp(i,t,t.next,a)&&sl(i,a)&&sl(a,i)&&(e.push(i.i,t.i,a.i),ol(t),ol(t.next),t=r=a),t=t.next}while(t!==r);return as(t)}function _v(r,e,t,i,a,n){let s=r;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&Cv(s,l)){let o=Tp(s,l);s=as(s,s.next),o=as(o,o.next),al(s,e,t,i,a,n,0),al(o,e,t,i,a,n,0);return}l=l.next}s=s.next}while(s!==r)}function Mv(r,e,t,i){let a=[];for(let n=0,s=e.length;n<s;n++){let l=e[n]*i,o=n<s-1?e[n+1]*i:r.length,u=Sp(r,l,o,i,!1);u===u.next&&(u.steiner=!0),a.push(Av(u))}a.sort(yv);for(let n=0;n<a.length;n++)t=Sv(a[n],t);return t}function yv(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=i-a}return t}function Sv(r,e){let t=bv(r,e);if(!t)return e;let i=Tp(t,r);return as(i,i.next),as(t,t.next)}function bv(r,e){let t=e,{x:i,y:a}=r,n=-1/0,s;if(ro(r,t))return t;do{if(ro(r,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===i))return s}t=t.next}while(t!==e);if(!s)return null;let l=s,o=s.x,u=s.y,c=1/0;t=s;do{if(i>=t.x&&t.x>=o&&i!==t.x&&bp(a<u?i:n,a,o,u,a<u?n:i,a,t.x,t.y)){let f=Math.abs(a-t.y)/(i-t.x);sl(t,r)&&(f<c||f===c&&(t.x>s.x||t.x===s.x&&wv(s,t)))&&(s=t,c=f)}t=t.next}while(t!==l);return s}function wv(r,e){return Ui(r.prev,r,e.prev)<0&&Ui(e.next,r,r.next)<0}function Tv(r,e,t,i){let a=r;do a.z===0&&(a.z=Sc(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==r);a.prevZ.nextZ=null,a.prevZ=null,Ev(a)}function Ev(r){let e,t=1;do{let i=r,a;r=null;let n=null;for(e=0;i;){e++;let s=i,l=0;for(let u=0;u<t&&(l++,s=s.nextZ,!!s);u++);let o=t;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||i.z<=s.z)?(a=i,i=i.nextZ,l--):(a=s,s=s.nextZ,o--),n?n.nextZ=a:r=a,a.prevZ=n,n=a;i=s}n.nextZ=null,t*=2}while(e>1);return r}function Sc(r,e,t,i,a){return r=(r-t)*a|0,e=(e-i)*a|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Av(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function bp(r,e,t,i,a,n,s,l){return(a-s)*(e-l)>=(r-s)*(n-l)&&(r-s)*(i-l)>=(t-s)*(e-l)&&(t-s)*(n-l)>=(a-s)*(i-l)}function nl(r,e,t,i,a,n,s,l){return!(r===s&&e===l)&&bp(r,e,t,i,a,n,s,l)}function Cv(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Rv(r,e)&&(sl(r,e)&&sl(e,r)&&Pv(r,e)&&(Ui(r.prev,r,e.prev)||Ui(r,e.prev,e))||ro(r,e)&&Ui(r.prev,r,r.next)>0&&Ui(e.prev,e,e.next)>0)}function Ui(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ro(r,e){return r.x===e.x&&r.y===e.y}function wp(r,e,t,i){let a=Tu(Ui(r,e,t)),n=Tu(Ui(r,e,i)),s=Tu(Ui(t,i,r)),l=Tu(Ui(t,i,e));return!!(a!==n&&s!==l||a===0&&wu(r,t,e)||n===0&&wu(r,i,e)||s===0&&wu(t,r,i)||l===0&&wu(t,e,i))}function wu(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Tu(r){return r>0?1:r<0?-1:0}function Rv(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&wp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function sl(r,e){return Ui(r.prev,r,r.next)<0?Ui(r,e,r.next)>=0&&Ui(r,r.prev,e)>=0:Ui(r,e,r.prev)<0||Ui(r,r.next,e)<0}function Pv(r,e){let t=r,i=!1,a=(r.x+e.x)/2,n=(r.y+e.y)/2;do t.y>n!=t.next.y>n&&t.next.y!==t.y&&a<(t.next.x-t.x)*(n-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Tp(r,e){let t=bc(r.i,r.x,r.y),i=bc(e.i,e.x,e.y),a=r.next,n=e.prev;return r.next=e,e.prev=r,t.next=a,a.prev=t,i.next=t,t.prev=i,n.next=i,i.prev=n,i}function Ep(r,e,t,i){let a=bc(r,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function ol(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function bc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lv(r,e,t,i){let a=0;for(let n=e,s=t-i;n<t;n+=i)a+=(r[s]-r[n])*(r[n+1]+r[s+1]),s=n;return a}class Dv{static triangulate(e,t,i=2){return mv(e,t,i)}}class Wa{static area(e){let t=e.length,i=0;for(let a=t-1,n=0;n<t;a=n++)i+=e[a].x*e[n].y-e[n].x*e[a].y;return i*.5}static isClockWise(e){return Wa.area(e)<0}static triangulateShape(e,t){let i=[],a=[],n=[];Ap(e),Cp(i,e);let s=e.length;t.forEach(Ap);for(let o=0;o<t.length;o++)a.push(s),s+=t[o].length,Cp(i,t[o]);let l=Dv.triangulate(i,a);for(let o=0;o<l.length;o+=3)n.push(l.slice(o,o+3));return n}}function Ap(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Cp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class ns extends di{constructor(e=new yc([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],n=[];for(let l=0,o=e.length;l<o;l++){let u=e[l];s(u)}this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(n,2)),this.computeVertexNormals();function s(l){let o=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Nv,R,E=!1,D,C,x,A;if(v){R=v.getSpacedPoints(c),E=!0,p=!1;let ne=v.isCatmullRomCurve3?v.closed:!1;D=v.computeFrenetFrames(c,ne),C=new B,x=new B,A=new B}p||(m=0,d=0,g=0,y=0);let I=l.extractPoints(u),{shape:U,holes:G}=I;Wa.isClockWise(U)||(U=U.reverse());for(let ne=0,j=G.length;ne<j;ne++){let T=G[ne];Wa.isClockWise(T)&&(G[ne]=T.reverse())}function V(ne){let j=ne[0];for(let T=1;T<=ne.length;T++){let se=T%ne.length,ve=ne[se],me=ve.x-j.x,be=ve.y-j.y,We=me*me+be*be,Ue=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(j.x),Math.abs(j.y)),at=10000000000000001e-36*Ue*Ue;if(We<=at){ne.splice(se,1),T--;continue}j=ve}}V(U),G.forEach(V);let O=G.length,Y=U;for(let ne=0;ne<O;ne++){let j=G[ne];U=U.concat(j)}function le(ne,j,T){return j||Ot("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(j,T)}let F=U.length;function H(ne,j,T){let se,ve,me,be=ne.x-j.x,We=ne.y-j.y,Ue=T.x-ne.x,at=T.y-ne.y,bt=be*be+We*We,W=be*at-We*Ue;if(Math.abs(W)>Number.EPSILON){let xe=Math.sqrt(bt),Xe=Math.sqrt(Ue*Ue+at*at),Pe=j.x-We/xe,Ee=j.y+be/xe,Re=T.x-at/Xe,Ie=T.y+Ue/Xe,Oe=((Re-Pe)*at-(Ie-Ee)*Ue)/(be*at-We*Ue);se=Pe+be*Oe-ne.x,ve=Ee+We*Oe-ne.y;let P=se*se+ve*ve;if(P<=2)return new Le(se,ve);me=Math.sqrt(P/2)}else{let xe=!1;be>Number.EPSILON?Ue>Number.EPSILON&&(xe=!0):be<-Number.EPSILON?Ue<-Number.EPSILON&&(xe=!0):Math.sign(We)===Math.sign(at)&&(xe=!0),xe?(se=-We,ve=be,me=Math.sqrt(bt)):(se=be,ve=We,me=Math.sqrt(bt/2))}return new Le(se/me,ve/me)}let L=[];for(let ne=0,j=Y.length,T=j-1,se=ne+1;ne<j;ne++,T++,se++)T===j&&(T=0),se===j&&(se=0),L[ne]=H(Y[ne],Y[T],Y[se]);let J=[],fe,Te=L.concat();for(let ne=0,j=O;ne<j;ne++){let T=G[ne];fe=[];for(let se=0,ve=T.length,me=ve-1,be=se+1;se<ve;se++,me++,be++)me===ve&&(me=0),be===ve&&(be=0),fe[se]=H(T[se],T[me],T[be]);J.push(fe),Te=Te.concat(fe)}let pe;if(m===0)pe=Wa.triangulateShape(Y,G);else{let ne=[],j=[];for(let T=0;T<m;T++){let se=T/m,ve=d*Math.cos(se*Math.PI/2),me=g*Math.sin(se*Math.PI/2)+y;for(let be=0,We=Y.length;be<We;be++){let Ue=le(Y[be],L[be],me);Se(Ue.x,Ue.y,-ve),se===0&&ne.push(Ue)}for(let be=0,We=O;be<We;be++){let Ue=G[be];fe=J[be];let at=[];for(let bt=0,W=Ue.length;bt<W;bt++){let xe=le(Ue[bt],fe[bt],me);Se(xe.x,xe.y,-ve),se===0&&at.push(xe)}se===0&&j.push(at)}}pe=Wa.triangulateShape(ne,j)}let Me=pe.length,X=g+y;for(let ne=0;ne<F;ne++){let j=p?le(U[ne],Te[ne],X):U[ne];E?(x.copy(D.normals[0]).multiplyScalar(j.x),C.copy(D.binormals[0]).multiplyScalar(j.y),A.copy(R[0]).add(x).add(C),Se(A.x,A.y,A.z)):Se(j.x,j.y,0)}for(let ne=1;ne<=c;ne++)for(let j=0;j<F;j++){let T=p?le(U[j],Te[j],X):U[j];E?(x.copy(D.normals[ne]).multiplyScalar(T.x),C.copy(D.binormals[ne]).multiplyScalar(T.y),A.copy(R[ne]).add(x).add(C),Se(A.x,A.y,A.z)):Se(T.x,T.y,f/c*ne)}for(let ne=m-1;ne>=0;ne--){let j=ne/m,T=d*Math.cos(j*Math.PI/2),se=g*Math.sin(j*Math.PI/2)+y;for(let ve=0,me=Y.length;ve<me;ve++){let be=le(Y[ve],L[ve],se);Se(be.x,be.y,f+T)}for(let ve=0,me=G.length;ve<me;ve++){let be=G[ve];fe=J[ve];for(let We=0,Ue=be.length;We<Ue;We++){let at=le(be[We],fe[We],se);E?Se(at.x,at.y+R[c-1].y,R[c-1].x+T):Se(at.x,at.y,f+T)}}}ue(),ge();function ue(){let ne=a.length/3;if(p){let j=0,T=F*j;for(let se=0;se<Me;se++){let ve=pe[se];Ae(ve[2]+T,ve[1]+T,ve[0]+T)}j=c+m*2,T=F*j;for(let se=0;se<Me;se++){let ve=pe[se];Ae(ve[0]+T,ve[1]+T,ve[2]+T)}}else{for(let j=0;j<Me;j++){let T=pe[j];Ae(T[2],T[1],T[0])}for(let j=0;j<Me;j++){let T=pe[j];Ae(T[0]+F*c,T[1]+F*c,T[2]+F*c)}}i.addGroup(ne,a.length/3-ne,0)}function ge(){let ne=a.length/3,j=0;De(Y,j),j+=Y.length;for(let T=0,se=G.length;T<se;T++){let ve=G[T];De(ve,j),j+=ve.length}i.addGroup(ne,a.length/3-ne,1)}function De(ne,j){let T=ne.length;for(;--T>=0;){let se=T,ve=T-1;ve<0&&(ve=ne.length-1);for(let me=0,be=c+m*2;me<be;me++){let We=F*me,Ue=F*(me+1),at=j+se+We,bt=j+ve+We,W=j+ve+Ue,xe=j+se+Ue;K(at,bt,W,xe)}}}function Se(ne,j,T){o.push(ne),o.push(j),o.push(T)}function Ae(ne,j,T){ae(ne),ae(j),ae(T);let se=a.length/3,ve=M.generateTopUV(i,a,se-3,se-2,se-1);ye(ve[0]),ye(ve[1]),ye(ve[2])}function K(ne,j,T,se){ae(ne),ae(j),ae(se),ae(j),ae(T),ae(se);let ve=a.length/3,me=M.generateSideWallUV(i,a,ve-6,ve-3,ve-2,ve-1);ye(me[0]),ye(me[1]),ye(me[3]),ye(me[1]),ye(me[2]),ye(me[3])}function ae(ne){a.push(o[ne*3+0]),a.push(o[ne*3+1]),a.push(o[ne*3+2])}function ye(ne){n.push(ne.x),n.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Uv(t,i,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let l=t[e.shapes[n]];i.push(l)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Mc[a.type]().fromJSON(a)),new ns(i,e.options)}}var Nv={generateTopUV:function(r,e,t,i,a){let n=e[t*3],s=e[t*3+1],l=e[i*3],o=e[i*3+1],u=e[a*3],c=e[a*3+1];return[new Le(n,s),new Le(l,o),new Le(u,c)]},generateSideWallUV:function(r,e,t,i,a,n){let s=e[t*3],l=e[t*3+1],o=e[t*3+2],u=e[i*3],c=e[i*3+1],f=e[i*3+2],p=e[a*3],d=e[a*3+1],g=e[a*3+2],y=e[n*3],m=e[n*3+1],v=e[n*3+2];return Math.abs(l-c)<Math.abs(s-u)?[new Le(s,1-o),new Le(u,1-f),new Le(p,1-g),new Le(y,1-v)]:[new Le(l,1-o),new Le(c,1-f),new Le(d,1-g),new Le(m,1-v)]}};function Uv(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,a=r.length;i<a;i++){let n=r[i];t.shapes.push(n.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ao extends dc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ao(e.radius,e.detail)}}class wc extends di{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=Zt(a,0,Math.PI*2);let n=[],s=[],l=[],o=[],u=[],c=1/t,f=new B,p=new Le,d=new B,g=new B,y=new B,m=0,v=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,v=e[M+1].y-e[M].y,d.x=v*1,d.y=-m,d.z=v*0,y.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),o.push(y.x,y.y,y.z);break;default:m=e[M+1].x-e[M].x,v=e[M+1].y-e[M].y,d.x=v*1,d.y=-m,d.z=v*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),o.push(d.x,d.y,d.z),y.copy(g)}for(let M=0;M<=t;M++){let R=i+M*c*a,E=Math.sin(R),D=Math.cos(R);for(let C=0;C<=e.length-1;C++){f.x=e[C].x*E,f.y=e[C].y,f.z=e[C].x*D,s.push(f.x,f.y,f.z),p.x=M/t,p.y=C/(e.length-1),l.push(p.x,p.y);let x=o[3*C+0]*E,A=o[3*C+1],I=o[3*C+0]*D;u.push(x,A,I)}}for(let M=0;M<t;M++)for(let R=0;R<e.length-1;R++){let E=R+M*e.length,D=E,C=E+e.length,x=E+e.length+1,A=E+1;n.push(D,C,A),n.push(x,A,C)}this.setIndex(n),this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(l,2)),this.setAttribute("normal",new yt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.points,e.segments,e.phiStart,e.phiLength)}}class ei extends di{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let n=e/2,s=t/2,l=Math.floor(i),o=Math.floor(a),u=l+1,c=o+1,f=e/l,p=t/o,d=[],g=[],y=[],m=[];for(let v=0;v<c;v++){let M=v*p-s;for(let R=0;R<u;R++){let E=R*f-n;g.push(E,-M,0),y.push(0,0,1),m.push(R/l),m.push(1-v/o)}}for(let v=0;v<o;v++)for(let M=0;M<l;M++){let R=M+u*v,E=M+u*(v+1),D=M+1+u*(v+1),C=M+1+u*v;d.push(R,E,C),d.push(E,D,C)}this.setIndex(d),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Eu extends di{constructor(e=.5,t=1,i=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:n,thetaLength:s},i=Math.max(3,i),a=Math.max(1,a);let l=[],o=[],u=[],c=[],f=e,p=(t-e)/a,d=new B,g=new Le;for(let y=0;y<=a;y++){for(let m=0;m<=i;m++){let v=n+m/i*s;d.x=f*Math.cos(v),d.y=f*Math.sin(v),o.push(d.x,d.y,d.z),u.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,c.push(g.x,g.y)}f+=p}for(let y=0;y<a;y++){let m=y*(i+1);for(let v=0;v<i;v++){let M=v+m,R=M,E=M+i+1,D=M+i+2,C=M+1;l.push(R,E,C),l.push(E,D,C)}}this.setIndex(l),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Tc extends di{constructor(e=new yc([new Le(0,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],a=[],n=[],s=[],l=0,o=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(l,o,c),l+=o,o=0;this.setIndex(i),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(n,3)),this.setAttribute("uv",new yt(s,2));function u(c){let f=a.length/3,p=c.extractPoints(t),{shape:d,holes:g}=p;Wa.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,v=g.length;m<v;m++){let M=g[m];Wa.isClockWise(M)===!0&&(g[m]=M.reverse())}let y=Wa.triangulateShape(d,g);for(let m=0,v=g.length;m<v;m++){let M=g[m];d=d.concat(M)}for(let m=0,v=d.length;m<v;m++){let M=d[m];a.push(M.x,M.y,0),n.push(0,0,1),s.push(M.x,M.y)}for(let m=0,v=y.length;m<v;m++){let M=y[m],R=M[0]+f,E=M[1]+f,D=M[2]+f;i.push(R,E,D),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Iv(t,e)}static fromJSON(e,t){let i=[];for(let a=0,n=e.shapes.length;a<n;a++){let s=t[e.shapes[a]];i.push(s)}return new Tc(i,e.curveSegments)}}function Iv(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let a=r[t];e.shapes.push(a.uuid)}else e.shapes.push(r.uuid);return e}class Au extends di{constructor(e=1,t=32,i=16,a=0,n=Math.PI*2,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(s+l,Math.PI),u=0,c=[],f=new B,p=new B,d=[],g=[],y=[],m=[];for(let v=0;v<=i;v++){let M=[],R=v/i,E=s+R*l,D=e*Math.cos(E),C=Math.sqrt(e*e-D*D),x=0;v===0&&s===0?x=.5/t:v===i&&o===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let I=A/t,U=a+I*n;f.x=-C*Math.cos(U),f.y=D,f.z=C*Math.sin(U),g.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),m.push(I+x,1-R),M.push(u++)}c.push(M)}for(let v=0;v<i;v++)for(let M=0;M<t;M++){let R=c[v][M+1],E=c[v][M],D=c[v+1][M],C=c[v+1][M+1];(v!==0||s>0)&&d.push(R,E,C),(v!==i-1||o<Math.PI)&&d.push(E,D,C)}this.setIndex(d),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Au(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cu extends di{constructor(e=1,t=.4,i=12,a=48,n=Math.PI*2,s=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:n,thetaStart:s,thetaLength:l},i=Math.floor(i),a=Math.floor(a);let o=[],u=[],c=[],f=[],p=new B,d=new B,g=new B;for(let y=0;y<=i;y++){let m=s+y/i*l;for(let v=0;v<=a;v++){let M=v/a*n;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),u.push(d.x,d.y,d.z),p.x=e*Math.cos(M),p.y=e*Math.sin(M),g.subVectors(d,p).normalize(),c.push(g.x,g.y,g.z),f.push(v/a),f.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=a;m++){let v=(a+1)*y+m-1,M=(a+1)*(y-1)+m-1,R=(a+1)*(y-1)+m,E=(a+1)*y+m;o.push(v,M,E),o.push(M,R,E)}this.setIndex(o),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function no(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let a=r[t][i];if(Rp(a))a.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(Rp(a[0])){let n=[];for(let s=0,l=a.length;s<l;s++)n[s]=a[s].clone();e[t][i]=n}else e[t][i]=a.slice();else e[t][i]=a}}return e}function vr(r){let e={};for(let t=0;t<r.length;t++){let i=no(r[t]);for(let a in i)e[a]=i[a]}return e}function Rp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Ov(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Pp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ri.workingColorSpace}var ll={clone:no,merge:vr},Fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fv,this.fragmentShader=zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=Ov(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let n=this.uniforms[a].value;n&&n.isTexture?t.uniforms[a]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[a]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[a]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[a]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[a]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[a]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[a]={type:"m4",value:n.toArray()}:t.uniforms[a]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(a.value);break;case"v2":this.uniforms[i].value=new Le().fromArray(a.value);break;case"v3":this.uniforms[i].value=new B().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ai().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Lp extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ki extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ru extends Ki{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bv extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kv extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function so(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Pu(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}class ul{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],n=t[i-1];i:{e:{let s;t:{r:if(!(e<a)){for(let l=i+2;;){if(a===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(n=a,a=t[++i],e<a)break e}s=t.length;break t}if(!(e>=n)){let l=t[1];e<l&&(i=2,n=l);for(let o=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(a=n,n=t[--i-1],e>=n)break e}s=i,i=0;break t}break i}for(;i<s;){let l=i+s>>>1;e<t[l]?s=l:i=l+1}if(a=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,a)}return this.interpolate_(i,n,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,n=e*a;for(let s=0;s!==a;++s)t[s]=i[n+s];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Vv extends ul{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let a=this.parameterPositions,n=e-2,s=e+1,l=a[n],o=a[s];if(l===void 0)switch(this.getSettings_().endingStart){case 2401:n=e,l=2*t-i;break;case 2402:n=a.length-2,l=t+a[n]-a[n+1];break;default:n=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*i-t;break;case 2402:s=1,o=i+a[1]-a[0];break;default:s=e-1,o=t}let u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(o-i),this._offsetPrev=n*c,this._offsetNext=s*c}interpolate_(e,t,i,a){let n=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,u=o-l,c=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-t)/(a-t),y=g*g,m=y*g,v=-p*m+2*p*y-p*g,M=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,R=(-1-d)*m+(1.5+d)*y+.5*g,E=d*m-d*y;for(let D=0;D!==l;++D)n[D]=v*s[c+D]+M*s[u+D]+R*s[o+D]+E*s[f+D];return n}}class Gv extends ul{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let n=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,u=o-l,c=(i-t)/(a-t),f=1-c;for(let p=0;p!==l;++p)n[p]=s[u+p]*f+s[o+p]*c;return n}}class Hv extends ul{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}}class Wv extends ul{interpolate_(e,t,i,a){let n=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,u=o-l,c=this.inTangents,f=this.outTangents;if(!c||!f){let g=(i-t)/(a-t),y=1-g;for(let m=0;m!==l;++m)n[m]=s[u+m]*y+s[o+m]*g;return n}let p=l*2,d=e-1;for(let g=0;g!==l;++g){let y=s[u+g],m=s[o+g],v=d*p+g*2,M=f[v],R=f[v+1],E=e*p+g*2,D=c[E],C=c[E+1],x=qv(i,t,M,D,a);n[g]=Dp(x,y,R,C,m)}return n}}function Dp(r,e,t,i,a){let n=1-r;return n*n*n*e+3*n*n*r*t+3*n*r*r*i+r*r*r*a}function Xv(r,e,t,i,a){let n=1-r;return 3*n*n*(t-e)+6*n*r*(i-t)+3*r*r*(a-i)}function qv(r,e,t,i,a){let n=(r-e)/(a-e);for(let s=0;s<8;s++){let l=Dp(n,e,t,i,a)-r;if(Math.abs(l)<1e-10)break;let o=Xv(n,e,t,i,a);if(Math.abs(o)<1e-10)break;n=Math.max(0,Math.min(1,n-l/o))}return n}class ma{constructor(e,t,i,a){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Pu(e.settings)&&(i.settings={inTangents:so(e.settings.inTangents,Array),outTangents:so(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return It("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;Pu(this.settings)&&(Np(this.settings.inTangents,e),Np(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Pu(this.settings)&&(Up(this.settings.inTangents,e),Up(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,n=0,s=a-1;for(;n!==a&&i[n]<e;)++n;for(;s!==-1&&i[s]>t;)--s;if(++s,n!==0||s!==a){n>=s&&(s=Math.max(s,1),n=s-1);let l=this.getValueSize();this.times=i.slice(n,s),this.values=this.values.slice(n*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,n=i.length;n===0&&(Ot("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==n;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Ot("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(s!==null&&s>o){Ot("KeyframeTrack: Out of order keys.",this,l,o,s),e=!1;break}s=o}if(a!==void 0&&Sg(a))for(let l=0,o=a.length;l!==o;++l){let u=a[l];if(isNaN(u)){Ot("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===2302,n=e.length-1,s=1;for(let l=1;l<n;++l){let o=!1,u=e[l],c=e[l+1];if(u!==c&&(l!==1||u!==e[0]))if(a)o=!0;else{let f=l*i,p=f-i,d=f+i;for(let g=0;g!==i;++g){let y=t[f+g];if(y!==t[p+g]||y!==t[d+g]){o=!0;break}}}if(o){if(l!==s){e[s]=e[l];let f=l*i,p=s*i;for(let d=0;d!==i;++d)t[p+d]=t[f+d]}++s}}if(n>0){e[s]=e[n];for(let l=n*i,o=s*i,u=0;u!==i;++u)t[o+u]=t[l+u];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Pu(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Np(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Up(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}ma.prototype.ValueTypeName="",ma.prototype.TimeBufferType=Float32Array,ma.prototype.ValueBufferType=Float32Array,ma.prototype.DefaultInterpolation=2301;class hl extends ma{constructor(e,t,i){super(e,t,i)}}hl.prototype.ValueTypeName="bool",hl.prototype.ValueBufferType=Array,hl.prototype.DefaultInterpolation=2300,hl.prototype.InterpolantFactoryMethodLinear=void 0,hl.prototype.InterpolantFactoryMethodSmooth=void 0;class jv extends ma{constructor(e,t,i,a){super(e,t,i,a)}}jv.prototype.ValueTypeName="color";class Yv extends ma{constructor(e,t,i,a){super(e,t,i,a)}}Yv.prototype.ValueTypeName="number";class Kv extends ul{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let n=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=(i-t)/(a-t),u=e*l;for(let c=u+l;u!==c;u+=4)Kn.slerpFlat(n,0,s,u-l,s,u,o);return n}}class Ip extends ma{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Kv(this.times,this.values,this.getValueSize(),e)}}Ip.prototype.ValueTypeName="quaternion",Ip.prototype.InterpolantFactoryMethodSmooth=void 0;class cl extends ma{constructor(e,t,i){super(e,t,i)}}cl.prototype.ValueTypeName="string",cl.prototype.ValueBufferType=Array,cl.prototype.DefaultInterpolation=2300,cl.prototype.InterpolantFactoryMethodLinear=void 0,cl.prototype.InterpolantFactoryMethodSmooth=void 0;class Zv extends ma{constructor(e,t,i,a){super(e,t,i,a)}}Zv.prototype.ValueTypeName="vector";class $v{constructor(e,t,i){let a=this,n=!1,s=0,l=0,o,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){l++,n===!1&&a.onStart!==void 0&&a.onStart(c,s,l),n=!0},this.itemEnd=function(c){s++,a.onProgress!==void 0&&a.onProgress(c,s,l),s===l&&(n=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return u.push(c,f),this},this.removeHandler=function(c){let f=u.indexOf(c);return f!==-1&&u.splice(f,2),this},this.getHandler=function(c){for(let f=0,p=u.length;f<p;f+=2){let d=u[f],g=u[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}var Jv=new $v;class Qv{constructor(e){this.manager=e!==void 0?e:Jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,n){i.load(e,a,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Qv.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ec extends hr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Ac=new ai,Op=new B,Fp=new B;class zp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ai,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),Fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ac,e.coordinateSystem,e.reversedDepth);let n=this._frameExtents,s=a?a.z/n.x:1,l=a?a.w/n.y:1,o=a?a.x/n.x:0,u=a?a.y/n.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),t.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Lu=new B,Du=new Kn,ga=new B;class Bp extends hr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ai,this.projectionMatrix=new ai,this.projectionMatrixInverse=new ai,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lu,Du,ga),ga.x===1&&ga.y===1&&ga.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Du,ga.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let a=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Lu,Du,ga),ga.x===1&&ga.y===1&&ga.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Du,ga.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}}var gn=new B,kp=new Le,Vp=new Le;class Vr extends Bp{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uh*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gn.x,gn.y).multiplyScalar(-e/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-e/gn.z)}getViewSize(e,t){return this.getViewBounds(e,kp,Vp),t.subVectors(Vp,kp)}setViewOffset(e,t,i,a,n,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=n,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xl*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,n=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:u}=s;n+=s.offsetX*a/o,t-=s.offsetY*i/u,a*=s.width/o,i*=s.height/u}let l=this.filmOffset;l!==0&&(n+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class e1 extends zp{constructor(){super(new Vr(90,1,.5,500)),this.isPointLightShadow=!0}}class Nu extends Ec{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new e1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Uu extends Bp{constructor(e=-1,t=1,i=1,a=-1,n=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=n,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,n,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=n,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,n=i-e,s=i+e,l=a+t,o=a-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,s=n+u*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(n,s,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class t1 extends zp{constructor(){super(new Uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class i1 extends Ec{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hr.DEFAULT_UP),this.updateMatrix(),this.target=new hr,this.shadow=new t1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class r1 extends Ec{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}var oo=-90,lo=1;class Cc extends hr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Vr(oo,lo,e,t);a.layers=this.layers,this.add(a);let n=new Vr(oo,lo,e,t);n.layers=this.layers,this.add(n);let s=new Vr(oo,lo,e,t);s.layers=this.layers,this.add(s);let l=new Vr(oo,lo,e,t);l.layers=this.layers,this.add(l);let o=new Vr(oo,lo,e,t);o.layers=this.layers,this.add(o);let u=new Vr(oo,lo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,n,s,l,o]=t;for(let u of t)this.remove(u);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,s,l,o,u,c]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class a1 extends Vr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class n1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=s1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function s1(){this._document.hidden===!1&&this.reset()}var Rc="\\[\\]\\.:\\/",o1=new RegExp("["+Rc+"]","g"),Pc="[^"+Rc+"]",l1="[^"+Rc.replace("\\.","")+"]",u1=/((?:WC+[\/:])*)/.source.replace("WC",Pc),h1=/(WCOD+)?/.source.replace("WCOD",l1),c1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),f1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),d1=new RegExp("^"+u1+h1+c1+f1+"$"),p1=["material","materials","bones","map"],Iu=["__proto__","constructor","prototype"];class m1{constructor(e,t,i){let a=i||Mi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=i.length;a!==n;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Mi{constructor(e,t,i){this.path=t,this.parsedPath=i||Mi.parseTrackName(t),this.node=Mi.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Mi.Composite(e,t,i):new Mi(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o1,"")}static parseTrackName(e){let t=d1.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);p1.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(n){for(let s=0;s<n.length;s++){let l=n[s];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:i,propertyName:a,propertyIndex:n}=t;if(e||(e=Mi.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(Iu.includes(i)||Iu.includes(t.objectIndex)||Iu.includes(a)||Iu.includes(n)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let s=e[a];if(s===void 0){let u=t.nodeName;Ot("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}if(s[n]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mi.Composite=m1,Mi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mi.prototype.GetterByBindingType=[Mi.prototype._getValue_direct,Mi.prototype._getValue_array,Mi.prototype._getValue_arrayElement,Mi.prototype._getValue_toArray],Mi.prototype.SetterByBindingTypeAndVersioning=[[Mi.prototype._setValue_direct,Mi.prototype._setValue_direct_setNeedsUpdate,Mi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mi.prototype._setValue_array,Mi.prototype._setValue_array_setNeedsUpdate,Mi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mi.prototype._setValue_arrayElement,Mi.prototype._setValue_arrayElement_setNeedsUpdate,Mi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mi.prototype._setValue_fromArray,Mi.prototype._setValue_fromArray_setNeedsUpdate,Mi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MS=new Float32Array(1),Gp=new ai;class g1{constructor(e,t,i=0,a=1/0){this.ray=new iu(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Hh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gp),this}intersectObject(e,t=!0,i=[]){return Lc(e,this,i,t),i.sort(Hp),i}intersectObjects(e,t=!0,i=[]){for(let a=0,n=e.length;a<n;a++)Lc(e[a],this,i,t);return i.sort(Hp),i}}function Hp(r,e){return r.distance-e.distance}function Lc(r,e,t,i){let a=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let n=r.children;for(let s=0,l=n.length;s<l;s++)Lc(n[s],e,t,!0)}}const Hc=class Hc{constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let n=this.elements;return n[0]=e,n[2]=t,n[1]=i,n[3]=a,this}};Hc.prototype.isMatrix2=!0;let Wp=Hc;function Xp(r,e,t,i){let a=v1(i);switch(t){case 1021:return r*e;case 1028:return r*e/a.components*a.byteLength;case 1029:return r*e/a.components*a.byteLength;case 1030:return r*e*2/a.components*a.byteLength;case 1031:return r*e*2/a.components*a.byteLength;case 1022:return r*e*3/a.components*a.byteLength;case 1023:return r*e*4/a.components*a.byteLength;case 1033:return r*e*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${t} format.`)}function v1(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qp(){let r=null,e=!1,t=null,i=null;function a(n,s){i=r.requestAnimationFrame(a),t(n,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(a),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){r=n}}}function x1(r){let e=new WeakMap;function t(o,u){let{array:c,usage:f}=o,p=c.byteLength,d=r.createBuffer();r.bindBuffer(u,d),r.bufferData(u,c,f),o.onUploadCallback();let g;if(c instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=r.HALF_FLOAT;else if(c instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=r.SHORT;else if(c instanceof Uint32Array)g=r.UNSIGNED_INT;else if(c instanceof Int32Array)g=r.INT;else if(c instanceof Int8Array)g=r.BYTE;else if(c instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,u,c){let{array:f,updateRanges:p}=u;if(r.bindBuffer(c,o),p.length===0)r.bufferSubData(c,0,f);else{p.sort(a);let d=0;for(let g=1;g<p.length;g++){let y=p[d],m=p[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,p[d]=m)}p.length=d+1;for(let g=0,y=p.length;g<y;g++){let m=p[g];r.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(o,u){return o.start-u.start}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(r.deleteBuffer(u.buffer),e.delete(o))}function l(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,u),c.version=o.version}}return{get:n,remove:s,update:l}}var _1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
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
#endif`,y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,E1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A1=`#ifdef USE_BATCHING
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
#endif`,C1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D1=`#ifdef USE_IRIDESCENCE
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
#endif`,N1=`#ifdef USE_BUMPMAP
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G1=`#define PI 3.141592653589793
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
} // validated`,H1=`vec3 transformedNormal = objectNormal;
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
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",K1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hx=`#ifdef USE_ANISOTROPY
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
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
#endif`,gx=`uniform sampler2D dfgLUT;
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
}`,vx=`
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cx=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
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
#endif`,Ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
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
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r_=`float getShadowMask() {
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
}`,a_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform float backgroundBlurriness;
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,T_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,A_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,O_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,z_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,k_=`#define PHONG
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
}`,V_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,W_=`#define TOON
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
}`,X_=`#define TOON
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
}`,q_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,K_=`uniform vec3 color;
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
}`,Z_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:_1,alphahash_pars_fragment:M1,alphamap_fragment:y1,alphamap_pars_fragment:S1,alphatest_fragment:b1,alphatest_pars_fragment:w1,aomap_fragment:T1,aomap_pars_fragment:E1,batching_pars_vertex:A1,batching_vertex:C1,begin_vertex:R1,beginnormal_vertex:P1,bsdfs:L1,iridescence_fragment:D1,bumpmap_pars_fragment:N1,clipping_planes_fragment:U1,clipping_planes_pars_fragment:I1,clipping_planes_pars_vertex:O1,clipping_planes_vertex:F1,color_fragment:z1,color_pars_fragment:B1,color_pars_vertex:k1,color_vertex:V1,common:G1,defaultnormal_vertex:H1,displacementmap_pars_vertex:W1,displacementmap_vertex:X1,emissivemap_fragment:q1,emissivemap_pars_fragment:j1,colorspace_fragment:Y1,colorspace_pars_fragment:K1,envmap_fragment:Z1,envmap_common_pars_fragment:$1,envmap_pars_fragment:J1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:hx,envmap_vertex:ex,fog_vertex:tx,fog_pars_vertex:ix,fog_fragment:rx,fog_pars_fragment:ax,gradientmap_pars_fragment:nx,lightmap_pars_fragment:sx,lights_lambert_fragment:ox,lights_lambert_pars_fragment:lx,lights_pars_begin:ux,lights_toon_fragment:cx,lights_toon_pars_fragment:fx,lights_phong_fragment:dx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:vx,lights_fragment_maps:xx,lights_fragment_end:_x,lightprobes_pars_fragment:Mx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:Sx,logdepthbuf_pars_vertex:bx,logdepthbuf_vertex:wx,map_fragment:Tx,map_pars_fragment:Ex,map_particle_fragment:Ax,map_particle_pars_fragment:Cx,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Px,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Nx,morphtarget_pars_vertex:Ux,morphtarget_vertex:Ix,normal_fragment_begin:Ox,normal_fragment_maps:Fx,normal_pars_fragment:zx,normal_pars_vertex:Bx,normal_vertex:kx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:Xx,opaque_fragment:qx,packing:jx,premultiplied_alpha_fragment:Yx,project_vertex:Kx,dithering_fragment:Zx,dithering_pars_fragment:$x,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:t_,shadowmap_vertex:i_,shadowmask_pars_fragment:r_,skinbase_vertex:a_,skinning_pars_vertex:n_,skinning_vertex:s_,skinnormal_vertex:o_,specularmap_fragment:l_,specularmap_pars_fragment:u_,tonemapping_fragment:h_,tonemapping_pars_fragment:c_,transmission_fragment:f_,transmission_pars_fragment:d_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:v_,background_vert:x_,background_frag:__,backgroundCube_vert:M_,backgroundCube_frag:y_,cube_vert:S_,cube_frag:b_,depth_vert:w_,depth_frag:T_,distance_vert:E_,distance_frag:A_,equirect_vert:C_,equirect_frag:R_,linedashed_vert:P_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:N_,meshlambert_vert:U_,meshlambert_frag:I_,meshmatcap_vert:O_,meshmatcap_frag:F_,meshnormal_vert:z_,meshnormal_frag:B_,meshphong_vert:k_,meshphong_frag:V_,meshphysical_vert:G_,meshphysical_frag:H_,meshtoon_vert:W_,meshtoon_frag:X_,points_vert:q_,points_frag:j_,shadow_vert:Y_,shadow_frag:K_,sprite_vert:Z_,sprite_frag:$_};class Dc extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new cp(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Qr(5,5,5),n=new Xt({name:"CubemapFromEquirect",uniforms:no(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tr,blending:Xn});n.uniforms.tEquirect.value=t;let s=new Ke(a,n),l=t.minFilter;return t.minFilter===Os&&(t.minFilter=ji),new Cc(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let n=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,a);e.setRenderTarget(n)}}class jp{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cc(1,10,null),this._boxMesh=new Ke(new Qr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Is||e.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let a=this._boxMesh,n=this._cubeCamera;a.material=i,n.renderTarget=e,n.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),n.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ou(r,e,t){return new Dc(r,{minFilter:Os,generateMipmaps:e,type:ir,colorSpace:Sd,depthBuffer:t})}function uo(r,e,t){return new Xt({name:r,uniforms:e,vertexShader:$t.cube_vert,fragmentShader:t,side:Tr,blending:Xn,depthTest:!1,depthWrite:!1})}function Yp(r){return uo(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kp(r){return uo(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var J_=256,Zp=256,Q_=512;class eM{constructor(e){this._cubeMapGenerator=new jp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let a=t*9-1,n=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,s=Math.min(Math.max(Oh(6/n),16),J_),l=Math.min(2*s,Zp),o=2/l,u=2/s,c=Math.max(Math.sqrt(Math.max(n*n-u*u/3-o*o/6,0)),.25*u);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=Ou(s,!1,!1),i.texture.minFilter=ji);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tM());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(c*c),p.level.value=Math.log2(f.width/l),p.sourceSize.value=l,p.radius.value=s>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Is||e.mapping===qn?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Oh(i),Zp),Q_);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ou(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function tM(){return uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},va={basic:{uniforms:vr([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:vr([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:vr([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:vr([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:vr([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new ft(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:vr([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:vr([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:vr([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:vr([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:vr([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:vr([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:vr([dt.common,dt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:vr([dt.lights,dt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};va.physical={uniforms:vr([va.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Fu={r:0,b:0,g:0},iM=new ai,$p=new Vt;$p.set(-1,0,0,0,1,0,0,0,1);function rM(r,e,t,i,a,n){let s=new ft(0),l=a===!0?0:1,o,u,c=null,f=0,p=null,d=new WeakMap,g=null;function y(D){let C=D.isScene===!0?D.background:null;if(C&&C.isTexture){let x=C.mapping;(x===Is||x===qn||x===Vl||x===Gl)&&D.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=m(D):C=e.get(C)}return C}function m(D){let C=D.background,x=d.get(D);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(D,x));let A=D.backgroundBlurriness;if(x.texture!==C||x.version!==C.pmremVersion||x.blurriness!==A){let I=C.image;if(!(I&&(C.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new eM(r)),x.renderTarget=g.fromTexture(C,A,x.renderTarget),x.texture!==C&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),C.addEventListener("dispose",x.onTextureDispose),x.texture=C),x.version=C.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function v(D){let C=!1,x=y(D);x===null?R(s,l):x&&x.isColor&&(R(x,1),C=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,n):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(r.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(D,C){let x=y(C);x&&x.isCubeTexture?(u===void 0&&(u=new Ke(new Qr(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:no(va.backgroundCube.uniforms),vertexShader:va.backgroundCube.vertexShader,fragmentShader:va.backgroundCube.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(iM.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply($p),u.material.toneMapped=ri.getTransfer(x.colorSpace)!==wi,(c!==x||f!==x.version||p!==r.toneMapping)&&(u.material.needsUpdate=!0,c=x,f=x.version,p=r.toneMapping),u.layers.enableAll(),D.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Ke(new ei(2,2),new Xt({name:"BackgroundMaterial",uniforms:no(va.background.uniforms),vertexShader:va.background.vertexShader,fragmentShader:va.background.fragmentShader,side:Xo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.toneMapped=ri.getTransfer(x.colorSpace)!==wi,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||f!==x.version||p!==r.toneMapping)&&(o.material.needsUpdate=!0,c=x,f=x.version,p=r.toneMapping),o.layers.enableAll(),D.unshift(o,o.geometry,o.material,0,0,null))}function R(D,C){D.getRGB(Fu,Pp(r)),t.buffers.color.setClear(Fu.r,Fu.g,Fu.b,C,n)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return s},setClearColor:function(D,C=1){s.set(D),l=C,R(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(D){l=D,R(s,l)},render:v,addToRenderList:M,dispose:E}}function aM(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},a=p(null),n=a,s=!1;function l(G,V,O,Y,le){let F=!1,H=f(G,Y,O,V);n!==H&&(n=H,u(n.object)),F=d(G,Y,O,le),F&&g(G,Y,O,le),le!==null&&e.update(le,r.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,E(G,V,O,Y),le!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function o(){return r.createVertexArray()}function u(G){return r.bindVertexArray(G)}function c(G){return r.deleteVertexArray(G)}function f(G,V,O,Y){let le=Y.wireframe===!0,F=i[V.id];F===void 0&&(F={},i[V.id]=F);let H=G.isInstancedMesh===!0?G.id:0,L=F[H];L===void 0&&(L={},F[H]=L);let J=L[O.id];J===void 0&&(J={},L[O.id]=J);let fe=J[le];return fe===void 0&&(fe=p(o()),J[le]=fe),fe}function p(G){let V=[],O=[],Y=[];for(let le=0;le<t;le++)V[le]=0,O[le]=0,Y[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:Y,object:G,attributes:{},index:null}}function d(G,V,O,Y){let le=n.attributes,F=V.attributes,H=0,L=O.getAttributes();for(let J in L)if(L[J].location>=0){let fe=le[J],Te=F[J];if(Te===void 0&&(J==="instanceMatrix"&&G.instanceMatrix&&(Te=G.instanceMatrix),J==="instanceColor"&&G.instanceColor&&(Te=G.instanceColor)),fe===void 0||fe.attribute!==Te||Te&&fe.data!==Te.data)return!0;H++}return n.attributesNum!==H||n.index!==Y}function g(G,V,O,Y){let le={},F=V.attributes,H=0,L=O.getAttributes();for(let J in L)if(L[J].location>=0){let fe=F[J];fe===void 0&&(J==="instanceMatrix"&&G.instanceMatrix&&(fe=G.instanceMatrix),J==="instanceColor"&&G.instanceColor&&(fe=G.instanceColor));let Te={};Te.attribute=fe,fe&&fe.data&&(Te.data=fe.data),le[J]=Te,H++}n.attributes=le,n.attributesNum=H,n.index=Y}function y(){let G=n.newAttributes;for(let V=0,O=G.length;V<O;V++)G[V]=0}function m(G){v(G,0)}function v(G,V){let O=n.newAttributes,Y=n.enabledAttributes,le=n.attributeDivisors;O[G]=1,Y[G]===0&&(r.enableVertexAttribArray(G),Y[G]=1),le[G]!==V&&(r.vertexAttribDivisor(G,V),le[G]=V)}function M(){let G=n.newAttributes,V=n.enabledAttributes;for(let O=0,Y=V.length;O<Y;O++)V[O]!==G[O]&&(r.disableVertexAttribArray(O),V[O]=0)}function R(G,V,O,Y,le,F,H){H===!0?r.vertexAttribIPointer(G,V,O,le,F):r.vertexAttribPointer(G,V,O,Y,le,F)}function E(G,V,O,Y){y();let le=Y.attributes,F=O.getAttributes(),H=V.defaultAttributeValues;for(let L in F){let J=F[L];if(J.location>=0){let fe=le[L];if(fe===void 0&&(L==="instanceMatrix"&&G.instanceMatrix&&(fe=G.instanceMatrix),L==="instanceColor"&&G.instanceColor&&(fe=G.instanceColor)),fe!==void 0){let Te=fe.normalized,pe=fe.itemSize,Me=e.get(fe);if(Me===void 0)continue;let{buffer:X,type:ue,bytesPerElement:ge}=Me,De=ue===r.INT||ue===r.UNSIGNED_INT||fe.gpuType===Bf;if(fe.isInterleavedBufferAttribute){let Se=fe.data,Ae=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,K=fe.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ae=0;ae<J.locationSize;ae++)v(J.location+ae,Se.meshPerAttribute);G.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ae=0;ae<J.locationSize;ae++)m(J.location+ae);r.bindBuffer(r.ARRAY_BUFFER,X);for(let ae=0;ae<J.locationSize;ae++)R(J.location+ae,pe/J.locationSize,ue,Te,Ae*ge,(K+pe/J.locationSize*ae)*ge,De)}else{if(fe.isInstancedBufferAttribute){for(let Se=0;Se<J.locationSize;Se++)v(J.location+Se,fe.meshPerAttribute);G.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Se=0;Se<J.locationSize;Se++)m(J.location+Se);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Se=0;Se<J.locationSize;Se++)R(J.location+Se,pe/J.locationSize,ue,Te,pe*ge,pe/J.locationSize*Se*ge,De)}}else if(H!==void 0){let Te=H[L];if(Te!==void 0)switch(Te.length){case 2:r.vertexAttrib2fv(J.location,Te);break;case 3:r.vertexAttrib3fv(J.location,Te);break;case 4:r.vertexAttrib4fv(J.location,Te);break;default:r.vertexAttrib1fv(J.location,Te)}}}}M()}function D(){I();for(let G in i){let V=i[G];for(let O in V){let Y=V[O];for(let le in Y){let F=Y[le];for(let H in F)c(F[H].object),delete F[H];delete Y[le]}}delete i[G]}}function C(G){if(i[G.id]===void 0)return;let V=i[G.id];for(let O in V){let Y=V[O];for(let le in Y){let F=Y[le];for(let H in F)c(F[H].object),delete F[H];delete Y[le]}}delete i[G.id]}function x(G){for(let V in i){let O=i[V];for(let Y in O){let le=O[Y];if(le[G.id]===void 0)continue;let F=le[G.id];for(let H in F)c(F[H].object),delete F[H];delete le[G.id]}}}function A(G){for(let V in i){let O=i[V],Y=G.isInstancedMesh===!0?G.id:0,le=O[Y];if(le!==void 0){for(let F in le){let H=le[F];for(let L in H)c(H[L].object),delete H[L];delete le[F]}delete O[Y],Object.keys(O).length===0&&delete i[V]}}}function I(){U(),s=!0,n!==a&&(n=a,u(n.object))}function U(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:I,resetDefaultState:U,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function nM(r,e,t){let i;function a(o){i=o}function n(o,u){r.drawArrays(i,o,u),t.update(u,i,1)}function s(o,u,c){c!==0&&(r.drawArraysInstanced(i,o,u,c),t.update(u,i,c))}function l(o,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=l}function sM(r,e,t,i){let a;function n(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");a=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(x){return!(x!==on&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let A=x===ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ca&&x!==Ua&&!A&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=o(u);c!==u&&(It("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),R=r.getParameter(r.MAX_VARYING_VECTORS),E=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=r.getParameter(r.MAX_SAMPLES),C=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:E,maxSamples:D,samples:C}}function oM(r){let e=this,t=null,i=0,a=!1,n=!1,s=new mn,l=new Vt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||i!==0||a;return a=p,i=f.length,d},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(f,p){t=c(f,p,0)},this.setState=function(f,p,d){let{clippingPlanes:g,clipIntersection:y,clipShadows:m}=f,v=r.get(f);if(!a||g===null||g.length===0||n&&!m)n?c(null):u();else{let M=n?0:i,R=M*4,E=v.clippingState||null;o.value=E,E=c(g,p,R,d);for(let D=0;D!==R;++D)E[D]=t[D];v.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function u(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,p,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=o.value,g!==!0||m===null){let v=d+y*4,M=p.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<v)&&(m=new Float32Array(v));for(let R=0,E=d;R!==y;++R,E+=4)s.copy(f[R]).applyMatrix4(M,l),s.normal.toArray(m,E),m[E+3]=s.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Jp=256,lM=3,uM=20,Qp=256,e0=16,hM=3,cM=new B,fM=new ft;class fl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,n={}){let{size:s=256,position:l=cM}=n,o=this._renderer;this._setSize(s);let u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let{autoClear:f,autoClearColor:p,autoClearDepth:d,autoClearStencil:g}=o,y=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null&&(e.background=o.getClearColor(fM));let m=new Cc(i,a,c);return m.position.copy(l),m.update(o,e),o.autoClear=f,o.autoClearColor=p,o.autoClearDepth=d,o.autoClearStencil=g,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jp,Oh(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===qn?this._setSize(e.image.length===0?Jp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ou(e,!1,!1),i=Math.log2(e)-lM;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ou(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dM(),this._integrationMaterial=pM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(t/e0);for(let s=0;s<=i;s++){let l=fl.lodToRoughness(s,i);if(s>i-hM)n.roughness.value=l,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Qp*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mM());let i=this._blurMaterial,a=i.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(e,0,i),a.envMap.value=e.texture,this._cubeMapGenerator.render(n,0,i)}}function dM(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qp}u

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
	`)}function pM(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function mM(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uM}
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
	`)}function gM(r){let e=new WeakMap,t=new WeakMap,i=null;function a(p,d=!1){return p==null?null:d?s(p):n(p)}function n(p){if(p&&p.isTexture){let d=p.mapping;if(d===Vl||d===Gl)if(e.has(p)){let g=e.get(p).texture;return l(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let y=new Dc(g.height);return y.fromEquirectangularTexture(r,p),e.set(p,y),p.addEventListener("dispose",u),l(y.texture,p.mapping)}else return null}}return p}function s(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,g=d===Vl||d===Gl,y=d===Is||d===qn;if(g||y){let m=t.get(p),v=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==v)return i===null&&(i=new fl(r)),m=g?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let M=p.image;return g&&M&&M.height>0||y&&M&&o(M)?(i===null&&(i=new fl(r)),m=g?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",c),m.texture):null}}}return p}function l(p,d){return d===Vl?p.mapping=Is:d===Gl&&(p.mapping=qn),p}function o(p){let d=0,g=6;for(let y=0;y<g;y++)p[y]!==void 0&&d++;return d===g}function u(p){let d=p.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(p){let d=p.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function vM(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=r.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Yr("WebGLRenderer: "+i+" extension not supported."),a}}}function xM(r,e,t,i){let a={},n=new WeakMap,s=new FinalizationRegistry(g=>delete a[g]);function l(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete a[g.id],s.unregister(g);let y=n.get(g);y&&(e.remove(y),n.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,y){return a[y.id]!==void 0||(y.addEventListener("dispose",l),a[y.id]=new WeakRef(y),s.register(y,y.id,y),t.memory.geometries++),y}function c(g){let y=g.attributes;for(let m in y)e.update(y[m],r.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,v=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,R=new(m.count>=65535?qd:Xd)(Math.ceil(M/3)*6,1),E=R.array;if(y!==null){let C=y.array;v=y.version;for(let x=0,A=0;x<M;x+=3){let I=C[x+0],U=C[x+1],G=C[x+2];E[A++]=I,E[A++]=U,E[A++]=U,E[A++]=G,E[A++]=G,E[A++]=I}}else{v=m.version;for(let C=0,x=0;C<M;C+=3){let A=C+0,I=C+1,U=C+2;E[x++]=A,E[x++]=I,E[x++]=I,E[x++]=U,E[x++]=U,E[x++]=A}}R.version=v;let D=n.get(g);D&&e.remove(D),n.set(g,R)}function p(g){let y=n.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return n.get(g)}function d(){for(let g in a){let y=a[g].deref();y!==void 0&&o(y)}}return{get:u,update:c,getWireframeAttribute:p,dispose:d}}function _M(r,e,t){let i;function a(f){i=f}let n,s;function l(f){n=f.type,s=f.bytesPerElement}function o(f,p){r.drawElements(i,p,n,f*s),t.update(p,i,1)}function u(f,p,d){d!==0&&(r.drawElementsInstanced(i,p,n,f*s,d),t.update(p,i,d))}function c(f,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,n,f,0,d);let g=0;for(let y=0;y<d;y++)g+=p[y];t.update(g,i,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=u,this.renderMultiDraw=c}function MM(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,l){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=l*(n/3);break;case r.LINES:t.lines+=l*(n/2);break;case r.LINE_STRIP:t.lines+=l*(n-1);break;case r.LINE_LOOP:t.lines+=l*n;break;case r.POINTS:t.points+=l*n;break;default:Ot("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function yM(r,e,t){let i=new WeakMap,a=new Kt;function n(s,l,o){let u=s.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=c!==void 0?c.length:0,p=i.get(l);if(p===void 0||p.count!==f){let d=function(){A.dispose(),i.delete(l),l.removeEventListener("dispose",d)};p!==void 0&&p.texture.dispose();let g=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],E=0;g===!0&&(E=1),y===!0&&(E=2),m===!0&&(E=3);let D=l.attributes.position.count*E,C=1;D>e.maxTextureSize&&(C=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let x=new Float32Array(D*C*4*f),A=new Id(x,D,C,f);A.type=Ua,A.needsUpdate=!0;let I=E*4;for(let U=0;U<f;U++){let G=v[U],V=M[U],O=R[U],Y=D*C*4*U;for(let le=0;le<G.count;le++){let F=le*I;g===!0&&(a.fromBufferAttribute(G,le),x[Y+F+0]=a.x,x[Y+F+1]=a.y,x[Y+F+2]=a.z,x[Y+F+3]=0),y===!0&&(a.fromBufferAttribute(V,le),x[Y+F+4]=a.x,x[Y+F+5]=a.y,x[Y+F+6]=a.z,x[Y+F+7]=0),m===!0&&(a.fromBufferAttribute(O,le),x[Y+F+8]=a.x,x[Y+F+9]=a.y,x[Y+F+10]=a.z,x[Y+F+11]=O.itemSize===4?a.w:1)}}p={count:f,texture:A,size:new Le(D,C)},i.set(l,p),l.addEventListener("dispose",d)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let y=0;y<u.length;y++)d+=u[y];let g=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",g),o.getUniforms().setValue(r,"morphTargetInfluences",u)}o.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}return{update:n}}function SM(r,e,t,i,a){let n=new WeakMap;function s(u){let c=a.render.frame,f=u.geometry,p=e.get(u,f);if(n.get(p)!==c&&(e.update(p),n.set(p,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),n.get(u)!==c&&(t.update(u.instanceMatrix,r.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,r.ARRAY_BUFFER),n.set(u,c))),u.isSkinnedMesh){let d=u.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return p}function l(){n=new WeakMap}function o(u){let c=u.target;c.removeEventListener("dispose",o),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:l}}var bM={[_h]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[kl]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function wM(r,e,t,i,a,n){let s=new Yi(e,t,{type:r,depthBuffer:a,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,u=null,c=new di;c.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new yt([0,2,0,0,2,0],2));let f=new Lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ke(c,f),d=new Uu(-1,1,1,-1,0,1),g=null,y=null,m=!1,v,M=null,R=[],E=!1,D=performance.now();this.setSize=function(C,x){s.setSize(C,x),l!==null&&l.setSize(C,x),o!==null&&o.setSize(C,x);for(let A=0;A<R.length;A++){let I=R[A];I.setSize&&I.setSize(C,x)}},this.setEffects=function(C){R=C,E=R.length>0&&R[0].isRenderPass===!0;let{width:x,height:A}=s;R.length>0&&l===null&&(l=new Yi(x,A,{type:ir,depthBuffer:!1,stencilBuffer:!1}),o=new Yi(x,A,{type:ir,depthBuffer:!1,stencilBuffer:!1}));let I=a===!0&&R.some(U=>U.needsDepthTexture===!0);I!==(s.depthTexture!==null)&&(I===!0&&u===null&&(u=new io(x,A),n===!0&&(u.format=ln,u.type=Fs)),s.dispose(),s.depthTexture=I?u:null,s.resolveDepthBuffer=I,s.storeMultisampledDepthBuffer=I);for(let U=0;U<R.length;U++){let G=R[U];G.setSize&&G.setSize(x,A),I&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(u)}},this.begin=function(C,x){if(m||C.toneMapping===Na&&R.length===0)return!1;if(M=x,x!==null){let{width:A,height:I}=x;(s.width!==A||s.height!==I)&&this.setSize(A,I)}return E===!1&&C.setRenderTarget(s),v=C.toneMapping,C.toneMapping=Na,!0},this.hasRenderPass=function(){return E},this.end=function(C){C.toneMapping=v,m=!0;let x=performance.now(),A=(x-D)/1e3;D=x;let I=s,U=l;for(let G=0;G<R.length;G++){let V=R[G];V.enabled!==!1&&(V.render(C,U,I,A),V.needsSwap!==!1&&(I=U,U=U===l?o:l))}if(g!==C.outputColorSpace||y!==C.toneMapping){g=C.outputColorSpace,y=C.toneMapping,f.defines={},ri.getTransfer(g)===wi&&(f.defines.SRGB_TRANSFER="");let G=bM[y];G&&(f.defines[G]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,C.setRenderTarget(M),C.render(p,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),c.dispose(),f.dispose()}}var t0=new ur,i0=new io(1,1),r0=new fp(1),a0=new Id,n0=new Ug,s0=new cp,o0=[],l0=[],u0=new Float32Array(16),h0=new Float32Array(9),c0=new Float32Array(4);function ho(r,e,t){let i=r[0];if(i<=0||i>0)return r;let a=e*t,n=o0[a];if(n===void 0&&(n=new Float32Array(a),o0[a]=n),e!==0){i.toArray(n,0);for(let s=1,l=0;s!==e;++s)l+=t,r[s].toArray(n,l)}return n}function Zi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function $i(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function zu(r,e){let t=l0[e];t===void 0&&(t=new Int32Array(e),l0[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function TM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function EM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zi(t,e))return;r.uniform2fv(this.addr,e),$i(t,e)}}function AM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zi(t,e))return;r.uniform3fv(this.addr,e),$i(t,e)}}function CM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zi(t,e))return;r.uniform4fv(this.addr,e),$i(t,e)}}function RM(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),$i(t,e)}else{if(Zi(t,i))return;c0.set(i),r.uniformMatrix2fv(this.addr,!1,c0),$i(t,i)}}function PM(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),$i(t,e)}else{if(Zi(t,i))return;h0.set(i),r.uniformMatrix3fv(this.addr,!1,h0),$i(t,i)}}function LM(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),$i(t,e)}else{if(Zi(t,i))return;u0.set(i),r.uniformMatrix4fv(this.addr,!1,u0),$i(t,i)}}function DM(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function NM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zi(t,e))return;r.uniform2iv(this.addr,e),$i(t,e)}}function UM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zi(t,e))return;r.uniform3iv(this.addr,e),$i(t,e)}}function IM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zi(t,e))return;r.uniform4iv(this.addr,e),$i(t,e)}}function OM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function FM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zi(t,e))return;r.uniform2uiv(this.addr,e),$i(t,e)}}function zM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zi(t,e))return;r.uniform3uiv(this.addr,e),$i(t,e)}}function BM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zi(t,e))return;r.uniform4uiv(this.addr,e),$i(t,e)}}function Bu(r){return r.version===0&&(r.compareFunction=Ed,r.needsUpdate=!0),r}function kM(r,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(r.uniform1i(this.addr,a),i[0]=a);let n;this.type===r.SAMPLER_2D_SHADOW?n=Bu(i0):n=t0,t.setTexture2D(e||n,a)}function VM(r,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(r.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||n0,a)}function GM(r,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(r.uniform1i(this.addr,a),i[0]=a);let n;this.type===r.SAMPLER_CUBE_SHADOW?n=Bu(r0):n=s0,t.setTextureCube(e||n,a)}function HM(r,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(r.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||a0,a)}function WM(r){switch(r){case 5126:return TM;case 35664:return EM;case 35665:return AM;case 35666:return CM;case 35674:return RM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return NM;case 35668:case 35672:return UM;case 35669:case 35673:return IM;case 5125:return OM;case 36294:return FM;case 36295:return zM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return HM}}function XM(r,e){r.uniform1fv(this.addr,e)}function qM(r,e){let t=ho(e,this.size,2);r.uniform2fv(this.addr,t)}function jM(r,e){let t=ho(e,this.size,3);r.uniform3fv(this.addr,t)}function YM(r,e){let t=ho(e,this.size,4);r.uniform4fv(this.addr,t)}function KM(r,e){let t=ho(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ZM(r,e){let t=ho(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function $M(r,e){let t=ho(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function JM(r,e){r.uniform1iv(this.addr,e)}function QM(r,e){r.uniform2iv(this.addr,e)}function e2(r,e){r.uniform3iv(this.addr,e)}function t2(r,e){r.uniform4iv(this.addr,e)}function i2(r,e){r.uniform1uiv(this.addr,e)}function r2(r,e){r.uniform2uiv(this.addr,e)}function a2(r,e){r.uniform3uiv(this.addr,e)}function n2(r,e){r.uniform4uiv(this.addr,e)}function s2(r,e,t){let i=this.cache,a=e.length,n=zu(t,a);Zi(i,n)||(r.uniform1iv(this.addr,n),$i(i,n));let s;this.type===r.SAMPLER_2D_SHADOW?s=Bu(i0):s=t0;for(let l=0;l!==a;++l)t.setTexture2D(e[l]||s,n[l])}function o2(r,e,t){let i=this.cache,a=e.length,n=zu(t,a);Zi(i,n)||(r.uniform1iv(this.addr,n),$i(i,n));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||n0,n[s])}function l2(r,e,t){let i=this.cache,a=e.length,n=zu(t,a);Zi(i,n)||(r.uniform1iv(this.addr,n),$i(i,n));let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Bu(r0):s=s0;for(let l=0;l!==a;++l)t.setTextureCube(e[l]||s,n[l])}function u2(r,e,t){let i=this.cache,a=e.length,n=zu(t,a);Zi(i,n)||(r.uniform1iv(this.addr,n),$i(i,n));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||a0,n[s])}function h2(r){switch(r){case 5126:return XM;case 35664:return qM;case 35665:return jM;case 35666:return YM;case 35674:return KM;case 35675:return ZM;case 35676:return $M;case 5124:case 35670:return JM;case 35667:case 35671:return QM;case 35668:case 35672:return e2;case 35669:case 35673:return t2;case 5125:return i2;case 36294:return r2;case 36295:return a2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return u2}}class c2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=WM(t.type)}}class f2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h2(t.type)}}class d2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let n=0,s=a.length;n!==s;++n){let l=a[n];l.setValue(e,t[l.id],i)}}}var Nc=/(\w+)(\])?(\[|\.)?/g;function f0(r,e){r.seq.push(e),r.map[e.id]=e}function p2(r,e,t){let i=r.name,a=i.length;for(Nc.lastIndex=0;;){let n=Nc.exec(i),s=Nc.lastIndex,l=n[1],o=n[2]==="]",u=n[3];if(o&&(l=l|0),u===void 0||u==="["&&s+2===a){f0(t,u===void 0?new c2(l,r,e):new f2(l,r,e));break}else{let c=t.map[l];c===void 0&&(c=new d2(l),f0(t,c)),t=c}}}class ku{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let l=e.getActiveUniform(t,s),o=e.getUniformLocation(t,l.name);p2(l,o,this)}let a=[],n=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):n.push(s);a.length>0&&(this.seq=a.concat(n))}setValue(e,t,i,a){let n=this.map[t];n!==void 0&&n.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let n=0,s=t.length;n!==s;++n){let l=t[n],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,n=e.length;a!==n;++a){let s=e[a];s.id in t&&i.push(s)}return i}}function d0(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var m2=37297,g2=0;function v2(r,e){let t=r.split(`
`),i=[],a=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let s=a;s<n;s++){let l=s+1;i.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return i.join(`
`)}var p0=new Vt;function x2(r){ri._getMatrix(p0,ri.workingColorSpace,r);let e=`mat3( ${p0.elements.map(t=>t.toFixed(4))} )`;switch(ri.getTransfer(r)){case bd:return[e,"LinearTransferOETF"];case wi:return[e,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function m0(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),a=(r.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return t.toUpperCase()+`

`+a+`

`+v2(r.getShaderSource(e),s)}else return a}function _2(r,e){let t=x2(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M2={[_h]:"Linear",[Mh]:"Reinhard",[yh]:"Cineon",[Sh]:"ACESFilmic",[wh]:"AgX",[kl]:"Neutral",[bh]:"Custom"};function y2(r,e){let t=M2[e];return t===void 0?(It("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vu=new B;function S2(){ri.getLuminanceCoefficients(Vu);let r=Vu.x.toFixed(4),e=Vu.y.toFixed(4),t=Vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function w2(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function T2(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=r.getActiveAttrib(e,a),s=n.name,l=1;n.type===r.FLOAT_MAT2&&(l=2),n.type===r.FLOAT_MAT3&&(l=3),n.type===r.FLOAT_MAT4&&(l=4),t[s]={type:n.type,location:r.getAttribLocation(e,s),locationSize:l}}return t}function dl(r){return r!==""}function g0(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function v0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(r){return r.replace(E2,A2)}function A2(r,e){let t=$t[e];if(t===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uc(t)}var C2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(r){return r.replace(C2,R2)}function R2(r,e,t,i){let a="";for(let n=parseInt(e);n<parseInt(t);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function _0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var P2={[zl]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function L2(r){return P2[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D2={[qn]:"ENVMAP_MODE_REFRACTION"};function N2(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":D2[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U2={[tg]:"ENVMAP_BLENDING_MULTIPLY",[ig]:"ENVMAP_BLENDING_MIX",[rg]:"ENVMAP_BLENDING_ADD"};function I2(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":U2[r.combine]||"ENVMAP_BLENDING_NONE"}function O2(r,e,t,i){let a=r.getContext(),{defines:n,vertexShader:s,fragmentShader:l}=t,o=L2(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=N2(t),f=I2(t),p=b2(t),d=w2(n),g=a.createProgram(),y,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(dl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(dl).join(`
`),m.length>0&&(m+=`
`)):(y=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),m=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Na?"#define TONE_MAPPING":"",t.toneMapping!==Na?$t.tonemapping_pars_fragment:"",t.toneMapping!==Na?y2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,_2("linearToOutputTexel",t.outputColorSpace),S2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dl).join(`
`)),s=Uc(s),s=g0(s,t),s=v0(s,t),l=Uc(l),l=g0(l,t),l=v0(l,t),s=x0(s),l=x0(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=v+y+s,R=v+m+l,E=d0(a,a.VERTEX_SHADER,M),D=d0(a,a.FRAGMENT_SHADER,R);a.attachShader(g,E),a.attachShader(g,D),t.index0AttributeName!==void 0?a.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function C(U){if(r.debug.checkShaderErrors){let G=a.getProgramInfoLog(g)||"",V=a.getShaderInfoLog(E)||"",O=a.getShaderInfoLog(D)||"",Y=G.trim(),le=V.trim(),F=O.trim(),H=!0,L=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(a,g,E,D);else{let J=m0(a,E,"vertex"),fe=m0(a,D,"fragment");Ot("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+J+`
`+fe)}else Y!==""?It("WebGLProgram: Program Info Log:",Y):(le===""||F==="")&&(L=!1);L&&(U.diagnostics={runnable:H,programLog:Y,vertexShader:{log:le,prefix:y},fragmentShader:{log:F,prefix:m}})}a.deleteShader(E),a.deleteShader(D),x=new ku(a,g),A=T2(a,g)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(g,m2)),I},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=D,this}var F2=0;class z2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new B2(e),t.set(e,i)),i}}class B2{constructor(e){this.id=F2++,this.code=e,this.usedTimes=0}}function k2(r){return r===Bs||r===Lh||r===Dh}function V2(r,e,t,i,a,n){let s=new Hh,l=new z2,o=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return o.add(x),x===0?"uv":`uv${x}`}function g(x,A,I,U,G,V){let O=U.fog,Y=G.geometry,le=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||le,F),L=p[x.type],J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&It("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=fe!==void 0?fe.length:0,pe=0;Y.morphAttributes.position!==void 0&&(pe=1),Y.morphAttributes.normal!==void 0&&(pe=2),Y.morphAttributes.color!==void 0&&(pe=3);let Me,X,ue,ge;if(L){let st=va[L];Me=st.vertexShader,X=st.fragmentShader}else{Me=x.vertexShader,X=x.fragmentShader;let st=l.getVertexShaderStage(x),Jt=l.getFragmentShaderStage(x);l.update(x,st,Jt),ue=st.id,ge=Jt.id}let De=r.getRenderTarget(),Se=r.state.buffers.depth.getReversed(),Ae=G.isInstancedMesh===!0,K=G.isBatchedMesh===!0,ae=!!x.map,ye=!!x.matcap,ne=!!H,j=ne&&H.isPMREMTexture===!0,T=!!x.aoMap,se=!!x.lightMap,ve=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,be=!!x.displacementMap,We=!!x.emissiveMap,Ue=!!x.metalnessMap,at=!!x.roughnessMap,bt=x.anisotropy>0,W=x.clearcoat>0,xe=x.diffuseRoughness>0,Xe=x.dispersion>0,Pe=x.retroreflectivity>0,Ee=x.iridescence>0,Re=x.sheen>0,Ie=x.transmission>0,Oe=bt&&!!x.anisotropyMap,P=W&&!!x.clearcoatMap,S=W&&!!x.clearcoatNormalMap,Z=W&&!!x.clearcoatRoughnessMap,_e=xe&&!!x.diffuseRoughnessMap,he=Ee&&!!x.iridescenceMap,nt=Ee&&!!x.iridescenceThicknessMap,tt=Re&&!!x.sheenColorMap,ee=Re&&!!x.sheenRoughnessMap,Ne=!!x.specularMap,ut=!!x.specularColorMap,pt=!!x.specularIntensityMap,z=Ie&&!!x.transmissionMap,He=Ie&&!!x.thicknessMap,Ge=!!x.gradientMap,et=!!x.alphaMap,ht=x.alphaTest>0,Ze=!!x.alphaHash,Fe=!!x.extensions,gt=Na;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(gt=r.toneMapping);let Lt=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,xt={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:Me,fragmentShader:X,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:K,batchingColor:K&&G._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&G.instanceColor!==null,instancingMorph:Ae&&G.morphTexture!==null,outputColorSpace:De===null?r.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ri.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:ye,envMap:ne,envMapMode:ne&&H.mapping,envMapPMREM:j,envMapMaxLod:j?Lt.length-1:null,envMapSize:j?Lt[0].width:null,aoMap:T,lightMap:se,bumpMap:ve,normalMap:me,displacementMap:be,emissiveMap:We,normalMapObjectSpace:me&&x.normalMapType===pg,normalMapTangentSpace:me&&x.normalMapType===yd,packedNormalMap:me&&x.normalMapType===yd&&k2(x.normalMap.format),metalnessMap:Ue,roughnessMap:at,anisotropy:bt,anisotropyMap:Oe,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:xe,diffuseRoughnessMap:_e,dispersion:Xe,retroreflection:Pe,iridescence:Ee,iridescenceMap:he,iridescenceThicknessMap:nt,sheen:Re,sheenColorMap:tt,sheenRoughnessMap:ee,specularMap:Ne,specularColorMap:ut,specularIntensityMap:pt,transmission:Ie,transmissionMap:z,thicknessMap:He,gradientMap:Ge,opaque:x.transparent===!1&&x.blending===Bl&&x.alphaToCoverage===!1,alphaMap:et,alphaTest:ht,alphaHash:Ze,combine:x.combine,mapUv:ae&&d(x.map.channel),aoMapUv:T&&d(x.aoMap.channel),lightMapUv:se&&d(x.lightMap.channel),bumpMapUv:ve&&d(x.bumpMap.channel),normalMapUv:me&&d(x.normalMap.channel),displacementMapUv:be&&d(x.displacementMap.channel),emissiveMapUv:We&&d(x.emissiveMap.channel),metalnessMapUv:Ue&&d(x.metalnessMap.channel),roughnessMapUv:at&&d(x.roughnessMap.channel),anisotropyMapUv:Oe&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(x.sheenRoughnessMap.channel),specularMapUv:Ne&&d(x.specularMap.channel),specularColorMapUv:ut&&d(x.specularColorMap.channel),specularIntensityMapUv:pt&&d(x.specularIntensityMap.channel),transmissionMapUv:z&&d(x.transmissionMap.channel),thicknessMapUv:He&&d(x.thicknessMap.channel),alphaMapUv:et&&d(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(me||bt),vertexNormals:!!Y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Y.attributes.uv&&(ae||et),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Y.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:pe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(st=>st.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:gt,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&ri.getTransfer(x.map.colorSpace)===wi,decodeVideoTextureEmissive:We&&x.emissiveMap.isVideoTexture===!0&&ri.getTransfer(x.emissiveMap.colorSpace)===wi,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Hi,flipSided:x.side===Tr,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||K)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xt.vertexUv1s=o.has(1),xt.vertexUv2s=o.has(2),xt.vertexUv3s=o.has(3),o.clear(),xt}function y(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)A.push(I),A.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(A,x),v(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function v(x,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.diffuseRoughness&&s.enable(25),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function M(x){let A=p[x.type],I;if(A){let U=va[A];I=ll.clone(U.uniforms)}else I=x.uniforms;return I}function R(x,A){let I=c.get(A);return I!==void 0?++I.usedTimes:(I=new O2(r,A,x,a),u.push(I),c.set(A,I)),I}function E(x){if(--x.usedTimes===0){let A=u.indexOf(x);u[A]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function D(x){l.remove(x)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:D,programs:u,dispose:C}}function G2(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let l=r.get(s);return l===void 0&&(l={},r.set(s,l)),l}function i(s){r.delete(s)}function a(s,l,o){r.get(s)[l]=o}function n(){r=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:n}}function H2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function M0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function y0(){let r=[],e=0,t=[],i=[],a=[];function n(){e=0,t.length=0,i.length=0,a.length=0}function s(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function l(p,d,g,y,m,v){let M=r[e];return M===void 0?(M={id:p.id,object:p,geometry:d,material:g,materialVariant:s(p),groupOrder:y,renderOrder:p.renderOrder,z:m,group:v},r[e]=M):(M.id=p.id,M.object=p,M.geometry=d,M.material=g,M.materialVariant=s(p),M.groupOrder=y,M.renderOrder=p.renderOrder,M.z=m,M.group=v),e++,M}function o(p,d,g,y,m,v,M){M.reversedDepth===!0&&(m=-m);let R=l(p,d,g,y,m,v);g.transmission>0?i.push(R):g.transparent===!0?a.push(R):t.push(R)}function u(p,d,g,y,m,v){let M=l(p,d,g,y,m,v);g.transmission>0?i.unshift(M):g.transparent===!0?a.unshift(M):t.unshift(M)}function c(p,d){t.length>1&&t.sort(p||H2),i.length>1&&i.sort(d||M0),a.length>1&&a.sort(d||M0)}function f(){for(let p=e,d=r.length;p<d;p++){let g=r[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:a,init:n,push:o,unshift:u,finish:f,sort:c}}function W2(){let r=new WeakMap;function e(i,a){let n=r.get(i),s;return n===void 0?(s=new y0,r.set(i,[s])):a>=n.length?(s=new y0,n.push(s)):s=n[a],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function X2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new ft};break;case"SpotLight":t={position:new B,direction:new B,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new B,halfWidth:new B,halfHeight:new B};break}return r[e.id]=t,t}}}function q2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var j2=0;function Y2(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function K2(r){let e=new X2,t=q2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new B,n=new ai,s=new ai;function l(u){let c=0,f=0,p=0,d=0,g=0,y=0,m=0,v=0,M=0,R=0,E=0,D=0,C=0,x=0,A=0,I=0;u.sort(Y2);for(let G=0,V=u.length;G<V;G++){let O=u[G],{color:Y,intensity:le,distance:F}=O,H=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Bs?H=O.shadow.map.texture:H=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=Y.r*le,f+=Y.g*le,p+=Y.b*le;else if(O.isSunLight){let L=e.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,fe=t.get(O);fe.shadowIntensity=J.intensity,fe.shadowBias=J.bias,fe.shadowNormalBias=J.normalBias,fe.shadowRadius=J.radius,fe.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=fe,i.sunShadowMap[g]=H;let Te=J.getViewportCount();for(let pe=0;pe<Te;pe++)i.sunShadowMatrix[y+pe]=J.getMatrix(pe),i.sunShadowCascade[y+pe]=J._cascadeData[pe];y+=Te,g++}i.sun[d]=L,d++}else if(O.isDirectionalLight){let L=e.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,fe=t.get(O);fe.shadowIntensity=J.intensity,fe.shadowBias=J.bias,fe.shadowNormalBias=J.normalBias,fe.shadowRadius=J.radius,fe.shadowMapSize=J.mapSize,i.directionalShadow[m]=fe,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=O.shadow.matrix,D++}i.directional[m]=L,m++}else if(O.isSpotLight){let L=e.get(O);L.position.setFromMatrixPosition(O.matrixWorld),L.color.copy(Y).multiplyScalar(le),L.distance=F,L.coneCos=Math.cos(O.angle),L.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),L.decay=O.decay,i.spot[M]=L;let J=O.shadow;if(O.map&&(i.spotLightMap[A]=O.map,A++,J.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[M]=J.matrix,O.castShadow){let fe=t.get(O);fe.shadowIntensity=J.intensity,fe.shadowBias=J.bias,fe.shadowNormalBias=J.normalBias,fe.shadowRadius=J.radius,fe.shadowMapSize=J.mapSize,i.spotShadow[M]=fe,i.spotShadowMap[M]=H,x++}M++}else if(O.isRectAreaLight){let L=e.get(O);L.color.copy(Y).multiplyScalar(le),L.halfWidth.set(O.width*.5,0,0),L.halfHeight.set(0,O.height*.5,0),i.rectArea[R]=L,R++}else if(O.isPointLight){let L=e.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),L.distance=O.distance,L.decay=O.decay,O.castShadow){let J=O.shadow,fe=t.get(O);fe.shadowIntensity=J.intensity,fe.shadowBias=J.bias,fe.shadowNormalBias=J.normalBias,fe.shadowRadius=J.radius,fe.shadowMapSize=J.mapSize,fe.shadowCameraNear=J.camera.near,fe.shadowCameraFar=J.camera.far,i.pointShadow[v]=fe,i.pointShadowMap[v]=H,i.pointShadowMatrix[v]=O.shadow.matrix,C++}i.point[v]=L,v++}else if(O.isHemisphereLight){let L=e.get(O);L.skyColor.copy(O.color).multiplyScalar(le),L.groundColor.copy(O.groundColor).multiplyScalar(le),i.hemi[E]=L,E++}}R>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=p;let U=i.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==v||U.spotLength!==M||U.rectAreaLength!==R||U.hemiLength!==E||U.numSunShadows!==g||U.numDirectionalShadows!==D||U.numPointShadows!==C||U.numSpotShadows!==x||U.numSpotMaps!==A)&&(i.sun.length=d,i.directional.length=m,i.spot.length=M,i.rectArea.length=R,i.point.length=v,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-I,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=I,U.sunLength=d,U.directionalLength=m,U.pointLength=v,U.spotLength=M,U.rectAreaLength=R,U.hemiLength=E,U.numSunShadows=g,U.numDirectionalShadows=D,U.numPointShadows=C,U.numSpotShadows=x,U.numSpotMaps=A,i.version=j2++)}function o(u,c){let f=0,p=0,d=0,g=0,y=0,m=0,v=c.matrixWorldInverse;for(let M=0,R=u.length;M<R;M++){let E=u[M];if(E.isSunLight){let D=i.sun[f];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(v),f++}else if(E.isDirectionalLight){let D=i.directional[p];D.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(v),p++}else if(E.isSpotLight){let D=i.spot[g];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(v),D.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(v),g++}else if(E.isRectAreaLight){let D=i.rectArea[y];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(v),s.identity(),n.copy(E.matrixWorld),n.premultiply(v),s.extractRotation(n),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),D.halfWidth.applyMatrix4(s),D.halfHeight.applyMatrix4(s),y++}else if(E.isPointLight){let D=i.point[d];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(v),d++}else if(E.isHemisphereLight){let D=i.hemi[m];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(v),m++}}}return{setup:l,setupView:o,state:i}}function S0(r){let e=new K2(r),t=[],i=[],a=[];function n(f){c.camera=f,t.length=0,i.length=0,a.length=0}function s(f){f.isLightProbeGrid?a.push(f):t.push(f)}function l(f){i.push(f)}function o(){e.setup(t),a.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function u(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:l}}function Z2(r){let e=new WeakMap;function t(a,n=0){let s=e.get(a),l;return s===void 0?(l=new S0(r),e.set(a,[l])):n>=s.length?(l=new S0(r),s.push(l)):l=s[n],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
}`,Q2=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ey=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],b0=new ai,pl=new B,Ic=new B;function ty(r,e,t){let i=new el,a=new Le,n=new Le,s=new Kt,l=new Bv,o=new kv,u={},c=t.maxTextureSize,f={[Xo]:Tr,[Tr]:Xo,[Hi]:Hi},p=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:$2,fragmentShader:J2}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new di;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ke(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let v=this.type;this.render=function(C,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Pm&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zl);let I=r.getRenderTarget(),U=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),V=r.state;V.setBlending(Xn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=v!==this.type;O&&x.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(le=>le.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,le=C.length;Y<le;Y++){let F=C[Y],H=F.shadow;if(H===void 0){It("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);let L=H.getFrameExtents();a.multiply(L),n.copy(H.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/L.x),a.x=n.x*L.x,H.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/L.y),a.y=n.y*L.y,H.mapSize.y=n.y));let J=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Wo){if(F.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Yi(a.x,a.y,{format:Bs,type:ir,minFilter:ji,magFilter:ji,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new io(a.x,a.y,Ua),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=zs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zr,H.map.depthTexture.magFilter=zr}else F.isPointLight?(H.map=new Dc(a.x),H.map.depthTexture=new fp(a.x,jn)):(H.map=new Yi(a.x,a.y),H.map.depthTexture=new io(a.x,a.y,jn)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=zs,this.type===zl?(H.map.depthTexture.compareFunction=J?Td:wd,H.map.depthTexture.minFilter=ji,H.map.depthTexture.magFilter=ji):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zr,H.map.depthTexture.magFilter=zr);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==a.x||H.map.height!==a.y)&&H.map.setSize(a.x,a.y);let fe=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();F.isPointLight!==!0&&H.updateMatrices(F,A);let Te=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:A.layers;for(let pe=0;pe<fe;pe++){let Me=H.getCamera(pe);if(F.isPointLight){let{camera:X,matrix:ue}=H,ge=F.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),pl.setFromMatrixPosition(F.matrixWorld),X.position.copy(pl),Ic.copy(X.position),Ic.add(Q2[pe]),X.up.copy(ey[pe]),X.lookAt(Ic),X.updateMatrixWorld(),ue.makeTranslation(-pl.x,-pl.y,-pl.z),b0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(b0,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,pe),r.clear();else{pe===0&&(r.setRenderTarget(H.map),r.clear());let X=H.getViewport(pe);s.set(n.x*X.x,n.y*X.y,n.x*X.z,n.y*X.w),V.viewport(s)}i=H.getFrustum(pe),E(x,A,Me,F,Te,this.type)}H.isPointLightShadow!==!0&&this.type===Wo&&M(H,A),H.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(I,U,G)};function M(C,x){let A=e.update(y);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new Yi(a.x,a.y,{format:Bs,type:ir}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),p.uniforms.shadow_pass.value=C.map.depthTexture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(x,null,A,p,y,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(x,null,A,d,y,null)}function R(C,x,A,I){let U=null,G=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)U=G;else if(U=A.isPointLight===!0?o:l,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=U.uuid,O=x.uuid,Y=u[V];Y===void 0&&(Y={},u[V]=Y);let le=Y[O];le===void 0&&(le=U.clone(),Y[O]=le,x.addEventListener("dispose",D)),U=le}if(U.visible=x.visible,U.wireframe=x.wireframe,I===Wo?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:f[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let V=r.properties.get(U);V.light=A}return U}function E(C,x,A,I,U,G){if(C.visible===!1)return;if(C.layers.test(U)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&G===Wo)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let O=e.update(C),Y=C.material;if(Array.isArray(Y)){let le=O.groups;for(let F=0,H=le.length;F<H;F++){let L=le[F],J=Y[L.materialIndex];if(J&&J.visible){let fe=R(C,J,I,G);C.onBeforeShadow(r,C,x,A,O,fe,L),r.renderBufferDirect(A,null,O,fe,C,L),C.onAfterShadow(r,C,x,A,O,fe,L)}}}else if(Y.visible){let le=R(C,Y,I,G);C.onBeforeShadow(r,C,x,A,O,le,null),r.renderBufferDirect(A,null,O,le,C,null),C.onAfterShadow(r,C,x,A,O,le,null)}}let V=C.children;for(let O=0,Y=V.length;O<Y;O++)E(V[O],x,A,I,U,G)}function D(C){C.target.removeEventListener("dispose",D);for(let x in u){let A=u[x],I=C.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function iy(r,e){function t(){let z=!1,He=new Kt,Ge=null,et=new Kt(0,0,0,0);return{setMask:function(ht){Ge!==ht&&!z&&(r.colorMask(ht,ht,ht,ht),Ge=ht)},setLocked:function(ht){z=ht},setClear:function(ht,Ze,Fe,gt,Lt){Lt===!0&&(ht*=gt,Ze*=gt,Fe*=gt),He.set(ht,Ze,Fe,gt),et.equals(He)===!1&&(r.clearColor(ht,Ze,Fe,gt),et.copy(He))},reset:function(){z=!1,Ge=null,et.set(-1,0,0,0)}}}function i(){let z=!1,He=!1,Ge=null,et=null,ht=null;return{setReversed:function(Ze){if(He!==Ze){let Fe=e.get("EXT_clip_control");Ze?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),He=Ze;let gt=ht;ht=null,this.setClear(gt)}},getReversed:function(){return He},setTest:function(Ze){Ze?Se(r.DEPTH_TEST):Ae(r.DEPTH_TEST)},setMask:function(Ze){Ge!==Ze&&!z&&(r.depthMask(Ze),Ge=Ze)},setFunc:function(Ze){if(He&&(Ze=Tg[Ze]),et!==Ze){switch(Ze){case Ym:r.depthFunc(r.NEVER);break;case Km:r.depthFunc(r.ALWAYS);break;case Zm:r.depthFunc(r.LESS);break;case Ff:r.depthFunc(r.LEQUAL);break;case $m:r.depthFunc(r.EQUAL);break;case Jm:r.depthFunc(r.GEQUAL);break;case Qm:r.depthFunc(r.GREATER);break;case eg:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=Ze}},setLocked:function(Ze){z=Ze},setClear:function(Ze){ht!==Ze&&(ht=Ze,He&&(Ze=1-Ze),r.clearDepth(Ze))},reset:function(){z=!1,Ge=null,et=null,ht=null,He=!1}}}function a(){let z=!1,He=null,Ge=null,et=null,ht=null,Ze=null,Fe=null,gt=null,Lt=null;return{setTest:function(xt){z||(xt?Se(r.STENCIL_TEST):Ae(r.STENCIL_TEST))},setMask:function(xt){He!==xt&&!z&&(r.stencilMask(xt),He=xt)},setFunc:function(xt,st,Jt){(Ge!==xt||et!==st||ht!==Jt)&&(r.stencilFunc(xt,st,Jt),Ge=xt,et=st,ht=Jt)},setOp:function(xt,st,Jt){(Ze!==xt||Fe!==st||gt!==Jt)&&(r.stencilOp(xt,st,Jt),Ze=xt,Fe=st,gt=Jt)},setLocked:function(xt){z=xt},setClear:function(xt){Lt!==xt&&(r.clearStencil(xt),Lt=xt)},reset:function(){z=!1,He=null,Ge=null,et=null,ht=null,Ze=null,Fe=null,gt=null,Lt=null}}}let n=new t,s=new i,l=new a,o={},u=new WeakMap,c={},f={},p={},d=new WeakMap,g=[],y=null,m=!1,v=null,M=null,R=null,E=null,D=null,C=null,x=null,A=new ft(0,0,0),I=0,U=!1,G=null,V=null,O=null,Y=null,le=null,F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,L=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=L>=1):J.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=L>=2);let fe=null,Te={},pe=r.getParameter(r.SCISSOR_BOX),Me=r.getParameter(r.VIEWPORT),X=new Kt().fromArray(pe),ue=new Kt().fromArray(Me);function ge(z,He,Ge,et){let ht=new Uint8Array(4),Ze=r.createTexture();r.bindTexture(z,Ze),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Fe=0;Fe<Ge;Fe++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(He,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,ht):r.texImage2D(He+Fe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ht);return Ze}let De={};De[r.TEXTURE_2D]=ge(r.TEXTURE_2D,r.TEXTURE_2D,1),De[r.TEXTURE_CUBE_MAP]=ge(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[r.TEXTURE_2D_ARRAY]=ge(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),De[r.TEXTURE_3D]=ge(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),l.setClear(0),Se(r.DEPTH_TEST),s.setFunc(Ff),me(!1),be(Lf),Se(r.CULL_FACE),se(Xn);function Se(z){c[z]!==!0&&(r.enable(z),c[z]=!0)}function Ae(z){c[z]!==!1&&(r.disable(z),c[z]=!1)}function K(z,He){return z===r.FRAMEBUFFER?p[r.DRAW_FRAMEBUFFER]===He&&p[r.READ_FRAMEBUFFER]===He?!1:(r.bindFramebuffer(r.FRAMEBUFFER,He),p[r.DRAW_FRAMEBUFFER]=He,p[r.READ_FRAMEBUFFER]=He,!0):p[z]===He?!1:(r.bindFramebuffer(z,He),p[z]=He,!0)}function ae(z){return z===r.FRAMEBUFFER&&(z=r.DRAW_FRAMEBUFFER),p[z]||null}function ye(z,He){let Ge=g,et=!1;if(z){Ge=d.get(He),Ge===void 0&&(Ge=[],d.set(He,Ge));let ht=z.textures;if(Ge.length!==ht.length||Ge[0]!==r.COLOR_ATTACHMENT0){for(let Ze=0,Fe=ht.length;Ze<Fe;Ze++)Ge[Ze]=r.COLOR_ATTACHMENT0+Ze;Ge.length=ht.length,et=!0}}else Ge[0]!==r.BACK&&(Ge[0]=r.BACK,et=!0);et&&r.drawBuffers(Ge)}function ne(z){return y!==z?(r.useProgram(z),y=z,!0):!1}let j={[qo]:r.FUNC_ADD,[Lm]:r.FUNC_SUBTRACT,[Dm]:r.FUNC_REVERSE_SUBTRACT};j[Nm]=r.MIN,j[Um]=r.MAX;let T={[Im]:r.ZERO,[If]:r.ONE,[Om]:r.SRC_COLOR,[Fm]:r.SRC_ALPHA,[Hm]:r.SRC_ALPHA_SATURATE,[Vm]:r.DST_COLOR,[Bm]:r.DST_ALPHA,[Of]:r.ONE_MINUS_SRC_COLOR,[zm]:r.ONE_MINUS_SRC_ALPHA,[Gm]:r.ONE_MINUS_DST_COLOR,[km]:r.ONE_MINUS_DST_ALPHA,[Wm]:r.CONSTANT_COLOR,[Xm]:r.ONE_MINUS_CONSTANT_COLOR,[qm]:r.CONSTANT_ALPHA,[jm]:r.ONE_MINUS_CONSTANT_ALPHA};function se(z,He,Ge,et,ht,Ze,Fe,gt,Lt,xt){if(z===Xn){m===!0&&(Ae(r.BLEND),m=!1);return}if(m===!1&&(Se(r.BLEND),m=!0),z!==Uf){if(z!==v||xt!==U){if((M!==qo||D!==qo)&&(r.blendEquation(r.FUNC_ADD),M=qo,D=qo),xt)switch(z){case Bl:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Yt:r.blendFunc(r.ONE,r.ONE);break;case Df:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Nf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ot("WebGLState: Invalid blending: ",z);break}else switch(z){case Bl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Yt:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Df:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nf:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",z);break}R=null,E=null,C=null,x=null,A.set(0,0,0),I=0,v=z,U=xt}return}ht=ht||He,Ze=Ze||Ge,Fe=Fe||et,(He!==M||ht!==D)&&(r.blendEquationSeparate(j[He],j[ht]),M=He,D=ht),(Ge!==R||et!==E||Ze!==C||Fe!==x)&&(r.blendFuncSeparate(T[Ge],T[et],T[Ze],T[Fe]),R=Ge,E=et,C=Ze,x=Fe),(gt.equals(A)===!1||Lt!==I)&&(r.blendColor(gt.r,gt.g,gt.b,Lt),A.copy(gt),I=Lt),v=z,U=!1}function ve(z,He){z.side===Hi?Ae(r.CULL_FACE):Se(r.CULL_FACE);let Ge=z.side===Tr;He&&(Ge=!Ge),me(Ge),z.blending===Bl&&z.transparent===!1?se(Xn):se(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),n.setMask(z.colorWrite);let et=z.stencilWrite;l.setTest(et),et&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ue(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Se(r.SAMPLE_ALPHA_TO_COVERAGE):Ae(r.SAMPLE_ALPHA_TO_COVERAGE)}function me(z){G!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),G=z)}function be(z){z!==Cm?(Se(r.CULL_FACE),z!==V&&(z===Lf?r.cullFace(r.BACK):z===Rm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ae(r.CULL_FACE),V=z}function We(z){z!==O&&(H&&r.lineWidth(z),O=z)}function Ue(z,He,Ge){z?(Se(r.POLYGON_OFFSET_FILL),(Y!==He||le!==Ge)&&(Y=He,le=Ge,s.getReversed()&&(He=-He,Ge=-Ge),r.polygonOffset(He,Ge))):Ae(r.POLYGON_OFFSET_FILL)}function at(z){z?Se(r.SCISSOR_TEST):Ae(r.SCISSOR_TEST)}function bt(z){z===void 0&&(z=r.TEXTURE0+F-1),fe!==z&&(r.activeTexture(z),fe=z)}function W(z,He,Ge){Ge===void 0&&(fe===null?Ge=r.TEXTURE0+F-1:Ge=fe);let et=Te[Ge];et===void 0&&(et={type:void 0,texture:void 0},Te[Ge]=et),(et.type!==z||et.texture!==He)&&(fe!==Ge&&(r.activeTexture(Ge),fe=Ge),r.bindTexture(z,He||De[z]),et.type=z,et.texture=He)}function xe(){let z=Te[fe];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Xe(){try{r.compressedTexImage2D(...arguments)}catch(z){Ot("WebGLState:",z)}}function Pe(){try{r.compressedTexImage3D(...arguments)}catch(z){Ot("WebGLState:",z)}}function Ee(){try{r.texSubImage2D(...arguments)}catch(z){Ot("WebGLState:",z)}}function Re(){try{r.texSubImage3D(...arguments)}catch(z){Ot("WebGLState:",z)}}function Ie(){try{r.compressedTexSubImage2D(...arguments)}catch(z){Ot("WebGLState:",z)}}function Oe(){try{r.compressedTexSubImage3D(...arguments)}catch(z){Ot("WebGLState:",z)}}function P(){try{r.texStorage2D(...arguments)}catch(z){Ot("WebGLState:",z)}}function S(){try{r.texStorage3D(...arguments)}catch(z){Ot("WebGLState:",z)}}function Z(){try{r.texImage2D(...arguments)}catch(z){Ot("WebGLState:",z)}}function _e(){try{r.texImage3D(...arguments)}catch(z){Ot("WebGLState:",z)}}function he(z){return f[z]!==void 0?f[z]:r.getParameter(z)}function nt(z,He){f[z]!==He&&(r.pixelStorei(z,He),f[z]=He)}function tt(z){X.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function ee(z){ue.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),ue.copy(z))}function Ne(z,He){let Ge=u.get(He);Ge===void 0&&(Ge=new WeakMap,u.set(He,Ge));let et=Ge.get(z);et===void 0&&(et=r.getUniformBlockIndex(He,z.name),r.uniformBlockBinding(He,et,et),Ge.set(z,et))}function ut(z,He,Ge){let et=u.get(He).get(z);o[et]!==Ge&&(r.bindBufferBase(r.UNIFORM_BUFFER,et,Ge),o[et]=Ge)}function pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),c={},f={},fe=null,Te={},p={},o={},d=new WeakMap,g=[],y=null,m=!1,v=null,M=null,R=null,E=null,D=null,C=null,x=null,A=new ft(0,0,0),I=0,U=!1,G=null,V=null,O=null,Y=null,le=null,X.set(0,0,r.canvas.width,r.canvas.height),ue.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),l.reset()}return{buffers:{color:n,depth:s,stencil:l},enable:Se,disable:Ae,bindFramebuffer:K,getBoundFramebuffer:ae,drawBuffers:ye,useProgram:ne,setBlending:se,setMaterial:ve,setFlipSided:me,setCullFace:be,setLineWidth:We,setPolygonOffset:Ue,setScissorTest:at,activeTexture:bt,bindTexture:W,unbindTexture:xe,compressedTexImage2D:Xe,compressedTexImage3D:Pe,texImage2D:Z,texImage3D:_e,pixelStorei:nt,getParameter:he,updateUBOMapping:Ne,uniformBlockBinding:ut,texStorage2D:P,texStorage3D:S,texSubImage2D:Ee,texSubImage3D:Re,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Oe,scissor:tt,viewport:ee,reset:pt}}function ry(r,e,t,i,a,n,s){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Le,c=new WeakMap,f=new Set,p,d=new WeakMap,g=new Set,y=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,S){return m?new OffscreenCanvas(P,S):Wl("canvas")}function M(P,S,Z){let _e=1,he=Oe(P);if((he.width>Z||he.height>Z)&&(_e=Z/Math.max(he.width,he.height)),_e<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let nt=Math.floor(_e*he.width),tt=Math.floor(_e*he.height);p===void 0&&(p=v(nt,tt));let ee=S?v(nt,tt):p;return ee.width=nt,ee.height=tt,ee.getContext("2d").drawImage(P,0,0,nt,tt),It("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+nt+"x"+tt+")."),ee}else return"data"in P&&It("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function R(P){return P.type===Ua&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function E(P){r.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function C(P,S,Z,_e,he,nt=!1){if(P!==null){if(r[P]!==void 0)return r[P];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt;_e&&(tt=e.get("EXT_texture_norm16"),!tt&&It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=S;if(S===r.RED&&(Z===r.FLOAT&&(ee=r.R32F),Z===r.HALF_FLOAT&&(ee=r.R16F),Z===r.UNSIGNED_BYTE&&(ee=r.R8),Z===r.UNSIGNED_SHORT&&tt&&(ee=tt.R16_EXT),Z===r.SHORT&&tt&&(ee=tt.R16_SNORM_EXT)),S===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ee=r.R8UI),Z===r.UNSIGNED_SHORT&&(ee=r.R16UI),Z===r.UNSIGNED_INT&&(ee=r.R32UI),Z===r.BYTE&&(ee=r.R8I),Z===r.SHORT&&(ee=r.R16I),Z===r.INT&&(ee=r.R32I)),S===r.RG&&(Z===r.FLOAT&&(ee=r.RG32F),Z===r.HALF_FLOAT&&(ee=r.RG16F),Z===r.UNSIGNED_BYTE&&(ee=r.RG8),Z===r.UNSIGNED_SHORT&&tt&&(ee=tt.RG16_EXT),Z===r.SHORT&&tt&&(ee=tt.RG16_SNORM_EXT)),S===r.RG_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ee=r.RG8UI),Z===r.UNSIGNED_SHORT&&(ee=r.RG16UI),Z===r.UNSIGNED_INT&&(ee=r.RG32UI),Z===r.BYTE&&(ee=r.RG8I),Z===r.SHORT&&(ee=r.RG16I),Z===r.INT&&(ee=r.RG32I)),S===r.RGB_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ee=r.RGB8UI),Z===r.UNSIGNED_SHORT&&(ee=r.RGB16UI),Z===r.UNSIGNED_INT&&(ee=r.RGB32UI),Z===r.BYTE&&(ee=r.RGB8I),Z===r.SHORT&&(ee=r.RGB16I),Z===r.INT&&(ee=r.RGB32I)),S===r.RGBA_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ee=r.RGBA8UI),Z===r.UNSIGNED_SHORT&&(ee=r.RGBA16UI),Z===r.UNSIGNED_INT&&(ee=r.RGBA32UI),Z===r.BYTE&&(ee=r.RGBA8I),Z===r.SHORT&&(ee=r.RGBA16I),Z===r.INT&&(ee=r.RGBA32I)),S===r.RGB&&(Z===r.UNSIGNED_SHORT&&tt&&(ee=tt.RGB16_EXT),Z===r.SHORT&&tt&&(ee=tt.RGB16_SNORM_EXT),Z===r.UNSIGNED_INT_5_9_9_9_REV&&(ee=r.RGB9_E5),Z===r.UNSIGNED_INT_10F_11F_11F_REV&&(ee=r.R11F_G11F_B10F)),S===r.RGBA){let Ne=nt?bd:ri.getTransfer(he);Z===r.FLOAT&&(ee=r.RGBA32F),Z===r.HALF_FLOAT&&(ee=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(ee=Ne===wi?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT&&tt&&(ee=tt.RGBA16_EXT),Z===r.SHORT&&tt&&(ee=tt.RGBA16_SNORM_EXT),Z===r.UNSIGNED_SHORT_4_4_4_4&&(ee=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(ee=r.RGB5_A1)}return(ee===r.R16F||ee===r.R32F||ee===r.RG16F||ee===r.RG32F||ee===r.RGBA16F||ee===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(P,S){let Z;return P?S===null||S===jn||S===Fs?Z=r.DEPTH24_STENCIL8:S===Ua?Z=r.DEPTH32F_STENCIL8:S===Hl&&(Z=r.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===Fs?Z=r.DEPTH_COMPONENT24:S===Ua?Z=r.DEPTH_COMPONENT32F:S===Hl&&(Z=r.DEPTH_COMPONENT16),Z}function A(P,S){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==zr&&P.minFilter!==ji?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function I(P){let S=new WeakRef(P);i.get(P).__ref=S,g.add(S),y.register(P,S,S)}function U(P){let S=i.get(P).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function G(P){O(P.target)}function V(P){Y(P.target)}function O(P){P.removeEventListener("dispose",G),U(P),F(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&f.delete(P)}function Y(P){P.removeEventListener("dispose",V),U(P),L(P)}function le(){for(let P of g){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?Y(S):O(S))}g.clear(),f.clear()}function F(P){let S=i.get(P);if(S.__webglInit===void 0)return;let Z=P.source,_e=d.get(Z);if(_e){let he=_e[S.__cacheKey];he.usedTimes--,he.usedTimes===0&&H(P),Object.keys(_e).length===0&&d.delete(Z)}i.remove(P)}function H(P){let S=i.get(P);r.deleteTexture(S.__webglTexture);let Z=P.source,_e=d.get(Z);delete _e[S.__cacheKey],s.memory.textures--}function L(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&O(Z),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(S.__webglFramebuffer[he]))for(let nt=0;nt<S.__webglFramebuffer[he].length;nt++)r.deleteFramebuffer(S.__webglFramebuffer[he][nt]);else r.deleteFramebuffer(S.__webglFramebuffer[he]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[he])}else{if(Array.isArray(S.__webglFramebuffer))for(let he=0;he<S.__webglFramebuffer.length;he++)r.deleteFramebuffer(S.__webglFramebuffer[he]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let he=0;he<S.__webglColorRenderbuffer.length;he++)S.__webglColorRenderbuffer[he]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[he]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let _e=P.textures;for(let he=0,nt=_e.length;he<nt;he++){let tt=i.get(_e[he]);tt.__webglTexture&&(r.deleteTexture(tt.__webglTexture),s.memory.textures--),i.remove(_e[he])}i.remove(P)}let J=0;function fe(){J=0}function Te(){return J}function pe(P){J=P}function Me(){let P=J;return P>=a.maxTextures&&It("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+a.maxTextures),J+=1,P}function X(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function ue(P,S){let Z=i.get(P);if(P.isVideoTexture&&Re(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let _e=P.image;if(_e===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{se(Z,P,S);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+S)}function ge(P,S){let Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){se(Z,P,S);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+S)}function De(P,S){let Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){se(Z,P,S);return}t.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+S)}function Se(P,S){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){ve(Z,P,S);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+S)}let Ae={[ag]:r.REPEAT,[Th]:r.CLAMP_TO_EDGE,[ng]:r.MIRRORED_REPEAT},K={[zr]:r.NEAREST,[Eh]:r.NEAREST_MIPMAP_NEAREST,[zf]:r.NEAREST_MIPMAP_LINEAR,[ji]:r.LINEAR,[sg]:r.LINEAR_MIPMAP_NEAREST,[Os]:r.LINEAR_MIPMAP_LINEAR},ae={[mg]:r.NEVER,[Ed]:r.ALWAYS,[gg]:r.LESS,[wd]:r.LEQUAL,[vg]:r.EQUAL,[Td]:r.GEQUAL,[xg]:r.GREATER,[_g]:r.NOTEQUAL};function ye(P,S){let{magFilter:Z,minFilter:_e}=S;if(S.type===Ua&&S.format!==zs&&S.format!==ln&&e.has("OES_texture_float_linear")===!1&&((Z!==zr||_e!==zr&&_e!==Eh)&&Yr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=zr,_e=_e!==zr&&_e!==ji&&S.mipmaps.length>0?Eh:zr),r.texParameteri(P,r.TEXTURE_WRAP_S,Ae[S.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Ae[S.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Ae[S.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,K[Z]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,K[_e]),S.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===zr||S.minFilter!==zf&&S.minFilter!==Os||S.type===Ua&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ne(P,S){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",G),I(S));let _e=S.source,he=d.get(_e);he===void 0&&(he={},d.set(_e,he));let nt=X(S);if(nt!==P.__cacheKey){he[nt]===void 0&&(he[nt]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),he[nt].usedTimes++;let tt=he[P.__cacheKey];tt!==void 0&&(he[P.__cacheKey].usedTimes--,tt.usedTimes===0&&H(S)),P.__cacheKey=nt,P.__webglTexture=he[nt].texture}return Z}function j(P,S,Z){return Math.floor(Math.floor(P/Z)/S)}function T(P,S,Z,_e){let he=P.updateRanges;if(he.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,Z,_e,S.data);else{he.sort((ut,pt)=>ut.start-pt.start);let nt=0;for(let ut=1;ut<he.length;ut++){let pt=he[nt],z=he[ut],He=pt.start+pt.count,Ge=j(z.start,S.width,4),et=j(pt.start,S.width,4);z.start<=He+1&&Ge===et&&j(z.start+z.count-1,S.width,4)===Ge?pt.count=Math.max(pt.count,z.start+z.count-pt.start):(++nt,he[nt]=z)}he.length=nt+1;let tt=t.getParameter(r.UNPACK_ROW_LENGTH),ee=t.getParameter(r.UNPACK_SKIP_PIXELS),Ne=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let ut=0,pt=he.length;ut<pt;ut++){let z=he[ut],He=Math.floor(z.start/4),Ge=Math.ceil(z.count/4),et=He%S.width,ht=Math.floor(He/S.width),Ze=Ge,Fe=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,et),t.pixelStorei(r.UNPACK_SKIP_ROWS,ht),t.texSubImage2D(r.TEXTURE_2D,0,et,ht,Ze,1,Z,_e,S.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,tt),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ne)}}function se(P,S,Z){let _e=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_e=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_e=r.TEXTURE_3D);let he=ne(P,S),nt=S.source;t.bindTexture(_e,P.__webglTexture,r.TEXTURE0+Z);let tt=i.get(nt);if(nt.version!==tt.__version||he===!0){if(t.activeTexture(r.TEXTURE0+Z),!(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)){let Fe=ri.getPrimaries(ri.workingColorSpace),gt=S.colorSpace===ks?null:ri.getPrimaries(S.colorSpace),Lt=S.colorSpace===ks||Fe===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}t.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=M(S.image,!1,a.maxTextureSize);ee=Ie(S,ee);let Ne=n.convert(S.format,S.colorSpace),ut=n.convert(S.type),pt=C(S.internalFormat,Ne,ut,S.normalized,S.colorSpace,S.isVideoTexture);ye(_e,S);let z,He=S.mipmaps,Ge=S.isVideoTexture!==!0,et=tt.__version===void 0||he===!0,ht=nt.dataReady,Ze=A(S,ee);if(S.isDepthTexture)pt=x(S.format===ln,S.type),et&&(Ge?t.texStorage2D(r.TEXTURE_2D,1,pt,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,pt,ee.width,ee.height,0,Ne,ut,null));else if(S.isDataTexture)if(He.length>0){Ge&&et&&t.texStorage2D(r.TEXTURE_2D,Ze,pt,He[0].width,He[0].height);for(let Fe=0,gt=He.length;Fe<gt;Fe++)z=He[Fe],Ge?ht&&t.texSubImage2D(r.TEXTURE_2D,Fe,0,0,z.width,z.height,Ne,ut,z.data):t.texImage2D(r.TEXTURE_2D,Fe,pt,z.width,z.height,0,Ne,ut,z.data);S.generateMipmaps=!1}else Ge?(et&&t.texStorage2D(r.TEXTURE_2D,Ze,pt,ee.width,ee.height),ht&&T(S,ee,Ne,ut)):t.texImage2D(r.TEXTURE_2D,0,pt,ee.width,ee.height,0,Ne,ut,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ge&&et&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ze,pt,He[0].width,He[0].height,ee.depth);for(let Fe=0,gt=He.length;Fe<gt;Fe++)if(z=He[Fe],S.format!==on)if(Ne!==null)if(Ge){if(ht)if(S.layerUpdates.size>0){let Lt=Xp(z.width,z.height,S.format,S.type);for(let xt of S.layerUpdates){let st=z.data.subarray(xt*Lt/z.data.BYTES_PER_ELEMENT,(xt+1)*Lt/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Fe,0,0,xt,z.width,z.height,1,Ne,st)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Fe,0,0,0,z.width,z.height,ee.depth,Ne,z.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Fe,pt,z.width,z.height,ee.depth,0,z.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?ht&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Fe,0,0,0,z.width,z.height,ee.depth,Ne,ut,z.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Fe,pt,z.width,z.height,ee.depth,0,Ne,ut,z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ge&&et&&t.texStorage2D(r.TEXTURE_2D,Ze,pt,He[0].width,He[0].height);for(let Fe=0,gt=He.length;Fe<gt;Fe++)z=He[Fe],S.format!==on?Ne!==null?Ge?ht&&t.compressedTexSubImage2D(r.TEXTURE_2D,Fe,0,0,z.width,z.height,Ne,z.data):t.compressedTexImage2D(r.TEXTURE_2D,Fe,pt,z.width,z.height,0,z.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?ht&&t.texSubImage2D(r.TEXTURE_2D,Fe,0,0,z.width,z.height,Ne,ut,z.data):t.texImage2D(r.TEXTURE_2D,Fe,pt,z.width,z.height,0,Ne,ut,z.data)}else if(S.isDataArrayTexture)if(Ge){if(et&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ze,pt,ee.width,ee.height,ee.depth),ht)if(S.layerUpdates.size>0){let Fe=Xp(ee.width,ee.height,S.format,S.type);for(let gt of S.layerUpdates){let Lt=ee.data.subarray(gt*Fe/ee.data.BYTES_PER_ELEMENT,(gt+1)*Fe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,gt,ee.width,ee.height,1,Ne,ut,Lt)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Ne,ut,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,pt,ee.width,ee.height,ee.depth,0,Ne,ut,ee.data);else if(S.isData3DTexture)Ge?(et&&t.texStorage3D(r.TEXTURE_3D,Ze,pt,ee.width,ee.height,ee.depth),ht&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Ne,ut,ee.data)):t.texImage3D(r.TEXTURE_3D,0,pt,ee.width,ee.height,ee.depth,0,Ne,ut,ee.data);else if(S.isFramebufferTexture){if(et)if(Ge)t.texStorage2D(r.TEXTURE_2D,Ze,pt,ee.width,ee.height);else{let Fe=ee.width,gt=ee.height;for(let Lt=0;Lt<Ze;Lt++)t.texImage2D(r.TEXTURE_2D,Lt,pt,Fe,gt,0,Ne,ut,null),Fe>>=1,gt>>=1}}else if(S.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let Fe=r.canvas;if(Fe.getAttribute("content")!=="drawable"&&Fe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==Fe){Fe.appendChild(ee),f.add(S),Fe.onpaint=st=>{let Jt=st.changedElements;for(let pi of f)Jt.includes(pi.image)&&(pi.needsUpdate=!0)},Fe.requestPaint();return}let gt;try{gt=Fe.getElementImageDefaultSize(ee)}catch(st){if(st.name!=="InvalidStateError")throw st;Fe.requestPaint();return}let Lt=Math.ceil(gt.width),xt=Math.ceil(gt.height);if(Lt===0||xt===0)return;(et||P.__width!==Lt||P.__height!==xt)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Lt,xt,0,r.RGBA,r.UNSIGNED_BYTE,null),P.__width=Lt,P.__height=xt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ee,{width:Lt,height:xt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ge&&et){let Fe=Oe(He[0]);t.texStorage2D(r.TEXTURE_2D,Ze,pt,Fe.width,Fe.height)}for(let Fe=0,gt=He.length;Fe<gt;Fe++)z=He[Fe],Ge?ht&&t.texSubImage2D(r.TEXTURE_2D,Fe,0,0,Ne,ut,z):t.texImage2D(r.TEXTURE_2D,Fe,pt,Ne,ut,z);S.generateMipmaps=!1}else if(Ge){if(et){let Fe=Oe(ee);t.texStorage2D(r.TEXTURE_2D,Ze,pt,Fe.width,Fe.height)}ht&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ne,ut,ee)}else t.texImage2D(r.TEXTURE_2D,0,pt,Ne,ut,ee);R(S)&&S.mipmapsAutoUpdate===!0&&E(_e),tt.__version=nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ve(P,S,Z){if(S.image.length!==6)return;let _e=ne(P,S),he=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+Z);let nt=i.get(he);if(he.version!==nt.__version||_e===!0){t.activeTexture(r.TEXTURE0+Z);let tt=ri.getPrimaries(ri.workingColorSpace),ee=S.colorSpace===ks?null:ri.getPrimaries(S.colorSpace),Ne=S.colorSpace===ks||tt===ee?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ut=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,z=[];for(let st=0;st<6;st++)!ut&&!pt?z[st]=M(S.image[st],!0,a.maxCubemapSize):z[st]=pt?S.image[st].image:S.image[st],z[st]=Ie(S,z[st]);let He=z[0],Ge=n.convert(S.format,S.colorSpace),et=n.convert(S.type),ht=C(S.internalFormat,Ge,et,S.normalized,S.colorSpace),Ze=S.isVideoTexture!==!0,Fe=nt.__version===void 0||_e===!0,gt=he.dataReady,Lt=A(S,He);ye(r.TEXTURE_CUBE_MAP,S);let xt;if(S.isDepthTexture){if(ht=x(S.format===ln,S.type),Fe)if(Ze)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ht,He.width,He.height);else for(let st=0;st<6;st++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ht,He.width,He.height,0,Ge,et,null)}else if(ut){Ze&&Fe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,ht,He.width,He.height);for(let st=0;st<6;st++){xt=z[st].mipmaps;for(let Jt=0;Jt<xt.length;Jt++){let pi=xt[Jt];S.format!==on?Ge!==null?Ze?gt&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt,0,0,pi.width,pi.height,Ge,pi.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt,ht,pi.width,pi.height,0,pi.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?gt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt,0,0,pi.width,pi.height,Ge,et,pi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt,ht,pi.width,pi.height,0,Ge,et,pi.data)}}}else{if(xt=S.mipmaps,Ze&&Fe){xt.length>0&&Lt++;let st=Oe(z[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,ht,st.width,st.height)}for(let st=0;st<6;st++)if(pt){Ze?gt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,z[st].width,z[st].height,Ge,et,z[st].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ht,z[st].width,z[st].height,0,Ge,et,z[st].data);for(let Jt=0;Jt<xt.length;Jt++){let pi=xt[Jt].image[st].image;Ze?gt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt+1,0,0,pi.width,pi.height,Ge,et,pi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt+1,ht,pi.width,pi.height,0,Ge,et,pi.data)}}else{Ze?gt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ge,et,z[st]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ht,Ge,et,z[st]);for(let Jt=0;Jt<xt.length;Jt++){let pi=xt[Jt];Ze?gt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt+1,0,0,Ge,et,pi.image[st]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt+1,ht,Ge,et,pi.image[st])}}}R(S)&&S.mipmapsAutoUpdate===!0&&E(r.TEXTURE_CUBE_MAP),nt.__version=he.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function me(P,S,Z,_e,he,nt){let tt=n.convert(Z.format,Z.colorSpace),ee=n.convert(Z.type),Ne=C(Z.internalFormat,tt,ee,Z.normalized,Z.colorSpace),ut=i.get(S),pt=i.get(Z);if(pt.__renderTarget=S,!ut.__hasExternalTextures){let z=Math.max(1,S.width>>nt),He=Math.max(1,S.height>>nt);he===r.TEXTURE_3D||he===r.TEXTURE_2D_ARRAY?t.texImage3D(he,nt,Ne,z,He,S.depth,0,tt,ee,null):t.texImage2D(he,nt,Ne,z,He,0,tt,ee,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),Ee(S)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,he,pt.__webglTexture,0,Pe(S)):(he===r.TEXTURE_2D||he>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,_e,he,pt.__webglTexture,nt),t.bindFramebuffer(r.FRAMEBUFFER,null)}function be(P,S,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,P),S.depthBuffer){let _e=S.depthTexture,he=_e&&_e.isDepthTexture?_e.type:null,nt=x(S.stencilBuffer,he),tt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ee(S)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(S),nt,S.width,S.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(S),nt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,nt,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,P)}else{let _e=S.textures;for(let he=0;he<_e.length;he++){let nt=_e[he],tt=n.convert(nt.format,nt.colorSpace),ee=n.convert(nt.type),Ne=C(nt.internalFormat,tt,ee,nt.normalized,nt.colorSpace);Ee(S)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(S),Ne,S.width,S.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(S),Ne,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Ne,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function We(P,S,Z){let _e=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(S.depthTexture);he.__renderTarget=S;let nt=_e?S.depthTexture.image[0]:S.depthTexture.image;(!he.__webglTexture||nt.width!==S.width||nt.height!==S.height)&&(nt.width=S.width,nt.height=S.height,S.depthTexture.needsUpdate=!0),_e?Se(S.depthTexture,0):ue(S.depthTexture,0);let tt=he.__webglTexture,ee=Pe(S),Ne=_e?r.TEXTURE_CUBE_MAP_POSITIVE_X+Z:r.TEXTURE_2D,ut=S.depthTexture.format===ln?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===zs)Ee(S)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,Ne,tt,0,ee):r.framebufferTexture2D(r.FRAMEBUFFER,ut,Ne,tt,0);else if(S.depthTexture.format===ln)Ee(S)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,Ne,tt,0,ee):r.framebufferTexture2D(r.FRAMEBUFFER,ut,Ne,tt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(P){let S=i.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let _e=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),_e){let he=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,_e.removeEventListener("dispose",he)};_e.addEventListener("dispose",he),S.__depthDisposeCallback=he}S.__boundDepthTexture=_e}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let _e=0;_e<6;_e++)We(S.__webglFramebuffer[_e],P,_e);else P.texture.mipmaps.length>0?We(S.__webglFramebuffer[0],P,0):We(S.__webglFramebuffer,P,0);else if(Z){S.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[_e]),S.__webglDepthbuffer[_e]===void 0)S.__webglDepthbuffer[_e]=r.createRenderbuffer(),be(S.__webglDepthbuffer[_e],P,!1);else{let he=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[_e];r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,nt)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),be(S.__webglDepthbuffer,P,!1);else{let _e=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,he)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function at(P,S,Z){let _e=i.get(P);S!==void 0&&me(_e.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&Ue(P)}function bt(P){let S=P.texture,Z=i.get(P),_e=i.get(S);P.addEventListener("dispose",V),I(P);let he=P.textures,nt=P.isWebGLCubeRenderTarget===!0,tt=he.length>1;if(tt||(_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture()),_e.__version=S.version,s.memory.textures++),nt){Z.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0){Z.__webglFramebuffer[ee]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)Z.__webglFramebuffer[ee][Ne]=r.createFramebuffer()}else Z.__webglFramebuffer[ee]=r.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ee=0;ee<S.mipmaps.length;ee++)Z.__webglFramebuffer[ee]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(tt)for(let ee=0,Ne=he.length;ee<Ne;ee++){let ut=i.get(he[ee]);ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture(),s.memory.textures++)}if(P.samples>0&&Ee(P)===!1){Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ee=0;ee<he.length;ee++){let Ne=he[ee];Z.__webglColorRenderbuffer[ee]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[ee]);let ut=n.convert(Ne.format,Ne.colorSpace),pt=n.convert(Ne.type),z=C(Ne.internalFormat,ut,pt,Ne.normalized,Ne.colorSpace,P.isXRRenderTarget===!0),He=Pe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,He,z,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,Z.__webglColorRenderbuffer[ee])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),be(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(nt){t.bindTexture(r.TEXTURE_CUBE_MAP,_e.__webglTexture),ye(r.TEXTURE_CUBE_MAP,S);for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)me(Z.__webglFramebuffer[ee][Ne],P,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ne);else me(Z.__webglFramebuffer[ee],P,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);R(S)?E(r.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(tt){for(let ee=0,Ne=he.length;ee<Ne;ee++){let ut=he[ee],pt=i.get(ut),z=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,pt.__webglTexture),ye(z,ut),me(Z.__webglFramebuffer,P,ut,r.COLOR_ATTACHMENT0+ee,z,0),R(ut)&&E(z)}t.unbindTexture()}else{let ee=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,_e.__webglTexture),ye(ee,S),S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)me(Z.__webglFramebuffer[Ne],P,S,r.COLOR_ATTACHMENT0,ee,Ne);else me(Z.__webglFramebuffer,P,S,r.COLOR_ATTACHMENT0,ee,0);R(S)?E(ee):S.mipmaps.length>0&&r.texParameteri(ee,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ue(P)}function W(P){let S=P.textures;for(let Z=0,_e=S.length;Z<_e;Z++){let he=S[Z];if(R(he)&&he.mipmapsAutoUpdate===!0){let nt=D(P),tt=i.get(he).__webglTexture;t.bindTexture(nt,tt),E(nt),t.unbindTexture()}}}let xe=[];function Xe(P){if(P.samples>0){if(Ee(P)===!1){let{textures:S,width:Z,height:_e}=P,he=r.COLOR_BUFFER_BIT,nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=i.get(P),ee=S.length>1;if(ee)for(let Ne=0;Ne<S.length;Ne++)t.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Ne=0;Ne<S.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=r.STENCIL_BUFFER_BIT)),ee){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,tt.__webglColorRenderbuffer[Ne]);let ut=i.get(S[Ne]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ut,0)}r.blitFramebuffer(0,0,Z,_e,0,0,Z,_e,he,r.NEAREST),o===!0&&(xe.length=0,xe.push(r.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&xe.push(nt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ee)for(let Ne=0;Ne<S.length;Ne++){t.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,tt.__webglColorRenderbuffer[Ne]);let ut=i.get(S[Ne]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,ut,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let S=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Pe(P){return Math.min(a.maxSamples,P.samples)}function Ee(P){let S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(P){let S=s.render.frame;c.get(P)!==S&&(c.set(P,S),P.update())}function Ie(P,S){let{colorSpace:Z,format:_e,type:he}=P;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==Sd&&Z!==ks&&(ri.getTransfer(Z)===wi?(_e!==on||he!==ca)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",Z)),S}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Me,this.resetTextureUnits=fe,this.getTextureUnits=Te,this.setTextureUnits=pe,this.setTexture2D=ue,this.setTexture2DArray=ge,this.setTexture3D=De,this.setTextureCube=Se,this.rebindTextures=at,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ee,this.dispose=le}function ay(r,e){function t(i,a=ks){let n,s=ri.getTransfer(a);if(i===ca)return r.UNSIGNED_BYTE;if(i===kf)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Vf)return r.UNSIGNED_SHORT_5_5_5_1;if(i===ug)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===hg)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===og)return r.BYTE;if(i===lg)return r.SHORT;if(i===Hl)return r.UNSIGNED_SHORT;if(i===Bf)return r.INT;if(i===jn)return r.UNSIGNED_INT;if(i===Ua)return r.FLOAT;if(i===ir)return r.HALF_FLOAT;if(i===cg)return r.ALPHA;if(i===fg)return r.RGB;if(i===on)return r.RGBA;if(i===zs)return r.DEPTH_COMPONENT;if(i===ln)return r.DEPTH_STENCIL;if(i===dg)return r.RED;if(i===Gf)return r.RED_INTEGER;if(i===Bs)return r.RG;if(i===Hf)return r.RG_INTEGER;if(i===Wf)return r.RGBA_INTEGER;if(i===Ah||i===Ch||i===Rh||i===Ph)if(s===wi)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Ah)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ch)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rh)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ph)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Ah)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ch)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rh)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ph)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xf||i===qf||i===jf||i===Yf)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Xf)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qf)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jf)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yf)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kf||i===Zf||i===$f||i===Jf||i===Qf||i===Lh||i===ed)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Kf||i===Zf)return s===wi?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===$f)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jf)return n.COMPRESSED_R11_EAC;if(i===Qf)return n.COMPRESSED_SIGNED_R11_EAC;if(i===Lh)return n.COMPRESSED_RG11_EAC;if(i===ed)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===td||i===id||i===rd||i===ad||i===nd||i===sd||i===od||i===ld||i===ud||i===hd||i===cd||i===fd||i===dd||i===pd)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===td)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===id)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rd)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ad)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nd)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sd)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===od)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ld)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ud)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hd)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cd)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fd)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dd)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pd)return s===wi?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===md||i===gd||i===vd)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===md)return s===wi?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gd)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vd)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xd||i===_d||i===Dh||i===Md)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===xd)return n.COMPRESSED_RED_RGTC1_EXT;if(i===_d)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dh)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Md)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`;class oy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new dp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xt({vertexShader:ny,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ly extends Yn{constructor(e,t){super();let i=this,a=null,n=1,s=null,l="local-floor",o=1,u=null,c=null,f=null,p=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new oy,v={},M=t.getContextAttributes(),R=null,E=null,D=[],C=[],x=new Le,A=null,I=null,U=new Vr;U.viewport=new Kt;let G=new Vr;G.viewport=new Kt;let V=[U,G],O=new a1,Y=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ue=D[X];return ue===void 0&&(ue=new jh,D[X]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(X){let ue=D[X];return ue===void 0&&(ue=new jh,D[X]=ue),ue.getGripSpace()},this.getHand=function(X){let ue=D[X];return ue===void 0&&(ue=new jh,D[X]=ue),ue.getHandSpace()};function F(X){let ue=C.indexOf(X.inputSource);if(ue===-1)return;let ge=D[ue];ge!==void 0&&(ge.update(X.inputSource,X.frame,u||s),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",L);for(let X=0;X<D.length;X++){let ue=C[X];ue!==null&&(C[X]=null,D[X].disconnect(ue))}Y=null,le=null,m.reset();for(let X in v)delete v[X];if(e.setRenderTarget(R),d=null,p=null,f=null,a=null,E=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){n=X,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(R=e.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",H),a.addEventListener("inputsourceschange",L),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),!(y&&"createProjectionLayer"in XRWebGLBinding.prototype)){let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:n};d=new XRWebGLLayer(a,t,ue),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Yi(d.framebufferWidth,d.framebufferHeight,{format:on,type:ca,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ue=null,ge=null,De=null;M.depth&&(De=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?ln:zs,ge=M.stencil?Fs:jn);let Se={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:n};f=this.getBinding(),p=f.createProjectionLayer(Se),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new Yi(p.textureWidth,p.textureHeight,{format:on,type:ca,depthTexture:new io(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),u=null,s=await a.requestReferenceSpace(l),Me.setContext(a),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(X){for(let ue=0;ue<X.removed.length;ue++){let ge=X.removed[ue],De=C.indexOf(ge);De>=0&&(C[De]=null,D[De].disconnect(ge))}for(let ue=0;ue<X.added.length;ue++){let ge=X.added[ue],De=C.indexOf(ge);if(De===-1){for(let Ae=0;Ae<D.length;Ae++)if(Ae>=C.length){C.push(ge),De=Ae;break}else if(C[Ae]===null){C[Ae]=ge,De=Ae;break}if(De===-1)break}let Se=D[De];Se&&Se.connect(ge)}}function J(X,ue){ue===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ue.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let{near:ue,far:ge}=X;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),O.near=G.near=U.near=ue,O.far=G.far=U.far=ge,(Y!==O.near||le!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,le=O.far),O.layers.mask=X.layers.mask|6,U.layers.mask=O.layers.mask&-5,G.layers.mask=O.layers.mask&-3;let De=X.parent,Se=O.cameras;J(O,De);for(let Ae=0;Ae<Se.length;Ae++)J(Se[Ae],De);O.projectionMatrix.copy(U.projectionMatrix),O.projectionMatrixInverse.copy(U.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),fe(X,O,De)};function fe(X,ue,ge){ge===null?X.matrix.copy(ue.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(ue.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ue.projectionMatrix),X.projectionMatrixInverse.copy(ue.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Uh*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&d===null))return o},this.setFoveation=function(X){o=X,p!==null&&(p.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return v[X]};let Te=null;function pe(X,ue){if(c=ue.getViewerPose(u||s),g=ue,c!==null){let ge=c.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let De=!1;ge.length!==O.cameras.length&&(O.cameras.length=0,De=!0);for(let Ae=0;Ae<ge.length;Ae++){let K=ge[Ae],ae=null;if(d!==null)ae=d.getViewport(K);else{let ne=f.getViewSubImage(p,K);ae=ne.viewport,Ae===0&&(e.setRenderTargetTextures(E,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(E))}let ye=V[Ae];ye===void 0&&(ye=new Vr,ye.layers.enable(Ae),ye.viewport=new Kt,V[Ae]=ye),ye.matrix.fromArray(K.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(K.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ae.x,ae.y,ae.width,ae.height),Ae===0&&(O.matrix.copy(ye.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),De===!0&&O.cameras.push(ye)}let Se=a.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Ae=f.getDepthInformation(ge[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,a.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Ae=0;Ae<ge.length;Ae++){let K=ge[Ae].camera;if(K){let ae=v[K];ae||(ae=new dp,v[K]=ae);let ye=f.getCameraImage(K);ae.sourceTexture=ye}}}}for(let ge=0;ge<D.length;ge++){let De=C[ge],Se=D[ge];De!==null&&Se!==void 0&&Se.update(De,ue,u||s)}Te&&Te(X,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}let Me=new qp;Me.setAnimationLoop(pe),this.setAnimationLoop=function(X){Te=X},this.dispose=function(){}}}var uy=new ai,w0=new Vt;w0.set(-1,0,0,0,1,0,0,0,1);function hy(r,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function i(m,v){v.color.getRGB(m.fogColor.value,Pp(r)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function a(m,v,M,R,E){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?n(m,v):v.isMeshLambertMaterial?(n(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(n(m,v),f(m,v)):v.isMeshPhongMaterial?(n(m,v),c(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(n(m,v),p(m,v),v.isMeshPhysicalMaterial&&d(m,v,E)):v.isMeshMatcapMaterial?(n(m,v),g(m,v)):v.isMeshDepthMaterial?n(m,v):v.isMeshDistanceMaterial?(n(m,v),y(m,v)):v.isMeshNormalMaterial?n(m,v):v.isLineBasicMaterial?(s(m,v),v.isLineDashedMaterial&&l(m,v)):v.isPointsMaterial?o(m,v,M,R):v.isSpriteMaterial?u(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===Tr&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===Tr&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let M=e.get(v),{envMap:R,envMapRotation:E}=M;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(w0),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function s(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function l(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function o(m,v,M,R){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*M,m.scale.value=R*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function u(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function f(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function p(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function d(m,v,M){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Tr&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,v){v.matcap&&(m.matcap.value=v.matcap)}function y(m,v){let M=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function cy(r,e,t,i){let a={},n={};function s(M,R){let E=R.program;i.uniformBlockBinding(M,E,a[M.id])}function l(M,R){let E=a[M.id];E===void 0&&(g(M),E=o(M),a[M.id]=E,M.addEventListener("dispose",m));let D=R.program;i.updateUBOMapping(M,D);let C=e.render.frame;n[M.id]!==C&&(u(M),n[M.id]=C)}function o(M){let R=r.createBuffer(),{__size:E,usage:D}=M;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,E,D),r.bindBuffer(r.UNIFORM_BUFFER,null),R}function u(M){let R=a[M.id],{uniforms:E,__cache:D}=M;r.bindBuffer(r.UNIFORM_BUFFER,R);for(let C=0,x=E.length;C<x;C++){let A=E[C];if(Array.isArray(A))for(let I=0,U=A.length;I<U;I++)c(A[I],C,I,D);else c(A,C,0,D)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function c(M,R,E,D){if(p(M,R,E,D)===!0){let{__offset:C,value:x}=M;if(Array.isArray(x)){let A=0;for(let I=0;I<x.length;I++){let U=x[I],G=y(U,!0);f(U,M.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,C,M.__data)}}function f(M,R,E){typeof M=="number"||typeof M=="boolean"?R[E]=M:M.isMatrix3?(R[E]=M.elements[0],R[E+1]=M.elements[1],R[E+2]=M.elements[2],R[E+3]=0,R[E+4]=M.elements[3],R[E+5]=M.elements[4],R[E+6]=M.elements[5],R[E+7]=0,R[E+8]=M.elements[6],R[E+9]=M.elements[7],R[E+10]=M.elements[8],R[E+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-E),E):M.toArray(R,E)}function p(M,R,E,D){let C=M.value,x=R+"_"+E;if(Array.isArray(C)){D[x]===void 0&&(D[x]=[]);let A=D[x],I=!1;for(let U=0;U<C.length;U++)d(C[U],A,U)===!0&&(I=!0);return I}return d(C,D,x)}function d(M,R,E){if(R[E]===void 0)return typeof M=="number"||typeof M=="boolean"?R[E]=M:ArrayBuffer.isView(M)?R[E]=M.slice():R[E]=M.clone(),!0;{let D=R[E];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return R[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(D.equals(M)===!1)return D.copy(M),!0}}return!1}function g(M){let R=M.uniforms,E=0,D=16;for(let x=0,A=R.length;x<A;x++){let I=Array.isArray(R[x])?R[x]:[R[x]];for(let U=0,G=I.length;U<G;U++){let V=I[U],O=Array.isArray(V.value)?V.value:[V.value],Y=Array.isArray(R[x])||Array.isArray(V.value),le=E;for(let H=0,L=O.length;H<L;H++){let J=O[H],fe=y(J,Y),Te=E%D,pe=Te%fe.boundary,Me=Te+pe;E+=pe,Me!==0&&D-Me<fe.storage&&(E+=D-Me),H===0&&(le=E),E+=fe.storage}let F=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new F((E-le)/Float32Array.BYTES_PER_ELEMENT),V.__offset=le}}let C=E%D;return C>0&&(E+=D-C),M.__size=E,M.__cache={},this}function y(M,R){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):It("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let R=M.target;R.removeEventListener("dispose",m),r.deleteBuffer(a[R.id]),delete a[R.id],delete n[R.id]}function v(){for(let M in a)r.deleteBuffer(a[M]);a={},n={}}return{bind:s,update:l,dispose:v}}var fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xa=null;function dy(){return xa===null&&(xa=new Qd(fy,16,16,Bs,ir),xa.name="DFG_LUT",xa.minFilter=ji,xa.magFilter=ji,xa.wrapS=Th,xa.wrapT=Th,xa.generateMipmaps=!1,xa.needsUpdate=!0),xa}class py{constructor(e={}){let{canvas:t=bg(),context:i=null,depth:a=!0,stencil:n=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=ca}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=s;let y=d,m=new Set([Wf,Hf,Gf]),v=new Set([ca,jn,Hl,Fs,kf,Vf]),M=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,C=null,x=[],A=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Na,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,G=!1,V=null,O=null,Y=null,le=null;this._outputColorSpace=Nh;let F=0,H=0,L=null,J=-1,fe=null,Te=new Kt,pe=new Kt,Me=null,X=new ft(0),ue=0,{width:ge,height:De}=t,Se=1,Ae=null,K=null,ae=new Kt(0,0,ge,De),ye=new Kt(0,0,ge,De),ne=!1,j=new el,T=new lc,se=!1,ve=!1,me=new ai,be=new B,We=new Kt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function bt(){return L===null?Se:1}let W=i;function xe(b,k){return t.getContext(b,k)}let Xe,Pe,Ee,Re,Ie,Oe,P,S,Z,_e,he,nt,tt,ee,Ne,ut,pt,z,He,Ge,et,ht,Ze;try{let b={alpha:!0,depth:a,stencil:n,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Am}`),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",st,!1),W===null&&(W=xe("webgl2",b),W===null))throw xe("webgl2")?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.");Fe()}catch(b){throw t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",st,!1),Ot("WebGLRenderer: "+b.message),b}function Fe(){Xe=new vM(W),Xe.init(),et=new ay(W,Xe),Pe=new sM(W,Xe,e,et),Ee=new iy(W,Xe),Pe.reversedDepthBuffer&&p&&Ee.buffers.depth.setReversed(!0),O=W.createFramebuffer(),Y=W.createFramebuffer(),le=W.createFramebuffer(),Re=new MM(W),Ie=new G2,Oe=new ry(W,Xe,Ee,Ie,Pe,et,Re),P=new gM(U),S=new x1(W),ht=new aM(W,S),Z=new xM(W,S,Re,ht),_e=new SM(W,Z,S,ht,Re),z=new yM(W,Pe,Oe),Ne=new oM(Ie),he=new V2(U,P,Xe,Pe,ht,Ne),nt=new hy(U,Ie),tt=new W2,ee=new Z2(Xe),pt=new rM(U,P,Ee,_e,g,o),ut=new ty(U,_e,Pe),Ze=new cy(W,Re,Pe,Ee),He=new nM(W,Xe,Re),Ge=new _M(W,Xe,Re),Re.programs=he.programs,U.capabilities=Pe,U.extensions=Xe,U.properties=Ie,U.renderLists=tt,U.shadowMap=ut,U.state=Ee,U.info=Re}y!==ca&&(I=new wM(y,t.width,t.height,l,a,n));let gt=new ly(U,W);this.xr=gt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let b=Xe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Xe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b===void 0||b===Se||(Se=b,this.setSize(ge,De,!1))},this.getSize=function(b){return b.set(ge,De)},this.setSize=function(b,k,te=!0){if(gt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=b,De=k,t.width=Math.floor(b*Se),t.height=Math.floor(k*Se),te===!0&&(t.style.width=b+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(ge*Se,De*Se).floor()},this.setDrawingBufferSize=function(b,k,te){ge=b,De=k,Se=te,t.width=Math.floor(b*te),t.height=Math.floor(k*te),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(y===ca){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Te)},this.getViewport=function(b){return b.copy(ae)},this.setViewport=function(b,k,te,q){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,k,te,q),Ee.viewport(Te.copy(ae).multiplyScalar(bt()).round())},this.getScissor=function(b){return b.copy(ye)},this.setScissor=function(b,k,te,q){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,k,te,q),Ee.scissor(pe.copy(ye).multiplyScalar(bt()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){Ee.setScissorTest(ne=b)},this.setOpaqueSort=function(b){Ae=b},this.setTransparentSort=function(b){K=b},this.getClearColor=function(b){return b.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,te=!0){let q=0;if(b){let ie=!1;if(L!==null){let ce=L.texture.format;ie=m.has(ce)}if(ie){let ce=L.texture.type,je=v.has(ce),qe=pt.getClearColor(),ot=pt.getClearAlpha(),{r:Mt,g:Ft,b:Qt}=qe;je?(M[0]=Mt,M[1]=Ft,M[2]=Qt,M[3]=ot,W.clearBufferuiv(W.COLOR,0,M)):(R[0]=Mt,R[1]=Ft,R[2]=Qt,R[3]=ot,W.clearBufferiv(W.COLOR,0,R))}else q|=W.COLOR_BUFFER_BIT}k&&(q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&W.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",st,!1),I!==null&&I.dispose(),pt.dispose(),tt.dispose(),ee.dispose(),Oe.dispose(),Ie.dispose(),P.dispose(),_e.dispose(),Z.dispose(),ht.dispose(),Ze.dispose(),he.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",mr),gt.removeEventListener("sessionend",Hr),Fi.stop()};function Lt(b){b.preventDefault(),Pd("WebGLRenderer: Context Lost."),G=!0}function xt(){Pd("WebGLRenderer: Context Restored."),G=!1;let b=Re.autoReset,k=ut.enabled,te=ut.autoUpdate,q=ut.needsUpdate,ie=ut.type;Fe(),Re.autoReset=b,ut.enabled=k,ut.autoUpdate=te,ut.needsUpdate=q,ut.type=ie}function st(b){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Jt(b){let k=b.target;k.removeEventListener("dispose",Jt),pi(k)}function pi(b){os(b),Ie.remove(b)}function os(b){let k=Ie.get(b).programs;k!==void 0&&(k.forEach(function(te){he.releaseProgram(te)}),(b.isShaderMaterial||b.isNodeMaterial)&&he.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,te,q,ie,ce){k===null&&(k=Ue);let je=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,qe=it(b,k,te,q,ie);Ee.setMaterial(q,je);let ot=te.index,Mt=1;if(q.wireframe===!0){if(ot=Z.getWireframeAttribute(te),ot===void 0)return;Mt=2}let Ft=te.drawRange,Qt=te.attributes.position,St=Ft.start*Mt,ui=(Ft.start+Ft.count)*Mt;ce!==null&&(St=Math.max(St,ce.start*Mt),ui=Math.min(ui,(ce.start+ce.count)*Mt)),ot!==null?(St=Math.max(St,0),ui=Math.min(ui,ot.count)):Qt!=null&&(St=Math.max(St,0),ui=Math.min(ui,Qt.count));let Di=ui-St;if(Di<0||Di===1/0)return;ht.setup(ie,q,qe,te,ot);let mi,qt=He;if(ot!==null&&(mi=S.get(ot),qt=Ge,qt.setIndex(mi)),ie.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*bt()),qt.setMode(W.LINES)):qt.setMode(W.TRIANGLES);else if(ie.isLine){let Pi=q.linewidth;Pi===void 0&&(Pi=1),Ee.setLineWidth(Pi*bt()),ie.isLineSegments?qt.setMode(W.LINES):ie.isLineLoop?qt.setMode(W.LINE_LOOP):qt.setMode(W.LINE_STRIP)}else ie.isPoints?qt.setMode(W.POINTS):ie.isSprite&&qt.setMode(W.TRIANGLES);if(ie.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))qt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let{_multiDrawStarts:Pi,_multiDrawCounts:Ct,_multiDrawCount:fr}=ie,ci=ot?S.get(ot).bytesPerElement:1,Ma=Ie.get(q).currentProgram.getUniforms();for(let Ji=0;Ji<fr;Ji++)Ma.setValue(W,"_gl_DrawID",Ji),qt.render(Pi[Ji]/ci,Ct[Ji])}else if(ie.isInstancedMesh)qt.renderInstances(St,Di,ie.count);else if(te.isInstancedBufferGeometry){let Pi=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ct=Math.min(te.instanceCount,Pi);qt.renderInstances(St,Di,Ct)}else qt.render(St,Di)};function Cr(b,k,te,q){V!==null&&b.isNodeMaterial&&V.setObject(q,b),se===!0&&Ne.setState(b,te,!1),b.transparent===!0&&b.side===Hi&&b.forceSinglePass===!1?(b.side=Tr,b.needsUpdate=!0,$(b,k,q),b.side=Xo,b.needsUpdate=!0,$(b,k,q),b.side=Hi):$(b,k,q)}this.compile=function(b,k,te=null){te===null&&(te=b),V!==null&&V.renderStart(b,k,te),C=ee.get(te),C.init(k),A.push(C),te.traverseVisible(function(ie){ie.isLight&&ie.layers.test(k.layers)&&(C.pushLight(ie),ie.castShadow&&C.pushShadow(ie))}),b!==te&&b.traverseVisible(function(ie){ie.isLight&&ie.layers.test(k.layers)&&(C.pushLight(ie),ie.castShadow&&C.pushShadow(ie))}),C.setupLights(),V!==null&&V.updateLights(C.state.lightsArray),ve=this.localClippingEnabled,se=Ne.init(this.clippingPlanes,ve),se===!0&&Ne.setGlobalState(this.clippingPlanes,k),V!==null&&ut.render(C.state.shadowsArray,te,k);let q=new Set;return b.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let ce=ie.material;if(ce)if(Array.isArray(ce))for(let je=0;je<ce.length;je++){let qe=ce[je];Cr(qe,te,k,ie),q.add(qe)}else Cr(ce,te,k,ie),q.add(ce)}),C=A.pop(),V!==null&&V.renderEnd(),q},this.compileAsync=function(b,k,te=null){let q=this.compile(b,k,te);return new Promise(ie=>{function ce(){if(q.forEach(function(je){let qe=Ie.get(je).currentProgram;(qe===void 0||qe.isReady())&&q.delete(je)}),q.size===0){ie(b);return}setTimeout(ce,10)}Xe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Xa=null;function xo(b){Xa&&Xa(b)}function mr(){Fi.stop()}function Hr(){Fi.start()}let Fi=new qp;Fi.setAnimationLoop(xo),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(b){Xa=b,gt.setAnimationLoop(b),b===null?Fi.stop():Fi.start()},gt.addEventListener("sessionstart",mr),gt.addEventListener("sessionend",Hr),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;V!==null&&V.renderStart(b,k);let te=gt.enabled===!0&&gt.isPresenting===!0,q=I!==null&&(L===null||te)&&I.begin(U,L);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(k),k=gt.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,k,L),C=ee.get(b,A.length),C.init(k),C.state.textureUnits=Oe.getTextureUnits(),A.push(C),me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?T.setFromArrayCamera(k):j.setFromProjectionMatrix(me,Cd,k.reversedDepth),ve=this.localClippingEnabled,se=Ne.init(this.clippingPlanes,ve),D=tt.get(b,x.length),D.init(),x.push(D),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let ce=U.xr.getDepthSensingMesh();ce!==null&&Wr(ce,k,-1/0,U.sortObjects)}Wr(b,k,0,U.sortObjects),D.finish(),V!==null&&V.updateLights(C.state.lightsArray),U.sortObjects===!0&&D.sort(Ae,K),at=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,at&&pt.addToRenderList(D,b),this.info.autoReset===!0&&this.info.reset(),se===!0&&Ne.beginShadows();let ie=C.state.shadowsArray;if(ut.render(ie,b,k),se===!0&&Ne.endShadows(),(q&&I.hasRenderPass())===!1){let ce=D.opaque,je=D.transmissive;if(C.setupLights(),k.isArrayCamera){let qe=k.cameras;if(je.length>0)for(let ot=0,Mt=qe.length;ot<Mt;ot++){let Ft=qe[ot];_a(ce,je,b,Ft)}at&&pt.render(b);for(let ot=0,Mt=qe.length;ot<Mt;ot++){let Ft=qe[ot];Mn(D,b,Ft,Ft.viewport)}}else je.length>0&&_a(ce,je,b,k),at&&pt.render(b),Mn(D,b,k)}L!==null&&H===0&&(Oe.updateMultisampleRenderTarget(L),Oe.updateRenderTargetMipmap(L)),q&&I.end(U),b.isScene===!0&&b.onAfterRender(U,b,k),ht.resetDefaultState(),J=-1,fe=null,A.pop(),A.length>0?(C=A[A.length-1],Oe.setTextureUnits(C.state.textureUnits),se===!0&&Ne.setGlobalState(U.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?D=x[x.length-1]:D=null,V!==null&&V.renderEnd()};function Wr(b,k,te,q){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)te=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)C.pushLight(b),b.castShadow&&C.pushShadow(b);else if(b.isSprite){let ce=k.isArrayCamera?T:j;if(!b.frustumCulled||b.intersectsFrustum(ce)){q&&We.setFromMatrixPosition(b.matrixWorld).applyMatrix4(me);let je=_e.update(b),qe=b.material;qe.visible&&D.push(b,je,qe,te,We.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let ce=k.isArrayCamera?T:j;if(!b.frustumCulled||b.intersectsFrustum(ce)){let je=_e.update(b),qe=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),We.copy(b.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),We.copy(je.boundingSphere.center)),We.applyMatrix4(b.matrixWorld).applyMatrix4(me)),Array.isArray(qe)){let ot=je.groups;for(let Mt=0,Ft=ot.length;Mt<Ft;Mt++){let Qt=ot[Mt],St=qe[Qt.materialIndex];St&&St.visible&&D.push(b,je,St,te,We.z,Qt,k)}}else qe.visible&&D.push(b,je,qe,te,We.z,null,k)}}}let ie=b.children;for(let ce=0,je=ie.length;ce<je;ce++)Wr(ie[ce],k,te,q)}function Mn(b,k,te,q){let{opaque:ie,transmissive:ce,transparent:je}=b;C.setupLightsView(te),se===!0&&Ne.setGlobalState(U.clippingPlanes,te),q&&Ee.viewport(Te.copy(q)),ie.length>0&&yn(ie,k,te),ce.length>0&&yn(ce,k,te),je.length>0&&yn(je,k,te),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function _a(b,k,te,q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[q.id]===void 0){let Qt=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[q.id]=new Yi(1,1,{generateMipmaps:!0,type:Qt?ir:ca,minFilter:Os,samples:Math.max(4,Pe.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ri.workingColorSpace})}let ie=C.state.transmissionRenderTarget[q.id],ce=q.viewport||Te;ie.setSize(ce.z*U.transmissionResolutionScale,ce.w*U.transmissionResolutionScale);let je=U.getRenderTarget(),qe=U.getActiveCubeFace(),ot=U.getActiveMipmapLevel();U.setRenderTarget(ie),U.getClearColor(X),ue=U.getClearAlpha(),ue<1&&U.setClearColor(16777215,.5),U.clear(),at&&pt.render(te);let Mt=U.toneMapping;U.toneMapping=Na;let Ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),C.setupLightsView(q),se===!0&&Ne.setGlobalState(U.clippingPlanes,q),yn(b,te,q),Oe.updateMultisampleRenderTarget(ie),Oe.updateRenderTargetMipmap(ie),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let St=0,ui=k.length;St<ui;St++){let Di=k[St],{object:mi,geometry:qt,material:Pi,group:Ct}=Di;if(Pi.side===Hi&&mi.layers.test(q.layers)){let fr=Pi.side;Pi.side=Tr,Pi.needsUpdate=!0,_o(mi,te,q,qt,Pi,Ct),Pi.side=fr,Pi.needsUpdate=!0,Qt=!0}}Qt===!0&&(Oe.updateMultisampleRenderTarget(ie),Oe.updateRenderTargetMipmap(ie))}U.setRenderTarget(je,qe,ot),U.setClearColor(X,ue),Ft!==void 0&&(q.viewport=Ft),U.toneMapping=Mt}function yn(b,k,te){let q=k.isScene===!0?k.overrideMaterial:null;for(let ie=0,ce=b.length;ie<ce;ie++){let je=b[ie],{object:qe,geometry:ot,group:Mt}=je,Ft=je.material;Ft.allowOverride===!0&&q!==null&&(Ft=q),qe.layers.test(te.layers)&&_o(qe,k,te,ot,Ft,Mt)}}function _o(b,k,te,q,ie,ce){V!==null&&ie.isNodeMaterial&&V.setObject(b,ie),b.onBeforeRender(U,k,te,q,ie,ce),b.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ie.onBeforeRender(U,k,te,q,b,ce),ie.transparent===!0&&ie.side===Hi&&ie.forceSinglePass===!1?(ie.side=Tr,ie.needsUpdate=!0,U.renderBufferDirect(te,k,q,ie,b,ce),ie.side=Xo,ie.needsUpdate=!0,U.renderBufferDirect(te,k,q,ie,b,ce),ie.side=Hi):U.renderBufferDirect(te,k,q,ie,b,ce),b.onAfterRender(U,k,te,q,ie,ce)}function Mo(b){let k=0;for(let te of b)te.texture!==null&&k++;return k}function $(b,k,te){k.isScene!==!0&&(k=Ue);let q=Ie.get(b),ie=C.state.lights,ce=C.state.shadowsArray,je=ie.state.version,qe=he.getParameters(b,ie.state,ce,k,te,C.state.lightProbeGridArray),ot=he.getProgramCacheKey(qe),Mt=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let Ft=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=P.get(b.envMap||q.environment,Ft),q.envMapRotation=q.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Mt===void 0&&(b.addEventListener("dispose",Jt),Mt=new Map,q.programs=Mt,q.programVariants=new Map);let Qt=Mt.get(ot);if(Qt!==void 0){if(q.currentProgram===Qt&&q.lightsStateVersion===je)return Je(b,qe),Qt}else qe.uniforms=he.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,te,qe),b.onBeforeCompile(qe,U),Qt=he.acquireProgram(qe,ot),Mt.set(ot,Qt),q.uniforms=qe.uniforms;let St=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(St.clippingPlanes=Ne.uniform),Je(b,qe),q.needsLights=ze(b),q.lightsStateVersion=je,q.needsLights&&(St.ambientLightColor.value=ie.state.ambient,St.sunLights.value=ie.state.sun,St.sunLightShadows.value=ie.state.sunShadow,St.directionalLights.value=ie.state.directional,St.directionalLightShadows.value=ie.state.directionalShadow,St.spotLights.value=ie.state.spot,St.spotLightShadows.value=ie.state.spotShadow,St.rectAreaLights.value=ie.state.rectArea,St.ltc_1.value=ie.state.rectAreaLTC1,St.ltc_2.value=ie.state.rectAreaLTC2,St.pointLights.value=ie.state.point,St.pointLightShadows.value=ie.state.pointShadow,St.hemisphereLights.value=ie.state.hemi,St.sunShadowMatrix.value=ie.state.sunShadowMatrix,St.sunShadowCascade.value=ie.state.sunShadowCascade,St.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,St.spotLightMatrix.value=ie.state.spotLightMatrix,St.spotLightMap.value=ie.state.spotLightMap,St.pointShadowMatrix.value=ie.state.pointShadowMatrix),q.numLightProbeGrids=Mo(C.state.lightProbeGridArray),q.currentProgram=Qt,q.uniformsList=null,Qt}function Ce(b,k,te,q,ie){let ce=Ie.get(b),je=ce.currentProgram.id+","+q+","+ie,qe=ce.programVariants.get(je);return qe===void 0?(qe=$(b,k,te),ce.programVariants.set(je,qe)):(ce.currentProgram=qe,ce.uniformsList=null,ce.outputColorSpace=q,ce.toneMapping=ie),qe}function we(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=ku.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Je(b,k){let te=Ie.get(b);te.outputColorSpace=k.outputColorSpace,te.batching=k.batching,te.batchingColor=k.batchingColor,te.instancing=k.instancing,te.instancingColor=k.instancingColor,te.instancingMorph=k.instancingMorph,te.skinning=k.skinning,te.morphTargets=k.morphTargets,te.morphNormals=k.morphNormals,te.morphColors=k.morphColors,te.morphTargetsCount=k.morphTargetsCount,te.numClippingPlanes=k.numClippingPlanes,te.numIntersection=k.numClipIntersection,te.vertexAlphas=k.vertexAlphas,te.vertexTangents=k.vertexTangents,te.toneMapping=k.toneMapping}function it(b,k,te,q,ie){k.isScene!==!0&&(k=Ue),Oe.resetTextureUnits();let ce=k.fog,je=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,qe=L===null?U.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ri.workingColorSpace,ot=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Mt=P.get(q.envMap||je,ot),Ft=q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Qt=!!te.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),St=!!te.morphAttributes.position,ui=!!te.morphAttributes.normal,Di=!!te.morphAttributes.color,mi=Na;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(mi=U.toneMapping);let qt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Pi=qt!==void 0?qt.length:0,Ct=Ie.get(q),fr=C.state.lights;if(se===!0&&(ve===!0||b!==fe)){let gi=b===fe&&q.id===J;Ne.setState(q,b,gi)}let ci=!1,Ma=!1;q.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==fr.state.version||ie.isBatchedMesh&&Ct.batching===!1||!ie.isBatchedMesh&&Ct.batching===!0||ie.isBatchedMesh&&Ct.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ct.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ct.instancing===!1||!ie.isInstancedMesh&&Ct.instancing===!0||ie.isSkinnedMesh&&Ct.skinning===!1||!ie.isSkinnedMesh&&Ct.skinning===!0||ie.isInstancedMesh&&Ct.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ct.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ct.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ct.instancingMorph===!1&&ie.morphTexture!==null||Ct.envMap!==Mt||q.fog===!0&&Ct.fog!==ce||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Ne.numPlanes||Ct.numIntersection!==Ne.numIntersection)||Ct.vertexAlphas!==Ft||Ct.vertexTangents!==Qt||Ct.morphTargets!==St||Ct.morphNormals!==ui||Ct.morphColors!==Di||Ct.morphTargetsCount!==Pi||Ct.numLightProbeGrids!==Mo(C.state.lightProbeGridArray)?ci=!0:(Ct.outputColorSpace!==qe||Ct.toneMapping!==mi)&&(Ma=!0):(ci=!0,Ct.__version=q.version);let Ji=Ct.currentProgram;(ci===!0||Ma===!0)&&(Ji=Ma===!0?Ce(q,k,ie,qe,mi):$(q,k,ie),V&&q.isNodeMaterial&&V.onUpdateProgram(q,Ji,Ct));let yo=!1,ya=!1,ea=!1,oi=Ji.getUniforms(),Xi=Ct.uniforms;if(Ee.useProgram(Ji.program)&&(yo=!0,ya=!0,ea=!0),q.id!==J&&(J=q.id,ya=!0),yo||fe!==b){Ee.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),oi.setValue(W,"projectionMatrix",b.projectionMatrix),oi.setValue(W,"viewMatrix",b.matrixWorldInverse);let gi=oi.map.cameraPosition;gi!==void 0&&gi.setValue(W,be.setFromMatrixPosition(b.matrixWorld)),Pe.logarithmicDepthBuffer&&oi.setValue(W,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&oi.setValue(W,"isOrthographic",b.isOrthographicCamera===!0),fe!==b&&(fe=b,ya=!0,ea=!0)}if(Ct.needsLights&&(fr.state.sunShadowMap.length>0&&oi.setValue(W,"sunShadowMap",fr.state.sunShadowMap,Oe),fr.state.directionalShadowMap.length>0&&oi.setValue(W,"directionalShadowMap",fr.state.directionalShadowMap,Oe),fr.state.spotShadowMap.length>0&&oi.setValue(W,"spotShadowMap",fr.state.spotShadowMap,Oe),fr.state.pointShadowMap.length>0&&oi.setValue(W,"pointShadowMap",fr.state.pointShadowMap,Oe)),ie.isSkinnedMesh){oi.setOptional(W,ie,"bindMatrix"),oi.setOptional(W,ie,"bindMatrixInverse");let gi=ie.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),oi.setValue(W,"boneTexture",gi.boneTexture,Oe))}ie.isBatchedMesh&&(oi.setOptional(W,ie,"batchingTexture"),oi.setValue(W,"batchingTexture",ie._matricesTexture,Oe),oi.setOptional(W,ie,"batchingIdTexture"),oi.setValue(W,"batchingIdTexture",ie._indirectTexture,Oe),oi.setOptional(W,ie,"batchingColorTexture"),ie._colorsTexture!==null&&oi.setValue(W,"batchingColorTexture",ie._colorsTexture,Oe));let Rr=te.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0)&&z.update(ie,te,Ji),(ya||Ct.receiveShadow!==ie.receiveShadow)&&(Ct.receiveShadow=ie.receiveShadow,oi.setValue(W,"receiveShadow",ie.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Xi.envMapIntensity.value=k.environmentIntensity),Xi.dfgLUT!==void 0&&(Xi.dfgLUT.value=dy()),ya){if(oi.setValue(W,"toneMappingExposure",U.toneMappingExposure),Ct.needsLights&&_t(Xi,ea),ce&&q.fog===!0&&nt.refreshFogUniforms(Xi,ce),nt.refreshMaterialUniforms(Xi,q,Se,De,C.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let gi=E,zi=0;for(let dr of C.state.lightProbeGridArray)dr.texture!==null&&(gi.textures[zi]=dr.texture,gi.min[zi]=dr.boundingBox.min,gi.max[zi]=dr.boundingBox.max,gi.resolution[zi]=dr.resolution,gi.intensity[zi]=dr.intensity,zi++);for(let dr in gi)gi[dr].length=zi;Xi.probesSH.value=gi.textures,Xi.probesMin.value=gi.min,Xi.probesMax.value=gi.max,Xi.probesResolution.value=gi.resolution,Xi.probesIntensity.value=gi.intensity}ku.upload(W,we(Ct),Xi,Oe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ku.upload(W,we(Ct),Xi,Oe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&oi.setValue(W,"center",ie.center),oi.setValue(W,"modelViewMatrix",ie.modelViewMatrix),oi.setValue(W,"normalMatrix",ie.normalMatrix),oi.setValue(W,"modelMatrix",ie.matrixWorld),q.uniformsGroups!==void 0){let gi=q.uniformsGroups;for(let zi=0,dr=gi.length;zi<dr;zi++){let vl=gi[zi];Ze.update(vl,Ji),Ze.bind(vl,Ji)}}return Ji}function _t(b,k){b.ambientLightColor.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function ze(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,k,te){let q=Ie.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ie.get(b.texture).__webglTexture=k,Ie.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:te,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let te=Ie.get(b);te.__webglFramebuffer=k,te.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,te=0){L=b,F=k,H=te;let q=null,ie=!1,ce=!1;if(b){let je=Ie.get(b);if(je.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(W.FRAMEBUFFER,je.__webglFramebuffer),Te.copy(b.viewport),pe.copy(b.scissor),Me=b.scissorTest,Ee.viewport(Te),Ee.scissor(pe),Ee.setScissorTest(Me),J=-1;return}else if(je.__webglFramebuffer===void 0)Oe.setupRenderTarget(b);else if(je.__hasExternalTextures)Oe.rebindTextures(b,Ie.get(b.texture).__webglTexture,Ie.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Mt=b.depthTexture;if(je.__boundDepthTexture!==Mt){if(Mt!==null&&Ie.has(Mt)&&(b.width!==Mt.image.width||b.height!==Mt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(b)}}let qe=b.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ce=!0);let ot=Ie.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ot[k])?q=ot[k][te]:q=ot[k],ie=!0):b.samples>0&&Oe.useMultisampledRTT(b)===!1?q=Ie.get(b).__webglMultisampledFramebuffer:Array.isArray(ot)?q=ot[te]:q=ot,Te.copy(b.viewport),pe.copy(b.scissor),Me=b.scissorTest}else Te.copy(ae).multiplyScalar(Se).round(),pe.copy(ye).multiplyScalar(Se).round(),Me=ne;if(te!==0&&(q=O),Ee.bindFramebuffer(W.FRAMEBUFFER,q)&&Ee.drawBuffers(b,q),Ee.viewport(Te),Ee.scissor(pe),Ee.setScissorTest(Me),ie){let je=Ie.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,je.__webglTexture,te)}else if(ce){let je=k;for(let qe=0;qe<b.textures.length;qe++){let ot=Ie.get(b.textures[qe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+qe,ot.__webglTexture,te,je)}}else if(b!==null&&te!==0){let je=Ie.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,je.__webglTexture,te)}J=-1};function rt(b){let k=Ie.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=Pe.textureFormatReadable(b.format),k.__typeReadable=Pe.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,te,q,ie,ce,je,qe=0){if(!(b&&b.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&je!==void 0&&(ot=ot[je]),Array.isArray(ot)&&(ot=ot[0]),ot){let Mt=Ee.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,ot);try{let Ft=b.textures[qe],{format:Qt,type:St}=Ft;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+qe);let ui=rt(Ft);if(ui.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ui.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-q&&te>=0&&te<=b.height-ie&&W.readPixels(k,te,q,ie,et.convert(Qt),et.convert(St),ce)}finally{Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(b,k,te,q,ie,ce,je,qe=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&je!==void 0&&(ot=ot[je]),Array.isArray(ot)&&(ot=ot[0]),ot)if(k>=0&&k<=b.width-q&&te>=0&&te<=b.height-ie){let Mt=Ee.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,ot);let Ft=b.textures[qe],{format:Qt,type:St}=Ft;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+qe);let ui=rt(Ft);if(ui.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ui.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Di=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Di),W.bufferData(W.PIXEL_PACK_BUFFER,ce.byteLength,W.STREAM_READ),W.readPixels(k,te,q,ie,et.convert(Qt),et.convert(St),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Mt);let mi=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await wg(W,mi,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Di),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ce),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Di),W.deleteSync(mi),ce}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,te=0){let q=Math.pow(2,-te),ie=Math.floor(b.image.width*q),ce=Math.floor(b.image.height*q),je=k!==null?k.x:0,qe=k!==null?k.y:0;Oe.setTexture2D(b,0),Ee.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,te,0,0,je,qe,ie,ce),Ee.unbindTexture()},this.copyTextureToTexture=function(b,k,te=null,q=null,ie=0,ce=0){let je,qe,ot,Mt,Ft,Qt,St,ui,Di,mi=b.isCompressedTexture?b.mipmaps[ce]:b.image;if(te!==null)je=te.max.x-te.min.x,qe=te.max.y-te.min.y,ot=te.isBox3?te.max.z-te.min.z:1,Mt=te.min.x,Ft=te.min.y,Qt=te.isBox3?te.min.z:0;else{let oi=Math.pow(2,-ie);je=Math.floor(b.width*oi),qe=Math.floor(b.height*oi),b.isDataArrayTexture?ot=mi.depth:b.isData3DTexture?ot=Math.floor(mi.depth*oi):ot=1,Mt=0,Ft=0,Qt=0}q!==null?(St=q.x,ui=q.y,Di=q.z):(St=0,ui=0,Di=0);let qt=et.convert(k.format),Pi=et.convert(k.type),Ct;k.isData3DTexture?(Oe.setTexture3D(k,0),Ct=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Oe.setTexture2DArray(k,0),Ct=W.TEXTURE_2D_ARRAY):(Oe.setTexture2D(k,0),Ct=W.TEXTURE_2D),Ee.activeTexture(W.TEXTURE0),Ee.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),Ee.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ee.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);let fr=Ee.getParameter(W.UNPACK_ROW_LENGTH),ci=Ee.getParameter(W.UNPACK_IMAGE_HEIGHT),Ma=Ee.getParameter(W.UNPACK_SKIP_PIXELS),Ji=Ee.getParameter(W.UNPACK_SKIP_ROWS),yo=Ee.getParameter(W.UNPACK_SKIP_IMAGES);Ee.pixelStorei(W.UNPACK_ROW_LENGTH,mi.width),Ee.pixelStorei(W.UNPACK_IMAGE_HEIGHT,mi.height),Ee.pixelStorei(W.UNPACK_SKIP_PIXELS,Mt),Ee.pixelStorei(W.UNPACK_SKIP_ROWS,Ft),Ee.pixelStorei(W.UNPACK_SKIP_IMAGES,Qt);let ya=b.isDataArrayTexture||b.isData3DTexture,ea=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let oi=Ie.get(b),Xi=Ie.get(k),Rr=Ie.get(oi.__renderTarget),gi=Ie.get(Xi.__renderTarget);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Rr.__webglFramebuffer),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let zi=0;zi<ot;zi++)ya&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ie.get(b).__webglTexture,ie,Qt+zi),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,ce,Di+zi)),W.blitFramebuffer(Mt,Ft,Mt+je,Ft+qe,St,ui,St+je,ui+qe,W.DEPTH_BUFFER_BIT,W.NEAREST);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ie!==0||b.isRenderTargetTexture||Ie.has(b)){let oi=Ie.get(b),Xi=Ie.get(k);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Y),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,le);for(let Rr=0;Rr<ot;Rr++)ya?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,oi.__webglTexture,ie,Qt+Rr):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,oi.__webglTexture,ie),ea?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xi.__webglTexture,ce,Di+Rr):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Xi.__webglTexture,ce),ie!==0?W.blitFramebuffer(Mt,Ft,Mt+je,Ft+qe,St,ui,St+je,ui+qe,W.COLOR_BUFFER_BIT,W.NEAREST):ea?W.copyTexSubImage3D(Ct,ce,St,ui,Di+Rr,Mt,Ft,je,qe):W.copyTexSubImage2D(Ct,ce,St,ui,Mt,Ft,je,qe);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ea?b.isDataTexture||b.isData3DTexture?W.texSubImage3D(Ct,ce,St,ui,Di,je,qe,ot,qt,Pi,mi.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Ct,ce,St,ui,Di,mi.width,mi.height,ot,qt,mi.data):W.texSubImage3D(Ct,ce,St,ui,Di,je,qe,ot,qt,Pi,mi):b.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ce,St,ui,je,qe,qt,Pi,mi.data):b.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ce,St,ui,mi.width,mi.height,qt,mi.data):W.texSubImage2D(W.TEXTURE_2D,ce,St,ui,je,qe,qt,Pi,mi);Ee.pixelStorei(W.UNPACK_ROW_LENGTH,fr),Ee.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ci),Ee.pixelStorei(W.UNPACK_SKIP_PIXELS,Ma),Ee.pixelStorei(W.UNPACK_SKIP_ROWS,Ji),Ee.pixelStorei(W.UNPACK_SKIP_IMAGES,yo),ce===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&W.generateMipmap(Ct),Ee.unbindTexture()},this.initRenderTarget=function(b){Ie.get(b).__webglFramebuffer===void 0&&Oe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Oe.setTextureCube(b,0):b.isData3DTexture?Oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Oe.setTexture2DArray(b,0):Oe.setTexture2D(b,0),Ee.unbindTexture()},this.resetState=function(){F=0,H=0,L=null,Ee.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ri._getDrawingBufferColorSpace(e),t.unpackColorSpace=ri._getUnpackColorSpace()}}var Gu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class co{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var my=new Uu(-1,1,1,-1,0,1);class gy extends di{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}}var vy=new gy;class Oc{constructor(e){this._mesh=new Ke(vy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,my)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class T0 extends co{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ll.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Oc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class E0 extends co{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let a=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let s,l;this.inverse?(s=0,l=1):(s=1,l=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),n.buffers.stencil.setFunc(a.ALWAYS,s,4294967295),n.buffers.stencil.setClear(l),n.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(a.EQUAL,1,4294967295),n.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),n.buffers.stencil.setLocked(!0)}}class xy extends co{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _y{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Le);this._width=i.width,this._height=i.height,t=new Yi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ir}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new T0(Gu),this.copyPass.material.blending=Xn,this.timer=new n1}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let a=0,n=this.passes.length;a<n;a++){let s=this.passes[a];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}E0!==void 0&&(s instanceof E0?i=!0:s instanceof xy&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class A0 extends co{constructor(e,t,i=null,a=null,n=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ft}render(e,t,i){let a=e.autoClear;e.autoClear=!1;let n,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=a}}var My={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class fo extends co{constructor(e,t=1,i,a){super(),this.strength=t,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Yi(n,s,{type:ir,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new Yi(n,s,{type:ir,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Yi(n,s,{type:ir,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),n=Math.round(n/2),s=Math.round(s/2)}let l=My;this.highPassUniforms=ll.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ll.clone(Gu.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:Gu.vertexShader,fragmentShader:Gu.fragmentShader,premultipliedAlpha:!0,blending:Yt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ft,this._oldClearAlpha=1,this._basic=new si,this._fsQuad=new Oc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(i,a),this.renderTargetsVertical[n].setSize(i,a),this.separableBlurMaterials[n].uniforms.invSize.value=new Le(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,n){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=fo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=fo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=s}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(i*i))/i);let a=[],n=[];for(let s=1;s<e;s+=2){let l=t[s],o=s+1<e?t[s+1]:0,u=l+o;a.push((s*l+(s+1)*o)/u),n.push(u)}return new Xt({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:n}},vertexShader:`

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

				}`})}}fo.BlurDirectionX=new Le(1,0),fo.BlurDirectionY=new Le(0,1);var Hu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class yy extends co{constructor(){super(),this.isOutputPass=!0,this.uniforms=ll.clone(Hu.uniforms),this.material=new Lp({name:Hu.name,uniforms:this.uniforms,vertexShader:Hu.vertexShader,fragmentShader:Hu.fragmentShader}),this._fsQuad=new Oc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ri.getTransfer(this._outputColorSpace)===wi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var ml=new B;function Gr(r,e,t,i,a,n){let s=2*Math.PI*a/4,l=Math.max(n-2*a,0),o=Math.PI/4;ml.copy(e),ml[i]=0,ml.normalize();let u=.5*s/(s+l),c=1-ml.angleTo(r)/o;return Math.sign(ml[t])===1?c*u:l/(s+l)+u+u*(1-c)}class gl extends Qr{constructor(e=1,t=1,i=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(e/2,t/2,i/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:a,radius:n},s===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new B,u=new B,c=new B(e,t,i).divideScalar(2).subScalar(n),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,y=new B,m=.5/s;for(let v=0,M=0;v<f.length;v+=3,M+=2)switch(o.fromArray(f,v),u.copy(o),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),f[v+0]=c.x*Math.sign(o.x)+u.x*n,f[v+1]=c.y*Math.sign(o.y)+u.y*n,f[v+2]=c.z*Math.sign(o.z)+u.z*n,p[v+0]=u.x,p[v+1]=u.y,p[v+2]=u.z,Math.floor(v/g)){case 0:y.set(1,0,0),d[M+0]=Gr(y,u,"z","y",n,i),d[M+1]=1-Gr(y,u,"y","z",n,t);break;case 1:y.set(-1,0,0),d[M+0]=1-Gr(y,u,"z","y",n,i),d[M+1]=1-Gr(y,u,"y","z",n,t);break;case 2:y.set(0,1,0),d[M+0]=1-Gr(y,u,"x","z",n,e),d[M+1]=Gr(y,u,"z","x",n,i);break;case 3:y.set(0,-1,0),d[M+0]=1-Gr(y,u,"x","z",n,e),d[M+1]=1-Gr(y,u,"z","x",n,i);break;case 4:y.set(0,0,1),d[M+0]=1-Gr(y,u,"x","y",n,e),d[M+1]=1-Gr(y,u,"y","x",n,t);break;case 5:y.set(0,0,-1),d[M+0]=Gr(y,u,"x","y",n,e),d[M+1]=1-Gr(y,u,"y","x",n,t);break}}static fromJSON(e){return new gl(e.width,e.height,e.depth,e.segments,e.radius)}}var po=Math.PI*2,C0=[["#7a5cff","#22d3ee","#ff5fc4"],["#2f7bff","#35f0ff","#8f6bff"],["#d445ff","#6a5cff","#37d6ff"],["#0fd6b0","#2f8bff","#7dffcf"],["#ffb02e","#ff6a3d","#ffe08a"],["#3d6bff","#ffc45a","#5ee7ff"],["#58d8ff","#9a8cff","#eaf8ff"],["#3fa9ff","#9fe6ff","#ffffff"]].map(r=>r.map(e=>new ft(e))),R0=[{R:1,h:0,n:1,x:1,w:.05,o:.9,y:0},{R:.82,h:.62,n:2.6,x:0,w:0,o:1.1,y:0},{R:1.05,h:.1,n:1,x:.35,w:.2,o:.55,y:-.12},{R:1.2,h:.55,n:1.4,x:.1,w:.06,o:.5,y:0},{R:1.15,h:.05,n:1,x:.08,w:.05,o:.8,y:-.3},{R:1.45,h:.3,n:1.2,x:.2,w:.08,o:.5,y:.05},{R:1.05,h:.7,n:2,x:0,w:.04,o:.9,y:.04},{R:1.12,h:.34,n:1.5,x:.3,w:.1,o:.75,y:-.05}],Sy=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`,by=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;uniform sampler2D tSky;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform float uP;uniform float uH;uniform vec3 uFl;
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
    gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`,wy=`uniform vec2 uV;uniform float uT;uniform float uA;uniform float uE;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;${Sy}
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
    gl_FragColor=vec4(col*uE,1.);}`;function Ty({renderer:r,bgCam:e,still:t}){let i=new ft,a=new ft,n=new ft,s={uC1:{value:i},uC2:{value:a},uC3:{value:n}},l=new Yi(8,8,{type:ir,minFilter:ji,magFilter:ji,depthBuffer:!1}),o={uV:{value:new Le(8,8)},uT:{value:0},uA:{value:0},uE:{value:1},...s},u=new Ys;u.add(new Ke(new ei(2,2),new Xt({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:wy})));let c={tSky:{value:l.texture},uP:{value:0},uH:{value:-1},uFl:{value:new B(.5,.8,0)},...s},f={t:{value:null},w:{value:0}},p=null,d=[],g=null,y=[],m=-1,v=0,M=0,R=null,E=0,D=`attribute vec3 pA;attribute vec3 pB;attribute vec3 pC;attribute vec4 rnd;uniform float uSz;uniform float uWv;uniform sampler2D tFl;uniform float uFw;uniform float uF;uniform float uT;uniform float uD;uniform vec4 uRA;uniform vec4 uRB;uniform float uI;uniform float uO;uniform vec3 uFg;uniform float uFS;uniform float uAt;uniform float uK;uniform float uCy;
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
      vA=uO*tw*mix(1.,.4,smoothstep(20.*uK,90.*uK,w.z))*(.45+.55*rnd.w);}`,C="varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float g=max(0.,1.-r);g=g*g;gl_FragColor=vec4(vC*(g*1.3+smoothstep(.55,0.,r)*.9)*vA,g*vA);}",x=`attribute vec2 st;uniform float uT;uniform float uPh;uniform float uW;uniform float uR;uniform float uH;uniform float uN;uniform float uX;uniform float uWv;uniform float uCy;uniform float uG;uniform sampler2D tFl;uniform float uFw;varying vec2 vS;varying float vZ;
    vec3 path(float s){float th=(s-.5)*6.28318*uN*uG+uPh+uT;vec3 p=vec3(sin(th)*uR,(s-.5)*2.*uH+uWv*sin(th*3.+uT*1.7),cos(th)*uR*.85);
      float tx=uX*(.42+.16*sin(uPh*1.7)),tz=uX*(uPh-2.1)*.42;float c=cos(tx),q=sin(tx);p.yz=mat2(c,-q,q,c)*p.yz;c=cos(tz);q=sin(tz);p.xy=mat2(c,-q,q,c)*p.xy;p.y+=uCy;return p;}
    void main(){float s=st.x;vec4 a=modelViewMatrix*vec4(path(s),1.),b=modelViewMatrix*vec4(path(s+.004),1.);vec2 d=b.xy/-b.z-a.xy/-a.z;d/=max(length(d),1e-6);
      a.xy+=vec2(-d.y,d.x)*st.y*uW*(.3+.7*sin(3.14159*s));vS=st;vZ=a.z;if(uFw>0.){vec4 q=projectionMatrix*a;a.xy+=texture2D(tFl,clamp(q.xy/q.w*.5+.5,0.,1.)).xy*uFw*.8;}gl_Position=projectionMatrix*a;}`,A=`uniform float uO;uniform float uT2;uniform float uPh;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vS;
    void main(){float e=abs(vS.y),s=vS.x;float ends=smoothstep(0.,.14,s)*smoothstep(1.,.86,s);
      float run=pow(fract(s*1.5-uT2*.3+uPh*.37),5.);float core=exp(-e*e*60.),soft=pow(max(0.,1.-e),3.);
      vec3 c=mix(uC1,uC2,.5+.5*sin(s*7.+uT2*.6+uPh*2.));c=mix(c,uC3,run*.5);
      vec3 col=c*soft*(.16+run*.5)+mix(c,vec3(1.),.55)*core*(.22+run*1.7);gl_FragColor=vec4(col*ends*uO,1.);}`,I=`uniform float uT;uniform float uO;uniform vec2 uB;uniform float uR;uniform float uK;uniform float uHot;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vP;
    void main(){vec2 q=abs(vP)-uB+uR;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uR;if(d<-6.*uK)discard;float a=atan(vP.y*.62,vP.x);
      float w=.5+.5*sin(a*2.-uT*1.5),v=.5+.5*sin(a*3.+uT*1.1+1.);float br=.4+.6*pow(.5+.5*sin(a-uT*1.9),2.);
      vec3 c=mix(mix(uC1,uC2,w),uC3,v*.6);c=mix(c,mix(vec3(1.,.16,.02),vec3(1.,.6,.15),v)*(1.1+.5*sin(uT*23.+a*9.)*sin(uT*31.)),uHot);float dd=max(d,0.)/uK;
      float g=exp(-dd*.42)*.9+exp(-dd*.085)*.3*(.7+.3*sin(a*5.+uT*2.));g*=smoothstep(66.,30.,dd);gl_FragColor=vec4(c*g*br*uO,1.);}`;function U(Te,{PW:pe,PH:Me,k:X,floorY:ue}){let ge=Math.random,De=[],Se=j=>{let T=new Float32Array(Te*3);for(let se=0;se<Te;se++){let ve=j(se,se/Te);T[se*3]=ve[0],T[se*3+1]=ve[1],T[se*3+2]=ve[2]}De.push(new yt(T,3))},Ae=()=>(ge()+ge()+ge()-1.5)/1.5;Se(()=>{let j=pe*(.7+1.7*Math.pow(ge(),.8)),T=(ge()*3|0)*po/3+j/pe*1.9+Ae()*.55;return[Math.cos(T)*j,Ae()*26*X*(2.4-j/pe),Math.sin(T)*j]}),Se((j,T)=>{let se=j%2,ve=(T-.5)*Me*1.7,me=T*po*3+se*Math.PI,be=pe*.95;if(j%9===0){let We=ge()*2-1;return[Math.cos(me)*be*We,ve,Math.sin(me)*be*We]}return[Math.cos(me)*be+Ae()*7*X,ve+Ae()*7*X,Math.sin(me)*be+Ae()*7*X]}),Se((j,T)=>{let se=1-2*T,ve=Math.sqrt(1-se*se),me=j*2.39996,be=pe*(j%4?1.18:1.5);return[Math.cos(me)*ve*be,se*be*1.25,Math.sin(me)*ve*be]}),Se(()=>{let j=pe*1.25,T=Me*.72,se=pe*1.1,ve=We=>Math.round((ge()*2-1)*3)/3*We,me=We=>(ge()*2-1)*We,be=ge()*3|0;return be===0?[me(j),ve(T),ge()<.5?-se:ve(se)]:be===1?[ve(j),me(T),-se+(ge()<.7?0:ge()*se)]:[ve(j),ve(T),me(se)]});let K=Math.ceil(Math.sqrt(Te));Se(j=>[(j%K/K-.5)*pe*4.4,ue+26*X,((j/K|0)/K-.62)*pe*4.2]),Se(j=>{let T=ge()*po,se=pe*(j%3===0?1.32:j%3===1?1.62:1.9)+Ae()*9*X;return[Math.cos(T)*se,Ae()*5*X,Math.sin(T)*se]});let ae=[];for(let j=0;j<6;j++){let T=Math.cos(j*po/6+Math.PI/6),se=Math.sin(j*po/6+Math.PI/6),ve=(be,We)=>[T*be-se*We,se*be+T*We],me=(be,We,Ue,at)=>ae.push([ve(be,We),ve(Ue,at),Math.hypot(Ue-be,at-We)]);me(.06,0,1,0),[[.36,.2],[.58,.24],[.78,.16]].forEach(([be,We])=>{me(be,0,be+We*.72,We),me(be,0,be+We*.72,-We)}),me(.2,-.115,.2,.115)}let ye=ae.reduce((j,T)=>j+T[2],0),ne=pe*1.1;return Se(()=>{let j=ge()*ye,T=ae[0];for(T of ae)if(j-=T[2],j<=0)break;let se=ge();return[(T[0][0]+(T[1][0]-T[0][0])*se)*ne+Ae()*2.4*X,(T[0][1]+(T[1][1]-T[0][1])*se)*ne+Ae()*3.4*X*1,-95*X+Ae()*10*X]}),De}let G=null,V=null,O=7600;function Y(Te,pe){try{let[,Me,X,ue,ge]=pe,De=document.createElement("canvas");De.width=ue,De.height=ge;let Se=De.getContext("2d",{willReadFrequently:!0});Se.drawImage(Te,Me,X,ue,ge,0,0,ue,ge);let Ae=Se.getImageData(0,0,ue,ge).data,K=[],ae=[],ye=(ne,j)=>ne<0||j<0||ne>=ue||j>=ge?0:Ae[(j*ue+ne)*4+3];for(let ne=0;ne<ge;ne++)for(let j=0;j<ue;j++){let T=(ne*ue+j)*4;if(Ae[T+3]<130)continue;let se=(Ae[T]+Ae[T+1]+Ae[T+2])/3,ve=ye(j-1,ne)<130||ye(j+1,ne)<130||ye(j,ne-1)<130||ye(j,ne+1)<130;(se<120||ve?K:ae).push([(j+.5-ue/2)/ge,.5-(ne+.5)/ge])}K.length>50&&(G={line:K,fur:ae,px:1/ge},R&&le())}catch{}}function le(){let{PW:Te,PH:pe,k:Me,G:X,M:ue,add:ge,root:De}=R,Se=pe*1.5,Ae=new Float32Array(O*3),K=new Float32Array(O*3),ae=new Float32Array(O*3),ye=new Float32Array(O*4),{line:ne,fur:j,px:T}=G;for(let me=0;me<O;me++){let be=me<O*.84,We=be?ne[Math.random()*ne.length|0]:j[Math.random()*j.length|0],Ue=We[0]+(Math.random()-.5)*T*(be?1:2),at=We[1]+(Math.random()-.5)*T*(be?1:2),bt=Math.sqrt(Math.max(0,1-Math.pow(Ue*3.2,2)))*.07,W=(Z,_e,he)=>{Z[me*3]=_e*Se,Z[me*3+1]=he*Se-pe*.02,Z[me*3+2]=-120*Me+bt*Se};W(K,Ue,at);let xe=Ue<0?-1:1,Xe=xe*.155,Pe=.15,Ee=Math.abs(Ue)>.165&&at>.045?Math.min(1,(Math.abs(Ue)-.165)/.05):0,Re=-xe*.34*Ee,Ie=Ue-Xe,Oe=at-Pe;W(ae,Xe+Ie*Math.cos(Re)-Oe*Math.sin(Re),Pe+Ie*Math.sin(Re)+Oe*Math.cos(Re));let P=Math.random()*po,S=Te*(1.2+Math.random()*2.2);Ae[me*3]=Math.cos(P)*S,Ae[me*3+1]=Math.sin(P)*S*.9+pe*.5,Ae[me*3+2]=-300*Me*Math.random()-80*Me,ye[me*4]=Math.random(),ye[me*4+1]=Math.random()*.92,ye[me*4+2]=Math.random(),ye[me*4+3]=be?.35+Math.random()*.4:Math.random()*.2}let se=X(new di),ve=(me,be,We)=>se.setAttribute(me,new yt(be,We));ve("position",Ae,3),ve("pA",Ae,3),ve("pB",K,3),ve("pC",ae,3),ve("rnd",ye,4),V=ge(De,new Ga(se,ue(F(1.05)))),V.frustumCulled=!1,V.renderOrder=3,V.visible=!1}let F=Te=>new Xt({transparent:!0,depthWrite:!1,blending:Yt,vertexShader:D,fragmentShader:C,uniforms:{uF:{value:0},uT:{value:0},uD:{value:1},uSz:{value:Te},uRA:{value:[0,0,0,0]},uRB:{value:[0,0,0,0]},uI:{value:1},uO:{value:0},uFg:{value:new B},uFS:{value:0},uAt:{value:0},uWv:{value:0},tFl:f.t,uFw:f.w,uK:{value:R.k},uCy:{value:0},...s}});function H(Te){R=Te;let{add:pe,G:Me,M:X,root:ue,phoneRoot:ge,PW:De,PH:Se,k:Ae,RAD:K,D:ae}=Te;v=t?1800:5200,m=-1,y=U(v,Te),y.push(y[6]),V=null;let ye=Me(new di),ne=new Float32Array(v*4);for(let me=0;me<v*4;me++)ne[me]=Math.random();ye.setAttribute("position",y[0]),ye.setAttribute("pA",y[0]),ye.setAttribute("pB",y[1]),ye.setAttribute("pC",y[1]),ye.setAttribute("rnd",new yt(ne,4)),p=pe(ue,new Ga(ye,X(F(1)))),p.frustumCulled=!1,p.renderOrder=3;let j=150,T=Me(new di),se=new Float32Array((j+1)*4),ve=[];for(let me=0;me<=j;me++)se.set([me/j,-1,me/j,1],me*4),me<j&&ve.push(me*2,me*2+1,me*2+2,me*2+1,me*2+3,me*2+2);T.setAttribute("st",new yt(se,2)),T.setAttribute("position",new yt(new Float32Array((j+1)*6),3)),T.setIndex(ve),d=[0,1,2].map(me=>{let be=pe(ue,new Ke(T,X(new Xt({transparent:!0,depthWrite:!1,blending:Yt,side:Hi,vertexShader:x,fragmentShader:A,uniforms:{uT:{value:0},uT2:{value:0},uPh:{value:me*2.094},uW:{value:9*Ae},uR:{value:De},uH:{value:0},uN:{value:1},uX:{value:0},uWv:{value:0},uCy:{value:0},uG:{value:1},tFl:f.t,uFw:f.w,uO:{value:0},...s}}))));return be.frustumCulled=!1,be.renderOrder=14,be}),g=new Ke(Me(new ei(De+150*Ae,Se+150*Ae)),X(new Xt({transparent:!0,depthWrite:!1,blending:Yt,side:Hi,vertexShader:"varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:I,uniforms:{uT:{value:0},uO:{value:0},uB:{value:new Le(De/2,Se/2)},uR:{value:K},uK:{value:Ae},uHot:{value:0},...s}}))),g.renderOrder=2,ge.add(g),G&&le()}function L(Te,pe){l.setSize(Math.max(2,Math.round(Te*.36)),Math.max(2,Math.round(pe*.36))),o.uV.value.set(l.width,l.height)}function J({t:Te,dt:pe,stage:Me,P:X,vel:ue,born:ge,vis:De,py:Se,glow:Ae,finger:K,fingerS:ae,lite:ye,dpr:ne,bodyO:j,charge:T=0,mood:se=null,air:ve=null,hot:me=0}){let be=Math.min(6.9999,Math.max(0,Me)),We=Math.floor(be),Ue=be-We;if([i,a,n].forEach((S,Z)=>{S.copy(C0[We][Z]).lerp(C0[We+1][Z],Ue),se&&se.mix>.001&&S.lerp(se.cols[Z],se.mix)}),f.t.value=ve||l.texture,f.w.value=ve?62*R.k:0,M+=pe*(1+Math.min(3,Math.abs(ue)*9)),o.uT.value=Te,o.uA.value=Ae,o.uE.value=(1-.42*Math.max(0,1-Math.abs(be-4)))*(se?1-.62*se.mix:1),c.uP.value=X,E++%(ye?4:2)===0){let S=r.getRenderTarget();r.setRenderTarget(l),r.render(u,e),r.setRenderTarget(S)}We!==m&&(m=We,p.geometry.setAttribute("pA",y[We]),p.geometry.setAttribute("pB",y[We+1]),p.geometry.setAttribute("pC",y[We+1])),p.geometry.setDrawRange(0,ye?Math.min(v,1800):v);let at=p.material.uniforms,bt=t?0:M,W=S=>[[bt*.16,.16,.42,0],[bt*.5,0,0,0],[bt*.14,.1,.1,0],[Math.sin(bt*.12)*.25,0,.12,0],[0,0,0,1],[bt*.22,.22,.3,0],[0,bt*.07*(1-Math.max(0,be-6)),0,0],[Math.sin(bt*.3)*.2,0,0,0]][S];at.uRA.value=W(We),at.uRB.value=W(We+1),at.uF.value=Ue,at.uT.value=t?0:Te,at.uD.value=ne,at.uI.value=ge;let xe=Math.max(0,be-6);if(at.uO.value=De*(.8+.5*Math.min(1,Math.max(0,be-5))-xe*.95),V){V.visible=xe>.001&&!ye;let S=V.material.uniforms;V.visible&&(S.uF.value=xe,S.uT.value=Te,S.uD.value=ne,S.uO.value=De*Math.min(1,xe*2)*(2.3+.35*Math.sin(Te*2.1)),S.uWv.value=t?0:.5+.5*Math.sin(Te*4.6),S.uRB.value=[Math.sin(Te*.5)*.16,Math.sin(Te*.9)*.025,0,0],S.uCy.value=-Se+Math.sin(Te*1.1)*4*R.k,S.uFg.value.copy(K),S.uFS.value=ae,S.uAt.value=T)}at.uCy.value=-Se*Math.min(1,Math.max(0,be-5)),at.uFg.value.copy(K),at.uFS.value=ae*(1-Math.min(1,T*3)),at.uAt.value=T;let Xe=R0[We],Pe=R0[We+1],Ee=Ue*Ue*(3-2*Ue),Re=S=>Xe[S]+(Pe[S]-Xe[S])*Ee,{PW:Ie,PH:Oe,k:P}=R;d.forEach((S,Z)=>{let _e=S.material.uniforms;S.visible=De>.01&&(!ye||Z<2),_e.uT.value=bt*(.5+Z*.06),_e.uT2.value=t?1:Te,_e.uR.value=Ie*Re("R")*(1+Z*.07)*Math.max(.05,ge),_e.uH.value=Oe*Re("h"),_e.uN.value=Re("n"),_e.uX.value=Re("x"),_e.uWv.value=Ie*Re("w"),_e.uG.value=.72+.1*Z,_e.uCy.value=-Se+Oe*Re("y"),_e.uW.value=10*P*(1+Math.min(.8,Math.abs(ue)*3)),_e.uO.value=Re("o")*De}),g.material.uniforms.uT.value=t?0:Te,g.material.uniforms.uO.value=j*(1+me*.9),g.material.uniforms.uHot.value=me}function fe(Te,pe){let Me=(-.32+.64*pe)*Te*1.5,X=Math.hypot(Me,1);return[(Te*.5+.72*Me/X)/Te,-.02+.72/X]}return{build:H,resize:L,frame:J,sun:fe,readBear:Y,bgExtra:c,c1:i,c2:a,c3:n}}var Ey="varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Ay=`uniform float uT;uniform vec4 uW;uniform vec3 uC1;uniform vec3 uC2;uniform vec4 uRp[8];uniform sampler2D tR;uniform vec2 uRS;uniform float uRO;varying vec3 vW;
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
    gl_FragColor=vec4(col,mix(max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45),1.-smoothstep(3000.,11000.,d),uRO));}`,Cy=`uniform float uF;uniform vec3 uCr;uniform float uT;uniform vec3 uC2;varying vec2 vUv;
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
    if(o.a<.004)discard;gl_FragColor=o;}`,Ry="varying vec3 vV;varying float vI;varying float vM;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);vV=m.xyz;vI=fract(float(gl_InstanceID)*.618);vM=position.y;gl_Position=projectionMatrix*m;}",Py=`uniform sampler2D tSky;uniform vec2 uRS;uniform float uT;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vV;varying float vI;varying float vM;
  void main(){vec3 N=normalize(cross(dFdx(vV),dFdy(vV)));vec3 V=normalize(-vV);if(dot(N,V)<0.)N=-N;float f=pow(1.-clamp(dot(N,V),0.,1.),2.5);
    vec2 uv=gl_FragCoord.xy/uRS;vec3 b=vec3(texture2D(tSky,uv+N.xy*.10).r,texture2D(tSky,uv+N.xy*.125).g,texture2D(tSky,uv+N.xy*.15).b);
    vec3 R=reflect(-V,N);float s=pow(max(dot(R,normalize(vec3(-.4,.75,.55))),0.),48.)*2.4+pow(max(dot(R,normalize(vec3(.8,.2,.5))),0.),30.)*1.1+pow(max(dot(R,normalize(vec3(-.8,-.1,.4))),0.),24.)*.7;
    vec3 c=b*b*1.5+mix(uC2,vec3(.85,.96,1.),.6)*(.05+f*.6)+texture2D(tSky,uv-N.xy*.4).rgb*f*.5+vec3(.95,.98,1.)*s+uC1*.06*(.5+.5*sin(vM*.3+vI*20.));
    gl_FragColor=vec4(c,clamp(.32+f*.6+s*.5,0.,.97));}`,Ly=`attribute vec2 st;uniform vec3 uA;uniform vec3 uB;uniform float uSeed;uniform float uW;varying vec2 vS;
  float h(float n){return fract(sin(n*127.1+uSeed*311.7)*43758.5453)-.5;}
  float j(float s,float k,float q){float x=s*k,i=floor(x);return mix(h(i+q),h(i+1.+q),fract(x));}
  vec3 P(float s){float L=length(uB-uA)*sin(3.14159*min(s*1.04,1.))*.26;return mix(uA,uB,s)+(vec3(j(s,9.,0.),j(s,9.,40.),j(s,9.,80.))+.45*vec3(j(s,27.,120.),j(s,27.,160.),j(s,27.,200.)))*L;}
  void main(){vec4 a=modelViewMatrix*vec4(P(st.x),1.),b=modelViewMatrix*vec4(P(st.x+.012),1.);vec2 d=b.xy-a.xy;d/=max(length(d),1e-5);a.xy+=vec2(-d.y,d.x)*st.y*uW*(1.15-st.x*.8);vS=st;gl_Position=projectionMatrix*a;}`,Dy="uniform float uO;uniform vec3 uC2;varying vec2 vS;void main(){float e=abs(vS.y);float k=smoothstep(.2,.02,e)*2.6+pow(1.-e,3.)*.55;gl_FragColor=vec4(mix(uC2*1.6,vec3(1.),smoothstep(.35,.0,e))*k*uO,1.);}",Ny=`uniform sampler2D tDiffuse;uniform sampler2D tB;uniform sampler2D tH;uniform sampler2D tF;uniform float uT;uniform vec3 uSun;uniform float uL;uniform float uAsp;uniform vec4 uBH;uniform vec3 uBC;uniform vec4 uSW[3];uniform float uHz;uniform float uDim;varying vec2 vUv;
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
    vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;c+=(n-.5)*.014;gl_FragColor=vec4(c,1.);}`,Uy=`uniform float uT;uniform float uO;uniform vec3 uC1;uniform vec3 uC2;varying vec2 vUv;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);float R=.12+.2*uO;vec2 w=vec2(cos(a+r*7.-uT*5.),sin(a+r*7.-uT*5.));float n=vn(w*2.6+r*5.-uT*2.)*.6+vn(w*6.-uT*3.)*.4;
    float core=exp(-pow(r/(R*.75),2.)*1.4)*2.4;float shell=exp(-pow((r-R*(.95+.35*n))/.035,2.))*1.5;float arms=pow(n,3.)*smoothstep(1.,.15,r)*smoothstep(0.,.25,r)*1.7;
    float ring=exp(-pow((r-(1.-fract(uT*1.4))*.9)/.03,2.))*smoothstep(1.,.5,r)*.6;vec3 c=vec3(1.)*core+mix(uC2,vec3(1.),.35)*shell+mix(uC1,uC2,n)*arms*1.4+uC2*ring;gl_FragColor=vec4(c*uO*smoothstep(1.,.8,r),1.);}`;function Iy({renderer:r,scene:e,camera:t,bgScene:i,bgCam:a,bgU:n,sky:s,floorU:l,RM:o,still:u,water:c=null,fluid:f=null}){let p={uC1:{value:s.c1},uC2:{value:s.c2}},d=new Le(8,8),g={value:d},y=new Yi(8,8,{type:ir,minFilter:Os,magFilter:ji,generateMipmaps:!0});Object.assign(l,{uRp:{value:Array.from({length:8},()=>new Kt(0,0,-9,0))},tR:{value:y.texture},uRS:g,uRO:{value:0},tW:{value:null},uWB:{value:new Kt(0,0,1,1)},uWPx:{value:new Le(1,1)},uWO:{value:0},uPi:{value:0},uPc:{value:new B(1,1,1)},uFl:{value:0}});let m={on:!u,q:.5,every:2,n:0,w:8,h:8,ts:1},v=new B,M=new ai;function R(K,ae){m.w=K,m.h=ae,d.set(K,ae),y.setSize(Math.max(2,Math.round(K*m.q)),Math.max(2,Math.round(ae*m.q)))}function E(K){if(l.uRO.value=m.on?1:0,!m.on||m.n++%m.every)return;v.copy(t.position),v.z-=1e5,v.project(t);let ae=v.y*.5+.5,ye=K.map(me=>me&&me.visible);K.forEach(me=>{me&&(me.visible=!1)});let ne=r.getRenderTarget(),j=r.autoClear,T=n.uV.value,{x:se,y:ve}=T;y.scissorTest=!0,y.scissor.set(0,0,y.width,Math.min(y.height,Math.ceil(y.height*(ae+.03)))),r.autoClear=!1,r.setRenderTarget(y),r.clear(),T.set(y.width,y.height),d.set(y.width,y.height),n.uH.value=ae,f&&(f.view.material.uniforms.uH.value=ae),m.before&&m.before(!0),r.render(i,a),e.matrixAutoUpdate=!1,e.matrix.copy(o),e.matrixWorldNeedsUpdate=!0,r.render(e,t),e.matrix.copy(M),e.matrixWorldNeedsUpdate=!0,e.updateMatrixWorld(),T.set(se,ve),d.set(m.w,m.h),n.uH.value=-1,f&&(f.view.material.uniforms.uH.value=-1),m.before&&m.before(!1),r.setRenderTarget(ne),r.autoClear=j,K.forEach((me,be)=>{me&&(me.visible=ye[be])})}let D=0,C=0;function x(K,ae,ye=1){if(c&&c.on){c.drop(K,ae,(9+9*ye)*H.k,1.5*ye);return}let ne=performance.now()/1e3;ye<1&&ne-C<.07||(C=ne,l.uRp.value[D++%8].set(K,ae,ne,ye))}let A=130,I=Array.from({length:A},()=>({p:new B,v:new B,r:new B,w:new B,s:new B,age:9,life:0,m:0,hit:!1})),U=null,G=null,V=[],O=null,Y=[],le=0,F=0,H=null,L=null,J=new hr,fe=K=>K(new Xt({transparent:!0,depthWrite:!1,vertexShader:Ry,fragmentShader:Py,uniforms:{tSky:s.bgExtra.tSky,uRS:g,uT:{value:0},...p}}));function Te(K){H=K;let{add:ae,G:ye,M:ne,shell:j,scrGeo:T,PH:se,D:ve,zS:me,k:be}=K,We=ye(new ao(1,0)),Ue=We.attributes.position,at={};for(let Re=0;Re<Ue.count;Re++){let Ie=[Ue.getX(Re),Ue.getY(Re),Ue.getZ(Re)].map(P=>P.toFixed(2)).join(),Oe=at[Ie]||(at[Ie]=[.6+Math.random()*.7,.75+Math.random()*.6,.55+Math.random()*.7]);Ue.setXYZ(Re,Ue.getX(Re)*Oe[0],Ue.getY(Re)*Oe[1],Ue.getZ(Re)*Oe[2])}G=ae(e,new Qo(We,fe(ne),A)),G.instanceMatrix.setUsage(un),G.frustumCulled=!1,G.renderOrder=30,G.visible=!1,I.forEach(Re=>Re.age=Re.life+9),J.scale.setScalar(1e-4),J.updateMatrix();for(let Re=0;Re<A;Re++)G.setMatrixAt(Re,J.matrix);G.instanceMatrix.needsUpdate=!0,O=ne(new Xt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Cy,uniforms:{uF:{value:0},uCr:{value:new B(0,0,9)},uT:{value:0},uC2:p.uC2}}));let bt=new Ke(T,O);bt.position.z=me+2.2*be,bt.renderOrder=17,(K.front||j).add(bt);let W=new Ke(T,O);W.position.z=-ve/2-.5*be,W.rotation.y=Math.PI,W.renderOrder=17,j.add(W),V=[bt,W],U=ae(e,new Ke(ye(new ei(300*be,300*be)),ne(new Xt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Yt,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Uy,uniforms:{uT:{value:0},uO:{value:0},uC1:{value:new ft},uC2:{value:new ft}}})))),U.renderOrder=45,U.visible=!1;let xe=60,Xe=ye(new di),Pe=new Float32Array((xe+1)*4),Ee=[];for(let Re=0;Re<=xe;Re++)Pe.set([Re/xe,-1,Re/xe,1],Re*4),Re<xe&&Ee.push(Re*2,Re*2+1,Re*2+2,Re*2+1,Re*2+3,Re*2+2);Xe.setAttribute("st",new yt(Pe,2)),Xe.setAttribute("position",new yt(new Float32Array((xe+1)*6),3)),Xe.setIndex(Ee),Y=Array.from({length:7},()=>{let Re=ae(e,new Ke(Xe,ne(new Xt({transparent:!0,depthWrite:!1,blending:Yt,side:Hi,vertexShader:Ly,fragmentShader:Dy,uniforms:{uA:{value:new B},uB:{value:new B},uSeed:{value:0},uW:{value:7*be},uO:{value:0},uC2:p.uC2}}))));return Re.frustumCulled=!1,Re.renderOrder=31,Re.visible=!1,Re.userData={t:9,n:0,d:.3,wait:0},Re})}function pe(K,ae,{w:ye=0,h:ne=0,speed:j=600,size:T=[5,17],up:se=120,out:ve=.7,lite:me=!1}={}){if(u||!G)return;let{k:be}=H;me&&(ae=Math.ceil(ae*.35));for(let We=0;We<ae;We++){let Ue=I[le++%A],at=Math.random()*Math.PI*2,bt=Math.random()*2-1,W=Math.sqrt(1-bt*bt);Ue.p.set(K.x+(Math.random()-.5)*ye,K.y+(Math.random()-.5)*ne,K.z+(Math.random()-.5)*20*be),Ue.v.set(W*Math.cos(at)+(ye?(Ue.p.x-K.x)/ye:0),bt*.8+(ne?(Ue.p.y-K.y)/ne:0),W*Math.sin(at)*ve+.25).normalize().multiplyScalar(j*be*(.35+.75*Math.random())),Ue.v.y+=se*be;let xe=(T[0]+(T[1]-T[0])*Math.pow(Math.random(),2.2))*be;Ue.s.set(xe*(.35+Math.random()*.5),xe*(.8+Math.random()*.9),xe*(.2+Math.random()*.35)),Ue.r.set(Math.random()*6.3,Math.random()*6.3,Math.random()*6.3),Ue.w.set((Math.random()-.5)*16,(Math.random()-.5)*16,(Math.random()-.5)*16),Ue.age=0,Ue.life=3.2+Math.random()*2,Ue.hit=!1,Ue.rest=!1}G.visible=!0}function Me(K,ae){if(!G||!G.visible)return;let{k:ye}=H;F=0;let ne=Math.exp(-K*.55);for(let j=0;j<A;j++){let T=I[j];if(T.age>T.life+1.2){T.m&&(J.scale.setScalar(1e-4),J.position.set(0,-9e4,0),J.updateMatrix(),G.setMatrixAt(j,J.matrix),T.m=0);continue}if(F++,T.m=1,T.age+=K,!T.rest){if(m.pull){let be=m.pull,We=be.x-T.p.x,Ue=be.y-T.p.y,at=be.z-T.p.z,bt=We*We+Ue*Ue+at*at,W=be.g/(bt+2500*ye*ye)*K;if(T.v.x+=(We-Ue*.8)*W,T.v.y+=(Ue+We*.8)*W+1150*ye*K,T.v.z+=at*W,bt<900*ye*ye){T.age=T.life+1.3;continue}}T.v.y-=1250*ye*K,T.v.x*=ne,T.v.z*=ne,T.p.addScaledVector(T.v,K),T.r.addScaledVector(T.w,K);let me=ae+T.s.z*.8;if(T.p.y<me&&T.v.y<0){T.p.y=me;let be=-T.v.y;T.hit||(T.hit=!0,x(T.p.x,T.p.z,Math.min(.9,.25+be/1600)),L&&L(be)),be>90*ye?(T.v.y=be*.32,T.v.x*=.7,T.v.z*=.7,T.w.multiplyScalar(.55)):(T.v.y=0,T.v.x*=.9,T.v.z*=.9,T.w.multiplyScalar(.8),Math.abs(T.v.x)+Math.abs(T.v.z)<5&&(T.rest=!0)),T.r.x+=(Math.round(T.r.x/Math.PI-.5)*Math.PI+Math.PI/2-T.r.x)*.3}}let se=Math.min(1,Math.max(0,(T.age-T.life)/1.2)),ve=1-se*se;J.position.copy(T.p),J.rotation.set(T.r.x,T.r.y,T.r.z),J.scale.set(T.s.x*ve,T.s.y*ve,T.s.z*ve*ve+.001),J.updateMatrix(),G.setMatrixAt(j,J.matrix)}G.instanceMatrix.needsUpdate=!0,!F&&(G.visible=!1)}function X(K,ae,ye=.32,ne=0){let j=Y.find(se=>se.userData.t>=se.userData.d);if(!j||u)return;let T=j.material.uniforms;T.uA.value.copy(K),T.uB.value.copy(ae),j.userData.t=-ne,j.userData.d=ye}function ue(K){Y.forEach(ae=>{let ye=ae.userData;if(ye.t>=ye.d){ae.visible=!1;return}ye.t+=K,!(ye.t<0)&&(ae.visible=ye.t<ye.d,ye.n+=K,ye.n>.045&&(ye.n=0,ae.material.uniforms.uSeed.value=Math.random()),ae.material.uniforms.uO.value=(1-ye.t/ye.d)*(.55+.45*Math.random())*1.5)})}function ge(K,ae){if(!O)return;O.uniforms.uF.value=K,O.uniforms.uT.value=ae;let ye=K>.001||O.uniforms.uCr.value.z<1.7;V[0].visible=ye,V[1].visible=K>.001}function De(K,ae){O&&!u&&O.uniforms.uCr.value.set(K,ae,0)}function Se(K,ae,ye,ne){O&&O.uniforms.uCr.value.z<9&&(O.uniforms.uCr.value.z+=K*Math.max(m.ts,.3)),ge(ye,ae),Me(K*m.ts,ne),ue(K)}function Ae(K,ae,ye,ne,j){U&&(U.visible=K>.01,K>.01&&(ne&&(U.material.uniforms.uC1.value.copy(ne),U.material.uniforms.uC2.value.copy(j)),U.position.copy(ae),U.material.uniforms.uO.value=K,U.material.uniforms.uT.value=ye))}return{st:m,ball:Ae,iceMat:fe,resize:R,reflect:E,ripple:x,build:Te,shatter:pe,arc:X,crack:De,frame:Se,set onHit(K){L=K},S:I}}function Oy(r){let e=null,t=null,i=null,a=!1,n=null,s=null,l=null,o=null,u={},c=0,f=0,p=0,d=0,g=[],y=F=>{let H=e.createBuffer(1,e.sampleRate*F,e.sampleRate),L=H.getChannelData(0);for(let J=0;J<L.length;J++)L[J]=Math.random()*2-1;return H};function m(F){e=F||new(r||window.AudioContext||window.webkitAudioContext);let H=e.createDynamicsCompressor();H.threshold.value=-16,H.ratio.value=5,H.attack.value=.004,H.release.value=.18,t=e.createGain(),t.gain.value=F?1.3:1e-4,t.connect(H);let L=e.createWaveShaper(),J=new Float32Array(1025);for(let ue=0;ue<1025;ue++){let ge=ue/512-1;J[ue]=Math.abs(ge)<.6?ge:Math.sign(ge)*(.6+.36*Math.tanh((Math.abs(ge)-.6)/.36))}L.curve=J,H.connect(L),L.connect(e.destination);let fe=2.8,Te=e.createBuffer(2,e.sampleRate*fe,e.sampleRate);for(let ue=0;ue<2;ue++){let ge=Te.getChannelData(ue);for(let De=0;De<ge.length;De++)ge[De]=(Math.random()*2-1)*Math.pow(1-De/ge.length,3)}let pe=e.createConvolver();pe.buffer=Te,i=e.createGain(),i.gain.value=.32,i.connect(pe),pe.connect(t),n=y(2),s=e.createGain(),s.gain.value=.5,s.connect(t),l=e.createGain(),l.connect(s),o=e.createDelay(1),o.delayTime.value=60/E*.75;let Me=e.createGain(),X=e.createBiquadFilter();Me.gain.value=.42,X.frequency.value=2600,o.connect(X),X.connect(Me),Me.connect(o),X.connect(l),f=e.currentTime+.08}let v=(F,H,L,J,fe)=>{F.gain.setValueAtTime(1e-4,H),F.gain.exponentialRampToValueAtTime(fe,H+L),F.gain.exponentialRampToValueAtTime(1e-4,H+L+J)};function M(F,H,L,J,fe,Te,pe,Me=.5,X=0,ue=null){let ge=e.currentTime+X,De=e.createBufferSource(),Se=e.createBiquadFilter(),Ae=e.createGain();De.buffer=n,De.loop=!0,Se.type=F,Se.Q.value=J,Se.frequency.setValueAtTime(H,ge),Se.frequency.exponentialRampToValueAtTime(L,ge+fe+Te),v(Ae,ge,fe,Te,pe),De.connect(Se),Se.connect(Ae),Ae.connect(ue||t),Me&&!ue&&Ae.connect(i),De.start(ge,Math.random()),De.stop(ge+fe+Te+.05)}function R(F,H,L,J,fe,Te="sine",pe=0){let Me=e.currentTime+pe,X=e.createOscillator(),ue=e.createGain();X.type=Te,X.frequency.setValueAtTime(F,Me),X.frequency.exponentialRampToValueAtTime(H,Me+L+J),v(ue,Me,L,J,fe),X.connect(ue),ue.connect(t),ue.connect(i),X.start(Me),X.stop(Me+L+J+.05)}let E=104,D=60/E/4,C=F=>440*Math.pow(2,(F-69)/12),x=[[57,60,64,67,71],[53,57,60,64,67],[48,55,60,64,67],[55,59,62,67,69]],A=[33,29,36,31],I=[0,2,4,3,1,4,2,3,0,3,4,1,2,4,3,2],U=[[0,76],[6,79],[12,83],[24,81],[32,79],[38,76],[48,74],[56,71]];function G(F,H,L,J,fe,Te,pe,Me=1,X=0){let ue=e.createOscillator(),ge=e.createGain(),De=e.createBiquadFilter();ue.type=fe,ue.frequency.value=H,ue.detune.value=X,De.type="lowpass",De.Q.value=Me,De.frequency.setValueAtTime(Te,F),De.frequency.exponentialRampToValueAtTime(Math.max(120,Te*.3),F+L),ge.gain.setValueAtTime(1e-4,F),ge.gain.exponentialRampToValueAtTime(J,F+.006),ge.gain.exponentialRampToValueAtTime(1e-4,F+L),ue.connect(De),De.connect(ge),pe.forEach(Se=>ge.connect(Se)),ue.start(F),ue.stop(F+L+.03)}function V(F,H,L,J){H.forEach((fe,Te)=>[-7,7].forEach(pe=>{let Me=e.createOscillator(),X=e.createGain(),ue=e.createBiquadFilter();Me.type="sawtooth",Me.frequency.value=C(fe),Me.detune.value=pe+Te,ue.type="lowpass",ue.frequency.setValueAtTime(420+500*d,F),ue.frequency.linearRampToValueAtTime(700+1300*d,F+L*.6),ue.frequency.linearRampToValueAtTime(420+400*d,F+L),X.gain.setValueAtTime(1e-4,F),X.gain.linearRampToValueAtTime(J,F+L*.22),X.gain.linearRampToValueAtTime(1e-4,F+L*1.12),Me.connect(ue),ue.connect(X),X.connect(l),X.connect(i),Me.start(F),Me.stop(F+L*1.14)}))}function O(F){let H=p>>4&3,L=p&15,J=x[H],fe=d;if(L||V(F,J,D*16,.021),(fe>.06||!(L&1))&&G(F,C(J[I[L]%5]+12),.22,.05+.025*fe,"triangle",1500+2600*fe+700*Math.sin(p*.13),[l,o],3),fe>.16&&!(L&1)&&G(F,C(A[H]+(L===14?12:0)),D*1.7,.2,"sawtooth",260+420*fe,[l],5),fe>.16&&!(L&3)){let pe=e.createOscillator(),Me=e.createGain();pe.frequency.setValueAtTime(150,F),pe.frequency.exponentialRampToValueAtTime(43,F+.11),Me.gain.setValueAtTime(1e-4,F),Me.gain.exponentialRampToValueAtTime(.62,F+.004),Me.gain.exponentialRampToValueAtTime(1e-4,F+.3),pe.connect(Me),Me.connect(s),pe.start(F),pe.stop(F+.32),l.gain.setValueAtTime(.38,F),l.gain.linearRampToValueAtTime(1,F+D*3),g.push(F),g.length>12&&g.shift()}let Te=F-e.currentTime;fe>.4&&(L&3)===2&&M("highpass",7800,9e3,.7,.001,.05,.075,0,Te,s),fe>.4&&fe<2&&L&1&&M("highpass",9500,9800,.7,.001,.022,.03,0,Te,s),fe>.4&&(L===4||L===12)&&(M("bandpass",1900,1500,.8,.001,.16,.2,0,Te,s),M("highpass",4200,3e3,.5,.001,.09,.08,0,Te,s)),fe>.7&&U.forEach(([pe,Me])=>{pe===(p&63)&&(G(F,C(Me),.9,.075,"sine",5200,[l,o,i]),G(F,C(Me+12),.35,.03,"sine",6e3,[o]))}),p++}function Y(F=.2){if(!e)return;let H=e.currentTime+F;for(f<e.currentTime-.3&&(f=e.currentTime+.05);f<H;)O(f),f+=D}let le={boom(){R(120,30,.005,1.2,.8),M("lowpass",900,80,.6,.005,1,.5)},whoosh(){M("bandpass",260,1500,1.1,.22,.42,.7)},ding(){[880,1318.5,1760].forEach((F,H)=>R(F,F*.998,.004,.7-H*.15,.17/(H+1),"sine",H*.05))},crack(){M("highpass",2600,5200,.8,.001,.09,.5),M("bandpass",3400,1400,4,.001,.16,.4),[2300,3100,4300].forEach((F,H)=>R(F,F*.97,.001,.22,.05,"triangle",.02+H*.03)),R(150,60,.002,.12,.3)},tinkle(){let F=2200+Math.random()*2600;R(F,F*.985,.001,.16+Math.random()*.2,.08)},zap(){M("bandpass",1800,5200,2.5,.002,.2,.8),R(90,60,.002,.18,.24,"sawtooth")},charge(){R(70,420,.5,.5,.14,"sawtooth")},pick(){R(520,1040,.004,.16,.2,"triangle"),R(1560,2080,.004,.22,.09,"sine",.05)},thunder(){M("highpass",3200,900,.6,.001,.12,.75),M("lowpass",1500,60,.5,.004,1.9,.8),R(70,26,.004,1.6,.55);for(let F=0;F<5;F++)M("lowpass",500,90,.7,.01,.25+Math.random()*.3,.3,.5,.15+Math.random()*.9)},far(){M("lowpass",320,50,.6,.35,2.4,.7)},fire(){M("lowpass",380,1500,.8,.1,.9,.4),M("bandpass",900,420,.7,.16,1.1,.2);for(let F=0;F<9;F++)M("highpass",2500,3500,1,.001,.02,.22,.1,.1+Math.random()*1.1)},freeze(){M("highpass",7e3,3400,1.2,.05,.7,.16);for(let F=0;F<9;F++){let H=1700+F*330+Math.random()*160;R(H,H*1.01,.002,.4,.028,"sine",F*.035)}},grav(){R(46,118,.5,.35,.4,"sine"),R(92,30,.3,.8,.22,"sawtooth"),M("bandpass",200,2200,3,.6,.12,.2)},nova(){M("lowpass",7e3,120,.6,.003,1.8,.7),R(210,24,.003,1.9,.7),[523,784,1046,1568].forEach((F,H)=>R(F,F*.5,.003,1.4,.04,"sine",H*.02))},chime(){[1046.5,1318.5,1568,2093,2637].forEach((F,H)=>{R(F,F,.002,.9-H*.1,.075,"sine",H*.055),R(F*2.76,F*2.76,.001,.2,.014,"sine",H*.055)})},splash(){M("bandpass",700,2100,.9,.008,.26,.62),M("highpass",2400,5200,.7,.03,.34,.2)},rise(){R(55,330,2.6,.3,.2,"sawtooth"),M("bandpass",200,5200,1.4,2.7,.2,.22)}};return{toggle(){return e||m(),a=!a,e.resume(),t.gain.cancelScheduledValues(e.currentTime),t.gain.setTargetAtTime(a?1.3:1e-4,e.currentTime,.12),clearInterval(c),a&&(f=e.currentTime+.06,c=setInterval(Y,60)),a},hide(F){e&&(F||!a?e.suspend():e.resume())},level(F){d+=(F-d)*.03},beat(){if(!a||!e)return 0;let F=e.currentTime,H=0;for(let L of g)L<=F&&(H=Math.max(H,Math.exp(-(F-L)*7)));return H},play(F,H=.05){if(!a||!e||!le[F])return;let L=e.currentTime;if(!(L-(u[F]||-9)<H)){u[F]=L;try{le[F]()}catch{}}},_test(F,H,L,J){for(m(F),d=H,a=!0;f<L;)O(f),f+=D;J&&le[J]()}}}var P0="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",vn=14,L0=`uniform int uN;uniform vec4 uS[${vn}];uniform vec4 uC[${vn}];uniform float uAsp;uniform float uRad;
  vec4 splats(vec2 u){vec4 o=vec4(0.);for(int i=0;i<${vn};i++){if(i>=uN)break;vec2 d=(u-uS[i].xy)*vec2(uAsp,1.);o+=uC[i]*exp(-dot(d,d)/(uS[i].z*uS[i].z*uRad));}return o;}`;function Fy({renderer:r,bgCam:e,asp:t}){let i={type:ir,minFilter:ji,magFilter:ji,depthBuffer:!1},a=()=>new Yi(8,8,i),n=()=>{let pe=a(),Me=a();return{get r(){return pe.texture},get w(){return Me},get a(){return pe},swap(){let X=pe;pe=Me,Me=X},size(X,ue){pe.setSize(X,ue),Me.setSize(X,ue)}}},s=n(),l=n(),o=n(),u=a(),c=a(),f=new Le,p={value:t},d=new Ys,g=new Ke(new ei(2,2));g.frustumCulled=!1,d.add(g);let y=(pe,Me)=>new Xt({depthTest:!1,depthWrite:!1,uniforms:{uPx:{value:f},uAsp:p,...Me},vertexShader:P0,fragmentShader:"varying vec2 vUv;uniform vec2 uPx;"+pe}),m=Array.from({length:vn},()=>new Kt),v=Array.from({length:vn},()=>new Kt),M=Array.from({length:vn},()=>new Kt),R=(pe,Me)=>`float L=texture2D(${pe},vUv-vec2(uPx.x,0.)).${Me},R=texture2D(${pe},vUv+vec2(uPx.x,0.)).${Me},B=texture2D(${pe},vUv-vec2(0.,uPx.y)).${Me},T=texture2D(${pe},vUv+vec2(0.,uPx.y)).${Me};`,E=y("uniform sampler2D tV;void main(){float L=texture2D(tV,vUv-vec2(uPx.x,0.)).y,R=texture2D(tV,vUv+vec2(uPx.x,0.)).y,B=texture2D(tV,vUv-vec2(0.,uPx.y)).x,T=texture2D(tV,vUv+vec2(0.,uPx.y)).x;gl_FragColor=vec4(.5*(R-L-T+B),0.,0.,1.);}",{tV:{value:null}}),D=y(`uniform sampler2D tV;uniform sampler2D tC;uniform sampler2D tD;uniform float uDt;uniform vec3 uBu;uniform float uCu;uniform vec2 uUp;${L0}
    void main(){vec2 c=vUv-uDt*texture2D(tV,vUv).xy/vec2(uAsp,1.);vec2 v=texture2D(tV,c).xy;${R("tC","x")}float C=texture2D(tC,vUv).x;
      vec2 f=vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=uCu*C;f.y*=-1.;v+=f*uDt;vec4 d=texture2D(tD,vUv);v+=uUp*(d.a*uBu.x+dot(d.rgb,vec3(.33))*uBu.y)*uDt;
      v=clamp(v/(1.+uBu.z*uDt)+splats(vUv).xy,-7.,7.);gl_FragColor=vec4(v,0.,1.);}`,{tV:{value:null},tC:{value:null},tD:{value:null},uDt:{value:0},uBu:{value:null},uCu:{value:10},uUp:{value:new Le(0,1)},uN:{value:0},uS:{value:m},uC:{value:v},uRad:{value:1}}),C=y("uniform sampler2D tV;void main(){float L=texture2D(tV,vUv-vec2(uPx.x,0.)).x,R=texture2D(tV,vUv+vec2(uPx.x,0.)).x,B=texture2D(tV,vUv-vec2(0.,uPx.y)).y,T=texture2D(tV,vUv+vec2(0.,uPx.y)).y;gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}",{tV:{value:null}}),x=y(`uniform sampler2D tP;uniform sampler2D tD;uniform float uM;void main(){${R("tP","x")}gl_FragColor=vec4(((L+R+B+T)*uM-texture2D(tD,vUv).x)*.25,0.,0.,1.);}`,{tP:{value:null},tD:{value:null},uM:{value:1}}),A=y(`uniform sampler2D tP;uniform sampler2D tV;void main(){${R("tP","x")}gl_FragColor=vec4(texture2D(tV,vUv).xy-vec2(R-L,T-B)*.9,0.,1.);}`,{tP:{value:null},tV:{value:null}}),I=y(`uniform sampler2D tV;uniform sampler2D tD;uniform float uDt;uniform vec2 uDs;${L0}
    void main(){vec4 d=texture2D(tD,vUv-uDt*texture2D(tV,vUv).xy/vec2(uAsp,1.));d.rgb/=1.+uDs.x*uDt;d.a=max(0.,d.a/(1.+uDs.y*uDt)-uDt*.1);gl_FragColor=min(d+splats(vUv),vec4(3.5));}`,{tV:{value:null},tD:{value:null},uDt:{value:0},uDs:{value:new Le(1,2.7)},uN:{value:0},uS:{value:m},uC:{value:M},uRad:{value:1}});D.uniforms.uBu.value=new Kt(3.2,0,.55);let U=new Ke(new ei(2,2),new Xt({transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,vertexShader:P0,uniforms:{tD:{value:null},uPx:{value:new Le},uO:{value:1},uH:{value:-1},uT:{value:0},uAs:p},fragmentShader:`varying vec2 vUv;uniform sampler2D tD;uniform vec2 uPx;uniform float uO;uniform float uH;uniform float uT;uniform float uAs;
    float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
    void main(){vec2 u=vUv;if(uH>=0.)u.y=2.*uH-u.y;if(u.y>1.||u.y<0.)discard;vec4 d=texture2D(tD,u);float s=d.r+d.g+d.b+d.a;if(s<.004)discard;
      vec3 w=vec3(.34);float l0=dot(d.rgb,w),l=dot(texture2D(tD,u-vec2(uPx.x,0.)).rgb,w),r=dot(texture2D(tD,u+vec2(uPx.x,0.)).rgb,w),b=dot(texture2D(tD,u-vec2(0.,uPx.y)).rgb,w),t=dot(texture2D(tD,u+vec2(0.,uPx.y)).rgb,w);
      vec3 n=normalize(vec3(l-r,b-t,.16));float lit=clamp(dot(n,normalize(vec3(-.4,.6,.7)))*1.15,.35,1.25);
      float h=d.a;if(h>.02){vec2 q=u*vec2(uAs,1.)*9.+n.xy*.8-vec2(0.,uT*2.6);float tb=vn(q+vn(q*1.7+uT)*1.3)*.62+vn(q*2.7-vec2(0.,uT*2.))*.38;h=min(h*(.34+1.32*tb*tb+.35*tb),2.5);}vec3 f=vec3(.5,.028,.002)*smoothstep(.02,.3,h)+vec3(.62,.17,.008)*smoothstep(.22,.85,h)+vec3(.3,.34,.05)*smoothstep(.85,2.,h)+vec3(.14,.3,.24)*smoothstep(2.1,3.4,h);float al=clamp(.82*smoothstep(.06,.8,h)+.3*min(1.,l0*1.2),0.,.88);
      vec3 m=d.rgb/(1.+.55*max(d.r,max(d.g,d.b)));gl_FragColor=vec4((m*m*.6+m*.22)*lit*uO+f*uO,al*uO);}`}));U.frustumCulled=!1,U.renderOrder=48,U.visible=!1;let G=[],V=0,O=!0,Y=128,le=400,F=!1;function H(pe,Me=1){p.value=pe,Y=Math.round(128*Me),le=Math.round(420*Me);let X=(ue,ge)=>Math.max(ge,Math.round(ue*pe));s.size(X(Y,40),Y),o.size(X(Y,40),Y),u.setSize(X(Y,40),Y),c.setSize(X(Y,40),Y),l.size(X(le,120),le),U.material.uniforms.uPx.value.set(1.5/l.a.width,1.5/l.a.height),V=0}H(t);let L=(pe,Me)=>{g.material=pe,r.setRenderTarget(Me),r.render(d,e)};function J(pe,Me,X,ue,ge,De=0,Se=.035){O&&(G.length>=vn*2&&G.shift(),G.push([pe,Me,X,ue,ge,De,Se]))}function fe(pe,Me,X,ue,ge=0,De=8,Se=.05){for(let Ae=0;Ae<De;Ae++){let K=Ae/De*6.283+Math.random()*.5;J(pe+Math.cos(K)*Se*.5/p.value,Me+Math.sin(K)*Se*.5,Math.cos(K)*X,Math.sin(K)*X,Array.isArray(ue[0])?ue[Ae%ue.length]:ue,ge,Se)}}function Te(pe){if(!O){U.visible=!1;return}let Me=Math.min(vn,G.length);if(Me?V=1:V-=pe*.22,V<=0){if(F){F=!1;let De=r.getClearAlpha();r.setClearAlpha(0),[s,l,o].forEach(Se=>{for(let Ae=0;Ae<2;Ae++)r.setRenderTarget(Se.w),r.clear(),Se.swap()}),r.setClearAlpha(De),r.setRenderTarget(null)}U.visible=!1;return}F=!0,pe=Math.min(.033,Math.max(.006,pe));for(let De=0;De<Me;De++){let[Se,Ae,K,ae,ye,ne,j]=G.shift();m[De].set(Se,Ae,j,0),v[De].set(K,ae,0,0),M[De].set(ye[0],ye[1],ye[2],ne)}let X=r.getRenderTarget(),ue=r.autoClear;r.autoClear=!1,f.set(1/s.a.width,1/s.a.height),E.uniforms.tV.value=s.r,L(E,u);let ge=D.uniforms;ge.tV.value=s.r,ge.tC.value=u.texture,ge.tD.value=l.r,ge.uDt.value=pe,ge.uN.value=Me,L(D,s.w),s.swap(),C.uniforms.tV.value=s.r,L(C,c),ge=x.uniforms,ge.tD.value=c.texture;for(let De=0;De<9;De++)ge.uM.value=De?1:.8,ge.tP.value=o.r,L(x,o.w),o.swap();A.uniforms.tP.value=o.r,A.uniforms.tV.value=s.r,L(A,s.w),s.swap(),ge=I.uniforms,ge.tV.value=s.r,ge.tD.value=l.r,ge.uDt.value=pe,ge.uN.value=Me,L(I,l.w),l.swap(),r.setRenderTarget(X),r.autoClear=ue,U.visible=!0,U.material.uniforms.uT.value=(U.material.uniforms.uT.value+pe)%500,U.material.uniforms.tD.value=l.r,U.material.uniforms.uO.value=Math.min(1,V*3)}return{add:J,blast:fe,step:Te,size:H,view:U,get vel(){return s.r},get dye(){return l.r},get active(){return O&&V>0},set on(pe){O=pe,!pe&&(V=0,U.visible=!1)},get on(){return O},up(pe,Me){D.uniforms.uUp.value.set(pe,Me)},mood(pe,Me,X){D.uniforms.uBu.value.set(pe,Me,.55),I.uniforms.uDs.value.x=X}}}var mo=12;function zy({renderer:r,bgCam:e}){let t=()=>new Yi(8,8,{type:ir,minFilter:ji,magFilter:ji,depthBuffer:!1}),i=t(),a=t(),n=0,s=!0,l=[],o=Array.from({length:mo},()=>new Kt),u=Array.from({length:mo},()=>new Kt),c={tS:{value:null},uPx:{value:new Le},uB:{value:new Kt(0,0,1,1)},uD:{value:o},uE:{value:u},uN:{value:0},uM:{value:.001},uCell:{value:4},uKeep:{value:.994},uSd:{value:0}},f=new Xt({depthTest:!1,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tS;uniform vec2 uPx;uniform vec4 uB;uniform vec4 uD[${mo}];uniform vec4 uE[${mo}];uniform int uN;uniform float uM;uniform float uCell;uniform float uKeep;uniform float uSd;
    float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    void main(){vec2 P=uB.xy+vUv*uB.zw;vec4 s=texture2D(tS,vUv),l=texture2D(tS,vUv-vec2(uPx.x,0.)),r=texture2D(tS,vUv+vec2(uPx.x,0.)),d=texture2D(tS,vUv-vec2(0.,uPx.y)),t=texture2D(tS,vUv+vec2(0.,uPx.y));
      float ic=smoothstep(0.,.2,s.b);float v=(s.g+((l.r+r.r+d.r+t.r)*.25-s.r)*.92)*(.989-.3*ic);float h=(s.r+v)*(.9985-.15*ic);
      float go=step(.5,h2(floor(vUv/uPx)*.0173+uSd));float z=max(s.b,go*max(max(l.b,r.b),max(d.b,t.b))-.010-.05*h2(floor(P/(uCell*2.6))));z=max(0.,z-uM);                                        // ice runs outwards with a ragged edge, then melts back
      float q=mix(s.a,(l.a+r.a+d.a+t.a)*.25,.4)*uKeep;
      for(int i=0;i<${mo};i++){if(i>=uN)break;vec2 e=P-uD[i].xy;float g=exp(-dot(e,e)/(uD[i].z*uD[i].z));h-=uD[i].w*g;z=max(z,uE[i].x*step(.45,g));q=max(q,uE[i].y*g);z*=1.-uE[i].z*g;}
      vec2 ed=min(vUv,1.-vUv);h*=mix(.9,1.,smoothstep(0.,.06,min(ed.x,ed.y)));gl_FragColor=vec4(clamp(h,-6.,6.),clamp(v,-6.,6.),min(z,2.),min(q,2.));}`}),p=new Ys,d=new Ke(new ei(2,2),f);d.frustumCulled=!1,p.add(d);function g(M,R){let E=-R,D=-720*M,C=2*R,x=1250*M,A=4.4*M,I=Math.min(420,Math.round(C/A)),U=Math.round(x/A);i.setSize(I,U),a.setSize(I,U),c.uPx.value.set(1/I,1/U),c.uB.value.set(E,D,C,x),c.uCell.value=A,y()}function y(){let M=r.getRenderTarget(),R=r.getClearAlpha();r.setClearAlpha(0),[i,a].forEach(E=>{r.setRenderTarget(E),r.clear()}),r.setClearAlpha(R),r.setRenderTarget(M)}function m(M,R,E,D,C=0,x=0,A=0){s&&(l.length>40&&l.shift(),l.push([M,R,E,D,C,x,A]))}function v(M){if(!s)return;n=Math.min(n+M,.03333333333333333);let R=r.getRenderTarget(),E=r.autoClear;for(r.autoClear=!1;n>=.008;){n-=.008333333333333333;let D=Math.min(mo,l.length);for(let x=0;x<D;x++){let[A,I,U,G,V,O,Y]=l.shift();o[x].set(A,I,U,G),u[x].set(V,O,Y,0)}c.uSd.value=Math.random()*7,c.uN.value=D,c.tS.value=i.texture,r.setRenderTarget(a),r.render(p,e);let C=i;i=a,a=C}r.setRenderTarget(R),r.autoClear=E}return{build:g,drop:m,step:v,clear:y,get tex(){return i.texture},box:c.uB.value,px:c.uPx.value,melt(M){c.uM.value=M},get on(){return s},set on(M){s=M}}}var xn=64,Fc=5,go=20,By=xn+Fc*go;function ky({scene:r,col:e,count:t=7}){let i=[],a=[],n=(y,m)=>{for(let v=0;v<m-1;v++){let M=(y+v)*2;a.push(M,M+1,M+2,M+1,M+3,M+2)}};n(0,xn);for(let y=0;y<Fc;y++)n(xn+y*go,go);for(let y=0;y<t;y++){let m=new di,v=(C,x)=>{let A=new yt(new Float32Array(By*2*x),x);return A.setUsage(un),m.setAttribute(C,A),A},M=v("position",3),R=v("nx",3),E=v("st",3);m.setIndex(a);let D=new Ke(m,new Xt({transparent:!0,depthWrite:!1,blending:Yt,side:Hi,uniforms:{uO:{value:0},uP:{value:0},uW:{value:6},uC:{value:e}},vertexShader:"attribute vec3 nx;attribute vec3 st;uniform float uW;varying vec3 vS;void main(){vec4 a=modelViewMatrix*vec4(position,1.),b=modelViewMatrix*vec4(nx,1.);vec2 d=b.xy-a.xy;d/=max(length(d),1e-5);a.xy+=vec2(-d.y,d.x)*st.y*uW*st.z;vS=st;gl_Position=projectionMatrix*a;}",fragmentShader:"uniform float uO;uniform float uP;uniform vec3 uC;varying vec3 vS;void main(){if(vS.x>uP)discard;float e=abs(vS.y);float c=smoothstep(.22,.03,e);float g=pow(max(0.,1.-e),2.6);gl_FragColor=vec4((vec3(1.)*c*2.6+mix(uC,vec3(.8,.88,1.),.35)*g*.75)*uO*min(1.,.35+vS.z*.65),1.);}"}));D.frustumCulled=!1,D.renderOrder=32,D.visible=!1,r.add(D),i.push({m:D,p:M,q:R,s:E,t:9,d:.5,n:0,a:new B,b:new B,hit:null,w:1})}let s=()=>new B,l=Array.from({length:xn+1},s),o=s(),u=s(),c=s();function f(y,m,v,M,R){R[0].copy(y),R[v].copy(m);for(let E=v;E>1;E>>=1)for(let D=0;D<v;D+=E){let C=R[D],x=R[D+E],A=R[D+(E>>1)],I=C.distanceTo(x)*M;A.addVectors(C,x).multiplyScalar(.5),A.x+=(Math.random()-.5)*I,A.y+=(Math.random()-.5)*I*.5,A.z+=(Math.random()-.5)*I*.6}}function p(y,m,v,M,R,E,D,C){let x=y.p.array,A=y.q.array,I=y.s.array;for(let U=0;U<v;U++){let G=M[U],V=M[U+1]||M[U],O=V===G?M[U-1]:G,Y=U/(v-1),le=D+(C-D)*Y;for(let F=0;F<2;F++){let H=(m+U)*2+F,L=H*3;x[L]=G.x,x[L+1]=G.y,x[L+2]=G.z,A[L]=G.x+V.x-O.x,A[L+1]=G.y+V.y-O.y,A[L+2]=G.z+V.z-O.z,I[L]=R+(E-R)*Y,I[L+1]=F?1:-1,I[L+2]=le}}}let d=Array.from({length:17},s);function g(y){f(y.a,y.b,xn,.3,l);let m=y.a.distanceTo(y.b);p(y,0,xn,l,0,1,y.w,y.w*.6);for(let v=0;v<Fc;v++){let M=6+(Math.random()*44|0),R=m*(.14+Math.random()*.3);o.subVectors(l[M+2],l[M]).normalize(),u.set((Math.random()-.5)*2.2,(Math.random()-.6)*.8,Math.random()-.5).add(o).normalize().multiplyScalar(R),f(l[M],c.addVectors(l[M],u),16,.34,d);let E=M/xn,D=d.slice(0,17);for(;D.length<go;)D.push(d[16]);p(y,xn+v*go,go,D,E,Math.min(1,E+.3),y.w*.5,.05)}y.p.needsUpdate=y.q.needsUpdate=y.s.needsUpdate=!0}return{strike(y,m,{w:v=1,width:M=7,d:R=.5,hit:E=null,lead:D=.07}={}){let C=i.find(x=>x.t>=x.d)||i[0];C.a.copy(y),C.b.copy(m),C.t=0,C.d=R,C.n=0,C.hit=E,C.lead=D,C.w=v,C.m.material.uniforms.uW.value=M,g(C)},step(y){for(let m of i){if(m.t>=m.d){m.m.visible=!1;continue}m.t+=y,m.m.visible=!0;let v=m.m.material.uniforms,M=m.lead;if(m.t<M){v.uP.value=m.t/M,v.uO.value=.45;continue}if(m.hit){let E=m.hit;m.hit=null,E()}v.uP.value=2,m.n+=y,m.n>.055&&m.t<m.d*.6&&(m.n=0,g(m));let R=(m.t-M)/(m.d-M);v.uO.value=Math.pow(1-Math.min(1,R),1.3)*(R<.55?.55+.65*Math.random():.5)*1.7}},list:i}}function Vy({G:r,M:e,MAT:t,shell:i,front:a,k:n,PW:s,PH:l,D:o,BS:u,RAD:c,zS:f,rrShape:p,scrGeo:d,mkC:g,ctex:y,snowflake:m}){let v=7,M=()=>(v=v*16807%2147483647,v/2147483647);function R(xe,Xe){let Pe=Math.round(256*Xe/xe),[Ee,Re]=g(256,Pe),[Ie,Oe]=g(256,Pe);Re.fillStyle="#0c3b36",Re.fillRect(0,0,256,Pe),Oe.fillStyle="#000",Oe.fillRect(0,0,256,Pe);for(let P=0;P<60;P++)Re.fillStyle=`rgba(20,90,84,${.05+M()*.1})`,Re.fillRect(M()*256,M()*Pe,20+M()*90,10+M()*60);for(let P=0;P<74;P++){let S=Math.round(M()*32)*8,Z=Math.round(M()*Pe/8)*8;Re.beginPath(),Oe.beginPath(),Re.moveTo(S,Z),Oe.moveTo(S,Z);for(let _e=0;_e<4;_e++){let he=(2+Math.floor(M()*9))*8*(M()<.5?-1:1),nt=M();nt<.42?S+=he:nt<.84?Z+=he:(S+=he*.5,Z+=Math.abs(he)*.5),Re.lineTo(S,Z),Oe.lineTo(S,Z)}Re.strokeStyle=`rgba(214,170,82,${.45+M()*.5})`,Re.lineWidth=Oe.lineWidth=M()<.2?3:1.6,Re.stroke(),Oe.strokeStyle="#fff",Oe.stroke(),Re.fillStyle="#e6c275",Re.beginPath(),Re.arc(S,Z,3.2,0,7),Re.fill()}for(let P=0;P<46;P++){let S=M()*256,Z=M()*Pe,_e=5+M()*8,he=M()<.5;Re.fillStyle="#cfd3da",Re.fillRect(S,Z,he?_e*1.9:_e,he?_e:_e*1.9),Re.fillStyle="#2a2d33",Re.fillRect(S+(he?_e*.45:0),Z+(he?0:_e*.45),_e,_e)}return Re.strokeStyle="#caa14a",Re.lineWidth=5,Re.strokeRect(3,3,250,Pe-6),[y(Ee),y(Ie,!1)]}let E=(xe,Xe)=>e(new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{t:{value:xe},uT:{value:0},uO:{value:0},uK:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D t;uniform float uT;uniform float uO;uniform float uK;varying vec2 vUv;void main(){float m=texture2D(t,vUv).r;float a=pow(fract(vUv.y*${Xe}+vUv.x*1.3-uT*.55),7.)+pow(fract(vUv.y*-1.4+vUv.x*2.1-uT*.38+.4),9.);gl_FragColor=vec4(mix(vec3(.15,.9,1.),vec3(1.,.95,.8),a*.4)*m*(.22+a*2.6)*uO*uK,1.);}`})),D=[],C=[],x=new cr;i.add(x),x.visible=!1;let A=xe=>e(new Ki(xe)),I=(xe,Xe,Pe,Ee,Re,Ie)=>{let Oe=new cr;Oe.position.set(Pe*n,Ee*n,f),x.add(Oe);let P={name:xe,say:Xe,g:Oe,lift:Re,delay:Ie,hop:0,hv:0,hit:[]};return D.push(P),P},U=(xe,Xe,Pe,Ee,Re,Ie=0,Oe=2)=>{let P=new Ke(r(new gl(Xe*n,Pe*n,Ee*n,3,Math.min(Oe,Ee*.45)*n)),Re);return P.position.z=Ie*n,xe.g.add(P),xe.hit.push(P),P},G=(xe,Xe,Pe,Ee,Re,Ie=256,Oe=0,P=0)=>{let[S,Z]=g(Ie,Math.round(Ie*Pe/Xe));Re(Z,S.width,S.height);let _e=new Ke(r(new ei(Xe*n,Pe*n)),e(new Ki({map:e(y(S)),transparent:!0,roughness:.5,metalness:.1,depthWrite:!1})));return _e.position.set(Oe*n,P*n,Ee*n),_e.renderOrder=1,xe.g.add(_e),_e},V=A({color:1316379,roughness:.42,metalness:.35}),O=A({color:658191,roughness:.25,metalness:.5}),Y=A({color:11120571,roughness:.24,metalness:1}),le=A({color:14199118,roughness:.3,metalness:1}),[F,H]=g(256,530);H.fillStyle="#15171d",H.fillRect(0,0,256,530);for(let xe=0;xe<530;xe+=2)H.fillStyle=`rgba(255,255,255,${.012+M()*.02})`,H.fillRect(0,xe,256,1);H.strokeStyle="rgba(160,170,190,.35)",H.lineWidth=3,[[14,60,108,118],[134,30,108,104],[14,190,108,266],[134,146,108,294],[14,468,108,50],[134,468,108,50]].forEach(([xe,Xe,Pe,Ee])=>{H.beginPath(),H.roundRect(xe,Xe,Pe,Ee,12),H.stroke()}),[[16,40],[240,18],[16,180],[128,180],[240,142],[16,462],[128,462],[240,462]].forEach(([xe,Xe])=>{H.fillStyle="#8d94a3",H.beginPath(),H.arc(xe,Xe,5,0,7),H.fill(),H.fillStyle="#1c1e24",H.fillRect(xe-3,Xe-.8,6,1.6)});let L=new Ke(d,e(new Ki({map:e(y(F)),roughness:.55,metalness:.6})));L.position.z=f+.05*n,x.add(L);let J=I("Battery","That's the battery!",-38,-22,20,.06);U(J,68,176,4.2,V,2.2,1.6),G(J,60,150,4.5,(xe,Xe,Pe)=>{xe.fillStyle="#1b1e26",xe.fillRect(0,0,Xe,Pe),xe.strokeStyle="#5d6679",xe.lineWidth=3,xe.strokeRect(8,8,Xe-16,Pe-16),m(xe,Xe/2,Pe*.26,46,"#dfe8ff",8),xe.fillStyle="#e8edff",xe.font="800 44px Inter, Arial, sans-serif",xe.textAlign="center",xe.fillText("ICE",Xe/2,Pe*.47),xe.font="600 20px Inter, Arial, sans-serif",xe.fillStyle="#98a3bd",xe.fillText("BATTERY",Xe/2,Pe*.53),xe.font="800 60px Inter, Arial, sans-serif",xe.fillText("+",Xe*.26,Pe*.92),xe.fillText("\u2212",Xe*.74,Pe*.92)});let fe=[0,1,2,3,4].map(xe=>{let Xe=new Ke(r(new ei(38*n,8*n)),e(new si({color:3797152,transparent:!0,opacity:.1,blending:Yt,depthWrite:!1})));return Xe.position.set(0,(-46+xe*11)*n,4.8*n),Xe.renderOrder=2,J.g.add(Xe),Xe});J.hit.push(...fe);let[Te,pe]=R(68,188),Me=I("Circuit board","Signals running! That's the board.",38,-16,40,.14);e(Te),e(pe),U(Me,68,188,1.5,A({color:731944,roughness:.5,metalness:.3}),.8,.6);let X=(xe,Xe,Pe,Ee,Re,Ie)=>{let Oe=new Ke(r(new ei(Xe*n,Pe*n)),A({map:Ee,roughness:.4,metalness:.45}));Oe.position.z=1.62*n,xe.g.add(Oe),xe.hit.push(Oe);let P=new Ke(Oe.geometry,E(Re,Ie));P.position.z=1.8*n,P.renderOrder=2,xe.g.add(P),C.push(P.material)};X(Me,68,188,Te,pe,"3.");let ue=U(Me,32,32,2.6,O,2.8,1);ue.position.y=34*n,G(Me,28,28,4.25,(xe,Xe,Pe)=>{let Ee=xe.createLinearGradient(0,0,Xe,Pe);Ee.addColorStop(0,"#2a2f3c"),Ee.addColorStop(1,"#10131b"),xe.fillStyle=Ee,xe.fillRect(0,0,Xe,Pe),m(xe,Xe/2,Pe*.42,62,"#bfefff",10),xe.fillStyle="#dff6ff",xe.font="800 46px Inter, Arial, sans-serif",xe.textAlign="center",xe.fillText("ICE",Xe/2,Pe*.9)},256,0,34),[[-16,-8,22,26],[16,-10,24,22],[-14,-46,26,30],[18,-48,18,34],[0,74,46,16]].forEach(([xe,Xe,Pe,Ee])=>{let Re=U(Me,Pe,Ee,1.9,M()<.35?Y:O,2.5,.8);Re.position.x=xe*n,Re.position.y=Xe*n});let ge=new Ke(r(new ei(74*n,74*n)),e(new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uO:{value:0},uT:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uO;uniform float uT;varying vec2 vUv;void main(){vec2 p=abs(vUv-.5)*2.;float d=max(p.x,p.y);float r=fract(uT*.7);float a=exp(-pow((d-.42)/.035,2.))*.9+exp(-pow((d-.42-r*.55)/.04,2.))*(1.-r)*.8+exp(-max(d-.42,0.)*7.)*.22*step(.42,d);gl_FragColor=vec4(vec3(.25,.85,1.)*a*uO,1.);}"})));ge.position.set(0,34*n,2.1*n),ge.renderOrder=3,Me.g.add(ge);let[De,Se]=R(68,78),Ae=I("Radio board","Ooh, more chips!",-38,112,34,.1);e(De),e(Se),U(Ae,68,78,1.5,A({color:731944,roughness:.5,metalness:.3}),.8,.6),X(Ae,68,78,De,Se,"2."),[[-14,14,28,26],[18,16,18,20],[6,-20,42,18]].forEach(([xe,Xe,Pe,Ee],Re)=>{let Ie=U(Ae,Pe,Ee,2,Re===2?Y:O,2.5,.8);Ie.position.x=xe*n,Ie.position.y=Xe*n});let K=I("Cameras","Say cheese! Those are the cameras.",38,131,54,.2);U(K,62,62,3,V,1.4,1.4),[[13,13],[-14,13],[13,-14]].forEach(([xe,Xe])=>{let Pe=new Ke(r(new da(11*n,12*n,8*n,40)),Y);Pe.rotation.x=Math.PI/2,Pe.position.set(xe*n,Xe*n,6*n),K.g.add(Pe),K.hit.push(Pe);let Ee=new Ke(r(new Ha(8.6*n,36)),t.lensGlass);Ee.position.set(xe*n,Xe*n,10.1*n),K.g.add(Ee)});let ae=I("Vibration motor","Bzzz! That one shakes the phone.",-38,-140,28,.02);U(ae,64,34,4.8,Y,2.5,1.6),G(ae,34,14,5,(xe,Xe,Pe)=>{xe.fillStyle="#7d8594",xe.font="700 90px Inter, Arial, sans-serif",xe.textAlign="center",xe.fillText("BZZZ",Xe/2,Pe*.78)});let ye=I("Speaker","La la la! That's the speaker.",38,-140,30,.04);U(ye,64,34,4.4,V,2.3,1.6),G(ye,50,22,4.6,(xe,Xe,Pe)=>{for(let Ee=0;Ee<5;Ee++)for(let Re=0;Re<13;Re++)xe.fillStyle="#04050a",xe.beginPath(),xe.arc(12+Re*19,12+Ee*21,6,0,7),xe.fill(),xe.strokeStyle="#5b6374",xe.lineWidth=1.5,xe.stroke()});let[ne,j]=g(64,128);j.fillStyle="#b5651d",j.fillRect(0,0,64,128);for(let xe=5;xe<64;xe+=7)j.fillStyle="#f0c27a",j.fillRect(xe,0,3,128);let T=A({map:e(y(ne)),roughness:.4,metalness:.4,side:Hi,emissive:3807748}),se=r(new ei(13*n,1));se.translate(0,.5,0);let ve=[[8,62],[-20,-114]].map(([xe,Xe])=>{let Pe=new Ke(se,T);return Pe.rotation.x=Math.PI/2,Pe.position.set(xe*n,Xe*n,f),x.add(Pe),Pe}),me=new Ke(r(new Eu(24*n,54*n,96,1)),e(new Xt({side:Hi,transparent:!0,uniforms:{uT:{value:0},uO:{value:0},uK:{value:n}},vertexShader:"varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uT;uniform float uO;uniform float uK;varying vec2 vP;void main(){float r=length(vP)/uK,a=atan(vP.y,vP.x);float w=abs(sin(r*1.75));float s=pow(abs(cos(a-.7)),14.)+.6*pow(abs(cos(a+.9)),20.);vec3 c=vec3(.62,.27,.12)*(.25+.55*w)+vec3(1.,.74,.5)*s*w*.9;float p=exp(-pow((r-24.-30.*fract(uT*.8))/2.2,2.));c+=vec3(.3,.9,1.)*p*.9;gl_FragColor=vec4(c,uO*smoothstep(.0,.25,w));}"})));i.add(me),me.position.y=-6*n,me.visible=!1;let be=r(new ns(p(s-5*n,l-5*n,c-2*n),{depth:.8*n,bevelEnabled:!0,bevelThickness:.5*n,bevelSize:.5*n,bevelSegments:2,curveSegments:12})),We=new Ke(be,t.backGlass);i.add(We),We.visible=!1;let Ue=new Ke(r(new ns(p(s-2*u,l-2*u,c-u),{depth:1.5*n,bevelEnabled:!1,curveSegments:14})),A({color:658192,roughness:.22,metalness:.5}));Ue.position.z=f-1.55*n,a.add(Ue),Ue.visible=!1;let at=xe=>{xe=Math.min(1,Math.max(0,xe));let Xe=1.25;return 1+(Xe+1)*(xe-1)**3+Xe*(xe-1)**2},bt=0;function W(xe,Xe,Pe){let Ee=xe>.004;x.visible=me.visible=We.visible=Ue.visible=Ee;let Re=Ee?at(xe*1.25-.25)*132*n*Math.min(1,xe*6):0;return a.position.z=Math.max(0,Re),Ee&&(bt=Math.max(0,bt-Pe*.7),D.forEach(Ie=>{let Oe=Math.max(0,at(xe*1.3-Ie.delay));Ie.hv+=(-90*Ie.hop-9*Ie.hv)*Pe,Ie.hop+=Ie.hv*Pe,Ie.g.position.z=f+(.3+Ie.lift*Oe+Ie.hop)*n,Ie.g.rotation.z=Ie.hop*.004}),fe.forEach((Ie,Oe)=>{Ie.material.opacity=xe*(.12+.75*Math.max(0,Math.min(1,Xe*1.1%1.7*4-Oe))*(1+bt))}),C.forEach(Ie=>{Ie.uniforms.uT.value=Xe,Ie.uniforms.uO.value=xe,Ie.uniforms.uK.value=1+bt*2}),ge.material.uniforms.uO.value=xe,ge.material.uniforms.uT.value=Xe,me.position.z=-o/2-27*n*at(xe*1.2-.05),me.material.uniforms.uT.value=Xe,me.material.uniforms.uO.value=Math.min(1,xe*3),We.position.z=-o/2-1.2*n-56*n*at(xe*1.15),ve.forEach((Ie,Oe)=>{let P=f+(Oe?28:40)*n*xe;Ie.position.z=P,Ie.scale.y=Math.max(.01,a.position.z+f-P)})),a.position.z}return{update:W,list:D,root:x,tap(xe){xe.hv+=150,bt=1},get lift(){return a.position.z}}}var Gy=[new ft(.5,.8,1.05),new ft(.85,.9,1.2),new ft(.95,.3,.05),new ft(1.1,.55,1.15),new ft(1.05,.66,.2)],Hy=[[12576511,4165584,.9,.1,.12],[16777215,8952319,1,0,.4],[2756358,16730640,1.5,0,.9],[1706032,9055487,1,0,.5],[16758579,5910528,.8,1,.2]],ss=Math.PI*2,_n=(r,e,t)=>r<e?e:r>t?t:r,ke=Math.random,vo=r=>r.map(e=>new ft(e)),zc=[{id:"ice",name:"Ice",say:"Ice! Hold, then let go.",pal:["cyan","white","violet"],c:vo(["#5ab8ff","#a8ecff","#ffffff"]),mix:0,dye:[.2,.42,.62],heat:0,air:[3.2,-.35,1.25],svg:'<path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M12 6l-2.500-2M12 6l2.500-2M12 18l-2.500 2M12 18l2.500 2M6.800 9L3.700 9.400M6.800 9L5.600 6M17.200 15l3.100-.4M17.200 15l1.200 3M17.200 9l3.100.4M17.200 9l1.200-3M6.800 15l-3.100-.4M6.800 15l-1.200 3"/>'},{id:"storm",name:"Lightning",say:"Lightning! Tap anywhere.",pal:["plasma","white","cyan"],c:vo(["#4338e8","#8fc8ff","#b9a6ff"]),mix:.62,dye:[.3,.26,.75],heat:0,air:[3.2,.1,1.9],svg:'<path d="M13 2L4.500 13.500H11L10 22l8.500-11.500H12L13 2z" fill="currentColor" stroke-linejoin="round"/>'},{id:"fire",name:"Fire",say:"Fire! Swipe the flames.",pal:["fire","gold","ember"],c:vo(["#d3240a","#ff7a1c","#ffb347"]),mix:.74,dye:[.1,.035,.012],heat:.62,air:[3.7,.35,1.7],svg:'<path d="M12 2.500c.6 3.300 5.800 5.700 5.800 11.200A5.800 5.800 0 0 1 12 21.500a5.800 5.800 0 0 1-5.800-7.800c.5 1.300 1.400 2 2.300 2.200C7.700 11.500 10.800 8.500 12 2.500z" fill="currentColor"/>'},{id:"void",name:"Black hole",say:"Black hole! Hold and drag.",pal:["violet","mag","white"],c:vo(["#7a1cff","#ff58c8","#4a34ff"]),mix:.66,dye:[.36,.1,.55],heat:0,air:[3.2,0,1.1],svg:'<circle cx="12" cy="12" r="4.200" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="3.400" transform="rotate(-18 12 12)"/>'},{id:"gold",name:"Gold",say:"Gold! Touch my phone.",pal:["gold","amber","white"],c:vo(["#c77a08","#ffd672","#ff8a2a"]),mix:.7,dye:[.36,.2,.035],heat:0,air:[3.2,-.55,1.2],svg:'<circle cx="12" cy="12" r="9.200"/><path d="M12 7v10M7.700 9.500l8.600 5M16.300 9.500l-8.600 5"/>'}];function Wy(r){let{scene:e,camera:t,root:i,spawn:a,burst:n,PAL:s,real:l,fluid:o,water:u,bolts:c,play:f,buzz:p,kick:d,shockAt:g,waveAt:y,flashAt:m,sweepNow:v,slowmo:M,bear:R,floorU:E,fu:D,bgU:C,coinBurst:x,expo:A,gsap:I,view:U,still:G}=r,V=new B,O=new B,Y=new B,le=new B,F=new Le(.5,.5),H=new hr,L={cur:0,mix:0,hot:0,burn:0,zap:0,glitch:0,frost:0,bh:{v:0,x:.5,y:.5,r:.05},bhW:new B,flash:0,glare:0,midas:{r:0,k:0,c:new B},ult:0,busy:!1,demo:!1,cols:vo(["#000","#000","#000"])},J=new Set,fe=D.uSW.value,Te=0,pe=null,Me=[],X=null,ue=null,ge=0,De=.5,Se=.5,Ae=0,K=()=>zc[L.cur],ae=()=>r.W/r.H,ye=($,Ce)=>(le.copy($).project(t),Ce.set(le.x*.5+.5,le.y*.5+.5)),ne=($,Ce)=>le.set($*2-1,Ce*2-1,.5).unproject(t).sub(t.position).normalize(),j=($,Ce,we,Je=0)=>(ne($,Ce),we.copy(t.position).addScaledVector(le,(Je-t.position.z)/le.z)),T=($,Ce,we)=>{if(ne($,Ce),le.y>-.02)return null;let Je=(r.FY-t.position.y)/le.y;return we.copy(t.position).addScaledVector(le,Je),we.z>-760*r.k&&we.z<560*r.k?we:null},se=$=>Math.abs($.x)<r.PW*.5+70*r.k&&Math.abs($.y-(i.position.y-r.py))<r.PH*.5+60*r.k,ve=($,Ce)=>Ce.set($.x,r.FY,_n($.z,-120*r.k,260*r.k));function me($,Ce,we=1,Je=1.1,it=1.1){let _t=fe[Te++%3];_t.set($,Ce,0,we),I.killTweensOf(_t),I.to(_t,{z:it,duration:Je,ease:"power2.out"}),I.to(_t,{w:0,duration:Je,ease:"power1.in"})}function be($,Ce,we){C.uFl.value.set($,Ce,we),L.flash=Math.max(L.flash,we)}function We($,Ce=22,we=["cyan","white"],Je=1){for(let it=0;it<Ce;it++){let _t=ke()*ss,ze=(50+ke()*120)*r.k;a($.x+Math.cos(_t)*8,r.FY+3,$.z+Math.sin(_t)*8,Math.cos(_t)*ze,(190+ke()*300)*Je*r.k,Math.sin(_t)*ze,.55+ke()*.5,(1.6+ke()*2.4)*r.k,s[we[ke()*we.length|0]],.6,900*r.k,1.5)}}let Ue=($=1,Ce=0)=>{let we=K().dye,Je=$*(.8+ke()*.4);return Ce?[we[2]*Je,we[1]*Je*.8,we[0]*Je]:[we[0]*Je,we[1]*Je,we[2]*Je]};function at($,Ce=1,we=null){let Je=r.H*.62+60;O.set($.x+(ke()-.5)*260*r.k,Je,-260*r.k+ke()*120);let it=$.clone();c.strike(O,it,{w:Ce,width:9*r.k,d:.45+.25*Ce,hit:()=>{ye(it,F),be(F.x,.85,1.1*Ce),n(it,Math.round(46*Ce),{speed:420,life:[.35,1],size:[1.8,4.6],pal:K().pal,grav:420}),me(F.x,F.y,.55*Ce,.8,.7),we&&we(),f("thunder",.12),p(16)}})}function bt($=3.2){L.burn=Math.max(L.burn,$)}function W($=1.4){L.zap=Math.max(L.zap,$),L.glitch=1}function xe($=1){L.frost=Math.max(L.frost,$)}function Xe($,Ce=!1){Ce&&r.spin(),r.phoneLocal($,L.midas.c),I.killTweensOf(L.midas),L.midas.k=1,I.fromTo(L.midas,{r:0},{r:560*r.k,duration:1.5,ease:"power1.in"}),I.to(L.midas,{k:0,duration:1.6,delay:6.5,ease:"power1.inOut",onComplete:()=>L.midas.r=0})}function Pe($,Ce,we){if(G)return;let Je=$*innerWidth,it=(1-Ce)*innerHeight+r.vrTop;r.letters().forEach(_t=>{let ze=_t.getBoundingClientRect();if(!ze.width||ze.bottom<0||ze.top>innerHeight)return;let rt=ze.left+ze.width/2-Je,b=ze.top+ze.height/2-it,k=Math.hypot(rt,b)+40,te=we*9e3/(k+60),q=rt/k*te,ie=b/k*te-10*we,ce=(ke()-.5)*90*we*Math.min(1,160/k);_t.animate&&_t.animate([{translate:"0 0",rotate:"0deg"},{translate:`${q}px ${ie}px`,rotate:`${ce}deg`,offset:.16,easing:"cubic-bezier(.3,0,.3,1)"},{translate:`${-q*.16}px ${-ie*.16}px`,rotate:`${-ce*.2}deg`,offset:.62,easing:"ease-in-out"},{translate:"0 0",rotate:"0deg"}],{duration:1150+ke()*350,easing:"cubic-bezier(.1,.8,.3,1)"})})}let Ee=null;function Re($,Ce,we){if(G)return;if($<=0){Ee&&(Ee.forEach(ze=>{ze.el.style.translate=ze.el.style.rotate=ze.el.style.scale=""}),Ee=null);return}Ee||(Ee=r.letters().map(ze=>{let rt=ze.getBoundingClientRect();return{el:ze,x:rt.left+rt.width/2,y:rt.top+rt.height/2,w:rt.width}}).filter(ze=>ze.w&&ze.y>-40&&ze.y<innerHeight+40));let Je=Ce*innerWidth,it=(1-we)*innerHeight+r.vrTop,_t=innerHeight*.75;Ee.forEach(ze=>{let rt=Je-ze.x,b=it-ze.y,k=Math.hypot(rt,b),te=_n(($*1.45-k/_t)*1.5,0,1),q=te*te*(3-2*te),ie=q*2.2,ce=Math.cos(ie),je=Math.sin(ie),qe=rt*q,ot=b*q,Mt=1-q;ze.el.style.translate=`${(qe+-b*je*Mt*.5).toFixed(1)}px ${(ot+rt*je*Mt*.5).toFixed(1)}px`,ze.el.style.rotate=`${(q*220).toFixed(1)}deg`,ze.el.style.scale=Math.max(.02,1-q*.98).toFixed(3)})}let Ie=null,Oe=null,P=null,S=[],Z=null,_e=null,he=30,nt=Array.from({length:he},($,Ce)=>({a:Ce/he*ss,r:.7+ke()*.9,h:(ke()-.5)*.9,s:.5+ke(),w:1.6+ke()*1.8,q:ke()*6}));function tt({add:$,G:Ce,M:we,scrGeo:Je,front:it,zS:_t,glowTex:ze}){let{k:rt}=r;Oe={uT:{value:0},uAmp:{value:.2}};let b=we(new Ki({color:16758579,metalness:1,roughness:.1,envMapIntensity:1.5,emissive:4858368,emissiveIntensity:.35}));b.onBeforeCompile=qe=>{Object.assign(qe.uniforms,Oe),qe.vertexShader=qe.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;uniform float uAmp;float bw(vec3 p){return sin(p.x*2.6+uT*3.1)*sin(p.y*2.3-uT*2.4)*sin(p.z*2.9+uT*2.)+.45*sin(p.x*5.3-uT*4.)*sin(p.y*4.7+uT*3.3+p.z*3.);}
vec3 bd(vec3 p){return p*(1.+uAmp*bw(p));}`).replace("#include <beginnormal_vertex>","vec3 bt=normalize(cross(normal,vec3(.12,.99,.07)));vec3 bb=cross(normal,bt);vec3 b0=bd(position);vec3 objectNormal=normalize(cross(bd(normalize(position+bt*.02))-b0,bd(normalize(position+bb*.02))-b0));if(dot(objectNormal,normal)<0.)objectNormal=-objectNormal;").replace("#include <begin_vertex>","vec3 transformed=bd(position);")},Ie=$(e,new Ke(Ce(new Au(1,72,48)),b)),Ie.visible=!1,P=$(e,new Qo(Ce(new ao(1,0)),l.iceMat(we),he)),P.instanceMatrix.setUsage(un),P.frustumCulled=!1,P.renderOrder=46,P.visible=!1;let k=Ce(new ao(1,1)),te=k.attributes.position;for(let qe=0;qe<te.count;qe++){let ot=te.getX(qe),Mt=te.getY(qe),Ft=te.getZ(qe),Qt=.8+.34*Math.abs(Math.sin(ot*5.1+Mt*3.7)*Math.cos(Ft*4.3-ot*2.9));te.setXYZ(qe,ot*Qt,Mt*Qt,Ft*Qt)}k.computeVertexNormals(),S=[0,1,2,3].map(()=>{let qe=$(e,new Ke(Ce(new ei(70*rt,70*rt)),we(new si({map:ze,transparent:!0,blending:Yt,depthWrite:!1,depthTest:!1}))));qe.visible=!1,qe.renderOrder=44;let ot=$(e,new Ke(Ce(new ao(9*rt,2)),we(new Ki({color:16777215,roughness:.85}))));ot.visible=!1;let Mt=$(e,new Ke(k,we(new Ki({color:16777215,roughness:.4,flatShading:!0}))));return Mt.visible=!1,Mt.renderOrder=45,{m:qe,s:ot,r:Mt,rk:0,on:!1,t:0,d:1,a:new B,b:new B,arc:0,hit:null,p:new B,pal:null,sc:1}});let q=460,ie=new Float32Array(q*3),ce=new Float32Array(q*4);for(let qe=0;qe<q*4;qe++)ce[qe]=ke();let je=Ce(new di);je.setAttribute("position",new yt(ie,3)),je.setAttribute("s",new yt(ce,4)),Z=$(e,new Ga(je,we(new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uM:{value:0},uO:{value:0},uD:{value:1},uBx:{value:new B},uK:{value:rt},uSl:{value:0},uA:{value:new ft},uB:{value:new ft}},vertexShader:`attribute vec4 s;uniform float uT;uniform int uM;uniform float uO;uniform float uD;uniform vec3 uBx;uniform float uK;uniform float uSl;uniform vec3 uA;uniform vec3 uB;varying float vA;varying vec3 vC;varying float vR;varying float vS;
      void main(){float H=uBx.y-uBx.z;vec3 p=vec3((s.x-.5)*2.*uBx.x,0.,mix(-420.,520.,s.z)*uK);float z=2.;vR=0.;vC=mix(uA,uB,s.w);vA=1.;float b=s.y*H;
        if(uM==0){p.y=mod(b-uT*(26.+46.*s.w)*uK,H);p.x+=sin(uT*(.5+s.x)+s.y*30.)*22.*uK;z=2.2+5.*s.w*s.w*s.w;vA=.5+.4*s.w;vC=vec3(.8,.93,1.);}
        else if(uM==1){p.y=mod(b-uT*(1250.+500.*s.w)*uK,H);p.x-=p.y*.06;z=34.;vR=1.;vA=.3*step(s.w,.86);vC=vec3(.62,.74,1.);}
        else if(uM==2){p.y=mod(b+uT*(46.+120.*s.w)*uK,H);p.x+=sin(uT*(1.3+s.x*2.)+s.y*40.)*(14.+20.*p.y/H)*uK;z=1.8+3.4*s.w*s.w;vA=(1.-p.y/H)*(.55+.45*sin(uT*(5.+9.*s.x)+s.w*50.));}
        else if(uM==3){float r=mix(.15,1.05,fract(s.y-uT*.035*(.5+s.w)))*uBx.x*1.5,a=s.x*6.283+uT*.1+900.*uK/(r+60.*uK);p=vec3(cos(a)*r,H*.55+sin(a)*r*.95,mix(-300.,200.,s.z)*uK);z=1.6+3.*s.w*s.w;vA=.75*smoothstep(.12,.4,r/uBx.x);}
        else{p.y=mod(b-uT*(16.+30.*s.w)*uK,H);p.x+=sin(uT*.6+s.y*30.)*16.*uK;z=1.8+4.4*s.w*s.w;vA=.25+1.1*pow(.5+.5*sin(uT*(2.+3.*s.x)+s.w*60.),8.);}
        vS=uSl-.06;if(uM!=3)p.x+=(p.y-H*.45)*uSl;p.y+=uBx.z;vA*=uO*smoothstep(0.,.06,(p.y-uBx.z)/H)*smoothstep(1.,.9,(p.y-uBx.z)/H);vec4 m=viewMatrix*modelMatrix*vec4(p,1.);gl_PointSize=min(z*uK*uD*(1000./-m.z),90.);gl_Position=projectionMatrix*m;}`,fragmentShader:"varying float vA;varying vec3 vC;varying float vR;varying float vS;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float g=max(0.,1.-r);g=vR>.5?smoothstep(.045,.0,abs(p.x+p.y*vS))*smoothstep(.5,.1,abs(p.y)):g*g*1.3+smoothstep(.5,0.,r)*.7;gl_FragColor=vec4(vC*g*vA*1.35,1.);}"})))),Z.frustumCulled=!1,Z.renderOrder=41,_e=new Ke(Je,we(new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uG:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uT;uniform float uG;varying vec2 vUv;float h(float n){return fract(sin(n*127.1)*43758.5453);}void main(){float t=floor(uT*22.),b=floor(vUv.y*34.+h(t)*20.),s=step(1.-uG*.42,h(b+t*3.7));float x=vUv.x+h(b*7.+t)*.6;vec3 c=vec3(step(.5,fract(x*3.1)),step(.55,fract(x*4.3+.3)),step(.45,fract(x*3.7+.6)))*s*(.25+.75*h(b+t));c+=vec3(.55,.75,1.)*(.5+.5*sin(vUv.y*520.))*.10*uG+vec3(.8,.9,1.)*step(.985,h(floor(vUv.x*90.)+floor(vUv.y*180.)*113.+t))*uG;gl_FragColor=vec4(c*uG*.8,1.);}"}))),_e.position.z=_t+1.95*rt,_e.renderOrder=16,_e.visible=!1,it.add(_e)}function ee($,Ce,{d:we=.6,arc:Je=90,pal:it=K().pal,sc:_t=1,solid:ze=!1,rk:rt=0,hit:b=null}={}){let k=S.find(q=>!q.on);if(!k)return;if(k.on=!0,k.t=0,k.d=we,k.a.copy($),k.b.copy(Ce),k.arc=Je*r.k,k.pal=it,k.sc=_t,k.hit=b,k.solid=ze,k.rk=rt,rt){let q=k.r.material,ie=Hy[L.cur];q.color.setHex(ie[0]),q.emissive.setHex(ie[1]),q.emissiveIntensity=ie[2],q.metalness=ie[3],q.roughness=ie[4],k.r.scale.setScalar(rt*r.k)}k.m.material.opacity=rt?.34:1;let te=s[it[0]];k.m.material.color.setRGB(te[0]*1.8,te[1]*1.8,te[2]*1.8),k.p.copy($)}let Ne=-99,ut=()=>performance.now()/1e3,pt=()=>ut()-Ne<9;function z($,Ce,we=1){for(let Je=0;Je<4;Je++)I.delayedCall(Je*.1,()=>o.blast($+(ke()-.5)*.14,Ce+Je*.012,.5*we,[.12,.14,.165],0,6,.055));f("freeze"),f("splash")}function He($,Ce=!0){Ne=-99,l.shatter($,60,{w:150*r.k,h:16*r.k,speed:460,size:[5,22],up:460,lite:r.lite}),u.drop($.x,$.z,130*r.k,5,0,1.2,1),f("crack"),f("tinkle"),Ce&&r.say("Smashed the ice!")}function Ge($,Ce,we){ye($,F);let{x:Je,y:it}=F,_t=L.cur;if(d(1,Ce*260),d(0,we*170),d(4,-.9),_t===0&&L.burn>.2&&(L.burn=0,z(Je,it),r.say("Fire out!")),_t===2&&L.frost>.08&&(L.frost=0,z(Je,it,.8)),_t===0&&(l.crack(Ce*.5+.5,we*.5+.5),l.shatter($,18,{w:14*r.k,h:14*r.k,speed:340,size:[3,9],up:90,out:1,lite:r.lite}),xe(.42),o.blast(Je,it,.8,[.16,.3,.42],0,7,.03),f("crack")),_t===1&&at($,.8,()=>{W(1.3),d(3,160)}),_t===2&&(bt(3.4),o.blast(Je,it,1.1,[.12,.04,.01],1.1,8,.035),n($,50,{speed:300,life:[.6,1.4],size:[1.8,4.6],pal:K().pal,grav:-70}),f("fire")),_t===3){me(Je,it,-.9,.5,.28),I.fromTo(L.bh,{v:.55,r:.035},{v:0,duration:.55,ease:"power2.in"}),L.bh.x=Je,L.bh.y=it;for(let ze=0;ze<26;ze++){let rt=ke()*ss,b=(90+ke()*90)*r.k;a($.x+Math.cos(rt)*b,$.y+Math.sin(rt)*b,$.z+20,-Math.cos(rt)*b/.45-Math.sin(rt)*90,-Math.sin(rt)*b/.45+Math.cos(rt)*90,0,.45,(2+ke()*2.4)*r.k,s[K().pal[ze%3]],0,0,1.7,1)}I.delayedCall(.5,()=>{n($,60,{speed:420,life:[.4,1],pal:K().pal}),me(Je,it,.8,.8,.7),d(4,1.4)}),f("grav")}_t===4&&(Xe($,!0),x($,12,420),o.blast(Je,it,.7,[.3,.17,.03],0,7,.03),n($,40,{speed:280,life:[.5,1.1],pal:K().pal}),f("chime")),_t!==0&&o.blast(Je,it,.6,Ue(.6),0,5,.03),v(),p(14),Ae=0}function et($,Ce,we){let Je=L.cur,{k:it}=r;u.drop($.x,$.z,26*it,3.4),We($,26,K().pal),f("splash",.04),Ae=0,Je===0&&(Ne=ut(),u.drop($.x,$.z,26*it,1,1.15),l.shatter($,9,{w:20*it,speed:240,size:[3,8],up:240,lite:r.lite}),f("freeze",.2)),Je===1&&at($,.85,()=>{pt()&&He($),u.drop($.x,$.z,70*it,3,0,1.3),We($,30,["plasma","white"],1.4)}),Je===2&&(pt()&&(z(Ce,we),r.say("Steam!")),u.drop($.x,$.z,60*it,.5,0,1.25,1),o.blast(Ce,we,.7,[.12,.04,.01],1.25,8,.04),f("fire",.15)),Je===3&&(u.drop($.x,$.z,70*it,5.5,0,1.2,1),o.blast(Ce,we,-.8,Ue(.7),0,8,.06),f("grav",.3)),Je===4&&(u.drop($.x,$.z,75*it,1.5,0,1.3,1),x($,5,200,420),f("chime",.15))}function ht($,Ce){let we=L.cur;if(Ae=0,j($,Ce,V,120*r.k),we===1){Y.set(V.x,r.FY,_n(V.z,-200,60));let ze=Y.clone();at(ze,1.1,()=>{pt()&&He(ze),u.drop(ze.x,ze.z,60*r.k,4,0,1.2),We(ze,34,K().pal,1.4)}),be($,Ce,.8);return}if(we===3){I.fromTo(L.bh,{v:.7,r:.04},{v:0,duration:.8,ease:"power2.in"}),L.bh.x=$,L.bh.y=Ce,I.delayedCall(.75,()=>{j($,Ce,O),n(O,120,{speed:520,life:[.5,1.4],pal:K().pal}),me($,Ce,.9,1,.9),o.blast($,Ce,1.2,Ue(.8),0,9,.05),f("nova",.3)}),f("grav");return}let Je=$<.5?1:-1,it=new B(_n(V.x*.5+Je*95*r.k,-150*r.k,150*r.k),r.FY,110*r.k),_t=(r.H*.5+170*r.k-V.y)/Math.max(60*r.k,V.y-it.y);O.copy(V).addScaledVector(Y.copy(V).sub(it),Math.max(.35,_t)),ee(O,it,{d:.85,arc:0,sc:1.7,rk:15,hit:()=>{ye(it,F),we===2&&pt()&&(He(it,!1),z(F.x,F.y,1.2),r.say("Steam!")),we===0&&(Ne=ut()),u.drop(it.x,it.z,42*r.k,5.5,we===0?1.35:0,we?1.35:0,we?.5:0),We(it,60,K().pal,1.7),n(it,60,{speed:420,life:[.4,1.1],pal:K().pal,grav:300}),me(F.x,F.y,.8,.9,.8),o.blast(F.x,F.y,1,Ue(.9),K().heat*1.8,9,.045),we===0&&l.shatter(it,30,{speed:460,size:[4,14],up:380,lite:r.lite}),we===4&&x(it,14,260,520),f("boom",.2),f("splash"),p(18)}}),f("whoosh",.15)}let Ze=new B,Fe=0;function gt($,Ce,we,Je,it){if(G||it<=0)return;let _t=_n(we*ae()/it,-5,5),ze=_n(Je/it,-5,5),rt=Math.hypot(_t,ze);if(rt<.05)return;let b=Math.min(1,rt*.45),k=Math.min(4,1+Math.floor(Math.hypot(we*ae(),Je)/.03));Ae=0;for(let q=0;q<k;q++){let ie=(q+1)/k;o.add($-we*(1-ie),Ce-Je*(1-ie),_t*1.15,ze*1.15,Ue(b*.55,q&1),K().heat*b*.9,.026+.018*b)}let te=T($,Ce,O);te&&(u.drop(te.x,te.z,13*r.k,.9+1.1*b,L.cur===0?.4*b:0,L.cur?.85*b:0),ke()<b*.6&&We(te,3,K().pal,.55*b+.2)),j($,Ce,Y,30*r.k),ke()<b*.8&&a(Y.x,Y.y,Y.z,_t*90+(ke()-.5)*60,ze*90+(ke()-.5)*60,(ke()-.5)*60,.5+ke()*.7,(1.6+ke()*2.6)*r.k,s[K().pal[ke()*3|0]],1.8,L.cur===2?-120:90,1.6),L.cur===1?(Fe+=Math.hypot(we*ae(),Je),Fe>.07&&(Ze.lengthSq()&&l.arc(Ze,Y,.2),Ze.copy(Y),Fe=0)):Ze.set(0,0,0)}function Lt($,Ce,we,Je,it){if(ge=we,we<=0)return;j(Je,it,V,40*r.k);let _t=L.cur,{k:ze}=r;if(Ae=0,_t===0){ke()<$*26*we&&o.add(Je+(ke()-.5)*.1,it+(ke()-.5)*.06,(ke()-.5)*.6,(ke()-.5)*.6,[.1,.2,.3],0,.035);let rt=T(Je,it,O)||ve(V,O);ke()<$*16&&u.drop(rt.x+(ke()-.5)*60*ze*we,rt.z+(ke()-.5)*60*ze*we,16*ze,.2,.25+.5*we)}if(_t===1&&ke()<$*(2+9*we)){let rt=ke()*ss,b=(70+110*we)*ze;O.set(V.x+Math.cos(rt)*b,V.y+Math.sin(rt)*b,V.z),l.arc(V,O,.16),ke()<.28*we&&(O.set(V.x+(ke()-.5)*300*ze,r.H*.62,-200*ze),c.strike(O,V.clone(),{w:.55,width:7*ze,d:.3}),be(Je,.9,.5),f("zap",.12))}if(_t===2){for(let rt=0;rt<2;rt++){let b=ke()*ss,k=.012+.03*we*ke();o.add(Je+Math.cos(b)*k/ae(),it+Math.sin(b)*k,Math.cos(b)*.25*we,.25+.4*we,[.05,.016,.004],.28+.75*we,.022+.035*we)}if(ke()<$*60*we){let rt=ke()*ss;a(V.x+Math.cos(rt)*20*ze,V.y+Math.sin(rt)*20*ze,V.z,Math.cos(rt)*60,80+ke()*130,Math.sin(rt)*60,.8+ke(),(1.4+ke()*2.4)*ze,s[K().pal[ke()*3|0]],.8,-60,1.7)}}if(_t===3){L.bh.x=Je,L.bh.y=it,L.bhW.copy(V);for(let b=0;b<2;b++){let k=Ce*3+b*Math.PI,te=.07+.07*we;o.add(Je+Math.cos(k)*te/ae(),it+Math.sin(k)*te,(-Math.sin(k)*1.5-Math.cos(k)*1.1)*we,(Math.cos(k)*1.5-Math.sin(k)*1.1)*we,Ue(.16),0,.05)}let rt=ve(V,O);ke()<$*14&&u.drop(rt.x,rt.z,(50+60*we)*ze,.55*we,0,.3*we)}if(_t===4){if(ke()<$*26*we){let rt=ke()*ss,b=(90+ke()*130)*ze;a(V.x+Math.cos(rt)*b,V.y+Math.sin(rt)*b,V.z,-Math.cos(rt)*b/.5,-Math.sin(rt)*b/.5,0,.5,(2.4+ke()*3)*ze,s.gold,0,0,1.8,1)}if(ke()<$*5*we){a(V.x+(ke()-.5)*24*ze,V.y-26*ze*we,V.z,0,-20,0,.9,5*ze,s.gold,0,520*ze,1.5);let rt=ve(V,O);I.delayedCall(.6,()=>u.drop(rt.x,rt.z,16*ze,1,0,.8))}}}function xt($,Ce,we){ge=0,j(Ce,we,V,40*r.k);let Je=L.cur,{k:it}=r,_t=se(V),ze=(T(Ce,we,O)||ve(V,O)).clone(),rt=V.clone(),b=.5+.5*$;Ae=0,!L.demo&&$>.5&&Jt(Je);let k=(te=null)=>{L.glare=Math.max(L.glare,.5+.5*$),g(.3,2+2.2*$,te),me(Ce,we,.7+.6*$,1.2,1.3),Pe(Ce,we,b),m(1.2+1.5*$,Gy[Je]),r.rays(1+$),d(0,(.5-we)*260*$),d(1,(Ce-.5)*-420*$),d(4,1.8*$),p(Math.round(20+45*$)),R.hop()};if(Je===0&&(Ne=ut(),L.burn>.2&&(L.burn=0,I.delayedCall(.25,()=>z(Ce,we,1.4))),k(),M(.08,.2+.22*$,.5,.1),l.shatter(rt,Math.round(34+80*$),{w:40*it,h:40*it,speed:430+420*$,size:[4,17],up:170,lite:r.lite}),n(rt,Math.round(140+200*$),{speed:420+380*$,life:[.6,1.6],size:[2,5.6],pal:K().pal,drag:1.9,grav:90}),o.blast(Ce,we,1.5*b,[.3,.5,.66],0,10,.06),u.drop(ze.x,ze.z,40*it,3.5,1.1+.9*$),_t&&xe(1.05),f("crack"),f("freeze"),f("boom")),Je===1){let te=2+Math.round(3*$);k(new ft(.8,.85,1).multiplyScalar(2));for(let q=0;q<te;q++)I.delayedCall(q*.11,()=>{let ie=q?new B(_n(rt.x+(ke()-.5)*420*it,-230*it,230*it),r.FY,(ke()-.6)*260*it):rt;at(ie,q?.8:1.35,()=>{let ce=q?ie:ze;pt()&&He(ce,!1),u.drop(ce.x,ce.z,(q?60:130)*it,4.5,0,1.4),We(ce,30,K().pal,1.3)})});o.blast(Ce,we,1.4,[.3,.3,.8],0,9,.05),_t&&W(2.4),M(.12,.12,.4,.12)}if(Je===2&&(pt()&&I.delayedCall(.3,()=>{ye(ze,F),z(F.x,F.y,1.3)}),k(new ft(1,.45,.1).multiplyScalar(2)),M(.12,.16,.5,.12),o.blast(Ce,we,2.2*b,[.1,.03,.008],1.15,12,.06),I.delayedCall(.07,()=>o.blast(Ce,we,1.3,[.06,.02,.006],.7,10,.1)),n(rt,Math.round(200+260*$),{speed:480+420*$,life:[.7,2.1],size:[2,6],pal:K().pal,drag:1.7,grav:-40,hdr:1.8}),u.drop(ze.x,ze.z,(90+90*$)*it,3,0,1.4,1),_t&&bt(5),f("boom"),f("fire")),Je===3){I.killTweensOf(L.bh);let te=L.bh.v;I.timeline().to(L.bh,{v:te*1.2,duration:.12}).to(L.bh,{v:0,duration:.16,ease:"power3.in"}),f("grav"),I.delayedCall(.27,()=>{Re(0),k(new ft(1,.6,1).multiplyScalar(2)),I.delayedCall(.16,()=>me(Ce,we,.9,1.5,1.5)),M(.06,.24+.2*$,.6,.1),n(rt,Math.round(260+340*$),{speed:620+520*$,life:[.8,2.2],size:[2,6.6],pal:["violet","mag","white","cyan","gold"],drag:1.6,grav:40,hdr:1.8}),l.shatter(rt,Math.round(20+50*$),{speed:700,size:[3,12],up:100,lite:r.lite}),o.blast(Ce,we,2.4*b,[[.5,.12,.7],[.7,.2,.5],[.2,.3,.8]],0,12,.07),u.drop(ze.x,ze.z,90*it,-5,0,1.2,1),y(),be(Ce,we,1.4),f("nova"),f("boom")})}Je===4&&(k(new ft(1,.75,.3).multiplyScalar(2)),M(.1,.2,.5,.12),x(rt,Math.round(24+50*$),520+260*$,300),n(rt,Math.round(160+220*$),{speed:460+360*$,life:[.7,1.8],size:[2,6],pal:K().pal,drag:1.9,grav:170}),o.blast(Ce,we,1.4*b,[.5,.28,.05],0,11,.06),u.drop(ze.x,ze.z,(120+90*$)*it,3.5,0,1.4,1),_t&&Xe(rt,!0),f("chime"),f("boom"))}function st($,Ce=!0){L.cur=$;let we=K();o.mood(...we.air),E.uPi.value=$,E.uPc.value.set(we.c[1].r,we.c[1].g,we.c[1].b),Me.forEach((Je,it)=>{Je.setAttribute("aria-pressed",it===$)}),pe.style.setProperty("--pc","#"+we.c[1].getHexString()),Ce&&(r.say(we.say),p(10),f("pick",.02),ye(O.set(0,i.position.y-r.py,0),F),me(F.x,F.y,.5,.9,.9),o.blast(F.x,F.y,1.3,Ue(.55),we.heat*1.2,10,.08),g(.5,2.6,we.c[1].clone().multiplyScalar(2)),r.rays(1),$===1&&be(.3+ke()*.4,.85,.9),$===4&&Xe(O.set(0,i.position.y-r.py-r.PH/2,0),!0),$===2&&bt(1.6),$===0&&xe(.5),$===3&&(L.bh.x=F.x,L.bh.y=.8,I.fromTo(L.bh,{v:0,r:.035},{v:.8,duration:.5,yoyo:!0,repeat:1,ease:"power2.out"})),Ae=0)}function Jt($){J.has($)||(J.add($),Me[$].classList.add("done"),J.size===5&&X?(X.hidden=!1,I.fromTo(X,{scale:0,rotate:-180},{scale:1,rotate:0,duration:1,ease:"elastic.out(1,.5)"}),r.say("All five! Press the star!"),f("chime"),p([20,40,20])):J.size<5&&r.say(`${J.size} of 5 powers used!`))}function pi(){pe=document.createElement("div"),pe.id="pw",pe.setAttribute("role","toolbar"),pe.setAttribute("aria-label","Pick a power"),pe.innerHTML=zc.map(($,Ce)=>`<button type="button" data-p="${Ce}" aria-label="${$.name}" aria-pressed="${!Ce}" style="--bc:#${$.c[1].getHexString()}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" aria-hidden="true">${$.svg}</svg></button>`).join("")+'<button type="button" id="ult" aria-label="Use all five powers at once" hidden><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 1.500l2.700 7.200 7.700.3-6 4.800 2.100 7.400L12 17l-6.500 4.200 2.100-7.400-6-4.800 7.700-.3z"/></svg></button>',U.appendChild(pe),Me=[...pe.querySelectorAll("[data-p]")],X=pe.querySelector("#ult"),Me.forEach(($,Ce)=>$.addEventListener("click",()=>{r.touched(),st(Ce)})),X.addEventListener("click",()=>{r.touched(),os()}),ue=document.createElement("div"),ue.id="ultx",ue.setAttribute("aria-live","polite"),ue.innerHTML=`<b class="serif">Power needs <i>control.</i></b><span>That's why we teach first. Free.</span>`,U.appendChild(ue),!G&&I.from(Me,{y:70,opacity:0,duration:.9,stagger:.07,delay:3,ease:"back.out(1.8)"})}function os(){if(L.busy||G)return;L.busy=!0;let $=()=>(ye(O.set(0,i.position.y-r.py,0),F),F),{k:Ce}=r,we=new B(0,i.position.y-r.py,40*Ce);$();let{x:Je,y:it}=F;r.say("Hold on tight!"),p([30,60,30,60,90]),f("rise"),L.cur=3,E.uPi.value=3,pe.classList.add("off"),L.bh.x=Je,L.bh.y=it,L.bhW.copy(we);let _t=I.timeline({onComplete:()=>{L.busy=!1,pe.classList.remove("off"),st(0,!1),J.clear(),Me.forEach(ze=>ze.classList.remove("done")),X.hidden=!0}});_t.to(A,{v:.72,duration:1.2},0),[0,1,2,4].forEach((ze,rt)=>_t.call(()=>{let b=zc[ze],k=rt*1.57+.4;if(o.blast(Je+Math.cos(k)*.22/ae(),it+Math.sin(k)*.2,1,b.dye.map(te=>te*1.1),b.heat*1.8,8,.05),ze===1)for(let te=0;te<3;te++)I.delayedCall(te*.12,()=>at(new B((ke()-.5)*320*Ce,r.FY,-100*ke()*Ce),1));ze===0&&xe(1),ze===2&&bt(2),ze===4&&x(we,40,420,200)},null,.1+rt*.32)),_t.fromTo(L.bh,{v:0,r:.13},{v:1,duration:1.9,ease:"power2.in"},1.1).to(L,{ult:1,duration:1.7,ease:"power2.in"},1.2).call(()=>f("grav"),null,1.2).call(()=>f("grav"),null,2.1).to(A,{v:.3,duration:.5},2.6).to(L.bh,{v:0,duration:.22,ease:"power4.in"},3.05).to(A,{v:.02,duration:.16},3.1).call(()=>{L.ult=0,L.nova=1,L.glare=1.6,A.v=1.12,I.to(A,{v:.92,duration:.5}),I.to(A,{v:1,duration:1.4,delay:1}),Re(0),f("nova"),f("boom"),f("thunder"),p([60,30,120]),M(.05,.5,1,.16),be(Je,.8,1.8),m(2.3),me(Je,it,1.5,1.5,1.7),I.delayedCall(.2,()=>me(Je,it,1.1,1.6,1.7)),I.delayedCall(.45,()=>me(Je,it,.8,1.6,1.7)),Pe(Je,it,1.3),g(.2,4.4),I.delayedCall(.12,()=>g(.2,3.8,new ft(1,.75,.3).multiplyScalar(2.2))),I.delayedCall(.26,()=>g(.2,3.2,new ft(1,.5,.9).multiplyScalar(2.2))),y(),I.delayedCall(.35,y),r.rays(2.2),d(4,3.2),d(1,1500),l.shatter(we,130,{w:r.PW,h:r.PH,speed:900,size:[5,22],up:220,lite:r.lite}),x(we,90,820,420),n(we,620,{speed:980,life:[.9,2.6],size:[2.2,7],pal:["gold","cyan","violet","white","mag","fire"],drag:1.6,grav:90,hdr:1.6}),o.blast(Je,it,3,[[.08,.26,.42],[.26,.08,.42],[.4,.12,.03],[.42,.25,.03]],.34,14,.06),u.drop(0,0,130*Ce,6,0,0,1),L.cur=0,E.uPi.value=0,I.delayedCall(.5,()=>{u.drop(0,40*Ce,60*Ce,3,2),Xe(we)}),[.1,.22,.4,.62,.9].forEach((ze,rt)=>I.delayedCall(ze,()=>at(new B((rt-2)*120*Ce,r.FY,-140*Ce),1.2))),r.poke("WOOOW!")},null,3.5).call(()=>{ue.classList.add("on")},null,4.6).call(()=>{L.nova=0,ue.classList.remove("on")},null,9.4).to({},{duration:.1},9.8)}let Cr=-9;function Xa(){let $=performance.now()/1e3;if($-Cr<2.2||L.busy)return;Cr=$;let{k:Ce}=r,we=new B(0,i.position.y-r.py,0);r.say("EARTHQUAKE!"),R.hop();for(let Je=0;Je<9;Je++)I.delayedCall(Je*.06,()=>{d(0,(ke()-.5)*520),d(1,(ke()-.5)*620),d(2,(ke()-.5)*420),u.drop((ke()-.5)*460*Ce,(ke()-.5)*500*Ce,(18+ke()*40)*Ce,2.5+ke()*3)});if(ye(we,F),me(F.x,F.y,1,1.2,1.3),Pe(.5,.3,.8),n(we,160,{speed:520,pal:K().pal}),l.shatter(we,34,{w:r.PW,h:r.PH,speed:480,up:200,lite:r.lite}),x(we,16,420,320),o.blast(F.x,F.y,1.4,Ue(1),K().heat*1.6,10,.08),f("boom"),f("crack"),p([40,30,40,30,60]),L.cur===1)for(let Je=0;Je<3;Je++)I.delayedCall(Je*.15,()=>at(new B((ke()-.5)*360*Ce,r.FY,-80*Ce),1))}function xo(){let $=r.bearUV();j($.x,$.y,O,220*r.k),Y.set((ke()-.5)*r.PW*.5,i.position.y-r.py+(ke()-.3)*r.PH*.5,r.D);let Ce=Y.clone();f("whoosh",.1),ee(O,Ce,{d:.62,arc:120,solid:L.cur===0,sc:.9,hit:()=>{r.throwHit(Ce),L.cur===0&&(n(Ce,70,{speed:260,life:[.5,1.2],size:[2,6],pal:["white","cyan"],grav:260}),ye(Ce,F),o.blast(F.x,F.y,.9,[.42,.5,.56],0,9,.045),xe(.8))}})}let mr=0,Hr=0,Fi=null,Wr=0,Mn=3,_a=0,yn=new ft;function _o($,Ce,{p:we,age:Je,vis:it}){let _t=K(),{k:ze}=r;L.mix+=(_t.mix-L.mix)*(1-Math.exp(-$*3)),L.cols.forEach((ce,je)=>ce.lerp(_t.c[je],1-Math.exp(-$*4))),L.flash*=Math.exp(-$*(7+6*ke())),C.uFl.value.z=L.flash,E.uFl.value=L.flash,L.glitch=Math.max(0,L.glitch-$*.9),L.frost=Math.max(0,L.frost-$*.3),L.glare=Math.max(ge*.75,L.glare-$*.8),L.burn=Math.max(0,L.burn-$);let rt=Math.min(1,L.burn*.9);if(L.hot+=(rt-L.hot)*(1-Math.exp(-$*5)),L.burn>0&&r.bodyOn)for(let ce=0;ce<6;ce++){let je=ke();je<.42?O.set((ke()-.5)*r.PW,r.PH/2,0):je<.92?O.set((ke()<.5?-1:1)*r.PW/2,(ke()-.5)*r.PH,0):O.set((ke()-.5)*r.PW,-r.PH/2,0),r.phoneRoot.localToWorld(O),ye(O,F),o.add(F.x,F.y,(ke()-.5)*.3,.2+ke()*.4,[.03,.009,.002],(.34+.3*ke())*rt,.017+.012*ke()),ke()<$*16&&a(O.x,O.y,O.z,(ke()-.5)*60,90+ke()*160,(ke()-.5)*60,.9+ke(),(1.3+ke()*2.2)*ze,s[_t.pal[ke()*3|0]]||s.fire,.8,-50,1.8)}if(L.zap=Math.max(0,L.zap-$),L.zap>0&&ke()<$*22){let ce=()=>{let je=new B;return ke()<.6?je.set((ke()<.5?-1:1)*r.PW/2,(ke()-.5)*r.PH,r.D*.6):je.set((ke()-.5)*r.PW,(ke()<.5?-1:1)*r.PH/2,r.D*.6),r.phoneRoot.localToWorld(je)};l.arc(ce(),ce(),.15),L.glitch=Math.max(L.glitch,.6)}_e.visible=L.glitch>.01,_e.material.uniforms.uG.value=L.glitch,_e.material.uniforms.uT.value=Ce,L.cur===3&&ge>0?(L.bh.v+=(Math.min(1,ge*1.15)-L.bh.v)*(1-Math.exp(-$*9)),L.bh.r=.05+.05*ge,Re(ge,L.bh.x,L.bh.y)):L.busy&&L.bh.v>.02?Re(L.bh.v*1.2,L.bh.x,L.bh.y):Ee&&!L.busy&&L.bh.v<.02&&Re(0),D.uBH.value.set(L.bh.x,L.bh.y,L.bh.r,L.bh.v),D.uBC.value.set(_t.c[1].r,_t.c[1].g*.8+.1,_t.c[1].b);let b=L.bh.v>.12&&(ge>0||L.busy)?{x:L.bhW.x,y:L.bhW.y,z:L.bhW.z,g:55e4*ze*ze*L.bh.v}:null;l.st.pull=b,r.pull=b,D.uHz.value=o.active?1:0,o.active&&(D.tF.value=o.dye),D.uDim.value=1;let k=L.cur===4?ge:0;Ie.visible=k>.01,Ie.visible&&(Ie.position.copy(V),Ie.scale.setScalar((9+34*k)*ze),Oe.uT.value=Ce*1.3,Oe.uAmp.value=.13+.12*k);let te=L.cur===0?ge:0;P.visible=te>.01,P.visible&&(nt.forEach((ce,je)=>{let qe=ce.a+Ce*ce.w*(1.2+te*2.4),ot=(30+62*ce.r*(1.35-te*.5))*ze,Mt=_n(te*3-je/he*2,0,1);H.position.set(V.x+Math.cos(qe)*ot,V.y+Math.sin(qe)*ot*.82+ce.h*14*ze,V.z+Math.sin(qe+ce.q)*34*ze),H.rotation.set(Ce*3+ce.q,Ce*2*ce.w,ce.q);let Ft=(2.4+4.6*ce.s)*ze*Mt;H.scale.set(Ft*.5+.001,Ft*1.5+.001,Ft*.4+.001),H.updateMatrix(),P.setMatrixAt(je,H.matrix)}),P.instanceMatrix.needsUpdate=!0),l.ball(L.cur===3||L.cur===4?0:ge*(L.cur===2?.55:1),V,Ce,_t.c[0],_t.c[1]),S.forEach(ce=>{if(!ce.on)return;ce.t+=$;let je=Math.min(1,ce.t/ce.d),qe=ce.p.x,ot=ce.p.y;ce.p.lerpVectors(ce.a,ce.b,je),ce.p.y+=Math.sin(je*Math.PI)*ce.arc,ce.m.visible=!0,ce.m.position.copy(ce.p),ce.m.scale.setScalar(ce.sc*(1+.15*Math.sin(Ce*40))),ce.s.visible=ce.solid,ce.r.visible=ce.rk>0,ce.rk&&(ce.r.position.copy(ce.p),ce.r.rotation.set(ce.t*5.2,ce.t*6.7,1)),ce.solid&&(ce.s.position.copy(ce.p),ce.s.rotation.set(Ce*9,Ce*7,0)),ye(ce.p,F),o.add(F.x,F.y,(ce.p.x-qe)/r.H/Math.max($,.008)*.35,(ce.p.y-ot)/r.H/Math.max($,.008)*.35,Ue(ce.rk?.75:.3),_t.heat*(ce.rk?1.5:.9),(ce.rk?.015:.018)*ce.sc);for(let Mt=0;Mt<(ce.rk?9:3);Mt++)a(ce.p.x+(ke()-.5)*8,ce.p.y+(ke()-.5)*8,ce.p.z,(ke()-.5)*70,(ke()-.5)*70,(ke()-.5)*70,.4+ke()*.6,(1.8+ke()*3.4)*ze*ce.sc,s[ce.pal[ke()*ce.pal.length|0]],1.5,60,1.7);je>=1&&(ce.on=ce.m.visible=ce.s.visible=ce.r.visible=!1,ce.hit&&ce.hit())});let q=Z.material.uniforms,ie=Math.max(260*ze,r.W*.85);if(q.uM.value!==L.cur?(q.uO.value-=$*2.5,q.uO.value<=0&&(q.uO.value=0,q.uM.value=L.cur)):q.uO.value=Math.min(it*(L.cur?1:.8),q.uO.value+$*1.2),q.uT.value=Ce,q.uD.value=r.dpr,q.uSl.value=r.slant,q.uBx.value.set(ie,r.H*.72,r.FY),q.uA.value.copy(_t.c[0]),q.uB.value.copy(_t.c[1]),Z.geometry.setDrawRange(0,r.lite?130:460),L.cur===1){for(Wr+=$*26;Wr>1;)Wr--,u.drop((ke()-.5)*520*ze,(ke()-.45)*760*ze,6*ze,.8);if(Mn-=$,Mn<0){Mn=3.5+ke()*6;let ce=ke(),je=r.H;be(ce,.8,.45+ke()*.5),O.set((ce-.5)*r.W*1.8,je*.75,-700*ze),Y.set(O.x+(ke()-.5)*200,-10,-760*ze),c.strike(O.clone(),Y.clone(),{w:.5,width:9*ze,d:.5}),I.delayedCall(.5+ke()*.6,()=>f("far"))}}else Wr+=$*.55,Wr>1&&(Wr=0,u.drop((ke()-.5)*460*ze,(ke()-.4)*700*ze,9*ze,1.5));_a+=$,_a>2.6&&(_a=0,u.drop(0,0,60*ze,.9)),Ae+=$,!G&&r.idle&&we<.03&&Je>6&&Ae>4.5&&!L.busy&&!document.hidden&&Hr<6&&Mo()}function Mo(){Ae=-6;let $=[0,1,2,3,4][Hr++%5];Hr>1&&st($,!0);let Ce=$%2?.3:.7,we=[.42,.5,.4,.6,.45][$];Fi||(Fi=document.createElement("div"),Fi.id="ghost",Fi.innerHTML="<i></i>",U.appendChild(Fi)),Fi.style.left=Ce*100+"%",Fi.style.top=(1-we)*100+"%",I.timeline().fromTo(Fi,{opacity:0,scale:1.8},{opacity:1,scale:1,duration:.5,delay:Hr>1?1:0}).call(()=>{r.idle&&r.demoHold(Ce,we,!0)}).to({},{duration:1.5}).call(()=>{r.demoHold(Ce,we,!1)}).to(Fi,{opacity:0,scale:2.2,duration:.4})}return{S:L,ui:pi,build:tt,select:st,onPhone:Ge,onWater:et,onSky:ht,trail:gt,holding:Lt,release:xt,ultimate:os,quake:Xa,bearThrow:xo,frame:_o,wet:T,world:j,uvOf:ye,blowText:Pe,bend:me,fly:ee,get cur(){return L.cur},get wx(){return Z},get mood(){return{cols:L.cols,mix:L.mix}},off(){Fi&&I.to(Fi,{opacity:0,duration:.2})}}}(()=>{let r=window.P;if(!r)return;let{ease:e,lerp:t,seg:i,clamp:a,$:n,win:s,ptr:l,still:o}=r,u=Math.PI/180,c=h=>(h=a(h,0,1),h*h*h*(h*(h*6-15)+10)),f=(h,_=1.2)=>(h=a(h,0,1),1+(_+1)*(h-1)**3+_*(h-1)**2),p=n("gl"),d=null;try{d=new py({canvas:p,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch{d=null}let g=window.ICE_MODE==="coin",y=h=>h<.8?.025:h<.92?.62+(h-.8)/.12*.28:.9+(h-.92)/.08*.1,m=`uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
    void main(){vec2 uv=(gl_FragCoord.xy-.5*uV)/uV.y;
      vec2 q=vec2(fbm(uv*2.+uT*.05),fbm(uv*2.+vec2(5.2,1.3)-uT*.04));float f=fbm(uv*2.4+q*2.2+uT*.03);
      vec3 col=mix(vec3(.018,.01,.004),vec3(.3,.17,.04),f*f*1.3);col+=vec3(1.,.68,.22)*pow(f,5.)*1.2;
      col+=vec3(1.,.72,.3)*exp(-dot(uv,uv)*7.)*(.14+uA*.22);
      float tr=uK.z;if(tr>0.&&tr<1.5){vec2 tp=(uK.xy*uV-.5*uV)/uV.y;col+=vec3(1.,.75,.35)*exp(-pow((length(uv-tp)-tr*.6)/.03,2.))*(1.-tr/1.5)*.3;}
      col*=1.-.5*smoothstep(.4,1.,length(uv));gl_FragColor=vec4(pow(col,vec3(2.2)),1.);}`;if(!d||!d.capabilities.isWebGL2){window.ICE_FALLBACK?location.replace(window.ICE_FALLBACK):document.documentElement.classList.add("nogl");return}let v=r.smooth();r.band();let M=window.ICE_LOGOS??"logos/",R=window.ICE_BEAR??"",E=[["Exness","exness","https://one.toexness.com/a/u7ri74yyki"],["TMGM","tmgm","https://portal.tmgm.com/register?r_code=IB1750392878A"],["Alchemy Markets","alchemy-markets","https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],["GIFX Prime","gifx-prime","https://secure.gifxprime.com/register?refcode=G8033308"],["MH Markets","mh-markets","https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],["CPT Markets","cpt-markets","https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],["Sthirix","sthirix","https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],["Ambitious Fincorp","ambitious-fincorp","https://trade.ambitiousfincorp.com/register?refcode=R3142067"]],D=[["#6a4cff","play","New lesson is live","Support and resistance, in 60 seconds","now"],["#d9971a","diamond","Gold update","What moved gold today, in plain words","2m"],["#2a2550","snow","Ask Ice answered you","\u201CWhy did gold go up today?\u201D","5m"]],C=h=>`${M}${h}.jpg`;n("bgrid").innerHTML=E.map(([h,_,w])=>`<a href="${w}" target="_blank" rel="noopener sponsored" aria-label="${h}"><img src="${C(_)}" alt="${h}" loading="lazy"></a>`).join("");let x=.5,A=.7,I=.615,U=h=>h<x?h*I/x:h<A?I:I+(h-A)*(1-I)/(1-A),G=h=>h<=I?h*x/I:A+(h-I)*(1-A)/(1-I),V=[["Start",0],["Spin",G(.045)],["Alerts",G(.17)],["Inside",G(.33)],["3D",x+.015],["Brokers",G(.665)],["Join",G(.935)]],O=r.goldDays(),Y=[{k:"instagram",name:"Instagram",bg:"linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)",fg:"#ffffff",color:"#e1306c",full:!1,svg:'<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',url:"https://www.instagram.com/nanayawasmahannan/"},{k:"facebook",name:"Facebook",bg:"#ffffff",fg:"#1877f2",color:"#1877f2",full:!0,svg:'<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',url:"https://www.facebook.com/profile.php?id=61595902044097"},{k:"youtube",name:"YouTube",bg:"#ff0000",fg:"#ffffff",color:"#ff3b3b",full:!1,svg:'<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor"/><path fill="#ff0000" d="M10 9.2v5.6l5-2.8z"/>',url:"https://www.youtube.com/@nanayawasmahannan"},{k:"whatsapp",name:"WhatsApp",bg:"#25d366",fg:"#ffffff",color:"#25d366",full:!1,svg:'<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',url:"https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P"},{k:"telegram",name:"Telegram",bg:"#ffffff",fg:"#26a5e4",color:"#26a5e4",full:!0,svg:'<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',url:"https://t.me/iceupdate100"}],le=h=>{let _=h.b.slice(-16);return Math.max(..._.map(w=>w[1]))-Math.min(..._.map(w=>w[2]))},F=O.length?O.slice().sort((h,_)=>le(_)-le(h))[0]:null,H=0,L=6,J=1,fe=null,Te=0,pe={},Me=h=>pe[h]||(pe[h]=n(h)),X={};function ue(h,_,w=16){if(_=Math.round(a(_,0,1)*400)/400,X[h]===_)return;X[h]=_;let N=Me(h);N.style.opacity=_,N.style.transform=_>=1?"none":`translateY(${(1-_)*w}px)`}let ge=(h,_)=>{_=Math.round(a(_,0,1)*400)/400,X[h]!==_&&(X[h]=_,Me(h).style.opacity=_)},De=n("stage"),Se=n("view"),Ae=n("chap"),K=Se.clientWidth||innerWidth,ae=Se.clientHeight||innerHeight,ye=Math.min(devicePixelRatio||1,2),ne=Math.min(ye,1.5),j=!1,T=1,se=172,ve=356,me=15,be=3.5,We=30,Ue=-300,at=140,bt=116,W=70,xe=330,Xe=190,Pe=7.5,Ee=40,Re=()=>ae/(2*Math.tan(Ee/2*u));d.setPixelRatio(ne),d.setSize(K,ae,!1),d.toneMapping=kl,d.toneMappingExposure=o?.95:.1;let Ie=new _y(d,new Yi(K*ne,ae*ne,{type:ir,samples:2}));Ie.setPixelRatio(ne),Ie.setSize(K,ae);let Oe=new Vr(Ee,K/ae,5,2e4);Oe.position.set(0,0,Re());let P=new Ys,S=new Ys,Z=new Uu(-1,1,1,-1,0,1),_e={uV:{value:new Le(K*ne,ae*ne)},uT:{value:0},uA:{value:0},uK:{value:new B(0,0,9)}},he=g?null:Ty({renderer:d,bgCam:Z,still:o});he&&(Object.assign(_e,he.bgExtra),he.resize(K*ne,ae*ne)),S.add(new Ke(new ei(2,2),new Xt({uniforms:_e,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:g?m:by})));let nt=new A0(P,Oe);nt.clear=!1,nt.clearDepth=!0;let tt=new fo(new Le(K,ae),.55,.5,.92),ee=tt.setSize.bind(tt);tt.setSize=(h,_)=>ee(Math.round(h*.6),Math.round(_*.6));let Ne=new T0({uniforms:{tDiffuse:{value:null},uT:{value:0},tB:{value:null},tH:{value:null},uSun:{value:new B},uL:{value:0},uAsp:{value:K/ae},tF:{value:null},uBH:{value:new Kt(.5,.5,.05,0)},uBC:{value:new B(1,.5,1)},uSW:{value:[new Kt,new Kt,new Kt]},uHz:{value:0},uDim:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:g?`uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 d=vUv-.5;c*=1.-dot(d,d)*.5;
      float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`:Ny});Ie.addPass(new A0(S,Z)),Ie.addPass(nt),Ie.addPass(tt),Ie.addPass(new yy),Ie.addPass(Ne);let ut=new fl(d),pt=new Ys;pt.add(new Ke(new Au(100,48,24),new Xt({side:Tr,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}"})));let z=(h,_,w,N,oe,Q,de)=>{let Qe=new Ke(new ei(h,_),new si({color:new ft(Q).multiplyScalar(de),side:Hi}));Qe.position.set(w,N,oe),Qe.lookAt(0,0,0),pt.add(Qe)};z(80,18,0,78,20,16777215,4),z(14,80,88,5,15,14085375,2.2),z(14,80,-88,5,25,15130879,1.6),z(60,30,10,25,-88,16777215,.8),P.environment=ut.fromScene(pt,.02,.1,1e3).texture,P.add(new r1(9476280,.18));let He=new i1(16777215,1.1);He.position.set(-300,600,800),P.add(He);let Ge=new Nu(12101887,.75,0,0),et=new Nu(11070719,.75,0,0);if(P.add(Ge,et),g){let h=new Nu(16766362,.55,0,0),_=new Nu(16760944,.3,0,0);h.position.set(-300,460,760),_.position.set(340,-120,520),P.add(h,_)}let ht=Math.min(8,d.capabilities.getMaxAnisotropy()),Ze=(h,_)=>{let w=document.createElement("canvas");return w.width=h,w.height=_,[w,w.getContext("2d")]},Fe=(h,_=!0,w=!0)=>{let N=new ev(h);return _&&(N.colorSpace=Nh),N.anisotropy=ht,!w&&(N.generateMipmaps=!1,N.minFilter=ji),N},gt="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",Lt=(h,_)=>`${h} ${_}px ${gt}`,xt=(h,_,w,N,oe,Q)=>{h.beginPath(),h.roundRect(_,w,N,oe,Q)};function st(h,_,w,N,oe,Q){h.save(),h.strokeStyle=oe,h.lineWidth=Q,h.lineCap="round";for(let de=0;de<6;de++)h.save(),h.translate(_,w),h.rotate(de*Math.PI/3),h.beginPath(),h.moveTo(0,0),h.lineTo(0,-N),h.moveTo(-N*.3,-N*.72),h.lineTo(0,-N*.48),h.lineTo(N*.3,-N*.72),h.stroke(),h.restore();h.restore()}let Jt=(h,_,w,N,oe)=>{h.fillStyle=oe,h.beginPath(),h.moveTo(_-N*.35,w-N*.45),h.lineTo(_+N*.5,w),h.lineTo(_-N*.35,w+N*.45),h.closePath(),h.fill()},pi=(h,_,w,N,oe)=>{h.fillStyle=oe,h.beginPath(),h.moveTo(_,w-N*.55),h.lineTo(_+N*.45,w),h.lineTo(_,w+N*.55),h.lineTo(_-N*.45,w),h.closePath(),h.fill()};function os(h,_=256){let[w,N]=Ze(_,_),oe=N.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);return h.forEach(([Q,de])=>oe.addColorStop(Q,de)),N.fillStyle=oe,N.fillRect(0,0,_,_),Fe(w,!1)}let Cr=os([[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,.45)"],[.6,"rgba(255,255,255,.1)"],[1,"rgba(255,255,255,0)"]]),Xa=os([[0,"rgba(0,0,0,.9)"],[.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]);function xo(h,_,w,N){let[oe,Q]=Ze(h,_);return Q.shadowColor="#ffffff",Q.shadowBlur=w*.8,Q.strokeStyle="#ffffff",Q.lineWidth=3,xt(Q,w,w,h-w*2,_-w*2,N),Q.stroke(),Q.stroke(),Fe(oe,!1)}let mr={cardFrame:xo(256,160,16,30),phoneFrame:xo(256,530,12,40),holoFrame:(()=>{let[h,_]=Ze(256,512);return _.fillStyle="rgba(255,255,255,.08)",xt(_,4,4,248,504,20),_.fill(),_.strokeStyle="#fff",_.lineWidth=3,_.stroke(),Fe(h,!1)})(),roundA:(()=>{let[h,_]=Ze(256,154);return _.fillStyle="#000",_.fillRect(0,0,256,154),_.fillStyle="#fff",xt(_,0,0,256,154,30),_.fill(),Fe(h,!1)})(),snowMask:(()=>{let[h,_]=Ze(256,256);return _.fillStyle="#000",_.fillRect(0,0,256,256),st(_,128,128,92,"#ffffff",15),Fe(h,!1)})(),bar:(()=>{let[h,_]=Ze(256,8),w=_.createLinearGradient(0,0,256,0);return w.addColorStop(0,"#8f7dff"),w.addColorStop(1,"#5ee7ff"),_.fillStyle=w,_.fillRect(0,0,256,8),Fe(h)})()},Hr=3.103030303030303;function Fi(h){let _=h.createLinearGradient(0,0,204.8,1083);_.addColorStop(0,"#141a33"),_.addColorStop(.6,"#0a0d1a"),_.addColorStop(1,"#121a33"),h.fillStyle=_,h.fillRect(0,0,512,1083);let w=Hr;h.fillStyle="#e9edff",h.textBaseline="middle",h.font=Lt(600,10*w),h.fillText("9:41",20*w,17*w);for(let N=0;N<4;N++)xt(h,(118+N*4)*w,(18-N*1.4)*w,2.6*w,(2+N*1.4)*w,.6*w),h.fill();h.strokeStyle="rgba(233,237,255,.7)",h.lineWidth=.8*w,xt(h,138*w,13.5*w,15*w,7*w,2*w),h.stroke(),xt(h,139.4*w,14.9*w,9.5*w,4.2*w,1.2*w),h.fill(),xt(h,153.6*w,15.8*w,1.2*w,2.4*w,.5*w),h.fill()}let[Wr,Mn]=Ze(512,1083),_a=Fe(Wr);function yn(){let h=Mn,_=Hr;Fi(h),h.textBaseline="top",h.fillStyle="rgba(233,237,255,.8)",h.font=Lt(600,10*_),h.fillText("Ice Update",16*_,31*_),st(h,512-18*_,36*_,5*_,"rgba(233,237,255,.8)",1.2*_),h.fillStyle="rgba(233,237,255,.66)",h.fillText("Gold \xB7 XAUUSD",16*_,47*_);let w=O[H];h.textBaseline="bottom",h.font=Lt(600,8*_),h.fillStyle="rgba(233,237,255,.5)",w&&h.fillText("Replay of real gold \xB7 "+r.dateOf(w.t),16*_,1083-9*_),_a.needsUpdate=!0}let[_o,Mo]=Ze(512,1083),$=Fe(_o);function Ce(){let h=Mo,_=Hr;Fi(h),h.textBaseline="top",h.fillStyle="#e9edff",h.font=Lt(800,20*_),h.fillText("Brokers",16*_,36*_),h.fillStyle="rgba(233,237,255,.66)",h.font=Lt(600,10*_),h.fillText("8 trusted brokers",16*_,62*_),$.needsUpdate=!0}let[we,Je]=Ze(512,133),it=Fe(we,!0,!1),_t="\u2014",ze="",rt="#3ee6a4",b=!0,k=0,[te,q]=Ze(512,512),ie=Fe(te,!0,!0);function ce(){let h=q;h.clearRect(0,0,512,512),h.textAlign="center",h.textBaseline="middle",h.shadowColor="rgba(255,190,100,.7)",h.shadowBlur=16,h.font="700 25px Inter, system-ui, sans-serif",h.fillStyle="rgba(255,236,200,.9)",h.fillText("GOLD \xB7 XAUUSD",256,168),h.font="800 88px Inter, system-ui, sans-serif",h.fillStyle="#fff8ea",h.fillText(_t,256,246),h.font="700 30px Inter, system-ui, sans-serif",h.fillStyle=rt,h.fillText(ze,256,312);let _=O[H].b.slice(0,Math.max(2,L)),w=Math.min(..._.map(Q=>Q[2])),N=Math.max(..._.map(Q=>Q[1])),oe=_.length;h.shadowBlur=12,h.shadowColor=rt,h.strokeStyle=rt,h.lineWidth=4,h.lineJoin="round",h.beginPath(),_.forEach((Q,de)=>{let Qe=166+de/Math.max(1,O[H].b.length-1)*180,Ve=392-(Q[3]-w)/Math.max(.01,N-w)*46;de?h.lineTo(Qe,Ve):h.moveTo(Qe,Ve)}),h.stroke(),h.shadowBlur=0,ie.needsUpdate=!0}function je(){let h=Je,_=Hr;h.clearRect(0,0,512,133),h.textBaseline="top",h.font=Lt(800,22*_),h.fillStyle="#ffffff",h.fillText(_t,16*_,2*_),h.font=Lt(600,10*_),h.fillStyle=rt,h.fillText(ze,16*_,29*_),it.needsUpdate=!0,b=!1,g&&ce()}let[qe,ot]=Ze(512,680),Mt=Fe(qe),Ft=[],Qt=E.map(([h,_],w)=>{let N=new Image,oe=new ur(N);return oe.colorSpace=Nh,oe.anisotropy=ht,N.onload=()=>{oe.needsUpdate=!0;try{d.initTexture(oe)}catch{}St()},N.src=C(_),Ft[w]=N,oe});function St(){let h=ot;h.clearRect(0,0,512,680),Ft.forEach((_,w)=>{if(!_||!_.complete||!_.naturalWidth)return;let N=w%2*274.432,oe=Math.floor(w/2)*179.15306666666666;h.save(),xt(h,N,oe,237.568,142.5408,26),h.clip(),h.drawImage(_,N,oe,237.568,142.5408),h.restore()}),Mt.needsUpdate=!0}let[ui,Di]=Ze(512,123),mi=Fe(ui,!0,!1),qt={e:0,msg:"",dirty:!0};function Pi(h=0){let _=Di,w=a(qt.e,0,1.2),N=t(53,148,w)*3.4133333333333336,oe=t(15.5,30,Math.min(1,w))*3.4133333333333336;if(_.clearRect(0,0,512,123),xt(_,256-N/2,61.5-oe/2,N,oe,oe/2),_.fillStyle="#000",_.fill(),w>.55){let Q=a((w-.55)/.4,0,1);_.globalAlpha=Q,_.textBaseline="middle";let de=256-N/2+47.78666666666667;_.fillStyle="#f3c969",_.beginPath(),_.arc(de,61.5,(2.2+.6*Math.sin(h*6))*3.4133333333333336,0,Math.PI*2),_.fill(),_.font=Lt(700,29.013333333333335),_.fillText(qt.msg.startsWith("Gold")?"LIVE":"ICE",de+20.48,62),_.fillStyle="#ffffff",_.font=Lt(600,30.720000000000002),_.textAlign="right",_.fillText(qt.msg,256+N/2-40.96,62),_.textAlign="left",_.globalAlpha=1}mi.needsUpdate=!0,qt.dirty=!1}let[Ct,fr]=Ze(384,288),ci=Fe(Ct,!0,!1);function Ma(h){let _=O[H];if(!_)return;let w=fr,N=384,oe=288,Q=_.b.slice(0,L),de=_.b.length,Qe=2.526315789473684,Ve=1/0,Ye=-1/0;_.b.forEach(_i=>{Ve=Math.min(Ve,_i[2]),Ye=Math.max(Ye,_i[1])});let wt=_i=>6*Qe+(Ye-_i)/(Ye-Ve)*(oe-12*Qe),mt=N/de;w.clearRect(0,0,N,oe),w.strokeStyle="rgba(255,255,255,.07)",w.lineWidth=2;for(let _i=1;_i<4;_i++)w.beginPath(),w.moveTo(0,oe*_i/4),w.lineTo(N,oe*_i/4),w.stroke();Q.forEach(([_i,ki,Ur,ni],Ei)=>{let Qi=Ei===Q.length-1,Ai=Qi?h:1,Bi=mt*Ei+mt/2,hi=ni>=_i?"#3ee6a4":"#ff6a86",or=wt(Math.min(_i,ni)),Bn=wt(Math.max(_i,ni)),Sr=wt(Ur),ua=wt(ki);w.globalAlpha=Qi?.4+.6*Ai:1,w.strokeStyle=w.fillStyle=hi,w.lineWidth=2,w.beginPath(),w.moveTo(Bi,Sr),w.lineTo(Bi,Sr-(Sr-ua)*Ai),w.stroke();let Ra=Math.max(3,or-Bn)*Ai;w.fillRect(Bi-mt*.32,or-Ra,mt*.64,Ra),w.globalAlpha=1});let Ht=Q[Q.length-1][3],ct=_.b[0][0],Wt=Ht-ct;w.setLineDash([6,6]),w.strokeStyle="rgba(255,255,255,.3)",w.lineWidth=2,w.beginPath(),w.moveTo(0,wt(Ht)),w.lineTo(N,wt(Ht)),w.stroke(),w.setLineDash([]),ci.needsUpdate=!0;let Ri=fe??Ht;_t="$"+(Ri+(Ht-Ri)*e(h)).toFixed(2),h>=1&&(fe=Ht),ze=(Wt>=0?"\u25B2 +":"\u25BC ")+Wt.toFixed(2)+" today",rt=Wt>=0?"#3ee6a4":"#ff6a86",b=!0,qt.e>.5&&qt.msg.startsWith("Gold")&&(qt.msg="Gold "+_t,qt.dirty=!0)}let Ji=3.4594594594594597,[yo,ya]=Ze(512,173),ea=Fe(yo);function oi(){let h=ya,_=Ji;h.clearRect(0,0,512,173),xt(h,0,0,512,173,14*_),h.fillStyle="rgba(246,246,250,.96)",h.fill(),xt(h,12*_,10*_,30*_,30*_,10*_),h.fillStyle="#6a4cff",h.fill(),Jt(h,27*_,25*_,13*_,"#fff"),h.textBaseline="top",h.fillStyle="#17132a",h.font=Lt(600,10.5*_),h.fillText("Lesson 12",52*_,9*_),h.fillStyle="#6a6480",h.font=Lt(500,10*_),h.fillText("Support and resistance",52*_,22*_),xt(h,52*_,37*_,84*_,4*_,2*_),h.fillStyle="#e4e1f2",h.fill(),ea.needsUpdate=!0}let[Xi,Rr]=Ze(512,173),gi=Fe(Xi,!0,!1),zi="",dr=!1,vl=-1;function So(h=0){let _=Rr,w=Ji;if(_.clearRect(0,0,512,173),xt(_,0,0,512,173,14*w),_.fillStyle="rgba(246,246,250,.96)",_.fill(),xt(_,12*w,10*w,30*w,30*w,10*w),_.fillStyle="#17132a",_.fill(),st(_,27*w,25*w,8*w,"#fff",1.8*w),_.textBaseline="top",_.fillStyle="#17132a",_.font=Lt(600,10.5*w),_.fillText("Ask Ice",52*w,11*w),_.fillStyle="#6a6480",_.font=Lt(500,10*w),dr){_.fillText("Ice is typing",52*w,25*w);let N=52*w+_.measureText("Ice is typing ").width;for(let oe=0;oe<3;oe++){let Q=Math.max(0,Math.sin(h*7-oe*.9));_.globalAlpha=.4+.6*Q,_.beginPath(),_.arc(N+oe*7*w,31*w-Q*2*w,1.7*w,0,Math.PI*2),_.fill()}_.globalAlpha=1}else{let N=zi;for(;N.length>1&&_.measureText(N).width>90*w;)N=N.slice(0,-1);_.fillText(N,52*w,25*w)}gi.needsUpdate=!0}function D0([h,_,w,N,oe]){let[Q,de]=Ze(660,120);xt(de,2,2,656,116,36),de.fillStyle="rgba(24,26,40,.95)",de.fill(),de.strokeStyle="rgba(255,255,255,.12)",de.lineWidth=2,de.stroke(),xt(de,24,28,64,64,20),de.fillStyle=h,de.fill();let Qe=56,Ve=60;return _==="play"?Jt(de,Qe,Ve,26,"#fff"):_==="diamond"?pi(de,Qe,Ve,28,"#fff"):st(de,Qe,Ve,16,"#fff",4.4),de.textBaseline="alphabetic",de.fillStyle="#f1f2ff",de.font=Lt(600,24),de.fillText(w,108,54),de.fillStyle="#9aa0c2",de.font=Lt(500,22),de.fillText(N,108,86),de.fillStyle="#8a85a0",de.font=Lt(500,20),de.textAlign="right",de.fillText(oe,636,44),de.textAlign="left",Fe(Q)}let Xu=D.map(D0);function N0(){yn(),Ce(),oi(),So(),Ma(1),je(),St(),Pi(),D.forEach((h,_)=>{let w=D0(h);Xu[_].image=w.image,Xu[_].needsUpdate=!0,w.dispose()})}N0(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(N0);let ta=h=>new ft(6219775).multiplyScalar(h),qu=h=>new ft(16761946).multiplyScalar(h),Ut={titanium:new Ki({color:9211802,metalness:1,roughness:.3,envMapIntensity:1}),band:new Ki({color:1842466,metalness:.1,roughness:.6}),backGlass:new Ki({color:3882571,metalness:0,roughness:.48,envMapIntensity:1.05}),bump:new Ki({color:3816777,metalness:0,roughness:.14,envMapIntensity:1.15}),lensRing:new Ki({color:10790834,metalness:1,roughness:.14,envMapIntensity:1.1}),lensGlass:new Ru({color:329224,metalness:0,roughness:.04,clearcoat:1,iridescence:1,iridescenceIOR:1.5,envMapIntensity:1.4}),pupil:new Ki({color:131587,roughness:.1,metalness:0,emissive:1120836,emissiveIntensity:.5}),dark:new Ki({color:328967,roughness:.4,metalness:0}),flash:new si({color:new ft(16774108)}),logo:new Ki({color:13948896,metalness:1,roughness:.1,envMapIntensity:1.3,alphaMap:mr.snowMask,alphaTest:.45}),scrA:new si({map:_a}),scrB:new si({map:$,transparent:!0,opacity:0,depthWrite:!1}),price:new si({map:it,transparent:!0,depthWrite:!1}),island:new si({map:mi,transparent:!0,depthWrite:!1}),mini:new si({map:Mt,transparent:!0,opacity:0,depthWrite:!1}),chart:new si({map:ci,transparent:!0,depthWrite:!1}),lesson:new si({map:ea,transparent:!0,depthWrite:!1}),ask:new si({map:gi,transparent:!0,depthWrite:!1}),bar:new si({map:mr.bar,transparent:!0,depthWrite:!1}),glow:new si({color:new ft(13221119),transparent:!0,opacity:0,blending:Yt,depthWrite:!1}),glass:new Ki({color:0,metalness:0,roughness:.05,envMapIntensity:1.2,transparent:!0,depthWrite:!1,...g?{blending:Yt}:{blending:Uf,blendSrc:If,blendDst:Of}}),scan:new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uY:{value:0},uO:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}"}),coin:new Ki({color:15317321,metalness:1,roughness:.24,envMapIntensity:1.25}),sweep:new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uS:{value:-1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}"})};Ut.glass.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
vec3 gc=gl_FragColor.rgb;gl_FragColor.rgb=mix(gc,vec3(.3)+.26*(1.-exp(-(gc-.3)*2.2)),step(.3,gc));`)};let Sn={uGd:{value:new Kt(0,0,0,0)},uGk:{value:0},uPI:{value:new ai}},ju=new ai;g||[Ut.titanium,Ut.backGlass,Ut.bump,Ut.lensRing,Ut.logo,Ut.band].forEach(h=>{h.onBeforeCompile=_=>{Object.assign(_.uniforms,Sn),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPI;varying vec3 vGp;`).replace("#include <project_vertex>",`#include <project_vertex>
vGp=(uPI*modelMatrix*vec4(transformed,1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uGd;uniform float uGk;varying vec3 vGp;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
float gR=length(vGp-uGd.xyz)+sin(vGp.y*.11+vGp.x*.07)*9.+sin(vGp.y*.27-vGp.x*.19)*5.;float gA=smoothstep(uGd.w,uGd.w-14.,gR)*uGk;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.5,.13),gA);metalnessFactor=mix(metalnessFactor,1.,gA);roughnessFactor=mix(roughnessFactor,.24,gA);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.55,.12)*exp(-pow((gR-uGd.w)/16.,2.))*1.3*uGk*step(1.,uGd.w)+vec3(.15,.055,.006)*gA*(.6+.4*sin(vGp.y*.03+vGp.x*.045+sin(vGp.x*.05-vGp.y*.021)*2.4));`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
vec3 gH=vec3(1.45,1.,.46);gl_FragColor.rgb=mix(gl_FragColor.rgb,gH*(1.-exp(-gl_FragColor.rgb/gH)),gA);`)},h.customProgramCacheKey=()=>"gold"});let Xy=new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uO:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=${g?"mix(vec3(1.,.6,.2),vec3(1.,.86,.5),.5+.5*sin(a*2.+uT*.1))":"mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1))"};
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`}),Wc={};[["up",6219775],["dn",16738984]].forEach(([h,_])=>{let w=new ft(_);Wc[h]={fill:new si({color:w.clone().multiplyScalar(.9),transparent:!0,opacity:.22,blending:Yt,depthWrite:!1}),edge:new uc({color:w.clone().multiplyScalar(1.6),transparent:!0,opacity:.9,blending:Yt,depthWrite:!1}),wick:new si({color:w.clone().multiplyScalar(1.3),transparent:!0,opacity:.85,blending:Yt,depthWrite:!1})}});let Yu={up:new Ki({color:3136668,emissive:3136668,emissiveIntensity:.45,roughness:.35,metalness:.25}),dn:new Ki({color:15751039,emissive:15751039,emissiveIntensity:.45,roughness:.35,metalness:.25})},Pr=1600,vt={pos:new Float32Array(Pr*3),vel:new Float32Array(Pr*3),col:new Float32Array(Pr*3),size:new Float32Array(Pr),alpha:new Float32Array(Pr),life:new Float32Array(Pr),max:new Float32Array(Pr),drag:new Float32Array(Pr),grav:new Float32Array(Pr),s0:new Float32Array(Pr),kind:new Float32Array(Pr),head:0,dirtyCol:!1},ls=new di,gr={v:new yt(vt.vel,3),p:new yt(vt.pos,3),c:new yt(vt.col,3),s:new yt(vt.size,1),a:new yt(vt.alpha,1)};Object.values(gr).forEach(h=>h.setUsage(un)),vt.vel=gr.v.array,vt.pos=gr.p.array,vt.col=gr.c.array,vt.size=gr.s.array,vt.alpha=gr.a.array,ls.setAttribute("position",gr.p),ls.setAttribute("color",gr.c),ls.setAttribute("size",gr.s),ls.setAttribute("alpha",gr.a),ls.setAttribute("vel",gr.v);let Xc=`attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;uniform float uRef;uniform float uFY;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;if(uRef>.5){float hh=position.y-uFY;vA*=hh>0.?exp(-hh/240.)*.4:0.;}if(vA<.015){gl_PointSize=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(90.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,qc=`varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`,us=new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uD:{value:ne},uRes:{value:new Le(800,1600)},uSt:{value:.055},uRef:{value:0},uFY:{value:0}},vertexShader:Xc,fragmentShader:qc}),U0=new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uD:us.uniforms.uD,uRes:us.uniforms.uRes,uSt:us.uniforms.uSt,uRef:{value:1},uFY:{value:0}},vertexShader:Xc,fragmentShader:qc}),xl=new Ga(ls,us);xl.frustumCulled=!1,xl.renderOrder=50,xl.visible=!1,P.add(xl);let Sa=new Ga(ls,U0);Sa.frustumCulled=!1,Sa.renderOrder=49,Sa.matrixAutoUpdate=!1,Sa.visible=!1,P.add(Sa);let rr={gold:[1,.78,.35],cyan:[.37,.9,1],violet:[.62,.52,1],pink:[1,.42,.66],white:[1,1,1],green:[.2,.95,.6],amber:[1,.58,.18],plasma:[.62,.68,1],fire:[1,.4,.07],ember:[1,.18,.03],mag:[1,.28,.8],instagram:[1,.3,.55],facebook:[.2,.55,1],youtube:[1,.25,.25],whatsapp:[.2,.9,.45],telegram:[.25,.7,1]},vi={x:0,y:1,rx:0,ry:1,tx:0,ty:1,sl:0,on:!1};function hs(h,_,w,N,oe,Q,de,Qe,Ve,Ye=2,wt=0,mt=1.5,Ht=0){g&&(Ve===rr.cyan||Ve===rr.violet||Ve===rr.green||Ve===rr.pink)&&(Ve=Math.random()<.55?rr.gold:rr.amber);let ct=vt.head;vt.head=(vt.head+1)%Pr;let Wt=ct*3;vt.pos[Wt]=h,vt.pos[Wt+1]=_,vt.pos[Wt+2]=w,vt.vel[Wt]=N,vt.vel[Wt+1]=oe,vt.vel[Wt+2]=Q,vt.col[Wt]=Ve[0]*mt,vt.col[Wt+1]=Ve[1]*mt,vt.col[Wt+2]=Ve[2]*mt,vt.life[ct]=0,vt.max[ct]=de,vt.drag[ct]=Ye,vt.grav[ct]=wt,vt.s0[ct]=Qe,vt.size[ct]=Qe,vt.alpha[ct]=0,vt.kind[ct]=Ht,vt.dirtyCol=!0}function qi(h,_,w={}){if(o)return;let{speed:N=320,life:oe=[.6,1.3],size:Q=[2.5,6],pal:de=["gold","cyan","violet"],drag:Qe=2.4,grav:Ve=160,hdr:Ye=1.5}=w,wt=j?Math.ceil(_*.4):_;for(let mt=0;mt<wt;mt++){let Ht=Math.random()*2-1,ct=Math.random()*Math.PI*2,Wt=Math.sqrt(1-Ht*Ht),Ri=N*(.35+Math.random()*.65);hs(h.x,h.y,h.z,Wt*Math.cos(ct)*Ri,Ht*Ri,Wt*Math.sin(ct)*Ri,t(oe[0],oe[1],Math.random()),t(Q[0],Q[1],Math.random())*T,rr[de[Math.random()*de.length|0]],Qe,Ve,Ye)}}function qy(h){let _=0;for(let w=0;w<Pr;w++){if(vt.max[w]<=0)continue;_++,vt.life[w]+=h;let N=vt.life[w]/vt.max[w],oe=w*3;if(N>=1){vt.max[w]=0,vt.alpha[w]=0,vt.size[w]=0,vt.vel[oe]=vt.vel[oe+1]=vt.vel[oe+2]=0;continue}if(nr&&vt.kind[w]!==1){let de=nr.x-vt.pos[oe],Qe=nr.y-vt.pos[oe+1],Ve=nr.z-vt.pos[oe+2],Ye=de*de+Qe*Qe+Ve*Ve,wt=nr.g/(Ye+2500*T*T)*h;if(vt.vel[oe]+=(de-Qe*.9)*wt,vt.vel[oe+1]+=(Qe+de*.9)*wt,vt.vel[oe+2]+=Ve*wt,Ye<500*T*T){vt.life[w]=vt.max[w];continue}}let Q=Math.exp(-vt.drag[w]*h);vt.vel[oe]=vt.vel[oe]*Q-vt.grav[w]*vi.x*h,vt.vel[oe+1]=vt.vel[oe+1]*Q-vt.grav[w]*vi.y*h,vt.vel[oe+2]*=Q,vt.pos[oe]+=vt.vel[oe]*h,vt.pos[oe+1]+=vt.vel[oe+1]*h,vt.pos[oe+2]+=vt.vel[oe+2]*h,vt.kind[w]===1?(vt.alpha[w]=Math.min(1,N*5)*(.45+.45*N)*Math.min(1,(1-N)*7),vt.size[w]=vt.s0[w]*(1+N*.5)):(vt.alpha[w]=Math.min(1,N*12)*Math.pow(1-N,1.4),vt.size[w]=vt.s0[w]*(1-N*.45))}_&&(gr.v.needsUpdate=!0,gr.p.needsUpdate=!0,gr.s.needsUpdate=!0,gr.a.needsUpdate=!0),vt.dirtyCol&&(gr.c.needsUpdate=!0,vt.dirtyCol=!1),xl.visible=_>0,Sa.visible=_>0&&!j&&!(Rt&&Rt.st.on),Sa.visible&&(Sa.matrix.copy(bn),Sa.matrixWorldNeedsUpdate=!0,U0.uniforms.uFY.value=Ue)}let qa={uT:{value:0},uW:{value:new Kt(-9,-9,-9,-9)},uC1:{value:he?he.c1:new ft},uC2:{value:he?he.c2:new ft}},cs=new Ke(new ei(7e3,7e3),new Xt({transparent:!0,depthWrite:!1,uniforms:qa,vertexShader:Ey,fragmentShader:g?`uniform float uT;uniform vec4 uW;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vW;float fh(float n){return fract(sin(n*91.7)*4375.85);}void main(){float d=length(vW.xz);
      vec2 g=vW.xz/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));
      float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){wave+=exp(-pow((d-age*620.)/55.,2.))*(1.-age/2.4);}}
      vec2 li=floor(g+.5);float rz=pow(fract(vW.z/760.-uT*(.16+.2*fh(li.x))+fh(li.x+3.)),14.)*step(q.x,1.6)*step(.55,fh(li.x+8.));float rx=pow(fract(vW.x/760.+uT*(.14+.16*fh(li.y+5.))+fh(li.y)),14.)*step(q.y,1.6)*step(.7,fh(li.y+2.));float run=rz+rx;
      vec3 lc=${g?"vec3(1.,.68,.26)":"mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003))"};
      vec3 col=${g?"vec3(.007,.004,.002)+vec3(.1,.065,.025)*exp(-d*d/90000.)+lc*line*fl*(.045+wave*1.5)+lc*wave*fl*.12":"vec3(.005,.005,.012)+vec3(.05,.047,.09)*exp(-d*d/90000.)+lc*line*fl*(.2+wave*1.8+run*2.2)+lc*wave*fl*.1"};
      gl_FragColor=vec4(col,max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}`:Ay}));cs.rotation.x=-Math.PI/2,cs.renderOrder=1,P.add(cs),!g&&cs.scale.setScalar(3.6);let bn=new ai,I0=new ft(16777215),ar=he?Fy({renderer:d,bgCam:Z,asp:K/ae}):null,Lr=he?zy({renderer:d,bgCam:Z}):null;ar&&P.add(ar.view);let Rt=he?Iy({renderer:d,scene:P,camera:Oe,bgScene:S,bgCam:Z,bgU:_e,sky:he,floorU:qa,RM:bn,still:o,water:Lr,fluid:ar}):null,O0=he?ky({scene:P,col:he.c2}):null,F0={v:1},nr=null,Dt=null,ja=g?null:Oy(),yi=(h,_)=>{ja&&ja.play(h,_)},ba=h=>{try{navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive&&navigator.vibrate(h)}catch{}};Rt&&(Rt.resize(K*ne,ae*ne),Rt.onHit=()=>yi("tinkle",.035));let jt=new cr;P.add(jt);let jc=[],Ku=[],Pt=h=>(Ku.push(h),h),ti=h=>(Ku.push(h),h);function _l(h,_,w,N){let oe=document.createElement("canvas");oe.width=h,oe.height=_;let Q=oe.getContext("2d");w(Q,h,_);let de=Q.getImageData(0,0,h,_).data,Qe=Q.createImageData(h,_),Ve=Qe.data,Ye=(wt,mt)=>de[(Math.min(_-1,Math.max(0,mt))*h+(wt+h)%h)*4]/255;for(let wt=0;wt<_;wt++)for(let mt=0;mt<h;mt++){let Ht=(Ye(mt+1,wt)-Ye(mt-1,wt))*N,ct=(Ye(mt,wt+1)-Ye(mt,wt-1))*N,Wt=Math.hypot(Ht,ct,1),Ri=(wt*h+mt)*4;Ve[Ri]=(-Ht/Wt*.5+.5)*255,Ve[Ri+1]=(ct/Wt*.5+.5)*255,Ve[Ri+2]=(1/Wt*.5+.5)*255,Ve[Ri+3]=255}return Q.putImageData(Qe,0,0),Fe(oe,!1)}function z0(h,_,w,N,oe){h.save(),h.translate(_,_),h.fillStyle="#dcdcdc",h.font=`800 ${oe}px Arial, sans-serif`,h.textAlign="center",h.textBaseline="middle";for(let Q=0;Q<N.length;Q++)h.save(),h.rotate(Q/N.length*Math.PI*2),h.translate(0,-w),h.fillText(N[Q],0,0),h.restore();h.restore()}function B0(h,_,w,N,oe){for(let Q=0;Q<N;Q++){let de=Q/N*Math.PI*2;h.fillStyle="#b4b4b4",h.beginPath(),h.arc(_+Math.cos(de)*w,_+Math.sin(de)*w,oe,0,7),h.fill()}}let k0=null,jy=()=>k0||(k0={front:_l(640,640,(h,_)=>{let w=_/2;h.fillStyle="#000",h.fillRect(0,0,_,_),h.save(),h.translate(w,w);for(let N=0;N<200;N++)h.rotate(Math.PI/100),h.fillStyle=N%2?"#161616":"#030303",h.fillRect(0,-1.3,w*.7,2.6);h.restore(),h.filter="blur(1px)",h.strokeStyle="#a0a0a0",h.lineWidth=5,h.beginPath(),h.arc(w,w,w*.71,0,7),h.stroke(),B0(h,w,w*.955,90,4),z0(h,w,w*.835,"ICE UPDATE \u2022 FREE TRADING LESSONS \u2022 REAL GOLD \u2022 ",33)},6),back:_l(640,640,(h,_)=>{let w=_/2;h.fillStyle="#000",h.fillRect(0,0,_,_),h.save(),h.translate(w,w);for(let N=0;N<48;N++)h.rotate(Math.PI/24),h.fillStyle="#121212",h.beginPath(),h.moveTo(0,0),h.lineTo(w*.7,-6),h.lineTo(w*.7,6),h.fill();h.restore(),h.filter="blur(1.2px)",h.fillStyle="#e6e6e6",h.textAlign="center",h.textBaseline="middle",h.font="700 270px Georgia, serif",h.fillText("\u2744",w,w*.96),h.strokeStyle="#a0a0a0",h.lineWidth=5,h.beginPath(),h.arc(w,w,w*.71,0,7),h.stroke(),B0(h,w,w*.955,90,4),z0(h,w,w*.835,"LEARN \u2022 PRACTISE \u2022 GROW \u2022 ICE UPDATE \u2022 ",33)},6),edge:_l(1024,8,(h,_,w)=>{for(let N=0;N<_;N++){let oe=128+127*Math.sin(N/_*Math.PI*2*150);h.fillStyle=`rgb(${oe},${oe},${oe})`,h.fillRect(N,0,1,w)}},3)}),V0=null,G0=()=>V0||(V0={face:_l(256,256,(h,_)=>{h.fillStyle="#000",h.fillRect(0,0,_,_),h.filter="blur(1.5px)",h.fillStyle="#fff",h.beginPath(),h.arc(128,128,126,0,7),h.fill(),h.fillStyle="#1a1a1a",h.beginPath(),h.arc(128,128,110,0,7),h.fill(),h.strokeStyle="#707070",h.lineWidth=3,h.beginPath(),h.arc(128,128,101,0,7),h.stroke();for(let w=0;w<48;w++){let N=w/48*Math.PI*2;h.fillStyle="#888",h.beginPath(),h.arc(128+Math.cos(N)*93,128+Math.sin(N)*93,2.2,0,7),h.fill()}h.fillStyle="#f0f0f0",h.textAlign="center",h.textBaseline="middle",h.font="700 88px Georgia, serif",h.fillText("\u2744",128,112),h.font="800 34px Arial, sans-serif",h.fillText("ICE",128,178)},5),edge:_l(512,8,(h,_,w)=>{for(let N=0;N<_;N++){let oe=128+127*Math.sin(N/_*Math.PI*2*90);h.fillStyle=`rgb(${oe},${oe},${oe})`,h.fillRect(N,0,1,w)}},3)}),Si=(h,_)=>(h.add(_),jc.push(_),_);function Ml(h,_,w){let N=new yc,oe=-h/2,Q=-_/2;return N.moveTo(oe+w,Q),N.lineTo(oe+h-w,Q),N.absarc(oe+h-w,Q+w,w,-Math.PI/2,0,!1),N.lineTo(oe+h,Q+_-w),N.absarc(oe+h-w,Q+_-w,w,0,Math.PI/2,!1),N.lineTo(oe+w,Q+_),N.absarc(oe+w,Q+_-w,w,Math.PI/2,Math.PI,!1),N.lineTo(oe,Q+w),N.absarc(oe+w,Q+w,w,Math.PI,Math.PI*1.5,!1),N}function Yy(h,_,w){let N=new Tc(Ml(h,_,w),14),oe=N.attributes.position,Q=N.attributes.uv;for(let de=0;de<oe.count;de++)Q.setXY(de,oe.getX(de)/h+.5,oe.getY(de)/_+.5);return Q.needsUpdate=!0,N}let fs=null,ds=null,Ya=null,Ti,bi,xr,wn,Tn=[],Gt={},yl,Sl=[],bo=null,ps,ms,ia,gs=[],bl=[],yS=[],En=[],vs=null,wa=null,Zu=[],Dr=null,wo=null,ra=null,Ka=null,To=[],Yc=[],$u=0,Eo=10,Kc=140,H0=24,Ao=[],wl=!1,Za=null,An=null,xs=null,W0=[],_s,Tl,Co,El,Ms,Ro,Al,Ta,Cn,aa,ys=20,X0=g?60:110,Zc=Array.from({length:X0},()=>({p:new B,v:new B,r:new B,w:new B,age:9,life:0,fy:0}));function $c(){jc.forEach($e=>$e.parent&&$e.parent.remove($e)),jc=[],Ku.forEach($e=>$e.dispose&&$e.dispose()),Ku=[],T=Math.min(K/390,ae/800,1.6),se=172*T,ve=356*T,me=15*T,be=3.5*T,We=30*T,Pe=me/2,jt.position.y=ae*.03,Ue=jt.position.y-ve/2-80*T,bn.makeTranslation(0,Ue,0).multiply(new ai().makeScale(1,-1,1)).multiply(new ai().makeTranslation(0,-Ue,0)),cs.position.y=Ue,Ti=Si(jt,new cr),Ti.rotation.order="XZY",bi=new cr,Ti.add(bi);let h=4*T,_=Pt(new ns(Ml(se,ve,We),{depth:me-2*h,bevelEnabled:!0,bevelThickness:h,bevelSize:be,bevelOffset:-be,bevelSegments:5,curveSegments:14}));_.translate(0,0,-(me-2*h)/2),wn=new Ke(_,[Ut.backGlass,Ut.titanium]),bi.add(wn);let w=Pt(new Qr(1.4*T,1.3*T,me*.62)),N=Pt(new Qr(1.3*T,1.4*T,me*.62));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([$e,Bt])=>{let kt=new Ke(w,Ut.band);kt.position.set($e*(se/2+.05*T),Bt*(ve/2-46*T),0),bi.add(kt)}),[[-1,-1],[1,-1]].forEach(([$e,Bt])=>{let kt=new Ke(N,Ut.band);kt.position.set($e*(se/2-34*T),Bt*(ve/2+.05*T),0),bi.add(kt)});let oe=($e,Bt,kt)=>{let li=new Ke(Pt(new gl(2.4*T,$e*T,5.5*T,2,1*T)),Ut.titanium);li.position.set(Bt,kt,0),bi.add(li)};oe(32,se/2+.5*T,ve*.16),oe(22,-se/2-.5*T,ve*.26),oe(22,-se/2-.5*T,ve*.14),oe(12,-se/2-.5*T,ve*.36);let Q=new Ke(Pt(new gl(14*T,1.2*T,4*T,2,.5*T)),Ut.dark);Q.position.set(0,-ve/2+.2*T,0),bi.add(Q);let de=Pt(new da(.9*T,.9*T,1.2*T,10));for(let $e=0;$e<6;$e++){let Bt=new Ke(de,Ut.dark);Bt.position.set((18+$e*3.4)*T,-ve/2+.2*T,0),bi.add(Bt);let kt=Bt.clone();kt.position.x*=-1,bi.add(kt)}let Qe=se-2*be,Ve=ve-2*be,Ye=We-be,wt=Pt(Yy(Qe,Ve,Ye)),mt=$e=>ve/2-be-$e*T;Gt.A=new Ke(wt,Ut.scrA),Gt.A.position.z=Pe+.2*T,bi.add(Gt.A),Gt.B=new Ke(wt,Ut.scrB),Gt.B.position.z=Pe+.3*T,Gt.B.renderOrder=2,bi.add(Gt.B);let Ht=Qe*133/512;Gt.price=new Ke(Pt(new ei(Qe,Ht)),Ut.price),Gt.price.position.set(0,mt(60)-Ht/2,Pe+.35*T),Gt.price.renderOrder=2,bi.add(Gt.price);let ct=Qe*.84*680/512;Gt.mini=new Ke(Pt(new ei(Qe*.84,ct)),Ut.mini),Gt.mini.position.set(0,mt(84)-ct/2,Pe+.4*T),Gt.mini.renderOrder=3,bi.add(Gt.mini),Gt.island=new Ke(Pt(new ei(150*T,36*T)),Ut.island),Gt.island.position.set(0,mt(17),Pe+.45*T),Gt.island.renderOrder=4,bi.add(Gt.island),Gt.scan=new Ke(wt,Ut.scan),Gt.scan.position.z=Pe+.5*T,Gt.scan.renderOrder=5,bi.add(Gt.scan),Gt.glow=new Ke(wt,Ut.glow),Gt.glow.position.z=Pe+.55*T,Gt.glow.renderOrder=5,bi.add(Gt.glow),Gt.glass=new Ke(wt,Ut.glass),Gt.glass.position.z=Pe+1.9*T,Gt.glass.renderOrder=12,bi.add(Gt.glass),Gt.sweep=new Ke(wt,Ut.sweep),Gt.sweep.position.z=Pe+2*T,Gt.sweep.renderOrder=13,bi.add(Gt.sweep),!g&&(fs=new cr,bi.add(fs),[Gt.A,Gt.B,Gt.price,Gt.mini,Gt.island,Gt.scan,Gt.glow,Gt.glass,Gt.sweep].forEach($e=>fs.add($e)),ds=Vy({G:Pt,M:ti,MAT:Ut,shell:bi,front:fs,k:T,PW:se,PH:ve,D:me,BS:be,RAD:We,zS:Pe,rrShape:Ml,scrGeo:wt,mkC:Ze,ctex:Fe,snowflake:st})),Tn=[["chart",152,114,161,Ut.chart],["lesson",148,50,253.5,Ut.lesson],["ask",148,50,311.5,Ut.ask]].map(([$e,Bt,kt,li,ii],Oi)=>{let tr=Bt*T,Or=kt*T,br=new cr;br.position.set(0,mt(li),Pe+(.8+Oi*.25)*T);let jr=new Ke(Pt(new ei(tr,Or)),ii);jr.renderOrder=6+Oi,br.add(jr),Ti.add(br);let Fr=null;return Oi&&(Fr=new Ke(Pt(new ei(tr*1.15,Or*1.5)),ti(new si({map:Xa,transparent:!0,opacity:0,depthWrite:!1}))),Fr.position.set(0,mt(li)-4*T,Pe+.42*T),Fr.renderOrder=3,Ti.add(Fr)),{grp:br,mesh:jr,w:tr,h:Or,shadow:Fr,i:Oi}});let Wt=84*T,Ri=Pt(new ei(Wt,4*T));Ri.translate(Wt/2,0,0),yl=new Ke(Ri,Ut.bar),yl.position.set(-74*T+52*T,25*T-39*T,.3*T),yl.renderOrder=10,Tn[1].grp.add(yl);let _i=-me/2,ki=new cr;ki.position.set(se/2-47*T,ve/2-47*T,_i),bi.add(ki);let Ur=Pt(new ns(Ml(70*T,70*T,22*T),{depth:1.2*T,bevelEnabled:!0,bevelThickness:1.4*T,bevelSize:1.4*T,bevelOffset:-1.4*T,bevelSegments:4,curveSegments:12}));Ur.translate(0,0,-2.6*T),ki.add(new Ke(Ur,Ut.bump));let ni=-4*T,Ei=Pt(new da(10.5*T,10.5*T,2.4*T,40));Ei.rotateX(Math.PI/2);let Qi=Pt(new Ha(8.3*T,40)),Ai=Pt(new Ha(3.4*T,28)),Bi=Pt(new Ha(3*T,24)),hi=Pt(new Ha(1*T,12));[[12,12],[-14,12],[12,-14]].forEach(([$e,Bt])=>{let kt=new Ke(Ei,Ut.lensRing);kt.position.set($e*T,Bt*T,ni-1.2*T),ki.add(kt);let li=new Ke(Qi,Ut.lensGlass);li.position.set($e*T,Bt*T,ni-2.45*T),li.rotation.y=Math.PI,ki.add(li);let ii=new Ke(Ai,Ut.pupil);ii.position.set($e*T,Bt*T,ni-2.5*T),ii.rotation.y=Math.PI,ki.add(ii)});let or=new Ke(Pt(new Ha(3.6*T,24)),Ut.flash);or.position.set(-14*T,-6*T,ni-.1*T),or.rotation.y=Math.PI,ki.add(or);let Bn=new Ke(Bi,Ut.dark);Bn.position.set(-14*T,-18*T,ni-.1*T),Bn.rotation.y=Math.PI,ki.add(Bn);let Sr=new Ke(hi,Ut.dark);Sr.position.set(-1*T,-1*T,ni-.1*T),Sr.rotation.y=Math.PI,ki.add(Sr);let ua=new Ke(Pt(new ei(42*T,42*T)),Ut.logo);ua.position.set(0,-14*T,_i-.15*T),ua.rotation.y=Math.PI,bi.add(ua),xr=Si(P,bi.clone(!0)),xr.matrixAutoUpdate=!1,xr.visible=!j,Ms=Si(P,new Ke(Pt(new ei(se*2.2,se*.9)),ti(new si({map:Xa,transparent:!0,opacity:.6,depthWrite:!1})))),Ms.rotation.x=-Math.PI/2,Ms.position.set(0,Ue+.5,0),Ms.renderOrder=3,Ro=Si(P,new Ke(Pt(new ei(se*3.4,se*1.4)),ti(new si({map:Cr,color:new ft(10463487).multiplyScalar(.35),transparent:!0,opacity:.8,blending:Yt,depthWrite:!1})))),Ro.rotation.x=-Math.PI/2,Ro.position.set(0,Ue+.8,0),Ro.renderOrder=4;let Ra=ae*1.5,ko=se*1.9;Al=Si(P,new Ke(Pt(new fc(ko,Ra,48,1,!0)),ti(new Xt({transparent:!0,depthWrite:!1,blending:Yt,side:Hi,uniforms:{uO:{value:1},uH:{value:Ra}},vertexShader:"uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}"})))),Al.position.set(0,Ue+Ra/2,-40*T),Al.renderOrder=8;let lr=300,er=new Float32Array(lr*3),Ir=new Float32Array(lr);for(let $e=0;$e<lr;$e++)er[$e*3]=(Math.random()-.5)*K*1.2,er[$e*3+1]=Ue+Math.random()*ae*1.4,er[$e*3+2]=(Math.random()-.5)*900,Ir[$e]=Math.random();let kn=Pt(new di);kn.setAttribute("position",new yt(er,3)),kn.setAttribute("seed",new yt(Ir,1)),Ta=Si(P,new Ga(kn,ti(new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uF:{value:new B(0,0,0)},uFS:{value:0},uS:{value:1.6*ne},uFY:{value:Ue},uHt:{value:ae*1.4},uR:{value:ko},uO:{value:1}},vertexShader:`attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}"})))),Ta.frustumCulled=!1,Ta.renderOrder=9;let Vo=9,Go=new Float32Array(Vo*3),Vi=new Float32Array(Vo);for(let $e=0;$e<Vo;$e++)Go[$e*3]=($e%2?1:-1)*K*(.25+Math.random()*.35),Go[$e*3+1]=(Math.random()-.3)*ae*.9,Go[$e*3+2]=450+Math.random()*350,Vi[$e]=Math.random();let Ni=Pt(new di);Ni.setAttribute("position",new yt(Go,3)),Ni.setAttribute("seed",new yt(Vi,1)),Cn=Si(P,new Ga(Ni,ti(new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uS:{value:70*ne},uO:{value:1}},vertexShader:"attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}"})))),Cn.frustumCulled=!1,Cn.renderOrder=40;let en=Math.max(K,ae)*1.1;if(Co=Si(jt,new Ke(Pt(new ei(en,en)),ti(new si({map:Cr,color:new ft(6969560).multiplyScalar(.42),transparent:!0,opacity:.8,blending:Yt,depthWrite:!1})))),Co.position.z=-320*T,El=Si(jt,new Ke(Pt(new ei(se/.906,ve/.955)),ti(new si({map:mr.phoneFrame,color:ta(1.3),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})))),El.position.z=30*T,Sl=[],bo=null,ps=ms=ia=null,F){let $e=F.b.slice(-16),Bt=$e.length,kt=1/0,li=-1/0;$e.forEach(lt=>{kt=Math.min(kt,lt[2]),li=Math.max(li,lt[1])}),Xe=190*T;let ii=Xe/(li-kt),Oi=ve-50*T,tr=Oi/Bt,Or=Math.min(15*T,tr*.7),br=8*T;ps=new Ke(wt,ti(new si({map:Cr,color:ta(.8),transparent:!0,opacity:0,blending:Yt,depthWrite:!1}))),ps.position.z=Pe+1*T,ps.renderOrder=13,Ti.add(ps),ms=new Ke(Pt(new ei(se-26*T,Oi)),ti(new si({map:mr.holoFrame,color:ta(.8),transparent:!0,opacity:0,blending:Yt,depthWrite:!1,side:Hi}))),ms.renderOrder=14,Ti.add(ms);let jr=Pt(new Qr(1,1,1)),Fr=Pt(new tv(jr));$e.forEach(([lt,Et,zt,Tt],Nt)=>{let Li=Tt>=lt?Wc.up:Wc.dn,Da=(Math.min(lt,Tt)-kt)*ii,an=Math.max(3*T,Math.abs(Tt-lt)*ii),Ol=Math.max(2,(Et-zt)*ii),nn=new cr;nn.position.set(0,tr*(Nt+.5)-Oi/2,Pe+1*T),nn.scale.z=.001,nn.visible=!1;let Wn=new Ke(jr,Li.fill);Wn.scale.set(Or,Or,an),Wn.position.z=br+Da+an/2,Wn.renderOrder=15;let Ds=new lp(Fr,Li.edge);Ds.scale.copy(Wn.scale),Ds.position.copy(Wn.position),Ds.renderOrder=16;let Ns=new Ke(jr,Li.wick);Ns.scale.set(1.6*T,1.6*T,Ol),Ns.position.z=br+((Et+zt)/2-kt)*ii,Ns.renderOrder=15,nn.add(Wn,Ds,Ns),Ti.add(nn);let Us={grp:nn,i:Nt,top:br+(Et-kt)*ii,up:Tt>=lt,g:0,popped:!1,hop:0,b:[lt,Et,zt,Tt]};Sl.push(Us),Et===li&&(bo=Us)});let ha=120,La=new Float32Array(ha*3),re=new Float32Array(ha);for(let lt=0;lt<ha;lt++)La[lt*3]=(Math.random()-.5)*(Qe-20*T),La[lt*3+1]=(Math.random()-.5)*(ve-60*T),re[lt]=Math.random();let Be=Pt(new di);Be.setAttribute("position",new yt(La,3)),Be.setAttribute("seed",new yt(re,1)),ia=new Ga(Be,ti(new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uT:{value:0},uH:{value:Xe},uZ0:{value:Pe+2*T},uOp:{value:0},uS:{value:2.6*T*ne},uC:{value:ta(1.2)}},vertexShader:"attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}"}))),ia.frustumCulled=!1,ia.visible=!1,ia.renderOrder=17,Ti.add(ia),n("hiv").textContent="$"+li.toFixed(2),n("h-h-p").textContent=`Every candle is 5 minutes of real gold, ${r.dateOf(F.t)}.`}xe=Math.min(330,K*.86);let Il=xe*120/660;bl=Xu.map(($e,Bt)=>{let kt=Si(jt,new Ke(Pt(new ei(xe,Il)),ti(new si({map:$e,transparent:!0,opacity:0,depthWrite:!1,side:Hi}))));return kt.renderOrder=30+Bt,kt.visible=!1,{m:kt,i:Bt,flip:0,z:0}}),bt=116*T,W=bt*.6,at=Math.min(140*T,K*.33),gs=E.map(([$e,Bt,kt],li)=>{let ii=Si(jt,new cr);ii.visible=!1,ii.rotation.order="YXZ";let Oi=new Ke(Pt(new ei(bt/.875,W/.8)),ti(new si({map:mr.cardFrame,color:ta(1.2),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})));Oi.position.z=-.6*T,ii.add(Oi);let tr=new Ke(Pt(new ei(bt,W)),ti(new si({map:Qt[li],alphaMap:mr.roundA,transparent:!0})));return tr.userData.url=kt,ii.add(tr),{grp:ii,card:tr,glow:Oi,i:li,n:$e,u:kt}}),_s=Si(jt,new Ke(Pt(new Cu(at*1.2,.8*T,8,200)),ti(new si({color:ta(1.3),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})))),_s.rotation.x=Math.PI/2,Tl=Si(jt,new Ke(Pt(new ei(at*3.4,at*3.4)),ti(new si({map:Cr,color:ta(.3),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})))),Tl.rotation.x=-Math.PI/2,En=[];for(let $e=0;$e<8;$e++){let Bt=$e%3!==1,kt=(16+$e*7%20)*T,li=9*T,ii=Si(jt,new cr);ii.add(new Ke(Pt(new Qr(li,kt,li)),Bt?Yu.up:Yu.dn),new Ke(Pt(new Qr(1.5*T,kt+14*T,1.5*T)),Bt?Yu.up:Yu.dn)),En.push({grp:ii,i:$e,col:Bt?rr.green:rr.pink,sp:.7+$e%3*.15,dead:0,sv:1,svv:0,yo:($e*37%60-30)*T,hist:[]})}let Vn=8*ys,Gn=Pt(new di);wa={p:new yt(new Float32Array(Vn*3),3),c:new yt(new Float32Array(Vn*3),3),s:new yt(new Float32Array(Vn),1),a:new yt(new Float32Array(Vn),1)},Object.values(wa).forEach($e=>$e.setUsage(un)),En.forEach($e=>{for(let Bt=0;Bt<ys;Bt++){let kt=($e.i*ys+Bt)*3;wa.c.array[kt]=$e.col[0]*1.3,wa.c.array[kt+1]=$e.col[1]*1.3,wa.c.array[kt+2]=$e.col[2]*1.3}}),Gn.setAttribute("position",wa.p),Gn.setAttribute("color",wa.c),Gn.setAttribute("size",wa.s),Gn.setAttribute("alpha",wa.a),vs=Si(P,new Ga(Gn,ti(new Xt({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{uD:{value:ne}},vertexShader:Xc,fragmentShader:qc})))),vs.frustumCulled=!1,vs.renderOrder=45,Zu=[0,1,2].map(()=>{let $e=Si(jt,new Ke(Pt(new Cu(1,.012,8,96)),ti(new si({color:ta(2),transparent:!0,opacity:0,blending:Yt,depthWrite:!1}))));return $e.visible=!1,$e}),Za=Si(jt,new Ke(Pt(new ei(1,1)),ti(new si({map:Cr,color:new ft(1,.96,1).multiplyScalar(1.2),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})))),Za.position.z=60*T,Za.renderOrder=60;let tn=Math.min(K,ae)*1.9;An=Si(jt,new Ke(Pt(new ei(tn,tn)),Xy)),An.position.z=-140*T,An.renderOrder=-2;let rn=Pt(new di);rn.setAttribute("position",new yt(new Float32Array(72),3)),rn.attributes.position.setUsage(un),xs=new lp(rn,ti(new uc({color:ta(1.6),transparent:!0,opacity:0,blending:Yt,depthWrite:!1}))),xs.frustumCulled=!1,xs.renderOrder=11,Ti.add(xs),W0=[0,1,2].map(()=>{let $e=new Ke(Pt(new Eu(se*.47,se*.5,72)),ti(new si({color:ta(1.3),transparent:!0,opacity:0,blending:Yt,depthWrite:!1})));return $e.position.z=Pe+1.5*T,$e.renderOrder=14,$e.visible=!1,Ti.add($e),$e});let Hn=G0(),Ps=ti(Ut.coin.clone()),Ho=ti(Ut.coin.clone());if(Ps.normalMap=Hn.edge,Ho.normalMap=Hn.face,Ho.roughness=.2,aa=Si(jt,new Qo(Pt(new da(1,1,.16,48)),[Ps,Ho,Ho],X0)),aa.instanceMatrix.setUsage(un),aa.visible=!1,aa.frustumCulled=!1,g){bi.traverse(Gi=>Gi.layers.set(1)),xr&&xr.traverse(Gi=>Gi.layers.set(1));let $e=Math.min(K*.32,136*T),Bt=$e*.17;Kc=$e,H0=Bt,Dr=Si(Ti,new cr);let kt=jy(),li=ti(new Ru({color:14921029,metalness:1,roughness:.26,envMapIntensity:.95,clearcoat:.15,clearcoatRoughness:.35})),ii=ti(li.clone());ii.side=Hi,ii.roughness=.2;let Oi=ti(li.clone());Oi.normalMap=kt.front,Oi.roughness=.32;let tr=ti(li.clone());tr.normalMap=kt.back,tr.roughness=.32;let Or=ti(li.clone());Or.normalMap=kt.edge,Or.roughness=.22;let br=new Ke(Pt(new da($e,$e,Bt*.7,180,1,!0)),Or);br.rotation.x=Math.PI/2,Dr.add(br);let jr=Pt(new wc([[$e*.85,0],[$e*.872,Bt*.12],[$e*.93,Bt*.165],[$e*.985,Bt*.13],[$e,Bt*.05],[$e,0]].map(([Gi,wr])=>new Le(Gi,wr)),180)),Fr=new Ke(jr,ii);Fr.rotation.x=Math.PI/2,Fr.position.z=Bt*.35,Dr.add(Fr);let ha=new Ke(jr,ii);ha.rotation.x=-Math.PI/2,ha.position.z=-Bt*.35,Dr.add(ha);let La=Pt(new Ha($e*.86,160)),re=new Ke(La,Oi);re.position.z=Bt*.35,Dr.add(re);let Be=new Ke(La,tr);Be.position.z=-Bt*.35,Be.rotation.y=Math.PI,Dr.add(Be);let lt=new Ke(Pt(new ei($e*1.3,$e*1.3)),ti(new si({map:ie,transparent:!0,depthWrite:!1,toneMapped:!1})));lt.position.z=Bt*.35+.7*T,lt.renderOrder=6,Dr.add(lt);let Et=new Ke(Pt(new da($e,$e,Bt,32)),ti(new si({visible:!1})));Et.rotation.x=Math.PI/2,Dr.add(Et),wn=Et,wo=Si(P,Dr.clone(!0)),wo.matrixAutoUpdate=!1,wo.visible=!j;let zt=O[0],Tt=zt.b.map((Gi,wr)=>({c:Gi[3],t:zt.t+wr*3e5})).filter((Gi,wr)=>wr%4===0),Nt=Math.min(...Tt.map(Gi=>Gi.c)),Li=Math.max(...Tt.map(Gi=>Gi.c)),Da=Tt.length,an=Math.min(K*.9,620*T),Ol=an/Da;Eo=Ol*.4;let nn=Eo*.56,Wn=Ue-jt.position.y;$u=60*T,To=[],Tt.forEach((Gi,wr)=>{let sn=3+Math.round((Gi.c-Nt)/(Li-Nt||1)*14);for(let Fl=0;Fl<sn;Fl++)To.push({i:wr,j:Fl,x:-an/2+Ol*(wr+.5),y:Wn+nn*(Fl+.5),top:Fl===sn-1,landed:!1,rot:Math.random()*6.28})}),To.slice().sort((Gi,wr)=>Gi.j-wr.j||Gi.i-wr.i).forEach((Gi,wr,sn)=>Gi.k=wr/sn.length);let Ds=G0(),Ns=ti(li.clone()),Us=ti(li.clone());Ns.normalMap=Ds.edge,Us.normalMap=Ds.face,Us.roughness=.3,ra=Si(jt,new Qo(Pt(new da(Eo,Eo,nn*.92,40)),[Ns,Us,Us],To.length)),ra.instanceMatrix.setUsage(un),ra.frustumCulled=!1,ra.visible=!1,Ka=Si(P,new Qo(ra.geometry,ra.material,To.length)),Ka.instanceMatrix=ra.instanceMatrix,Ka.matrixAutoUpdate=!1,Ka.frustumCulled=!1,Ka.visible=!1;let Pf=document.getElementById("stacks");Yc=[],Pf&&(Pf.innerHTML="",Yc=Tt.map((Gi,wr)=>{let sn=document.createElement("div");return sn.className="tm",sn.textContent=new Date(Gi.t).toISOString().slice(11,16),Pf.appendChild(sn),{el:sn,x:-an/2+Ol*(wr+.5)}}));let Em=document.getElementById("src");Em&&(Em.textContent=`Real gold price \xB7 ${r.dateOf(zt.t)} \xB7 ${new Date(Tt[0].t).toISOString().slice(11,16)}\u2013${new Date(Tt[Da-1].t).toISOString().slice(11,16)} GMT`),ce()}let Pa=46*T,Ls=Pt(new ns(Ml(Pa,Pa,Pa*.24),{depth:6*T,bevelEnabled:!0,bevelThickness:2*T,bevelSize:2*T,bevelSegments:4,curveSegments:10})),Rf=Pt(new ei(Pa,Pa));Ls.translate(0,0,-3*T),Ao=Y.map(($e,Bt)=>{let kt=Si(jt,new cr);kt.visible=!1;let li=new Ke(Ls,ti(new Ru({color:new ft($e.color).multiplyScalar(.6),metalness:.25,roughness:.3,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}))),ii=new Ke(Rf,ti(new Ru({map:Ky($e),roughness:.2,metalness:0,clearcoat:1,clearcoatRoughness:.03,transparent:!0,envMapIntensity:.9})));ii.position.z=5.3*T,li.userData.url=ii.userData.url=$e.url,kt.add(li,ii);let Oi=Si(P,kt.clone(!0));return Oi.matrixAutoUpdate=!1,Oi.visible=!1,{k:$e.k,url:$e.url,grp:kt,side:li,face:ii,mir:Oi,a:0,t0:0,popped:!1}}),he&&he.build({add:Si,G:Pt,M:ti,root:jt,phoneRoot:Ti,PW:se,PH:ve,k:T,RAD:We,D:me,floorY:Ue-jt.position.y}),Rt&&(Rt.build({add:Si,G:Pt,M:ti,shell:bi,front:fs,scrGeo:wt,PH:ve,D:me,zS:Pe,k:T}),Lr.build(T,a(Re()*Math.tan(20*u)*K/ae*1.35,300*T,950*T)),qa.uWB.value.copy(Lr.box),qa.uWPx.value.copy(Lr.px),Dt&&Dt.build({add:Si,G:Pt,M:ti,scrGeo:wt,front:fs,zS:Pe,glowTex:Cr}),Ya=new Ke(wt,ti(new Xt({transparent:!0,depthWrite:!1,uniforms:{uC:{value:new Kt},uT:{value:0},uS:{value:new Le(se-2*be,ve-2*be)},uK:{value:T}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec4 uC;uniform float uT;uniform vec2 uS;uniform float uK;varying vec2 vUv;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
        float hh(vec2 q){vec2 w=q*.034/uK;for(int i=0;i<4;i++){float j=float(i);w+=vec2(sin(w.y*1.5+uT*(.9-.13*j)+j*2.1),cos(w.x*1.4-uT*(.7+.11*j)+j*1.3))*(.72-.1*j);}return (.5+.5*sin(w.x*1.1+w.y*.8))*.8;}
        void main(){vec2 p=(vUv-.5)*uS;float n=vn(p*.05/uK+vec2(0.,uT*.6));float d=length(p-uC.xy)+n*26.*uK;float a=smoothstep(uC.w,uC.w-10.*uK,d)*smoothstep(uC.w-190.*uK,uC.w-95.*uK,d+vn(vec2(p.x*.09/uK,1.))*70.*uK);if(a<.01)discard;
          vec2 e=vec2(2.2*uK,0.);float g0=hh(p),gx=hh(p+e)-g0,gy=hh(p+e.yx)-g0;vec3 N=normalize(vec3(-gx,-gy,.10)),r=reflect(vec3(0.,0.,-1.),N);                        // liquid metal: it mirrors a studio with a big light above and one at the side
          float ev=.05+.34*smoothstep(-.5,.9,r.y)+1.15*smoothstep(.5,.62,r.y)*smoothstep(.97,.85,r.y)+.8*smoothstep(.42,.5,r.x)*smoothstep(.86,.74,r.x)+.25*smoothstep(-.5,-.62,r.x);
          vec3 c=vec3(1.,.5,.085)*ev*.74+vec3(1.,.84,.55)*pow(min(ev,1.4),5.)*.13+vec3(1.,.5,.1)*exp(-pow((d-uC.w)/(6.*uK),2.))*.7;gl_FragColor=vec4(c,a);}`}))),Ya.position.z=Pe+2.1*T,Ya.renderOrder=15,Ya.visible=!1,fs.add(Ya)),um()}function Ky(h){let _=document.createElement("canvas");_.width=_.height=256;let w=_.getContext("2d"),N=Fe(_),oe=de=>{if(w.clearRect(0,0,256,256),w.save(),xt(w,0,0,256,256,60),w.clip(),h.bg.indexOf("gradient")>=0){let Ve=w.createLinearGradient(0,256,256,0);[["#feda75",0],["#fa7e1e",.25],["#d62976",.5],["#962fbf",.75],["#4f5bd5",1]].forEach(([Ye,wt])=>Ve.addColorStop(wt,Ye)),w.fillStyle=Ve}else w.fillStyle=h.bg;w.fillRect(0,0,256,256);let Qe=w.createLinearGradient(0,0,0,256);if(Qe.addColorStop(0,"rgba(255,255,255,.2)"),Qe.addColorStop(.45,"rgba(255,255,255,0)"),Qe.addColorStop(1,"rgba(0,0,0,.12)"),w.fillStyle=Qe,w.fillRect(0,0,256,256),de){let Ve=h.full?22:58;w.drawImage(de,Ve,Ve,256-2*Ve,256-2*Ve)}w.restore(),N.needsUpdate=!0};oe(null);let Q=new Image;return Q.onload=()=>oe(Q),Q.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256" color="'+h.fg+'">'+h.svg+"</svg>"),N}let Zy=0,Po=0,na=0,Jc=0;function Ea(h=.55,_=3.1,w=null){if(o||!Zu.length)return;let N=Zu[Zy++%Zu.length];N.visible=!0,N.position.set(0,-Po,30*T),w?N.material.color.copy(w):N.material.color.copy(g?qu(2.1):ta(2)),gsap.fromTo(N.scale,{x:se*h,y:se*h,z:se*h},{x:se*_,y:se*_,z:se*_,duration:1.15,ease:"power2.out",overwrite:!0}),gsap.fromTo(N.material,{opacity:.85},{opacity:0,duration:1.15,ease:"power2.out",overwrite:!0,onComplete:()=>N.visible=!1})}function Ss(){let h=qa.uW.value;h.set(performance.now()/1e3,h.x,h.y,h.z)}function Ju(h=3,_=null){o||!Za||(Za.position.y=-Po,_?Za.material.color.copy(_):Za.material.color.setRGB(1.2,1.152,1.2),gsap.fromTo(Za.scale,{x:1,y:1},{x:se*h,y:se*h,duration:.6,ease:"power2.out",overwrite:!0}),gsap.fromTo(Za.material,{opacity:.7},{opacity:0,duration:.75,ease:"power2.out",overwrite:!0}))}let Cl=()=>{o||gsap.fromTo(Ut.sweep.uniforms.uS,{value:-.25},{value:1.25,duration:.9,ease:"power2.inOut",overwrite:!0})},At=new B,Rn=new B,$a=new B,Qc=(h=.07,_=.38,w=.7,N=.12)=>{Rt&&!o&&(gsap.killTweensOf(Rt.st),Rt.st.ts=1,gsap.timeline().to(Rt.st,{ts:h,duration:.09,delay:N}).to(Rt.st,{ts:1,duration:w,delay:_,ease:"power2.in"}))},Pn=new B,Lo=new B;function ef(h,_=1.7,w=.34){if(!(!Rt||o)){Ti.updateMatrixWorld();for(let N=0;N<h;N++){let oe=Math.random()<.5?-1:1;Pn.set(oe*se/2,(Math.random()-.5)*ve*.9,0),Ti.localToWorld(Pn),N%3===2?(Lo.set(Pn.x+oe*se*(.2+Math.random()*.7),Ue,Pn.z+(Math.random()-.4)*se),Rt.ripple(Lo.x,Lo.z,1)):Lo.set(Pn.x+oe*se*(.35+Math.random()*.6)*_*.8,Pn.y+(Math.random()-.4)*ve*.5,Pn.z+(Math.random()-.5)*se),Rt.arc(Pn,Lo,w*(.7+Math.random()*.6),N*.045),qi(Lo,8,{speed:150,life:[.25,.6],size:[1.6,3.4],pal:["cyan","white"],grav:60})}yi("zap",.1)}}let q0=0,Xr={x:null,v:[0,0,0,0,0,0]},sa=(h,_)=>{o||(Xr.v[h]+=_)};function $y(h){Rt&&(ef(4),yi("whoosh"),yi("boom",.4),sa(0,(Math.random()<.5?-1:1)*70),sa(4,.9)),na=Math.max(na,.9),Ea(),Ss(),Cl(),qi(h,150,{speed:420,life:[.55,1.3],size:[2.2,5.8],pal:["gold","cyan","violet","white"],drag:2.5,grav:90})}function Jy(h){if(o)return;let _=j?80:200,w=Math.max(K,ae);for(let N=0;N<_;N++){let oe=Math.random()*2-1,Q=Math.random()*Math.PI*2,de=Math.sqrt(1-oe*oe),Qe=w*(.55+Math.random()*.35),Ve=de*Math.cos(Q),Ye=oe,wt=de*Math.sin(Q)*.5;hs(h.x+Ve*Qe,h.y+Ye*Qe,h.z+wt*Qe,-Ve*Qe/.62,-Ye*Qe/.62,-wt*Qe/.62,.62,(2+Math.random()*2.6)*T,rr[["cyan","violet","white","gold"][N%4]],0,0,1.6,1)}}function Qy(h){Rt&&(Qc(.055,.42,.8,.13),Rt.shatter(h,100,{w:se,h:ve,speed:760,size:[5,21],up:170,lite:j}),yi("boom"),yi("crack"),gsap.delayedCall(.1,()=>ef(5,2)),sa(4,1.6)),Ju(3.2),Ea(.4,3.6),na=1.6,gsap.delayedCall(.14,()=>Ea(.3,2.7,qu(2.2))),Ss(),Cl(),qi(h,320,{speed:560,life:[.8,1.8],size:[2.2,6.5],pal:["gold","cyan","violet","white","pink"],drag:1.9,grav:110,hdr:1.6})}function eS(){[[0,["gold","white"]],[.45,["cyan","violet"]],[.9,["pink","gold"]],[1.35,["violet","cyan","white"]]].forEach(([h,_])=>gsap.delayedCall(h,()=>{$a.set((Math.random()-.5)*K*.6,jt.position.y+ae*(.1+Math.random()*.22),(Math.random()-.5)*200),qi($a,150,{speed:430,life:[1.1,2.1],size:[2.2,5.5],pal:_,drag:1.5,grav:170,hdr:1.6})}))}function tf(h,_){for(let w=0;w<h;w++){if(g){let oe=Math.random()*Math.PI*2;At.set(Math.cos(oe)*Kc,Math.sin(oe)*Kc,(Math.random()-.5)*H0)}else Math.random()<.5?At.set((Math.random()<.5?-1:1)*se/2,(Math.random()-.5)*ve,(Math.random()-.5)*me):At.set((Math.random()-.5)*se,(Math.random()<.5?-1:1)*ve/2,(Math.random()-.5)*me);Ti.localToWorld(At),Rn.copy(At).sub($a.set(0,jt.position.y-Po,0)).normalize();let N=90+Math.random()*140;hs(At.x,At.y,At.z,Rn.x*N,Rn.y*N+30,Rn.z*N,.5+Math.random()*.5,(1.8+Math.random()*2.6)*T,rr[_[Math.random()*_.length|0]],2.5,60,1.5)}}setInterval(()=>{let h=H;++L>O[H].b.length&&(H=(H+1)%O.length,L=6,fe=null),H!==h&&yn(),Te=performance.now(),J=0;let _=O[H].b,w=_[L-1][3]>=(_[L-2]||_[L-1])[3];o||gsap.fromTo(Ut.price.color,w?{r:.55,g:1,b:.8}:{r:1,g:.55,b:.65},{r:1,g:1,b:1,duration:.9,overwrite:!0})},o?4e3:700);let Qu="\u201CWhy did gold go up today?\u201D",rf=0,Rl=0,Pl=0;function tS(h){if(o){zi!==Qu&&(zi=Qu,dr=!1,So());return}if(h<Rl){dr&&Math.floor(h*10)!==vl&&(vl=Math.floor(h*10),So(h));return}Pl===0?(zi=Qu.slice(0,++rf),dr=!1,So(h),Rl=h+.06,rf>=Qu.length&&(Pl=1,Rl=h+1.3)):Pl===1?(dr=!0,So(h),Pl=2,Rl=h+2.2):(dr=!1,rf=0,Pl=0,zi="",So(h),Rl=h+.3)}let j0={f:.62};o||gsap.fromTo(j0,{f:0},{f:1,duration:6,ease:"none",repeat:-1});function eh(h){o||(qt.msg=h,gsap.killTweensOf(qt),gsap.timeline().to(qt,{e:1,duration:.6,ease:"back.out(1.7)",onUpdate:()=>qt.dirty=!0}).to(qt,{e:0,duration:.45,ease:"power2.inOut",delay:2.6,onUpdate:()=>qt.dirty=!0}))}o||setInterval(()=>{document.hidden||eh("Gold "+_t)},8e3);let Ii=(()=>{let h=n("bearc"),_=h.getContext("2d"),w=Math.min(2,devicePixelRatio||1);if(h.width=96*w,h.height=136*w,!window.BD)return{frame(){},set(){},poke(){},hop(){}};let N=BD.atlas.map((ni,Ei)=>{if(Ei>1&&Ei!==5)return{ok:!1};let Qi={img:new Image,ok:!1};return Qi.img.onload=()=>Qi.ok=!0,Qi.img.src=R+ni,Qi}),oe=ni=>{let Ei=0;for(;BD.f[ni+Ei];)Ei++;return Ei},Q={idle:oe("idle"),happy:oe("happy"),hello:oe("hello"),rw:oe("rw")},de=o||!Q.rw?"hello":"rw",Qe=0,Ve=0,Ye="idle",wt=null,mt=null,Ht=0,ct="";de==="rw"&&gsap.fromTo("#bear",{x:-130},{x:0,duration:2.2,ease:"power1.inOut",delay:.9,onComplete:()=>{de="hello",Qe=0}});function Wt(ni){Ve+=ni;let Ei=de==="idle"?10:12;for(;Ve>1/Ei;)Ve-=1/Ei,++Qe>=Q[de]&&(Qe=0,de!=="rw"&&(de=Ye));let Qi=de+Qe;if(Qi===ct)return;let Ai=BD.f[Qi]||BD.f.idle0,Bi=N[Ai[0]];if(!Bi||!Bi.ok)return;ct=Qi,_.setTransform(1,0,0,1,0,0),_.clearRect(0,0,h.width,h.height);let hi=h.height*.92/160/(Ai[0]===5&&BD.rwq||1);_.translate(h.width/2,h.height-2*w),_.drawImage(Bi.img,Ai[1],Ai[2],Ai[3],Ai[4],-Ai[5]*hi,-Ai[6]*hi,Ai[3]*hi,Ai[4]*hi)}function Ri(ni){if(ni===wt)return;wt=ni;let Ei=n("bub");if(mt&&mt.kill(),!ni){gsap.to(Ei,{opacity:0,scale:.7,duration:.3});return}Ei.textContent="",gsap.fromTo(Ei,{opacity:0,scale:.7,y:6},{opacity:1,scale:1,y:0,duration:.5,ease:"back.out(1.8)"});let Qi={n:0};mt=gsap.to(Qi,{n:ni.length,duration:o?0:Math.min(.9,ni.length*.03),ease:"none",onUpdate:()=>Ei.textContent=ni.slice(0,Math.round(Qi.n))})}function _i(ni,Ei){performance.now()<Ht||(ni!==Ye&&(Ye=ni,de==="idle"&&(de=ni,Qe=0)),Ri(Ei))}function ki(ni){de!=="rw"&&(de="happy",Qe=0),ni&&(Ri(ni),Ht=performance.now()+1800)}function Ur(){o||gsap.fromTo(h,{y:0},{y:-12,duration:.25,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0})}return h.addEventListener("pointerdown",()=>{Dt?(nh(),Dt.bearThrow(),ki("Catch!")):ki("Hehe! Tap Join free"),Ur()}),{frame:Wt,set:_i,poke:ki,hop:Ur}})(),af=n("fx"),Ja=af.getContext("2d"),bs=[],th=[0,0],nf=-9,_r=0,Y0=()=>{let h=Math.min(2,devicePixelRatio||1);af.width=innerWidth*h,af.height=innerHeight*h,Ja.setTransform(h,0,0,h,0,0)};Y0(),addEventListener("resize",Y0);function iS(){if(!bs.length)return;Ja.clearRect(0,0,innerWidth,innerHeight);let h=performance.now();for(let _=bs.length-1;_>=0;_--){let w=bs[_],N=(h-w.t)/500;if(N>=1){bs.splice(_,1);continue}let oe=1-(1-N)**3,Q=oe*30,de=10*(1-N);Ja.strokeStyle=`rgba(190,230,255,${(1-N)*.8})`,Ja.lineWidth=1.6,Ja.beginPath(),Ja.moveTo(w.x+Math.cos(w.a)*Q,w.y+Math.sin(w.a)*Q),Ja.lineTo(w.x+Math.cos(w.a)*(Q+de),w.y+Math.sin(w.a)*(Q+de)),Ja.stroke()}bs.length||Ja.clearRect(0,0,innerWidth,innerHeight)}let ws=new g1,Ts=new Le,ih={s:1},Mr=!1,Nr=0,xi=0,Ln=0,Dn=0,Do=0,No=0,rh=0,Ci={x:0,y:0,t:-9,s:0},qr=0,oa=-1,sr=!1,yr=0,ah=!1,sf=!0,nh=()=>{sf&&(sf=!1,Dt&&Dt.off(),sh().demo&&K0(0,0,!1,!0))},sh=()=>Dt?Dt.S:{};function K0(h,_,w,N){if(w)sh().demo=!0,Ci.x=h*K,Ci.y=(1-_)*ae,sr=!0,ah=!1;else if(sh().demo){let oe=yr;sr=!1,!N&&oe>.2&&Dt.release(oe,Ci.x/K,1-Ci.y/ae),yr=0,sh().demo=!1}}let la=new Map,fi={on:!1,x:0,y:0,scr:!1,s0:0,u:0,v:0,has:!1},Z0=0,oh=0,Aa=0,Nn=0,Ll=0,Es=!1,lh=[0,0,0],Un=0,In=0,$0=0,J0=0,uh=0,Q0=0,em=()=>{let[h,_]=[...la.values()];return Math.hypot(h[0]-_[0],h[1]-_[1])||1};function rS(h){if(!vi.on)return;let _=1-Math.exp(-h*6),w=vi.x;vi.rx+=(vi.tx-vi.rx)*_,vi.ry+=(vi.ty-vi.ry)*_;let N=Math.hypot(vi.rx,vi.ry)||1,oe=a((N-.15)/.35,0,1);if(vi.x=vi.rx/N*oe,vi.y=t(1,vi.ry/N,oe),ar.up(vi.x,vi.y),vi.sl+=vi.x-w,Math.abs(vi.sl)>.035){let Q=a(vi.sl,-.3,.3)*17;[-260,0,240].forEach(de=>{Lr.drop(200*T,de*T,95*T,Q),Lr.drop(-200*T,de*T,95*T,-Q)}),vi.sl=0}}function aS(h){if(!fi.on||!Dt){fi.has=!1;return}let _=fi.x/K,w=1-(fi.y-(fi.scr?scrollY-fi.s0:0)-_r)/ae;fi.has&&Dt.trail(_,w,_-fi.u,w-fi.v,h),fi.u=_,fi.v=w,fi.has=!0}function tm(h){Aa=h?1:0,Q0=Cs,h?(yi("whoosh"),yi("chime",.3),Ii.poke("Look inside!"),sa(4,1.2)):(yi("crack"),yi("boom",.2)),ba(20)}function nS(h,_){Ts.set(h/K*2-1,-((_-_r)/ae)*2+1),ws.setFromCamera(Ts,Oe);let w=h/K,N=1-(_-_r)/ae,oe=performance.now(),Q=ct=>ct.length?ws.intersectObjects(ct,!1)[0]:null,de=(ct,Wt,Ri)=>{let _i=null,ki=Ri;return ct.forEach(Ur=>{Wt(Ur,At),At.project(Oe);let ni=Math.hypot((At.x*.5+.5)*K-h,(-At.y*.5+.5)*ae-(_-_r));ni<ki&&(ki=ni,_i=Ur)}),_i},Qe=Q(Ao.filter(ct=>ct.grp.visible&&ct.a>.6).flatMap(ct=>[ct.side,ct.face]))||Q(gs.filter(ct=>ct.grp.visible).map(ct=>ct.card));if(Qe){window.open(Qe.object.userData.url,"_blank","noopener");return}if(o)return;let Ve=oe-lh[2]<330&&Math.hypot(h-lh[0],_-lh[1])<44;if(lh=[h,_,oe],ds&&uh>.3){let ct=Q(ds.list.flatMap(Wt=>Wt.hit));if(ct&&!Ve){let Wt=ds.list.find(Ri=>Ri.hit.includes(ct.object));ds.tap(Wt),Ii.poke(Wt.say),qi(ct.point,26,{speed:240,life:[.4,.9],size:[1.8,4],pal:["cyan","gold","white"],grav:60}),yi("tinkle"),yi("zap",.2),ba(12);return}}if(J0>.5){let ct=de(Sl.filter(Wt=>Wt.grp.visible),(Wt,Ri)=>Wt.grp.localToWorld(Ri.set(0,0,Wt.top*.6)),30);if(ct){oS(ct);return}}let Ye=de(En.filter(ct=>ct.grp.visible&&ct.sv>.5),(ct,Wt)=>ct.grp.getWorldPosition(Wt),34);if(Ye){Ye.grp.getWorldPosition(At),sS(Ye,At);return}let wt=Q(bl.filter(ct=>ct.m.visible&&ct.m.material.opacity>.5).map(ct=>ct.m));if(wt){let ct=bl.find(Wt=>Wt.m===wt.object);gsap.fromTo(ct,{flip:0},{flip:Math.PI*2,duration:.9,ease:"back.out(1.5)"}),gsap.fromTo(ct,{z:0},{z:70,duration:.28,yoyo:!0,repeat:1,ease:"power2.out"}),qi(wt.point,40,{speed:320,life:[.4,1],size:[1.8,4.4],pal:["cyan","violet","white"],grav:60}),eh(D[ct.i][2]),yi("ding"),Dt.bend(w,N,.4,.7,.5),ba(12);return}let mt=wn?ws.intersectObjects(uh>.3?[wn,Gt.A]:[wn],!1)[0]:null;if(mt){if(Ve){tm(Aa<.5);return}let ct=bi.worldToLocal(mt.point.clone());gsap.fromTo(ih,{s:1},{s:1.035,duration:.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),eh("Join Ice Update \xB7 free"),Ea(.5,2.2,Dt.cur?Dt.S.cols[1].clone().multiplyScalar(2):null),qi(mt.point,40,{speed:300,life:[.4,.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80}),Dt.onPhone(mt.point.clone(),a(ct.x/(se/2),-1,1),a(ct.y/(ve/2),-1,1));return}let Ht=Dt.wet(w,N,new B);Ht?Dt.onWater(Ht,w,N):Dt.onSky(w,N)}function sS(h,_){h.dead=1.9+Math.random(),h.sv=0,h.hist.length=0,qi(_,60,{speed:380,life:[.4,1.1],size:[2,5],pal:h.col===rr.green?["green","white","gold"]:["pink","white","violet"],grav:120}),h.col===rr.green?rm(_,3,240,220):Rt.shatter(_,8,{speed:300,size:[3,7],up:120,lite:j}),Dt.uvOf(_,Qa),Dt.bend(Qa.x,Qa.y,.35,.6,.4),ar.blast(Qa.x,Qa.y,.7,h.col===rr.green?[.05,.4,.22]:[.45,.1,.26],0,7,.03),yi("pick"),yi("tinkle"),ba(10)}let im=["Pick a power, touch anything!","Hold your finger down!","Tap my phone twice!","Tap me, I'll throw one!","Try fire on the ice!","Swipe the water!"],Qa=new Le,On=null,Uo=null,of=0;function oS(h){On||(On=document.createElement("div"),On.id="cdl",Se.appendChild(On));let _=de=>"$"+de.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),[w,N,oe,Q]=h.b;Uo=h,of=3.6,On.innerHTML=`<b>${h.up?"Up candle":"Down candle"}</b><span>Open ${_(w)}</span><span>High ${_(N)}</span><span>Low ${_(oe)}</span><span>Close ${_(Q)}</span>`,gsap.fromTo(h,{hop:0},{hop:1,duration:.22,yoyo:!0,repeat:1,ease:"power2.out"}),At.set(0,0,h.top),h.grp.localToWorld(At),qi(At,30,{speed:260,life:[.4,.9],size:[1.8,4],pal:[h.up?"cyan":"pink","white"],grav:60}),Ii.poke("Real gold price!"),yi("ding"),ba(10)}if(g)o||addEventListener("pointerdown",h=>{for(let N=0;N<8;N++)bs.push({x:h.clientX,y:h.clientY,a:N/8*Math.PI*2,t:performance.now()});th=[h.clientX/K,1-(h.clientY-_r)/ae],nf=performance.now()/1e3;let _=new B(h.clientX/K*2-1,-((h.clientY-_r)/ae)*2+1,.5).unproject(Oe).sub(Oe.position).normalize(),w=-Oe.position.z/_.z;qi(_.multiplyScalar(w).add(Oe.position),26,{speed:240,life:[.35,.8],size:[1.8,4],pal:["cyan","violet","white"],grav:60})},{passive:!0}),p.addEventListener("pointerdown",h=>{Mr=!0,Ln=Do=h.clientX,No=h.clientY,rh=Dn=performance.now(),xi=0,Nr=((Nr+180)%360+360)%360-180,qr=0,Rt&&!o&&(oa=performance.now(),Ci.x=h.clientX,Ci.y=h.clientY-_r)}),addEventListener("pointermove",h=>{if(Ci.x=h.clientX,Ci.y=h.clientY-_r,Ci.t=performance.now()/1e3,!Mr)return;let _=performance.now(),w=h.clientX-Ln;if(!sr&&Math.hypot(h.clientX-Do,h.clientY-No)>10&&(oa=-1),sr){Ln=h.clientX;return}Nr=a(Nr+w*.45,-160,160),xi=w*.45/Math.max(.008,(_-Dn)/1e3),Ln=h.clientX,Dn=_},{passive:!0}),addEventListener("pointercancel",()=>{Mr=!1,oa=-1,sr=!1}),addEventListener("pointerup",h=>{if(Mr&&(Mr=!1,performance.now()-Dn>90&&(xi=0),Rt&&Math.abs(xi)>420?(qr=Math.sign(xi)*360*a(Math.round(Math.abs(xi)/1100),1,3),xi=a(xi,-1500,1500),yi("whoosh",.2)):xi=a(xi,-500,500),Math.hypot(h.clientX-Do,h.clientY-No)<8&&performance.now()-rh<450)){Ts.set(h.clientX/K*2-1,-((h.clientY-_r)/ae)*2+1),ws.setFromCamera(Ts,Oe);let _=Ao.filter(de=>de.grp.visible&&de.a>.6).flatMap(de=>[de.side,de.face]),w=_.length?ws.intersectObjects(_,!1)[0]:null;if(w){window.open(w.object.userData.url,"_blank","noopener");return}let N=gs.filter(de=>de.grp.visible).map(de=>de.card),oe=N.length?ws.intersectObjects(N,!1)[0]:null;if(oe){window.open(oe.object.userData.url,"_blank","noopener");return}let Q=wn?ws.intersectObject(wn,!1)[0]:null;if(Q&&Rt&&!o){let de=bi.worldToLocal(Q.point.clone()),Qe=a(de.x/(se/2),-1,1),Ve=a(de.y/(ve/2),-1,1);de.z>0&&Rt.crack(de.x/(se-2*be)+.5,de.y/(ve-2*be)+.5),sa(1,Qe*260),sa(0,Ve*170),sa(4,-.9),Rt.shatter(Q.point,16,{w:14*T,h:14*T,speed:330,size:[3,9],up:90,out:1,lite:j}),yi("crack"),ba(14)}Q&&!o&&(gsap.fromTo(ih,{s:1},{s:1.035,duration:.16,ease:"power2.out",yoyo:!0,repeat:1,overwrite:!0}),eh("Join Ice Update \xB7 free"),Ea(.5,2.2),Cl(),qi(Q.point,40,{speed:300,life:[.4,.9],size:[2,4.5],pal:["gold","cyan","white"],grav:80}))}});else{o||addEventListener("pointerdown",Q=>{for(let de=0;de<8;de++)bs.push({x:Q.clientX,y:Q.clientY,a:de/8*Math.PI*2,t:performance.now()})},{passive:!0}),p.addEventListener("contextmenu",Q=>Q.preventDefault()),p.addEventListener("touchmove",Q=>{(sr||Es)&&Q.cancelable&&Q.preventDefault()},{passive:!1});let h=()=>{fi.on=!1};p.addEventListener("touchend",h,{passive:!0}),p.addEventListener("touchcancel",h,{passive:!0}),p.addEventListener("pointerdown",Q=>{nh(),la.set(Q.pointerId,[Q.clientX,Q.clientY]);let de=performance.now();if(Ci.x=Q.clientX,Ci.y=Q.clientY-_r,la.size===2&&!o){Es=!0,Z0=em(),oh=Aa,oa=-1,sr=!1,Mr=!1,fi.on=!1;return}Mr=!0,Ln=Do=Q.clientX,No=Q.clientY,rh=Dn=de,xi=0,In=0,Nr=((Nr+180)%360+360)%360-180,qr=0,!o&&(oa=de),th=[Q.clientX/K,1-(Q.clientY-_r)/ae],nf=de/1e3,fi.on=!0,fi.scr=!1,fi.x=Q.clientX,fi.y=Q.clientY,fi.has=!1}),addEventListener("pointermove",Q=>{if(Ci.x=Q.clientX,Ci.y=Q.clientY-_r,Ci.t=performance.now()/1e3,la.has(Q.pointerId)&&la.set(Q.pointerId,[Q.clientX,Q.clientY]),Es&&la.size===2){Aa=a(oh+(em()/Z0-1)*1.15,0,1);return}if(Q.pointerType==="mouse"&&!fi.on&&Q.target===p&&(fi.on=!0,fi.has=!1,fi.mouse=!0),fi.on&&(fi.x=Q.clientX,fi.y=Q.clientY,fi.mouse&&Q.target!==p&&!Mr&&(fi.on=fi.mouse=!1)),!Mr)return;let de=performance.now(),Qe=Q.clientX-Ln;if(!sr&&Math.hypot(Q.clientX-Do,Q.clientY-No)>10&&(oa=-1),sr){Ln=Q.clientX;return}let Ve=Qe*.45/Math.max(.008,(de-Dn)/1e3);$0>.5?(Un-=Qe*.55,In=-Ve*1.2):(Nr=a(Nr+Qe*.45,-170,170),xi=Ve),Ln=Q.clientX,Dn=de},{passive:!0}),addEventListener("pointercancel",Q=>{la.delete(Q.pointerId),la.size<2&&(Es=!1),Mr=!1,oa=-1,sr=!1,Q.pointerType==="touch"&&fi.on&&(fi.scr=!0,fi.s0=scrollY)}),addEventListener("pointerup",Q=>{if(la.delete(Q.pointerId),Q.pointerType!=="mouse"&&(fi.on=!1),Es){if(la.size<2){Es=!1;let de=Aa>(oh>.5?.7:.3);de!==oh>.5?tm(de):Aa=de?1:0,la.clear()}return}if(Mr){if(Mr=!1,sr){let de=yr;sr=!1,oa=-1,yr=0,xi=0,de>.12&&Dt.release(de,Ci.x/K,1-Ci.y/ae);return}if(oa=-1,performance.now()-Dn>90&&(xi=0,In=0),Math.abs(xi)>420){qr=Math.sign(xi)*360*a(Math.round(Math.abs(xi)/1100),1,3),xi=a(xi,-1500,1500),yi("whoosh",.2);let de=Dt.uvOf(At.set(0,jt.position.y-Po,0),Qa),Qe=Math.sign(xi);for(let Ve=0;Ve<6;Ve++)ar.add(de.x+(Math.random()-.5)*.3,de.y+(Ve/5-.5)*.36,Qe*1.7,(Math.random()-.5)*.4,[.1,.16,.22],0,.04)}else xi=a(xi,-500,500);Math.hypot(Q.clientX-Do,Q.clientY-No)<8&&performance.now()-rh<450&&nS(Q.clientX,Q.clientY)}});let _=(/iP(hone|ad|od)|Mac/.test(navigator.platform||"")?-1:1)/9.81,w=null,N=0,oe=0;o||addEventListener("devicemotion",Q=>{let de=Q.accelerationIncludingGravity;if(!(!de||de.x==null)){if(Math.abs(de.x)+Math.abs(de.y)+Math.abs(de.z)>3){let Qe=(screen.orientation&&screen.orientation.angle||0)*u,Ve=Math.cos(Qe),Ye=Math.sin(Qe),wt=_;vi.on=!0,vi.tx=a((de.x*Ve-de.y*Ye)*wt,-1.2,1.2),vi.ty=a((de.x*Ye+de.y*Ve)*wt,-1.2,1.2)}if(w){let Qe=Math.abs(de.x-w[0])+Math.abs(de.y-w[1])+Math.abs(de.z-w[2]),Ve=performance.now();Qe>17&&(Ve-oe>900&&(N=0),oe=Ve,++N>=5&&(N=0,De.getBoundingClientRect().bottom>innerHeight*.5&&(nh(),Dt.quake())))}w=[de.x,de.y,de.z]}},{passive:!0})}let Ca=new hr,hh=!1;function lS(){if(o||!aa)return;hh=!0,aa.visible=!0;let h=Ue-jt.position.y;Zc.slice(0,60).forEach(_=>{_.p.set((Math.random()-.5)*K*.95,ae*.55+Math.random()*ae*.45,-380+Math.random()*520),_.v.set((Math.random()-.5)*70,-Math.random()*180,(Math.random()-.5)*50),_.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),_.w.set((Math.random()-.5)*9,(Math.random()-.5)*5,(Math.random()-.5)*9),_.age=-Math.random()*1.1,_.life=4.2+Math.random()*1.2,_.fy=h})}function rm(h,_,w=480,N=260){if(o||!aa)return;hh=!0,aa.visible=!0,j&&(_=Math.ceil(_*.4));let oe=0;for(let Q of Zc){if(oe>=_)break;if(Q.age<Q.life)continue;oe++;let de=Math.random()*2-1,Qe=Math.random()*6.283,Ve=Math.sqrt(1-de*de),Ye=w*T*(.35+.75*Math.random());Q.p.set(h.x+(Math.random()-.5)*20*T,h.y-jt.position.y,h.z+(Math.random()-.5)*20*T),Q.v.set(Ve*Math.cos(Qe)*Ye,de*Ye*.7+N*T,Ve*Math.sin(Qe)*Ye*.7),Q.r.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),Q.w.set((Math.random()-.5)*18,(Math.random()-.5)*10,(Math.random()-.5)*18),Q.age=0,Q.life=3+Math.random()*1.4,Q.fy=Ue-jt.position.y}}function uS(h){if(!hh)return;let _=9*T,w=0;Zc.forEach((N,oe)=>{let Q=0;if(N.age<N.life&&(w++,N.age+=h,N.age>0)){if(nr){let Qe=nr.x-N.p.x,Ve=nr.y-jt.position.y-N.p.y,Ye=nr.z-N.p.z,wt=Qe*Qe+Ve*Ve+Ye*Ye,mt=nr.g/(wt+2500*T*T)*h;N.v.x+=(Qe-Ve*.8)*mt,N.v.y+=(Ve+Qe*.8)*mt+1300*h,N.v.z+=Ye*mt,wt<700*T*T&&(N.age=N.life)}N.v.y-=1350*h,N.p.addScaledVector(N.v,h),N.r.x+=N.w.x*h,N.r.y+=N.w.y*h,N.r.z+=N.w.z*h;let de=N.fy+_*.16;N.p.y<de&&(N.p.y=de,Math.abs(N.v.y)>60?(Rt&&(Rt.ripple(N.p.x,N.p.z,.55),yi("tinkle",.05)),N.v.y=-N.v.y*.3,N.w.multiplyScalar(.55)):N.v.y=0,N.v.x*=.8,N.v.z*=.8,N.r.x=t(N.r.x,Math.round(N.r.x/Math.PI)*Math.PI,.2),N.r.z=t(N.r.z,Math.round(N.r.z/Math.PI)*Math.PI,.2),N.w.x*=.8,N.w.z*=.8),Q=_*a((N.life-N.age)/.6,0,1)}Ca.position.copy(N.p),Ca.rotation.set(N.r.x,N.r.y,N.r.z),Ca.scale.setScalar(Math.max(Q,1e-4)),Ca.updateMatrix(),aa.setMatrixAt(oe,Ca.matrix)}),aa.instanceMatrix.needsUpdate=!0,!w&&(hh=!1,aa.visible=!1)}let am=["h-a","h-b","h-n","h-h","h-d","h-c"].map(h=>{let _=n(h).querySelector("h1,h2"),w=[];if(window.SplitText&&!o)try{w=new SplitText(_,{type:"words,chars"}).chars}catch{}return{id:h,chars:w,on:!1}}),hS=h=>h.chars.length&&gsap.fromTo(h.chars,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:.8,stagger:.02,ease:"power3.out",overwrite:!0}),nm=["gold.","lessons.","answers.","brokers."],lf=0;o||setInterval(()=>{let h=n("rot");!h||(X["h-a"]??1)<.5||(lf=(lf+1)%nm.length,gsap.to(h.children,{yPercent:-60,opacity:0,duration:.3,stagger:.015,ease:"power2.in",onComplete:()=>{h.innerHTML=nm[lf].split("").map(_=>`<span>${_}</span>`).join(""),gsap.from(h.children,{yPercent:60,opacity:0,duration:.55,stagger:.03,ease:"power3.out"})}}))},3e3);let sm="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";function om(h,_,w=.6){if(o){h.textContent=_;return}let N=performance.now();cancelAnimationFrame(h._sr);let oe=()=>{let Q=Math.min(1,(performance.now()-N)/(w*1e3)),de=Math.floor(Q*_.length),Qe=_.slice(0,de);for(let Ve=de;Ve<_.length;Ve++)Qe+=_[Ve]===" "?" ":sm[Math.random()*sm.length|0];h.textContent=Qe,Q<1&&(h._sr=requestAnimationFrame(oe))};oe()}let cS=["c1","c2","c3"].map(h=>{let _=n(h).querySelector("b");return{id:h,b:_,text:_.textContent,on:!1}}),lm=[...document.querySelectorAll(".mag,.cta a,.endcta a")];lm.forEach(h=>h.classList.add("mag")),!o&&addEventListener("pointermove",h=>lm.forEach(_=>{let w=_.getBoundingClientRect(),N=h.clientX-(w.left+w.width/2),oe=h.clientY-(w.top+w.height/2),Q=Math.hypot(N,oe)<100;(Q||_._mag)&&(_._mag=Q,gsap.to(_,{x:Q?N*.25:0,y:Q?oe*.25:0,duration:.6,ease:"power3.out"}))}),{passive:!0});let fS=n("lines"),uf="http://www.w3.org/2000/svg",Dl=()=>{let h=document.createElementNS(uf,"g"),_=document.createElementNS(uf,"line"),w=document.createElementNS(uf,"circle");return w.setAttribute("r",3.5),h.append(_,w),fS.appendChild(h),{g:h,l:_,c:w,o:-1}},Io=[Dl(),Dl(),Dl(),Dl(),Dl()];function Oo(h,_,w,N){N=Math.round(N*200)/200,N!==h.o&&(h.o=N,h.g.style.opacity=N),!(N<.01)&&(h.l.setAttribute("x1",_[0].toFixed(1)),h.l.setAttribute("y1",_[1].toFixed(1)),h.l.setAttribute("x2",w[0].toFixed(1)),h.l.setAttribute("y2",w[1].toFixed(1)),h.c.setAttribute("cx",w[0].toFixed(1)),h.c.setAttribute("cy",w[1].toFixed(1)))}let dS=(h,_,w)=>[a(_,h.left+8,h.right-8),a(w,h.top+6,h.bottom-6)],Fo={};function um(){["c1","c2","c3","bk","hi"].forEach(h=>{let _=Me(h);Fo[h]={l:_.offsetLeft,t:_.offsetTop,w:_.offsetWidth}})}let Fn=new B;function hf(h,_=0,w=0,N=0){return Fn.set(_,w,N),h.localToWorld(Fn),Fn.project(Oe),[(Fn.x+1)*.5*K,(1-Fn.y)*.5*ae]}function pS(h,_,w){let N=1e9,oe=-1e9,Q=1e9,de=-1e9;return[[-_/2,-w/2],[_/2,-w/2],[_/2,w/2],[-_/2,w/2]].forEach(([Qe,Ve])=>{let Ye=hf(h,Qe,Ve);N=Math.min(N,Ye[0]),oe=Math.max(oe,Ye[0]),Q=Math.min(Q,Ye[1]),de=Math.max(de,Ye[1])}),{left:N,right:oe,top:Q,bottom:de}}let Nl=null,ch=0;addEventListener("deviceorientation",h=>{h.gamma==null||o||(Nl==null&&(Nl=0,ch=a(h.beta,15,80)),Nl+=(a(h.gamma,-35,35)-Nl)*.006,ch+=(a(h.beta,0,95)-ch)*.006,l.tx=a((h.gamma-Nl)/42,-.5,.5),l.ty=a((h.beta-ch)/50,-.45,.45))},{passive:!0});let hm=n("band").querySelector("p");if(hm&&hm.insertAdjacentHTML("afterend",`<div class="stats">${[[8,"","trusted brokers"],[15,"","candle patterns"],[3,"","free PDF guides"],[0,"$","to join"]].map(([h,_,w])=>`<div class="stat"><b data-n="${h}" data-pre="${_}">${_}${h}</b><span>${w}</span></div>`).join("")}</div>`),!o&&window.ScrollTrigger){document.querySelectorAll(".stat b").forEach(w=>{let N=+w.dataset.n,oe=w.dataset.pre,Q={v:N===0?100:0};w.textContent=oe+Q.v,ScrollTrigger.create({trigger:w,start:"top 90%",once:!0,onEnter:()=>gsap.to(Q,{v:N,duration:1.8,ease:"power2.out",onUpdate:()=>w.textContent=oe+Math.round(Q.v)})})}),document.querySelectorAll(".band h2").forEach(w=>{let N=[w];try{N=new SplitText(w,{type:"words"}).words}catch{}gsap.from(N,{yPercent:60,opacity:0,stagger:.06,duration:.9,ease:"power3.out",scrollTrigger:{trigger:w,start:"top 88%"}})}),document.querySelectorAll(".band > p").forEach(w=>{let N=[];try{N=new SplitText(w,{type:"words"}).words}catch{}N.length&&gsap.fromTo(N,{opacity:.2},{opacity:1,stagger:.05,ease:"none",scrollTrigger:{trigger:w,start:"top 90%",end:"bottom 55%",scrub:!0}})});let h=gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");gsap.set(h,{opacity:0,y:40}),ScrollTrigger.batch(h,{start:"top 92%",onEnter:w=>gsap.to(w,{opacity:1,y:0,stagger:.08,duration:.9,ease:"power3.out"})});let _=null;addEventListener("pointermove",w=>{let N=w.target.closest?w.target.closest(".item,.step,.stat"):null;if(N){let oe=N.getBoundingClientRect(),Q=(w.clientX-oe.left)/oe.width,de=(w.clientY-oe.top)/oe.height;N.style.setProperty("--mx",Q*100+"%"),N.style.setProperty("--my",de*100+"%"),gsap.to(N,{rotateY:(Q-.5)*6,rotateX:-(de-.5)*6,duration:.5,ease:"power2.out",transformPerspective:800})}_&&_!==N&&(gsap.to(_,{rotateY:0,rotateX:0,duration:.7}),_.style.setProperty("--my","-60%")),_=N},{passive:!0})}let cm=h=>`<div class="tr">${h.concat(h).map(([_,w,N])=>`<a href="${N}" target="_blank" rel="noopener sponsored" aria-label="${_}"><img src="${C(w)}" alt="${_}" loading="lazy"></a>`).join("")}</div>`;n("mq1").innerHTML=cm(E),n("mq2").innerHTML=cm([...E].reverse());let fm=n("mq1").firstChild,mS=n("mq2").firstChild,fh=0,As=null,dh=0;addEventListener("resize",()=>{dh=0,As=null});function gS(h){dh||(dh=fm.scrollWidth/2);let _=dh;if(!_)return;let w=.45*h*60;As===null&&(As=-_),fh-=w,fh<-_&&(fh+=_),As+=w,As>0&&(As-=_),fm.style.transform=`translate3d(${fh.toFixed(1)}px,0,0)`,mS.style.transform=`translate3d(${As.toFixed(1)}px,0,0)`}Ae.innerHTML=V.map(([h],_)=>`<button type="button" aria-label="${h}" data-i="${_}"><span>${h}</span></button>`).join(""),Ae.addEventListener("click",h=>{let _=h.target.closest("button");if(!_)return;let w=De.offsetTop+(V[+_.dataset.i][1]+.004)*(De.offsetHeight-innerHeight);v?v.scrollTo(w,{duration:2}):scrollTo({top:w,behavior:o?"auto":"smooth"})});let dm=0,pm=null;if(ja){let h=document.createElement("button"),_=N=>`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.5z" fill="currentColor"/>${N?'<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`;h.type="button",h.id="snd",h.setAttribute("aria-label","Turn sound on"),h.setAttribute("aria-pressed","false"),h.innerHTML=_(!1),h.addEventListener("click",()=>{let N=ja.toggle();h.innerHTML=_(N),h.setAttribute("aria-pressed",N),h.setAttribute("aria-label",N?"Turn sound off":"Turn sound on"),N&&yi("ding")}),document.addEventListener("visibilitychange",()=>ja.hide(document.hidden));let w=document.querySelector("nav");w.insertBefore(h,w.lastElementChild)}$c();function cf(){let h=[];P.traverse(_=>{_.visible||(h.push(_),_.visible=!0)});try{d.compile(P,Oe),d.compile(S,Z)}catch{}h.forEach(_=>_.visible=!1),[_a,$,it,Mt,mi,ci,ea,gi,...Xu,Cr,Xa,mr.roundA,mr.snowMask,mr.cardFrame,mr.phoneFrame,mr.holoFrame,mr.bar].forEach(_=>{try{d.initTexture(_)}catch{}})}cf();let mm=K,ff=ae,gm=0;addEventListener("resize",()=>{K=Se.clientWidth||innerWidth,ae=Se.clientHeight||innerHeight,d.setSize(K,ae,!1),Ie.setSize(K,ae),Oe.aspect=K/ae,Oe.updateProjectionMatrix(),_e.uV.value.set(K*ne,ae*ne),he&&he.resize(K*ne,ae*ne),Rt&&Rt.resize(K*ne,ae*ne),clearTimeout(gm),gm=setTimeout(()=>{Math.abs(K-mm)>2||Math.abs(ae-ff)/ff>.15?(ar&&ar.size(K/ae,df>1?.72:1),mm=K,ff=ae,$c(),cf()):um()},250)});function zo(h){he&&he.resize(K*h,ae*h),Rt&&Rt.resize(K*h,ae*h),ne=h,d.setPixelRatio(h),Ie.setPixelRatio(h),Ie.setSize(K,ae),_e.uV.value.set(K*h,ae*h),us.uniforms.uD.value=h,us.uniforms.uRes.value.set(K*h,ae*h),vs&&(vs.material.uniforms.uD.value=h),Ta&&(Ta.material.uniforms.uS.value=1.6*h),Cn&&(Cn.material.uniforms.uS.value=70*h),ia&&(ia.material.uniforms.uS.value=2.6*T*h)}function vm(){j=!0,ar&&(ar.on=Lr.on=!1),Rt&&(Rt.st.on=!1),tt.enabled=!1,xr&&(xr.visible=!1),zo(1)}let xm=[()=>zo(Math.min(ne,1.3)),()=>{Rt.st.q=.34,Rt.st.every=3,Rt.resize(K*ne,ae*ne),ar.size(K/ae,.72)},()=>zo(1),()=>{Rt.st.on=!1},()=>{ar.on=!1},()=>{Lr.on=!1,vm()}],df=0,Bo=(h=1)=>{for(;h-- >0&&df<xm.length;)xm[df++]()};function vS(){if(Rt&&!o)try{ar.add(.5,.5,0,0,[0,0,0],0,.01),ar.step(.016),Lr.step(.016)}catch{}if(!Rt||o||/[?&]full\b/.test(location.search))return;let h=d.getContext(),_=new Uint8Array(4),w=()=>{Rt.st.n=0,Rt.reflect([cs]),Ie.render(.016),h.readPixels(0,0,1,1,h.RGBA,h.UNSIGNED_BYTE,_)};try{w(),w();let N=performance.now();w(),w(),w();let oe=(performance.now()-N)/3;window.__ms=oe,oe<6.5?zo(Math.min(ye,2)):oe>60?Bo(6):oe>34?Bo(4):oe>22?Bo(3):oe>15?Bo(2):oe>11&&Bo(1)}catch{}}let _m=!1,pf=0,mf=0,ph=0,Mm=0;function xS(h){if(/[?&]full\b/.test(location.search)||(pf+=h,++mf<36))return;let _=pf/mf;pf=0,mf=0,_>.022222222222222223?(ph=0,_m=!0,Rt?Bo():ne>1.01?zo(Math.max(1,ne-.25)):!j&&++Mm>=2&&vm()):_<.017543859649122806?++ph>=4&&Math.abs(Rs)<.002&&!Mm&&!_m&&ne<Math.min(ye,1.75)-.01&&(ph=0,zo(Math.min(ye,1.75,ne+.125))):ph=0}if(Rt){let h=()=>{let w=[];return am.forEach(N=>{if((X[N.id]??(N.id==="h-a"?1:0))<.3)return;let oe=n(N.id);N.chars.forEach(Q=>{Q.isConnected&&w.push(Q)}),oe.querySelectorAll("#rot,p,.endcta a,.follow a").forEach(Q=>w.push(Q))}),["c1","c2","c3","bk","hi"].forEach(N=>{(X[N]??0)>.3&&w.push(n(N))}),w.slice(0,70)},_=n("bearc");if(Dt=Wy({scene:P,camera:Oe,root:jt,spawn:hs,burst:qi,PAL:rr,real:Rt,fluid:ar,water:Lr,bolts:O0,play:yi,buzz:ba,kick:sa,shockAt:Ea,waveAt:Ss,flashAt:Ju,sweepNow:Cl,slowmo:Qc,bear:Ii,floorU:qa,fu:Ne.uniforms,bgU:_e,coinBurst:rm,expo:F0,gsap,view:Se,still:o,letters:h,say:w=>Ii.poke(w),poke:w=>Ii.poke(w),rays:w=>{na=Math.max(na,w)},demoHold:K0,touched:nh,phoneLocal:(w,N)=>{N.copy(w),Ti.updateMatrixWorld(),Ti.worldToLocal(N)},bearUV:()=>{let w=_.getBoundingClientRect();return{x:(w.left+w.width/2)/K,y:1-(w.top+w.height*.35-_r)/ae}},throwHit:w=>{sa(1,(Math.random()-.5)*420),sa(0,-190),sa(4,-1.2),Dt.cur?Dt.onPhone(w,0,0):(yi("splash"),Ea(.4,1.8))},get k(){return T},get W(){return K},get H(){return ae},get PW(){return se},get PH(){return ve},get D(){return me},get FY(){return Ue},get py(){return Po},get lite(){return j},get dpr(){return ne},get vrTop(){return _r},get slant(){return a(vi.x/Math.max(.45,vi.y),-.9,.9)},get phoneRoot(){return Ti},get idle(){return sf},get bodyOn(){return!j&&Dt.S.ult<.5},set pull(w){nr=w},spin:()=>{!Mr&&!qr&&(qr=360,xi=420)}}),/[?&]full\b/.test(location.search)&&(window.__pow=Dt),o||Dt.ui(),$c(),cf(),Rt.st.before=w=>{Sn.uGk.value>.001&&(w?Sn.uPI.value.multiplyMatrices(ju,bn):Sn.uPI.value.copy(ju))},window.BD&&BD.f.happy3){let w=new Image,N=BD.f.happy6||BD.f.happy3;w.onload=()=>he.readBear(w,N),w.src=R+BD.atlas[N[0]]}vS()}let gf=-1,ym=0,vf=0,xf=!1,_f=!1,Mf=!1,yf=!1,Sf=0,bf=-1,Ul=!1,Sm=0,wf=-1,_S=0,Cs=0,Rs=0,mh=0,zn=0,bm=0,Tf=0,Ef=0,Af=0,gh=o?0:1,SS=!1,wm=!1,vh=0,Cf=!1,xh=-1,Tm=0;r.loop(h=>{let _=Math.min(.05,h-(Sm||h));Sm=h,gf<0&&(gf=h);let w=De.getBoundingClientRect(),N=ae,oe=w.bottom>0;_r=Math.min(0,w.bottom-ae),iS(),Ii.frame(_);let Q=w.bottom>innerHeight*.5;if(Q!==pm&&(pm=Q,Ae.style.opacity=Q?1:0,Ae.style.pointerEvents=Q?"auto":"none"),w.bottom<innerHeight&&gS(_),!oe){Ii.set("idle","");return}wm&&xS(_),wm=!0;let de=r.prog(De);if(o)Cs=de;else{let re=Math.exp(-10.5*_),Be=Cs-de,lt=(Rs+10.5*Be)*_;Rs=(Rs-10.5*lt)*re,Cs=de+(Be+lt)*re,Math.abs(de-Cs)<1e-6&&Math.abs(Rs)<1e-5&&(Cs=de,Rs=0)}let Qe=Cs,Ve=Qe,Ye=g?y(Qe):U(Qe),wt=g?0:i(Qe,x,A),mt=e(i(wt,0,.14))*(1-e(i(wt,.86,1)));J<1&&(J=a((performance.now()-Te)/380,0,1),(_S++%3===0||J>=1)&&Ma(J)),b&&(++k%2===0||J>=1)&&je(),(qt.dirty||qt.e>.55&&h-bm>.05)&&(bm=h,Pi(h)),tS(h),yl.scale.x=Math.max(.001,j0.f);let Ht=h-gf,ct=o?1:e(a(Ht/1.5,0,1));d.toneMappingExposure=(o?.95:.12+.83*e(a(Ht/.5,0,1)))*F0.v;let Wt=ja?ja.beat():0,Ri=o?1:g?f(i(Ht,.1,1.1),1.15):f(i(Ht,.62,1.3),1.5),_i=o?1:i(Ht,.75,1.15);Ut.glow.opacity=o?0:Math.sin(Math.PI*i(Ht,.75,1.5))*.35;let ki=c(i(Ye,.035,.09)),Ur=c(i(Ye,.1,.145)),ni=g&&Ye<.145?180*ki+180*Ur:0,Ei=g?0:180*ki+180*Ur+360*(c(i(Ye,.275,.35))+c(i(Ye,.618,.69))+c(i(Ye,.862,.935))),Qi=ni+Ei,Ai=e(i(Ye,.155,.19))*(1-e(i(Ye,.27,.3))),Bi=e(i(Ye,.3,.36))*(1-e(i(Ye,.55,.61))),hi=e(i(Ye,.62,.67))*(1-e(i(Ye,.86,.9))),or=e(i(Ye,.9,.95)),Bn=g?0:c(i(Ye,.325,.4))*(1-c(i(Ye,.535,.59))),Sr=g?0:a(Nn,0,1)*(1-Bi)*(1-hi)*(1-mt),ua=0;J0=mt,$0=hi;let Ra=o?0:g?Math.sin(h*.9)*4:(Math.sin(h*.8)*4.5+Math.sin(h*1.27+1)*2)*T,ko=o||g?0:(Math.sin(h*.53)*4+Math.sin(h*.91+2)*1.5)*T,lr=-18+(o?0:Math.sin(h*.45)*6)+ni+(o?0:(1-e(i(Ht,.62,1.6)))*120);lr=t(lr,0,Math.max(Bi,hi,or,Ai)),lr+=l.x*20*(1-hi)+Ei;let er=t(6,54,Bi)-l.y*8;er=t(er,4,Math.max(hi,Ai));let Ir=t(0,-30,Bi);er=t(er,50,Sr),Ir=t(Ir,-26,Sr),Sr&&(lr=t(lr,Ei,Sr));let kn=g?0:a((800-ae)/120,0,1),Vo=kn*(1-Math.max(Bi,hi,Ai,or,mt)),Go=e(i(Ye,.035,.09)),Vi=t(1,g?.9:.77,Bi)*t(1,.8,Sr)*t(1,.6,hi)*t(1,t(.82,.73,kn),Ai)*t(1,t(.86,.62,kn),or)*(1-.07*Vo)*Math.max(.001,Ri)*ih.s,Ni=Ra+Bi*(g?10:66*T)+Sr*60*T-hi*N*.05+Ai*N*t(.1,.076,kn)+Vo*t(17,-10,Go)-or*N*.14+(1-ct)*20;if(mt>0){let re=e(i(wt,.25,.82));er=t(er,56-l.y*6,mt),lr=t(lr,l.x*10+Ei,mt),Ir=t(Ir,re*35,mt),Vi=t(Vi,1.06,mt),Ni=t(Ni,N*.14+Ra*.5,mt)}if(Mr||(xi+=(-24*(Nr-qr)-(qr?1.45:2)*Math.sqrt(24)*xi)*_,Nr+=xi*_,qr&&Math.abs(Nr-qr)<.6&&Math.abs(xi)<6&&(Nr-=qr,qr=0)),Rt&&(rS(_),aS(_),oa>0&&!sr&&performance.now()-oa>230&&(sr=!0,ah=!1),yr=sr?Math.min(1,yr+_/1.55):0,sr&&(Ci.t=h),sr&&!ah&&yr>.08&&(ah=!0,yi(Dt.cur===3?"grav":"charge",.5),ba(10)),sr&&yr>.3&&Math.random()<_*9&&ba(4+Math.round(6*yr)),Dt.holding(_,h,yr,Ci.x/K,1-Ci.y/ae)),g){if(Ve<.8){let re=i(Ve,.14,.42),Be=e(i(Ve,.4,.5)),lt=e(i(Ve,.55,.64));er=-8+e(re)*1440-l.y*14,lr=t(o?25:Math.sin(h*.7)*38,180+(o?0:Math.sin(h*.6)*12),Be)+l.x*26+(o?0:(1-e(i(Ht,.1,1.7)))*220),Ir=0,Ni=-Math.sin(Math.PI*re)*N*.24+Ra*1.6+(1-ct)*20,Vi=t(1,1.12,Be)*Math.max(.001,1-lt)*Math.max(.001,Ri)*ih.s,Sf=Be*(1-lt);let Et=Math.abs(er-ym)/Math.max(_,.001);!o&&!j&&Et>150&&Vi>.3&&(vf+=_*Math.min(70,Et/16)),Ve>.45&&!xf?(xf=!0,Mf=!0):Ve<.4&&(xf=!1),Ve>.565&&!_f?(_f=!0,yf=!0):Ve<.5&&(_f=!1)}else Vi*=f(i(Ve,.8,.835),1.4),Sf=0;ym=er}if(Rt&&!o){let re=Dt.S.bh.v,Be=Dt.S.ult,lt=ko*(1-hi);if(re>.01&&nr){let Tt=nr.x,Nt=nr.y-(jt.position.y-Ni);lt+=Tt*.34*re,Ni-=Nt*.3*re,lr+=a(Tt/(K*.5),-1,1)*34*re,er-=a(Nt/(ae*.5),-1,1)*24*re,Vi*=1-.16*re}Be>0&&(Vi*=Math.pow(1-Be,1.6),lr+=Be*1080);let Et=[er,lr,Ir,Ni,Vi,lt],zt=[[11,.5],[10,.58],[10,.55],[10,.62],[15,.5],[9,.55]];(!Xr.x||Math.abs(Xr.x[1]-lr)>900)&&(Xr.x=Et.slice(),Xr.v=[0,0,0,0,0,0]);for(let Tt=0;Tt<2;Tt++)for(let Nt=0;Nt<6;Nt++){let Li=_/2;Xr.v[Nt]+=((Et[Nt]-Xr.x[Nt])*zt[Nt][0]*zt[Nt][0]-2*zt[Nt][1]*zt[Nt][0]*Xr.v[Nt])*Li,Xr.x[Nt]+=Xr.v[Nt]*Li}[er,lr,Ir,Ni,Vi,q0]=Xr.x,Vi=Math.max(.001,Vi),Ir-=a((Xr.v[1]+xi)*.011,-9,9),yr>.05&&(er+=(Math.random()-.5)*yr*1.3,Ir+=(Math.random()-.5)*yr*1.1,Vi*=1-yr*.05)}Po=Ni,Ti.position.set(Rt&&!o?q0:ko*(1-hi),-Ni,0),Ti.rotation.set(-er*u,(lr+Nr)*u,-Ir*u-ko*.004),Ti.scale.setScalar(Vi),Ut.scan.uniforms.uY.value=1.3-h*.22%1.3,Ut.scan.uniforms.uO.value=_i;let en=h*.18,Il=o?0:Math.sin(h*1.2)*.5+.5;if(Ge.position.set(Math.cos(en)*420,160+Math.sin(en*.7)*100,260+Math.sin(en)*180),Dt){let re=Dt.S.flash;Ge.intensity=.75+re*3.2,et.intensity=.75+re*2.4+Dt.S.hot*1.5,Ut.titanium.emissive.setRGB(1,.2,.03).multiplyScalar(Dt.S.hot*.55)}et.position.set(-Math.cos(en*.8)*420,-60+Math.cos(en*.5)*100,240-Math.sin(en*.8)*180);let Vn=Ye>.35&&Ye<.57?1:0;Co.material.opacity=(.5+.15*Il+Math.max(Vn,hi,mt)*.2)*ct,Co.position.y=-Ni,Co.scale.setScalar(Vi);let Gn=jt.position.y-Ni-ve/2*Vi-Ue;Ms.material.opacity=.65*a(1-Gn/260,.15,1)*ct,Ms.scale.set(Vi*(1+Gn/400),1,1),Ro.material.opacity=(.8-Bi*.3-mt*.25)*_i,Al.material.uniforms.uO.value=ct*(1-mt*.5),_s.material.opacity=hi*(.55+.25*Il),_s.position.y=-(at*.42+W*.7),_s.scale.setScalar(t(.4,1,hi)),Tl.material.opacity=hi*.6,Tl.position.y=_s.position.y-.5,Tl.scale.setScalar(t(.4,1,hi));let tn=0;for(let re=0;re<V.length;re++)Qe+.001>=V[re][1]&&(tn=re);tn!==wf&&(wf>=0&&!o&&(Ii.hop(),Cf=!0),[...Ae.children].forEach((re,Be)=>{re.classList.toggle("on",Be===tn),re.classList.toggle("show",Be===tn)}),clearTimeout(dm),dm=setTimeout(()=>Ae.querySelectorAll(".show").forEach(re=>re.classList.remove("show")),1600),wf=tn);let rn=a(g?1-e(i(Ve,.52,.58))+e(i(Ve,.92,.97)):1-e(i(Ye,.02,.07))+e(i(Ye,.92,.97)),0,1)*ct;En.forEach(re=>{if(re.grp.visible=rn>.01,!re.grp.visible)return;let Be=re.i/En.length*Math.PI*2+(o?0:h*.32*re.sp)+Qe*6,lt=se*.98*t(.45,1,rn),Et=Math.sin(Be)*lt,zt=Math.cos(Be)*lt*.8,Tt=re.yo+Math.cos(Be)*lt*.22+Math.sin(h*1.2+re.i)*7*T,Nt=0;re.dead>0?(re.dead-=_,re.sv=re.svv=0):(re.svv+=((1-re.sv)*160-11*re.svv)*_,re.sv+=re.svv*_),re.grp.position.set(Et,-Tt,zt),Dt&&Dt.S.bh.v>.02&&nr&&(Nt=e(a(Dt.S.bh.v*1.9-.15-re.i*.1,0,1)),At.set(nr.x,nr.y-jt.position.y,nr.z),re.grp.position.lerp(At,Nt)),re.grp.rotation.set(0,(o?20:h*50+re.i*40)*u+Nt*9,-Math.sin(h+re.i)*12*u),re.grp.scale.setScalar(Math.max(.001,rn*Math.max(0,re.sv)*(1-Nt)))}),bl.forEach(re=>{let Be=o?Ai>.5?1:0:f(i(Ye,.18+re.i*.02,.215+re.i*.02)),lt=e(i(Ye,.265+re.i*.006,.295+re.i*.006)),Et=a(Be*2,0,1)*(1-lt);if(re.a=Be,re.m.visible=Et>.001,!re.m.visible)return;re.m.material.opacity=Et;let zt=t(-ve*.3,-N*.3+re.i*66*T,Be)-lt*N*.25,Tt=t(-40,40+(2-re.i)*14,Be)+lt*80;re.m.position.set((re.i-1)*lt*100,-zt,Tt+re.z*T),re.m.rotation.x=-((1-Be)*-40+lt*12)*u+re.flip,re.m.scale.setScalar(t(.35,1,Be))});let Hn=0;ds&&(Ll+=((Aa-Nn)*90-13*Ll)*_,Nn=Math.max(0,Nn+Ll*_),Aa===0&&Nn<.002&&Math.abs(Ll)<.02&&(Nn=Ll=0),(mt>.05||hi>.2||Aa&&!Es&&Math.abs(Qe-Q0)>.035)&&(Aa=0),uh=o?Bn:Math.max(Bn,Nn*(1-mt)),ua=ds.update(uh,h,_));let Ps=e(i(Ye,.62,.65))*(1-e(i(Ye,.88,.91)));Ti.updateMatrixWorld();let Ho=Math.abs(Ti.matrixWorld.elements[10])/Math.max(.001,Vi),Pa=_i*(1-Ps)*(1-mt)*a((Ho-.12)/.25,0,1);Tn.forEach(re=>{let Be=Ye<.48?f(i(Ye,.35+(re.i+1)*.014,.41+(re.i+1)*.014)):1-e(i(Ye,.53,.57));re.i===2&&(Hn=Be),re.grp.position.z=Pe+(.8+re.i*.25)*T+ua+Math.max(0,g?Be:Math.max(Be,Nn*(1-mt)))*(re.i+1)*(g?62:36)*T,re.shadow&&(re.shadow.position.z=Pe+.42*T+ua),re.mesh.material.opacity=Pa*(g?a(Be*4,0,1):1),re.shadow&&(re.shadow.material.opacity=a(Be,0,1)*.5*Pa,re.shadow.scale.setScalar(1+Math.max(0,Be)*.3))}),Ut.bar.opacity=Pa*(g?a(Hn*4,0,1):1);let Ls=i(Ye,.57,.61);El.material.opacity=Ls>0&&Ls<1?(1-Ls)*.5:0,El.scale.setScalar((1+Ls*.35)*Vi),El.position.y=-Ni,Ut.scrA.color.setScalar(_i),Ut.price.opacity=_i*(1-Ps),Ut.island.opacity=_i,Ut.scrB.opacity=Ps*_i;let Rf=i(Ye,.66,.73),$e=e(i(Ye,.85,.89));Ut.mini.opacity=Ps*a(1-e(i(Ye,.66,.7))+$e,0,1),ps&&(ps.material.opacity=mt*.7,ms.material.opacity=mt*.3,ms.visible=mt>.01,ms.position.z=Pe+8*T+h*.3%1*Xe,ia.visible=mt>.01&&!j,ia.material.uniforms.uOp.value=mt,ia.material.uniforms.uT.value=h,Sl.forEach(re=>{let Be=o?mt>.5?1:0:f(i(wt,.12+re.i*.018,.24+re.i*.018),1.1)*(1-e(i(wt,.84,.95)));re.g=Be,re.grp.visible=Be>.003,re.grp.visible&&re.grp.scale.set(1+re.hop*.5,1+re.hop*.5,Math.max(.001,Be*(1+re.hop*.16)))}));let Bt=s(wt,.42,.84,.04);ge("hi",Bt),!g&&hi>.2?Mr||(Un+=-In*_,In*=Math.exp(-_*1.9),Math.abs(In)<40&&(In*=Math.exp(-_*8),Un+=(Math.round(Un/45)*45-Un)*(1-Math.exp(-_*7)))):Un&&(Un=In=0);let kt=e(i(Ye,.73,.85))*315+Un,li=Ye>.655&&Ye<.895,ii=-1,Oi=-1e9;gs.forEach(re=>{if(re.grp.visible=li,!li)return;let Be=(re.i*45-kt)*Math.PI/180,lt=(o?1:f(i(Rf,re.i*.06,re.i*.06+.5)))*(1-$e),Et=Math.sin(Be)*at,zt=Math.cos(Be)*at,Tt=Math.cos(Be)*at*.42+10*T+(o?0:Math.sin(h*1.2+re.i)*2.5*T),Nt=Math.max(0,Math.cos(Be))**4;re.grp.position.set(Et*lt,-(Tt*lt-(1-lt)*N*.02)+Nt*6*T,zt*lt),re.grp.rotation.set(-(1-lt)*50*u,-Math.sin(Be)*22*lt*u,0),re.grp.scale.setScalar(t(.25,1+Nt*.16,lt)),re.card.material.opacity=t(.2,.6+.4*Nt,a(lt,0,1)),!g&&re.card.material.color.setScalar(.8),re.pulse=(re.pulse||0)*Math.exp(-_*3),re.glow.material.opacity=Nt*a(lt,0,1)*(g?.55:.4)+re.pulse*(g?.7:.35),zt*lt>Oi&&(Oi=zt*lt,ii=re.i)});let tr=s(Ye,.72,.86,.02);if(ge("bk",tr),tr>0&&ii!==bf&&(bf>=0&&(xh=ii),bf=ii,om(n("bkn"),gs[ii].n,.5),!o&&gsap.fromTo("#bkn",{y:8,opacity:.4},{y:0,opacity:1,duration:.5,ease:"power3.out",overwrite:!0})),Ye>.935&&!Ul?(Ul=!0,lS(),Ii.poke(),Ii.hop(),Rt&&(Qc(.1,.3,.6,.16),Rt.shatter($a.set(0,jt.position.y-Ni,0),80,{w:se*.8,h:ve*.8,speed:640,size:[5,18],up:200,lite:j}),gsap.delayedCall(.08,()=>ef(5,2)),yi("crack"),yi("boom"),ba([18,40,30])),Ea(.5,3.6),Ss(),Ju(2.4),eS()):Ye<.9&&(Ul=!1),uS(_),Oe.position.set(0,mt*90+hi*30,Re()*t(1,1.05,or)*t(1,.97,mt)),Oe.lookAt(0,-mt*20+hi*8,0),Oe.updateMatrixWorld(),P.updateMatrixWorld(),xr&&Rt&&(xr.visible=!j&&!Rt.st.on),xr&&xr.visible&&(xr.matrix.multiplyMatrices(bn,bi.matrixWorld),xr.updateMatrixWorld(!0)),Dr&&(tt.strength>.4&&(tt.strength=.36),Dr.scale.setScalar(1-.3*hi-.2*or+(o?0:Math.sin(h*1.7)*.006)),Dr.updateMatrixWorld(!0),wo.visible=!j,!j&&(wo.matrix.multiplyMatrices(bn,Dr.matrixWorld),wo.updateMatrixWorld(!0))),us.uniforms.uRes.value.set(K*ne,ae*ne),$a.set(0,jt.position.y-Ni,0),g){for(;vf>=1;)vf-=1,tf(1,["gold","white","amber"]);if($a.set(0,jt.position.y-Ni,0),Mf&&(Mf=!1,Ea(.5,3.4,qu(2.2)),Ss(),Cl(),na=1.3,qi($a,150,{speed:420,life:[.5,1.3],size:[2.2,5.6],pal:["gold","amber","white"],drag:2.3,grav:120})),yf&&(yf=!1,Ju(2.2),Ea(.3,3.8,qu(2.4)),Ss(),na=1.6,qi($a,320,{speed:600,life:[.7,1.7],size:[2.2,6.2],pal:["gold","amber","white"],drag:1.8,grav:160,hdr:1.6})),ra){let re=Ve>.57&&Ve<.83;if(ra.visible=re,Ka.visible=re&&!j,re){let lt=e(i(Ve,.785,.81));To.forEach((Et,zt)=>{let Tt=.58+Et.k*.14,Nt=Ve>Tt,Li=o?1:f(i(Ve,Tt,Tt+.035),1.25);Ca.position.set(Et.x,Et.y+(1-Li)*N*.6,$u),Ca.rotation.set(0,Et.rot,0),Ca.scale.setScalar(Nt?Math.max(.001,1-lt):.001),Ca.updateMatrix(),ra.setMatrixAt(zt,Ca.matrix),Nt&&Li>=.999&&!Et.landed?(Et.landed=!0,Et.top&&!o&&(At.set(Et.x,Et.y+Eo*.3,$u),jt.localToWorld(At),qi(At,22,{speed:200,life:[.35,.8],size:[1.8,4],pal:["gold","white"],grav:80,drag:2.6}),Et.i===0&&Ss())):Nt||(Et.landed=!1)}),ra.instanceMatrix.needsUpdate=!0,Ka.visible&&(Ka.matrix.multiplyMatrices(bn,jt.matrixWorld),Ka.matrixWorldNeedsUpdate=!0)}let Be=e(i(Ve,.6,.66))*(1-e(i(Ve,.78,.8)));Yc.forEach(lt=>{Be>.01&&(At.set(lt.x,Ue-jt.position.y,$u+Eo*1.2),jt.localToWorld(At),At.project(Oe),lt.el.style.left=((At.x*.5+.5)*K).toFixed(1)+"px",lt.el.style.top=((-At.y*.5+.5)*ae+8).toFixed(1)+"px"),lt.el.style.opacity=Be.toFixed(3)})}}!o&&!g&&(vh===0&&(vh=1,Jy(At.set(0,jt.position.y,0))),vh===1&&Ht>.62&&(vh=2,Qy(At.set(0,jt.position.y,0)))),Cf&&(Cf=!1,$y($a.set(0,jt.position.y-Ni,0))),bl.forEach(re=>{(re.a||0)>.55&&!re.popped&&re.m.visible?(re.popped=!0,re.m.getWorldPosition(At),qi(At,26,{speed:220,life:[.4,.9],size:[2,4.5],pal:["cyan","violet","white"],grav:40}),yi("ding",.1)):(re.a||0)<.1&&(re.popped=!1)});let Or=Math.abs(Qi-Tm)/Math.max(_,.001);if(Tm=Qi,!o&&!j&&ct>.9&&(Or>70&&tf(Math.min(5,Math.floor(Or/110*_*60+Math.random())),["cyan","violet","gold"]),Math.abs(xi)>140&&tf(Math.min(4,Math.floor(Math.abs(xi)/160*_*60+Math.random())),["cyan","white"])),!o&&ct>.5)for(Jc+=_*(j?6:16);Jc>=1;){Jc-=1;let re=(Math.random()-.5)*se*2.4,Be=(Math.random()-.5)*se*1.4-20*T;hs(re,Ue+2,Be,(Math.random()-.5)*18,38+Math.random()*62,(Math.random()-.5)*18,1.8+Math.random()*1.4,(1.3+Math.random()*1.9)*T,rr[["cyan","violet","gold","cyan"][Math.random()*4|0]],.25,-14,1.3)}let br=a(Hn,0,1)*Pa;if(xs.material.opacity=br*.85,br>.01){let re=xs.geometry.attributes.position.array,Be=0;if(Tn.forEach(lt=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([Et,zt])=>{let Tt=Et*lt.w/2,Nt=lt.grp.position.y+zt*lt.h/2;re[Be++]=Tt,re[Be++]=Nt,re[Be++]=Pe+.5*T+ua,re[Be++]=Tt,re[Be++]=Nt,re[Be++]=lt.grp.position.z})}),xs.geometry.attributes.position.needsUpdate=!0,!j&&br>.4)for(Rn.set(0,0,1).transformDirection(Ti.matrixWorld),zn=Math.min(6,zn+_*110);zn>=1;){zn-=1;let lt=Tn[1+(Math.random()*2|0)],Et=Math.random()<.5?-1:1,zt=Math.random()<.5?-1:1;At.set(Et*lt.w/2,lt.grp.position.y+zt*lt.h/2,Pe+.5*T+ua),Ti.localToWorld(At);let Tt=110+Math.random()*80;hs(At.x,At.y,At.z,Rn.x*Tt,Rn.y*Tt,Rn.z*Tt,.55+Math.random()*.4,(1.6+Math.random()*1.8)*T,rr.cyan,0,0,1.6)}}if(W0.forEach((re,Be)=>{let lt=(h*.45+Be/3)%1;re.visible=mt>.01,re.scale.setScalar(.12+lt*.95),re.material.opacity=(1-lt)*mt*.55}),Sl.forEach(re=>{re.g>.85&&!re.popped&&re.grp.visible?(re.popped=!0,At.set(0,0,re.top),re.grp.localToWorld(At),qi(At,10,{speed:150,life:[.35,.7],size:[1.8,3.6],pal:[re.up?"cyan":"pink","white"],grav:30,drag:2.6})):re.g<.1&&(re.popped=!1)}),xh>=0){yi("tinkle");let re=gs[xh];re.card.getWorldPosition(At),qi(At,34,{speed:260,life:[.4,.9],size:[2,4.5],pal:["gold","cyan","white"],grav:50}),re.pulse=1,xh=-1}if(hi>.5&&!j&&!o)for(zn=Math.min(6,zn+_*110);zn>=1;zn--){let re=Math.random()*Math.PI*2;At.set(Math.cos(re)*at*1.2,_s.position.y,Math.sin(re)*at*1.2),jt.localToWorld(At),hs(At.x,At.y,At.z,0,50+Math.random()*60,0,1.2+Math.random()*.6,(1.8+Math.random()*2)*T,rr[Math.random()<.7?"cyan":"violet"],.4,-10,1.4)}if(Ao.length){or>.5&&ct>.9&&!wl?(wl=!0,Ao.forEach((Be,lt)=>{Be.t0=h+.2+lt*.13,Be.popped=!1}),!o&&qi(At.set(0,jt.position.y-Ni,40*T),60,{speed:300,life:[.4,.9],size:[2,4.5],pal:["instagram","facebook","youtube","whatsapp","telegram"],grav:40})):or<.2&&wl&&(wl=!1);let re=se*.98;Ao.forEach((Be,lt)=>{Be.a=wl?o?1:a((h-Be.t0)/.75,0,1):Math.max(0,Be.a-_*3);let Et=Be.a,zt=o?Et>0?1:0:f(Et,1.6),Tt=o?1:e(Et);if(Be.grp.visible=zt>.01,!Be.grp.visible){Be.mir.visible=!1;return}let Nt=(o?0:h*.3)+lt*Math.PI*2/5+.35,Li=re*Tt;Be.grp.position.set(Math.sin(Nt)*Li,-Ni+ve*.05-Math.cos(Nt)*Li*.1+(o?0:Math.sin(h*1.2+lt*1.7)*4*T),Math.cos(Nt)*Li*.9+12*T),Be.grp.rotation.set(o?0:Math.sin(h*.8+lt)*.08,-Math.sin(Nt)*.5+(1-Tt)*3.2,o?0:Math.sin(h*.6+lt*2)*.05),Be.grp.scale.setScalar(Math.max(zt,.001)),Et>=1&&!Be.popped&&(Be.popped=!0,Be.grp.getWorldPosition(At),qi(At,36,{speed:220,life:[.45,1],size:[2,4.4],pal:[Be.k,Be.k,"white"],grav:50})),Be.grp.updateMatrixWorld(!0),!j&&xr&&!(Rt&&Rt.st.on)?(Be.mir.visible=!0,Be.mir.matrix.multiplyMatrices(bn,Be.grp.matrixWorld),Be.mir.updateMatrixWorld(!0)):Be.mir.visible=!1})}if(vs){let re=rn>.01&&!o&&!j,Be=wa;mh+=_;let lt=mh>=.016129032258064516;lt&&(mh=Math.min(mh-.016129032258064516,.016129032258064516)),En.forEach(Et=>{if(re)if(Et.grp.getWorldPosition(At),lt||!Et.hist.length){let zt=Et.hist.length>=ys?Et.hist.pop():[0,0,0];zt[0]=At.x,zt[1]=At.y,zt[2]=At.z,Et.hist.unshift(zt)}else{let zt=Et.hist[0];zt[0]=At.x,zt[1]=At.y,zt[2]=At.z}else Et.hist.length&&Et.hist.pop();for(let zt=0;zt<ys;zt++){let Tt=Et.i*ys+zt,Nt=Et.hist[zt];if(Nt){Be.p.array[Tt*3]=Nt[0],Be.p.array[Tt*3+1]=Nt[1],Be.p.array[Tt*3+2]=Nt[2];let Li=1-zt/ys;Be.s.array[Tt]=(1.5+5*Li)*T,Be.a.array[Tt]=Li*Li*.55*Math.max(rn,.25)}else Be.a.array[Tt]=0,Be.s.array[Tt]=0}}),Be.p.needsUpdate=!0,Be.s.needsUpdate=!0,Be.a.needsUpdate=!0,vs.visible=En.some(Et=>Et.hist.length)}qy(Rt?_*Rt.st.ts:_),An.material.uniforms.uT.value=h,na=Math.max(0,na-_*1.4),An.material.uniforms.uO.value=(g?ct*(.65+.35*Math.max(hi,or,mt,Ai))*(1-Bi*.5):0)+na*ct,An.visible=An.material.uniforms.uO.value>.004,An.position.y=-Ni,qa.uT.value=h;let jr=h-Ci.t<.5;Ci.s=t(Ci.s,jr?1:0,1-Math.exp(-_*6)),Ts.set(Ci.x/K*2-1,-(Ci.y/ae)*2+1),Fn.set(Ts.x,Ts.y,.5).unproject(Oe).sub(Oe.position).normalize();let Fr=-Oe.position.z/Fn.z;if(Ta.material.uniforms.uF.value.copy(Oe.position).addScaledVector(Fn,Fr),Ta.material.uniforms.uFS.value=Ci.s,Ta.material.uniforms.uT.value=h,Ta.material.uniforms.uO.value=ct,Cn.material.uniforms.uT.value=h,Cn.material.uniforms.uO.value=ct,he){let re=(Da,an=.03)=>c(i(Qe,Da-an*.45,Da+an)),Be=re(V[1][1])+re(V[2][1])+re(V[3][1],.04)+re(x,.035)+re(V[5][1]-.02,.035)+re(V[6][1]-.012,.035),lt=o?1:1-Math.pow(1-i(Ht,.62,2.3),4);Tf=or>.9&&Ye>.935?Tf+_:0,Ef=a(Ef+(Tf>1.5?_/1.7:-_/.8),0,1),Af=a(Af+(Dt.S.nova?_/1.1:-_/1.3),0,1);let Et=t(Be+c(Ef)*(Be>5.98?1:0),7,c(Af));he.frame({t:h,dt:_,mood:Dt.mood,air:ar.active?ar.vel:null,hot:Dt.S.hot,stage:Et,P:Qe,vel:Rs,born:Math.max(.02,lt),vis:(o?1:e(i(Ht,.6,1.1)))*(1+Wt*.3)*(1-.75*Dt.S.ult),py:Ni,glow:Math.max(Hn*Vn,hi,Ai*.6,mt),finger:Ta.material.uniforms.uF.value,fingerS:Ci.s,lite:j,dpr:ne,charge:yr,bodyO:_i*(1-Bi*.55)*(1-mt*.6)*(1-Sr*.5)*(.8+.2*Il+Wt*.5)*(1-Dt.S.ult)});{let Da=1-.55*Math.min(1,Dt.S.glare);Ut.lesson.color.setScalar(Da),Ut.ask.color.setScalar(Da)}let zt=o?0:Math.max(Dt.S.frost*(1-.62*mt),(1-e(i(Ht,1.15,3.1)))*1.05,e(i(Ye,.79,.9))*(Ul?0:1)*(Ye<.935?1:0));gh+=(zt-gh)*(1-Math.exp(-_*(Ul?26:9))),Dt.frame(_,h,{p:Qe,age:Ht,vis:o?0:e(i(Ht,2,3.4))}),O0.step(_),ar.step(_),Lr.step(_),qa.tW.value=Lr.tex,qa.uWO.value=Lr.on?1:0;let Tt=Dt.S.midas;Sn.uGk.value=Tt.k,Sn.uGd.value.set(Tt.c.x,Tt.c.y,Tt.c.z,Tt.r),Ya.visible=Tt.k>.01&&Tt.r>1&&Tt.r<555*T,Ya.visible&&(Ya.material.uniforms.uC.value.copy(Sn.uGd.value),Ya.material.uniforms.uT.value=h),Tt.k>.001&&(ju.copy(Ti.matrixWorld).invert(),Sn.uPI.value.copy(ju)),ja&&ja.level(Dt.S.busy||Dt.S.nova?1:[.32,.5,.58,.36,.72,.8,1][Math.max(0,tn)]),tt.strength=.55+Wt*.14,Uo&&(of-=_,of<=0||!Uo.grp.visible?(Uo=null,On.classList.remove("on")):(At.set(0,0,Uo.top),Uo.grp.localToWorld(At),Dt.uvOf(At,Qa),On.style.transform=`translate(${a(Qa.x*K,84,K-84).toFixed(1)}px,${((1-Qa.y)*ae-14).toFixed(1)}px) translate(-50%,-100%)`,On.classList.add("on"))),Rt.frame(_,h,gh<.004?0:gh,Ue);let Nt=he.sun(K/ae,Qe),Li=Ne.uniforms;Li.uSun.value.set(Nt[0],Nt[1],(.8+.4*or+na*.18)*(1-Bi*.3)*(1+Dt.S.nova*.6||1)),Li.uAsp.value=K/ae,Li.uL.value=j||o?0:ct,Li.tB.value=tt.renderTargetsVertical[2].texture,Li.tH.value=tt.renderTargetsHorizontal[3].texture,P.environmentRotation.set(0,(o?0:Math.sin(h*.22)*.7)+Qe*5+l.x*1.2,0),Co.material.color.copy(he.c1).multiplyScalar(.36),Ge.color.copy(he.c1).lerp(I0,.45),et.color.copy(he.c2).lerp(I0,.45)}g?(ue("h-a",1-e(i(Ve,.06,.16)),-30),ue("h-b",s(Ve,.43,.57)),ue("h-n",s(Ve,.64,.79),-16),ue("h-h",0),ue("c1",s(Ve,.17,.42)),ue("c2",s(Ve,.21,.42)),ue("c3",s(Ve,.27,.43)),ue("src",e(i(Ve,.64,.7))*(1-e(i(Ve,.78,.8))))):(ue("h-a",1-e(i(Ye,.02,.06)),-30),ue("h-b",s(Ye,.05,.15)),ue("h-n",s(Ye,.19,.3)),ue("c1",s(Ye,.4,.54)),ue("c2",s(Ye,.42,.54)),ue("c3",s(Ye,.44,.55)),ue("h-h",s(wt,.06,.92),-16)),ue("h-d",s(Ye,.64,.88),-16),ue("h-c",e(i(Ye,.93,.97)));let ha=Ye>.95;if(Me("h-c")._cta!==ha&&(Me("h-c")._cta=ha,n("h-c").querySelectorAll(".endcta,.follow").forEach(re=>re.style.pointerEvents=ha?"auto":"none")),am.forEach(re=>{let Be=X[re.id]??0;Be>.05&&!re.on?(re.on=!0,hS(re)):Be<.01&&(re.on=!1)}),cS.forEach(re=>{let Be=X[re.id]??0;Be>.05&&!re.on?(re.on=!0,om(re.b,re.text,.7)):Be<.01&&(re.on=!1)}),[["c1",2,0],["c2",1,1],["c3",0,0]].forEach(([re,Be,lt],Et)=>{let zt=X[re]??0;if(zt<.01)return Oo(Io[Et],0,0,0);let Tt=Fo[re],Nt=[lt?Tt.l+Tt.w-34:Tt.l+34,Tt.t+(1-zt)*16];Oo(Io[Et],Nt,dS(pS(Tn[Be].mesh,Tn[Be].w,Tn[Be].h),Nt[0],Nt[1]),zt)}),tr>.01&&ii>=0){let re=hf(gs[ii].card,0,-W/2);Oo(Io[3],[K/2,Fo.bk.t-6],[re[0],re[1]+4],tr)}else Oo(Io[3],0,0,0);Bt>.01&&bo&&bo.grp.visible?Oo(Io[4],[Fo.hi.l+Fo.hi.w-12,Fo.hi.t-4],hf(bo.grp,0,0,bo.top),Bt):Oo(Io[4],0,0,0),g&&Ve<.8?Ve<.06?Ii.set("idle",o||Ht>3.3?"Heads or tails? Scroll!":""):Ve<.43?Ii.set("happy","Don't guess. Learn!"):Ve<.6?Ii.set("idle",""):Ii.set("happy","Real gold prices!"):w.bottom<innerHeight*.6?Ii.set("idle",""):mt>.3?Ii.set("happy","Real gold candles, in 3D!"):Ye<.04?Ii.set("idle",o||!Dt?o||Ht>3.3?"Hi, I'm Ice! Scroll down":"":Ht<3.3?"":Ht<7?"Hi, I'm Ice! Scroll down":(vi.on?im.concat(["Shake your phone!","Tilt your phone!"]):im)[Math.floor((Ht-7)/4.5)%(vi.on?8:6)]):Ai>.3?Ii.set("happy","Lessons come to your phone"):Bi>.3?Ii.set("idle","Real prices, real lessons"):hi>.3?Ii.set("happy","Practise on demo first!"):Ye>.92?Ii.set("hello",""):Ii.set("idle",""),ge("hint",Ye<.02&&Ht>1.6?1:0);let La=(Qe*100).toFixed(1)+"%";Me("prog")._w!==La&&(Me("prog")._w=La,Me("prog").style.width=La),_e.uT.value=h,_e.uA.value=g?Sf:Math.max(Hn*Vn,hi,Ai*.6,mt),_e.uK.value.set(th[0],th[1],h-nf),Ne.uniforms.uT.value=h,Rt&&Rt.reflect([cs,Ms,Ro,xr,Cn,Sa,Al,Dt.wx]),Ie.render(_)})})()})();})();
